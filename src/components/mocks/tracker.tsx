import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DATA, GRADE_COLORS, gradeForMark, gradesFor } from "@/lib/grade-utils";
import { subjectLabel } from "@/lib/catalog";

export const COLOR_PALETTE = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#84cc16",
  "#06b6d4",
  "#a855f7",
];

const INPUT =
  "w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-2.5 text-sm text-[var(--text-main)]";

type DraftPaper = { mark: number | ""; max: number | "" };
type MockMode = "full" | "paper1" | "paper2" | "both";

const blankPaper = (): DraftPaper => ({ mark: "", max: "" });
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function percentOf(mark: number, max: number): number {
  if (!Number.isFinite(mark) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((mark / max) * 100)));
}

function overallOf(entry: any) {
  const mark = Number(entry?.marks?.overall);
  const max = Number(entry?.max_marks?.overall);
  const safeMark = Number.isFinite(mark) ? mark : 0;
  const safeMax = Number.isFinite(max) && max > 0 ? max : 1;
  return { mark: safeMark, max: safeMax, percent: percentOf(safeMark, safeMax) };
}

export function isTestEntry(entry: any): boolean {
  return Number(entry?.marks?.__test) === 1;
}

function paperScore(entry: any, key: "paper1" | "paper2") {
  const mark = Number(entry?.marks?.[key]);
  const max = Number(entry?.max_marks?.[key]);
  if (!Number.isFinite(mark) || !Number.isFinite(max) || max <= 0) return null;
  return { mark, max, percent: percentOf(mark, max) };
}

function entryKind(entry: any): string {
  const p1 = paperScore(entry, "paper1");
  const p2 = paperScore(entry, "paper2");
  if (p1 && p2) return "Papers 1 + 2";
  if (p1) return "Paper 1";
  if (p2) return "Paper 2";
  return "Full mock";
}

function shortLabel(value: string, length = 15): string {
  const text = value || "Mock";
  return text.length > length ? text.slice(0, length - 1) + "…" : text;
}

function formatDate(value: string, opts: Intl.DateTimeFormatOptions): string {
  const date = new Date(value + "T00:00:00");
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-GB", opts);
}

function formatMockDate(value: string): string {
  return formatDate(value, { month: "short", year: "2-digit" });
}

function formatLongDate(value: string): string {
  return formatDate(value, { day: "numeric", month: "short", year: "numeric" });
}

function groupBySubject(entries: any[]): [string, any[]][] {
  const groups = new Map<string, any[]>();
  for (const entry of entries) {
    const key = `${entry.qual}|${entry.board}|${entry.subject}|${entry.tier}`;
    const list = groups.get(key);
    if (list) list.push(entry);
    else groups.set(key, [entry]);
  }
  return [...groups.entries()].sort((a, b) =>
    (a[1][0]?.mock_date ?? "").localeCompare(b[1][0]?.mock_date ?? ""),
  );
}

function groupLabel(list: any[]): string {
  const first = list[0];
  return `${subjectLabel(first.board, first.subject)} · ${first.qual} · ${first.tier}`;
}

function defaultMockLabel(mode: MockMode, count: number): string {
  const base = `Mock ${count}`;
  if (mode === "paper1") return `${base} · Paper 1`;
  if (mode === "paper2") return `${base} · Paper 2`;
  if (mode === "both") return `${base} · Papers 1–2`;
  return base;
}

function paperIssue(name: string, paper: DraftPaper): string {
  if (paper.mark === "" && paper.max === "") return `Add ${name}'s score and out-of total.`;
  if (paper.mark === "") return `Add ${name}'s score.`;
  if (paper.max === "") return `Add ${name}'s out-of total.`;
  if (Number(paper.max) <= 0) return `${name}'s out-of total must be more than 0.`;
  if (Number(paper.mark) < 0) return `${name}'s score cannot be negative.`;
  if (Number(paper.mark) > Number(paper.max))
    return `${name}'s score must be between 0 and its out-of total.`;
  return "";
}

