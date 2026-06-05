import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { getAdminAuthDebug } from "@/lib/admin-auth.functions";
import { LogOut, Trash2, Check, X, Plus, Power } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin · BIG BOY SALON" }] }),
  component: AdminPage,
});

type Tab = "all" | "pending" | "approved" | "rejected" | "slots" | "services";

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [tab, setTab] = useState<Tab>("pending");
  const fetchAdminAuthDebug = useServerFn(getAdminAuthDebug);

  const {
    data: authDebug,
    error: authDebugError,
    isLoading: isAuthDebugLoading,
  } = useQuery({
    queryKey: ["admin-auth-debug"],
    queryFn: () => fetchAdminAuthDebug(),
    retry: false,
  });

  useEffect(() => {
    if (authDebug) {
      console.log("[admin] auth debug", authDebug);
    }
    if (authDebugError) {
      console.error("[admin] auth debug error", authDebugError);
    }
  }, [authDebug, authDebugError]);

  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  const authDebugErrorMessage =
    authDebugError instanceof Error ? authDebugError.message : "Unable to verify admin access.";

  if (isAuthDebugLoading) return <div className="p-12 text-center text-muted-foreground">Checking admin access…</div>;
  if (authDebugError)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <h1 className="font-display text-3xl">Access Check Failed</h1>
        <p className="max-w-md text-sm text-muted-foreground">{authDebugErrorMessage}</p>
        <button onClick={signOut} className="rounded-sm border border-border px-4 py-2 text-xs uppercase tracking-widest">Sign out</button>
      </div>
    );
  if (!authDebug?.isAdmin)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <h1 className="font-display text-3xl">Access Denied</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Your account is signed in, but the admin check did not find a matching <code>admin</code> role row for the current authenticated user.
        </p>
        <div className="w-full max-w-2xl overflow-hidden rounded-sm border border-border bg-card/40 text-left">
          <div className="grid gap-px bg-border sm:grid-cols-2">
            <DebugCell label="auth.uid()" value={authDebug?.authUid} />
            <DebugCell label="current authenticated email" value={authDebug?.currentEmail} />
            <DebugCell label="has_role(auth.uid(),'admin')" value={String(authDebug?.hasRoleAdmin ?? false)} />
            <DebugCell
              label="matching admin row exists"
              value={String(Boolean(authDebug?.authoritativeHasAdminRow))}
            />
          </div>

          <DebugBlock
            label="query result from public.user_roles"
            value={JSON.stringify(authDebug?.authoritativeRoleRows ?? [], null, 2)}
          />

          {authDebug?.repairNote && <DebugBlock label="repair note" value={authDebug.repairNote} />}
          {authDebug?.repairedFromLegacyProfileIds?.length ? (
            <DebugBlock
              label="legacy mismatched profile ids"
              value={JSON.stringify(authDebug.repairedFromLegacyProfileIds, null, 2)}
            />
          ) : null}
          {authDebug?.roleQueryError ? (
            <DebugBlock label="role query error" value={JSON.stringify(authDebug.roleQueryError, null, 2)} />
          ) : null}
          {authDebug?.authoritativeRoleQueryError ? (
            <DebugBlock
              label="authoritative role query error"
              value={JSON.stringify(authDebug.authoritativeRoleQueryError, null, 2)}
            />
          ) : null}
          {authDebug?.hasRoleError ? (
            <DebugBlock label="has_role() error" value={JSON.stringify(authDebug.hasRoleError, null, 2)} />
          ) : null}
        </div>
        <button onClick={signOut} className="rounded-sm border border-border px-4 py-2 text-xs uppercase tracking-widest">Sign out</button>
      </div>
    );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <Link to="/" className="text-[10px] uppercase tracking-[0.4em] text-gold">BIG BOY SALON</Link>
            <h1 className="mt-1 font-display text-2xl">Admin Dashboard</h1>
          </div>
          <button onClick={signOut} className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-xs uppercase tracking-widest hover:bg-accent">
            <LogOut size={14} /> Sign out
          </button>
        </div>
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6">
          {(["pending", "approved", "rejected", "all", "slots", "services"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`whitespace-nowrap border-b-2 px-4 py-3 text-xs uppercase tracking-widest transition-colors ${
                tab === t ? "border-gold text-gold" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}>
              {t}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-6">
        {tab === "slots" ? <SlotsPanel qc={qc} /> : tab === "services" ? <ServicesPanel qc={qc} /> : <AppointmentsPanel qc={qc} filter={tab} />}
      </main>
    </div>
  );
}

function DebugCell({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="bg-card px-4 py-3">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 break-all text-sm">{value || "—"}</div>
    </div>
  );
}

function DebugBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-border bg-card px-4 py-3">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-all text-xs text-foreground/90">{value}</pre>
    </div>
  );
}

function AppointmentsPanel({ qc, filter }: { qc: ReturnType<typeof useQueryClient>; filter: "all" | "pending" | "approved" | "rejected" }) {
  const { data, isLoading } = useQuery({
    queryKey: ["appointments", filter],
    queryFn: async () => {
      let q = supabase.from("appointments").select("*, services(name, price)").order("slot_date").order("slot_time");
      if (filter !== "all") q = q.eq("status", filter);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
  });

  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["appointments"] }),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("appointments").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["appointments"] }),
  });

  if (isLoading) return <p className="text-muted-foreground">Loading…</p>;
  if (!data?.length) return <p className="text-muted-foreground">No appointments.</p>;

  return (
    <div className="overflow-hidden rounded-sm border border-border">
      <table className="w-full text-sm">
        <thead className="bg-card/60 text-left text-[10px] uppercase tracking-widest text-muted-foreground">
          <tr>
            <th className="p-3">Customer</th>
            <th className="p-3">Service</th>
            <th className="p-3">When</th>
            <th className="p-3">Contact</th>
            <th className="p-3">Status</th>
            <th className="p-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((a: any) => (
            <tr key={a.id} className="border-t border-border hover:bg-accent/30">
              <td className="p-3">
                <div className="font-medium">{a.customer_name}</div>
                {a.notes && <div className="mt-1 text-xs text-muted-foreground">{a.notes}</div>}
              </td>
              <td className="p-3">{a.services?.name ?? "—"}</td>
              <td className="p-3 whitespace-nowrap">
                {new Date(a.slot_date).toLocaleDateString()} · {String(a.slot_time).slice(0, 5)}
              </td>
              <td className="p-3 text-xs">
                <div>{a.phone}</div>
                {a.email && <div className="text-muted-foreground">{a.email}</div>}
              </td>
              <td className="p-3">
                <span className={`rounded-full px-2 py-1 text-[10px] uppercase tracking-widest ${
                  a.status === "approved" ? "bg-green-500/20 text-green-400" :
                  a.status === "rejected" ? "bg-red-500/20 text-red-400" :
                  "bg-yellow-500/20 text-yellow-400"
                }`}>{a.status}</span>
              </td>
              <td className="p-3 text-right">
                <div className="inline-flex gap-1">
                  {a.status !== "approved" && (
                    <button onClick={() => setStatus.mutate({ id: a.id, status: "approved" })}
                      className="rounded-sm border border-green-500/40 p-1.5 text-green-400 hover:bg-green-500/10" title="Approve">
                      <Check size={14} />
                    </button>
                  )}
                  {a.status !== "rejected" && (
                    <button onClick={() => setStatus.mutate({ id: a.id, status: "rejected" })}
                      className="rounded-sm border border-red-500/40 p-1.5 text-red-400 hover:bg-red-500/10" title="Reject">
                      <X size={14} />
                    </button>
                  )}
                  <button onClick={() => confirm("Delete this booking?") && del.mutate(a.id)}
                    className="rounded-sm border border-border p-1.5 text-muted-foreground hover:bg-accent" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SlotsPanel({ qc }: { qc: ReturnType<typeof useQueryClient> }) {
  const { data, isLoading } = useQuery({
    queryKey: ["slots-admin"],
    queryFn: async () => {
      const { data, error } = await supabase.from("available_slots").select("*").order("slot_date").order("slot_time");
      if (error) throw error;
      return data;
    },
  });

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const create = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("available_slots").insert({ slot_date: date, slot_time: time });
      if (error) throw error;
    },
    onSuccess: () => {
      setTime("");
      qc.invalidateQueries({ queryKey: ["slots-admin"] });
    },
  });

  const toggle = useMutation({
    mutationFn: async (s: any) => {
      const { error } = await supabase.from("available_slots").update({ is_enabled: !s.is_enabled }).eq("id", s.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["slots-admin"] }),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("available_slots").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["slots-admin"] }),
  });

  return (
    <div className="space-y-6">
      <div className="rounded-sm border border-border p-4">
        <h2 className="mb-3 text-xs uppercase tracking-widest text-gold">Create Slot</h2>
        <div className="flex flex-wrap items-end gap-3">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-sm border border-border bg-input/30 px-3 py-2 text-sm" />
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="rounded-sm border border-border bg-input/30 px-3 py-2 text-sm" />
          <button disabled={!date || !time || create.isPending} onClick={() => create.mutate()}
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 text-xs uppercase tracking-widest text-onyx disabled:opacity-50">
            <Plus size={14} /> Add
          </button>
          {create.error && <span className="text-xs text-destructive">{(create.error as Error).message}</span>}
        </div>
      </div>

      {isLoading ? <p className="text-muted-foreground">Loading…</p> : (
        <div className="overflow-hidden rounded-sm border border-border">
          <table className="w-full text-sm">
            <thead className="bg-card/60 text-left text-[10px] uppercase tracking-widest text-muted-foreground">
              <tr><th className="p-3">Date</th><th className="p-3">Time</th><th className="p-3">Status</th><th className="p-3 text-right">Actions</th></tr>
            </thead>
            <tbody>
              {data?.map((s: any) => (
                <tr key={s.id} className="border-t border-border">
                  <td className="p-3">{new Date(s.slot_date).toLocaleDateString()}</td>
                  <td className="p-3">{String(s.slot_time).slice(0, 5)}</td>
                  <td className="p-3">
                    {s.is_booked && <span className="mr-2 rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] uppercase text-blue-400">Booked</span>}
                    <span className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${s.is_enabled ? "bg-green-500/20 text-green-400" : "bg-muted text-muted-foreground"}`}>
                      {s.is_enabled ? "Enabled" : "Disabled"}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => toggle.mutate(s)} className="rounded-sm border border-border p-1.5 hover:bg-accent" title="Toggle">
                        <Power size={14} />
                      </button>
                      <button onClick={() => confirm("Delete this slot?") && del.mutate(s.id)} className="rounded-sm border border-border p-1.5 hover:bg-accent" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ServicesPanel({ qc }: { qc: ReturnType<typeof useQueryClient> }) {
  const { data, isLoading } = useQuery({
    queryKey: ["services-admin"],
    queryFn: async () => {
      const { data, error } = await supabase.from("services").select("*").order("name");
      if (error) throw error;
      return data;
    },
  });

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("30");

  const create = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("services").insert({
        name, price: Number(price) || 0, duration_minutes: Number(duration) || 30,
      });
      if (error) throw error;
    },
    onSuccess: () => { setName(""); setPrice(""); qc.invalidateQueries({ queryKey: ["services-admin"] }); },
  });

  const toggle = useMutation({
    mutationFn: async (s: any) => {
      const { error } = await supabase.from("services").update({ active: !s.active }).eq("id", s.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services-admin"] }),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("services").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services-admin"] }),
  });

  return (
    <div className="space-y-6">
      <div className="rounded-sm border border-border p-4">
        <h2 className="mb-3 text-xs uppercase tracking-widest text-gold">Add Service</h2>
        <div className="flex flex-wrap items-end gap-3">
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="rounded-sm border border-border bg-input/30 px-3 py-2 text-sm" />
          <input placeholder="Price ₹" type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-28 rounded-sm border border-border bg-input/30 px-3 py-2 text-sm" />
          <input placeholder="Min" type="number" value={duration} onChange={(e) => setDuration(e.target.value)} className="w-20 rounded-sm border border-border bg-input/30 px-3 py-2 text-sm" />
          <button disabled={!name || create.isPending} onClick={() => create.mutate()}
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 text-xs uppercase tracking-widest text-onyx disabled:opacity-50">
            <Plus size={14} /> Add
          </button>
        </div>
      </div>

      {isLoading ? <p className="text-muted-foreground">Loading…</p> : (
        <div className="overflow-hidden rounded-sm border border-border">
          <table className="w-full text-sm">
            <thead className="bg-card/60 text-left text-[10px] uppercase tracking-widest text-muted-foreground">
              <tr><th className="p-3">Name</th><th className="p-3">Price</th><th className="p-3">Duration</th><th className="p-3">Status</th><th className="p-3 text-right">Actions</th></tr>
            </thead>
            <tbody>
              {data?.map((s: any) => (
                <tr key={s.id} className="border-t border-border">
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">₹{s.price}</td>
                  <td className="p-3">{s.duration_minutes} min</td>
                  <td className="p-3">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${s.active ? "bg-green-500/20 text-green-400" : "bg-muted text-muted-foreground"}`}>
                      {s.active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => toggle.mutate(s)} className="rounded-sm border border-border p-1.5 hover:bg-accent"><Power size={14} /></button>
                      <button onClick={() => confirm("Delete this service?") && del.mutate(s.id)} className="rounded-sm border border-border p-1.5 hover:bg-accent"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
