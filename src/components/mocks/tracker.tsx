import { useEffect, useId, useMemo, useState } from "react";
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
import {
  AlertTriangle,
  ChevronDown,
  Download,
  GitCompareArrows,
  Pencil,
  Plus,
  Printer,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { DATA, GRADE_COLORS, gradeForMark, gradesFor } from "@/lib/grade-utils";
import { subjectLabel } from "@/lib/catalog";
import {
  canonicalTierKey,
  displayTier,
  isGcseScience,
  scienceTierGapNote,
  tierBoundaryData,
} from "@/lib/science-tiers";
import { hubPath, subjectSlug } from "@/lib/subject-urls";
import { parseCsvLine, toAllMocksCsv, toResultsCsv } from "@/lib/mocks-csv";
import {
  academicYearOf,
  COLOR_PALETTE,
  downloadTextFile,
  gapToBoundary,
  isDuplicateLabel,
  isFutureDate,
  isTestEntry,
  loadTargetGrade,
  marksOf,
  saveTargetGrade,
  today,
  trendPercents,
  type ExistingResult,
} from "@/lib/mocks-utils";

const INPUT =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2.5 text-sm text-[var(--text-main)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10 disabled:opacity-50";

/** Boundary rows and the shown tier name for a saved subject or result. */
function boundaryLookup(item: { qual: string; board: string; subject: string; tier: string }) {
  const raw = DATA[item.qual]?.[item.board]?.[item.subject] ?? null;
  return {
    data: tierBoundaryData(item.qual, item.subject, raw),
    tier: displayTier(item.qual, item.subject, item.tier),
    science: isGcseScience(item.qual, item.subject),
  };
}

/** Shared placeholder while the session or the saved results are still loading. */
export function MocksSkeleton() {
  return (
    <div className="pb-24" aria-busy="true">
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="h-4 w-36 rounded bg-muted motion-safe:animate-pulse" />
          <div className="mt-3 h-9 w-48 rounded-md bg-muted motion-safe:animate-pulse" />
          <div className="mt-3 h-4 w-full max-w-xl rounded bg-muted motion-safe:animate-pulse" />
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <span className="sr-only">Loading your saved results…</span>
        {[0, 1].map((index) => (
          <section key={index} className="card-panel p-5">
            <div className="h-4 w-48 rounded bg-muted motion-safe:animate-pulse" />
            <div className="mt-3 h-3 w-64 rounded bg-muted motion-safe:animate-pulse" />
            <div className="mt-6 h-40 rounded-md bg-muted motion-safe:animate-pulse" />
          </section>
        ))}
      </div>
    </div>
  );
}

/**
 * Shown when the saved subjects or results fail to load. Rendering the normal
 * tracker here would show "No mocks yet" and look like the data was lost.
 */
export function MocksLoadError({
  message,
  onRetry,
  retrying,
}: {
  message: string;
  onRetry: () => void;
  retrying: boolean;
}) {
  return (
    <div className="pb-24">
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <p className="eyebrow">Academic Progress Ledger</p>
          <h1 className="mt-3">My progress</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every mock, single paper, and class test in one ledger — tracked as percentages against
            published exam board grade boundaries.
          </p>
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <section role="alert" className="card-panel p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
            />
            <div className="min-w-0">
              <h2 className="text-sm font-semibold">We couldn't load your tracker</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {message} This is usually a connection or sign-in problem, so nothing has been
                deleted.
              </p>
              <button
                type="button"
                onClick={onRetry}
                disabled={retrying}
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {retrying ? "Retrying…" : "Try again"}
              </button>
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                Your saved results are kept on your account and haven't been changed.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

type DraftPaper = { mark: number | ""; max: number | "" };
type MockMode = "full" | "paper1" | "paper2" | "both";

export type MockEntry = {
  id?: string;
  qual: string;
  board: string;
  subject: string;
  tier: string;
  mock_label: string;
  mock_color?: string | null;
  mock_date: string;
  marks?: unknown;
  max_marks?: unknown;
  notes?: string | null;
  created_at?: string | null;
};

export type PinnedSubject = {
  id: string;
  qual: string;
  board: string;
  subject: string;
  tier: string;
  created_at?: string | null;
};

export type AddMockInput = {
  qual: string;
  board: string;
  subject: string;
  tier: string;
  mock_label: string;
  mock_color: string;
  mock_date: string;
  marks: Record<string, number>;
  max_marks: Record<string, number>;
  notes?: string;
};

export type AddMockFn = (args: { data: AddMockInput }) => Promise<unknown>;

type PaperPoint = { mark: number; max: number; percent: number };

type MockChartPoint = {
  date: string;
  dateLabel: string;
  label: string;
  kind: string;
  percent: number;
  trend: number;
  mark: number;
  maxMark: number;
  color: string;
  p1: PaperPoint | null;
  p2: PaperPoint | null;
};

type GradeChartPoint = Pick<
  MockChartPoint,
  "date" | "dateLabel" | "label" | "mark" | "maxMark" | "percent" | "color"
>;

type PaperChartPoint = {
  label: string;
  dateLabel: string;
  p1Percent: number | null;
  p2Percent: number | null;
  p1: PaperPoint | null;
  p2: PaperPoint | null;
};

type TestChartPoint = {
  date: string;
  dateLabel: string;
  label: string;
  topic: string;
  percent: number;
  mark: number;
  maxMark: number;
  color: string;
};

type TooltipPayload<T> = {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: T }>;
};

type ChartDotProps = { cx?: number; cy?: number; index?: number };

function ChartDataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: (string | number)[][];
}) {
  return (
    <details className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2">
      <summary className="cursor-pointer text-xs font-medium text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]">
        View chart data as a table
      </summary>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[11px]">
          <caption className="pb-1 text-left text-[11px] text-[var(--text-muted)]">
            {caption}
          </caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="border-b border-[var(--border)] px-2 py-1 font-semibold"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="border-b border-[var(--border)] px-2 py-1 tabular-nums"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function errorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message) return message;
  }
  return fallback;
}

const blankPaper = (): DraftPaper => ({ mark: "", max: "" });

function percentOf(mark: number, max: number): number {
  if (!Number.isFinite(mark) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((mark / max) * 100)));
}

function overallOf(entry: MockEntry) {
  const mark = Number(marksOf(entry?.marks).overall);
  const max = Number(marksOf(entry?.max_marks).overall);
  const safeMark = Number.isFinite(mark) ? mark : 0;
  const safeMax = Number.isFinite(max) && max > 0 ? max : 1;
  return { mark: safeMark, max: safeMax, percent: percentOf(safeMark, safeMax) };
}

function paperScore(entry: MockEntry, key: "paper1" | "paper2") {
  const mark = Number(marksOf(entry?.marks)[key]);
  const max = Number(marksOf(entry?.max_marks)[key]);
  if (!Number.isFinite(mark) || !Number.isFinite(max) || max <= 0) return null;
  return { mark, max, percent: percentOf(mark, max) };
}

