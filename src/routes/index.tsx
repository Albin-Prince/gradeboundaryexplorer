import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  LineChart,
  Search,
  Sparkles,
  Target,
} from "lucide-react";

import { DATA, GRADE_COLORS } from "@/lib/grade-utils";
import { boardSlug, listBoards, listSubjects, subjectSlug } from "@/lib/subjects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grade Explorer — Grade boundaries, past papers and a grade calculator" },
      {
        name: "description",
        content:
          "GCSE grade boundaries from AQA, Edexcel and OCR, official past papers, a mark-to-grade calculator and mock tracking for UK students.",
      },
    ],
  }),
  component: HomePage,
});

const FEATURES = [
  {
    icon: BarChart3,
    title: "Compare boundaries",
    desc: "Put boards, subjects and published series side by side.",
    to: "/explorer",
  },
  {
    icon: Sparkles,
    title: "Grade calculator",
    desc: "Enter a mock mark and see the grade it would have earned in each year.",
    to: "/predictor",
  },
  {
    icon: BookOpen,
    title: "Past papers",
    desc: "Official papers, mark schemes and revision notes by subject and board.",
    to: "/courses",
  },
  {
    icon: LineChart,
    title: "My mocks",
    desc: "Keep your mock scores in one place and watch the trend line.",
    to: "/mocks",
  },
] as const;

const POPULAR = [
  { board: "AQA", subject: "Mathematics" },
  { board: "AQA", subject: "English Language" },
  { board: "AQA", subject: "English Literature" },
  { board: "AQA", subject: "Biology" },
  { board: "AQA", subject: "Chemistry" },
  { board: "AQA", subject: "Physics" },
  { board: "AQA", subject: "History" },
  { board: "AQA", subject: "Geography" },
  { board: "Edexcel", subject: "Mathematics (Foundation) (1F 2F 3F)" },
  { board: "Edexcel", subject: "English Language (01 02)" },
  { board: "OCR", subject: "Computer Science (J277)" },
  { board: "OCR", subject: "Mathematics (J560H)" },
];

const START = [
  {
    icon: Search,
    title: "Check a boundary",
    desc: "See the mark each grade actually needed",
    to: "/gcse",
    tile: "bg-[#eef2fe] text-[#265bf6]",
  },
  {
    icon: ArrowLeftRight,
    title: "Compare boundaries",
    desc: "Put boards and years side by side",
    to: "/explorer",
    tile: "bg-[#fff3e6] text-[#b45309]",
  },
  {
    icon: Target,
    title: "Calculate my grade",
    desc: "Turn a mock mark into a real grade",
    to: "/predictor",
    tile: "bg-[#f3ecff] text-[#7c3aed]",
  },
  {
    icon: LineChart,
    title: "Track my mocks",
    desc: "Keep every result and spot the trend",
    to: "/mocks",
    tile: "bg-[#e9f9ef] text-[#12805c]",
  },
] as const;

function seriesRange(board: string): { first: number; last: number } | null {
  const years = new Set<number>();
  for (const subject of listSubjects(board)) {
    const data = DATA.GCSE[board][subject];
    for (const tier of data.tiers ?? []) {
      for (const year of Object.keys(data.years?.[tier] ?? {})) years.add(Number(year));
    }
  }
  const sorted = [...years].filter(Number.isFinite).sort((a, b) => a - b);
  return sorted.length > 0 ? { first: sorted[0], last: sorted[sorted.length - 1] } : null;
}

function sampleSubject() {
  const data = DATA.GCSE["AQA"]?.["Mathematics"];
  if (!data) return null;
  const tier = data.tiers.includes("Higher") ? "Higher" : data.tiers[0];
  const years = Object.keys(data.years?.[tier] ?? {})
    .map(Number)
    .sort((a, b) => a - b);
  const latest = years[years.length - 1];
  if (!latest) return null;
  const boundaries = data.years[tier][String(latest)];
  const maxMark = data.year_max?.[tier]?.[String(latest)] ?? data.max_mark[tier];
  return { tier, latest, boundaries, maxMark };
}

