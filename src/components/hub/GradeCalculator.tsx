import { useMemo, useState } from "react";

import { GRADE_COLORS, gradeForMark, type SubjectData } from "@/lib/grade-utils";
import { availableGrades, boundarySource, sortedYears } from "@/lib/subjects";

type Props = {
  qual: string;
  data: SubjectData;
  tier: string;
  option?: string;
  initialMark?: number;
  onMarkChange?: (mark: number) => void;
};

export function GradeCalculator({ qual, data, tier, option, initialMark, onMarkChange }: Props) {
  const source = useMemo(() => boundarySource(data, tier, option), [data, tier, option]);
  const years = sortedYears(data, tier, option);
  const latestYear = years[0];
  const boundaries = useMemo(
    () => (latestYear != null ? source.years[String(latestYear)] : null) ?? {},
    [latestYear, source],
  );
  const maxMark = source.maxMark ?? 0;
  const grades = availableGrades(qual, data, tier, option);

  const [mark, setMark] = useState<number>(() => {
    if (initialMark == null || Number.isNaN(initialMark)) return Math.round(maxMark / 2);
    return Math.max(0, Math.min(maxMark, Math.round(initialMark)));
  });

  // The same component instance stays mounted when the route or tier changes,
  // so clamp a mark left over from a previous total before using it.
  const safeMark = maxMark > 0 ? Math.max(0, Math.min(maxMark, mark)) : 0;
  const pct = maxMark > 0 ? Math.round((safeMark / maxMark) * 100) : 0;
  const grade = useMemo(
    () => gradeForMark(safeMark, boundaries, qual),
    [safeMark, boundaries, qual],
  );
  const nextGrade = useMemo(() => {
    if (grades.length === 0) return null;
    // U is not in `grades`; it sits one step below the lowest awarded grade.
    const index = grades.indexOf(grade) === -1 ? grades.length : grades.indexOf(grade);
    if (index <= 0 || index > grades.length) return null;
    const higher = grades[index - 1];
    const threshold = boundaries[higher];
    if (threshold == null) return null;
    return { grade: higher, marksAway: threshold - safeMark, threshold };
  }, [grade, grades, boundaries, safeMark]);
  const isTopGrade = grades.length > 0 && grade === grades[0];

  return (
    <section className="card-panel p-5 text-card-foreground sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
            Mark-to-Grade Converter
          </p>
          <h2 className="font-serif-display mt-1 text-xl font-semibold">
            Evaluate a raw mock score
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {latestYear != null ? `June ${latestYear} boundaries` : "No boundaries available"} ·{" "}
            {qual === "GCSE" ? `${source.tier || tier} tier` : source.tier || tier || "Overall"} ·{" "}
            <span className="font-mono-num">/{maxMark}</span>
            {option ? ` · route ${option}` : ""}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div
            role="img"
            className="font-mono-num flex h-16 w-16 items-center justify-center rounded-md text-3xl font-semibold text-white shadow-xs"
            style={{ backgroundColor: GRADE_COLORS[grade] ?? "#475569" }}
            aria-label={`Estimated grade ${grade}, ${pct} percent`}
          >
            {grade}
          </div>
          <span className="font-mono-num mt-1 text-[11px] font-medium text-muted-foreground">
            {pct}%
          </span>
        </div>
      </div>

      <label
        className="mt-4 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        htmlFor="mark-input"
      >
        Raw mark
      </label>
      <div className="mt-2 flex items-center gap-3">
        <input
          id="mark-input"
          type="range"
          min={0}
          max={maxMark || 100}
          value={safeMark}
          onChange={(event) => {
            const value = Number(event.target.value);
            setMark(value);
            onMarkChange?.(value);
          }}
          className="h-2 flex-1 cursor-pointer appearance-none rounded-md bg-muted accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-valuetext={`${safeMark} out of ${maxMark}`}
        />
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={maxMark}
            value={safeMark}
            onChange={(event) => {
              const value = Number(event.target.value);
              if (Number.isNaN(value)) return;
              const clamped = Math.max(0, Math.min(maxMark, value));
              setMark(clamped);
              onMarkChange?.(clamped);
            }}
            className="font-mono-num w-20 rounded-md border border-input bg-background px-2.5 py-1.5 text-right text-sm font-semibold outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label="Mark out of total"
          />
          <span className="font-mono-num text-xs text-muted-foreground">/ {maxMark}</span>
        </div>
      </div>

      <p
        className="mt-4 rounded-md border border-border bg-[#f8fafc] px-3 py-2 text-xs font-medium text-foreground"
        aria-live="polite"
      >
        {grades.length === 0
          ? "No grade boundaries are available for this selection."
          : isTopGrade
            ? `Grade ${grade} (${pct}%): meets or exceeds the highest awarded grade boundary.`
            : nextGrade
              ? nextGrade.marksAway <= 0
                ? `Grade ${grade} (${pct}%): at the Grade ${nextGrade.grade} threshold.`
                : `Grade ${grade} (${pct}%): ${nextGrade.marksAway} mark${nextGrade.marksAway === 1 ? "" : "s"} below Grade ${nextGrade.grade} (threshold ${nextGrade.threshold}).`
              : `Grade ${grade} (${pct}%): no higher grade is available for this selection.`}
      </p>

      <ul className="mt-4 grid grid-cols-3 gap-1.5" aria-label="Grade thresholds">
        {grades.map((item) => {
          const value = boundaries[item];
          const reached = value != null && safeMark >= value;
          return (
            <li
              key={item}
              className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 text-xs ${
                reached
                  ? "border-primary/40 bg-accent text-foreground"
                  : "border-border bg-background text-muted-foreground"
              }`}
            >
              <span className="font-mono-num font-semibold">
                <span className="sr-only">Grade </span>
                {item}
              </span>
              <span className="font-mono-num">
                <span className="sr-only">minimum mark </span>
                {value == null ? "—" : value}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