function entryKind(entry: MockEntry): string {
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

/** Chart axis label: day and month, plus a short year when the chart spans years. */
function chartDateLabeller(dates: Array<string | null | undefined>): (value: string) => string {
  const years = new Set(
    dates.map((date) => String(date ?? "").slice(0, 4)).filter((year) => /^\d{4}$/.test(year)),
  );
  const includeYear = years.size > 1;
  return (value: string) =>
    formatDate(
      value,
      includeYear
        ? { day: "numeric", month: "short", year: "2-digit" }
        : { day: "numeric", month: "short" },
    );
}

function formatLongDate(value: string): string {
  return formatDate(value, { day: "numeric", month: "short", year: "numeric" });
}

function groupBySubject(entries: MockEntry[]): [string, MockEntry[]][] {
  const groups = new Map<string, MockEntry[]>();
  for (const entry of entries) {
    const key = `${entry.qual}|${entry.board}|${entry.subject}|${entry.tier}`;
    const list = groups.get(key);
    if (list) list.push(entry);
    else groups.set(key, [entry]);
  }
  const latestDate = (list: MockEntry[]) =>
    list.reduce((latest, entry) => {
      const date = entry.mock_date ?? "";
      return date > latest ? date : latest;
    }, "");

  return [...groups.entries()].sort((a, b) => latestDate(b[1]).localeCompare(latestDate(a[1])));
}

function groupLabel(list: MockEntry[]): string {
  const first = list[0];
  return `${subjectLabel(first.board, first.subject)} · ${first.qual} · ${displayTier(first.qual, first.subject, first.tier)}`;
}

function SubjectPicker({
  groups,
  value,
  onChange,
}: {
  groups: [string, MockEntry[]][];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
      Subject
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="max-w-[15rem] rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)] outline-none focus:border-[var(--primary)]"
      >
        {groups.map(([key, list]) => (
          <option key={key} value={key}>
            {groupLabel(list)}
          </option>
        ))}
      </select>
    </label>
  );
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
  embedded = false,
  presetPinId,
  presetNonce = 0,
  existing = [],
}: {
  pinned: PinnedSubject[];
  onAdded: () => void;
  addMockFn: AddMockFn;
  mockCount: number;
  embedded?: boolean;
  presetPinId?: string;
  presetNonce?: number;
  existing?: ExistingResult[];
}) {
  const [pinId, setPinId] = useState(presetPinId || pinned[0]?.id || "");
  const [label, setLabel] = useState("");
  const [date, setDate] = useState(today());
  const [mode, setMode] = useState<MockMode>("full");
  const [fullMark, setFullMark] = useState<number | "">("");
  const [fullMax, setFullMax] = useState<number | "">("");
  const [p1, setP1] = useState<DraftPaper>(blankPaper);
  const [p2, setP2] = useState<DraftPaper>(blankPaper);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const pin = pinned.find((item) => item.id === pinId) ?? pinned[0];
  const pinIdx = pin ? pinned.findIndex((item) => item.id === pin.id) : 0;
  const lookup = pin ? boundaryLookup(pin) : null;
  const maxMark = lookup?.data ? (lookup.data.max_mark[lookup.tier] ?? 0) : 0;
  const pinGap = Boolean(
    pin && lookup?.science && Object.keys(lookup.data?.years?.[lookup.tier] ?? {}).length === 0,
  );

  useEffect(() => {
    if (!pinned.some((item) => item.id === pinId)) setPinId(pinned[0]?.id ?? "");
  }, [pinId, pinned]);

  useEffect(() => {
    if (presetPinId && pinned.some((item) => item.id === presetPinId)) setPinId(presetPinId);
  }, [presetPinId, presetNonce, pinned]);

  useEffect(() => {
    setLabel(defaultMockLabel("full", mockCount + 1));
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
  const capturedHasScore =
    mode === "full"
      ? fullMark !== ""
      : mode === "both"
        ? p1.mark !== "" || p2.mark !== ""
        : (mode === "paper1" ? p1.mark : p2.mark) !== "";
  const duplicateMock =
    label.trim() && date && !isFutureDate(date) ? isDuplicateLabel(existing, label, date) : false;
  const issue = !pin
    ? "Pin a subject first."
    : !label.trim()
      ? "Give this result a name."
      : !date
        ? "Choose the date you sat it."
        : isFutureDate(date)
          ? "The date cannot be in the future."
          : duplicateMock
            ? "You already logged this name on this date — change one of them."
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
          mock_color: COLOR_PALETTE[mockCount % COLOR_PALETTE.length],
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
    } catch (error: unknown) {
      setErr(errorMessage(error, "Could not save this result."));
    } finally {
      setBusy(false);
    }
  }

  if (!pinned.length) {
    return (
      <p className="text-xs text-[var(--text-muted)]">
        Pin a subject above to log mocks and papers.
      </p>
    );
  }

  return (
    <section
      className={
        embedded ? "" : "rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-6"
      }
    >
      {!embedded && (
        <>
          <h2 className="text-base font-semibold tracking-tight">Log a mock or paper</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Log a full mock, one paper, or both papers together and combine their totals.
          </p>
        </>
      )}
      {pinGap && pin && lookup ? (
        <p
          className={
            (embedded ? "mb-3 " : "mt-3 ") +
            "rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-300"
          }
        >
          No {lookup.tier} grade boundaries yet. {scienceTierGapNote(lookup.tier, pin.subject)}{" "}
          Enter the marks yourself; the grade will show ?.
        </p>
      ) : null}
      <form
        onSubmit={submit}
        className={embedded ? "grid gap-3 md:grid-cols-4" : "mt-4 grid gap-3 md:grid-cols-4"}
      >
        <div className="md:col-span-2">
          <label
            htmlFor="mock-subject"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Subject
          </label>
          <select
            id="mock-subject"
            value={pin?.id ?? ""}
            onChange={(e) => setPinId(e.target.value)}
            className={INPUT}
          >
            {pinned.map((p) => (
              <option key={p.id} value={p.id}>
                {subjectLabel(p.board, p.subject)} · {p.board} ·{" "}
                {displayTier(p.qual, p.subject, p.tier)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="mock-name"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Series / paper
          </label>
          <input
            id="mock-name"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            maxLength={50}
            placeholder="e.g. June 2025 Paper 1"
            className={INPUT}
          />
        </div>
        <div>
          <label
            htmlFor="mock-date"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Date
          </label>
          <input
            id="mock-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={INPUT}
          />
        </div>

        <div className={mode === "both" ? "md:col-span-4" : "md:col-span-2"}>
          <span className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]">
            What did you sit?
          </span>
          <div className="inline-flex flex-wrap gap-1 rounded-lg bg-[var(--table-head-bg)] p-1">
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
                  "rounded-md px-3 py-1.5 text-xs font-medium transition " +
                  (mode === value
                    ? "bg-[var(--card-bg)] text-[var(--text-main)] shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]")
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
              <label
                htmlFor="mock-score"
                className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
              >
                Score
              </label>
              <input
                id="mock-score"
                type="number"
                min={0}
                value={fullMark}
                onChange={(e) => setFullMark(e.target.value === "" ? "" : Number(e.target.value))}
                className={INPUT}
              />
            </div>
            <div>
              <label
                htmlFor="mock-max"
                className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
              >
                Out of
              </label>
              <input
                id="mock-max"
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
          <span className="text-xs tabular-nums text-[var(--text-muted)]">
            {capturedMax > 0 && capturedHasScore
              ? capturedMark + "/" + capturedMax + " · " + capturedPercent + "%"
              : "Add your score to preview"}
          </span>
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90 disabled:opacity-50 sm:ml-auto"
          >
            {busy ? "Saving…" : "Save mock"}
          </button>
          {err && (
            <span role="alert" className="text-xs text-red-700 dark:text-red-300">
              {err}
            </span>
          )}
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
  const id = useId();
  return (
    <>
      <div>
        <label
          htmlFor={`${id}-score`}
          className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
        >
          {title} score
        </label>
        <input
          id={`${id}-score`}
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
        <label
          htmlFor={`${id}-max`}
          className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
        >
          {title} out of
        </label>
        <input
          id={`${id}-max`}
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
  embedded = false,
  presetPinId,
  presetNonce = 0,
  existing = [],
}: {
  pinned: PinnedSubject[];
  onAdded: () => void;
  addMockFn: AddMockFn;
  testCount: number;
  embedded?: boolean;
  presetPinId?: string;
  presetNonce?: number;
  existing?: ExistingResult[];
}) {
  const [pinId, setPinId] = useState(presetPinId || pinned[0]?.id || "");
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState(today());
  const [score, setScore] = useState<number | "">("");
  const [max, setMax] = useState<number | "">("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const pin = pinned.find((item) => item.id === pinId) ?? pinned[0];
  const pinIdx = pin ? pinned.findIndex((item) => item.id === pin.id) : 0;

  useEffect(() => {
    if (!pinned.some((item) => item.id === pinId)) setPinId(pinned[0]?.id ?? "");
  }, [pinId, pinned]);

  useEffect(() => {
    if (presetPinId && pinned.some((item) => item.id === presetPinId)) setPinId(presetPinId);
  }, [presetPinId, presetNonce, pinned]);

  useEffect(() => {
    setName("Test " + (testCount + 1));
  }, [testCount]);

  useEffect(() => {
    setName("Test " + (testCount + 1));
    setTopic("");
    setScore("");
    setMax("");
    setErr("");
  }, [pinIdx, testCount]);

  const duplicateTest =
    name.trim() && date && !isFutureDate(date) ? isDuplicateLabel(existing, name, date) : false;
  const issue = !pin
    ? "Pin a subject first."
    : !name.trim()
      ? "Give this test a name."
      : !date
        ? "Choose the test date."
        : isFutureDate(date)
          ? "The date cannot be in the future."
          : duplicateTest
            ? "You already logged this name on this date — change one of them."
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
          mock_color: COLOR_PALETTE[testCount % COLOR_PALETTE.length],
          mock_date: date,
          marks: { overall: Number(score), __test: 1 },
          max_marks: { overall: Number(max), __test: 1 },
          notes: topic.trim() || undefined,
        },
      });
      setScore("");
      setMax("");
      onAdded();
    } catch (error: unknown) {
      setErr(errorMessage(error, "Could not save this test."));
    } finally {
      setBusy(false);
    }
  }

  if (!pinned.length) {
    return <p className="text-xs text-[var(--text-muted)]">Pin a subject above to log tests.</p>;
  }

  return (
    <section
      className={
        embedded ? "" : "rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-6"
      }
    >
      {!embedded && (
        <>
          <h2 className="text-base font-semibold tracking-tight">Log a test</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Give the test a name and topic, then enter its score and out-of total.
          </p>
        </>
      )}
      <form
        onSubmit={submit}
        className={embedded ? "grid gap-3 md:grid-cols-4" : "mt-4 grid gap-3 md:grid-cols-4"}
      >
        <div className="md:col-span-2">
          <label
            htmlFor="test-subject"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Subject
          </label>
          <select
            id="test-subject"
            value={pin?.id ?? ""}
            onChange={(e) => setPinId(e.target.value)}
            className={INPUT}
          >
            {pinned.map((p) => (
              <option key={p.id} value={p.id}>
                {subjectLabel(p.board, p.subject)} · {p.board} ·{" "}
                {displayTier(p.qual, p.subject, p.tier)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="test-name"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Test name
          </label>
          <input
            id="test-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={50}
            placeholder="e.g. Algebra test"
            className={INPUT}
          />
        </div>
        <div>
          <label
            htmlFor="test-date"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Date
          </label>
          <input
            id="test-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={INPUT}
          />
        </div>
        <div>
          <label
            htmlFor="test-score"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Score
          </label>
          <input
            id="test-score"
            type="number"
            min={0}
            value={score}
            onChange={(e) => setScore(e.target.value === "" ? "" : Number(e.target.value))}
            className={INPUT}
          />
        </div>
        <div>
          <label
            htmlFor="test-max"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Out of
          </label>
          <input
            id="test-max"
            type="number"
            min={1}
            value={max}
            onChange={(e) => setMax(e.target.value === "" ? "" : Number(e.target.value))}
            placeholder="e.g. 40"
            className={INPUT}
          />
        </div>
        <div className="md:col-span-2 flex items-end gap-3">
          <span className="pb-1 text-xs text-[var(--text-muted)]">
            {score !== "" && max !== "" && Number(max) > 0
              ? String(percentOf(Number(score), Number(max))) + "%"
              : "Percentage is calculated automatically"}
          </span>
        </div>
        <div className="md:col-span-4">
          <label
            htmlFor="test-topic"
            className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
          >
            Topic covered
          </label>
          <textarea
            id="test-topic"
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
            className="rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90 disabled:opacity-50 sm:ml-auto"
          >
            {busy ? "Saving…" : "Save test"}
          </button>
          {err && (
            <span role="alert" className="text-xs text-red-700 dark:text-red-300">
              {err}
            </span>
          )}
        </div>
      </form>
    </section>
  );
}

type EditPayload = {
  mock_label: string;
  mock_date: string;
  marks: Record<string, number>;
  max_marks: Record<string, number>;
  notes?: string;
};

function paperDraft(entry: MockEntry, key: string): DraftPaper {
  const mark = Number(marksOf(entry?.marks)[key]);
  const max = Number(marksOf(entry?.max_marks)[key]);
  return { mark: Number.isFinite(mark) ? mark : "", max: Number.isFinite(max) ? max : "" };
}

function useDialogFrame(onClose: () => void, busy: boolean) {
  // Capture the opener during render, before the dialog's autoFocus moves
  // focus to its first field (an effect would already see the dialog input).
  const [previousFocus] = useState<HTMLElement | null>(() => {
    if (typeof document === "undefined") return null;
    const active = document.activeElement;
    return active instanceof HTMLElement && active !== document.body ? active : null;
  });
  useEffect(() => {
    return () => {
      previousFocus?.focus?.();
    };
  }, [previousFocus]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = document.querySelector<HTMLElement>(
        '[role="dialog"], [role="alertdialog"]',
      );
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null || element === document.activeElement);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [busy, onClose]);
}

export function EditResultDialog({
  entry,
  onClose,
  onSave,
  existing = [],
}: {
  entry: MockEntry;
  onClose: () => void;
  onSave: (payload: EditPayload) => Promise<void>;
  existing?: ExistingResult[];
}) {
  const test = isTestEntry(entry);
  const papers = Object.keys(marksOf(entry?.marks))
    .filter((key) => key.startsWith("paper"))
    .sort();
  const hasPapers = !test && papers.length > 0;
  const initialTotal = overallOf(entry);
  const [label, setLabel] = useState(entry?.mock_label ?? "");
  const [date, setDate] = useState(entry?.mock_date ?? today());
  const [score, setScore] = useState<number | "">(initialTotal.max > 0 ? initialTotal.mark : "");
  const [max, setMax] = useState<number | "">(initialTotal.max > 0 ? initialTotal.max : "");
  const [drafts, setDrafts] = useState<Record<string, DraftPaper>>(() =>
    Object.fromEntries(papers.map((key) => [key, paperDraft(entry, key)])),
  );
  const [topic, setTopic] = useState(entry?.notes ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useDialogFrame(onClose, busy);

  const totalIssue =
    score === ""
      ? "Enter the total score."
      : max === ""
        ? "Enter the marks available."
        : Number(max) <= 0
          ? "Marks available must be more than 0."
          : Number(score) < 0
            ? "The score cannot be negative."
            : Number(score) > Number(max)
              ? "The score must be between 0 and the marks available."
              : "";
  const paperErr = papers
    .map((key) => {
      const name = key === "paper1" ? "Paper 1" : key === "paper2" ? "Paper 2" : "Paper";
      return paperIssue(name, drafts[key]);
    })
    .find(Boolean) as string | undefined;
  const duplicateEdit =
    label.trim() && date && !isFutureDate(date)
      ? isDuplicateLabel(existing, label, date, entry?.id)
      : false;
  const issue = !label.trim()
    ? "Give this result a name."
    : !date
      ? "Choose the date you sat it."
      : isFutureDate(date)
        ? "The date cannot be in the future."
        : duplicateEdit
          ? "Another result already uses this name on this date."
          : hasPapers
            ? (paperErr ?? "")
            : totalIssue;
  const combinedMark = papers.reduce((sum, key) => sum + (Number(drafts[key]?.mark) || 0), 0);
  const combinedMax = papers.reduce((sum, key) => sum + (Number(drafts[key]?.max) || 0), 0);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (issue) {
      setErr(issue);
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const nextMarks: Record<string, number> = { ...marksOf(entry.marks) };
      const nextMax: Record<string, number> = { ...marksOf(entry.max_marks) };
      if (test) {
        nextMarks.overall = Number(score);
        nextMax.overall = Number(max);
        nextMarks.__test = 1;
        nextMax.__test = 1;
      } else if (hasPapers) {
        for (const key of papers) {
          nextMarks[key] = Number(drafts[key].mark);
          nextMax[key] = Number(drafts[key].max);
        }
        nextMarks.overall = combinedMark;
        nextMax.overall = combinedMax;
      } else {
        nextMarks.overall = Number(score);
        nextMax.overall = Number(max);
      }
      await onSave({
        mock_label: label.trim(),
        mock_date: date,
        marks: nextMarks,
        max_marks: nextMax,
        notes: test ? topic.trim() : (entry.notes ?? undefined),
      });
      onClose();
    } catch (error: unknown) {
      setErr(errorMessage(error, "Could not save these changes."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-result-title"
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="edit-result-title" className="text-base font-semibold tracking-tight">
              {test ? "Edit test" : "Edit result"}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {subjectLabel(entry.board, entry.subject)} · {entry.qual} ·{" "}
              {displayTier(entry.qual, entry.subject, entry.tier)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-m-2 grid h-11 w-11 shrink-0 place-items-center rounded-md text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="edit-result-name"
              className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
            >
              {test ? "Test name" : "Series / paper"}
            </label>
            <input
              id="edit-result-name"
              autoFocus
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              maxLength={50}
              className={INPUT}
            />
          </div>
          <div>
            <label
              htmlFor="edit-result-date"
              className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
            >
              Date
            </label>
            <input
              id="edit-result-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className={INPUT}
            />
          </div>

          {hasPapers ? (
            <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
              {papers.map((key) => {
                const paperName = key === "paper1" ? "Paper 1" : key === "paper2" ? "Paper 2" : key;
                return (
                  <div
                    key={key}
                    className="grid gap-2 rounded-lg border border-[var(--border)] p-3"
                  >
                    <p className="text-[11px] font-semibold">{paperName}</p>
                    <label className="grid grid-cols-[1fr_5rem] items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      Score
                      <input
                        type="number"
                        min={0}
                        value={drafts[key]?.mark ?? ""}
                        onChange={(event) =>
                          setDrafts((current) => ({
                            ...current,
                            [key]: {
                              ...current[key],
                              mark: event.target.value === "" ? "" : Number(event.target.value),
                            },
                          }))
                        }
                        className={INPUT}
                      />
                    </label>
                    <label className="grid grid-cols-[1fr_5rem] items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      Out of
                      <input
                        type="number"
                        min={1}
                        value={drafts[key]?.max ?? ""}
                        onChange={(event) =>
                          setDrafts((current) => ({
                            ...current,
                            [key]: {
                              ...current[key],
                              max: event.target.value === "" ? "" : Number(event.target.value),
                            },
                          }))
                        }
                        className={INPUT}
                      />
                    </label>
                  </div>
                );
              })}
              <p className="text-[11px] text-[var(--text-muted)] sm:col-span-2">
                Combined total: {combinedMark}/{combinedMax || "—"}
                {combinedMax > 0 ? " · " + percentOf(combinedMark, combinedMax) + "%" : ""}
              </p>
            </div>
          ) : (
            <>
              <div>
                <label
                  htmlFor="edit-result-score"
                  className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
                >
                  Score
                </label>
                <input
                  id="edit-result-score"
                  type="number"
                  min={0}
                  value={score}
                  onChange={(event) =>
                    setScore(event.target.value === "" ? "" : Number(event.target.value))
                  }
                  className={INPUT}
                />
              </div>
              <div>
                <label
                  htmlFor="edit-result-max"
                  className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
                >
                  Out of
                </label>
                <input
                  id="edit-result-max"
                  type="number"
                  min={1}
                  value={max}
                  onChange={(event) =>
                    setMax(event.target.value === "" ? "" : Number(event.target.value))
                  }
                  className={INPUT}
                />
              </div>
            </>
          )}

          {test ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="edit-result-topic"
                className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]"
              >
                Topic covered
              </label>
              <textarea
                id="edit-result-topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                maxLength={500}
                rows={2}
                className={INPUT}
              />
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            {err ? (
              <span role="alert" className="text-xs text-red-700 dark:text-red-300">
                {err}
              </span>
            ) : null}
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90 disabled:opacity-50"
              >
                {busy ? "Saving…" : "Save changes"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ConfirmDeleteDialog({
  entry,
  onClose,
  onDelete,
}: {
  entry: MockEntry;
  onClose: () => void;
  onDelete: () => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const test = isTestEntry(entry);
  useDialogFrame(onClose, busy);

  async function confirm() {
    setBusy(true);
    setErr("");
    try {
      await onDelete();
      onClose();
    } catch (error: unknown) {
      setErr(errorMessage(error, "Could not delete this result."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-result-title"
        className="max-h-[90dvh] w-full max-w-sm overflow-y-auto overscroll-contain rounded-t-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-2xl"
      >
        <h2 id="delete-result-title" className="text-base font-semibold tracking-tight">
          Delete this {test ? "test" : "result"}?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-main)]">{entry.mock_label}</span> will be
          removed from your chart and history.
        </p>
        {err ? (
          <p role="alert" className="mt-2 text-xs text-red-700 dark:text-red-300">
            {err}
          </p>
        ) : null}
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirm}
            disabled={busy}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
          >
            {busy ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function MockProgress({
  mocks,
  onDelete,
  onEdit,
  onLogResult,
  yearFilter = "all",
}: {
  mocks: MockEntry[];
  onDelete: (entry: MockEntry) => void;
  onEdit: (entry: MockEntry) => void;
  onLogResult: (entry: MockEntry) => void;
  yearFilter?: string;
}) {
  const entries = useMemo(
    () =>
      mocks.filter(
        (m) =>
          !isTestEntry(m) &&
          (yearFilter === "all" || !yearFilter || academicYearOf(m.mock_date ?? "") === yearFilter),
      ),
    [mocks, yearFilter],
  );
  const groups = useMemo(() => groupBySubject(entries), [entries]);
  const [selected, setSelected] = useState("");
  const activeKey = groups.some(([key]) => key === selected) ? selected : (groups[0]?.[0] ?? "");
  const activeGroup = groups.find(([key]) => key === activeKey) ?? groups[0];

  function exportAllMocks() {
    const suffix =
      yearFilter && yearFilter !== "all"
        ? yearFilter.replace(/[^0-9a-z]+/gi, "-").replace(/^-+|-+$/g, "")
        : "all-mocks";
    downloadTextFile(`mock-tracker-${suffix}.csv`, toAllMocksCsv(entries), "text/csv");
  }

  if (!entries.length) {
    return (
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-10 text-center">
        <h2 className="text-sm font-semibold">
          {yearFilter !== "all" ? `No mocks in ${yearFilter}` : "No mocks yet"}
        </h2>
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
          {yearFilter !== "all"
            ? "Choose All years, or another academic year, to see your other results."
            : "Log a full mock, one paper, or both papers together. Your results will appear here as a percentage, so different papers stay comparable."}
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Mocks &amp; papers</h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Percentages of the marks available, so every paper is comparable.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportAllMocks}
            title="Download every recorded mock and paper across all subjects as CSV"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] sm:min-h-0 sm:py-1.5"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export all mocks (CSV)
          </button>
          {groups.length > 1 && activeKey ? (
            <SubjectPicker groups={groups} value={activeKey} onChange={setSelected} />
          ) : null}
        </div>
      </div>
      {activeGroup ? (
        <MockSubjectSection
          key={activeKey}
          entries={activeGroup[1]}
          onDelete={onDelete}
          onEdit={onEdit}
          onLogResult={onLogResult}
        />
      ) : null}
    </section>
  );
}

function MockSubjectSection({
  entries,
  onDelete,
  onEdit,
  onLogResult,
}: {
  entries: MockEntry[];
  onDelete: (entry: MockEntry) => void;
  onEdit: (entry: MockEntry) => void;
  onLogResult: (entry: MockEntry) => void;
}) {
  const [showCompare, setShowCompare] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState("");
  const [yearOverride, setYearOverride] = useState("");
  const first = entries[0];
  const lookup = boundaryLookup(first);
  const subjData = lookup.data;
  const displayName = lookup.tier;
  const qualificationMax = subjData?.max_mark?.[displayName] || 100;
  const [targetGrade, setTargetGrade] = useState(() => loadTargetGrade(first));
  const sorted = [...entries].sort((a, b) => {
    const byDate = (a.mock_date || "").localeCompare(b.mock_date || "");
    return byDate !== 0 ? byDate : (a.created_at || "").localeCompare(b.created_at || "");
  });
  const latest = sorted[sorted.length - 1];
  const latestYears = Object.keys(subjData?.years?.[displayName] ?? {})
    .map(Number)
    .filter(Number.isFinite);
  const availableYears = [...latestYears].sort((a, b) => b - a);
  const latestYear = latestYears.length ? Math.max(...latestYears) : null;
  const boundaryYear =
    yearOverride && latestYears.includes(Number(yearOverride)) ? Number(yearOverride) : latestYear;
  const latestBoundaries =
    boundaryYear != null ? (subjData?.years?.[displayName]?.[String(boundaryYear)] ?? {}) : {};
  const latestMax =
    (boundaryYear != null && subjData?.year_max?.[displayName]?.[String(boundaryYear)]) ||
    qualificationMax;
  const latestTotal = overallOf(latest);
  const latestKind = entryKind(latest);
  const latestIsEstimate = latestKind !== "Full mock";
  const hasBoundaries = Boolean(subjData && boundaryYear != null && latestMax > 0);
  const scaledLatest = hasBoundaries
    ? Math.round((latestTotal.mark / latestTotal.max) * latestMax)
    : 0;
  const latestGrade = hasBoundaries
    ? gradeForMark(scaledLatest, latestBoundaries, first.qual)
    : "?";
  useEffect(() => {
    saveTargetGrade(
      { qual: first.qual, board: first.board, subject: first.subject, tier: first.tier },
      targetGrade,
    );
  }, [first.qual, first.board, first.subject, first.tier, targetGrade]);
  const targetGap =
    targetGrade && latestBoundaries[targetGrade] != null
      ? gapToBoundary(latestTotal, latestBoundaries[targetGrade], latestMax)
      : null;
  const targetBoundary = targetGap ? targetGap.boundaryMark : NaN;
  const targetPercent = targetGap ? targetGap.boundaryPercent : null;
  const toTarget = targetGap ? targetGap.percentGap : null;
  const targetMarksOnPaper =
    targetGap && targetGap.markGap > 0 && latestTotal.max !== latestMax
      ? Math.max(1, Math.ceil((targetGap.markGap / latestMax) * latestTotal.max - 1e-9))
      : null;

  const chartDate = chartDateLabeller(sorted.map((m) => m.mock_date));
  const baseChartData = sorted.map((m) => {
    const total = overallOf(m);
    return {
      date: m.mock_date,
      dateLabel: chartDate(m.mock_date),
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
  const trendValues = trendPercents(baseChartData.map((point) => point.percent));
  const chartData = baseChartData.map((point, index) => ({
    ...point,
    trend: trendValues[index],
  }));
  const grades = gradesFor(first.qual).filter(
    (grade) => latestBoundaries[grade] != null && Number(latestBoundaries[grade]) >= 0,
  );
  // Next published grade above the latest result. "U" sits below the lowest
  // grade, so its next step is that lowest grade. The top grade has no next.
  const gradeIndex = grades.indexOf(latestGrade);
  const nextGrade =
    gradeIndex > 0
      ? grades[gradeIndex - 1]
      : gradeIndex === -1 && grades.length > 0
        ? grades[grades.length - 1]
        : null;
  const nextGap =
    nextGrade != null ? gapToBoundary(latestTotal, latestBoundaries[nextGrade], latestMax) : null;
  const nextBoundary = nextGap ? nextGap.boundaryMark : NaN;
  const nextPercent = nextGap ? nextGap.boundaryPercent : null;
  const nextMarksNeeded = nextGap ? Math.max(0, nextGap.markGap) : null;
  const nextPercentGap = nextGap ? Math.max(0, Math.ceil(nextGap.percentGap)) : null;
  const nextMarksOnPaper =
    nextGap && nextGap.markGap > 0 && latestTotal.max !== latestMax
      ? Math.max(1, Math.ceil((nextGap.markGap / latestMax) * latestTotal.max - 1e-9))
      : null;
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
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
      <header className="flex flex-wrap items-start justify-between gap-4 px-5 pt-5 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-base font-semibold tracking-tight">
              {subjectLabel(first.board, first.subject)}
            </h3>
            <button
              type="button"
              onClick={(event) => {
                event.currentTarget.focus();
                onLogResult(latest);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Plus className="h-3 w-3" /> Log result
            </button>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {first.board} · {first.qual} · {displayName} · Best {best}% · Average {average}% ·{" "}
            {chartData.length} {chartData.length === 1 ? "result" : "results"}
          </p>
          {lookup.science && latestYears.length === 0 ? (
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--text-muted)]">
              No {displayName} grade boundaries yet.{" "}
              {scienceTierGapNote(displayName, first.subject)}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Latest {latestKind.toLowerCase()}
            </p>
            <p className="mt-0.5 text-sm font-semibold tabular-nums">
              {latestTotal.mark}
              <span className="text-[var(--text-muted)]">/{latestTotal.max}</span>
              <span className="ml-1.5 font-normal text-[var(--text-muted)]">
                {latestTotal.percent}%
              </span>
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              {boundaryYear != null ? `On ${boundaryYear} boundaries` : "No boundaries yet"}
            </p>
            <span className="sr-only">
              {latestIsEstimate ? "Estimated real grade: " : "Real grade: "}
              {latestGrade}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="grid h-10 min-w-10 place-items-center rounded-full px-2 text-base font-bold text-white shadow-sm"
            style={{ background: GRADE_COLORS[latestGrade] ?? "#3b82f6" }}
          >
            {latestGrade}
          </span>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 pt-4 sm:px-6">
        {availableYears.length > 1 ? (
          <label className="inline-flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            Boundaries
            <select
              value={boundaryYear != null ? String(boundaryYear) : ""}
              onChange={(event) => setYearOverride(event.target.value)}
              aria-label="Boundary year"
              className="rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-main)] outline-none focus:border-[var(--primary)]"
            >
              {availableYears.map((year) => (
                <option key={year} value={String(year)}>
                  {year}
                  {year === latestYear ? " (latest)" : ""}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        {grades.length > 0 ? (
          <label className="inline-flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            Target
            <select
              value={targetGrade}
              onChange={(event) => setTargetGrade(event.target.value)}
              aria-label="Target grade"
              className="rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-main)] outline-none focus:border-[var(--primary)]"
            >
              <option value="">No target</option>
              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  Grade {grade}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <span className="sr-only" role="status">
          Best {best} percent. Average {average} percent across {chartData.length} results.
          {latestGrade !== "?"
            ? ` Estimated real grade ${latestGrade} on ${boundaryYear} boundaries.`
            : ""}
          {toTarget != null && targetGrade
            ? toTarget <= 0
              ? ` On track for grade ${targetGrade}.`
              : ` ${Math.max(0, targetGap?.markGap ?? 0)} marks and ${Math.max(0, Math.ceil(toTarget))} percentage points below grade ${targetGrade}.`
            : ""}
          {nextGrade && nextMarksNeeded != null && nextMarksNeeded > 0
            ? ` ${nextMarksNeeded} marks needed for grade ${nextGrade}.`
            : ""}
        </span>
      </div>

      {boundaryYear != null && latestMax > 0 && grades.length > 0 ? (
        <div className="mx-5 mt-4 space-y-2 sm:mx-6">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--table-head-bg)] p-3.5 sm:p-4">
            <p className="text-sm font-semibold leading-snug text-[var(--text-main)]">
              Estimated real grade:{" "}
              <span
                className="inline-flex min-w-7 items-center justify-center rounded px-1.5 py-0.5 text-xs font-bold text-white"
                style={{ background: GRADE_COLORS[latestGrade] ?? "#3b82f6" }}
              >
                {latestGrade}
              </span>{" "}
              <span className="font-normal text-[var(--text-muted)]">
                on {boundaryYear} boundaries
              </span>
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
              {latestIsEstimate ? (
                <>
                  Your latest {latestKind.toLowerCase()} ({latestTotal.mark}/{latestTotal.max},{" "}
                  {latestTotal.percent}%) is scaled to the {latestMax}-mark qualification:{" "}
                  <strong className="font-semibold text-[var(--text-main)]">
                    {scaledLatest}/{latestMax}
                  </strong>
                  .{" "}
                </>
              ) : (
                <>
                  Your latest full mock is{" "}
                  <strong className="font-semibold text-[var(--text-main)]">
                    {latestTotal.mark}/{latestTotal.max} ({latestTotal.percent}%)
                  </strong>
                  .{" "}
                </>
              )}
              Grade {latestGrade} is the grade this result would earn on the {boundaryYear}{" "}
              {first.board} {first.qual} {subjectLabel(first.board, first.subject)} {displayName}{" "}
              boundaries for the whole qualification (all papers, {latestMax} marks). This is an
              estimate, not an official grade.
            </p>
          </div>

          {nextGrade && nextGap && nextMarksNeeded != null && nextPercent != null ? (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3.5 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
              {nextMarksNeeded <= 0 ? (
                <>
                  Latest result meets the grade {nextGrade} boundary ({nextBoundary}/{latestMax},{" "}
                  {nextPercent}%).
                </>
              ) : (
                <>
                  <strong className="font-semibold text-[var(--text-main)]">
                    Next step: {nextMarksNeeded} more {nextMarksNeeded === 1 ? "mark" : "marks"} for
                    grade {nextGrade}
                  </strong>{" "}
                  — you need {nextBoundary}/{latestMax} ({nextPercent}%) on the full qualification,
                  which is {nextPercentGap}{" "}
                  {nextPercentGap === 1 ? "percentage point" : "percentage points"} above your
                  latest {latestTotal.percent}%.
                  {latestTotal.max !== latestMax && nextMarksOnPaper != null ? (
                    <>
                      {" "}
                      That is about {nextMarksOnPaper} more{" "}
                      {nextMarksOnPaper === 1 ? "mark" : "marks"} on this {latestTotal.max}-mark{" "}
                      {latestKind.toLowerCase()}.
                    </>
                  ) : null}
                </>
              )}
            </p>
          ) : grades.length > 0 && latestGrade === grades[0] ? (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3.5 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
              Top grade reached — the latest result is at grade {latestGrade}.
            </p>
          ) : null}

          {targetGrade && targetGap && targetPercent != null && toTarget != null ? (
            <p
              className={`rounded-lg border px-3.5 py-3 text-xs leading-relaxed ${
                targetGap.onTrack
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
                  : "border-[var(--border)] bg-[var(--card-bg)] text-[var(--text-muted)]"
              }`}
            >
              {targetGap.onTrack ? (
                <>
                  <strong className="font-semibold">Target grade {targetGrade} met</strong> — your
                  latest {latestTotal.percent}% meets the {targetPercent}% boundary (
                  {targetBoundary}/{latestMax}).
                  {targetGap.markGap < 0
                    ? ` You are ${Math.abs(targetGap.markGap)} ${Math.abs(targetGap.markGap) === 1 ? "mark" : "marks"} above it.`
                    : ""}
                </>
              ) : (
                <>
                  <strong className="font-semibold text-[var(--text-main)]">
                    Target grade {targetGrade}: {targetGap.markGap}{" "}
                    {targetGap.markGap === 1 ? "mark" : "marks"} away
                  </strong>{" "}
                  — you need {targetBoundary}/{latestMax} ({targetPercent}%), which is{" "}
                  {Math.max(0, Math.ceil(toTarget))}{" "}
                  {Math.ceil(toTarget) === 1 ? "percentage point" : "percentage points"} above your
                  latest {latestTotal.percent}%.
                  {latestTotal.max !== latestMax && targetMarksOnPaper != null ? (
                    <>
                      {" "}
                      That is about {targetMarksOnPaper} more{" "}
                      {targetMarksOnPaper === 1 ? "mark" : "marks"} on this {latestTotal.max}-mark{" "}
                      {latestKind.toLowerCase()}.
                    </>
                  ) : null}
                </>
              )}
            </p>
          ) : null}
        </div>
      ) : null}

      {chartData.length === 1 && latest ? (
        <div className="px-5 pt-5 sm:px-6">
          <div className="flex items-center justify-between gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: latest.mock_color || COLOR_PALETTE[0] }}
              />
              First result
            </span>
            <span className="font-medium tabular-nums">{latestTotal.percent}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--table-head-bg)]">
            <div
              className="h-full rounded-full"
              style={{
                width: latestTotal.percent + "%",
                background: latest.mock_color || COLOR_PALETTE[0],
              }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[var(--text-muted)]">
            Log another mock or paper to see the trend.
          </p>
        </div>
      ) : (
        <div className="px-5 pt-5 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="text-sm font-semibold">Percentage over time</h4>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                {chartData.length} results · one point per mock or paper
              </p>
            </div>
            <span className="text-[11px] text-[var(--text-muted)]">% of marks available</span>
          </div>
          <ul
            className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--text-muted)]"
            aria-label="Chart legend"
          >
            <li className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3b82f6]" aria-hidden="true" />
              Result
            </li>
            <li className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 rounded bg-[#2563eb]" aria-hidden="true" />
              Trend line
            </li>
            <li className="inline-flex items-center gap-1.5">
              <span
                className="h-0 w-4 border-t border-dashed border-[#64748b]"
                aria-hidden="true"
              />
              Average
            </li>
          </ul>
          <div className="mt-2" style={{ width: "100%", height: 240 }} aria-hidden="true">
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="dateLabel"
                  stroke="var(--text-muted)"
                  tick={{ fontSize: 10 }}
                  tickMargin={4}
                  minTickGap={10}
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
                <ReferenceLine
                  y={average}
                  stroke="#64748b"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                  label={{ value: `Avg ${average}%`, fontSize: 10, fill: "var(--text-muted)" }}
                />
                <Line
                  type="monotone"
                  dataKey="trend"
                  name="Trend"
                  stroke="#2563eb"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  isAnimationActive={false}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="percent"
                  name="% of total"
                  stroke="#475569"
                  strokeWidth={1.5}
                  isAnimationActive={false}
                  dot={(props: ChartDotProps) => {
                    const { cx, cy } = props;
                    const index = props.index ?? 0;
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
          <ChartDataTable
            caption="Mock and paper results over time, including the trend line"
            columns={["Date", "Result", "Type", "Mark", "Percent", "Trend"]}
            rows={chartData.map((point) => [
              point.dateLabel,
              point.label,
              point.kind,
              `${point.mark}/${point.maxMark}`,
              `${point.percent}%`,
              `${point.trend}%`,
            ])}
          />
        </div>
      )}

      {canCompare && (
        <div className="px-5 pb-4 sm:px-6">
          <button
            type="button"
            onClick={() => setShowCompare((value) => !value)}
            aria-expanded={showCompare}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-main)]"
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
            {showCompare ? "Hide paper comparison" : "Compare Paper 1 and Paper 2"}
          </button>
          {showCompare && (
            <div className="mt-3">
              <PaperComparison entries={comparisonEntries} />
            </div>
          )}
        </div>
      )}

      {grades.length > 0 && (
        <details className="group border-t border-[var(--border)]">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-3 text-xs font-medium [&::-webkit-details-marker]:hidden sm:px-6">
            <ChevronDown className="h-3.5 w-3.5 text-[var(--text-muted)] transition group-open:rotate-180" />
            Grade view
            <span className="font-normal text-[var(--text-muted)]">
              on {boundaryYear} boundaries
            </span>
          </summary>
          <div className="px-5 pb-5 sm:px-6">
            <label className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              Boundary for
              <select
                aria-label="Boundary grade"
                value={activeGrade}
                onChange={(event) => setSelectedGrade(event.target.value)}
                className="rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)] outline-none focus:border-[var(--primary)]"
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
                height={220}
              />
            </div>
          </div>
        </details>
      )}

      <ReviseLinks board={first.board} subject={first.subject} average={average} />

      <div className="border-t border-[var(--border)]">
        <div className="flex items-center justify-between gap-2 px-5 py-3 sm:px-6">
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
            Results
          </h4>
          <SubjectExportButtons
            entries={sorted}
            filename={`${subjectSlug(first.subject)}-results.csv`}
          />
        </div>
        <ul>
          {sorted
            .slice()
            .reverse()
            .map((m) => {
              const total = overallOf(m);
              const paperKeys = Object.keys(marksOf(m.marks))
                .filter((key) => key.startsWith("paper"))
                .sort();
              const paperDetail = paperKeys
                .map((key) => {
                  const mark = Number(marksOf(m.marks)[key]);
                  const max = Number(marksOf(m.max_marks)[key]);
                  return (
                    "P" +
                    key.replace("paper", "") +
                    " " +
                    mark +
                    (Number.isFinite(max) && max > 0 ? "/" + max : "")
                  );
                })
                .join(" · ");
              return (
                <li
                  key={m.id}
                  className="group flex items-center gap-3 border-t border-[var(--border)] px-5 py-3 sm:px-6"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: m.mock_color || COLOR_PALETTE[0] }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <p className="truncate text-sm font-medium">{m.mock_label}</p>
                      <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--text-muted)]">
                        {entryKind(m)}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-[var(--text-muted)]">
                      {formatLongDate(m.mock_date)}
                      {paperDetail ? " · " + paperDetail : ""}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm tabular-nums">
                    <span className="font-semibold">
                      {total.mark}/{total.max}
                    </span>
                    <span className="ml-1.5 text-[var(--text-muted)]">{total.percent}%</span>
                  </p>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.currentTarget.focus();
                      onEdit(m);
                    }}
                    aria-label={"Edit " + m.mock_label}
                    title="Edit result"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.currentTarget.focus();
                      onDelete(m);
                    }}
                    aria-label={"Delete " + m.mock_label}
                    title="Delete result"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-[var(--text-muted)] transition hover:bg-red-500/10 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              );
            })}
        </ul>
      </div>
    </section>
  );
}

export function OnboardingChecklist({
  pinnedCount,
  mockCount,
  testCount,
}: {
  pinnedCount: number;
  mockCount: number;
  testCount: number;
}) {
  const steps = [
    { done: pinnedCount > 0, label: "Pin your first subject above" },
    { done: mockCount + testCount > 0, label: "Log your first mock or test" },
    { done: mockCount + testCount > 1, label: "Log a second result to see your trend" },
  ];
  if (steps.every((step) => step.done)) return null;
  return (
    <section
      aria-label="Getting started"
      className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4 sm:p-5"
    >
      <h2 className="text-sm font-semibold">Getting started</h2>
      <ul className="mt-2 space-y-1.5">
        {steps.map((step) => (
          <li key={step.label} className="flex items-center gap-2 text-xs">
            <span
              aria-hidden="true"
              className={`grid h-4 w-4 place-items-center rounded-full text-[10px] font-bold ${
                step.done
                  ? "bg-emerald-500 text-white"
                  : "bg-[var(--table-head-bg)] text-[var(--text-muted)]"
              }`}
            >
              {step.done ? "✓" : "·"}
            </span>
            <span className={step.done ? "text-[var(--text-muted)] line-through" : ""}>
              {step.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SubjectExportButtons({
  entries,
  filename,
}: {
  entries: MockEntry[];
  filename: string;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={() => downloadTextFile(filename, toResultsCsv(entries))}
        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)]"
        title="Download these results as CSV"
      >
        <Download className="h-3.5 w-3.5" /> CSV
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)]"
        title="Print or save this page as PDF"
      >
        <Printer className="h-3.5 w-3.5" /> Print
      </button>
    </span>
  );
}

export function ReviseLinks({
  board,
  subject,
  average,
}: {
  board: string;
  subject: string;
  average: number;
}) {
  const hub = hubPath(board, subject);
  return (
    <div className="border-t border-[var(--border)] px-5 py-4 sm:px-6">
      <p className="text-xs leading-relaxed text-[var(--text-muted)]">
        {average < 70 ? (
          <>Average {average}% — targeted practice would help here. </>
        ) : (
          <>Average {average}% — solid. Bank more past-paper reps to hold it. </>
        )}
        <a
          href={hub}
          className="font-medium text-[var(--primary)] underline-offset-4 hover:underline"
        >
          Revise {subjectLabel(board, subject)} with official past papers
        </a>{" "}
        or open the subject hub for boundaries and the calculator.
      </p>
    </div>
  );
}

export function BulkImport({
  pinned,
  addMockFn,
  onAdded,
}: {
  pinned: PinnedSubject[];
  addMockFn: AddMockFn;
  onAdded: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  if (!pinned.length) return null;

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setIsError(false);
    setMessage("Reading file…");
    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter((line) => line.trim());
      if (lines.length < 2) throw new Error("That file has no result rows.");
      const headerCells = parseCsvLine(lines[0]).map((cell) => cell.toLowerCase());
      const hasHeader = headerCells.includes("label") && headerCells.includes("date");
      const headerIndex = (name: string) => headerCells.indexOf(name);
      const rows = (hasHeader ? lines.slice(1) : lines).slice(0, 200);
      const byPin = new Map(
        pinned.map((pin) => [
          `${pin.qual}|${pin.board}|${pin.subject}|${pin.tier}`.toLowerCase(),
          pin,
        ]),
      );
      let imported = 0;
      const errors: string[] = [];
      for (const [index, line] of rows.entries()) {
        const parts = parseCsvLine(line);
        // Accepts label,date,mark,max[,qual,board,subject,tier,notes] as well as
        // the label,date,kind,mark,max,percent,notes layout written by CSV export.
        const pick = (name: string, fallback: number): string => {
          if (!hasHeader) return parts[fallback] ?? "";
          const at = headerIndex(name);
          if (at >= 0) return parts[at] ?? "";
          // Header present but column absent (e.g. exported files have no
          // qual/board/subject/tier): return empty instead of misreading a
          // positional column such as max/percent/notes.
          if (name === "label") return parts[0] ?? "";
          if (name === "date") return parts[1] ?? "";
          if (name === "mark") return parts[2] ?? "";
          if (name === "max") return parts[3] ?? "";
          return "";
        };
        const label = pick("label", 0);
        const date = pick("date", 1);
        const kind = hasHeader ? pick("kind", -1) : "";
        const markRaw = pick("mark", 2);
        const maxRaw = pick("max", 3);
        const qual = pick("qual", 4);
        const board = pick("board", 5);
        const subject = pick("subject", 6);
        const tier = pick("tier", 7);
        const notes = pick("notes", 8);
        if (!label || !date || !markRaw || !maxRaw) {
          errors.push(`Row ${index + 1}: needs label, date, mark and max.`);
          continue;
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isFutureDate(date)) {
          errors.push(`Row ${index + 1}: date must be YYYY-MM-DD and not in the future.`);
          continue;
        }
        const mark = Number(markRaw);
        const max = Number(maxRaw);
        if (!Number.isFinite(mark) || !Number.isFinite(max) || max <= 0 || mark < 0 || mark > max) {
          errors.push(`Row ${index + 1}: mark must be between 0 and max.`);
          continue;
        }
        const pin =
          qual && board && subject && tier
            ? byPin.get(
                `${qual}|${board}|${subject}|${canonicalTierKey(qual, subject, tier)}`.toLowerCase(),
              )
            : (pinned[0] ?? null);
        if (!pin) {
          errors.push(`Row ${index + 1}: subject not pinned.`);
          continue;
        }
        try {
          await addMockFn({
            data: {
              qual: pin.qual,
              board: pin.board,
              subject: pin.subject,
              tier: pin.tier,
              mock_label: label.slice(0, 50),
              mock_color: "#3b82f6",
              mock_date: date,
              marks:
                kind.trim().toLowerCase() === "test"
                  ? { overall: mark, __test: 1 }
                  : { overall: mark },
              max_marks:
                kind.trim().toLowerCase() === "test"
                  ? { overall: max, __test: 1 }
                  : { overall: max },
              notes: notes?.slice(0, 500) || undefined,
            },
          });
          imported += 1;
        } catch {
          errors.push(`Row ${index + 1}: could not save (duplicate or connection).`);
        }
        if (imported + errors.length >= 200) break;
      }
      onAdded();
      setIsError(errors.length > 0 && imported === 0);
      setMessage(
        `Imported ${imported} result${imported === 1 ? "" : "s"}` +
          (errors.length ? `. ${errors.length} skipped: ${errors.slice(0, 3).join(" ")}` : "."),
      );
    } catch (error: unknown) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Could not read that file.");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  return (
    <details className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-4 py-3 sm:px-5">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-medium [&::-webkit-details-marker]:hidden">
        <Upload className="h-3.5 w-3.5 text-[var(--text-muted)]" />
        Bulk import from CSV
        <span className="font-normal text-[var(--text-muted)]">label, date, mark, max</span>
      </summary>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <input
          type="file"
          accept=".csv,text/csv"
          disabled={busy}
          onChange={handleFile}
          aria-label="Choose a CSV file to import"
          className="text-xs"
        />
        {message ? (
          <p
            role={isError ? "alert" : "status"}
            className={`text-xs ${isError ? "text-red-700" : "text-[var(--text-muted)]"}`}
          >
            {busy ? "Importing…" : message}
          </p>
        ) : (
          <p className="text-[11px] text-[var(--text-muted)]">
            Up to 200 rows. Exported CSV files import as overall results (paper splits are not
            restored). Extra columns: qual, board, subject, tier, notes.
          </p>
        )}
      </div>
    </details>
  );
}

function MockTooltip({ active, payload }: TooltipPayload<MockChartPoint>) {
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
        {formatLongDate(point.date)} · {point.kind} · {point.mark}/{point.maxMark} · {point.percent}
        %
      </div>
      <div className="mt-1 text-[var(--text-muted)]">Trend line: {point.trend}%</div>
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
  data: GradeChartPoint[];
  grade: string;
  boundaryPercent: number;
  boundaryMark: number;
  maxMark: number;
  height?: number;
}) {
  const gradeColor = GRADE_COLORS[grade] ?? "#3b82f6";
  const above = data.filter((point) => point.percent >= boundaryPercent).length;
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: gradeColor }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold">Grade {grade}</span>
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">
          {boundaryMark}/{maxMark} · {Math.round(boundaryPercent)}%
        </span>
      </div>
      <p className="mt-1 text-[11px] text-[var(--text-muted)]">
        {above} of {data.length} result{data.length === 1 ? "" : "s"} above this boundary
      </p>
      <div style={{ width: "100%", height }} aria-hidden="true">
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
              dot={(props: ChartDotProps) => {
                const { cx, cy } = props;
                const index = props.index ?? 0;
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
      <ChartDataTable
        caption={`Grade ${grade} boundary trend: ${boundaryMark}/${maxMark} (${Math.round(boundaryPercent)}%)`}
        columns={["Date", "Result", "Mark", "Percent"]}
        rows={data.map((point) => [
          point.dateLabel,
          point.label,
          `${point.mark}/${point.maxMark}`,
          `${point.percent}%`,
        ])}
      />
    </div>
  );
}

function GradeTooltip({
  active,
  payload,
  grade,
  boundaryPercent,
  boundaryMark,
  maxMark,
}: TooltipPayload<GradeChartPoint> & {
  grade: string;
  boundaryPercent: number;
  boundaryMark: number;
  maxMark: number;
}) {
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
          diff >= 0 ? "mt-1 font-semibold text-emerald-700" : "mt-1 font-semibold text-red-700"
        }
      >
        {diff >= 0 ? Math.round(diff) + "% above" : Math.round(Math.abs(diff)) + "% below"}
      </div>
    </div>
  );
}

function PaperComparison({ entries }: { entries: MockEntry[] }) {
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
    .filter((value): value is number => value != null);
  const p2Values = data
    .map((point) => point.p2Percent)
    .filter((value): value is number => value != null);
  const average = (values: number[]) =>
    values.length
      ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
      : null;

  return (
    <div className="mt-3 border-t border-[var(--border)] pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold">Paper 1 vs Paper 2</h4>
          <p className="text-[11px] text-[var(--text-muted)]">
            Each bar is a percentage of that paper&apos;s own marks.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-blue-500" aria-hidden="true" />
            Paper 1{average(p1Values) != null ? " · avg " + average(p1Values) + "%" : ""}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-amber-500" aria-hidden="true" />
            Paper 2{average(p2Values) != null ? " · avg " + average(p2Values) + "%" : ""}
          </span>
        </div>
      </div>
      <div className="mt-3" style={{ width: "100%", height: 250 }} aria-hidden="true">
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
      <ChartDataTable
        caption="Paper 1 and Paper 2 percentages for each mock"
        columns={["Mock", "Date", "Paper 1", "Paper 2"]}
        rows={data.map((point) => [
          point.label,
          point.dateLabel,
          point.p1Percent != null ? `${point.p1Percent}%` : "—",
          point.p2Percent != null ? `${point.p2Percent}%` : "—",
        ])}
      />
    </div>
  );
}

function PaperTooltip({ active, payload }: TooltipPayload<PaperChartPoint>) {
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
  onEdit,
  onLogResult,
  yearFilter = "all",
}: {
  mocks: MockEntry[];
  onDelete: (entry: MockEntry) => void;
  onEdit: (entry: MockEntry) => void;
  onLogResult: (entry: MockEntry) => void;
  yearFilter?: string;
}) {
  const tests = useMemo(
    () =>
      mocks.filter(
        (entry) =>
          isTestEntry(entry) &&
          (yearFilter === "all" ||
            !yearFilter ||
            academicYearOf(entry.mock_date ?? "") === yearFilter),
      ),
    [mocks, yearFilter],
  );
  const groups = useMemo(() => groupBySubject(tests), [tests]);
  const [selected, setSelected] = useState("");
  const activeKey = groups.some(([key]) => key === selected) ? selected : (groups[0]?.[0] ?? "");
  const activeGroup = groups.find(([key]) => key === activeKey) ?? groups[0];

  if (!tests.length) {
    return (
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-10 text-center">
        <h2 className="text-sm font-semibold">
          {yearFilter !== "all" ? `No tests in ${yearFilter}` : "No tests yet"}
        </h2>
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
          {yearFilter !== "all"
            ? "Choose All years, or another academic year, to see your other results."
            : "Add a class test with its own out-of total and topic. Each test is plotted as a percentage of its own marks."}
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Tests</h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Class tests tracked separately, each as a percentage of its own marks.
          </p>
        </div>
        {groups.length > 1 && activeKey ? (
          <SubjectPicker groups={groups} value={activeKey} onChange={setSelected} />
        ) : null}
      </div>
      {activeGroup ? (
        <TestSubjectSection
          key={activeKey}
          entries={activeGroup[1]}
          onDelete={onDelete}
          onEdit={onEdit}
          onLogResult={onLogResult}
        />
      ) : null}
    </section>
  );
}

function TestSubjectSection({
  entries,
  onDelete,
  onEdit,
  onLogResult,
}: {
  entries: MockEntry[];
  onDelete: (entry: MockEntry) => void;
  onEdit: (entry: MockEntry) => void;
  onLogResult: (entry: MockEntry) => void;
}) {
  const first = entries[0];
  const sorted = [...entries].sort((a, b) => {
    const byDate = (a.mock_date || "").localeCompare(b.mock_date || "");
    return byDate !== 0 ? byDate : (a.created_at || "").localeCompare(b.created_at || "");
  });
  const testChartDate = chartDateLabeller(sorted.map((test) => test.mock_date));
  const chartData = sorted.map((test) => {
    const total = overallOf(test);
    return {
      date: test.mock_date,
      dateLabel: testChartDate(test.mock_date),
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
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
      <header className="flex flex-wrap items-start justify-between gap-4 px-5 pt-5 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-base font-semibold tracking-tight">
              {subjectLabel(first.board, first.subject)} tests
            </h3>
            <button
              type="button"
              onClick={(event) => {
                event.currentTarget.focus();
                onLogResult(first);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Plus className="h-3 w-3" /> Log test
            </button>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {first.board} · {first.qual} · {displayTier(first.qual, first.subject, first.tier)} ·
            Best {best}% · Average {average}% · {chartData.length}{" "}
            {chartData.length === 1 ? "test" : "tests"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Latest
          </p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums">
            {latest ? latest.mark + "/" + latest.maxMark : "—"}
            {latest ? (
              <span className="ml-1.5 font-normal text-[var(--text-muted)]">{latest.percent}%</span>
            ) : null}
          </p>
        </div>
      </header>

      {chartData.length === 1 && latest ? (
        <div className="px-5 pt-5 sm:px-6">
          <div className="flex items-center justify-between gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: latest.color }} />
              First test
            </span>
            <span className="font-medium tabular-nums">{latest.percent}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--table-head-bg)]">
            <div
              className="h-full rounded-full"
              style={{ width: latest.percent + "%", background: latest.color }}
            />
          </div>
        </div>
      ) : (
        <div className="px-5 pt-5 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="text-sm font-semibold">Percentage over time</h4>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                {chartData.length} tests · one point per test
              </p>
            </div>
            <span className="text-[11px] text-[var(--text-muted)]">% of marks available</span>
          </div>
          <div className="mt-2" style={{ width: "100%", height: 220 }} aria-hidden="true">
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
                  dot={(props: ChartDotProps) => {
                    const { cx, cy } = props;
                    const index = props.index ?? 0;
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
          <ChartDataTable
            caption="Test results over time"
            columns={["Date", "Test", "Topic", "Mark", "Percent"]}
            rows={chartData.map((point) => [
              point.dateLabel,
              point.label,
              point.topic || "—",
              `${point.mark}/${point.maxMark}`,
              `${point.percent}%`,
            ])}
          />
        </div>
      )}

      <div className="mt-5 border-t border-[var(--border)]">
        <div className="px-5 py-3 sm:px-6">
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
            Tests
          </h4>
        </div>
        <ul>
          {sorted
            .slice()
            .reverse()
            .map((test) => {
              const total = overallOf(test);
              return (
                <li
                  key={test.id}
                  className="group flex items-center gap-3 border-t border-[var(--border)] px-5 py-3 sm:px-6"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: test.mock_color || COLOR_PALETTE[0] }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{test.mock_label}</p>
                    <p className="mt-0.5 truncate text-[11px] text-[var(--text-muted)]">
                      {formatLongDate(test.mock_date)}
                      {test.notes ? " · " + test.notes : ""}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm tabular-nums">
                    <span className="font-semibold">
                      {total.mark}/{total.max}
                    </span>
                    <span className="ml-1.5 text-[var(--text-muted)]">{total.percent}%</span>
                  </p>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.currentTarget.focus();
                      onEdit(test);
                    }}
                    aria-label={"Edit " + test.mock_label}
                    title="Edit test"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.currentTarget.focus();
                      onDelete(test);
                    }}
                    aria-label={"Delete " + test.mock_label}
                    title="Delete test"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-[var(--text-muted)] transition hover:bg-red-500/10 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              );
            })}
        </ul>
      </div>
    </section>
  );
}

function TestTooltip({ active, payload }: TooltipPayload<TestChartPoint>) {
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
        {formatLongDate(point.date)} · {point.mark}/{point.maxMark} · {point.percent}%
      </div>
      {point.topic && <div className="mt-1">{point.topic}</div>}
    </div>
  );
}
