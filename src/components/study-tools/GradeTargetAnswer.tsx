import { useId } from "react";

import { GRADE_COLORS } from "@/lib/grade-utils";
import { gradeTargetAnswer } from "@/lib/grade-answer";

export function GradeTargetAnswer({
  board,
  qual,
  name,
  tierLabel,
  year,
  maxMark,
  gradeOrder,
  boundaries,
  targetGrade,
  onTargetGradeChange,
  currentMark = null,
  onCurrentMarkChange,
  markLabel = "Your mock mark (optional)",
  markNote,
  showTargetSelect = true,
  idPrefix,
  className = "",
}: {
  board: string;
  qual: string;
  name: string;
  tierLabel?: string;
  year: number | string | null;
  maxMark: number;
  gradeOrder: string[];
  boundaries: Record<string, number | null | undefined>;
  targetGrade: string;
  onTargetGradeChange: (grade: string) => void;
  currentMark?: number | null;
  onCurrentMarkChange?: (value: number | "") => void;
  markLabel?: string;
  markNote?: string;
  showTargetSelect?: boolean;
  idPrefix?: string;
  className?: string;
}) {
  const reactId = useId();
  const prefix = idPrefix ?? `grade-target-${reactId.replace(/:/g, "")}`;
  const titleId = `${prefix}-title`;
  const selectId = `${prefix}-select`;
  const markId = `${prefix}-mark`;

  const answer = gradeTargetAnswer({
    board,
    qual,
    name,
    tierLabel,
    year,
    maxMark,
    gradeOrder,
    boundaries,
    targetGrade,
    currentMark,
  });
  const hasTarget = answer.targetMark != null && answer.grade !== "";
  const tone =
    answer.status === "below"
      ? "border-amber-300 bg-amber-50 text-amber-950"
      : answer.status === "on" || answer.status === "above"
        ? "border-emerald-300 bg-emerald-50 text-emerald-950"
        : "border-border bg-muted/40 text-muted-foreground";

  return (
    <section
      aria-labelledby={titleId}
      className={`card-panel min-w-0 border-violet-200 bg-violet-50/40 p-4 sm:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-violet-800">
            Target grade answer
          </p>
          <h2
            id={titleId}
            className="mt-1 font-serif-display text-xl font-semibold text-violet-950 sm:text-2xl"
          >
            {hasTarget
              ? `What you need for Grade ${answer.grade}`
              : "What you need for your target grade"}
          </h2>
        </div>
        {showTargetSelect && answer.availableGrades.length > 0 ? (
          <label
            htmlFor={selectId}
            className="flex w-full min-w-0 flex-col gap-1 text-[11px] font-bold uppercase tracking-wider text-violet-800 sm:w-auto"
          >
            Target grade
            <select
              id={selectId}
              value={hasTarget ? answer.grade : answer.availableGrades[0]}
              onChange={(event) => onTargetGradeChange(event.target.value)}
              className="min-h-11 w-full rounded-md border border-violet-300 bg-white px-3 text-base font-semibold text-violet-950 outline-none transition focus:border-violet-600 focus-visible:ring-2 focus-visible:ring-violet-500/40 sm:w-28 sm:text-sm"
            >
              {answer.availableGrades.map((grade) => (
                <option key={grade} value={grade}>
                  Grade {grade}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      {hasTarget ? (
        <>
          <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-violet-900">
                Grade {answer.grade} needs at least
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 font-serif-display text-violet-950">
                <span className="font-mono-num text-4xl font-semibold tracking-tight sm:text-5xl">
                  {answer.targetMark}
                </span>
                <span className="font-mono-num text-xl font-medium text-slate-600">
                  / {answer.maxMark} marks
                </span>
              </p>
              {answer.targetPercent != null ? (
                <p className="mt-1 text-sm font-semibold text-violet-800">
                  {answer.targetPercent}% of the total
                </p>
              ) : null}
            </div>
            <span
              className="font-mono-num inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-lg px-3 text-lg font-bold text-white shadow-sm"
              style={{ background: GRADE_COLORS[answer.grade] ?? "#475569" }}
              aria-hidden="true"
            >
              {answer.grade}
            </span>
          </div>

          <p className="mt-3 break-words text-xs leading-relaxed text-violet-950/80">
            {answer.paperLine}
            {answer.year != null
              ? ` This is the lowest mark awarded Grade ${answer.grade} in the ${answer.year} series.`
              : ""}
          </p>

          {onCurrentMarkChange ? (
            <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-2">
              <label
                htmlFor={markId}
                className="flex w-full min-w-0 flex-col gap-1 text-[11px] font-bold uppercase tracking-wider text-violet-800 sm:w-auto"
              >
                {markLabel}
                <input
                  id={markId}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={answer.maxMark || undefined}
                  step={1}
                  value={answer.currentMark ?? ""}
                  onChange={(event) => {
                    const raw = event.target.value;
                    if (raw.trim() === "") {
                      onCurrentMarkChange("");
                      return;
                    }
                    const parsed = Number(raw);
                    if (!Number.isFinite(parsed)) return;
                    onCurrentMarkChange(
                      answer.maxMark > 0
                        ? Math.min(answer.maxMark, Math.max(0, Math.round(parsed)))
                        : Math.max(0, Math.round(parsed)),
                    );
                  }}
                  placeholder={`Out of ${answer.maxMark}`}
                  className="min-h-11 w-full rounded-md border border-violet-300 bg-white px-3 text-base font-semibold text-violet-950 outline-none transition focus:border-violet-600 focus-visible:ring-2 focus-visible:ring-violet-500/40 sm:w-36 sm:text-sm"
                />
              </label>
              <p className="min-w-0 flex-1 basis-52 text-xs leading-relaxed text-violet-950/75">
                {markNote ??
                  `Enter a mark out of ${answer.maxMark} to see the gap in marks and percentage points.`}
              </p>
            </div>
          ) : markNote ? (
            <p className="mt-3 break-words text-xs leading-relaxed text-violet-950/75">
              {markNote}
            </p>
          ) : null}

          <div
            className={`mt-4 rounded-md border px-3.5 py-3 text-sm font-semibold leading-relaxed ${tone}`}
            aria-live="polite"
          >
            <p>{answer.summary}</p>
            {answer.currentMark != null && answer.currentPercent != null ? (
              <p className="mt-1 text-xs font-medium opacity-90">
                Your mark: {answer.currentMark}/{answer.maxMark} ({answer.currentPercent}%).
                {answer.targetPercent != null
                  ? ` Grade ${answer.grade} starts at ${answer.targetPercent}%.`
                  : ""}
              </p>
            ) : null}
          </div>
        </>
      ) : (
        <div className="mt-4 rounded-md border border-dashed border-violet-300 bg-white/70 px-3.5 py-4 text-sm text-violet-950">
          <p className="font-semibold">No grade boundary is available for that selection.</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Pick another subject, tier, route or series to see the mark you need.
          </p>
        </div>
      )}
    </section>
  );
}
