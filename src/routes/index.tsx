import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarDays,
  Check,
  FileSpreadsheet,
  GraduationCap,
  LineChart,
  Pin,
} from "lucide-react";

import A_LEVEL_META from "@/data/a-level-meta.json";
import HIGHLIGHTS_RAW from "@/data/home-highlights.json";
import { useSession } from "@/hooks/useSession";
import { ALEVEL_BOARDS } from "@/lib/a-level-papers";
import { boardTheme } from "@/lib/board-theme";
import { boardRange, hasSubject, listBoards, listSubjects, subjectLabel } from "@/lib/catalog";
import { GCSE_YEAR_RANGE } from "@/lib/gcse-years";
import { listPinned } from "@/lib/mocks.functions";
import { ViewerPdfLink } from "@/components/viewer/ViewerPdfLink";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";
import { breadcrumbJsonLd, organizationJsonLd, pageHead, websiteJsonLd } from "@/lib/seo";
import { DATA_CHECKED, SITE_NAME } from "@/lib/site";
import { boardSlug, hubPath, subjectSlug } from "@/lib/subject-urls";
import { SearchField } from "@/components/SubjectSearch";
import { ExamCountdown } from "@/components/planner/ExamCountdown";
import { YourSubjects } from "@/components/YourSubjects";
import { prioritizeSubjects, useOnboardingProfile } from "@/lib/onboarding";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Grade Explorer: GCSE & A-Level grade boundaries",
      description:
        "Check AQA, Edexcel and OCR GCSE and A-Level grade boundaries, official past papers and revision notes, and turn mock marks into grades.",
      path: "/",
      jsonLd: [
        organizationJsonLd(),
        websiteJsonLd(),
        breadcrumbJsonLd([{ name: "Home", path: "/" }]),
      ],
    }),
  component: HomePage,
});

const SECONDARY = [
  {
    title: "Boundary Explorer",
    desc: "Compare boards, tiers, routes, and historical series side by side",
    to: "/explorer/",
    icon: FileSpreadsheet,
  },
  {
    title: "Grade Calculator",
    desc: "Convert a raw mock mark into grades across every published series",
    to: "/predictor/",
    icon: Calculator,
  },
  {
    title: "Mock Tracker",
    desc: "Record mocks, see your trend, estimated grade and weak topics",
    to: "/study-tools/mock-tracker/",
    icon: LineChart,
  },
  {
    title: "Study Planner",
    desc: "Exam countdown and a week-by-week plan from your weak topics",
    to: "/study-tools/revision-planner/",
    icon: CalendarDays,
  },
] as const;

type Highlight = {
  board: string;
  subject: string;
  label: string;
  tier: string;
  year: number;
  maxMark: number;
  exampleMark: number;
  exampleGrade: string;
  grades: { grade: string; mark: number }[];
};

const HIGHLIGHTS = HIGHLIGHTS_RAW as Highlight[];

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

type PinnedItem = {
  id: string;
  qual: string;
  board: string;
  subject: string;
  tier: string;
};

