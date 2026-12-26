import GCSE_RAW from "@/data/gcse.json";
import A_LEVEL_RAW from "@/data/a-level.json";

export type Boundaries = { [grade: string]: number | null };
export type OptionData = {
  tier: string;
  max_mark: number;
  years: { [year: string]: Boundaries };
  /** Series marked on their own total (AQA Art & Design 2022 route rows are out of 96). */
  year_max?: { [year: string]: number };
};
export type SubjectData = {
  tiers: string[];
  max_mark: { [tier: string]: number };
  years: { [tier: string]: { [year: string]: Boundaries } };
  /** Series marked on their own total (OCR History A moved from 160 to 210). */
  year_max?: { [tier: string]: { [year: string]: number } };
  /** Published routes for subjects the board prints as many option rows (History, RE). */
  options?: { [label: string]: OptionData };
};
export type Dataset = {
  [qual: string]: { [board: string]: { [subject: string]: SubjectData } };
};

/**
 * GCSE and A-Level are both rebuilt from the boards' official grade-boundary
 * PDFs (see scripts/import-boundaries.mjs and scripts/import-a-level.mjs).
 * GCSE nests boards under a "GCSE" key; a-level.json is a flat board map.
 */
export const DATA: Dataset = {
  GCSE: (GCSE_RAW as unknown as Dataset).GCSE,
  // a-level.json is a flat board → subject map (no qualification wrapper).
  "A-Level": A_LEVEL_RAW as unknown as Dataset["A-Level"],
};

export const GCSE_GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];
export const A_GRADES = ["A*", "A", "B", "C", "D", "E"];

function latestPublishedYear(dataset: Dataset): number {
  let latest = 0;
  for (const boards of Object.values(dataset)) {
    for (const subjects of Object.values(boards)) {
      for (const subject of Object.values(subjects)) {
        for (const years of Object.values(subject.years)) {
          for (const year of Object.keys(years)) {
            const value = Number(year);
            if (Number.isFinite(value) && value > latest) latest = value;
          }
        }
      }
    }
  }
  return latest;
}

/** The next series after the newest one actually published in the data. */
export const PREDICTION_YEAR = latestPublishedYear(DATA) + 1;
export const MIN_PREDICTION_YEARS = 3;

// Every swatch is at least 4.5:1 against white, so grade labels stay readable
// at the small sizes used in badges, bars and chart tiles.
export const GRADE_COLORS: Record<string, string> = {
  "9": "#166534",
  "8": "#15803d",
  "7": "#4d7c0f",
  "6": "#0369a1",
  "5": "#1d4ed8",
  "4": "#6d28d9",
  "3": "#b45309",
  "2": "#c2410c",
  "1": "#b91c1c",
  "A*": "#166534",
  A: "#15803d",
  B: "#0369a1",
  C: "#1d4ed8",
  D: "#b45309",
  E: "#c2410c",
  U: "#4b5563",
};

/** Clamp a user-entered mark into 0..maxMark. Invalid input becomes 0. */
export function clampMark(mark: number, maxMark: number): number {
  if (!Number.isFinite(mark)) return 0;
  const limit = Number.isFinite(maxMark) && maxMark > 0 ? maxMark : 0;
  return Math.min(limit, Math.max(0, mark));
}

export function gradesFor(qual: string): string[] {
  return qual === "GCSE" ? GCSE_GRADES : A_GRADES;
}

export function gradeForMark(mark: number, boundaries: Boundaries, qual: string): string {
  for (const grade of gradesFor(qual)) {
    const value = boundaries[grade];
    if (value != null && mark >= value) return grade;
  }
  return "U";
}

/**
 * Convert each series to one common total before comparing years or drawing a
 * trend. AQA Art & Design 2022 was marked out of 96 while every other series
 * is out of 480; projecting raw 2022 marks against 480 would read the whole
 * ladder as a collapse. Series already on the common total are returned as-is.
 */
