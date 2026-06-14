import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { v as Route$1, u as useServerFn } from "./router--_lUVR2x.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { q as getCoursePublic } from "./courses.functions-CyqipOcw.mjs";
import "../_libs/sonner.mjs";

import "../_libs/seroval.mjs";
import { F as FileText, N as NotebookPen } from "../_libs/lucide-react.mjs";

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
function CoursePage() {
  const {
    slug
  } = Route$1.useParams();
  const fn = useServerFn(getCoursePublic);
  const q = useQuery({
    queryKey: ["course", slug],
    queryFn: () => fn({
      data: {
        slug
      }
    }),
    retry: false
  });
  if (q.isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 text-sm text-[var(--text-muted)]", children: "Loading…" });
  if (q.isError || !q.data) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold", children: "Course not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", className: "text-blue-500 hover:underline", children: "← All courses" })
  ] });
  const c = q.data;
  const sections = c.sections || [];
  const classified = sections.filter((s) => s.classification?.trim());
  const unclassified = sections.filter((s) => !s.classification?.trim());
  const classGroups = classified.reduce((acc, s) => {
    const key = s.classification.trim();
    if (!acc[key]) acc[key] = [];
    acc[key].push(s);
    return acc;
  }, {});
  const classNames = Object.keys(classGroups);
  const hasClassification = classNames.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl space-y-6 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-[var(--text-muted)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", className: "hover:underline", children: "Courses" }),
      c.qualification && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.qualification })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.title })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold", children: c.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex flex-wrap items-center gap-2", children: [
        c.qualification && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-blue-600/10 px-2 py-0.5 text-xs font-semibold text-blue-500", children: c.qualification }),
        c.exam_board && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[var(--text-muted)]", children: c.exam_board })
      ] })
    ] }),
    sections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "No sections yet." }) : hasClassification ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
      classNames.map((cls) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-lg font-bold", children: cls }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionGrid, { sections: classGroups[cls], courseSlug: c.slug })
      ] }, cls)),
      unclassified.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-lg font-bold", children: "General" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionGrid, { sections: unclassified, courseSlug: c.slug })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SectionGrid, { sections, courseSlug: c.slug })
  ] });
}
function SectionGrid({
  sections,
  courseSlug
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/courses/$slug/$section", params: {
    slug: courseSlug,
    section: s.slug
  }, className: "flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-colors hover:border-blue-500 hover:bg-[var(--card-alt-bg)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-600/10 text-blue-500", children: s.kind === "papers" ? /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotebookPen, { className: "h-5 w-5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-semibold", children: s.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-xs capitalize text-[var(--text-muted)]", children: s.kind })
    ] })
  ] }, s.id)) });
}
export {
  CoursePage as component
};
