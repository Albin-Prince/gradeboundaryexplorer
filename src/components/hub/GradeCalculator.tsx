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
  const source = boundarySource(data, tier, option);
  const years = sortedYears(data, tier, option);
  const latestYear = years[0];
  const boundaries = (latestYear != null ? source.years[String(latestYear)] : null) ?? {};
  const maxMark = source.maxMark ?? 0;
  const grades = availableGrades(qual, data, tier, option);

  const [mark, setMark] = useState<number>(() => {
    if (initialMark == null || Number.isNaN(initialMark)) return Math.round(maxMark / 2);
    return Math.max(0, Math.min(maxMark, Math.round(initialMark)));
  });

  const grade = useMemo(() => gradeForMark(mark, boundaries, qual), [mark, boundaries, qual]);
  const nextGrade = useMemo(() => {
    const index = grades.indexOf(grade);
    if (index <= 0) return null;
    const higher = grades[index - 1];
    const threshold = boundaries[higher];
    if (threshold == null) return null;
    return { grade: higher, marksAway: threshold - mark, threshold };
  }, [grade, grades, boundaries, mark]);

  return (
    <section className="card-panel p-5 text-card-foreground sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Mark to grade
          </p>
          <h2 className="mt-1 text-xl font-extrabold">What grade is my mark?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {latestYear != null ? `${latestYear} boundaries` : "No boundaries available"} · {source.tier || tier} tier · out of {maxMark}
            {option ? ` · route ${option}` : ""}
          </p>
        </div>
        <div
          className="flex h-20 w-20 items-center justify-center rounded-2xl text-4xl font-extrabold text-white shadow-lg"
          style={{ backgroundColor: GRADE_COLORS[grade] ?? "#6b7280" }}
          aria-label={`Grade ${grade}`}
        >
          {grade}
        </div>
      </div>

      <label className="mt-6 block text-sm font-semibold" htmlFor="mark-input">
        Your mark
      </label>
      <div className="mt-2 flex items-center gap-3">
        <input
          id="mark-input"
          type="range"
          min={0}
          max={maxMark || 100}
          value={mark}
          onChange={(event) => {
            const value = Number(event.target.value);
            setMark(value);
            onMarkChange?.(value);
          }}
          className="h-2.5 flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-primary"
          aria-valuetext={`${mark} out of ${maxMark}`}
        />
        <input
          type="number"
          min={0}
          max={maxMark}
          value={mark}
          onChange={(event) => {
            const value = Number(event.target.value);
            if (Number.isNaN(value)) return;
            const clamped = Math.max(0, Math.min(maxMark, value));
            setMark(clamped);
            onMarkChange?.(clamped);
          }}
          className="w-20 rounded-xl border border-input bg-background px-2 py-1.5 text-right text-sm font-semibold tabular-nums"
          aria-label="Mark out of total"
        />
      </div>

      <p className="mt-4 text-sm font-medium" aria-live="polite">
        {nextGrade
          ? nextGrade.marksAway <= 0
            ? `You are at the grade ${nextGrade.grade} boundary.`
            : `${nextGrade.marksAway} more mark${nextGrade.marksAway === 1 ? "" : "s"} for grade ${nextGrade.grade} (${nextGrade.threshold} marks).`
          : "That is the top grade available for this subject."}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {grades.map((item) => {
          const value = boundaries[item];
          const reached = value != null && mark >= value;
          return (
            <div
              key={item}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs ${
                reached ? "border-primary/40 bg-primary/10 text-foreground" : "border-border bg-background"
              }`}
            >
              <span className="font-medium">{item}</span>
              <span className="tabular-nums text-muted-foreground">{value == null ? "—" : value}</span>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