export function AddMockForm({
  pinned,
  onAdded,
  addMockFn,
  mockCount,
}: {
  pinned: any[];
  onAdded: () => void;
  addMockFn: any;
  mockCount: number;
}) {
  const [pinIdx, setPinIdx] = useState(0);
  const [label, setLabel] = useState("");
  const [color, setColor] = useState(COLOR_PALETTE[0]);
  const [date, setDate] = useState(today());
  const [mode, setMode] = useState<MockMode>("full");
  const [fullMark, setFullMark] = useState<number | "">("");
  const [fullMax, setFullMax] = useState<number | "">("");
  const [p1, setP1] = useState<DraftPaper>(blankPaper);
  const [p2, setP2] = useState<DraftPaper>(blankPaper);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const pin = pinned[pinIdx];
  const subjData = pin ? DATA[pin.qual]?.[pin.board]?.[pin.subject] : null;
  const maxMark = pin && subjData ? (subjData.max_mark[pin.tier] ?? 0) : 0;

  useEffect(() => {
    if (pinIdx >= pinned.length) setPinIdx(0);
  }, [pinIdx, pinned.length]);

  useEffect(() => {
    setLabel(defaultMockLabel("full", mockCount + 1));
    setColor(COLOR_PALETTE[mockCount % COLOR_PALETTE.length]);
  }, [mockCount]);

  useEffect(() => {
    setMode("full");
    setFullMark("");
    setFullMax(maxMark || "");
    setP1(blankPaper());
    setP2(blankPaper());
    setErr("");
    setLabel(defaultMockLabel("full", mockCount + 1));
  }, [pinIdx, maxMark, mockCount]);

  function chooseMode(next: MockMode) {
    setMode(next);
    setErr("");
    setLabel(defaultMockLabel(next, mockCount + 1));
    setFullMark("");
    setFullMax(maxMark || "");
    setP1(blankPaper());
    setP2(blankPaper());
  }

  const fullIssue =
    fullMark === ""
      ? "Enter your total score."
      : fullMax === ""
        ? "Enter the marks available."
        : Number(fullMax) <= 0
          ? "Marks available must be more than 0."
          : Number(fullMark) < 0
            ? "Your score cannot be negative."
            : Number(fullMark) > Number(fullMax)
              ? "Your score must be between 0 and the marks available."
              : "";
  const singlePaper = mode === "paper1" ? p1 : mode === "paper2" ? p2 : null;
  const singleName = mode === "paper1" ? "Paper 1" : "Paper 2";
  const paperErr =
    mode === "both"
      ? paperIssue("Paper 1", p1) || paperIssue("Paper 2", p2)
      : singlePaper
        ? paperIssue(singleName, singlePaper)
        : "";

  let capturedMark = 0;
  let capturedMax = 0;
  if (mode === "full") {
    capturedMark = Number(fullMark) || 0;
    capturedMax = Number(fullMax) || 0;
  } else if (mode === "paper1") {
    capturedMark = Number(p1.mark) || 0;
    capturedMax = Number(p1.max) || 0;
  } else if (mode === "paper2") {
    capturedMark = Number(p2.mark) || 0;
    capturedMax = Number(p2.max) || 0;
  } else {
    capturedMark = (Number(p1.mark) || 0) + (Number(p2.mark) || 0);
    capturedMax = (Number(p1.max) || 0) + (Number(p2.max) || 0);
  }
  const capturedPercent = percentOf(capturedMark, capturedMax);
  const issue = !pin
    ? "Pin a subject first."
    : !label.trim()
      ? "Give this result a name."
      : !date
        ? "Choose the date you sat it."
        : mode === "full"
          ? fullIssue
          : paperErr;
  const valid = !issue;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid || !pin) {
      setErr(issue);
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const marks: Record<string, number> = { overall: capturedMark };
      const max_marks: Record<string, number> = { overall: capturedMax };
      if (mode === "paper1") {
        marks.paper1 = Number(p1.mark);
        max_marks.paper1 = Number(p1.max);
      } else if (mode === "paper2") {
        marks.paper2 = Number(p2.mark);
        max_marks.paper2 = Number(p2.max);
      } else if (mode === "both") {
        marks.paper1 = Number(p1.mark);
        max_marks.paper1 = Number(p1.max);
        marks.paper2 = Number(p2.mark);
        max_marks.paper2 = Number(p2.max);
      }
      await addMockFn({
        data: {
          qual: pin.qual,
          board: pin.board,
          subject: pin.subject,
          tier: pin.tier,
          mock_label: label.trim(),
          mock_color: color,
          mock_date: date,
          marks,
          max_marks,
        },
      });
      setFullMark("");
      setFullMax(maxMark || "");
      setP1(blankPaper());
      setP2(blankPaper());
      onAdded();
    } catch (e: any) {
      setErr(e.message || "Could not save this result.");
    } finally {
      setBusy(false);
    }
  }

  if (!pinned.length) {
    return (
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
        <p className="text-sm text-[var(--text-muted)]">
          Pin a subject above to log mocks and papers.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
      <h2 className="mb-1 text-lg font-semibold">Log a mock or paper</h2>
      <p className="mb-4 text-xs text-[var(--text-muted)]">
        Log a full mock, Paper 1 or Paper 2 on its own, or both papers together and combine their
        totals. Everything is plotted as a percentage of the marks available.
      </p>
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-4">
        <div className="md:col-span-2">
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Subject</label>
          <select
            value={pinIdx}
            onChange={(e) => setPinIdx(Number(e.target.value))}
            className={INPUT}
          >
            {pinned.map((p, i) => (
              <option key={p.id} value={i}>
                {subjectLabel(p.board, p.subject)} · {p.board} · {p.tier}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            Mock or paper name
          </label>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            maxLength={50}
            className={INPUT}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={INPUT}
          />
        </div>

        <div className="md:col-span-4">
          <span className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            What did you sit?
          </span>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["full", "Full mock"],
                ["paper1", "Paper 1"],
                ["paper2", "Paper 2"],
                ["both", "Papers 1 + 2"],
              ] as [MockMode, string][]
            ).map(([value, text]) => (
              <button
                key={value}
                type="button"
                onClick={() => chooseMode(value)}
                className={
                  "rounded-full border px-4 py-2 text-sm font-medium " +
                  (mode === value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-[var(--border)] bg-[var(--card-bg)]")
                }
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        {mode === "full" && (
          <>
            <div>
              <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Score</label>
              <input
                type="number"
                min={0}
                value={fullMark}
                onChange={(e) => setFullMark(e.target.value === "" ? "" : Number(e.target.value))}
                className={INPUT}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
                Out of
              </label>
              <input
                type="number"
                min={1}
                value={fullMax}
                onChange={(e) => setFullMax(e.target.value === "" ? "" : Number(e.target.value))}
                className={INPUT}
              />
            </div>
          </>
        )}

        {mode !== "full" && mode !== "both" && (
          <PaperFields
            title={singleName}
            paper={mode === "paper1" ? p1 : p2}
            onChange={mode === "paper1" ? setP1 : setP2}
          />
        )}

        {mode === "both" && (
          <div className="md:col-span-4 grid gap-3 sm:grid-cols-2">
            <PaperFields title="Paper 1" paper={p1} onChange={setP1} />
            <PaperFields title="Paper 2" paper={p2} onChange={setP2} />
          </div>
        )}

        <div className="md:col-span-4 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            Colour
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-9 w-12 rounded border border-[var(--border)] bg-transparent p-1"
            />
          </label>
          <span className="rounded-full bg-[var(--table-head-bg)] px-3 py-1 text-xs font-semibold tabular-nums">
            {capturedMax > 0
              ? `${capturedMark}/${capturedMax} · ${capturedPercent}%`
              : "Add marks to preview"}
          </span>
          <button
            type="submit"
            disabled={busy}
            className="rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Saving…" : "Save mock"}
          </button>
          {err && <span className="text-xs text-red-500">{err}</span>}
        </div>
      </form>
    </section>
  );
}

function PaperFields({
  title,
  paper,
  onChange,
}: {
  title: string;
  paper: DraftPaper;
  onChange: (value: DraftPaper) => void;
}) {
  return (
    <>
      <div>
        <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
          {title} score
        </label>
        <input
          type="number"
          min={0}
          value={paper.mark}
          onChange={(e) =>
            onChange({ ...paper, mark: e.target.value === "" ? "" : Number(e.target.value) })
          }
          className={INPUT}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
          {title} out of
        </label>
        <input
          type="number"
          min={1}
          value={paper.max}
          onChange={(e) =>
            onChange({ ...paper, max: e.target.value === "" ? "" : Number(e.target.value) })
          }
          className={INPUT}
        />
      </div>
    </>
  );
}

export function AddTestForm({
  pinned,
  onAdded,
  addMockFn,
  testCount,
}: {
  pinned: any[];
  onAdded: () => void;
  addMockFn: any;
  testCount: number;
}) {
  const [pinIdx, setPinIdx] = useState(0);
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState(today());
  const [score, setScore] = useState<number | "">("");
  const [max, setMax] = useState<number | "">("");
  const [color, setColor] = useState(COLOR_PALETTE[0]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const pin = pinned[pinIdx];

  useEffect(() => {
    if (pinIdx >= pinned.length) setPinIdx(0);
  }, [pinIdx, pinned.length]);

  useEffect(() => {
    setName("Test " + (testCount + 1));
    setColor(COLOR_PALETTE[testCount % COLOR_PALETTE.length]);
  }, [testCount]);

  useEffect(() => {
    setName("Test " + (testCount + 1));
    setTopic("");
    setScore("");
    setMax("");
    setErr("");
  }, [pinIdx, testCount]);

  const issue = !pin
    ? "Pin a subject first."
    : !name.trim()
      ? "Give this test a name."
      : !date
        ? "Choose the test date."
        : score === ""
          ? "Enter your test score."
          : max === ""
            ? "Enter the marks available for this test."
            : Number(max) <= 0
              ? "Marks available must be more than 0."
              : Number(score) < 0
                ? "Your score cannot be negative."
                : Number(score) > Number(max)
                  ? "Your score must be between 0 and the marks available."
                  : "";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (issue || !pin) {
      setErr(issue);
      return;
    }
    setBusy(true);
    setErr("");
    try {
      await addMockFn({
        data: {
          qual: pin.qual,
          board: pin.board,
          subject: pin.subject,
          tier: pin.tier,
          mock_label: name.trim(),
          mock_color: color,
          mock_date: date,
          marks: { overall: Number(score), __test: 1 },
          max_marks: { overall: Number(max), __test: 1 },
          notes: topic.trim() || undefined,
        },
      });
      setScore("");
      setMax("");
      onAdded();
    } catch (e: any) {
      setErr(e.message || "Could not save this test.");
    } finally {
      setBusy(false);
    }
  }

  if (!pinned.length) {
    return (
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
        <p className="text-sm text-[var(--text-muted)]">Pin a subject above to log tests.</p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
      <h2 className="mb-1 text-lg font-semibold">Log a test</h2>
      <p className="mb-4 text-xs text-[var(--text-muted)]">
        Tests are separate from mocks. Give each one a name and the topic it covered, then enter any
        score and its own out-of total. Everything is plotted as a percentage.
      </p>
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-4">
        <div className="md:col-span-2">
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Subject</label>
          <select
            value={pinIdx}
            onChange={(e) => setPinIdx(Number(e.target.value))}
            className={INPUT}
          >
            {pinned.map((p, i) => (
              <option key={p.id} value={i}>
                {subjectLabel(p.board, p.subject)} · {p.board} · {p.tier}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Test name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={50}
            placeholder="e.g. Algebra test"
            className={INPUT}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={INPUT}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Score</label>
          <input
            type="number"
            min={0}
            value={score}
            onChange={(e) => setScore(e.target.value === "" ? "" : Number(e.target.value))}
            className={INPUT}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Out of</label>
          <input
            type="number"
            min={1}
            value={max}
            onChange={(e) => setMax(e.target.value === "" ? "" : Number(e.target.value))}
            placeholder="e.g. 40"
            className={INPUT}
          />
        </div>
        <div className="md:col-span-2 flex items-end gap-3">
          <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            Colour
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-9 w-12 rounded border border-[var(--border)] bg-transparent p-1"
            />
          </label>
          <span className="pb-1 text-xs text-[var(--text-muted)]">
            {score !== "" && max !== "" && Number(max) > 0
              ? String(percentOf(Number(score), Number(max))) + "%"
              : "Percentage is calculated automatically"}
          </span>
        </div>
        <div className="md:col-span-4">
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            Topic covered
          </label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            maxLength={500}
            rows={2}
            placeholder="e.g. Solving quadratics, factorising and the quadratic formula"
            className={INPUT}
          />
          <div className="mt-1 text-right text-[11px] text-[var(--text-muted)]">
            {topic.length}/500
          </div>
        </div>
        <div className="md:col-span-4 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Saving…" : "Save test"}
          </button>
          {err && <span className="text-xs text-red-500">{err}</span>}
        </div>
      </form>
    </section>
  );
}

export function MockProgress({
  mocks,
  onDelete,
}: {
  mocks: any[];
  onDelete: (id: string) => void;
}) {
  const entries = useMemo(() => mocks.filter((m) => !isTestEntry(m)), [mocks]);
  const groups = useMemo(() => groupBySubject(entries), [entries]);
  const [selected, setSelected] = useState("");
  const activeKey =
    selected === "__all" || groups.some(([key]) => key === selected)
      ? selected
      : (groups[0]?.[0] ?? "");
  const visibleGroups =
    activeKey === "__all" ? groups : groups.filter(([key]) => key === activeKey);

  if (!entries.length) {
    return (
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold">Mock and paper tracker</h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          No mocks or papers logged yet. Log a full mock, one paper, or both papers above.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Mocks by subject</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Full mocks, individual papers and combined papers are plotted as a percentage of the
            marks available, so different totals stay comparable.
          </p>
        </div>
        {groups.length > 1 && (
          <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            Show subject
            <select
              value={activeKey}
              onChange={(event) => setSelected(event.target.value)}
              className="rounded-md border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--text-main)]"
            >
              {groups.map(([key, list]) => (
                <option key={key} value={key}>
                  {groupLabel(list)}
                </option>
              ))}
              <option value="__all">All subjects ({groups.length})</option>
            </select>
          </label>
        )}
      </div>
      {visibleGroups.map(([key, list]) => (
        <MockSubjectSection key={key} entries={list} onDelete={onDelete} />
      ))}
    </section>
  );
}

function MockSubjectSection({
  entries,
  onDelete,
}: {
  entries: any[];
  onDelete: (id: string) => void;
}) {
  const [showCompare, setShowCompare] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState("");
  const first = entries[0];
  const subjData = DATA[first.qual]?.[first.board]?.[first.subject];
  const qualificationMax = subjData?.max_mark?.[first.tier] || 100;
  const sorted = [...entries].sort((a, b) => {
    const byDate = (a.mock_date || "").localeCompare(b.mock_date || "");
    return byDate !== 0 ? byDate : (a.created_at || "").localeCompare(b.created_at || "");
  });
  const latest = sorted[sorted.length - 1];
  const latestYears = Object.keys(subjData?.years?.[first.tier] ?? {})
    .map(Number)
    .filter(Number.isFinite);
  const latestYear = latestYears.length ? Math.max(...latestYears) : null;
  const latestBoundaries =
    latestYear != null ? (subjData?.years?.[first.tier]?.[String(latestYear)] ?? {}) : {};
  const latestMax =
    (latestYear != null && subjData?.year_max?.[first.tier]?.[String(latestYear)]) ||
    qualificationMax;
  const latestTotal = overallOf(latest);
  const latestKind = entryKind(latest);
  const latestIsEstimate = latestKind !== "Full mock";
  const scaledLatest =
    latestTotal.max === latestMax
      ? latestTotal.mark
      : latestTotal.mark > 0 && latestTotal.max > 0
        ? (latestTotal.mark / latestTotal.max) * latestMax
        : 0;
  const latestGrade =
    subjData && latestYear != null && latestMax > 0
      ? gradeForMark(Math.round(scaledLatest), latestBoundaries, first.qual)
      : "?";

  const chartData = sorted.map((m) => {
    const total = overallOf(m);
    return {
      date: m.mock_date,
      dateLabel: formatMockDate(m.mock_date),
      label: m.mock_label,
      kind: entryKind(m),
      percent: total.percent,
      mark: total.mark,
      maxMark: total.max,
      color: m.mock_color || COLOR_PALETTE[0],
      p1: paperScore(m, "paper1"),
      p2: paperScore(m, "paper2"),
    };
  });
  const grades = gradesFor(first.qual).filter(
    (grade) => latestBoundaries[grade] != null && Number(latestBoundaries[grade]) >= 0,
  );
  const activeGrade = grades.includes(selectedGrade)
    ? selectedGrade
    : grades.includes(latestGrade)
      ? latestGrade
      : grades[0];
  const best = Math.max(...chartData.map((point) => point.percent));
  const average = Math.round(
    chartData.reduce((sum, point) => sum + point.percent, 0) / chartData.length,
  );
  const comparisonEntries = sorted.filter(
    (m) => paperScore(m, "paper1") || paperScore(m, "paper2"),
  );
  const hasP1 = comparisonEntries.some((m) => paperScore(m, "paper1"));
  const hasP2 = comparisonEntries.some((m) => paperScore(m, "paper2"));
  const canCompare = hasP1 && hasP2;

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">
            {subjectLabel(first.board, first.subject)}{" "}
            <span className="text-sm font-normal text-[var(--text-muted)]">
              {first.board} · {first.qual} · {first.tier}
            </span>
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {chartData.length} logged result{chartData.length === 1 ? "" : "s"} · each point is a
            percentage of its own total.
          </p>
        </div>
        <div className="text-sm">
          Latest:{" "}
          <strong>
            {latestTotal.mark}/{latestTotal.max}
          </strong>{" "}
          <span className="text-[var(--text-muted)]">({latestTotal.percent}%)</span> →{" "}
          <span
            className="text-xs text-[var(--text-muted)]"
            title={
              latestIsEstimate
                ? "Estimated by scaling this paper result to the full qualification total."
                : undefined
            }
          >
            {latestIsEstimate ? "est. grade" : "grade"}
          </span>{" "}
          <span
            className="rounded-full px-2 py-0.5 text-xs font-bold text-white"
            style={{ background: GRADE_COLORS[latestGrade] ?? "#3b82f6" }}
          >
            {latestGrade}
          </span>
          {latestYear != null ? <span className="text-xs"> ({latestYear})</span> : null}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Latest" value={String(latestTotal.percent) + "%"} />
        <Stat label="Best" value={String(best) + "%"} />
        <Stat label="Average" value={String(average) + "%"} />
        <Stat label="Results" value={String(chartData.length)} />
      </div>

      <div className="mt-4 rounded-xl border border-[var(--border)] p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold">Mock trend</h4>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[var(--text-muted)]">
            {sorted.map((m) => (
              <span key={m.id} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: m.mock_color || COLOR_PALETTE[0] }}
                />
                {m.mock_label}
              </span>
            ))}
          </div>
        </div>
        <div style={{ width: "100%", height: 230 }}>
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="dateLabel"
                stroke="var(--text-muted)"
                tick={{ fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={[0, 100]}
                unit="%"
                width={44}
                stroke="var(--text-muted)"
                tick={{ fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<MockTooltip />} />
              <Line
                type="monotone"
                dataKey="percent"
                name="% of total"
                stroke="#94a3b8"
                strokeWidth={1.5}
                isAnimationActive={false}
                dot={(props: any) => {
                  const { cx, cy, index } = props;
                  return (
                    <circle
                      key={String(chartData[index]?.date ?? index) + "-" + index}
                      cx={cx}
                      cy={cy}
                      r={4.5}
                      fill={chartData[index]?.color || "#3b82f6"}
                      stroke="#fff"
                      strokeWidth={1.5}
                    />
                  );
                }}
                activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {canCompare && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowCompare((value) => !value)}
            aria-expanded={showCompare}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold hover:bg-[var(--table-head-bg)]"
          >
            {showCompare ? "Hide Paper 1 vs Paper 2" : "Compare Paper 1 vs Paper 2"}
          </button>
          {showCompare && <PaperComparison entries={comparisonEntries} />}
        </div>
      )}

      {grades.length > 0 && (
        <details className="mt-4 rounded-xl border border-[var(--border)]">
          <summary className="cursor-pointer p-3 text-sm font-semibold">
            Grade-by-grade view
            <span className="ml-2 text-xs font-normal text-[var(--text-muted)]">
              choose a grade · latest {latestYear} boundaries
            </span>
          </summary>
          <div className="p-3 pt-0">
            <label className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              Show grade
              <select
                value={activeGrade}
                onChange={(event) => setSelectedGrade(event.target.value)}
                className="rounded-md border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--text-main)]"
              >
                {grades.map((grade) => (
                  <option key={grade} value={grade}>
                    Grade {grade}
                  </option>
                ))}
              </select>
            </label>
            <div className="mt-3">
              <GradeChart
                data={chartData}
                grade={activeGrade}
                boundaryPercent={Math.max(
                  0,
                  Math.min(100, (Number(latestBoundaries[activeGrade]) / (latestMax || 1)) * 100),
                )}
                boundaryMark={Number(latestBoundaries[activeGrade])}
                maxMark={latestMax}
                height={240}
              />
            </div>
          </div>
        </details>
      )}

      <ul className="mt-4 grid gap-2 md:grid-cols-2">
        {sorted
          .slice()
          .reverse()
          .map((m) => {
            const total = overallOf(m);
            const paperKeys = Object.keys(m.marks || {})
              .filter((key) => key.startsWith("paper"))
              .sort();
            return (
              <li
                key={m.id}
                className="flex items-start justify-between gap-3 rounded border border-[var(--border)] p-2.5 text-sm"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ background: m.mock_color || COLOR_PALETTE[0] }}
                    />
                    <strong>{m.mock_label}</strong>
                    <span className="rounded-full bg-[var(--table-head-bg)] px-2 py-0.5 text-[11px]">
                      {entryKind(m)}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {formatLongDate(m.mock_date)} · {total.mark}/{total.max} ({total.percent}%)
                  </div>
                  {paperKeys.length > 0 && (
                    <div className="mt-1 text-xs text-[var(--text-muted)]">
                      {paperKeys
                        .map((key) => {
                          const mark = Number(m.marks?.[key]);
                          const max = Number(m.max_marks?.[key]);
                          const suffix =
                            Number.isFinite(max) && max > 0
                              ? "/" + max + " (" + percentOf(mark, max) + "%)"
                              : "";
                          return "P" + key.replace("paper", "") + ": " + String(mark) + suffix;
                        })
                        .join(" · ")}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => onDelete(m.id)}
                  className="shrink-0 text-xs text-red-500 hover:underline"
                >
                  Delete
                </button>
              </li>
            );
          })}
      </ul>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--border)] p-2.5">
      <div className="text-[11px] uppercase tracking-wide text-[var(--text-muted)]">{label}</div>
      <div className="mt-0.5 text-lg font-bold tabular-nums">{value}</div>
    </div>
  );
}

function MockTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  if (!point) return null;
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3 text-xs shadow-lg">
      <div className="flex items-center gap-2 font-semibold">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ background: point.color }}
        />
        {point.label}
      </div>
      <div className="mt-1 text-[var(--text-muted)]">
        {point.dateLabel} · {point.kind} · {point.mark}/{point.maxMark} · {point.percent}%
      </div>
      {point.p1 && (
        <div className="mt-1">
          Paper 1: {point.p1.mark}/{point.p1.max} ({point.p1.percent}%)
        </div>
      )}
      {point.p2 && (
        <div className="mt-1">
          Paper 2: {point.p2.mark}/{point.p2.max} ({point.p2.percent}%)
        </div>
      )}
    </div>
  );
}

