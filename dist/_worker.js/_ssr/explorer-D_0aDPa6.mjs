import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DATA, p as predict, b as GCSE_GRADES, A as A_GRADES, G as GRADE_COLORS } from "./grade-utils-DxIIsDMU.mjs";
import { T as ThemeToggle } from "./ThemeToggle-BwG6SoVo.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/unenv.mjs";




import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
function ExplorerPage() {
  const [qual, setQual] = reactExports.useState("");
  const [board, setBoard] = reactExports.useState("");
  const [subject, setSubject] = reactExports.useState("");
  const [tier, setTier] = reactExports.useState("");
  const [paper, setPaper] = reactExports.useState("Overall");
  const [showPct, setShowPct] = reactExports.useState(false);
  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];
  reactExports.useEffect(() => {
    setBoard("");
    setSubject("");
    setTier("");
  }, [qual]);
  reactExports.useEffect(() => {
    setSubject("");
    setTier("");
  }, [board]);
  reactExports.useEffect(() => {
    setTier(subjData && subjData.tiers.length === 1 ? subjData.tiers[0] : "");
  }, [subject]);
  const showing = subjData && tier && subjData.years[tier];
  const gradeOrder = qual === "GCSE" ? GCSE_GRADES : A_GRADES;
  const yearsData = showing ? subjData.years[tier] : null;
  const maxMark = showing ? subjData.max_mark[tier] : 0;
  const pred = reactExports.useMemo(() => yearsData ? predict(yearsData) : null, [yearsData]);
  const sortedYears = reactExports.useMemo(() => yearsData ? Object.keys(yearsData).map(Number).sort((a, b) => b - a) : [], [yearsData]);
  const fmt = (v) => {
    if (v == null) return "—";
    if (!showPct || !maxMark) return String(v);
    return `${Math.round(v / maxMark * 100)}%`;
  };
  const papers = ["Overall", "Paper 1", "Paper 2", "Paper 3"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-6 flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-sm text-[var(--text-muted)] hover:underline", children: "Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold", children: "Grade Boundary Explorer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[var(--text-muted)]", children: "Pick a qualification, board, subject and tier to see historical boundaries and a 2026 prediction." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-6 grid gap-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow md:grid-cols-3 lg:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Qualification", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { value: qual, onChange: setQual, options: quals }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Exam Board", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { value: board, onChange: setBoard, options: boards, disabled: !qual }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Subject", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { value: subject, onChange: setSubject, options: subjects, disabled: !board }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Tier", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { value: tier, onChange: setTier, options: tiers, disabled: !subject }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Paper", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { value: paper, onChange: setPaper, options: papers, disabled: !showing }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "col-span-full mt-1 inline-flex cursor-pointer items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: showPct, onChange: (e) => setShowPct(e.target.checked) }),
        "Show as % of max mark"
      ] })
    ] }),
    !showing ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 text-center text-[var(--text-muted)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-semibold text-[var(--text-main)]", children: "Select options above to begin" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-4 text-2xl font-bold", children: [
        subject,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-normal text-[var(--text-muted)]", children: [
          "(",
          board,
          " ",
          tier,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-6 text-sm text-[var(--text-muted)]", children: [
        "View: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: paper }),
        paper !== "Overall" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-amber-500", children: "— per-paper data not yet imported, showing overall" })
      ] }),
      pred && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0 mb-2 text-lg font-semibold", children: "2026 Boundary Prediction" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid gap-3", style: {
          gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))"
        }, children: gradeOrder.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-[var(--border)] bg-[var(--card-alt-bg)] p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 inline-block rounded-full px-3 py-1 text-sm font-bold text-white", style: {
            background: GRADE_COLORS[g] || "#718096"
          }, children: g }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-bold", children: fmt(pred[g]) })
        ] }, g)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0 mb-2 text-lg font-semibold", children: "Historical Marks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-3 text-sm text-[var(--text-muted)]", children: [
          "Max mark: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: maxMark })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full border-collapse", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left text-sm font-medium text-[var(--text-muted)]", children: "Year" }),
            gradeOrder.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left text-sm font-medium text-[var(--text-muted)]", children: g }, g))
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sortedYears.map((yr) => {
            const marks = yearsData[String(yr)];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border-b border-[var(--border)] p-3 font-semibold", children: yr }),
              gradeOrder.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border-b border-[var(--border)] p-3 text-sm", children: marks && marks[g] != null ? fmt(marks[g]) : "—" }, g))
            ] }, yr);
          }) })
        ] }) })
      ] }),
      pred && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0 mb-4 text-lg font-semibold", children: "Visual Comparison (Predicted 2026)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-[280px] border-b-2 border-[var(--border)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-end justify-around pb-7", children: gradeOrder.map((g) => {
          const v = pred[g];
          const pct = v != null && maxMark > 0 ? Math.round(v / maxMark * 220) : 0;
          const barH = Math.max(4, Math.min(220, pct));
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", style: {
            width: "60px"
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-[var(--text-muted)]", children: fmt(v) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 w-[70%] rounded-t transition-all duration-700", style: {
              height: `${barH}px`,
              background: GRADE_COLORS[g] || "#6b7280"
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm font-bold", children: g })
          ] }, g);
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-center text-xs text-[var(--text-muted)]", children: [
          "Height relative to Max Mark (",
          maxMark,
          ")"
        ] })
      ] })
    ] })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-2 block text-xs uppercase tracking-widest text-[var(--text-muted)]", children: label }),
    children
  ] });
}
function Select({
  value,
  onChange,
  options,
  disabled
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value, onChange: (e) => onChange(e.target.value), disabled, className: "w-full cursor-pointer rounded-md border border-[var(--border)] bg-[var(--card-alt-bg)] p-3 text-sm outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select..." }),
    options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
  ] });
}
function Card({
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow", children });
}
export {
  ExplorerPage as component
};
