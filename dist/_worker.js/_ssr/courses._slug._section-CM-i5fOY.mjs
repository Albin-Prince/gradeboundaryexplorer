import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { w as Route, u as useServerFn } from "./router--_lUVR2x.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { r as getSectionPublic } from "./courses.functions-CyqipOcw.mjs";
import "../_libs/sonner.mjs";

import "../_libs/seroval.mjs";
import { g as ChevronDown, C as ChevronRight, i as CircleCheck, j as Circle } from "../_libs/lucide-react.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";


import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "./client-CO-Vn1ZS.mjs";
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
import "./server-CLXwMKL-.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "./auth-middleware-DYct5iWZ.mjs";
import "../_libs/zod.mjs";
function PapersView({ groups }) {
  if (!groups || groups.length === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "No content yet." });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-10", children: groups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-[var(--text-main)]", children: g.title }),
    g.subgroups.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-[var(--text-main)]", children: s.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-[var(--border)] border-t border-[var(--border)]", children: [
        s.rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-wrap items-center justify-between gap-3 py-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[var(--text-main)]", children: r.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-sm", children: r.buttons.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-3", children: [
                i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[var(--text-muted)]", children: "|" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: b.url || b.signed_url || "#",
                    target: "_blank",
                    rel: "noreferrer",
                    className: "font-medium text-green-500 hover:underline",
                    children: b.label
                  }
                )
              ] }, b.id)) })
            ]
          },
          r.id
        )),
        s.rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-3 text-sm text-[var(--text-muted)]", children: "No papers." })
      ] })
    ] }, s.id))
  ] }, g.id)) });
}
function buildTree(nodes) {
  const map = /* @__PURE__ */ new Map();
  nodes.forEach((n) => map.set(n.id, { ...n, children: [] }));
  const roots = [];
  nodes.forEach((n) => {
    if (n.parent_id && map.has(n.parent_id)) map.get(n.parent_id).children.push(map.get(n.id));
    else roots.push(map.get(n.id));
  });
  const sortRec = (arr) => {
    arr.sort((a, b) => a.sort_order - b.sort_order);
    arr.forEach((c) => sortRec(c.children));
  };
  sortRec(roots);
  return roots;
}
function NotesView({ nodes }) {
  const tree = reactExports.useMemo(() => buildTree(nodes), [nodes]);
  const firstLeaf = reactExports.useMemo(() => {
    function find(arr) {
      for (const n of arr) {
        if (n.content && n.content.trim()) return n;
        const f = find(n.children);
        if (f) return f;
      }
      return null;
    }
    return find(tree) || tree[0]?.children?.[0] || tree[0] || null;
  }, [tree]);
  const [selected, setSelected] = reactExports.useState(firstLeaf);
  const [expanded, setExpanded] = reactExports.useState(() => {
    const e = {};
    tree.forEach((n) => e[n.id] = true);
    return e;
  });
  if (nodes.length === 0) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "No notes yet." });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[320px_1fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "space-y-1 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-3", children: tree.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      TreeBranch,
      {
        node: n,
        depth: 0,
        expanded,
        setExpanded,
        selected,
        setSelected
      },
      n.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("article", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6", children: selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-4 text-2xl font-bold text-[var(--text-main)]", children: selected.title }),
      selected.content?.trim() ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "notes-content rich-text-content max-w-none text-[var(--text-main)]",
          dangerouslySetInnerHTML: { __html: selected.content }
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "Select a topic from the left." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "Select a topic from the left." }) })
  ] });
}
function TreeBranch({ node, depth, expanded, setExpanded, selected, setSelected }) {
  const hasChildren = node.children?.length > 0;
  const isOpen = expanded[node.id];
  const isSelected = selected?.id === node.id;
  const isLeaf = !hasChildren;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `group flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${isSelected ? "bg-blue-600/10 text-blue-500" : "hover:bg-[var(--card-alt-bg)]"}`,
        style: { paddingLeft: 8 + depth * 14 },
        children: [
          hasChildren ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setExpanded((e) => ({ ...e, [node.id]: !e[node.id] })),
              className: "grid h-5 w-5 place-items-center",
              children: isOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-5 w-5 place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-green-500" }) }),
          !isLeaf && depth === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-3 w-3 text-[var(--text-muted)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSelected(node), className: "flex-1 truncate text-left", children: node.title })
        ]
      }
    ),
    hasChildren && isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: node.children.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      TreeBranch,
      {
        node: c,
        depth: depth + 1,
        expanded,
        setExpanded,
        selected,
        setSelected
      },
      c.id
    )) })
  ] });
}
function SectionPage() {
  const {
    slug,
    section
  } = Route.useParams();
  const fn = useServerFn(getSectionPublic);
  const q = useQuery({
    queryKey: ["section", slug, section],
    queryFn: () => fn({
      data: {
        courseSlug: slug,
        sectionSlug: section
      }
    }),
    retry: false
  });
  if (q.isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 text-sm text-[var(--text-muted)]", children: "Loading…" });
  if (q.isError || !q.data) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold", children: "Section not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", className: "text-blue-500 hover:underline", children: "← All courses" })
  ] });
  const {
    course,
    section: sec,
    groups,
    nodes
  } = q.data;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl space-y-6 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-[var(--text-muted)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", className: "hover:underline", children: "Courses" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses/$slug", params: {
        slug: course.slug
      }, className: "hover:underline", children: course.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: sec.title })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold", children: sec.title }) }),
    sec.kind === "papers" ? /* @__PURE__ */ jsxRuntimeExports.jsx(PapersView, { groups }) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotesView, { nodes })
  ] });
}
export {
  SectionPage as component
};