function HomePage() {
  const boards = listBoards();
  const subjectCount = boards.reduce((total, board) => total + listSubjects(board).length, 0);
  const aLevelSubjectCount = A_LEVEL_META.subjects;
  const [highlightIndex, setHighlightIndex] = useState(0);
  const highlight = HIGHLIGHTS[highlightIndex] ?? HIGHLIGHTS[0];
  const highlightSource = seriesSource(highlight.board, highlight.year);
  const highlightTheme = boardTheme(highlight.board);

  const session = useSession();
  const onboarding = useOnboardingProfile();
  const popular = prioritizeSubjects(onboarding.profile, POPULAR);
  const pinnedFn = useServerFn(listPinned);
  const pinnedQuery = useQuery({
    queryKey: ["pinned"],
    queryFn: () => pinnedFn(),
    enabled: Boolean(session?.user),
    retry: false,
  });
  const pinnedList = (Array.isArray(pinnedQuery.data)
    ? pinnedQuery.data
    : []) as unknown as PinnedItem[];

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-14 lg:pt-11">
          <div>
            <span className="eyebrow">
              <Check className="h-3.5 w-3.5 text-[#1e40af]" aria-hidden="true" />
              Official Exam Board Archive · GCSE &amp; A-Level
            </span>
            <h1 className="mt-4 text-[2.2rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0f172a] sm:text-5xl">
              Verified grade boundaries, past papers &amp; mark analysis.
            </h1>

            <div className="mt-4 rounded-xl border border-[#bfdbfe] bg-white/95 p-3 shadow-sm sm:mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1e40af]">
                  Start here · 6 weeks to go?
                </p>
                <p className="text-xs font-semibold text-[#0f172a]">
                  Your next step: pick your board and subject
                </p>
              </div>
              <ol className="mt-2.5 grid grid-cols-2 gap-2">
                <li>
                  <Link
                    to="/explorer/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#1e40af] bg-[#1e40af] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20 text-[11px] font-bold">
                      1
                    </span>
                    <span className="min-w-0">Pick board &amp; subject</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/study-tools/boundary-lookup/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 text-xs font-semibold text-[#0f172a] transition-colors hover:border-[#1e40af] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dbeafe] text-[11px] font-bold text-[#1e40af]">
                      2
                    </span>
                    <span className="min-w-0">Check boundaries</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/courses/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 text-xs font-semibold text-[#0f172a] transition-colors hover:border-[#1e40af] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dbeafe] text-[11px] font-bold text-[#1e40af]">
                      3
                    </span>
                    <span className="min-w-0">Open past papers</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/study-notes/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 text-xs font-semibold text-[#0f172a] transition-colors hover:border-[#1e40af] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dbeafe] text-[11px] font-bold text-[#1e40af]">
                      4
                    </span>
                    <span className="min-w-0">Revise with notes</span>
                  </Link>
                </li>
              </ol>
            </div>

            <p className="mt-4 max-w-xl text-[15.5px] leading-7 text-[#475569]">
              Structured academic reference compiled directly from AQA, Pearson Edexcel, and OCR
              boundary releases. Look up historical thresholds, convert mock marks, and open
              official papers by series.
            </p>

            <div className="mt-6 max-w-xl">
              <SearchField
                variant="prominent"
                placeholder="Search any GCSE or A-Level subject, board, or spec (e.g. Maths, J277)…"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link to="/gcse/" className="btn btn-primary">
                Browse GCSE boundaries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/explorer/" search={{ qual: "A-Level" }} className="btn btn-outline">
                A-Level boundaries
              </Link>
              <Link to="/courses/" className="btn btn-outline">
                <BookOpen className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                Past papers
              </Link>
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
              <span className="font-mono-num font-medium text-[#0f172a]">
                {boards.length} boards
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{subjectCount} GCSE subjects</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{aLevelSubjectCount} A-Level subjects</span>
              <span aria-hidden="true">·</span>
              <span>GCSE {GCSE_YEAR_RANGE}</span>
              <span aria-hidden="true">·</span>
              <span>Checked {DATA_CHECKED}</span>
            </p>
          </div>

          <div className={`card-panel border-l-4 ${highlightTheme.borderAccent} p-5 sm:p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569]">
                  Reference Snapshot
                </p>
              </div>
              <label htmlFor="home-highlight" className="sr-only">
                Choose a popular subject
              </label>
              <select
                id="home-highlight"
                value={highlightIndex}
                onChange={(event) => setHighlightIndex(Number(event.target.value))}
                className="max-w-[210px] rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1.5 text-xs font-semibold text-[#0f172a] outline-none focus:border-[#1e40af] focus:ring-2 focus:ring-[#1e40af]/15"
              >
                {HIGHLIGHTS.map((item, index) => (
                  <option key={item.board + item.subject} value={index}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif-display text-xl font-semibold text-[#0f172a]">
                {highlight.label}
              </h2>
              <span
                className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${highlightTheme.badge}`}
              >
                {highlight.board}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#475569]">
              GCSE · {highlight.tier} tier · June {highlight.year} ·{" "}
              <span className="font-mono-num">max {highlight.maxMark} marks</span>
            </p>

            <div className="mt-4 rounded-md border border-[#bfdbfe] bg-[#eff6ff] px-3.5 py-2.5 text-sm text-[#1e3a8a]">
              Example: A raw score of{" "}
              <strong className="font-mono-num">
                {highlight.exampleMark}/{highlight.maxMark}
              </strong>{" "}
              met the <strong>Grade {highlight.exampleGrade}</strong> threshold in June{" "}
              {highlight.year}.
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {highlight.grades.map((item) => (
                <div
                  key={item.grade}
                  className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2 py-2 text-center"
                >
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                    Grade {item.grade}
                  </span>
                  <p className="font-mono-num mt-1 text-base font-semibold text-[#0f172a]">
                    {item.mark}
                  </p>
                  <p className="font-mono-num text-[10px] text-[#64748b]">/{highlight.maxMark}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] pt-3 text-xs">
              <Link
                to="/gcse/$board/$subject/"
                params={{
                  board: boardSlug(highlight.board),
                  subject: subjectSlug(highlight.subject),
                }}
                search={{ tier: highlight.tier, option: undefined }}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1e40af] hover:underline"
              >
                Full historical table &amp; calculator
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {highlightSource ? (
                <ViewerPdfLink
                  url={highlightSource}
                  label={seriesSourceLabel(highlight.board, highlight.year) + " (PDF)"}
                  backPath="/"
                  className="font-medium text-[#475569] underline-offset-2 hover:text-[#1e40af] hover:underline"
                >
                  {seriesSourceLabel(highlight.board, highlight.year)} (PDF) ↗
                </ViewerPdfLink>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <YourSubjects />
          <ExamCountdown />
        </div>
        <nav aria-label="Study tools" className="relative z-10 -mt-5">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SECONDARY.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="card-panel card-hover group flex h-full items-start gap-3.5 p-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-[#e2e8f0] bg-[#f8fafc] text-[#1e40af]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-[#0f172a] group-hover:text-[#1e40af]">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[#475569]">
                        {item.desc}
                      </span>
                    </span>
                    <ArrowRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#94a3b8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1e40af]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {pinnedList.length > 0 ? (
          <section className="mt-10 rounded-lg border border-[#e2e8f0] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Pin className="h-4 w-4 text-[#1e40af]" aria-hidden="true" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#0f172a]">
                  Your Pinned Subjects
                </h2>
              </div>
              <Link
                to="/study-tools/mock-tracker/"
                className="text-xs font-semibold text-[#1e40af] hover:underline"
              >
                Open mock tracker →
              </Link>
            </div>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {pinnedList.slice(0, 8).map((item) => {
                const target =
                  item.qual === "GCSE"
                    ? hubPath(item.board, item.subject, item.tier)
                    : `/explorer/?qual=${encodeURIComponent(item.qual)}&board=${encodeURIComponent(item.board)}&subject=${encodeURIComponent(item.subject)}&tier=${encodeURIComponent(item.tier)}`;
                const theme = boardTheme(item.board);
                return (
                  <li key={item.id}>
                    <a
                      href={target}
                      className="flex items-center justify-between gap-2 rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 text-sm transition-colors hover:border-[#94a3b8] hover:bg-white"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-[#0f172a]">
                          {item.qual === "GCSE"
                            ? subjectLabel(item.board, item.subject)
                            : item.subject}
                        </span>
                        <span className="block text-[11px] text-[#475569]">
                          {item.qual} · {item.tier}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${theme.badge}`}
                      >
                        {item.board}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <section className="pt-12 sm:pt-14">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e2e8f0] pb-4">
            <div>
              <h2 className="section-title">Examination Boards</h2>
              <p className="mt-1 text-sm text-[#475569]">
                Select a board to browse GCSE grade boundaries or A-Level past-paper archives.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Link to="/gcse/" className="link-accent">
                All GCSE boundaries
              </Link>
              <Link to="/courses/a-level/" className="link-accent">
                All A-Level papers →
              </Link>
            </div>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {boards.map((board) => {
              const range = boardRange(board);
              const theme = boardTheme(board);
              const aLevelBoard = ALEVEL_BOARDS.find((b) => b.name === board);
              return (
                <li key={board}>
                  <div
                    className={`card-panel border-l-4 ${theme.borderAccent} flex h-full flex-col p-5`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-md border text-sm font-bold ${theme.tile}`}
                      >
                        {board[0]}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}
                      >
                        {range ? `${range.first}–${range.last}` : "Verified"}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif-display text-xl font-semibold text-[#0f172a]">
                      {board}
                    </h3>
                    <p className="text-xs text-[#475569]">{theme.fullName}</p>
                    <dl className="mt-4 grid grid-cols-2 gap-2 border-y border-[#e2e8f0] py-3 text-xs">
                      <div>
                        <dt className="text-[#64748b]">GCSE boundaries</dt>
                        <dd className="font-mono-num mt-0.5 font-semibold text-[#0f172a]">
                          {listSubjects(board).length} subjects
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748b]">A-Level papers</dt>
                        <dd className="font-mono-num mt-0.5 font-semibold text-[#0f172a]">
                          {aLevelBoard ? `${aLevelBoard.subjects.length} subjects` : "In explorer"}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                      <Link
                        to="/gcse/$board/"
                        params={{ board: boardSlug(board) }}
                        className="inline-flex items-center gap-1 text-[#1e40af] hover:underline"
                      >
                        GCSE boundaries
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {aLevelBoard ? (
                        <Link
                          to="/courses/a-level/$board/"
                          params={{ board: board.toLowerCase() }}
                          className="text-[#475569] hover:text-[#1e40af] hover:underline"
                        >
                          A-Level papers ↗
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="pt-12 sm:pt-14">
          <div className="border-b border-[#e2e8f0] pb-4">
            <h2 className="section-title">Frequently Referenced Subjects</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Direct links to boundary ladders, mark calculators, and paper series for core GCSE
              specifications.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popular
              .filter((item) => hasSubject(item.board, item.subject))
              .map((item) => {
                const theme = boardTheme(item.board);
                return (
                  <li key={item.board + item.subject}>
                    <Link
                      to="/gcse/$board/$subject/"
                      params={{ board: boardSlug(item.board), subject: subjectSlug(item.subject) }}
                      search={{ tier: undefined, option: undefined }}
                      className="card-panel card-hover group flex items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-[#0f172a] group-hover:text-[#1e40af]">
                          {subjectLabel(item.board, item.subject)}
                        </span>
                        <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#475569]">
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${theme.badge}`}
                          >
                            {item.board}
                          </span>
                          <span>GCSE</span>
                        </span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#94a3b8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1e40af]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>

        <section className="mt-14 overflow-hidden rounded-lg border border-slate-800 bg-[#0f172a] p-7 text-white sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-300">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Mock Evaluation &amp; Progress Tracking
              </div>
              <h2 className="font-serif-display mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Benchmark mock exam scores against published series.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Enter your raw mark to inspect equivalent grades across every published year, see
                the exact mark gap to the next grade boundary, and record longitudinal progress.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/predictor/" className="btn btn-primary">
                Open grade calculator
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/study-tools/mock-tracker/"
                className="pressable inline-flex items-center justify-center rounded-md border border-slate-600 bg-slate-800/60 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800"
              >
                Mock tracker
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
