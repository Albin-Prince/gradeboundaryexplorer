import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { GraduationCap } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { safeNext } from "@/lib/auth-next";
import { refreshSession } from "@/lib/session-store";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

function failureMessage(error: unknown): string {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message || "Failed";
  }
  return "Failed";
}

type AuthMode = "signin" | "signup" | "forgot" | "reset";

export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead({
      title: "Sign in — Grade Explorer",
      description:
        "Sign in or create a free Grade Explorer account to save mock scores, papers and test results.",
      path: "/auth",
      noindex: true,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Sign in", path: "/auth" },
      ]),
    }),
  validateSearch: (
    search: Record<string, unknown>,
  ): { suspended?: string; mode?: "signup" | "reset"; next?: string } => ({
    suspended: typeof search.suspended === "string" ? search.suspended : undefined,
    mode: search.mode === "signup" || search.mode === "reset" ? search.mode : undefined,
    next: safeNext(search.next),
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const { suspended, mode: initialMode, next } = search;
  const destination = next ?? "/";
  const [checkedSession, setCheckedSession] = useState(false);
  const [mode, setMode] = useState<AuthMode>(
    initialMode === "signup" ? "signup" : initialMode === "reset" ? "reset" : "signin",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle OAuth / confirmation redirects. Never redirect away while showing a
  // suspension notice or while the user is choosing a new password.
  useEffect(() => {
    if (suspended || mode === "reset" || mode === "forgot") {
      setCheckedSession(true);
      return;
    }
    let alive = true;
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (alive && data.session?.user) {
          navigate({ href: destination, replace: true });
          return;
        }
      } catch {
        // The form still works; a failed session lookup behaves like signed out.
      }
      if (alive) setCheckedSession(true);
    })();
    return () => {
      alive = false;
    };
  }, [destination, mode, navigate, suspended]);

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setErr("");
    setNotice("");
    setPassword("");
    setConfirmPassword("");
  }

  function redirectUrl(reset = false): string {
    const params = new URLSearchParams();
    if (reset) params.set("mode", "reset");
    if (next) params.set("next", next);
    const query = params.toString();
    return `${window.location.origin}/auth/${query ? `?${query}` : ""}`;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setNotice("");
    setLoading(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: name.trim() || email.split("@")[0] },
            emailRedirectTo: redirectUrl(),
          },
        });
        if (error) throw error;
        if (data.session) {
          refreshSession();
          navigate({ href: destination });
        } else {
          setNotice(
            `Check your inbox. We sent a confirmation link to ${email.trim()}. Open it to finish creating your account.`,
          );
          setPassword("");
        }
      } else if (mode === "forgot") {
        const trimmed = email.trim();
        if (!trimmed) {
          setErr("Enter your email address first.");
          return;
        }
        const { error } = await supabase.auth.resetPasswordForEmail(trimmed, {
          redirectTo: redirectUrl(true),
        });
        if (error) throw error;
        setNotice(
          "If an account exists for that email, we sent a password reset link. Open the link to choose a new password.",
        );
      } else if (mode === "reset") {
        if (password.length < 6) {
          setErr("Password must be at least 6 characters.");
          return;
        }
        if (password !== confirmPassword) {
          setErr("Passwords do not match.");
          return;
        }
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setPassword("");
        setConfirmPassword("");
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          refreshSession();
          navigate({ href: destination });
        } else {
          setNotice("Password updated. Sign in with your new password.");
          setMode("signin");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        // Admin role is granted via the database (supabase/schema.sql seeds
        // app_owners), not from client-side code.
        refreshSession();
        navigate({ href: destination });
      }
    } catch (e) {
      setErr(failureMessage(e));
    } finally {
      setLoading(false);
    }
  }

  async function signInWithOAuth(provider: "google") {
    setErr("");
    setNotice("");
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: redirectUrl() },
      });
      if (error) throw error;
    } catch (e) {
      setErr(failureMessage(e));
      setLoading(false);
    }
  }

  async function signOutSuspended() {
    await supabase.auth.signOut().catch(() => undefined);
    refreshSession();
    setNotice("Signed out. You can sign in with a different account.");
  }

  const isReset = mode === "reset";
  const isForgot = mode === "forgot";
  const heading =
    mode === "signin"
      ? "Student sign in"
      : mode === "signup"
        ? "Create student account"
        : isForgot
          ? "Reset your password"
          : "Choose a new password";
  const intro = isForgot
    ? "Enter your account email and we will send you a link to reset your password."
    : isReset
      ? "Enter a new password for your account."
      : "Save your mock scores and keep the subjects you care about in one place.";

  return (
    <main className="hero-surface flex min-h-screen items-center justify-center p-5 sm:p-8">
      <div className="card-panel w-full max-w-md p-7 sm:p-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
        >
          <span className="grid h-8 w-8 place-items-center rounded-md bg-[#0f172a] text-white">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-serif-display text-lg">Grade Explorer</span>
        </Link>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">{heading}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{intro}</p>

        {suspended && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <p className="font-semibold">{suspended}</p>
            <p className="mt-1">
              You can still use public grade boundaries and past papers. Sign out to use a different
              account.
            </p>
            <button
              type="button"
              onClick={signOutSuspended}
              className="mt-2 font-semibold underline underline-offset-2"
            >
              Sign out
            </button>
          </div>
        )}

        {notice && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800"
          >
            {notice}
          </p>
        )}

        {!isForgot && !isReset && (
          <>
            {/* Social sign-in */}
            <div className="mt-6 space-y-2">
              <button
                type="button"
                onClick={() => signInWithOAuth("google")}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-white p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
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
                Continue with Google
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
          </>
        )}

        <form onSubmit={submit} className={isForgot || isReset ? "mt-6 space-y-4" : "space-y-4"}>
          {mode === "signup" && (
            <div>
              <label htmlFor="auth-name" className="mb-1 block text-sm font-medium">
                Display name
              </label>
              <input
                id="auth-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="How your name appears"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
              />
            </div>
          )}
          {!isReset && (
            <div>
              <label htmlFor="auth-email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
              />
            </div>
          )}
          {isReset ? (
            <>
              <div>
                <label htmlFor="auth-new-password" className="mb-1 block text-sm font-medium">
                  New password
                </label>
                <input
                  id="auth-new-password"
                  name="new-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
                />
              </div>
              <div>
                <label htmlFor="auth-confirm-password" className="mb-1 block text-sm font-medium">
                  Confirm new password
                </label>
                <input
                  id="auth-confirm-password"
                  name="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Type it again"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
                />
              </div>
            </>
          ) : (
            !isForgot && (
              <div>
                <label htmlFor="auth-password" className="mb-1 block text-sm font-medium">
                  Password
                </label>
                <input
                  id="auth-password"
                  name="password"
                  type="password"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  placeholder={mode === "signup" ? "At least 6 characters" : "Your password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
                />
              </div>
            )
          )}
          {err && (
            <p role="alert" className="text-sm text-red-600">
              {err}
            </p>
          )}
          <button
            type="submit"
            disabled={loading || (!checkedSession && !suspended && initialMode !== "reset")}
            className="w-full rounded-md bg-[#1e40af] p-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] disabled:opacity-60"
          >
            {loading
              ? "Please wait…"
              : mode === "signin"
                ? "Sign in"
                : mode === "signup"
                  ? "Sign up"
                  : mode === "forgot"
                    ? "Send reset link"
                    : "Update password"}
          </button>
        </form>

        {mode === "signin" && (
          <button
            type="button"
            onClick={() => switchMode("forgot")}
            className="mt-3 text-sm font-medium text-[#1e40af] hover:underline"
          >
            Forgot password?
          </button>
        )}

        {isForgot ? (
          <button
            type="button"
            onClick={() => switchMode("signin")}
            className="mt-4 text-sm text-[#1e40af] hover:underline"
          >
            Back to sign in
          </button>
        ) : isReset ? (
          <button
            type="button"
            onClick={() => switchMode("signin")}
            className="mt-4 text-sm text-[#1e40af] hover:underline"
          >
            Back to sign in
          </button>
        ) : (
          <button
            type="button"
            onClick={() => switchMode(mode === "signin" ? "signup" : "signin")}
            className="mt-4 block text-sm text-[#1e40af] hover:underline"
          >
            {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
          </button>
        )}
      </div>
    </main>
  );
}
