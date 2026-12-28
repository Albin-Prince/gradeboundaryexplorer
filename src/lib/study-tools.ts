import { DATA, gradeForMark, type Boundaries, type SubjectData } from "@/lib/grade-utils";
import { boundarySource, defaultTier, optionLabels } from "@/lib/subjects";
import {
  isGcseScience,
  scienceDefaultTier,
  tierBoundaryData,
} from "@/lib/science-tiers";

export type SeriesBoundarySource = {
  years: { [year: string]: Boundaries };
  maxMark?: number;
  tier?: string;
  option?: string;
  yearMax?: { [year: string]: number };
};

export type BoundaryRow = {
  grade: string;
  mark: number | null;
  maxMark: number;
  pct: number | null;
};

/** The total a series was marked out of (some years use their own total). */
export function seriesMax(source: { maxMark?: number; yearMax?: { [year: string]: number } }, year: string | number): number {
  return Number(source.yearMax?.[String(year)] ?? source.maxMark ?? 0);
}

/** Boundary rows for a single series, exactly as the boundary data stores them. */
export function boundaryRowsForYear(
  source: SeriesBoundarySource,
  year: string | number,
  grades: string[],
): BoundaryRow[] {
  const key = String(year);
  const boundaries = source.years?.[key] ?? {};
  const maxMark = seriesMax(source, key);
  return grades.map((grade) => {
    const mark = boundaries[grade] ?? null;
    return {
      grade,
      mark,
      maxMark,
      pct: mark != null && maxMark > 0 ? (mark / maxMark) * 100 : null,
    };
  });
}

/** Minimum mark for one grade in one series, or null when that grade was not awarded. */
export function markNeededForGrade(
  source: SeriesBoundarySource,
  year: string | number,
  grade: string,
): BoundaryRow | null {
  const key = String(year);
  const boundaries = source.years?.[key];
  if (!boundaries) return null;
  const mark = boundaries[grade];
  if (mark == null) return null;
  const maxMark = seriesMax(source, key);
  return {
    grade,
    mark,
    maxMark,
    pct: maxMark > 0 ? (mark / maxMark) * 100 : null,
  };
}

/**
 * Grade a mark from one series would earn in another. Marks are compared on
 * the same total: when a series used a different total, the mark is converted
 * proportionally first, matching the grade calculator.
 */
export function comparableMark(
  mark: number,
  fromMax: number,
  toMax: number,
): number {
  if (fromMax > 0 && toMax > 0 && fromMax !== toMax) {
    return Math.round((mark / fromMax) * toMax);
  }
  return mark;
}

export type GradeConversion = {
  grade: string;
  fromYear: number;
  toYear: number;
  from: BoundaryRow | null;
  equivalent: BoundaryRow | null;
  markInToSeries: { mark: number; maxMark: number; grade: string; converted: boolean } | null;
};

export function convertGradeBetweenSeries(args: {
  qual: string;
  grade: string;
  fromYear: number;
  toYear: number;
  years: { [year: string]: Boundaries };
  maxMark?: number;
  yearMax?: { [year: string]: number };
}): GradeConversion {
  const { qual, grade, fromYear, toYear, years, maxMark, yearMax } = args;
  const source = { years, maxMark, yearMax };
  const from = markNeededForGrade(source, fromYear, grade);
  const equivalent = markNeededForGrade(source, toYear, grade);
  let markInToSeries: GradeConversion["markInToSeries"] = null;
  if (from && from.mark != null) {
    const toKey = String(toYear);
    const boundariesTo = years?.[toKey] ?? {};
    const toMax = seriesMax(source, toKey);
    const convertedMark = comparableMark(from.mark, from.maxMark, toMax);
    markInToSeries = {
      mark: convertedMark,
      maxMark: toMax,
      grade: gradeForMark(convertedMark, boundariesTo, qual),
      converted: convertedMark !== from.mark,
    };
  }
  return { grade, fromYear, toYear, from, equivalent, markInToSeries };
}

/** Full grade-by-grade comparison table for the converter. */
export function gradeComparisonTable(args: {
  qual: string;
  grades: string[];
  fromYear: number;
  toYear: number;
  years: { [year: string]: Boundaries };
  maxMark?: number;
  yearMax?: { [year: string]: number };
}): {
  grade: string;
  fromMark: number | null;
  fromPct: number | null;
  toMark: number | null;
  toPct: number | null;
  delta: number | null;
}[] {
  const source = { years: args.years, maxMark: args.maxMark, yearMax: args.yearMax };
  return args.grades.map((grade) => {
    const from = markNeededForGrade(source, args.fromYear, grade);
    const to = markNeededForGrade(source, args.toYear, grade);
    return {
      grade,
      fromMark: from?.mark ?? null,
      fromPct: from?.pct ?? null,
      toMark: to?.mark ?? null,
      toPct: to?.pct ?? null,
      delta: from?.mark != null && to?.mark != null ? to.mark - from.mark : null,
    };
  });
}

export type DataSelection = {
  qual: string;
  board: string;
  subject: string;
  tier: string;
  option: string;
};

export type ResolvedSelection = {
  rawData: SubjectData | null;
  view: SubjectData | null;
  tiers: string[];
  routes: string[];
  selectedOption: string;
  routeTier: string | undefined;
  effectiveTier: string;
  source: SeriesBoundarySource | null;
  years: number[];
};

export function defaultTierFor(
  qual: string,
  subject: string,
  data: SubjectData | null,
): string {
  if (!data) return "";
  const raw = defaultTier(data);
  return isGcseScience(qual, subject) ? scienceDefaultTier(raw, subject) : raw;
}

/**
 * Resolve the selected subject/tier/option to its boundary source. Mirrors the
 * selector logic on the grade calculator so the helpers read the same data.
 */
export function resolveSelection(state: DataSelection): ResolvedSelection {
  const { qual, board, subject, tier, option } = state;
  const rawData = qual && board && subject ? DATA?.[qual]?.[board]?.[subject] ?? null : null;
  const view = tierBoundaryData(qual, subject, rawData);
  const tiers = view?.tiers ?? [];
  const routes = rawData ? optionLabels(rawData) : [];
  const selectedOption = option && rawData?.options?.[option] ? option : "";
  const routeTier = selectedOption ? view?.options?.[selectedOption]?.tier : undefined;
  const effectiveTier =
    routeTier ||
    (tier && tiers.includes(tier) ? tier : "") ||
    (tiers.length === 1 ? tiers[0] : "") ||
    defaultTierFor(qual, subject, rawData);
  const source =
    view && effectiveTier
      ? boundarySource(view, effectiveTier, selectedOption || undefined)
      : null;
  const years = source
    ? Object.keys(source.years ?? {})
        .map(Number)
        .filter((year) => Number.isFinite(year))
        .sort((a, b) => b - a)
    : [];
  return {
    rawData,
    view,
    tiers,
    routes,
    selectedOption,
    routeTier,
    effectiveTier,
    source,
    years,
  };
}