function HomePage() {
  const boards = listBoards();
  const sample = sampleSubject();
  const boardCount = boards.length;
  const subjectCount = boards.reduce((total, board) => total + listSubjects(board).length, 0);
  const rows = boards.reduce(
    (total, board) =>
      total +
      listSubjects(board).reduce((sum, subject) => {
        const data = DATA.GCSE[board][subject];
        return (
          sum +
          (data.tiers ?? []).reduce(
            (n, tier) => n + Object.keys(data.years?.[tier] ?? {}).length,
            0,
          )
        );
      }, 0),
    0,
  );
  const sampleGrades = sample
    ? ["9", "8", "7", "6", "5", "4"].filter((grade) => sample.boundaries[grade] != null)
    : [];

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-16 lg:pt-14">
          <div>
            <span className="eyebrow">
              <Check className="h-3.5 w-3.5 text-[#265bf6]" aria-hidden="true" />
              Official board data · 2017–2026
            </span>
            <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.04] tracking-[-0.04em] text-[#0a0a0a] sm:text-5xl lg:text-[3.5rem]">
              Know the mark.
              <br />
              <span className="text-[#265bf6]">Know the grade.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-8 text-[#4a4a4a]">
              Real grade boundaries from the exam boards&rsquo; own documents, the grade your mock
              would have earned in every series, and a straight answer on what to aim for next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/gcse" className="btn btn-primary h-12 w-full px-6 text-base sm:w-auto">
                Browse grade boundaries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/predictor"
                className="btn btn-outline h-12 w-full px-6 text-base sm:w-auto"
              >
                Calculate my grade
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:max-w-none sm:flex-wrap sm:gap-x-9">
              {[
                { label: "Exam boards", value: boardCount },
                { label: "Subjects", value: subjectCount },
                { label: "Boundary rows", value: rows.toLocaleString("en-GB") },
                { label: "Series covered", value: "2017–2026" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dd className="text-[22px] font-bold tracking-tight text-[#0a0a0a] tabular-nums">
                    {stat.value}
                  </dd>
                  <dt className="text-xs text-[#6b6b6b]">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-3">
            {START.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group flex items-center gap-4 rounded-2xl border border-[#e8e8e8] bg-white p-4 shadow-[0_2px_10px_-6px_rgba(16,24,40,0.12)] transition duration-200 hover:-translate-y-0.5 hover:border-[#d5ddef] hover:shadow-[0_18px_36px_-28px_rgba(16,24,40,0.35)]"
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${card.tile}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-[#111111]">
                      {card.title}
                    </span>
                    <span className="block text-sm text-[#6b6b6b]">{card.desc}</span>
                  </span>
                  <ArrowRight
                    className="ml-auto h-5 w-5 shrink-0 text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {sample ? (
          <section className="card-panel relative z-10 -mt-8 grid gap-6 p-6 sm:p-8 lg:grid-cols-[290px_1fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8a8a]">
                Latest series
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#0a0a0a]">AQA GCSE Mathematics</h2>
              <p className="mt-1 text-sm text-[#6b6b6b]">
                {sample.tier} tier · {sample.latest} · out of {sample.maxMark}
              </p>
              <Link
                to="/gcse/$board/$subject"
                params={{ board: boardSlug("AQA"), subject: subjectSlug("Mathematics") }}
                search={{ tier: sample.tier, option: undefined }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#265bf6] hover:underline"
              >
                See every AQA Maths series
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {sampleGrades.map((grade) => {
                const mark = sample.boundaries[grade];
                return (
                  <div
                    key={grade}
                    className="rounded-xl border border-[#ececec] bg-[#fbfafa] p-3 text-center"
                  >
                    <span
                      className="mx-auto grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-white"
                      style={{ backgroundColor: GRADE_COLORS[grade] ?? "#6b7280" }}
                    >
                      {grade}
                    </span>
                    <p className="mt-2 text-[15px] font-bold tabular-nums text-[#111111]">{mark}</p>
                    <p className="text-[11px] text-[#8a8a8a]">of {sample.maxMark}</p>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        <section className="pt-14 sm:pt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="section-title">Choose your board</h2>
              <p className="mt-1.5 text-[15px] text-[#6b6b6b]">
                Every subject each board publishes, with the boundaries for every series.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/explorer" className="link-accent text-sm">
                Compare boundaries
              </Link>
              <Link to="/gcse" className="link-accent text-sm">
                All GCSE boundaries →
              </Link>
            </div>
          </div>

          <ul className="mt-7 grid gap-4 sm:grid-cols-3">
            {boards.map((board) => {
              const range = seriesRange(board);
              return (
                <li key={board}>
                  <Link
                    to="/gcse/$board"
                    params={{ board: boardSlug(board) }}
                    className="card-panel card-hover group flex h-full flex-col p-6"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef2fe] text-base font-bold text-[#265bf6]">
                      {board[0]}
                    </span>
                    <span className="mt-5 text-xl font-bold text-[#0a0a0a]">{board}</span>
                    <span className="mt-1 text-sm text-[#6b6b6b]">
                      {listSubjects(board).length} subjects
                      {range ? ` · ${range.first}–${range.last}` : ""}
                    </span>
                    <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#265bf6]">
                      Explore {board} subjects
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="pt-14 sm:pt-16">
          <h2 className="section-title">Popular subjects</h2>
          <p className="mt-1.5 text-[15px] text-[#6b6b6b]">
            Jump straight to the boundaries students look up most.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR.filter((item) => DATA.GCSE[item.board]?.[item.subject]).map((item) => (
              <li key={item.board + item.subject}>
                <Link
                  to="/gcse/$board/$subject"
                  params={{ board: boardSlug(item.board), subject: subjectSlug(item.subject) }}
                  search={{ tier: undefined, option: undefined }}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e8e8e8] bg-white px-4 py-3.5 transition-colors hover:border-[#d5ddef] hover:bg-[#f8faff]"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-[#171717]">
                      {item.subject}
                    </span>
                    <span className="text-xs text-[#8a8a8a]">{item.board}</span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#8a8a8a] transition-transform group-hover:translate-x-0.5 group-hover:text-[#265bf6]"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-14 sm:pt-16">
          <div className="max-w-2xl">
            <h2 className="section-title">Everything you need, in one place</h2>
            <p className="mt-1.5 text-[15px] text-[#6b6b6b]">
              Boundaries, predictions, papers and your own results — no account needed to look
              anything up.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.title}
                  to={feature.to}
                  className="card-panel card-hover flex h-full flex-col p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef2fe] text-[#265bf6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-semibold text-[#0a0a0a]">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b6b6b]">{feature.desc}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-16 overflow-hidden rounded-3xl bg-[#0b1437] p-8 text-white sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-7">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c9f24d]">
                Mock season
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Sitting a mock next week?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
                Put the mark in and see exactly which grade it would have been in every published
                series — then how far you are from the next one.
              </p>
            </div>
            <Link to="/predictor" className="btn btn-lime h-12 px-6 text-base">
              Open the grade calculator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