function GradeChart({
  data,
  grade,
  boundaryPercent,
  boundaryMark,
  maxMark,
  height = 150,
}: {
  data: any[];
  grade: string;
  boundaryPercent: number;
  boundaryMark: number;
  maxMark: number;
  height?: number;
}) {
  const gradeColor = GRADE_COLORS[grade] ?? "#3b82f6";
  const above = data.filter((point) => point.percent >= boundaryPercent).length;
  return (
    <div className="rounded-xl border border-[var(--border)] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <span
            className="grid h-7 w-7 place-items-center rounded-lg text-xs font-extrabold text-white"
            style={{ background: gradeColor }}
          >
            {grade}
          </span>
          <span className="text-xs font-semibold">Grade {grade}</span>
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">
          {boundaryMark}/{maxMark} · {Math.round(boundaryPercent)}%
        </span>
      </div>
      <p className="mt-1 text-[11px] text-[var(--text-muted)]">
        {above} of {data.length} result{data.length === 1 ? "" : "s"} above
      </p>
      <div style={{ width: "100%", height }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="dateLabel"
              stroke="var(--text-muted)"
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[0, 100]}
              unit="%"
              width={44}
              stroke="var(--text-muted)"
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={
                <GradeTooltip
                  grade={grade}
                  boundaryPercent={boundaryPercent}
                  boundaryMark={boundaryMark}
                  maxMark={maxMark}
                />
              }
            />
            <ReferenceArea y1={boundaryPercent} y2={100} fill={gradeColor} fillOpacity={0.08} />
            <ReferenceLine
              y={boundaryPercent}
              stroke={gradeColor}
              strokeDasharray="4 4"
              strokeWidth={1.5}
            />
            <Line
              type="monotone"
              dataKey="percent"
              name="% of max"
              stroke="#94a3b8"
              strokeWidth={1.5}
              isAnimationActive={false}
              dot={(props: any) => {
                const { cx, cy, index } = props;
                return (
                  <circle
                    key={String(data[index]?.date ?? index) + "-" + index}
                    cx={cx}
                    cy={cy}
                    r={4}
                    fill={data[index]?.color || "#3b82f6"}
                    stroke="#fff"
                    strokeWidth={1.5}
                  />
                );
              }}
              activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function GradeTooltip({ active, payload, grade, boundaryPercent, boundaryMark, maxMark }: any) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  if (!point) return null;
  const diff = point.percent - boundaryPercent;
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3 text-xs shadow-lg">
      <div className="flex items-center gap-2 font-semibold">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ background: point.color }}
        />
        {point.label}
      </div>
      <div className="mt-1 text-[var(--text-muted)]">
        {point.dateLabel} · {point.mark}/{point.maxMark} · {point.percent}%
      </div>
      <div className="mt-1">
        Grade {grade} boundary: {boundaryMark}/{maxMark} ({Math.round(boundaryPercent)}%)
      </div>
      <div
        className={
          diff >= 0 ? "mt-1 font-semibold text-emerald-600" : "mt-1 font-semibold text-red-500"
        }
      >
        {diff >= 0 ? Math.round(diff) + "% above" : Math.round(Math.abs(diff)) + "% below"}
      </div>
    </div>
  );
}

