import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { GraduationCap } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const safeNext = (value: unknown): string | undefined => {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return undefined;
  }
  if (value === "/auth" || value.startsWith("/auth?")) return undefined;
  return value;
};

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — Grade Explorer" }] }),
  validateSearch: (
    search: Record<string, unknown>,
  ): { suspended?: string; mode?: "signup"; next?: string } => ({
    suspended: typeof search.suspended === "string" ? search.suspended : undefined,
    mode: search.mode === "signup" ? "signup" : undefined,
    next: safeNext(search.next),
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { suspended, mode: initialMode, next } = Route.useSearch();
  const destination = next ?? "/";
  const [autoAdminDone, setAutoAdminDone] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">(
    initialMode === "signup" ? "signup" : "signin",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle OAuth redirect and auto-grant admin
  useEffect(() => {
    const handleOAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user && !autoAdminDone) {
        setAutoAdminDone(true);
        navigate({ to: destination });
      }
    };
    handleOAuth();
  }, [autoAdminDone, destination, navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name || email.split("@")[0] },
            emailRedirectTo: next
              ? window.location.origin + "/auth?next=" + encodeURIComponent(next)
              : window.location.origin + "/auth",
          },
        });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // Admin role is granted via the database (supabase/schema.sql seeds
        // app_owners), not from client-side code.
      }
      navigate({ to: destination });
    } catch (e: any) {
      setErr(e.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  async function signInWithOAuth(provider: "google") {
    setErr("");
    setLoading(true);
    try {
      const redirectTo = next
        ? window.location.origin + "/auth?next=" + encodeURIComponent(next)
        : window.location.origin + "/auth";
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo },
      });
      if (error) throw error;
    } catch (e: any) {
      setErr(e.message || "Failed");
      setLoading(false);
    }
  }

  return (
    <div className="hero-surface flex min-h-screen items-center justify-center p-5 sm:p-8">
      <div className="card-panel w-full max-w-md p-7 sm:p-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#265bf6] text-white">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
          Grade Explorer
        </Link>
        <h1 className="mt-6 text-2xl font-extrabold tracking-tight">
          {mode === "signin" ? "Student sign in" : "Create student account"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Save your mock scores and keep the subjects you care about in one place.
        </p>

        {suspended && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
            {suspended}
          </div>
        )}

        {/* Social sign-in */}
        <div className="mt-6 space-y-2">
          <button
            type="button"
            onClick={() => signInWithOAuth("google")}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-white p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Sign in with Google
          </button>
        </div>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--border)]" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-[var(--card-bg)] px-2 text-[var(--text-muted)]">or</span>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Display name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
          />
          <input
            type="password"
            placeholder="Password (min 6 chars)"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
          />
          {err && <p className="text-sm text-red-500">{err}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "..." : mode === "signin" ? "Sign in" : "Sign up"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setErr("");
          }}
          className="mt-4 text-sm text-blue-600 hover:underline"
        >
          {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
