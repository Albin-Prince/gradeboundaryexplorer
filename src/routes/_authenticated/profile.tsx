import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "My Profile" }] }),
  component: ProfilePage,
});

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
        setDisplayName(profile?.display_name ?? "");
        setOriginalName(profile?.display_name ?? "");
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
    setSaving("name");
    setMsg(null);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setSaving(null);
      return;
    }
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: displayName })
      .eq("id", user.id);
    setSaving(null);
    if (error) setMsg({ kind: "err", text: error.message });
    else {
      setOriginalName(displayName);
      setMsg({ kind: "ok", text: "Username updated." });
    }
  };

  const saveEmail = async () => {
    setSaving("email");
    setMsg(null);
    const { error } = await supabase.auth.updateUser({ email });
    setSaving(null);
    if (error) setMsg({ kind: "err", text: error.message });
    else setMsg({ kind: "ok", text: "Check your new inbox to confirm the email change." });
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
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(null);
    if (error) setMsg({ kind: "err", text: error.message });
    else {
      setPassword("");
      setPassword2("");
      setMsg({ kind: "ok", text: "Password updated." });
    }
  };

  if (loading) return <div className="p-10 text-[var(--text-muted)]">Loading…</div>;

  return (
    <div className="min-h-screen bg-[var(--bg)] p-10 text-[var(--text-main)]">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">My profile</h1>
          <Link to="/" className="text-sm text-[var(--text-muted)] hover:underline">
            ← Back
          </Link>
        </div>

        {msg && (
          <div
            className={`mb-4 rounded-md px-4 py-2 text-sm ${msg.kind === "ok" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
          >
            {msg.text}
          </div>
        )}

        <Section title="Username">
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className={inputCls}
            placeholder="Display name"
          />
          <button
            disabled={saving === "name" || displayName === originalName}
            onClick={saveName}
            className={btnCls}
          >
            {saving === "name" ? "Saving…" : "Save username"}
          </button>
        </Section>

        <Section title="Email">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="you@example.com"
          />
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Changing your email sends a confirmation link to the new address.
          </p>
          <button
            disabled={saving === "email" || email === originalEmail || !email}
            onClick={saveEmail}
            className={btnCls}
          >
            {saving === "email" ? "Saving…" : "Update email"}
          </button>
        </Section>

        <Section title="Change password">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputCls}
            placeholder="New password"
          />
          <input
            type="password"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            className={`${inputCls} mt-2`}
            placeholder="Confirm new password"
          />
          <button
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
  "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-base text-[var(--text-main)] outline-none";
const btnCls =
  "mt-3 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow">
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {children}
    </div>
  );
}
