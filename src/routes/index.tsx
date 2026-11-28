import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

import HIGHLIGHTS_RAW from "@/data/home-highlights.json";
import { boardRange, hasSubject, listBoards, listSubjects, subjectLabel } from "@/lib/catalog";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { GCSE_YEAR_RANGE } from "@/lib/gcse-years";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grade Explorer — GCSE grade boundaries and a mark-to-grade calculator" },
      {
        name: "description",
        content:
          "Check AQA, Edexcel and OCR GCSE grade boundaries for every published series, compare boards side by side and turn a mock mark into a grade.",
      },
    ],
  }),
  component: HomePage,
});

const SECONDARY = [
  {
    title: "Compare boundaries",
    desc: "Put boards and years side by side",
    to: "/explorer",
  },
  {
    title: "Grade calculator",
    desc: "Turn a mock mark into a real grade",
    to: "/predictor",
  },
  {
    title: "My progress",
    desc: "Mocks, papers and tests in one tracker",
    to: "/mocks",
  },
] as const;

const DATA_CHECKED = "26 November 2026";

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

function HomePage() {
  const boards = listBoards();
  const subjectCount = boards.reduce((total, board) => total + listSubjects(board).length, 0);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const highlight = HIGHLIGHTS[highlightIndex] ?? HIGHLIGHTS[0];
  const highlightSource = seriesSource(highlight.board, highlight.year);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-16 lg:pt-14">
          <div>
            <span className="eyebrow">
              <Check className="h-3.5 w-3.5 text-[#265bf6]" aria-hidden="true" />
              Official board data · {GCSE_YEAR_RANGE}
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
            <div className="mt-8">
              <Link to="/gcse" className="btn btn-primary h-12 w-full px-6 text-base sm:w-auto">
                Find a boundary
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <nav
              aria-label="More tools"
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold"
            >
              <Link to="/predictor" className="text-[#323232] hover:text-[#265bf6]">
                Grade calculator
              </Link>
              <span className="text-[#d4d4d4]" aria-hidden="true">
                ·
              </span>
              <Link to="/explorer" className="text-[#323232] hover:text-[#265bf6]">
                Compare boards
              </Link>
              <span className="text-[#d4d4d4]" aria-hidden="true">
                ·
              </span>
              <Link to="/courses" className="text-[#323232] hover:text-[#265bf6]">
                Past papers
              </Link>
            </nav>
            <p className="mt-8 flex items-center gap-2 text-xs text-[#6b6b6b]">
              <Check className="h-3.5 w-3.5 shrink-0 text-[#265bf6]" aria-hidden="true" />
              {boards.length} exam boards · {subjectCount} GCSE subjects · {GCSE_YEAR_RANGE} · Checked{" "}
              {DATA_CHECKED}
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8e8e8] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(16,24,40,0.12)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8a8a]">
                Popular subjects
              </p>
              <label htmlFor="home-highlight" className="sr-only">
                Choose a popular subject
              </label>
              <select
                id="home-highlight"
                value={highlightIndex}
                onChange={(event) => setHighlightIndex(Number(event.target.value))}
                className="max-w-[190px] rounded-full border border-[#e2e2e2] bg-white px-3 py-1.5 text-xs font-semibold text-[#323232] outline-none focus:border-[#265bf6] focus:ring-4 focus:ring-[#265bf6]/10"
              >
                {HIGHLIGHTS.map((item, index) => (
                  <option key={item.board + item.subject} value={index}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0a0a0a]">
              {highlight.label}
            </h2>
            <p className="mt-1 text-sm text-[#6b6b6b]">
              GCSE · {highlight.tier} tier · {highlight.year} · out of {highlight.maxMark}
            </p>
            <p className="mt-4 rounded-xl bg-[#f5f8ff] px-3 py-2.5 text-sm text-[#323232]">
              <strong className="tabular-nums">
                {highlight.exampleMark}/{highlight.maxMark}
              </strong>{" "}
              would have been <strong>grade {highlight.exampleGrade}</strong> in {highlight.year}.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
              {highlight.grades.map((item) => (
                <div
                  key={item.grade}
                  className="rounded-xl border border-[#ececec] bg-[#fbfafa] p-2 text-center sm:min-w-[52px] sm:flex-1"
                >
                  <span className="mx-auto grid h-7 w-7 place-items-center rounded-lg bg-[#eef2fe] text-xs font-bold text-[#265bf6]">
                    {item.grade}
                  </span>
                  <p className="mt-1.5 text-sm font-bold tabular-nums text-[#111111]">
                    {item.mark}
                  </p>
                  <p className="text-[10px] text-[#8a8a8a]">of {highlight.maxMark}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <Link
                to="/gcse/$board/$subject"
                params={{
                  board: boardSlug(highlight.board),
                  subject: subjectSlug(highlight.subject),
                }}
                search={{ tier: highlight.tier, option: undefined }}
                className="inline-flex items-center gap-1.5 font-semibold text-[#265bf6] hover:underline"
              >
                See every series
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {highlightSource ? (
                <a
                  href={highlightSource}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#6b6b6b] underline-offset-2 hover:text-[#265bf6] hover:underline"
                >
                  {seriesSourceLabel(highlight.board, highlight.year)} ↗
                </a>
              ) : null}
            </div>
            <p className="mt-2 text-[11px] text-[#8a8a8a]">Checked {DATA_CHECKED}</p>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <nav aria-label="More tools" className="relative z-10 -mt-6">
          <ul className="grid gap-1 rounded-2xl border border-[#e8e8e8] bg-white p-2 shadow-[0_10px_30px_-18px_rgba(16,24,40,0.35)] sm:grid-cols-3">
            {SECONDARY.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-[#f7f8fb]"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[#111111]">{item.title}</span>
                    <span className="block text-xs text-[#6b6b6b]">{item.desc}</span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#8a8a8a] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#265bf6]"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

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
              const range = boardRange(board);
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
            {POPULAR.filter((item) => hasSubject(item.board, item.subject)).map((item) => (
              <li key={item.board + item.subject}>
                <Link
                  to="/gcse/$board/$subject"
                  params={{ board: boardSlug(item.board), subject: subjectSlug(item.subject) }}
                  search={{ tier: undefined, option: undefined }}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e8e8e8] bg-white px-4 py-3.5 transition-colors hover:border-[#d5ddef] hover:bg-[#f8faff]"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-[#171717]">
                      {subjectLabel(item.board, item.subject)}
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
