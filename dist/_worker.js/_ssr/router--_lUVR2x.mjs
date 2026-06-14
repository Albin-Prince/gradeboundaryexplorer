import { b as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider, u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, b as useRouterState, O as Outlet, H as HeadContent, S as Scripts, d as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { S as redirect, m as isRedirect } from "../_libs/tanstack__router-core.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster } from "../_libs/sonner.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";
import { c as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-CLXwMKL-.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-DYct5iWZ.mjs";
import { C as ChevronRight, a as ChevronLeft, H as House, b as ChartColumn, S as Sparkles, B as BookOpen, c as ChartLine, d as ShieldCheck, F as FileText, e as CircleUser, L as LogOut, f as LogIn } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType, e as enumType, n as numberType, a as arrayType, b as booleanType } from "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";

import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/unenv.mjs";




import "../_libs/seroval-plugins.mjs";

import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";

import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




function useServerFn(serverFn) {
  const router2 = useRouter();
  return reactExports.useCallback(async (...args) => {
    try {
      const res = await serverFn(...args);
      if (isRedirect(res)) throw res;
      return res;
    } catch (err) {
      if (isRedirect(err)) {
        err.options._fromLocation = router2.stores.location.get();
        return router2.navigate(router2.resolveRedirect(err).options);
      }
      throw err;
    }
  }, [router2, serverFn]);
}
const appCss = "/assets/styles-Cect6_x1.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function UserMenu() {
  const [session, setSession] = reactExports.useState(null);
  const [open, setOpen] = reactExports.useState(false);
  const router2 = useRouter();
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    supabase.auth.getSession().then(({ data: data2 }) => {
      setSession(data2.session);
    }).catch((e) => {
      console.error("[UserMenu] session error", e);
      supabase.auth.signOut().then(() => window.location.reload());
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  reactExports.useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);
  if (!session?.user) return null;
  const email = session.user.email ?? "Account";
  const initial = email[0]?.toUpperCase() ?? "?";
  const signOut = async () => {
    setOpen(false);
    await supabase.auth.signOut();
    router2.navigate({ to: "/auth", replace: true });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "fixed right-4 top-3 z-50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-2 py-1 shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => setOpen((o) => !o),
        className: "flex items-center gap-2 rounded-full px-2 py-1 text-sm text-[var(--text-main)] hover:opacity-80",
        "aria-haspopup": "menu",
        "aria-expanded": open,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white", children: initial }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden max-w-[160px] truncate sm:inline", children: email })
        ]
      }
    ) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 w-56 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card-bg)] shadow-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-[var(--border)] px-4 py-2 text-xs text-[var(--text-muted)]", children: [
        "Signed in as",
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm text-[var(--text-main)]", children: email })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/profile",
          onClick: () => setOpen(false),
          className: "block px-4 py-2 text-sm text-[var(--text-main)] hover:bg-[var(--sidebar-hover)]",
          children: "👤 My profile"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/mocks",
          onClick: () => setOpen(false),
          className: "block px-4 py-2 text-sm text-[var(--text-main)] hover:bg-[var(--sidebar-hover)]",
          children: "📈 My mocks"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: signOut,
          className: "block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-[var(--sidebar-hover)]",
          children: "Sign out"
        }
      )
    ] })
  ] });
}
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const isAdmin = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("0b6de3899a6722d997f108373103c67018c778950603db3dff0b22884416978a"));
const listPagesAdmin = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("f59aa9eab4864278ecb3544c019675763b0fc7e3d367dc25499f39416bae0910"));
const PlacementSchema = enumType(["sidebar", "footer"]);
const FooterColumnSchema = enumType(["Resources", "Dashboard", "Company", "Subjects"]).nullable().optional();
const upsertPage = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid().optional(),
  title: stringType().min(1).max(200),
  text: stringType().max(2e4).optional().default(""),
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(),
  placement: PlacementSchema.optional(),
  footer_column: FooterColumnSchema,
  sort_order: numberType().int().min(0).max(1e4).optional()
})).handler(createSsrRpc("d22eafee403ef344986a9e0e31c562cf8fe75135d365c0f3569b680894d72842"));
const reorderPages = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  items: arrayType(objectType({
    id: stringType().uuid(),
    placement: PlacementSchema,
    footer_column: stringType().max(50).nullable(),
    sort_order: numberType().int().min(0).max(1e4)
  })).max(500)
})).handler(createSsrRpc("c5090e03c35157830dbf4b67c75eab1b61c1146addca9903133d91e05fb3430d"));
const deletePage = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("37e9f52955488aecb3b31d15d5353ac51576cb55a5ea4b804be2f16203dea37a"));
const registerPageFile = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  page_id: stringType().uuid(),
  name: stringType().min(1).max(255),
  mime: stringType().min(1).max(100),
  storage_path: stringType().min(1).max(500),
  is_image: booleanType()
})).handler(createSsrRpc("9b3571acb7c9623fe10b6a5af8e7a2cce1b78a1da96f2a015ffc0986ce3627cc"));
const deletePageFile = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("34f9fa72d0a0565565ddd9ed8ded62e37f2f939b547ffc7e9df573090a91b117"));
const listPagesPublic = createServerFn({
  method: "GET"
}).handler(createSsrRpc("7a1c08c3655eaa9455b41f4b0d4ece192f79e40d312a29ad7c49da4d0cb5c5f8"));
const getPagePublic = createServerFn({
  method: "POST"
}).validator(objectType({
  slug: stringType().min(1).max(80).regex(/^[a-z0-9-]+$/)
})).handler(createSsrRpc("5f8eacaf319e0a873ef759c0a0abb4d3496c0bbcd41265ad34a76b1945cac701"));
const isOwner = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("ee80e9cccea306228603e93ccaed1b271e87884066063040fc503c0fb8bec754"));
const listUsersWithRoles = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("c8bce056c4058e2437e7cff8c66ed47a718b995c993780b7a569a122494bf466"));
const grantAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(createSsrRpc("926f1955b5009cc18127ccc4680b2dba1cbdf251e3f45451c02f443a1b8fc4eb"));
const suspendUser = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid(),
  durationHours: numberType().min(1).max(87600)
})).handler(createSsrRpc("d4e7b2a01d72ac2584305d9eb478f1022a675a080fa0e8e0940aa98e956aed7e"));
const unsuspendUser = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(createSsrRpc("30a76f3293eba43737e48935fa9c9a42d7b95b57d32225bf752c42adbddc7f79"));
const deleteUser = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(createSsrRpc("6825df580faeca88f7d9ef3e1218c16ef32fd7ee1ff3bd0b96717bcccd44ccfb"));
const checkSuspended = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("d1e38daa57bd29e0ceac30bd688d76f532934ad9d949e285afda64247b1b5a8a"));
const autoGrantAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("0cfd95c1c8f2a63822e1c7fe1f9efe1ab3f5bee7eebf2dbf874eaac368d98e2c"));
const revokeAdmin = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  userId: stringType().uuid()
})).handler(createSsrRpc("7c7aebea926d11b77e9b30de610c6f7cfd186c824e84f26ff09bf36a015f7df4"));
const NAV_PRIMARY = [
  { label: "Home", to: "/", icon: House },
  { label: "Explorer", to: "/explorer", icon: ChartColumn },
  { label: "Predictor", to: "/predictor", icon: Sparkles },
  { label: "Courses", to: "/courses", icon: BookOpen },
  { label: "My Mocks", to: "/mocks", icon: ChartLine, authOnly: true }
];
function AppSidebar({ collapsed, onToggle }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [session, setSession] = reactExports.useState(null);
  const [isAdminOrOwner, setIsAdminOrOwner] = reactExports.useState(false);
  const listPages = useServerFn(listPagesPublic);
  const checkAdmin = useServerFn(isAdmin);
  const checkOwner = useServerFn(isOwner);
  const pagesQ = useQuery({ queryKey: ["pages-nav"], queryFn: () => listPages() });
  reactExports.useEffect(() => {
    supabase.auth.getSession().then(({ data: data2 }) => setSession(data2.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  reactExports.useEffect(() => {
    if (!session) {
      setIsAdminOrOwner(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const [a, o] = await Promise.all([checkAdmin(), checkOwner()]);
        if (!cancelled) setIsAdminOrOwner(a.isAdmin || o.isOwner);
      } catch {
        if (!cancelled) setIsAdminOrOwner(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [session]);
  const sidebarPages = (pagesQ.data || []).filter((p) => p.placement === "sidebar").sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const signedIn = !!session;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "aside",
    {
      className: `relative flex flex-col border-r border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] text-[var(--sidebar-fg)] transition-all duration-200 ${collapsed ? "w-16" : "w-60"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: onToggle,
            "aria-label": collapsed ? "Expand sidebar" : "Collapse sidebar",
            className: "absolute -right-3 top-4 z-10 grid h-6 w-6 place-items-center rounded-full border border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] text-[var(--sidebar-fg)] shadow hover:opacity-80",
            children: collapsed ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-3 w-3" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex items-center gap-2 px-4 py-4 ${collapsed ? "justify-center px-2" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-8 w-8 place-items-center rounded-md bg-blue-600 text-sm font-bold text-white", children: "G" }),
              !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Grade Explorer" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex-1 overflow-y-auto px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1", children: [
            NAV_PRIMARY.map((item) => {
              if (item.authOnly && !signedIn) return null;
              const active = pathname === item.to;
              const Icon = item.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: item.to,
                  className: `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${active ? "bg-blue-600 text-white" : "text-[var(--sidebar-fg)] hover:bg-[var(--sidebar-hover)]"} ${collapsed ? "justify-center" : ""}`,
                  title: collapsed ? item.label : void 0,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 shrink-0" }),
                    !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.label })
                  ]
                }
              ) }, item.to);
            }),
            isAdminOrOwner && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/admin",
                className: `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-[var(--sidebar-hover)] ${pathname.startsWith("/admin") ? "bg-blue-600 text-white" : ""} ${collapsed ? "justify-center" : ""}`,
                title: collapsed ? "Admin" : void 0,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 shrink-0" }),
                  !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Admin" })
                ]
              }
            ) })
          ] }),
          sidebarPages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
            !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-[var(--sidebar-muted)]", children: "Pages" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: sidebarPages.map((p) => {
              const active = pathname === `/p/${p.slug}`;
              return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/p/$slug",
                  params: { slug: p.slug },
                  className: `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${active ? "bg-blue-600 text-white" : "hover:bg-[var(--sidebar-hover)]"} ${collapsed ? "justify-center" : ""}`,
                  title: collapsed ? p.title : void 0,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 shrink-0" }),
                    !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: p.title })
                  ]
                }
              ) }, p.slug);
            }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-[var(--sidebar-border)] px-2 py-3", children: signedIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/profile",
              className: `flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-[var(--sidebar-hover)] ${collapsed ? "justify-center" : ""}`,
              title: collapsed ? "Profile" : void 0,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { className: "h-4 w-4 shrink-0" }),
                !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Profile" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: async () => {
                await supabase.auth.signOut();
              },
              className: `flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-500 hover:bg-[var(--sidebar-hover)] ${collapsed ? "justify-center" : ""}`,
              title: collapsed ? "Sign out" : void 0,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4 shrink-0" }),
                !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sign out" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/auth",
            className: `flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-[var(--sidebar-hover)] ${collapsed ? "justify-center" : ""}`,
            title: collapsed ? "Sign in" : void 0,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4 shrink-0" }),
              !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sign in" })
            ]
          }
        ) })
      ]
    }
  );
}
const COLUMNS = ["Resources", "Dashboard", "Company", "Subjects"];
function SiteFooter() {
  const listPages = useServerFn(listPagesPublic);
  const pagesQ = useQuery({ queryKey: ["pages-nav"], queryFn: () => listPages() });
  const grouped = /* @__PURE__ */ new Map();
  for (const col of COLUMNS) grouped.set(col, []);
  for (const p of pagesQ.data || []) {
    if (p.placement !== "footer") continue;
    const col = COLUMNS.includes(p.footer_column) ? p.footer_column : "Resources";
    grouped.get(col).push({ slug: p.slug, title: p.title, sort_order: p.sort_order ?? 0 });
  }
  for (const arr of grouped.values()) arr.sort((a, b) => a.sort_order - b.sort_order);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-12 border-t border-[var(--border)] bg-[var(--sidebar-bg)] text-[var(--sidebar-fg)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4", children: COLUMNS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-3 text-sm font-semibold text-[var(--sidebar-fg)]", children: col }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2", children: [
        grouped.get(col).length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "text-xs text-[var(--sidebar-muted)]", children: "—" }),
        grouped.get(col).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/p/$slug",
            params: { slug: p.slug },
            className: "text-sm text-[var(--sidebar-muted)] hover:text-[var(--sidebar-fg)]",
            children: p.title
          }
        ) }, p.slug))
      ] })
    ] }, col)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[var(--sidebar-border)] px-6 py-4 text-center text-xs text-[var(--sidebar-muted)]", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Grade Explorer — Data for reference only."
    ] })
  ] });
}
const recordVisit = createServerFn({
  method: "POST"
}).validator(objectType({
  path: stringType().min(1).max(500)
})).handler(createSsrRpc("27b1c4b97bced710da9b28f4772077bff9c0e5b880f1015efb5aeef7cc00ff14"));
const getDashboardStats = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("db8429c889ceb90e6657086700b3115588d3cdae3b05d07a10058fb5e9111aa3"));
function VisitTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const record = useServerFn(recordVisit);
  reactExports.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (cancelled) return;
        await record({ data: { path: pathname } });
      } catch {
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pathname]);
  return null;
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$f = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lovable App" },
      {
        name: "description",
        content: "Grade Explorer is a web application that visualizes grade boundaries for educational assessments."
      },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Lovable App" },
      {
        property: "og:description",
        content: "Grade Explorer is a web application that visualizes grade boundaries for educational assessments."
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Lovable App" },
      {
        name: "twitter:description",
        content: "Grade Explorer is a web application that visualizes grade boundaries for educational assessments."
      },
      {
        property: "og:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d64908d7-81da-4312-9ed6-d3587300a476/id-preview-8363239a--233d27e5-1a5a-4813-80c1-d18a19376f34.lovable.app-1780566578289.png"
      },
      {
        name: "twitter:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d64908d7-81da-4312-9ed6-d3587300a476/id-preview-8363239a--233d27e5-1a5a-4813-80c1-d18a19376f34.lovable.app-1780566578289.png"
      }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$f.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = reactExports.useState(false);
  reactExports.useEffect(() => {
    function writeTokenCookie(token) {
      if (token) {
        document.cookie = `sb-auth-token=${encodeURIComponent(token)}; path=/; SameSite=Lax`;
      } else {
        document.cookie = "sb-auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      }
    }
    supabase.auth.getSession().then(({ data }) => {
      writeTokenCookie(data.session?.access_token ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      writeTokenCookie(session?.access_token ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);
  const chromeless = pathname === "/auth" || pathname.startsWith("/admin");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "top-right" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(VisitTracker, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(UserMenu, {}),
    chromeless ? /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AppSidebar, { collapsed, onToggle: () => setCollapsed((c) => !c) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-1 flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
      ] })
    ] })
  ] });
}
const $$splitComponentImporter$e = () => import("./predictor-B7EO3QLN.mjs");
const Route$e = createFileRoute("/predictor")({
  head: () => ({
    meta: [{
      title: "Mock Grade Predictor — Grade Explorer"
    }, {
      name: "description",
      content: "Enter your raw mock mark and see what grade it would have achieved in every year from 2019 to 2026 across UK exam boards."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./explorer-D_0aDPa6.mjs");
const Route$d = createFileRoute("/explorer")({
  head: () => ({
    meta: [{
      title: "Grade Boundary Explorer — Grade Explorer"
    }, {
      name: "description",
      content: "Explore UK exam grade boundaries with historical data, 2026 predictions, paper-by-paper breakdown."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./courses-BFsOu0JM.mjs");
const Route$c = createFileRoute("/courses")({
  head: () => ({
    meta: [{
      title: "Courses — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./auth-DClhbL_l.mjs");
const Route$b = createFileRoute("/auth")({
  head: () => ({
    meta: [{
      title: "Sign in — Grade Explorer"
    }]
  }),
  validateSearch: (search) => ({
    suspended: search.suspended
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./route-BFsOu0JM.mjs");
const Route$a = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    let user;
    try {
      const {
        data,
        error
      } = await supabase.auth.getUser();
      if (error || !data.user) {
        throw redirect({
          to: "/auth"
        });
      }
      user = data.user;
    } catch (e) {
      if (e instanceof Response || e && typeof e === "object" && "isRedirect" in e) throw e;
      console.error("[auth] session invalid, signing out", e);
      if (typeof window !== "undefined") {
        await supabase.auth.signOut();
      }
      throw redirect({
        to: "/auth"
      });
    }
    try {
      const result = await checkSuspended();
      if (result.suspended) {
        const until = result.suspendedUntil ? new Date(result.suspendedUntil).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }) : "an unknown date";
        throw redirect({
          to: "/auth",
          search: {
            suspended: `Account suspended until ${until}`
          }
        });
      }
    } catch (e) {
      if (e instanceof Response || e && typeof e === "object" && "isRedirect" in e) throw e;
      console.error("[auth] error checking suspension status", e);
    }
    const TERMS_KEY = "gradeexplorer_terms_accepted";
    const accepted = typeof window !== "undefined" && localStorage.getItem(TERMS_KEY);
    if (!accepted) {
      throw redirect({
        to: "/p/terms-and-privacy"
      });
    }
    return {
      user
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./index-C0YnuJJC.mjs");
const Route$9 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Grade Explorer — Exam revision tools for GCSE & A-Level"
    }, {
      name: "description",
      content: "Grade boundaries, past papers, mock tracking, and predicted grades for UK students."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./courses.index-DM73VaNV.mjs");
const Route$8 = createFileRoute("/courses/")({
  head: () => ({
    meta: [{
      title: "Courses — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./admin.index-D6pnRGON.mjs");
const Route$7 = createFileRoute("/admin/")({
  head: () => ({
    meta: [{
      title: "Admin — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./p._slug-BUv677lD.mjs");
const Route$6 = createFileRoute("/p/$slug")({
  head: () => ({
    meta: [{
      title: "Page — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./courses._slug-BFsOu0JM.mjs");
const Route$5 = createFileRoute("/courses/$slug")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./admin.courses-CSxwF395.mjs");
const Route$4 = createFileRoute("/admin/courses")({
  head: () => ({
    meta: [{
      title: "Courses Admin — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./profile-DIHPNk_j.mjs");
const Route$3 = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [{
      title: "My Profile"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./mocks-DrA-wHzk.mjs");
const Route$2 = createFileRoute("/_authenticated/mocks")({
  head: () => ({
    meta: [{
      title: "My mocks — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./courses._slug.index-NxtXxE2g.mjs");
const Route$1 = createFileRoute("/courses/$slug/")({
  head: () => ({
    meta: [{
      title: "Course — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./courses._slug._section-CM-i5fOY.mjs");
const Route = createFileRoute("/courses/$slug/$section")({
  head: () => ({
    meta: [{
      title: "Course — Grade Explorer"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const PredictorRoute = Route$e.update({
  id: "/predictor",
  path: "/predictor",
  getParentRoute: () => Route$f
});
const ExplorerRoute = Route$d.update({
  id: "/explorer",
  path: "/explorer",
  getParentRoute: () => Route$f
});
const CoursesRoute = Route$c.update({
  id: "/courses",
  path: "/courses",
  getParentRoute: () => Route$f
});
const AuthRoute = Route$b.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$f
});
const AuthenticatedRouteRoute = Route$a.update({
  id: "/_authenticated",
  getParentRoute: () => Route$f
});
const IndexRoute = Route$9.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$f
});
const CoursesIndexRoute = Route$8.update({
  id: "/",
  path: "/",
  getParentRoute: () => CoursesRoute
});
const AdminIndexRoute = Route$7.update({
  id: "/admin/",
  path: "/admin/",
  getParentRoute: () => Route$f
});
const PSlugRoute = Route$6.update({
  id: "/p/$slug",
  path: "/p/$slug",
  getParentRoute: () => Route$f
});
const CoursesSlugRoute = Route$5.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => CoursesRoute
});
const AdminCoursesRoute = Route$4.update({
  id: "/admin/courses",
  path: "/admin/courses",
  getParentRoute: () => Route$f
});
const AuthenticatedProfileRoute = Route$3.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedMocksRoute = Route$2.update({
  id: "/mocks",
  path: "/mocks",
  getParentRoute: () => AuthenticatedRouteRoute
});
const CoursesSlugIndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => CoursesSlugRoute
});
const CoursesSlugSectionRoute = Route.update({
  id: "/$section",
  path: "/$section",
  getParentRoute: () => CoursesSlugRoute
});
const AuthenticatedRouteRouteChildren = {
  AuthenticatedMocksRoute,
  AuthenticatedProfileRoute
};
const AuthenticatedRouteRouteWithChildren = AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren);
const CoursesSlugRouteChildren = {
  CoursesSlugSectionRoute,
  CoursesSlugIndexRoute
};
const CoursesSlugRouteWithChildren = CoursesSlugRoute._addFileChildren(
  CoursesSlugRouteChildren
);
const CoursesRouteChildren = {
  CoursesSlugRoute: CoursesSlugRouteWithChildren,
  CoursesIndexRoute
};
const CoursesRouteWithChildren = CoursesRoute._addFileChildren(CoursesRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AuthenticatedRouteRoute: AuthenticatedRouteRouteWithChildren,
  AuthRoute,
  CoursesRoute: CoursesRouteWithChildren,
  ExplorerRoute,
  PredictorRoute,
  AdminCoursesRoute,
  PSlugRoute,
  AdminIndexRoute
};
const routeTree = Route$f._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$b as R,
  autoGrantAdmin as a,
  upsertPage as b,
  deletePageFile as c,
  deletePage as d,
  isOwner as e,
  listUsersWithRoles as f,
  getDashboardStats as g,
  grantAdmin as h,
  isAdmin as i,
  revokeAdmin as j,
  unsuspendUser as k,
  listPagesAdmin as l,
  deleteUser as m,
  reorderPages as n,
  Route$6 as o,
  getPagePublic as p,
  listPagesPublic as q,
  registerPageFile as r,
  suspendUser as s,
  createSsrRpc as t,
  useServerFn as u,
  Route$1 as v,
  Route as w,
  router as x
};
