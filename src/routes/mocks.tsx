import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { DATA, gradeForMark, gradesFor, GRADE_COLORS } from "@/lib/grade-utils";
import { subjectLabel } from "@/lib/catalog";
import { useSession } from "@/hooks/useSession";
import {
  listPinned,
  addPinned,
  removePinned,
  listMocks,
  addMock,
  deleteMock,
} from "@/lib/mocks.functions";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceArea,
  ReferenceLine,
} from "recharts";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/mocks")({
  head: () => ({
    meta: [
      { title: "My mocks — track every mock | Grade Explorer" },
      {
        name: "description",
        content:
          "Record each mock, see the grade it would have earned against real boundaries, and track the trend across the year. Free account required to save results.",
      },
    ],
  }),
  component: MocksPage,
});

const COLOR_PALETTE = [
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

function formatMockDate(value: string): string {
  const date = new Date(value + "T00:00:00");
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
}

function percentFor(mock: any, fallbackMax: number): number {
  const max = mock.max_marks?.overall || fallbackMax || 1;
  return Math.max(0, Math.min(100, Math.round((mock.marks?.overall / max) * 100)));
}

function MocksPage() {
  const session = useSession();
  if (!session) return <SignedOutMocks />;
  return <MocksTracker />;
}

const SAMPLE_MARKS = [142, 166, 192];

function SignedOutMocks() {
  const maths = DATA.GCSE?.AQA?.Mathematics;
  const years = maths ? Object.keys(maths.years.Higher ?? {}).sort() : [];
  const latestYear = years[years.length - 1] ?? "2026";
  const boundaries = (maths?.years.Higher?.[latestYear] ?? {}) as Record<string, number | null>;
  const maxMark = maths?.max_mark.Higher ?? 240;

  return (
    <div className="pb-24">
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Your progress
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Track every mock in one place
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Record a mock, see the grade it would have earned against real boundaries, and watch the
          trend line. Here is a sample before you create an account.
        </p>
      </div>
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">AQA GCSE Mathematics · Higher</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Sample mocks · {latestYear} series · out of {maxMark}
              </p>
            </div>
            <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold">
              Sample dashboard
            </span>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left font-medium text-[var(--text-muted)]">
                    Mock
                  </th>
                  <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left font-medium text-[var(--text-muted)]">
                    Mark
                  </th>
                  <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left font-medium text-[var(--text-muted)]">
                    Grade
                  </th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_MARKS.map((sample, index) => (
                  <tr key={sample}>
                    <td className="border-b border-[var(--border)] p-3">Mock {index + 1}</td>
                    <td className="border-b border-[var(--border)] p-3 font-semibold tabular-nums">
                      {sample} / {maxMark}
                    </td>
                    <td className="border-b border-[var(--border)] p-3">
                      <span className="inline-grid h-8 w-8 place-items-center rounded-md bg-primary text-sm font-extrabold text-primary-foreground">
                        {gradeForMark(sample, boundaries, "GCSE")}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            The live tracker keeps every subject you pin, stores each result, and charts the trend
            across the year.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/auth"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Sign in to save your mocks
            </Link>
            <Link
              to="/predictor"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold"
            >
              Calculate a grade first
            </Link>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            An account is only needed to save mocks to your profile. Boundaries and the calculator
            are free without one.
          </p>
        </section>
      </main>
    </div>
  );
}

function MocksTracker() {
  const qc = useQueryClient();
  const pinnedFn = useServerFn(listPinned);
  const mocksFn = useServerFn(listMocks);
  const addPinFn = useServerFn(addPinned);
  const rmPinFn = useServerFn(removePinned);
  const addMockFn = useServerFn(addMock);
  const rmMockFn = useServerFn(deleteMock);

  const pinned = useQuery({ queryKey: ["pinned"], queryFn: () => pinnedFn() });
  const mocks = useQuery({ queryKey: ["mocks"], queryFn: () => mocksFn() });

  // Pin form
  const [qual, setQual] = useState("");
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  const [tier, setTier] = useState("");
  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjectOptions = Object.fromEntries(
    subjects.map((item) => [item, qual === "GCSE" ? subjectLabel(board, item) : item]),
  );
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];

  async function pin() {
    const t = tier || (tiers.length === 1 ? tiers[0] : "");
    if (!qual || !board || !subject || !t) return;
    await addPinFn({ data: { qual, board, subject, tier: t } });
    setSubject("");
    setTier("");
    qc.invalidateQueries({ queryKey: ["pinned"] });
  }

  return (
    <div className="pb-24">
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Your progress
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">My mocks</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Record a mock and see the grade it would have earned against real grade boundaries.
        </p>
      </div>
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
          <h2 className="mb-3 text-lg font-semibold">Pin a subject</h2>
          <div className="grid gap-3 md:grid-cols-5">
            <Sel
              label="Qualification"
              value={qual}
              onChange={(v) => {
                setQual(v);
                setBoard("");
                setSubject("");
                setTier("");
              }}
              options={quals}
            />
            <Sel
              label="Board"
              value={board}
              onChange={(v) => {
                setBoard(v);
                setSubject("");
                setTier("");
              }}
              options={boards}
              disabled={!qual}
            />
            <Sel
              label="Subject"
              value={subject}
              onChange={(v) => {
                setSubject(v);
                setTier("");
              }}
              options={subjects}
              labels={subjectOptions}
              disabled={!board}
            />
            <Sel
              label="Tier"
              value={tier}
              onChange={setTier}
              options={tiers}
              disabled={!subjData || tiers.length <= 1}
            />
            <button
              onClick={pin}
              disabled={!subject}
              className="self-end rounded-md bg-blue-600 p-3 text-white disabled:opacity-50"
            >
              Pin subject
            </button>
          </div>

          <div className="mt-4">
            <h3 className="mb-2 text-sm uppercase text-[var(--text-muted)]">Pinned</h3>
            {pinned.data?.length ? (
              <ul className="space-y-1">
                {pinned.data.map((p: any) => (
                  <li
                    key={p.id}
                    className="flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm"
                  >
                    <span>
                      {subjectLabel(p.board, p.subject)} · {p.board} · {p.qual} · {p.tier}
                    </span>
                    <button
                      onClick={async () => {
                        await rmPinFn({ data: { id: p.id } });
                        qc.invalidateQueries({ queryKey: ["pinned"] });
                      }}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[var(--text-muted)]">No pinned subjects yet.</p>
            )}
          </div>
        </section>

        <AddMockForm
          pinned={pinned.data || []}
          onAdded={() => qc.invalidateQueries({ queryKey: ["mocks"] })}
          addMockFn={addMockFn}
          mockCount={mocks.data?.length || 0}
        />

        <MockProgress
          mocks={mocks.data || []}
          pinned={pinned.data || []}
          onDelete={async (id) => {
            await rmMockFn({ data: { id } });
            qc.invalidateQueries({ queryKey: ["mocks"] });
          }}
        />
      </main>
    </div>
  );
}

type PaperRow = { mark: number | ""; max: number | "" };

function blankPapers(): PaperRow[] {
  return Array.from({ length: 4 }, () => ({ mark: "", max: "" }));
}

function AddMockForm({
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
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [entryMode, setEntryMode] = useState<"overall" | "papers">("overall");
  const [overall, setOverall] = useState<number | "">("");
  const [overallMax, setOverallMax] = useState<number | "">("");
  const [papers, setPapers] = useState<PaperRow[]>(blankPapers);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const pin = pinned[pinIdx];
  const subjData = pin ? DATA[pin.qual]?.[pin.board]?.[pin.subject] : null;
  const maxMark = pin && subjData ? (subjData.max_mark[pin.tier] ?? 0) : 0;

  useEffect(() => {
    setLabel("Mock " + (mockCount + 1));
    setColor(COLOR_PALETTE[mockCount % COLOR_PALETTE.length]);
  }, [mockCount]);

  useEffect(() => {
    setOverall("");
    setOverallMax(maxMark || "");
    setPapers(blankPapers());
    setEntryMode("overall");
    setErr("");
  }, [pinIdx, maxMark]);

  const paperMark = papers.reduce(
    (sum, paper) => sum + (paper.mark === "" ? 0 : Number(paper.mark)),
    0,
  );
  const paperMax = papers.reduce(
    (sum, paper) => sum + (paper.max === "" ? 0 : Number(paper.max)),
    0,
  );
  const partiallyFilled = papers.some((paper) => (paper.mark === "") !== (paper.max === ""));
  const completedPaperCount = papers.filter(
    (paper) => paper.mark !== "" && paper.max !== "",
  ).length;
  const invalidPaper = papers.some(
    (paper) =>
      paper.mark !== "" &&
      paper.max !== "" &&
      (Number(paper.mark) < 0 || Number(paper.max) <= 0 || Number(paper.mark) > Number(paper.max)),
  );
  const capturedMark = entryMode === "overall" ? Number(overall) : paperMark;
  const capturedMax = entryMode === "overall" ? Number(overallMax) : paperMax;
  const capturedPercent = capturedMax > 0 ? Math.round((capturedMark / capturedMax) * 100) : 0;
  const valid =
    !!pin &&
    (entryMode === "overall" ? overall !== "" : completedPaperCount > 0) &&
    capturedMax > 0 &&
    capturedMark >= 0 &&
    capturedMark <= capturedMax &&
    !partiallyFilled &&
    !invalidPaper;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pin) return;
    if (!valid) {
      setErr(
        entryMode === "papers"
          ? partiallyFilled
            ? "Add both a mark and an out-of total, or leave that paper blank."
            : invalidPaper
              ? "Each paper mark must be between 0 and its own out-of total."
              : "Add at least one paper with a mark and an out-of total."
          : "Enter a mark between 0 and the paper total.",
      );
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const marks: Record<string, number> = { overall: capturedMark };
      const max_marks: Record<string, number> = { overall: capturedMax };
      if (entryMode === "papers") {
        papers.forEach((paper, index) => {
          if (paper.mark !== "" && paper.max !== "") {
            marks["paper" + (index + 1)] = Number(paper.mark);
            max_marks["paper" + (index + 1)] = Number(paper.max);
          }
        });
      }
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
          max_marks,
        },
      });
      setOverall("");
      setOverallMax(maxMark || "");
      setPapers(blankPapers());
      onAdded();
    } catch (e: any) {
      setErr(e.message || "Failed");
    } finally {
      setBusy(false);
    }
  }

  if (!pinned.length)
    return (
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
        <p className="text-sm text-[var(--text-muted)]">Pin a subject above to log mocks.</p>
      </section>
    );

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
      <h2 className="mb-1 text-lg font-semibold">Log a mock, full paper or test</h2>
      <p className="mb-4 text-xs text-[var(--text-muted)]">
        Enter a whole-paper score, or split it by paper and give each paper its own out-of total.
        Tests with a different total work the same way.
      </p>
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Subject</label>
          <select
            value={pinIdx}
            onChange={(e) => setPinIdx(Number(e.target.value))}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
          >
            {pinned.map((p, i) => (
              <option key={p.id} value={i}>
                {subjectLabel(p.board, p.subject)} ({p.tier})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            Mock label
          </label>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>

        <div className="md:col-span-3">
          <span className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            How was it marked?
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setEntryMode("overall")}
              className={
                "rounded-full border px-4 py-2 text-sm font-medium " +
                (entryMode === "overall"
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-[var(--border)]")
              }
            >
              Whole score
            </button>
            <button
              type="button"
              onClick={() => setEntryMode("papers")}
              className={
                "rounded-full border px-4 py-2 text-sm font-medium " +
                (entryMode === "papers"
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-[var(--border)]")
              }
            >
              Paper split
            </button>
            <span className="self-center text-xs text-[var(--text-muted)]">
              A full paper usually uses the qualification total; a test can use any total.
            </span>
          </div>
        </div>

        {entryMode === "overall" ? (
          <>
            <div>
              <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Mark</label>
              <input
                type="number"
                min={0}
                max={Number(overallMax) || undefined}
                value={overall}
                onChange={(e) => setOverall(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
                Out of
              </label>
              <input
                type="number"
                min={1}
                max={1000}
                value={overallMax}
                onChange={(e) => setOverallMax(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
              />
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                {maxMark ? "Qualification total: " + maxMark + ". Change it for a test." : ""}
              </p>
            </div>
            <div className="flex items-end pb-1 text-sm text-[var(--text-muted)]">
              {capturedMax > 0 && overall !== ""
                ? capturedMark + "/" + capturedMax + " (" + capturedPercent + "%)"
                : "Enter a mark and total."}
            </div>
          </>
        ) : (
          <div className="md:col-span-3">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {papers.map((paper, index) => (
                <div key={index} className="rounded-lg border border-[var(--border)] p-3">
                  <p className="text-xs font-semibold">Paper {index + 1}</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      placeholder="Mark"
                      aria-label={"Paper " + (index + 1) + " mark"}
                      value={paper.mark}
                      onChange={(e) =>
                        setPapers((current) =>
                          current.map((item, itemIndex) =>
                            itemIndex === index
                              ? {
                                  ...item,
                                  mark: e.target.value === "" ? "" : Number(e.target.value),
                                }
                              : item,
                          ),
                        )
                      }
                      className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-2 text-sm"
                    />
                    <input
                      type="number"
                      min={1}
                      placeholder="Out of"
                      aria-label={"Paper " + (index + 1) + " out of"}
                      value={paper.max}
                      onChange={(e) =>
                        setPapers((current) =>
                          current.map((item, itemIndex) =>
                            itemIndex === index
                              ? {
                                  ...item,
                                  max: e.target.value === "" ? "" : Number(e.target.value),
                                }
                              : item,
                          ),
                        )
                      }
                      className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-2 text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {paperMax > 0
                ? "Combined: " + paperMark + "/" + paperMax + " (" + capturedPercent + "%)"
                : "Fill in at least one paper. Leave unused rows blank."}
            </p>
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Color</label>
          <div className="flex flex-wrap gap-2">
            {COLOR_PALETTE.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                aria-label={"Use " + c}
                className="h-8 w-8 rounded-full border-2"
                style={{ background: c, borderColor: color === c ? "#000" : "transparent" }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-3">
          <p className="text-sm text-[var(--text-muted)]">
            {entryMode === "papers"
              ? "Logs the combined score and each paper separately."
              : "Logs a single overall score."}
          </p>
          <div className="flex items-center gap-3">
            {err && <p className="text-sm text-red-500">{err}</p>}
            <button
              type="submit"
              disabled={busy}
              className="rounded-md bg-blue-600 px-6 py-3 text-white disabled:opacity-50"
            >
              {busy ? "..." : "Save entry"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

function MockChartTooltip({ active, payload, grade, boundaryPercent, boundaryMark, maxMark }: any) {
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

function MockProgress({
  mocks,
  pinned,
  onDelete,
}: {
  mocks: any[];
  pinned: any[];
  onDelete: (id: string) => void;
}) {
  // Group by subject+tier+board+qual
  const groups = useMemo(() => {
    const g: Record<string, any[]> = {};
    for (const m of mocks) {
      const k = m.qual + "|" + m.board + "|" + m.subject + "|" + m.tier;
      (g[k] = g[k] || []).push(m);
    }
    return g;
  }, [mocks]);

  if (!mocks.length)
    return (
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
        <p className="text-sm text-[var(--text-muted)]">No mocks logged yet.</p>
      </section>
    );

  return (
    <>
      {Object.entries(groups).map(([key, list]) => {
        const [qual, board, subject, tier] = key.split("|");
        const subjData = DATA[qual]?.[board]?.[subject];
        const qualificationMax = subjData?.max_mark?.[tier] || 100;
        const sorted = [...list].sort((a, b) => a.mock_date.localeCompare(b.mock_date));
        const latest = sorted[sorted.length - 1];
        const latestYears = Object.keys(subjData?.years?.[tier] ?? {})
          .map(Number)
          .filter(Number.isFinite);
        const latestYear = latestYears.length ? Math.max(...latestYears) : null;
        const latestBoundaries =
          latestYear != null ? (subjData?.years?.[tier]?.[String(latestYear)] ?? {}) : {};
        const latestMax =
          (latestYear != null && subjData?.year_max?.[tier]?.[String(latestYear)]) ||
          qualificationMax;
        const latestMockMax = latest.max_marks?.overall || qualificationMax;
        const scaledLatest =
          latestMockMax === latestMax
            ? latest.marks.overall
            : (latest.marks.overall / latestMockMax) * latestMax;
        const latestGrade =
          subjData && latestYear != null
            ? gradeForMark(Math.round(scaledLatest), latestBoundaries, qual)
            : "?";
        const chartData = sorted.map((m) => {
          const max = m.max_marks?.overall || qualificationMax;
          return {
            date: m.mock_date,
            dateLabel: formatMockDate(m.mock_date),
            label: m.mock_label,
            percent: percentFor(m, qualificationMax),
            mark: m.marks.overall,
            maxMark: max,
            color: m.mock_color,
          };
        });
        const grades = gradesFor(qual).filter(
          (grade) => latestBoundaries[grade] != null && Number(latestBoundaries[grade]) >= 0,
        );

        return (
          <section
            key={key}
            className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6"
          >
            <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">
                  {subjectLabel(board, subject)}{" "}
                  <span className="text-sm font-normal text-[var(--text-muted)]">
                    {board} · {tier}
                  </span>
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {chartData.length} mock{chartData.length === 1 ? "" : "s"} · one graph per grade,
                  with every mock keeping its own colour.
                </p>
              </div>
              <div className="text-sm">
                Latest:{" "}
                <strong>
                  {latest.marks.overall}/{latestMockMax}
                </strong>{" "}
                → grade{" "}
                <span
                  className="rounded-full px-2 py-0.5 text-xs font-bold text-white"
                  style={{ background: GRADE_COLORS[latestGrade] ?? "#3b82f6" }}
                >
                  {latestGrade}
                </span>{" "}
                {latestYear != null ? "(" + latestYear + ")" : ""}
              </div>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
              {sorted.map((m) => (
                <span key={m.id} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ background: m.mock_color }}
                  />
                  {m.mock_label}
                </span>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {grades.map((grade) => {
                const boundaryMark = Number(latestBoundaries[grade]);
                const boundaryPercent = Math.max(
                  0,
                  Math.min(100, (boundaryMark / (latestMax || 1)) * 100),
                );
                const above = chartData.filter((point) => point.percent >= boundaryPercent).length;
                const gradeColor = GRADE_COLORS[grade] ?? "#3b82f6";
                return (
                  <div key={grade} className="rounded-xl border border-[var(--border)] p-3">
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
                        {boundaryMark}/{latestMax} · {Math.round(boundaryPercent)}%
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                      {above} of {chartData.length} mock{chartData.length === 1 ? "" : "s"} above
                    </p>
                    <div style={{ width: "100%", height: 150 }}>
                      <ResponsiveContainer>
                        <LineChart
                          data={chartData}
                          margin={{ top: 8, right: 8, left: -22, bottom: 0 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="var(--border)"
                            vertical={false}
                          />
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
                            width={34}
                            stroke="var(--text-muted)"
                            tick={{ fontSize: 10 }}
                            tickLine={false}
                            axisLine={false}
                          />
                          <Tooltip
                            content={
                              <MockChartTooltip
                                grade={grade}
                                boundaryPercent={boundaryPercent}
                                boundaryMark={boundaryMark}
                                maxMark={latestMax}
                              />
                            }
                          />
                          <ReferenceArea
                            y1={boundaryPercent}
                            y2={100}
                            fill={gradeColor}
                            fillOpacity={0.08}
                          />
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
                );
              })}
            </div>

            <ul className="mt-4 grid gap-2 md:grid-cols-2">
              {sorted.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm"
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ background: m.mock_color }}
                    />
                    <strong>{m.mock_label}</strong> · {m.mock_date} · {m.marks.overall}/
                    {m.max_marks.overall}
                    {Object.keys(m.marks)
                      .filter((markKey) => markKey.startsWith("paper"))
                      .sort()
                      .map((markKey) => (
                        <span key={markKey} className="text-[var(--text-muted)]">
                          · P{markKey.replace("paper", "")}: {m.marks[markKey]}
                          {m.max_marks?.[markKey] ? "/" + m.max_marks[markKey] : ""}
                        </span>
                      ))}
                  </span>
                  <button
                    onClick={() => onDelete(m.id)}
                    className="text-xs text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

function Sel({
  label,
  value,
  onChange,
  options,
  labels,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  labels?: Record<string, string>;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs uppercase tracking-widest text-[var(--text-muted)]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)] disabled:opacity-50"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {labels?.[o] ?? o}
          </option>
        ))}
      </select>
    </div>
  );
}
