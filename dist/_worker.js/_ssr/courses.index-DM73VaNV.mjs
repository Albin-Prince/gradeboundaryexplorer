import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./router--_lUVR2x.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { l as listCoursesPublic } from "./courses.functions-CyqipOcw.mjs";
import "../_libs/sonner.mjs";

import "../_libs/seroval.mjs";
import { B as BookOpen } from "../_libs/lucide-react.mjs";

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
const QUAL_ORDER = ["GCSE", "A-Level", "Other"];
function CoursesIndex() {
  const fn = useServerFn(listCoursesPublic);
  const q = useQuery({
    queryKey: ["courses-public"],
    queryFn: () => fn(),
    retry: false
  });
  const courses = q.data || [];
  const grouped = QUAL_ORDER.reduce((acc, qual) => {
    const list = courses.filter((c) => (c.qualification || "GCSE") === qual);
    if (list.length) acc[qual] = list;
    return acc;
  }, {});
  const extraQuals = [...new Set(courses.map((c) => c.qualification || "GCSE"))].filter((q2) => !QUAL_ORDER.includes(q2));
  extraQuals.forEach((qual) => {
    grouped[qual] = courses.filter((c) => c.qualification === qual);
  });
  const sections = Object.keys(grouped);
  const flat = sections.length <= 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl space-y-8 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold", children: "Courses" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[var(--text-muted)]", children: "Past papers, mark schemes, and revision notes." })
    ] }),
    q.isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "Loading…" }),
    !q.isLoading && courses.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "No courses yet. Admins can add them from the admin dashboard." }),
    flat ? courses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(CourseGrid, { courses }) : sections.map((qual) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-4 text-xl font-bold", children: qual }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CourseGrid, { courses: grouped[qual] })
    ] }, qual))
  ] });
}
function CourseGrid({
  courses
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: courses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/courses/$slug", params: {
    slug: c.slug
  }, className: "group flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-colors hover:border-blue-500 hover:bg-[var(--card-alt-bg)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-600/10 text-blue-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-base font-semibold text-[var(--text-main)]", children: c.title }),
      c.exam_board && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 truncate text-xs text-[var(--text-muted)]", children: c.exam_board })
    ] })
  ] }, c.id)) });
}
export {
  CoursesIndex as component
};
