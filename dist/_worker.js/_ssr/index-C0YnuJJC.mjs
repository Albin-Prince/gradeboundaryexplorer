import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { T as ThemeToggle } from "./ThemeToggle-BwG6SoVo.mjs";
import { b as ChartColumn, S as Sparkles, B as BookOpen, c as ChartLine } from "../_libs/lucide-react.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/unenv.mjs";




import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
const FEATURES = [{
  icon: ChartColumn,
  title: "Grade Explorer",
  desc: "Browse historical grade boundaries for GCSE and A-Level across all major exam boards.",
  to: "/explorer"
}, {
  icon: Sparkles,
  title: "Mock Predictor",
  desc: "Enter your mock mark and see what grade it would have achieved in any year.",
  to: "/predictor"
}, {
  icon: BookOpen,
  title: "Courses & Past Papers",
  desc: "Revision notes, past papers, and mark schemes organised by subject.",
  to: "/courses"
}, {
  icon: ChartLine,
  title: "My Mocks",
  desc: "Track your mock exam scores over time and spot your progress.",
  to: "/mocks"
}];
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--bg)] text-[var(--text-main)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-[var(--border)] bg-[var(--card-bg)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-6xl items-center justify-between px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-sm font-bold text-white", children: "G" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-bold", children: "Grade Explorer" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-6xl px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-16 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold tracking-tight sm:text-5xl", children: "Ace your exams with confidence" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-4 max-w-2xl text-lg text-[var(--text-muted)]", children: "Grade boundaries, past papers, mock tracking, and predicted grades — everything you need to know where you stand and what to aim for." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap items-center justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/explorer", className: "rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700", children: "Explore grade boundaries" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/predictor", className: "rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-6 py-3 font-semibold text-[var(--text-main)] hover:bg-[var(--card-alt-bg)]", children: "Try the predictor" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: FEATURES.map((f) => {
        const Icon = f.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: f.to, className: "group rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 grid h-10 w-10 place-items-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: f.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[var(--text-muted)]", children: f.desc })
        ] }, f.title);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-[var(--border)] bg-[var(--card-bg)] py-8 text-center text-sm text-[var(--text-muted)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Grade Explorer — Free revision tools for UK students." }) })
  ] });
}
export {
  HomePage as component
};
