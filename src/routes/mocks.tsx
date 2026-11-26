import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { DATA, gradeForMark } from "@/lib/grade-utils";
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
  Legend,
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
];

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
                      {p.subject} · {p.board} · {p.qual} · {p.tier}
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
  const [overall, setOverall] = useState<number | "">("");
  const [p1, setP1] = useState<number | "">("");
  const [p2, setP2] = useState<number | "">("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLabel(`Mock ${mockCount + 1}`);
    setColor(COLOR_PALETTE[mockCount % COLOR_PALETTE.length]);
  }, [mockCount]);

  const pin = pinned[pinIdx];
  const subjData = pin ? DATA[pin.qual]?.[pin.board]?.[pin.subject] : null;
  const maxMark = pin && subjData ? subjData.max_mark[pin.tier] : 0;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pin || overall === "") return;
    setBusy(true);
    setErr("");
    try {
      const marks: Record<string, number> = { overall: Number(overall) };
      const max_marks: Record<string, number> = { overall: maxMark };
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
          max_marks,
        },
      });
      setOverall("");
      setP1("");
      setP2("");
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
      <h2 className="mb-3 text-lg font-semibold">Log a mock</h2>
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
                {p.subject} ({p.tier})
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
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            Overall mark / {maxMark}
          </label>
          <input
            type="number"
            min={0}
            max={maxMark}
            required
            value={overall}
            onChange={(e) => setOverall(e.target.value === "" ? "" : Number(e.target.value))}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            Paper 1 (optional)
          </label>
          <input
            type="number"
            min={0}
            value={p1}
            onChange={(e) => setP1(e.target.value === "" ? "" : Number(e.target.value))}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">
            Paper 2 (optional)
          </label>
          <input
            type="number"
            min={0}
            value={p2}
            onChange={(e) => setP2(e.target.value === "" ? "" : Number(e.target.value))}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase text-[var(--text-muted)]">Color</label>
          <div className="flex flex-wrap gap-2">
            {COLOR_PALETTE.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className="h-8 w-8 rounded-full border-2"
                style={{ background: c, borderColor: color === c ? "#000" : "transparent" }}
              />
            ))}
          </div>
        </div>
        <div className="md:col-span-2 flex items-end">
          {err && <p className="mr-3 text-sm text-red-500">{err}</p>}
          <button
            type="submit"
            disabled={busy}
            className="rounded-md bg-blue-600 px-6 py-3 text-white disabled:opacity-50"
          >
            {busy ? "..." : "Save mock"}
          </button>
        </div>
      </form>
    </section>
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
      const k = `${m.qual}|${m.board}|${m.subject}|${m.tier}`;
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
        const maxMark = subjData?.max_mark[tier] || 100;
        const sorted = [...list].sort((a, b) => a.mock_date.localeCompare(b.mock_date));
        const chartData = sorted.map((m) => ({
          date: m.mock_date,
          label: m.mock_label,
          percent: Math.round((m.marks.overall / (m.max_marks.overall || maxMark)) * 100),
          color: m.mock_color,
        }));
        // current-year grade for latest
        const latest = sorted[sorted.length - 1];
        const latestYear = Math.max(...Object.keys(subjData?.years[tier] || {}).map(Number));
        const latestGrade = subjData
          ? gradeForMark(latest.marks.overall, subjData.years[tier][String(latestYear)], qual)
          : "?";

        return (
          <section
            key={key}
            className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6"
          >
            <div className="mb-3 flex items-baseline justify-between">
              <h2 className="text-lg font-semibold">
                {subject}{" "}
                <span className="text-sm font-normal text-[var(--text-muted)]">
                  {board} · {tier}
                </span>
              </h2>
              <div className="text-sm">
                Latest:{" "}
                <strong>
                  {latest.marks.overall}/{latest.max_marks.overall}
                </strong>{" "}
                → grade{" "}
                <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
                  {latestGrade}
                </span>{" "}
                ({latestYear})
              </div>
            </div>

            <div style={{ width: "100%", height: 280 }}>
              <ResponsiveContainer>
                <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" />
                  <YAxis domain={[0, 100]} unit="%" stroke="var(--text-muted)" />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card-bg)",
                      border: "1px solid var(--border)",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="percent"
                    name="% of max"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={(props: any) => {
                      const { cx, cy, index } = props;
                      return (
                        <circle
                          key={index}
                          cx={cx}
                          cy={cy}
                          r={6}
                          fill={chartData[index]?.color || "#3b82f6"}
                          stroke="#fff"
                          strokeWidth={2}
                        />
                      );
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <ul className="mt-4 grid gap-2 md:grid-cols-2">
              {sorted.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ background: m.mock_color }}
                    />
                    <strong>{m.mock_label}</strong> · {m.mock_date} · {m.marks.overall}/
                    {m.max_marks.overall}
                    {m.marks.paper1 != null && (
                      <span className="text-[var(--text-muted)]"> · P1: {m.marks.paper1}</span>
                    )}
                    {m.marks.paper2 != null && (
                      <span className="text-[var(--text-muted)]"> · P2: {m.marks.paper2}</span>
                    )}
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
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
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
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
