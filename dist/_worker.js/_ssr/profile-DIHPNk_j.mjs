import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/unenv.mjs";




import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
function ProfilePage() {
  const [loading, setLoading] = reactExports.useState(true);
  const [email, setEmail] = reactExports.useState("");
  const [originalEmail, setOriginalEmail] = reactExports.useState("");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [originalName, setOriginalName] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [password2, setPassword2] = reactExports.useState("");
  const [msg, setMsg] = reactExports.useState(null);
  const [saving, setSaving] = reactExports.useState(null);
  reactExports.useEffect(() => {
    (async () => {
      try {
        const {
          data: {
            user
          }
        } = await supabase.auth.getUser();
        if (!user) {
          setLoading(false);
          return;
        }
        setEmail(user.email ?? "");
        setOriginalEmail(user.email ?? "");
        const {
          data: profile
        } = await supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle();
        setDisplayName(profile?.display_name ?? "");
        setOriginalName(profile?.display_name ?? "");
      } catch (e) {
        console.error("[profile] auth error", e);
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
      data: {
        user
      }
    } = await supabase.auth.getUser();
    if (!user) {
      setSaving(null);
      return;
    }
    const {
      error
    } = await supabase.from("profiles").update({
      display_name: displayName
    }).eq("id", user.id);
    setSaving(null);
    if (error) setMsg({
      kind: "err",
      text: error.message
    });
    else {
      setOriginalName(displayName);
      setMsg({
        kind: "ok",
        text: "Username updated."
      });
    }
  };
  const saveEmail = async () => {
    setSaving("email");
    setMsg(null);
    const {
      error
    } = await supabase.auth.updateUser({
      email
    });
    setSaving(null);
    if (error) setMsg({
      kind: "err",
      text: error.message
    });
    else setMsg({
      kind: "ok",
      text: "Check your new inbox to confirm the email change."
    });
  };
  const savePassword = async () => {
    if (password.length < 6) {
      setMsg({
        kind: "err",
        text: "Password must be at least 6 characters."
      });
      return;
    }
    if (password !== password2) {
      setMsg({
        kind: "err",
        text: "Passwords do not match."
      });
      return;
    }
    setSaving("password");
    setMsg(null);
    const {
      error
    } = await supabase.auth.updateUser({
      password
    });
    setSaving(null);
    if (error) setMsg({
      kind: "err",
      text: error.message
    });
    else {
      setPassword("");
      setPassword2("");
      setMsg({
        kind: "ok",
        text: "Password updated."
      });
    }
  };
  if (loading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-10 text-[var(--text-muted)]", children: "Loading…" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[var(--bg)] p-10 text-[var(--text-main)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold", children: "My profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-sm text-[var(--text-muted)] hover:underline", children: "← Back" })
    ] }),
    msg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mb-4 rounded-md px-4 py-2 text-sm ${msg.kind === "ok" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: msg.text }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Username", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: displayName, onChange: (e) => setDisplayName(e.target.value), className: inputCls, placeholder: "Display name" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: saving === "name" || displayName === originalName, onClick: saveName, className: btnCls, children: saving === "name" ? "Saving…" : "Save username" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Email", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), className: inputCls, placeholder: "you@example.com" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-[var(--text-muted)]", children: "Changing your email sends a confirmation link to the new address." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: saving === "email" || email === originalEmail || !email, onClick: saveEmail, className: btnCls, children: saving === "email" ? "Saving…" : "Update email" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Change password", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), className: inputCls, placeholder: "New password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: password2, onChange: (e) => setPassword2(e.target.value), className: `${inputCls} mt-2`, placeholder: "Confirm new password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: saving === "password" || !password, onClick: savePassword, className: btnCls, children: saving === "password" ? "Saving…" : "Update password" })
    ] })
  ] }) });
}
const inputCls = "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-base text-[var(--text-main)] outline-none";
const btnCls = "mt-3 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50";
function Section({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-lg font-semibold", children: title }),
    children
  ] });
}
export {
  ProfilePage as component
};
