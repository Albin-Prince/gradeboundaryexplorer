import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  CalendarDays,
  Calculator,
  FileSpreadsheet,
  GraduationCap,
  LineChart,
  Pin,
} from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { ALEVEL_BOARDS } from "@/lib/a-level-papers";
import { boardTheme } from "@/lib/board-theme";
import { boardRange, hasSubject, listBoards, listSubjects, subjectLabel } from "@/lib/catalog";
import { listPinned } from "@/lib/mocks.functions";
import { prioritizeSubjects, useOnboardingProfile } from "@/lib/onboarding";
import { BOUNDARY_BOARDS, BOUNDARY_BOARDS_TEXT, EXTRA_COURSE_BOARDS_TEXT } from "@/lib/site-stats";
import { boardSlug, hubPath, subjectSlug } from "@/lib/subject-urls";
import { ExamCountdown } from "@/components/planner/ExamCountdown";
import { YourSubjects } from "@/components/YourSubjects";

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

/**
 * Below-the-fold home content. Loaded together with its own chunks (planner
 * countdown, onboarding subjects, pinned server function) only after the hero
 * has painted or the visitor interacts, so it never competes with LCP.
 */
export default function HomeBelowFold() {
  const boards = listBoards();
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
              Grade boundaries use {BOUNDARY_BOARDS.length} boundary boards ({BOUNDARY_BOARDS_TEXT}
              ). Past papers and revision notes also cover {EXTRA_COURSE_BOARDS_TEXT}.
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
              Enter your raw mark to inspect equivalent grades across every published year, see the
              exact mark gap to the next grade boundary, and record longitudinal progress.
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
  );
}
