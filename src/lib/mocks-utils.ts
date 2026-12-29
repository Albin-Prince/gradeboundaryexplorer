export const COLOR_PALETTE = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#84cc16",
  "#06b6d4",
  "#a855f7",
];

export type ExistingResult = { id?: string; mock_label?: string; mock_date?: string };

export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Local helpers shared by the follow-up improvements (no schema changes). */
export function isFutureDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return value > today();
}

export function isDuplicateLabel(
  entries: ExistingResult[],
  label: string,
  date: string,
  ignoreId?: string,
): boolean {
  const needle = label.trim().toLowerCase();
  return entries.some(
    (entry) =>
      entry.id !== ignoreId &&
      (entry.mock_label ?? "").trim().toLowerCase() === needle &&
      (entry.mock_date ?? "") === date,
  );
}

function targetStorageKey(first: {
  qual: string;
  board: string;
  subject: string;
  tier: string;
}): string {
  return `mock-target|${first.qual}|${first.board}|${first.subject}|${first.tier}`;
}

export function loadTargetGrade(first: {
  qual: string;
  board: string;
  subject: string;
  tier: string;
}): string {
  try {
    return localStorage.getItem(targetStorageKey(first)) ?? "";
  } catch {
    return "";
  }
}

export function saveTargetGrade(
  first: { qual: string; board: string; subject: string; tier: string },
  grade: string,
): void {
  try {
    if (grade) localStorage.setItem(targetStorageKey(first), grade);
    else localStorage.removeItem(targetStorageKey(first));
  } catch {
    /* private mode — targets simply do not persist */
  }
}

export function academicYearOf(date: string): string {
  const match = /^(\d{4})-(\d{2})/.exec(date ?? "");
  if (!match) return "Unknown";
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (!Number.isFinite(year) || year < 1900 || month < 1 || month > 12) return "Unknown";
  const start = month >= 9 ? year : year - 1;
  return `${start}–${String(start + 1).slice(2)}`;
}

/**
 * Keep the selected academic year only while it still has results. A year that
 * disappears (for example after deleting its last mock) falls back to "all".
 */
export function resolveYearFilter(yearFilter: string, years: string[]): string {
  return yearFilter === "all" || years.includes(yearFilter) ? yearFilter : "all";
}

export type BoundaryGap = {
  scaledMark: number;
  boundaryMark: number;
  boundaryPercent: number;
  markGap: number;
  percentGap: number;
  onTrack: boolean;
};

/**
 * Compare a student's latest result with one boundary on the qualification
 * total. `markGap` is positive when the student is short of the boundary;
 * `percentGap` is positive when their rounded percentage is below it.
 */
export function gapToBoundary(
  latest: { mark: number; max: number; percent: number },
  boundaryMark: number | null | undefined,
  qualificationMax: number,
): BoundaryGap | null {
  if (
    boundaryMark == null ||
    !Number.isFinite(boundaryMark) ||
    !Number.isFinite(qualificationMax) ||
    qualificationMax <= 0
  ) {
    return null;
  }
  const safeMark = Number.isFinite(latest.mark) ? latest.mark : 0;
  const safeMax = Number.isFinite(latest.max) && latest.max > 0 ? latest.max : 1;
  const safePercent = Number.isFinite(latest.percent) ? latest.percent : 0;
  const scaledMark = Math.round((safeMark / safeMax) * qualificationMax);
  const boundaryPercent = Math.round((boundaryMark / qualificationMax) * 100);
  const markGap = boundaryMark - scaledMark;
  const percentGap = boundaryPercent - safePercent;
  return {
    scaledMark,
    boundaryMark,
    boundaryPercent,
    markGap,
    percentGap,
    onTrack: markGap <= 0,
  };
}

export function trendPercents(values: number[]): number[] {
  if (values.length < 2) return values.slice();
  const n = values.length;
  const sumX = ((n - 1) * n) / 2;
  const sumY = values.reduce((a, b) => a + b, 0);
  const sumXY = values.reduce((a, b, i) => a + b * i, 0);
  const sumXX = values.reduce((a, _b, i) => a + i * i, 0);
  const denominator = n * sumXX - sumX * sumX;
  if (denominator === 0) return values.slice();
  const slope = (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;
  return values.map((_, i) => Math.max(0, Math.min(100, Math.round(intercept + slope * i))));
}

export function downloadTextFile(filename: string, text: string, mime = "text/csv"): void {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function marksOf(value: unknown): Record<string, number> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, number>)
    : {};
}

export function isTestEntry(entry: { marks?: unknown }): boolean {
  return Number(marksOf(entry?.marks).__test) === 1;
}
