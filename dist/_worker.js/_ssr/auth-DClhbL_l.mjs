import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";
import { R as Route$b, a as autoGrantAdmin } from "./router--_lUVR2x.mjs";
import "../_libs/sonner.mjs";

import "../_libs/seroval.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";


import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/unenv.mjs";



import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "./server-CLXwMKL-.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "./auth-middleware-DYct5iWZ.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
function AuthPage() {
  const navigate = useNavigate();
  const {
    suspended
  } = Route$b.useSearch();
  const [autoAdminDone, setAutoAdminDone] = reactExports.useState(false);
  const [mode, setMode] = reactExports.useState("signin");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [name, setName] = reactExports.useState("");
  const [err, setErr] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const handleOAuth = async () => {
      const {
        data
      } = await supabase.auth.getSession();
      if (data.session?.user && !autoAdminDone) {
        const user = data.session.user;
        if (user.email === "albinprinceashok@gmail.com") {
          await autoGrantAdmin().catch(() => {
          });
        }
        setAutoAdminDone(true);
        navigate({
          to: "/"
        });
      }
    };
    handleOAuth();
  }, [autoAdminDone, navigate]);
  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      if (mode === "signup") {
        const {
          error
        } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: name || email.split("@")[0]
            },
            emailRedirectTo: window.location.origin
          }
        });
        if (error) throw error;
      } else {
        const {
          data,
          error
        } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        if (data.user?.email === "albinprinceashok@gmail.com") {
          await autoGrantAdmin().catch(() => {
          });
        }
      }
      navigate({
        to: "/"
      });
    } catch (e2) {
      setErr(e2.message || "Failed");
    } finally {
      setLoading(false);
    }
  }
  async function signInWithOAuth(provider) {
    setErr("");
    setLoading(true);
    try {
      const {
        error
      } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth`
        }
      });
      if (error) throw error;
    } catch (e) {
      setErr(e.message || "Failed");
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--text-main)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8 shadow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-sm text-[var(--text-muted)] hover:underline", children: "← Back" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 text-2xl font-bold", children: mode === "signin" ? "Student sign in" : "Create student account" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[var(--text-muted)]", children: "Track your mocks and pin subjects." }),
    suspended && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300", children: suspended }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => signInWithOAuth("google"), disabled: loading, className: "flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-white p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", className: "h-4 w-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#4285F4", d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#34A853", d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#FBBC05", d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#EA4335", d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" })
        ] }),
        "Sign in with Google"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => signInWithOAuth("apple"), disabled: loading, className: "flex w-full items-center justify-center gap-2 rounded-md bg-black p-3 text-sm font-medium text-white hover:bg-gray-900 disabled:opacity-60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", className: "h-4 w-4", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.98 1.08-3.11-1.05.05-2.31.7-3.06 1.55-.68.77-1.27 2.01-1.11 3.11 1.18.09 2.38-.52 3.09-1.55z" }) }),
        "Sign in with Apple"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => signInWithOAuth("azure"), disabled: loading, className: "flex w-full items-center justify-center gap-2 rounded-md bg-[#0078D4] p-3 text-sm font-medium text-white hover:bg-[#106EBE] disabled:opacity-60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", className: "h-4 w-4", fill: "currentColor", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 0h24v24H0z", fill: "none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 3h8v8H3zm0 10h8v8H3zm10-10h8v8h-8zm0 10h8v8h-8z" })
        ] }),
        "Sign in with Microsoft"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative my-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full border-t border-[var(--border)]" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[var(--card-bg)] px-2 text-[var(--text-muted)]", children: "or" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
      mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Display name", value: name, onChange: (e) => setName(e.target.value), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", placeholder: "Email", required: true, value: email, onChange: (e) => setEmail(e.target.value), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", placeholder: "Password (min 6 chars)", required: true, minLength: 6, value: password, onChange: (e) => setPassword(e.target.value), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]" }),
      err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-500", children: err }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading, className: "w-full rounded-md bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60", children: loading ? "..." : mode === "signin" ? "Sign in" : "Sign up" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
      setMode(mode === "signin" ? "signup" : "signin");
      setErr("");
    }, className: "mt-4 text-sm text-blue-600 hover:underline", children: mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in" })
  ] }) });
}
export {
  AuthPage as component
};
