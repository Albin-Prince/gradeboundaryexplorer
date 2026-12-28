import { useState } from "react";

import { ViewerPdfLink } from "@/components/viewer/ViewerPdfLink";
import { GRADE_COLORS, type SubjectData } from "@/lib/grade-utils";
import { availableGrades, boundarySource, sortedYears } from "@/lib/subjects";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";

type Props = { qual: string; board: string; data: SubjectData; tier: string; option?: string };

export function BoundariesTable({ qual, board, data, tier, option }: Props) {
  const [showPct, setShowPct] = useState(false);
  const [showDelta, setShowDelta] = useState(false);

  const years = sortedYears(data, tier, option);
  const grades = availableGrades(qual, data, tier, option);
  const source = boundarySource(data, tier, option);
  // A few specifications changed total mid-series; label the year instead of
  // implying every column is out of the same mark.
  const yearTotals = source.yearMax ?? {};
  const latest = years[0];

  if (years.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border bg-card p-5 text-sm text-muted-foreground">
        No boundaries recorded for this tier yet.
      </p>
    );
  }

  const formatCell = (value: number | null | undefined, seriesMax: number) => {
    if (value == null) return "—";
    if (!showPct || !seriesMax) return String(value);
    return `${Math.round((value / seriesMax) * 100)}%`;
  };

  const deltaLabel = (yearIndex: number, grade: string): { text: string; tone: string } | null => {
    if (!showDelta || yearIndex >= years.length - 1) return null;
    const currentYear = years[yearIndex];
    const prevYear = years[yearIndex + 1];
    const currVal = source.years[String(currentYear)]?.[grade];
    const prevVal = source.years[String(prevYear)]?.[grade];
    if (currVal == null || prevVal == null) return null;

    const currMax = yearTotals[String(currentYear)] ?? source.maxMark ?? 0;
    const prevMax = yearTotals[String(prevYear)] ?? source.maxMark ?? 0;

    if (showPct && currMax > 0 && prevMax > 0) {
      const diff = Math.round((currVal / currMax) * 100) - Math.round((prevVal / prevMax) * 100);
      if (diff === 0) return { text: "0", tone: "text-slate-400" };
      return {
        text: diff > 0 ? `+${diff}%` : `${diff}%`,
        tone: diff > 0 ? "text-amber-700" : "text-teal-700",
      };
    }

    if (currMax !== prevMax) return null;
    const diff = currVal - prevVal;
    if (diff === 0) return { text: "0", tone: "text-slate-400" };
    return {
      text: diff > 0 ? `+${diff}` : `${diff}`,
      tone: diff > 0 ? "text-amber-700" : "text-teal-700",
    };
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[#f8fafc] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">
            {qual === "GCSE" ? `${source.tier || tier} tier` : source.tier || tier || "Overall"}
          </span>
          {source.maxMark ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">Max {source.maxMark} marks</span>
            </>
          ) : null}
          {option ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate font-mono text-[11px]">{option}</span>
            </>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Value display format"
            className="inline-flex rounded-md border border-border bg-white p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => setShowPct(false)}
              aria-pressed={!showPct}
              className={`min-h-11 min-w-11 rounded px-2.5 py-1 font-semibold transition-colors sm:min-h-0 sm:min-w-0 ${
                !showPct ? "bg-[#0f172a] text-white" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Marks
            </button>
            <button
              type="button"
              onClick={() => setShowPct(true)}
              aria-pressed={showPct}
              className={`min-h-11 min-w-11 rounded px-2.5 py-1 font-semibold transition-colors sm:min-h-0 sm:min-w-0 ${
                showPct ? "bg-[#0f172a] text-white" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              %
            </button>
          </div>

          {years.length > 1 ? (
            <button
              type="button"
              onClick={() => setShowDelta((v) => !v)}
              aria-pressed={showDelta}
              title="Toggle year-on-year change relative to the previous published series"
              className={`min-h-11 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors sm:min-h-0 ${
                showDelta
                  ? "border-primary bg-accent text-primary"
                  : "border-border bg-white text-muted-foreground hover:text-foreground"
              }`}
            >
              Δ YoY
            </button>
          ) : null}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            {tier} grade boundaries by year{option ? " for route " + option : ""}
          </caption>
          <thead>
            <tr className="border-b border-border bg-[#f1f5f9]">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-[#f1f5f9] px-4 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Grade
              </th>
              {years.map((year) => (
                <th
                  key={year}
                  scope="col"
                  className={`font-mono-num px-4 py-2.5 text-right text-xs font-bold uppercase tracking-wide ${
                    year === latest ? "bg-[#eff6ff] text-primary" : "text-foreground"
                  }`}
                >
                  {year}
                  {yearTotals[String(year)] != null &&
                    yearTotals[String(year)] !== source.maxMark && (
                      <span className="block text-[10px] font-medium normal-case tracking-normal text-muted-foreground">
                        /{yearTotals[String(year)]}
                      </span>
                    )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grades.map((grade) => (
              <tr
                key={grade}
                className="border-t border-border/80 transition-colors hover:bg-muted/40"
              >
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-card px-4 py-2.5 text-left font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: GRADE_COLORS[grade] ?? "#64748b" }}
                      aria-hidden="true"
                    />
                    <span className="font-mono-num">{grade}</span>
                  </span>
                </th>
                {years.map((year, yearIndex) => {
                  const value = source.years[String(year)]?.[grade];
                  const seriesMax = yearTotals[String(year)] ?? source.maxMark ?? 0;
                  const delta = deltaLabel(yearIndex, grade);
                  return (
                    <td
                      key={year}
                      className={`font-mono-num whitespace-nowrap px-4 py-2.5 text-right ${
                        year === latest
                          ? "bg-[#eff6ff]/60 font-semibold text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span>{formatCell(value, seriesMax)}</span>
                      {delta ? (
                        <span className={`ml-1.5 text-[11px] font-medium ${delta.tone}`}>
                          {delta.text}
                        </span>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-border bg-[#f8fafc]">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-[#f8fafc] px-4 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Source
              </th>
              {years.map((year) => {
                const url = seriesSource(board, year);
                return (
                  <td key={year} className="px-4 py-2.5 text-right text-xs">
                    {url ? (
                      <ViewerPdfLink
                        url={url}
                        label={seriesSourceLabel(board, year) + " (PDF)"}
                        ariaLabel={seriesSourceLabel(board, year) + " PDF"}
                        className="inline-flex min-h-11 items-center px-1 font-semibold text-primary underline-offset-2 hover:underline sm:min-h-0"
                      >
                        PDF ↗
                      </ViewerPdfLink>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
