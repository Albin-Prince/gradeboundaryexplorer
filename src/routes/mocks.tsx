import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { DATA, gradeForMark } from "@/lib/grade-utils";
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
  AddMockForm,
  AddTestForm,
  MockProgress,
  TestProgress,
  isTestEntry,
} from "@/components/mocks/tracker";

export const Route = createFileRoute("/mocks")({
  head: () => ({
    meta: [
      { title: "My progress — mocks, papers and tests | Grade Explorer" },
      {
        name: "description",
        content:
          "Track full mocks, individual papers and class tests by subject. See percentages, compare Paper 1 with Paper 2, and check the grade your latest mock would have earned against real boundaries.",
      },
    ],
  }),
  component: MocksPage,
});

function MocksPage() {
  const session = useSession();
  if (!session) return <SignedOutMocks />;
  return <MocksTracker />;
}

const SAMPLE_MARKS = [142, 166, 192];

const SAMPLE_TESTS = [
  { name: "Algebra test", topic: "Quadratics and factorising", mark: 34, max: 40 },
  { name: "Trigonometry test", topic: "Sine and cosine rules", mark: 21, max: 30 },
  { name: "Probability test", topic: "Tree diagrams", mark: 18, max: 25 },
];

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
          Track every mock, paper and test in one place
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Log a full mock, a single paper, both papers together, or a class test with any out-of
          total. See the grade your latest mock would have earned and watch each subject&apos;s
          trend.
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

          <div className="mt-6">
            <h3 className="text-sm font-semibold">Tests · percentage of marks available</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left font-medium text-[var(--text-muted)]">
                      Test
                    </th>
                    <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left font-medium text-[var(--text-muted)]">
                      Topic
                    </th>
                    <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left font-medium text-[var(--text-muted)]">
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_TESTS.map((test) => (
                    <tr key={test.name}>
                      <td className="border-b border-[var(--border)] p-3">{test.name}</td>
                      <td className="border-b border-[var(--border)] p-3 text-muted-foreground">
                        {test.topic}
                      </td>
                      <td className="border-b border-[var(--border)] p-3 font-semibold tabular-nums">
                        {test.mark}/{test.max} ({Math.round((test.mark / test.max) * 100)}%)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            The live tracker keeps every subject you pin, stores each result, and charts mocks and
            tests separately.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/auth"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Sign in to save your progress
            </Link>
            <Link
              to="/predictor"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold"
            >
              Calculate a grade first
            </Link>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            An account is only needed to save your own results. Boundaries and the calculator are
            free without one.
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

  const allMocks = mocks.data || [];
  const mockCount = allMocks.filter((entry) => !isTestEntry(entry)).length;
  const testCount = allMocks.filter(isTestEntry).length;

  async function pin() {
    const t = tier || (tiers.length === 1 ? tiers[0] : "");
    if (!qual || !board || !subject || !t) return;
    await addPinFn({ data: { qual, board, subject, tier: t } });
    setSubject("");
    setTier("");
    qc.invalidateQueries({ queryKey: ["pinned"] });
  }

  async function removeEntry(id: string) {
    await rmMockFn({ data: { id } });
    qc.invalidateQueries({ queryKey: ["mocks"] });
  }

  return (
    <div className="pb-24">
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Your progress
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">My progress</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Track full mocks, individual papers and tests by subject. Mocks are graded against real
          boundaries; tests are compared by percentage, whatever their out-of total.
        </p>
      </div>
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
          <h2 className="mb-1 text-lg font-semibold">Pin a subject</h2>
          <p className="mb-3 text-xs text-[var(--text-muted)]">
            Pin each subject you want to track. You can log mocks and tests against any pinned
            subject.
          </p>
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
          mockCount={mockCount}
        />

        <AddTestForm
          pinned={pinned.data || []}
          onAdded={() => qc.invalidateQueries({ queryKey: ["mocks"] })}
          addMockFn={addMockFn}
          testCount={testCount}
        />

        <MockProgress mocks={allMocks} onDelete={removeEntry} />
        <TestProgress mocks={allMocks} onDelete={removeEntry} />
      </main>
    </div>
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
