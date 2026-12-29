/** Pure helpers for the "what you need for grade X" answer shown in the grade tools. */

export type GradeDistanceStatus = "no-target" | "no-mark" | "below" | "on" | "above";

export type GradeTargetAnswer = {
  grade: string;
  availableGrades: string[];
  targetMark: number | null;
  maxMark: number;
  targetPercent: number | null;
  year: number | string | null;
  currentMark: number | null;
  currentPercent: number | null;
  /** Target minus current mark. Positive means marks still needed. */
  distanceMarks: number | null;
  /** Absolute percentage-point distance from the target boundary. */
  distancePercent: number | null;
  status: GradeDistanceStatus;
  summary: string;
  paperLine: string;
};

export type GradeTargetInput = {
  board: string;
  qual: string;
  name: string;
  tierLabel?: string;
  year: number | string | null;
  maxMark: number;
  gradeOrder: string[];
  boundaries: Record<string, number | null | undefined>;
  targetGrade: string;
  currentMark?: number | null;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Grades that have a published numeric boundary in this series. */
export function availableGrades(
  gradeOrder: string[],
  boundaries: Record<string, number | null | undefined>,
): string[] {
  return gradeOrder.filter((grade) => {
    const mark = boundaries?.[grade];
    return typeof mark === "number" && Number.isFinite(mark) && mark >= 0;
  });
}

/**
 * Default target grade for a selection.
 *
 * With a current grade, aim one grade higher; "U" aims for the lowest awarded
 * grade; the top grade stays on the top grade. Without a current grade, use
 * the familiar Grade 7 / Grade A target when it exists in the series.
 */
export function suggestTargetGrade(
  gradeOrder: string[],
  boundaries: Record<string, number | null | undefined>,
  currentGrade?: string | null,
): string {
  const order = Array.isArray(gradeOrder) ? gradeOrder : [];
  const available = availableGrades(order, boundaries);
  if (available.length === 0) return "";
  if (currentGrade === "U") return available[available.length - 1] ?? "";
  const index = currentGrade ? order.indexOf(currentGrade) : -1;
  if (index >= 0) {
    for (let i = index - 1; i >= 0; i -= 1) {
      if (available.includes(order[i])) return order[i];
    }
    return available[0] ?? "";
  }
  const preferred = order.includes("9") ? "7" : "A";
  if (available.includes(preferred)) return preferred;
  return available[Math.min(2, available.length - 1)] ?? available[0] ?? "";
}

/** Student-facing sentence describing the gap between current and target marks. */
export function distanceSentence(args: {
  grade: string;
  targetMark: number | null;
  maxMark: number;
  currentMark: number | null;
  status: GradeDistanceStatus;
  distanceMarks: number | null;
  distancePercent: number | null;
}): string {
  const { grade, targetMark, maxMark, currentMark, status, distanceMarks, distancePercent } = args;
  if (status === "no-target" || !grade || targetMark == null) {
    return "Choose a target grade with a published boundary to see the marks you need.";
  }
  if (currentMark == null || status === "no-mark") {
    return `Enter a mock mark to see how far you are from Grade ${grade}.`;
  }
  if (status === "on") {
    return `You are on the Grade ${grade} boundary (${currentMark}/${maxMark} marks).`;
  }
  const marks = Math.abs(distanceMarks ?? 0);
  const pct = distancePercent != null ? ` (${distancePercent}%)` : "";
  if (status === "below") {
    return `You need ${marks} more mark${marks === 1 ? "" : "s"}${pct} for Grade ${grade}.`;
  }
  return `You are ${marks} mark${marks === 1 ? "" : "s"}${pct} above Grade ${grade}.`;
}

/** Build the complete "what you need for grade X" answer for one series. */
export function gradeTargetAnswer(input: GradeTargetInput): GradeTargetAnswer {
  const maxMark =
    Number.isFinite(input.maxMark) && input.maxMark > 0 ? Math.round(input.maxMark) : 0;
  const available = availableGrades(input.gradeOrder, input.boundaries);
  const grade = available.includes(input.targetGrade) ? input.targetGrade : "";
  const rawTarget = grade ? input.boundaries[grade] : null;
  const targetMark =
    typeof rawTarget === "number" && Number.isFinite(rawTarget)
      ? clamp(Math.round(rawTarget), 0, maxMark || Math.round(rawTarget))
      : null;
  const targetPercent =
    targetMark != null && maxMark > 0 ? Math.round((targetMark / maxMark) * 100) : null;

  const rawCurrent = input.currentMark;
  const currentMark =
    rawCurrent != null && Number.isFinite(rawCurrent)
      ? clamp(Math.round(rawCurrent), 0, maxMark || Math.round(rawCurrent))
      : null;
  const currentPercent =
    currentMark != null && maxMark > 0 ? Math.round((currentMark / maxMark) * 100) : null;

  const detail = [input.tierLabel, input.year != null ? `${input.year} series` : null]
    .filter(Boolean)
    .join(" · ");
  const qualification = [input.board, input.qual, input.name].filter(Boolean).join(" ");
  const paperLine =
    `Paper: ${qualification}${detail ? ` · ${detail}` : ""}` +
    (maxMark > 0
      ? ` (whole qualification, ${maxMark} marks across all papers).`
      : " (whole qualification).");

  if (!grade || targetMark == null) {
    return {
      grade: "",
      availableGrades: available,
      targetMark: null,
      maxMark,
      targetPercent: null,
      year: input.year ?? null,
      currentMark,
      currentPercent,
      distanceMarks: null,
      distancePercent: null,
      status: "no-target",
      summary: distanceSentence({
        grade: "",
        targetMark: null,
        maxMark,
        currentMark,
        status: "no-target",
        distanceMarks: null,
        distancePercent: null,
      }),
      paperLine,
    };
  }

  if (currentMark == null) {
    return {
      grade,
      availableGrades: available,
      targetMark,
      maxMark,
      targetPercent,
      year: input.year ?? null,
      currentMark: null,
      currentPercent: null,
      distanceMarks: null,
      distancePercent: null,
      status: "no-mark",
      summary: distanceSentence({
        grade,
        targetMark,
        maxMark,
        currentMark: null,
        status: "no-mark",
        distanceMarks: null,
        distancePercent: null,
      }),
      paperLine,
    };
  }

  const distanceMarks = targetMark - currentMark;
  const distancePercent =
    maxMark > 0 ? Math.round((Math.abs(distanceMarks) / maxMark) * 100) : null;
  const status: GradeDistanceStatus =
    distanceMarks > 0 ? "below" : distanceMarks < 0 ? "above" : "on";
  return {
    grade,
    availableGrades: available,
    targetMark,
    maxMark,
    targetPercent,
    year: input.year ?? null,
    currentMark,
    currentPercent,
    distanceMarks,
    distancePercent,
    status,
    summary: distanceSentence({
      grade,
      targetMark,
      maxMark,
      currentMark,
      status,
      distanceMarks,
      distancePercent,
    }),
    paperLine,
  };
}
