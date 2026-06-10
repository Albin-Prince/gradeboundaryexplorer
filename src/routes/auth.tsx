import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { autoGrantAdmin } from "@/lib/admin-users.functions";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — Grade Explorer" }] }),
  validateSearch: (search: Record<string, string>) => ({
    suspended: search.suspended as string | undefined,
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { suspended } = Route.useSearch();
  const [autoAdminDone, setAutoAdminDone] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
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
        const user = data.session.user;
        if (user.email === "albinprinceashok@gmail.com") {
          await autoGrantAdmin().catch(() => {});
        }
        setAutoAdminDone(true);
        navigate({ to: "/" });
      }
    };
    handleOAuth();
  }, [autoAdminDone, navigate]);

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
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // Auto-grant admin to albinprinceashok@gmail.com
        if (data.user?.email === "albinprinceashok@gmail.com") {
          await autoGrantAdmin().catch(() => {});
        }
      }
      navigate({ to: "/" });
    } catch (e: any) {
      setErr(e.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  async function signInWithOAuth(provider: "google" | "apple" | "azure" | "replit") {
    setErr("");
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth`,
        },
      });
      if (error) throw error;
    } catch (e: any) {
      setErr(e.message || "Failed");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--text-main)]">
      <div className="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8 shadow">
        <Link to="/" className="text-sm text-[var(--text-muted)] hover:underline">
          ← Back
        </Link>
        <h1 className="mt-3 text-2xl font-bold">
          {mode === "signin" ? "Student sign in" : "Create student account"}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">Track your mocks and pin subjects.</p>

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
            <svg viewBox="0 0 24 24" className="h-4 w-4"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Sign in with Google
          </button>
          <button
            type="button"
            onClick={() => signInWithOAuth("apple")}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-black p-3 text-sm font-medium text-white hover:bg-gray-900 disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.98 1.08-3.11-1.05.05-2.31.7-3.06 1.55-.68.77-1.27 2.01-1.11 3.11 1.18.09 2.38-.52 3.09-1.55z"/></svg>
            Sign in with Apple
          </button>
          <button
            type="button"
            onClick={() => signInWithOAuth("azure")}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0078D4] p-3 text-sm font-medium text-white hover:bg-[#106EBE] disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M0 0h24v24H0z" fill="none"/><path d="M3 3h8v8H3zm0 10h8v8H3zm10-10h8v8h-8zm0 10h8v8h-8z"/></svg>
            Sign in with Microsoft
          </button>
          <button
            type="button"
            onClick={() => signInWithOAuth("replit")}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0070E0] p-3 text-sm font-medium text-white hover:bg-[#0056b3] disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M4.803 1.727h14.41c1.76 0 3.19 1.43 3.19 3.19v14.41c0 1.76-1.43 3.19-3.19 3.19H4.803c-1.76 0-3.19-1.43-3.19-3.19V4.917c0-1.76 1.43-3.19 3.19-3.19z"/><path fill="#fff" d="M12.403 5.87h4.19v8.79c0 3.35-4.19 3.35-4.19 0V5.87z"/><path fill="#fff" d="M7.403 8.79v2.92h4.79v-2.92H7.403z"/><circle fill="#fff" cx="9.803" cy="7.87" r="1.2"/></svg>
            Sign in with Replit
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
