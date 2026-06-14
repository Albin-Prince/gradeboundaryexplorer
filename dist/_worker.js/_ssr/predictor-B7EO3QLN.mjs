import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DATA, g as gradeForMark, G as GRADE_COLORS, a as gradesFor, p as predict } from "./grade-utils-DxIIsDMU.mjs";
import { T as ThemeToggle } from "./ThemeToggle-BwG6SoVo.mjs";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, b as Cell } from "../_libs/recharts.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/unenv.mjs";




import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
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
function Predictor() {
  const [qual, setQual] = reactExports.useState("");
  const [board, setBoard] = reactExports.useState("");
  const [subject, setSubject] = reactExports.useState("");
  const [tier, setTier] = reactExports.useState("");
  const [mark, setMark] = reactExports.useState("");
  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];
  const effectiveTier = tier || (tiers.length === 1 ? tiers[0] : "");
  const yearsData = subjData && effectiveTier ? subjData.years[effectiveTier] : null;
  const maxMark = subjData && effectiveTier ? subjData.max_mark[effectiveTier] : 0;
  const chartData = reactExports.useMemo(() => {
    if (!yearsData || mark === "" || !qual) return [];
    const years = Object.keys(yearsData).map(Number).sort((a, b) => a - b);
    const rows = years.map((y) => {
      const g = gradeForMark(Number(mark), yearsData[String(y)], qual);
      return {
        year: String(y),
        grade: g,
        value: Math.max(1, gradesFor(qual).length - gradesFor(qual).indexOf(g)),
        color: GRADE_COLORS[g] || "#6b7280"
      };
    });
    const pred = predict(yearsData);
    if (pred) {
      const g = gradeForMark(Number(mark), pred, qual);
      rows.push({
        year: "2026*",
        grade: g,
        value: Math.max(1, gradesFor(qual).length - gradesFor(qual).indexOf(g)),
        color: GRADE_COLORS[g] || "#6b7280"
      });
    }
    return rows;
  }, [yearsData, mark, qual]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--bg)] text-[var(--text-main)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-sm text-[var(--text-muted)] hover:underline", children: "← Explorer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold", children: "Mock Grade Predictor" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/mocks", className: "text-sm text-blue-500 hover:underline", children: "My mocks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-5xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 md:grid-cols-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sel, { label: "Qualification", value: qual, onChange: (v) => {
          setQual(v);
          setBoard("");
          setSubject("");
          setTier("");
        }, options: quals }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sel, { label: "Board", value: board, onChange: (v) => {
          setBoard(v);
          setSubject("");
          setTier("");
        }, options: boards, disabled: !qual }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sel, { label: "Subject", value: subject, onChange: (v) => {
          setSubject(v);
          setTier("");
        }, options: subjects, disabled: !board }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sel, { label: "Tier", value: tier, onChange: setTier, options: tiers, disabled: !subjData || tiers.length <= 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase tracking-widest text-[var(--text-muted)]", children: "Your mark" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, max: maxMark || 999, value: mark, onChange: (e) => setMark(e.target.value === "" ? "" : Number(e.target.value)), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]", placeholder: maxMark ? `/ ${maxMark}` : "—" })
        ] })
      ] }),
      yearsData && mark !== "" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-1 text-lg font-semibold", children: [
          mark,
          " / ",
          maxMark,
          " → grade by year"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 text-sm text-[var(--text-muted)]", children: "2026 is predicted from historical trend (marked *)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
          width: "100%",
          height: 320
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: chartData, margin: {
          top: 20,
          right: 20,
          left: 0,
          bottom: 0
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "year", stroke: "var(--text-muted)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { hide: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "var(--card-bg)",
            border: "1px solid var(--border)"
          }, formatter: (_v, _n, p) => [p.payload.grade, "Grade"] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "value", radius: [6, 6, 0, 0], children: chartData.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: d.color }, i)) })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid grid-cols-4 gap-2 md:grid-cols-8", children: chartData.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-[var(--border)] p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[var(--text-muted)]", children: d.year }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 inline-block rounded-full px-3 py-1 text-sm font-bold text-white", style: {
            background: d.color
          }, children: d.grade })
        ] }, d.year)) })
      ] }),
      (!yearsData || mark === "") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-10 text-center text-[var(--text-muted)]", children: "Choose a subject and enter a mark to see the prediction." })
    ] })
  ] });
}
function Sel({
  label,
  value,
  onChange,
  options,
  disabled
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase tracking-widest text-[var(--text-muted)]", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value, onChange: (e) => onChange(e.target.value), disabled, className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)] disabled:opacity-50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select..." }),
      options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
    ] })
  ] });
}
export {
  Predictor as component
};
