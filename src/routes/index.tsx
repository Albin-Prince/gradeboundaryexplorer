import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, BookOpen, LineChart, Sparkles, Check } from "lucide-react";

import { DATA, GRADE_COLORS } from "@/lib/grade-utils";
import { boardSlug, listBoards, listSubjects, subjectSlug } from "@/lib/subjects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grade Explorer — Exam revision tools for GCSE & A-Level" },
      {
        name: "description",
        content:
          "Grade boundaries, past papers, mock tracking, and predicted grades for UK students.",
      },
    ],
  }),
  component: HomePage,
});

const FEATURES = [
  {
    icon: BarChart3,
    title: "Grade Explorer",
    desc: "Compare historical grade boundaries across GCSE boards and every published series.",
    to: "/explorer",
  },
  {
    icon: Sparkles,
    title: "Mock Predictor",
    desc: "Enter a mock mark and see the grade it would have earned in each year.",
    to: "/predictor",
  },
  {
    icon: BookOpen,
    title: "Courses",
    desc: "Revision notes and past papers organised by subject and board.",
    to: "/courses",
  },
  {
    icon: LineChart,
    title: "My Mocks",
    desc: "Keep your mock scores in one place and watch the trend line.",
    to: "/mocks",
  },
];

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
    ? ["9", "8", "7", "6", "5", "4"].filter((g) => sample.boundaries[g] != null)
    : [];

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="eyebrow">
              <Check className="h-3.5 w-3.5" aria-hidden="true" /> GCSE · AQA · Edexcel · OCR
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Know the mark.
              <br />
              <span className="text-primary">Know the grade.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Real grade boundaries from the exam boards' own documents, the grade your mock would
              have earned in every series, and a straight answer on what to aim for next.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/gcse" className="btn btn-primary">
                Browse grade boundaries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/predictor" className="btn btn-outline">
                Predict my grade
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {[
                { label: "Exam boards", value: boardCount },
                { label: "Subjects", value: subjectCount },
                { label: "Boundary rows", value: rows.toLocaleString("en-GB") },
                { label: "Series covered", value: "2017–2026" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dd className="text-2xl font-extrabold tabular-nums">{stat.value}</dd>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {sample && (
            <div className="card-panel p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Latest series
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold">AQA GCSE Mathematics</h2>
                  <p className="text-sm text-muted-foreground">
                    {sample.tier} tier · {sample.latest} · out of {sample.maxMark}
                  </p>
                </div>
                <span className="chip">Real data</span>
              </div>

              <ul className="mt-5 space-y-2">
                {sampleGrades.map((grade) => {
                  const mark = sample.boundaries[grade];
                  return (
                    <li
                      key={grade}
                      className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2"
                    >
                      <span
                        className="grid h-8 w-8 place-items-center rounded-lg text-sm font-extrabold text-white"
                        style={{ backgroundColor: GRADE_COLORS[grade] ?? "#6b7280" }}
                      >
                        {grade}
                      </span>
                      <span className="text-sm text-muted-foreground">Grade {grade} from</span>
                      <span className="ml-auto text-sm font-bold tabular-nums">
                        {mark} / {sample.maxMark}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <Link
                to="/gcse/$board/$subject"
                params={{ board: boardSlug("AQA"), subject: subjectSlug("Mathematics") }}
                search={{ tier: sample.tier, option: undefined }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                See every AQA Maths series
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">Choose your board</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Every subject each board publishes, with the boundaries for every series.
            </p>
          </div>
          <Link to="/gcse" className="link-accent text-sm">
            All GCSE boundaries →
          </Link>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {boards.map((board) => {
            const range = seriesRange(board);
            return (
              <li key={board}>
                <Link
                  to="/gcse/$board"
                  params={{ board: boardSlug(board) }}
                  className="card-panel card-hover flex h-full flex-col p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-sm font-extrabold text-primary">
                    {board[0]}
                  </span>
                  <span className="mt-4 text-lg font-extrabold">{board}</span>
                  <span className="mt-1 text-sm text-muted-foreground">
                    {listSubjects(board).length} subjects
                    {range ? ` · ${range.first}–${range.last}` : ""}
                  </span>
                  <span className="mt-auto pt-4 text-sm font-semibold text-primary">
                    Explore {board} subjects →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-14">
          <h2 className="section-title">Popular subjects</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Jump straight to the boundaries students look up most.
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR.filter((item) => DATA.GCSE[item.board]?.[item.subject]).map((item) => (
              <li key={item.board + item.subject}>
                <Link
                  to="/gcse/$board/$subject"
                  params={{ board: boardSlug(item.board), subject: subjectSlug(item.subject) }}
                  search={{ tier: undefined, option: undefined }}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40 hover:bg-accent"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{item.subject}</span>
                    <span className="text-xs text-muted-foreground">{item.board}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                to={feature.to as any}
                className="card-panel card-hover flex h-full flex-col p-5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-extrabold">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
              </Link>
            );
          })}
        </div>

        <section className="mt-14 overflow-hidden rounded-2xl bg-[#101a2b] p-8 text-white sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Sitting a mock next week?
              </h2>
              <p className="mt-2 text-sm text-white/70 sm:text-base">
                Put the mark in and see exactly which grade it would have been in every published
                series — then how far you are from the next one.
              </p>
            </div>
            <Link to="/predictor" className="btn btn-lime">
              Open the predictor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
