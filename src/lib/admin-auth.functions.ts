import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

type SerializableError = {
  code: string | null;
  details: string | null;
  hint: string | null;
  message: string;
};

function serializeError(error: {
  code?: string | null;
  details?: string | null;
  hint?: string | null;
  message: string;
} | null): SerializableError | null {
  if (!error) return null;

  return {
    code: error.code ?? null,
    details: error.details ?? null,
    hint: error.hint ?? null,
    message: error.message,
  };
}

export const getAdminAuthDebug = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId, claims } = context;
    const currentEmail = typeof claims.email === "string" ? claims.email : null;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const loadCurrentRoleState = async () => {
      // NOTE: Intentionally NOT calling has_role() RPC — it has permission issues
      // causing false Access Denied results. Direct query on user_roles instead.
      const [roleRowsResult, authoritativeRoleRowsResult] = await Promise.all([
        supabase.from("user_roles").select("id, user_id, role").eq("user_id", userId).eq("role", "admin"),
        supabaseAdmin.from("user_roles").select("id, user_id, role").eq("user_id", userId).eq("role", "admin"),
      ]);

      const roleRows = roleRowsResult.data ?? [];
      const authoritativeRoleRows = authoritativeRoleRowsResult.data ?? [];
      const directAdminMatch = roleRows.some((row) => row.role === "admin");
      const authoritativeAdminMatch = authoritativeRoleRows.some((row) => row.role === "admin");

      return {
        authoritativeAdminMatch,
        authoritativeRoleQueryError: serializeError(authoritativeRoleRowsResult.error),
        authoritativeRoleRows,
        directAdminMatch,
        hasRoleAdmin: false,
        roleRows,
        roleQueryError: serializeError(roleRowsResult.error),
        hasRoleError: null as SerializableError | null,
      };
    };

    let repairedFromLegacyProfileIds: string[] = [];
    let repairedRoles: Database["public"]["Enums"]["app_role"][] = [];
    let repairNote: string | null = null;

    let state = await loadCurrentRoleState();

    if (!state.directAdminMatch && !state.authoritativeAdminMatch && !state.hasRoleAdmin && currentEmail) {
      const { data: legacyProfiles, error: legacyProfilesError } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .eq("email", currentEmail)
        .neq("id", userId);

      if (legacyProfilesError) {
        repairNote = `Legacy profile lookup failed: ${legacyProfilesError.message}`;
      } else if (legacyProfiles?.length) {
        const legacyProfileIds = legacyProfiles.map((profile) => profile.id);
        repairedFromLegacyProfileIds = legacyProfileIds;

        const { data: legacyRoles, error: legacyRolesError } = await supabaseAdmin
          .from("user_roles")
          .select("id, role, user_id")
          .in("user_id", legacyProfileIds);

        if (legacyRolesError) {
          repairNote = `Legacy role lookup failed: ${legacyRolesError.message}`;
        } else if (legacyRoles?.length) {
          repairedRoles = [...new Set(legacyRoles.map((row) => row.role))] as Database["public"]["Enums"]["app_role"][];

          const { error: upsertError } = await supabaseAdmin
            .from("user_roles")
            .upsert(
              repairedRoles.map((role) => ({ user_id: userId, role })),
              { onConflict: "user_id,role" },
            );

          if (upsertError) {
            repairNote = `Role repair upsert failed: ${upsertError.message}`;
          } else {
            const { error: cleanupError } = await supabaseAdmin
              .from("user_roles")
              .delete()
              .in(
                "id",
                legacyRoles
                  .map((row) => row.id)
                  .filter((id): id is string => Boolean(id)),
              );

            repairNote = cleanupError
              ? `Recovered roles but cleanup failed: ${cleanupError.message}`
              : `Recovered ${repairedRoles.join(", ")} role mapping from a legacy profile.`;
          }

          state = await loadCurrentRoleState();
        }
      }
    }

    const isAdmin = state.directAdminMatch || state.authoritativeAdminMatch || state.hasRoleAdmin;

    console.log(
      "[admin-auth] role debug",
      JSON.stringify({
        authUid: userId,
        currentEmail,
        isAdmin,
        authoritativeRoleRows: state.authoritativeRoleRows,
        authoritativeHasAdminRow: state.authoritativeAdminMatch,
        roleRows: state.roleRows,
        hasRoleAdmin: state.hasRoleAdmin,
        repairedFromLegacyProfileIds,
        repairedRoles,
        repairNote,
        roleQueryError: state.roleQueryError,
        hasRoleError: state.hasRoleError,
      }),
    );

    return {
      authUid: userId,
      authoritativeHasAdminRow: state.authoritativeAdminMatch,
      authoritativeRoleQueryError: state.authoritativeRoleQueryError,
      authoritativeRoleRows: state.authoritativeRoleRows,
      currentEmail,
      hasRoleAdmin: state.hasRoleAdmin,
      hasRoleError: state.hasRoleError,
      isAdmin,
      repairNote,
      repairedFromLegacyProfileIds,
      repairedRoles,
      roleQueryError: state.roleQueryError,
      roleRows: state.roleRows,
    };
  });