import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQueryClient, u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as useServerFn, i as isAdmin, l as listPagesAdmin, b as upsertPage, d as deletePage, r as registerPageFile, c as deletePageFile, g as getDashboardStats, e as isOwner, f as listUsersWithRoles, h as grantAdmin, j as revokeAdmin, s as suspendUser, k as unsuspendUser, m as deleteUser, n as reorderPages } from "./router--_lUVR2x.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";
import { T as ThemeToggle } from "./ThemeToggle-BwG6SoVo.mjs";
import "../_libs/sonner.mjs";

import "../_libs/seroval.mjs";
import { R as ResponsiveContainer, L as LineChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, c as Line } from "../_libs/recharts.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";


import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "./server-CLXwMKL-.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/unenv.mjs";



import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "./auth-middleware-DYct5iWZ.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
import "../_libs/clsx.mjs";
import "../_libs/lodash.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
function useOnlineCount() {
  const [count, setCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const clientId = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
    const channel = supabase.channel("presence:online", {
      config: { presence: { key: clientId } }
    });
    channel.on("presence", { event: "sync" }, () => {
      const state = channel.presenceState();
      setCount(Object.keys(state).length);
    }).subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await channel.track({ at: Date.now() });
      }
    });
    return () => {
      channel.unsubscribe();
      supabase.removeChannel(channel);
    };
  }, []);
  return count;
}
const FOOTER_COLUMNS = ["Resources", "Dashboard", "Company", "Subjects"];
function AdminPage() {
  const [session, setSession] = reactExports.useState(null);
  const [checking, setChecking] = reactExports.useState(true);
  const [admin, setAdmin] = reactExports.useState(false);
  const isAdminCall = useServerFn(isAdmin);
  async function checkAdmin() {
    try {
      const r = await isAdminCall();
      if (r && r.isAdmin) {
        setAdmin(true);
      } else {
        setAdmin(false);
      }
    } catch {
      setAdmin(false);
    }
  }
  reactExports.useEffect(() => {
    supabase.auth.getSession().then(({
      data
    }) => {
      setSession(data.session);
      if (data.session) {
        checkAdmin();
      }
      setChecking(false);
    });
    const {
      data: {
        subscription
      }
    } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s) {
        checkAdmin();
      } else {
        setAdmin(false);
      }
    });
    return () => subscription.unsubscribe();
  }, []);
  if (checking) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text-main)]", children: "Loading..." });
  }
  if (!session) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginCard, { onSignedIn: async () => {
      await checkAdmin();
    } });
  }
  if (!admin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text-main)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded border border-[var(--border)] bg-[var(--card-bg)] p-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-500 font-semibold", children: "Access Denied" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)] mt-1", children: "This account does not have administrator privileges." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
        await supabase.auth.signOut();
        setSession(null);
      }, className: "mt-4 rounded bg-blue-600 px-4 py-2 text-white text-sm", children: "Sign out" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminPanel, { onSignOut: async () => {
    await supabase.auth.signOut();
    setSession(null);
    setAdmin(false);
  } });
}
function LoginCard({
  onSignedIn
}) {
  const navigate = useNavigate();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [err, setErr] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  async function submit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const {
        error
      } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) {
        setErr("Invalid email or password.");
        setBusy(false);
        return;
      }
      onSignedIn();
    } catch {
      setErr("Sign in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--text-main)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "w-full max-w-sm space-y-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8 shadow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => navigate({
      to: "/"
    }), className: "text-sm text-[var(--text-muted)] hover:underline", children: "← Back" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "Admin sign in" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--text-muted)]", children: "Sign in with your administrator account. Admin role is granted via the database, not by signing up here." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: email, onChange: (e) => setEmail(e.target.value), type: "email", placeholder: "Email", required: true, className: "w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: password, onChange: (e) => setPassword(e.target.value), type: "password", placeholder: "Password", required: true, className: "w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" }),
    err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-500", children: err }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "w-full rounded bg-blue-600 p-3 font-semibold text-white disabled:opacity-50", children: busy ? "..." : "Sign in" })
  ] }) });
}
function AdminPanel({
  onSignOut
}) {
  const qc = useQueryClient();
  const listFn = useServerFn(listPagesAdmin);
  const upsertFn = useServerFn(upsertPage);
  const deleteFn = useServerFn(deletePage);
  const regFileFn = useServerFn(registerPageFile);
  const delFileFn = useServerFn(deletePageFile);
  const {
    data: pages = []
  } = useQuery({
    queryKey: ["admin-pages"],
    queryFn: () => listFn()
  });
  const [editing, setEditing] = reactExports.useState(null);
  async function save(p) {
    await upsertFn({
      data: p
    });
    qc.invalidateQueries({
      queryKey: ["admin-pages"]
    });
    setEditing(null);
  }
  async function upload(pageId, file) {
    const ext = file.name.split(".").pop() || "bin";
    const path = `${pageId}/${crypto.randomUUID()}.${ext}`;
    const {
      error
    } = await supabase.storage.from("page-assets").upload(path, file, {
      contentType: file.type
    });
    if (error) {
      alert(error.message);
      return;
    }
    await regFileFn({
      data: {
        page_id: pageId,
        name: file.name,
        mime: file.type,
        storage_path: path,
        is_image: file.type.startsWith("image/")
      }
    });
    qc.invalidateQueries({
      queryKey: ["admin-pages"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--bg)] text-[var(--text-main)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-sm text-[var(--text-muted)] hover:underline", children: "← Explorer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold", children: "🛠 Admin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/courses", className: "rounded bg-blue-600/10 px-3 py-1 text-sm font-medium text-blue-500 hover:bg-blue-600/20", children: "📚 Courses" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onSignOut, className: "text-sm text-[var(--text-muted)] hover:underline", children: "Sign out" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-5xl space-y-6 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardStats, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(OwnerUsersSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing({
        title: "",
        text: "",
        placement: "footer",
        footer_column: "Resources",
        sort_order: 0
      }), className: "rounded bg-blue-600 px-4 py-2 text-white", children: "+ New page" }),
      editing && /* @__PURE__ */ jsxRuntimeExports.jsx(PageEditor, { page: editing, onCancel: () => setEditing(null), onSave: save }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3", children: [
        pages.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: p.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[var(--text-muted)]", children: [
                "/p/",
                p.slug
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/p/$slug", params: {
                slug: p.slug ?? ""
              }, className: "text-sm text-blue-500 hover:underline", children: "View" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(p), className: "text-sm text-blue-500 hover:underline", children: "Edit" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
                if (confirm("Delete this page?")) {
                  if (!p.id) return;
                  await deleteFn({
                    data: {
                      id: p.id
                    }
                  });
                  qc.invalidateQueries({
                    queryKey: ["admin-pages"]
                  });
                }
              }, className: "text-sm text-red-500 hover:underline", children: "Delete" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PlacementControls, { page: p }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm", children: "Upload image or file: " }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", onChange: (e) => {
              const f = e.target.files?.[0];
              if (f && p.id) upload(p.id, f);
              e.currentTarget.value = "";
            } })
          ] }),
          p.files && p.files.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 grid gap-2 md:grid-cols-2", children: p.files.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 truncate", children: [
              f.is_image ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: f.url, alt: "", className: "h-10 w-10 rounded object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📄" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: f.name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
              await delFileFn({
                data: {
                  id: f.id
                }
              });
              qc.invalidateQueries({
                queryKey: ["admin-pages"]
              });
            }, className: "text-xs text-red-500 hover:underline", children: "×" })
          ] }, f.id)) })
        ] }, p.id)),
        !pages.length && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--text-muted)]", children: "No pages yet." })
      ] })
    ] })
  ] });
}
function PageEditor({
  page,
  onCancel,
  onSave
}) {
  const [title, setTitle] = reactExports.useState(page.title || "");
  const [text, setText] = reactExports.useState(page.text || "");
  const [slug, setSlug] = reactExports.useState(page.slug || "");
  const [busy, setBusy] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: async (e) => {
    e.preventDefault();
    setBusy(true);
    await onSave({
      id: page.id,
      title,
      text,
      slug: slug || void 0
    });
    setBusy(false);
  }, className: "space-y-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Title", className: "w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: slug, onChange: (e) => setSlug(e.target.value), placeholder: "URL slug (auto from title if blank)", className: "w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: text, onChange: (e) => setText(e.target.value), placeholder: "Body text", rows: 6, className: "w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50", children: "Save" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onCancel, className: "rounded border border-[var(--border)] px-4 py-2", children: "Cancel" })
    ] })
  ] });
}
function OwnerUsersSection() {
  const qc = useQueryClient();
  const isOwnerCall = useServerFn(isOwner);
  const listUsersCall = useServerFn(listUsersWithRoles);
  const grantCall = useServerFn(grantAdmin);
  const revokeCall = useServerFn(revokeAdmin);
  const suspendCall = useServerFn(suspendUser);
  const unsuspendCall = useServerFn(unsuspendUser);
  const deleteCall = useServerFn(deleteUser);
  const ownerQ = useQuery({
    queryKey: ["is-owner"],
    queryFn: () => isOwnerCall()
  });
  const enabled = !!ownerQ.data?.isOwner;
  const usersQ = useQuery({
    queryKey: ["all-users"],
    queryFn: () => listUsersCall(),
    enabled
  });
  const [suspending, setSuspending] = reactExports.useState(null);
  if (!enabled) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: "👑 Owner — Users & roles" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => qc.invalidateQueries({
        queryKey: ["all-users"]
      }), className: "text-sm text-[var(--text-muted)] hover:underline", children: "Refresh" })
    ] }),
    usersQ.isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "Loading users…" }),
    usersQ.error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-500", children: "Could not load users." }),
    usersQ.data && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-left text-[var(--text-muted)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3", children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3", children: "Joined" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3", children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3 text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: usersQ.data.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[var(--border)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 pr-3", children: [
          u.email,
          u.is_owner && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 rounded bg-yellow-500/20 px-1.5 py-0.5 text-xs text-yellow-600", children: "owner" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-3 text-[var(--text-muted)]", children: new Date(u.created_at).toLocaleDateString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-3", children: u.is_admin ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-blue-500/20 px-1.5 py-0.5 text-xs text-blue-600", children: "admin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[var(--text-muted)]", children: "student" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-3", children: u.suspended_until && new Date(u.suspended_until) > /* @__PURE__ */ new Date() ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded bg-red-500/20 px-1.5 py-0.5 text-xs text-red-600", children: [
          "Suspended until ",
          new Date(u.suspended_until).toLocaleDateString()
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600", children: "Active" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-end gap-2", children: u.is_owner ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[var(--text-muted)]", children: "—" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          u.is_admin ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
            if (!confirm(`Remove admin from ${u.email}?`)) return;
            try {
              await revokeCall({
                data: {
                  userId: u.id
                }
              });
              qc.invalidateQueries({
                queryKey: ["all-users"]
              });
            } catch (e) {
              alert(e?.message || "Failed");
            }
          }, className: "text-xs text-red-500 hover:underline", children: "Revoke admin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
            try {
              await grantCall({
                data: {
                  userId: u.id
                }
              });
              qc.invalidateQueries({
                queryKey: ["all-users"]
              });
            } catch (e) {
              alert(e?.message || "Failed");
            }
          }, className: "text-xs text-blue-500 hover:underline", children: "Make admin" }),
          u.suspended_until && new Date(u.suspended_until) > /* @__PURE__ */ new Date() ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
            try {
              await unsuspendCall({
                data: {
                  userId: u.id
                }
              });
              qc.invalidateQueries({
                queryKey: ["all-users"]
              });
            } catch (e) {
              alert(e?.message || "Failed");
            }
          }, className: "text-xs text-green-600 hover:underline", children: "Unsuspend" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSuspending(u.id), className: "text-xs text-orange-500 hover:underline", children: "Suspend" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
            if (!confirm(`Permanently delete ${u.email}? This cannot be undone.`)) return;
            try {
              await deleteCall({
                data: {
                  userId: u.id
                }
              });
              qc.invalidateQueries({
                queryKey: ["all-users"]
              });
            } catch (e) {
              alert(e?.message || "Failed");
            }
          }, className: "text-xs text-red-600 hover:underline", children: "Delete" })
        ] }) }) })
      ] }, u.id)) })
    ] }) }),
    suspending && /* @__PURE__ */ jsxRuntimeExports.jsx(SuspendModal, { userId: suspending, onClose: () => setSuspending(null), onConfirm: async (hours) => {
      try {
        await suspendCall({
          data: {
            userId: suspending,
            durationHours: hours
          }
        });
        qc.invalidateQueries({
          queryKey: ["all-users"]
        });
        setSuspending(null);
      } catch (e) {
        alert(e?.message || "Failed");
      }
    } })
  ] });
}
function SuspendModal({
  userId,
  onClose,
  onConfirm
}) {
  const [hours, setHours] = reactExports.useState(24);
  const [busy, setBusy] = reactExports.useState(false);
  const presets = [{
    label: "24h",
    value: 24
  }, {
    label: "7 days",
    value: 168
  }, {
    label: "30 days",
    value: 720
  }, {
    label: "1 year",
    value: 8760
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold", children: "Suspend user" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[var(--text-muted)]", children: "How long should this user be suspended?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: presets.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setHours(p.value), className: `rounded px-3 py-1.5 text-sm font-medium transition-colors ${hours === p.value ? "bg-blue-600 text-white" : "border border-[var(--border)] bg-[var(--card-alt-bg)] text-[var(--text-main)] hover:bg-[var(--border)]"}`, children: p.label }, p.value)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[var(--text-muted)]", children: "Custom hours" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 87600, value: hours, onChange: (e) => setHours(Number(e.target.value)), className: "mt-1 w-full rounded border border-[var(--border)] bg-[var(--card-alt-bg)] p-2 text-sm" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 rounded border border-[var(--border)] px-4 py-2 text-sm", children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
        setBusy(true);
        await onConfirm(hours);
        setBusy(false);
      }, disabled: busy, className: "flex-1 rounded bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50", children: busy ? "Suspending..." : `Suspend for ${hours}h` })
    ] })
  ] }) });
}
function DashboardStats() {
  const online = useOnlineCount();
  const statsFn = useServerFn(getDashboardStats);
  const statsQ = useQuery({
    queryKey: ["dash-stats"],
    queryFn: () => statsFn(),
    refetchInterval: 6e4
  });
  const s = statsQ.data;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-4 md:grid-cols-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Online now", value: String(online), hint: "Live presence" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total sign-ups", value: s ? String(s.totalSignups) : "…", hint: s ? `+${s.signupsLast7} in last 7 days` : "" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Visits (30d)", value: s ? String(s.totalVisits30d) : "…", hint: "See chart below" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-sm font-semibold text-[var(--text-muted)]", children: "Visits — last 30 days" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-56 w-full", children: s && /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: s.visitsPerDay, margin: {
        left: 0,
        right: 12,
        top: 8,
        bottom: 0
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "date", tick: {
          fontSize: 10
        }, stroke: "var(--text-muted)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
          fontSize: 10
        }, stroke: "var(--text-muted)", allowDecimals: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { type: "monotone", dataKey: "count", stroke: "#3b82f6", strokeWidth: 2, dot: false })
      ] }) }) })
    ] })
  ] });
}
function StatCard({
  label,
  value,
  hint
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-[var(--text-muted)]", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-3xl font-bold", children: value }),
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-[var(--text-muted)]", children: hint })
  ] });
}
function PlacementControls({
  page
}) {
  const qc = useQueryClient();
  const reorderFn = useServerFn(reorderPages);
  const [placement, setPlacement] = reactExports.useState(page.placement ?? "footer");
  const [col, setCol] = reactExports.useState(page.footer_column ?? "Resources");
  const [order, setOrder] = reactExports.useState(page.sort_order ?? 0);
  const [busy, setBusy] = reactExports.useState(false);
  async function save() {
    if (!page.id) return;
    setBusy(true);
    try {
      await reorderFn({
        data: {
          items: [{
            id: page.id,
            placement,
            footer_column: placement === "footer" ? col : null,
            sort_order: order
          }]
        }
      });
      qc.invalidateQueries({
        queryKey: ["admin-pages"]
      });
      qc.invalidateQueries({
        queryKey: ["pages-nav"]
      });
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap items-end gap-3 rounded-md border border-dashed border-[var(--border)] p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] uppercase tracking-widest text-[var(--text-muted)]", children: "Placement" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: placement, onChange: (e) => setPlacement(e.target.value), className: "rounded border border-[var(--border)] bg-[var(--card-alt-bg)] p-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "sidebar", children: "Sidebar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "footer", children: "Footer" })
      ] })
    ] }),
    placement === "footer" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] uppercase tracking-widest text-[var(--text-muted)]", children: "Footer column" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: col, onChange: (e) => setCol(e.target.value), className: "rounded border border-[var(--border)] bg-[var(--card-alt-bg)] p-2 text-sm", children: FOOTER_COLUMNS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] uppercase tracking-widest text-[var(--text-muted)]", children: "Order" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, value: order, onChange: (e) => setOrder(Number(e.target.value)), className: "w-20 rounded border border-[var(--border)] bg-[var(--card-alt-bg)] p-2 text-sm" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, disabled: busy, className: "rounded bg-blue-600 px-3 py-2 text-xs text-white disabled:opacity-50", children: busy ? "Saving…" : "Save placement" })
  ] });
}
export {
  AdminPage as component
};
