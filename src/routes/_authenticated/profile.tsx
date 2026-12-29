import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () =>
    pageHead({
      title: "My profile — Grade Explorer",
      description: "Update your Grade Explorer display name, email address and password.",
      path: "/profile",
      noindex: true,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "My profile", path: "/profile" },
      ]),
    }),
  component: ProfilePage,
});

function errorMessage(error: unknown, fallback: string): string {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string" &&
    error.message
  ) {
    return error.message;
  }
  return fallback;
}

function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [originalEmail, setOriginalEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [originalName, setOriginalName] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          setLoading(false);
          return;
        }
        setEmail(user.email ?? "");
        setOriginalEmail(user.email ?? "");
        const { data: profile } = await supabase
          .from("profiles")
          .select("display_name")
          .eq("id", user.id)
          .maybeSingle();
        const loadedName =
          profile?.display_name ??
          (user.user_metadata?.display_name as string | undefined) ??
          (user.user_metadata?.full_name as string | undefined) ??
          "";
        setDisplayName(loadedName);
        setOriginalName(loadedName);
      } catch (e) {
        console.error("[profile] auth error", e);
        // Stale token — sign out and reload
        await supabase.auth.signOut();
        window.location.reload();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const saveName = async () => {
    const trimmed = displayName.trim();
    if (!trimmed) {
      setMsg({ kind: "err", text: "Display name cannot be empty." });
      return;
    }
    setSaving("name");
    setMsg(null);
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      if (userError || !user) throw userError ?? new Error("Your session has expired.");
      const { error } = await supabase
        .from("profiles")
        .update({ display_name: trimmed })
        .eq("id", user.id);
      if (error) throw error;
      // The header reads auth metadata, so keep both records in sync.
      const { error: metaError } = await supabase.auth.updateUser({
        data: { display_name: trimmed },
      });
      if (metaError) throw metaError;
      setDisplayName(trimmed);
      setOriginalName(trimmed);
      setMsg({ kind: "ok", text: "Username updated." });
    } catch (error) {
      setMsg({ kind: "err", text: errorMessage(error, "Could not update your username.") });
    } finally {
      setSaving(null);
    }
  };

  const saveEmail = async () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setMsg({ kind: "err", text: "Enter an email address." });
      return;
    }
    setSaving("email");
    setMsg(null);
    try {
      const { error } = await supabase.auth.updateUser({ email: trimmed });
      if (error) throw error;
      setMsg({ kind: "ok", text: "Check your new inbox to confirm the email change." });
    } catch (error) {
      setMsg({ kind: "err", text: errorMessage(error, "Could not update your email.") });
    } finally {
      setSaving(null);
    }
  };

  const savePassword = async () => {
    if (password.length < 6) {
      setMsg({ kind: "err", text: "Password must be at least 6 characters." });
      return;
    }
    if (password !== password2) {
      setMsg({ kind: "err", text: "Passwords do not match." });
      return;
    }
    setSaving("password");
    setMsg(null);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setPassword("");
      setPassword2("");
      setMsg({ kind: "ok", text: "Password updated." });
    } catch (error) {
      setMsg({ kind: "err", text: errorMessage(error, "Could not update your password.") });
    } finally {
      setSaving(null);
    }
  };

  if (loading)
    return (
      <div className="p-10 text-[var(--text-muted)]" role="status">
        Loading…
      </div>
    );

  return (
    <div className="min-h-screen bg-[var(--bg)] p-6 text-[var(--text-main)] sm:p-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">My profile</h1>
          <Link to="/" className="text-sm text-[var(--text-muted)] hover:underline">
            ← Back
          </Link>
        </div>

        {msg && (
          <div
            role={msg.kind === "ok" ? "status" : "alert"}
            aria-live={msg.kind === "ok" ? "polite" : undefined}
            className={`mb-4 rounded-md px-4 py-2 text-sm ${
              msg.kind === "ok" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {msg.text}
          </div>
        )}

        <Section title="Username">
          <label htmlFor="profile-display-name" className="mb-1 block text-sm font-medium">
            Display name
          </label>
          <input
            id="profile-display-name"
            name="display_name"
            autoComplete="nickname"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className={inputCls}
            placeholder="Display name"
          />
          <button
            type="button"
            disabled={saving === "name" || displayName.trim() === originalName}
            onClick={saveName}
            className={btnCls}
          >
            {saving === "name" ? "Saving…" : "Save username"}
          </button>
        </Section>

        <Section title="Email">
          <label htmlFor="profile-email" className="mb-1 block text-sm font-medium">
            Email address
          </label>
          <input
            id="profile-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="you@example.com"
          />
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Changing your email sends a confirmation link to the new address.
          </p>
          <button
            type="button"
            disabled={saving === "email" || email.trim() === originalEmail || !email.trim()}
            onClick={saveEmail}
            className={btnCls}
          >
            {saving === "email" ? "Saving…" : "Update email"}
          </button>
        </Section>

        <Section title="Change password">
          <label htmlFor="profile-password" className="mb-1 block text-sm font-medium">
            New password
          </label>
          <input
            id="profile-password"
            name="new-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputCls}
            placeholder="New password"
          />
          <label htmlFor="profile-password-confirm" className="mb-1 mt-3 block text-sm font-medium">
            Confirm new password
          </label>
          <input
            id="profile-password-confirm"
            name="confirm-password"
            type="password"
            autoComplete="new-password"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            className={inputCls}
            placeholder="Confirm new password"
          />
          <button
            type="button"
            disabled={saving === "password" || !password}
            onClick={savePassword}
            className={btnCls}
          >
            {saving === "password" ? "Saving…" : "Update password"}
          </button>
        </Section>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";
const btnCls =
  "mt-3 rounded-md bg-[#1e40af] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] disabled:opacity-50";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-panel mb-5 p-6">
      <h2 className="font-serif-display mb-3 text-lg font-semibold">{title}</h2>
      {children}
    </div>
  );
}