export function rescaleYears(
  years: { [year: string]: Boundaries } | null | undefined,
  maxMark: number,
  yearMax?: { [year: string]: number },
): { [year: string]: Boundaries } {
  if (!years) return {};
  const out: { [year: string]: Boundaries } = {};
  for (const [year, boundaries] of Object.entries(years)) {
    const seriesMax = Number(yearMax?.[year] ?? maxMark);
    if (!maxMark || !seriesMax || seriesMax === maxMark) {
      out[year] = boundaries;
      continue;
    }
    const scaled: Boundaries = {};
    for (const [grade, value] of Object.entries(boundaries)) {
      scaled[grade] = value == null ? null : Math.round((value / seriesMax) * maxMark);
    }
    out[year] = scaled;
  }
  return out;
}

export type PredictOptions = { maxMark?: number; targetYear?: number; minYears?: number };

/** 9 (top) … 1, then A* (top) … E, then U; unknown keys sort last and are never clamped. */
const GRADE_ORDER = [
  "9",
  "8",
  "7",
  "6",
  "5",
  "4",
  "3",
  "2",
  "1",
  "A*",
  "A",
  "B",
  "C",
  "D",
  "E",
  "U",
];

function gradeRank(grade: string): number {
  const index = GRADE_ORDER.indexOf(grade);
  return index === -1 ? GRADE_ORDER.length : index;
}

/**
 * Least-squares trend of each boundary, weighted towards recent series.
 * Returns null when there is not enough history to be meaningful, and never
 * returns a value outside 0..maxMark or out of grade order.
 */
export function predict(
  yearsObj: { [year: string]: Boundaries },
  options: PredictOptions = {},
): Boundaries | null {
  const minYears = options.minYears ?? MIN_PREDICTION_YEARS;
  const targetYear = options.targetYear ?? PREDICTION_YEAR;
  const maxMark = options.maxMark;
  const validYears = Object.keys(yearsObj)
    .map(Number)
    .filter((year) => Number.isFinite(year) && yearsObj[String(year)] != null)
    .sort((a, b) => a - b);
  if (validYears.length < minYears) return null;

  const latest = yearsObj[String(validYears[validYears.length - 1])] ?? {};
  // Grades must be walked from the top of the ladder down: the descending
  // clamp below only makes sense in that order (JSON keys sort 1..9).
  const grades = Object.keys(latest).sort((a, b) => gradeRank(a) - gradeRank(b));
  const result: Boundaries = {};
  let previous = Infinity;

  for (const grade of grades) {
    const points: { x: number; y: number }[] = [];
    for (const year of validYears) {
      const value = yearsObj[String(year)]?.[grade];
      if (value == null) continue;
      const weight = year >= 2023 ? 3 : 1;
      for (let i = 0; i < weight; i += 1) points.push({ x: year, y: value });
    }
    const distinctYears = new Set(points.map((p) => p.x));
    if (points.length < 2 || distinctYears.size < 2) {
      result[grade] = null;
      continue;
    }
    const n = points.length;
    const sumX = points.reduce((a, p) => a + p.x, 0);
    const sumY = points.reduce((a, p) => a + p.y, 0);
    const sumXY = points.reduce((a, p) => a + p.x * p.y, 0);
    const sumXX = points.reduce((a, p) => a + p.x * p.x, 0);
    const denominator = n * sumXX - sumX * sumX;
    if (denominator === 0) {
      result[grade] = null;
      continue;
    }
    const slope = (n * sumXY - sumX * sumY) / denominator;
    const intercept = (sumY - slope * sumX) / n;
    let value: number | null = Math.round(slope * targetYear + intercept);
    if (maxMark && maxMark > 0) value = Math.max(0, Math.min(maxMark, value));
    else value = Math.max(0, value);
    // U is the floor of the ladder, so it clamps to E. Unknown keys are kept
    // in range but never clamped against (or allowed to move) the real ladder.
    if (gradeRank(grade) < GRADE_ORDER.length) {
      if (value > previous) value = previous;
      previous = value;
    }
    result[grade] = value;
  }
  return result;
}

export function dataCoverage(qual: string, board: string, subject: string, tier: string) {
  const years = DATA[qual]?.[board]?.[subject]?.years?.[tier] ?? {};
  const list = Object.keys(years)
    .map(Number)
    .sort((a, b) => a - b);
  return { years: list, latest: list[list.length - 1] };
}
