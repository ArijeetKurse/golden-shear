import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Owner Login · BIG BOY SALON" }] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fn = mode === "signin" ? supabase.auth.signInWithPassword : supabase.auth.signUp;
    const { error } = await fn({
      email,
      password,
      ...(mode === "signup" ? { options: { emailRedirectTo: window.location.origin + "/admin" } } : {}),
    } as any);
    setLoading(false);
    if (error) return setError(error.message);
    if (mode === "signup") {
      setError("Account created. Ask the database admin to grant you the 'admin' role, then sign in.");
      setMode("signin");
      return;
    }
    navigate({ to: "/admin", replace: true });
  };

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
          <button disabled={loading} type="submit"
            className="w-full rounded-sm bg-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-onyx disabled:opacity-60">
            {loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>
        <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-4 w-full text-center text-xs text-muted-foreground hover:text-gold">
          {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