function PaperComparison({ entries }: { entries: any[] }) {
  const data = entries.map((entry) => {
    const p1 = paperScore(entry, "paper1");
    const p2 = paperScore(entry, "paper2");
    return {
      label: entry.mock_label,
      dateLabel: formatLongDate(entry.mock_date),
      p1Percent: p1?.percent ?? null,
      p2Percent: p2?.percent ?? null,
      p1,
      p2,
    };
  });
  const p1Values = data
    .map((point) => point.p1Percent)
    .filter((value) => value != null) as number[];
  const p2Values = data
    .map((point) => point.p2Percent)
    .filter((value) => value != null) as number[];
  const average = (values: number[]) =>
    values.length
      ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
      : null;

  return (
    <div className="mt-3 rounded-xl border border-[var(--border)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold">Paper 1 vs Paper 2</h4>
          <p className="text-[11px] text-[var(--text-muted)]">
            Each bar is a percentage of that paper&apos;s own marks.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-blue-500" />
            Paper 1{average(p1Values) != null ? " · avg " + average(p1Values) + "%" : ""}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-amber-500" />
            Paper 2{average(p2Values) != null ? " · avg " + average(p2Values) + "%" : ""}
          </span>
        </div>
      </div>
      <div className="mt-3" style={{ width: "100%", height: 250 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 38 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="label"
              stroke="var(--text-muted)"
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={0}
              angle={-18}
              textAnchor="end"
              height={58}
              tickFormatter={(value: string) => shortLabel(value, 12)}
            />
            <YAxis
              domain={[0, 100]}
              unit="%"
              width={44}
              stroke="var(--text-muted)"
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<PaperTooltip />} />
            <Bar
              dataKey="p1Percent"
              name="Paper 1"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
            <Bar
              dataKey="p2Percent"
              name="Paper 2"
              fill="#f59e0b"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PaperTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  if (!point) return null;
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3 text-xs shadow-lg">
      <div className="font-semibold">{point.label}</div>
      <div className="mt-1 text-[var(--text-muted)]">{point.dateLabel}</div>
      {point.p1 && (
        <div className="mt-1">
          Paper 1: {point.p1.mark}/{point.p1.max} ({point.p1.percent}%)
        </div>
      )}
      {point.p2 && (
        <div className="mt-1">
          Paper 2: {point.p2.mark}/{point.p2.max} ({point.p2.percent}%)
        </div>
      )}
    </div>
  );
}

export function TestProgress({
  mocks,
  onDelete,
}: {
  mocks: any[];
  onDelete: (id: string) => void;
}) {
  const tests = useMemo(() => mocks.filter(isTestEntry), [mocks]);
  const groups = useMemo(() => groupBySubject(tests), [tests]);
  const [selected, setSelected] = useState("");
  const activeKey =
    selected === "__all" || groups.some(([key]) => key === selected)
      ? selected
      : (groups[0]?.[0] ?? "");
  const visibleGroups =
    activeKey === "__all" ? groups : groups.filter(([key]) => key === activeKey);

  if (!tests.length) {
    return (
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold">Test tracker</h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          No tests logged yet. Add a test above with its own out-of total and topic.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Tests by subject</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            A separate tracker for class tests. Every test is plotted as a percentage of its own
            marks, so a 12/15 test and a 45/60 test sit on the same scale.
          </p>
        </div>
        {groups.length > 1 && (
          <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            Show subject
            <select
              value={activeKey}
              onChange={(event) => setSelected(event.target.value)}
              className="rounded-md border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--text-main)]"
            >
              {groups.map(([key, list]) => (
                <option key={key} value={key}>
                  {groupLabel(list)}
                </option>
              ))}
              <option value="__all">All subjects ({groups.length})</option>
            </select>
          </label>
        )}
      </div>
      {visibleGroups.map(([key, list]) => (
        <TestSubjectSection key={key} entries={list} onDelete={onDelete} />
      ))}
    </section>
  );
}

function TestSubjectSection({
  entries,
  onDelete,
}: {
  entries: any[];
  onDelete: (id: string) => void;
}) {
  const first = entries[0];
  const sorted = [...entries].sort((a, b) => {
    const byDate = (a.mock_date || "").localeCompare(b.mock_date || "");
    return byDate !== 0 ? byDate : (a.created_at || "").localeCompare(b.created_at || "");
  });
  const chartData = sorted.map((test) => {
    const total = overallOf(test);
    return {
      date: test.mock_date,
      dateLabel: formatMockDate(test.mock_date),
      label: test.mock_label,
      topic: test.notes || "",
      percent: total.percent,
      mark: total.mark,
      maxMark: total.max,
      color: test.mock_color || COLOR_PALETTE[0],
    };
  });
  const latest = chartData[chartData.length - 1];
  const best = Math.max(...chartData.map((point) => point.percent));
  const average = Math.round(
    chartData.reduce((sum, point) => sum + point.percent, 0) / chartData.length,
  );

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">
            {subjectLabel(first.board, first.subject)} tests{" "}
            <span className="text-sm font-normal text-[var(--text-muted)]">
              {first.board} · {first.qual} · {first.tier}
            </span>
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {chartData.length} test{chartData.length === 1 ? "" : "s"} · latest{" "}
            {latest ? latest.percent + "%" : "—"}
          </p>
        </div>
        <div className="text-sm">
          Latest <strong>{latest ? latest.mark + "/" + latest.maxMark : "—"}</strong>
          {latest ? <span className="text-[var(--text-muted)]"> ({latest.percent}%)</span> : null}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Latest" value={latest ? latest.percent + "%" : "—"} />
        <Stat label="Best" value={String(best) + "%"} />
        <Stat label="Average" value={String(average) + "%"} />
        <Stat label="Tests" value={String(chartData.length)} />
      </div>

      <div className="mt-4 rounded-xl border border-[var(--border)] p-3">
        <h4 className="mb-2 text-sm font-semibold">Test percentage over time</h4>
        <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[var(--text-muted)]">
          {sorted.map((test) => (
            <span key={test.id} className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ background: test.mock_color || COLOR_PALETTE[0] }}
              />
              {test.mock_label}
            </span>
          ))}
        </div>
        <div style={{ width: "100%", height: 220 }}>
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="dateLabel"
                stroke="var(--text-muted)"
                tick={{ fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={[0, 100]}
                unit="%"
                width={44}
                stroke="var(--text-muted)"
                tick={{ fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<TestTooltip />} />
              <Line
                type="monotone"
                dataKey="percent"
                name="% of marks"
                stroke="#94a3b8"
                strokeWidth={1.5}
                isAnimationActive={false}
                dot={(props: any) => {
                  const { cx, cy, index } = props;
                  return (
                    <circle
                      key={String(chartData[index]?.date ?? index) + "-" + index}
                      cx={cx}
                      cy={cy}
                      r={4.5}
                      fill={chartData[index]?.color || "#3b82f6"}
                      stroke="#fff"
                      strokeWidth={1.5}
                    />
                  );
                }}
                activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <ul className="mt-4 grid gap-2 md:grid-cols-2">
        {sorted
          .slice()
          .reverse()
          .map((test) => {
            const total = overallOf(test);
            return (
              <li
                key={test.id}
                className="flex items-start justify-between gap-3 rounded border border-[var(--border)] p-2.5 text-sm"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ background: test.mock_color || COLOR_PALETTE[0] }}
                    />
                    <strong>{test.mock_label}</strong>
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {formatLongDate(test.mock_date)} · {total.mark}/{total.max} ({total.percent}%)
                  </div>
                  {test.notes && (
                    <div className="mt-1 text-xs text-[var(--text-muted)]">{test.notes}</div>
                  )}
                </div>
                <button
                  onClick={() => onDelete(test.id)}
                  className="shrink-0 text-xs text-red-500 hover:underline"
                >
                  Delete
                </button>
              </li>
            );
          })}
      </ul>
    </section>
  );
}

function TestTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  if (!point) return null;
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3 text-xs shadow-lg">
      <div className="flex items-center gap-2 font-semibold">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ background: point.color }}
        />
        {point.label}
      </div>
      <div className="mt-1 text-[var(--text-muted)]">
        {point.dateLabel} · {point.mark}/{point.maxMark} · {point.percent}%
      </div>
      {point.topic && <div className="mt-1">{point.topic}</div>}
    </div>
  );
}
