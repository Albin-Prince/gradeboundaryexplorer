import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import HIGHLIGHTS_RAW from "@/data/home-highlights.json";
import { boardTheme } from "@/lib/board-theme";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { ViewerPdfLink } from "@/components/viewer/ViewerPdfLink";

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

/**
 * Worked-example card in the home hero. It is a secondary chunk so the hero
 * paragraph and search box paint without waiting for the PDF-link helper and
 * highlight data.
 */
export default function HomeHighlightCard() {
  const [highlightIndex, setHighlightIndex] = useState(0);
  const highlight = HIGHLIGHTS[highlightIndex] ?? HIGHLIGHTS[0];
  const highlightSource = seriesSource(highlight.board, highlight.year);
  const highlightTheme = boardTheme(highlight.board);

  return (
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
        met the <strong>Grade {highlight.exampleGrade}</strong> threshold in June {highlight.year}.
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
            <p className="font-mono-num mt-1 text-base font-semibold text-[#0f172a]">{item.mark}</p>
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
  );
}
