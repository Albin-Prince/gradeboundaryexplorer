import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQueryClient, u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as useServerFn, t as createSsrRpc } from "./router--_lUVR2x.mjs";
import { D as DATA, g as gradeForMark } from "./grade-utils-DxIIsDMU.mjs";
import { c as createServerFn } from "./server-CLXwMKL-.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-DYct5iWZ.mjs";
import { T as ThemeToggle } from "./ThemeToggle-BwG6SoVo.mjs";
import "../_libs/sonner.mjs";

import "../_libs/seroval.mjs";
import { R as ResponsiveContainer, L as LineChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, d as Legend, c as Line } from "../_libs/recharts.mjs";
import { o as objectType, s as stringType, r as recordType, n as numberType } from "../_libs/zod.mjs";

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
import "../_libs/lucide-react.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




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
const listPinned = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("c2bbc09bc3354308d3aea42b4724db75b8bcfc01415551c02a9141a4a5ecea01"));
const addPinned = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  qual: stringType().min(1).max(50),
  board: stringType().min(1).max(50),
  subject: stringType().min(1).max(200),
  tier: stringType().min(1).max(50)
})).handler(createSsrRpc("99df5f878776743f568b0ac7d06d86107c411bd20522a945ca76285552c51f54"));
const removePinned = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("a180123ccadc5dc5cfc039de7cf29405da53c8d780ab24a70881e1c735487d48"));
const listMocks = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("1a6fee1f513c794dff14d5546320ee394efa6fe36108dc1f6353ab3546accbfe"));
const addMock = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  qual: stringType().min(1).max(50),
  board: stringType().min(1).max(50),
  subject: stringType().min(1).max(200),
  tier: stringType().min(1).max(50),
  mock_label: stringType().min(1).max(50),
  mock_color: stringType().regex(/^#[0-9a-fA-F]{6}$/),
  mock_date: stringType().regex(/^\d{4}-\d{2}-\d{2}$/),
  marks: recordType(stringType(), numberType().min(0).max(1e3)),
  max_marks: recordType(stringType(), numberType().min(1).max(1e3)),
  notes: stringType().max(500).optional()
})).handler(createSsrRpc("eeb5ee8a12fe1bdd9aa8e6128a7cad8bd2d48c58e8988a9319bf893ac042c81c"));
const deleteMock = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("d31ca9d5f5c82b6b9190e00bd83a399dad181f07817eab7aa8e020166a4a4133"));
const COLOR_PALETTE = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];
function MocksPage() {
  const qc = useQueryClient();
  const pinnedFn = useServerFn(listPinned);
  const mocksFn = useServerFn(listMocks);
  const addPinFn = useServerFn(addPinned);
  const rmPinFn = useServerFn(removePinned);
  const addMockFn = useServerFn(addMock);
  const rmMockFn = useServerFn(deleteMock);
  const pinned = useQuery({
    queryKey: ["pinned"],
    queryFn: () => pinnedFn()
  });
  const mocks = useQuery({
    queryKey: ["mocks"],
    queryFn: () => mocksFn()
  });
  const [qual, setQual] = reactExports.useState("");
  const [board, setBoard] = reactExports.useState("");
  const [subject, setSubject] = reactExports.useState("");
  const [tier, setTier] = reactExports.useState("");
  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];
  async function pin() {
    const t = tier || (tiers.length === 1 ? tiers[0] : "");
    if (!qual || !board || !subject || !t) return;
    await addPinFn({
      data: {
        qual,
        board,
        subject,
        tier: t
      }
    });
    setSubject("");
    setTier("");
    qc.invalidateQueries({
      queryKey: ["pinned"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--bg)] text-[var(--text-main)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b border-[var(--border)] bg-[var(--card-bg)] p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-sm text-[var(--text-muted)] hover:underline", children: "← Explorer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold", children: "My Mocks" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/predictor", className: "text-sm text-blue-500 hover:underline", children: "Predictor" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-6xl space-y-8 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-lg font-semibold", children: "Pin a subject" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 md:grid-cols-5", children: [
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: pin, disabled: !subject, className: "self-end rounded-md bg-blue-600 p-3 text-white disabled:opacity-50", children: "Pin subject" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 text-sm uppercase text-[var(--text-muted)]", children: "Pinned" }),
          pinned.data?.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: pinned.data.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              p.subject,
              " · ",
              p.board,
              " · ",
              p.qual,
              " · ",
              p.tier
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
              await rmPinFn({
                data: {
                  id: p.id
                }
              });
              qc.invalidateQueries({
                queryKey: ["pinned"]
              });
            }, className: "text-xs text-red-500 hover:underline", children: "Remove" })
          ] }, p.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "No pinned subjects yet." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AddMockForm, { pinned: pinned.data || [], onAdded: () => qc.invalidateQueries({
        queryKey: ["mocks"]
      }), addMockFn, mockCount: mocks.data?.length || 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MockProgress, { mocks: mocks.data || [], pinned: pinned.data || [], onDelete: async (id) => {
        await rmMockFn({
          data: {
            id
          }
        });
        qc.invalidateQueries({
          queryKey: ["mocks"]
        });
      } })
    ] })
  ] });
}
function AddMockForm({
  pinned,
  onAdded,
  addMockFn,
  mockCount
}) {
  const [pinIdx, setPinIdx] = reactExports.useState(0);
  const [label, setLabel] = reactExports.useState("");
  const [color, setColor] = reactExports.useState(COLOR_PALETTE[0]);
  const [date, setDate] = reactExports.useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [overall, setOverall] = reactExports.useState("");
  const [p1, setP1] = reactExports.useState("");
  const [p2, setP2] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState("");
  reactExports.useEffect(() => {
    setLabel(`Mock ${mockCount + 1}`);
    setColor(COLOR_PALETTE[mockCount % COLOR_PALETTE.length]);
  }, [mockCount]);
  const pin = pinned[pinIdx];
  const subjData = pin ? DATA[pin.qual]?.[pin.board]?.[pin.subject] : null;
  const maxMark = pin && subjData ? subjData.max_mark[pin.tier] : 0;
  async function submit(e) {
    e.preventDefault();
    if (!pin || overall === "") return;
    setBusy(true);
    setErr("");
    try {
      const marks = {
        overall: Number(overall)
      };
      const max_marks = {
        overall: maxMark
      };
      if (p1 !== "") marks.paper1 = Number(p1);
      if (p2 !== "") marks.paper2 = Number(p2);
      await addMockFn({
        data: {
          qual: pin.qual,
          board: pin.board,
          subject: pin.subject,
          tier: pin.tier,
          mock_label: label,
          mock_color: color,
          mock_date: date,
          marks,
          max_marks
        }
      });
      setOverall("");
      setP1("");
      setP2("");
      onAdded();
    } catch (e2) {
      setErr(e2.message || "Failed");
    } finally {
      setBusy(false);
    }
  }
  if (!pinned.length) return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "Pin a subject above to log mocks." }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-lg font-semibold", children: "Log a mock" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "grid gap-3 md:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase text-[var(--text-muted)]", children: "Subject" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: pinIdx, onChange: (e) => setPinIdx(Number(e.target.value)), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3", children: pinned.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: i, children: [
          p.subject,
          " (",
          p.tier,
          ")"
        ] }, p.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase text-[var(--text-muted)]", children: "Mock label" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: label, onChange: (e) => setLabel(e.target.value), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase text-[var(--text-muted)]", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mb-1 block text-xs uppercase text-[var(--text-muted)]", children: [
          "Overall mark / ",
          maxMark
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, max: maxMark, required: true, value: overall, onChange: (e) => setOverall(e.target.value === "" ? "" : Number(e.target.value)), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase text-[var(--text-muted)]", children: "Paper 1 (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, value: p1, onChange: (e) => setP1(e.target.value === "" ? "" : Number(e.target.value)), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase text-[var(--text-muted)]", children: "Paper 2 (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, value: p2, onChange: (e) => setP2(e.target.value === "" ? "" : Number(e.target.value)), className: "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs uppercase text-[var(--text-muted)]", children: "Color" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: COLOR_PALETTE.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setColor(c), className: "h-8 w-8 rounded-full border-2", style: {
          background: c,
          borderColor: color === c ? "#000" : "transparent"
        } }, c)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 flex items-end", children: [
        err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mr-3 text-sm text-red-500", children: err }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "rounded-md bg-blue-600 px-6 py-3 text-white disabled:opacity-50", children: busy ? "..." : "Save mock" })
      ] })
    ] })
  ] });
}
function MockProgress({
  mocks,
  pinned,
  onDelete
}) {
  const groups = reactExports.useMemo(() => {
    const g = {};
    for (const m of mocks) {
      const k = `${m.qual}|${m.board}|${m.subject}|${m.tier}`;
      (g[k] = g[k] || []).push(m);
    }
    return g;
  }, [mocks]);
  if (!mocks.length) return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "No mocks logged yet." }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: Object.entries(groups).map(([key, list]) => {
    const [qual, board, subject, tier] = key.split("|");
    const subjData = DATA[qual]?.[board]?.[subject];
    const maxMark = subjData?.max_mark[tier] || 100;
    const sorted = [...list].sort((a, b) => a.mock_date.localeCompare(b.mock_date));
    const chartData = sorted.map((m) => ({
      date: m.mock_date,
      label: m.mock_label,
      percent: Math.round(m.marks.overall / (m.max_marks.overall || maxMark) * 100),
      color: m.mock_color
    }));
    const latest = sorted[sorted.length - 1];
    const latestYear = Math.max(...Object.keys(subjData?.years[tier] || {}).map(Number));
    const latestGrade = subjData ? gradeForMark(latest.marks.overall, subjData.years[tier][String(latestYear)], qual) : "?";
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-baseline justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold", children: [
          subject,
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-normal text-[var(--text-muted)]", children: [
            board,
            " · ",
            tier
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
          "Latest:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
            latest.marks.overall,
            "/",
            latest.max_marks.overall
          ] }),
          " ",
          "→ grade",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold text-white", children: latestGrade }),
          " ",
          "(",
          latestYear,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
        width: "100%",
        height: 280
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: chartData, margin: {
        top: 10,
        right: 20,
        left: 0,
        bottom: 0
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "date", stroke: "var(--text-muted)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { domain: [0, 100], unit: "%", stroke: "var(--text-muted)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
          background: "var(--card-bg)",
          border: "1px solid var(--border)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { type: "monotone", dataKey: "percent", name: "% of max", stroke: "#3b82f6", strokeWidth: 2, dot: (props) => {
          const {
            cx,
            cy,
            index
          } = props;
          return /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx, cy, r: 6, fill: chartData[index]?.color || "#3b82f6", stroke: "#fff", strokeWidth: 2 }, index);
        } })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 grid gap-2 md:grid-cols-2", children: sorted.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-3 w-3 rounded-full", style: {
            background: m.mock_color
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: m.mock_label }),
          " · ",
          m.mock_date,
          " · ",
          m.marks.overall,
          "/",
          m.max_marks.overall,
          m.marks.paper1 != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[var(--text-muted)]", children: [
            " · P1: ",
            m.marks.paper1
          ] }),
          m.marks.paper2 != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[var(--text-muted)]", children: [
            " · P2: ",
            m.marks.paper2
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onDelete(m.id), className: "text-xs text-red-500 hover:underline", children: "Delete" })
      ] }, m.id)) })
    ] }, key);
  }) });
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
  MocksPage as component
};
