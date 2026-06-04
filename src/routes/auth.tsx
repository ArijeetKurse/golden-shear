import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({ meta: [{ title: "Owner Login · BIG BOY SALON" }] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  // Redirect if already signed in
  useEffect(() => {
    let active = true;
    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (!active) return;
        if (data.user) {
          console.log("[auth] already signed in, redirecting to /admin", data.user.id);
          navigate({ to: "/admin", replace: true });
        } else {
          setChecking(false);
        }
      })
      .catch((err) => {
        console.error("[auth] getUser failed", err);
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      if (mode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        console.log("[auth] signIn result", { user: data?.user?.id, error });
        if (error) {
          setError(error.message);
          return;
        }
        if (!data.user) {
          setError("Sign-in returned no user.");
          return;
        }
        // Ensure profile row exists (best-effort; trigger should handle it)
        try {
          await supabase
            .from("profiles")
            .upsert({ id: data.user.id, email: data.user.email ?? null }, { onConflict: "id" });
        } catch (e) {
          console.warn("[auth] profile upsert failed (non-fatal)", e);
        }
        navigate({ to: "/admin", replace: true });
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/admin" },
        });
        console.log("[auth] signUp result", { user: data?.user?.id, session: !!data?.session, error });
        if (error) {
          setError(error.message);
          return;
        }
        if (data.session) {
          navigate({ to: "/admin", replace: true });
        } else {
          setInfo("Account created. Check your email to confirm, then sign in. An admin must grant you the 'admin' role.");
          setMode("signin");
        }
      }
    } catch (err: any) {
      console.error("[auth] submit threw", err);
      setError(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Checking session…
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-sm border border-border bg-card p-8">
        <Link to="/" className="text-[10px] uppercase tracking-[0.4em] text-gold">← Salon</Link>
        <h1 className="mt-4 font-display text-3xl">Owner {mode === "signin" ? "Login" : "Sign Up"}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Manage appointments, services and slots.</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-sm border border-border bg-input/30 px-4 py-3 text-sm outline-none focus:border-gold" />
          <input type="password" required minLength={6} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-sm border border-border bg-input/30 px-4 py-3 text-sm outline-none focus:border-gold" />
          {error && <p className="text-xs text-destructive">{error}</p>}
          {info && <p className="text-xs text-gold">{info}</p>}
          <button disabled={loading} type="submit"
            className="w-full rounded-sm bg-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-onyx disabled:opacity-60">
            {loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>
        <button onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setInfo(""); }}
          className="mt-4 w-full text-center text-xs text-muted-foreground hover:text-gold">
          {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
