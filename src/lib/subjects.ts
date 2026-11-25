import { DATA, gradesFor, type Boundaries, type SubjectData } from "./grade-utils";
import seriesNotes from "@/data/series-notes.json";

export const QUAL_SLUG = "gcse";

/** Lowercase, ASCII, hyphenated slug used in URLs (e.g. "Combined Science: Trilogy" -> combined-science-trilogy). */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function boardSlug(board: string): string {
  return slugify(board);
}

export function subjectSlug(subject: string): string {
  return slugify(subject);
}

export function hubPath(board: string, subject: string, tier?: string): string {
  const base = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
  return tier ? `${base}?tier=${encodeURIComponent(tier)}` : base;
}

export function calculatorPath(board: string, subject: string, mark?: number, tier?: string): string {
  const base = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/calculator`;
  const params = new URLSearchParams();
  if (mark != null) params.set("mark", String(mark));
  if (tier) params.set("tier", tier);
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

export function listBoards(): string[] {
  return Object.keys(DATA.GCSE ?? {}).sort();
}

export function listSubjects(board: string): string[] {
  return Object.keys(DATA.GCSE?.[board] ?? {}).sort((a, b) => a.localeCompare(b));
}

export function resolveBoard(slug: string): string | null {
  return listBoards().find((board) => boardSlug(board) === slug) ?? null;
}

export function resolveSubject(board: string, slug: string): string | null {
  return listSubjects(board).find((subject) => subjectSlug(subject) === slug) ?? null;
}

export function resolveHub(boardParam: string, subjectParam: string):
  | { board: string; subject: string; data: SubjectData }
  | null {
  const board = resolveBoard(boardParam);
  if (!board) return null;
  const subject = resolveSubject(board, subjectParam);
  if (!subject) return null;
  const data = DATA.GCSE[board]?.[subject];
  if (!data) return null;
  return { board, subject, data };
}

/**
 * Published routes for subjects the board prints as option rows (History, RE).
 * Routes sat in more series come first, so the picker opens on the combinations
 * students actually sit; ties fall back to natural order ("1A 2C 3A" before
 * "10, 22 & 30").
 */
export function optionLabels(data: SubjectData): string[] {
  const options = data.options ?? {};
  const series = (label: string) => Object.keys(options[label]?.years ?? {}).length;
  return Object.keys(options).sort(
    (a, b) => series(b) - series(a) || a.localeCompare(b, "en", { numeric: true }),
  );
}

/**
 * Specifications that took over from this one. Boards re-code a subject when
 * the content changes (Edexcel French 1FR0 -> 1FR1 in 2026, AQA Computer
 * Science 8520 -> 8525 in 2022), so the last series of one spec and the first
 * of the other never overlap. Linking them stops "2026 is missing" confusion.
 */
export function successorSubjects(board: string, subject: string): { name: string; from: number }[] {
  const base = (name: string) => name.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const mine = DATA.GCSE?.[board]?.[subject];
  if (!mine) return [];
  const seriesOf = (data: SubjectData) =>
    [...new Set(Object.values(data.years ?? {}).flatMap((years) => Object.keys(years)))]
      .map(Number)
      .filter((year) => Number.isFinite(year));
  const mineYears = seriesOf(mine);
  if (mineYears.length === 0) return [];
  const latest = Math.max(...mineYears);
  return listSubjects(board)
    .filter((name) => name !== subject && base(name) === base(subject))
    .map((name) => {
      const years = seriesOf(DATA.GCSE[board][name]);
      return { name, from: years.length > 0 ? Math.min(...years) : Number.NaN };
    })
    .filter((candidate) => Number.isFinite(candidate.from) && candidate.from > latest)
    .sort((a, b) => a.from - b.from);
}

/** Summer 2020 and 2021 were cancelled: no series exists, so no gap to explain. */
const NO_EXAM_SERIES = new Set([2020, 2021]);

export type SeriesGap = { year: number; note: string };

/**
 * Series missing between the first and last published one (Edexcel History has
 * no June 2022 overall boundary). 2020/2021 are skipped because those exams
 * were cancelled, and the note comes from src/data/series-notes.json so the
 * page says why a year is absent instead of silently skipping it.
 */
export function seriesGaps(board: string, subject: string, data: SubjectData): SeriesGap[] {
  const years = new Set<number>();
  for (const tierYears of Object.values(data.years ?? {})) {
    for (const year of Object.keys(tierYears)) years.add(Number(year));
  }
  const published = [...years].filter((year) => Number.isFinite(year)).sort((a, b) => a - b);
  if (published.length < 2) return [];
  const notes = seriesNotes as Record<string, string>;
  const gaps: SeriesGap[] = [];
  for (let year = published[0] + 1; year < published[published.length - 1]; year += 1) {
    if (years.has(year) || NO_EXAM_SERIES.has(year)) continue;
    gaps.push({
      year,
      note:
        notes[board + "|" + subject + "|" + year] ??
        board + " did not publish overall grade boundaries for this series.",
    });
  }
  return gaps;
}

/** The routes worth surfacing first: the ones published in the most series. */
export function commonOptionLabels(data: SubjectData, limit = 10): string[] {
  return optionLabels(data).slice(0, limit);
}

/**
 * One place that answers "which boundaries do I show?": an explicit route when
 * the subject publishes routes, otherwise the subject's own tier ladder.
 */
export function boundarySource(
  data: SubjectData,
  tier: string,
  option?: string,
): { years: { [year: string]: Boundaries }; maxMark?: number; tier: string; option?: string } {
  const route = option ? data.options?.[option] : undefined;
  if (route) return { years: route.years, maxMark: route.max_mark, tier: route.tier || tier, option };
  return { years: data.years?.[tier] ?? {}, maxMark: data.max_mark?.[tier], tier };
}

/**
 * Pick the tier with the most published series, breaking ties towards Higher
 * (maths-style subjects). Some subjects have a stray Foundation/Higher row
 * from one legacy series, so "first tier in the list" is a bad default.
 */
export function defaultTier(data: SubjectData): string {
  const tiers = data.tiers ?? [];
  if (tiers.length === 0) return "";
  const count = (tier: string) => Object.keys(data.years?.[tier] ?? {}).length;
  const ranked = [...tiers].sort((a, b) => {
    const diff = count(b) - count(a);
    if (diff !== 0) return diff;
    if (a === "Higher") return -1;
    if (b === "Higher") return 1;
    return 0;
  });
  return count(ranked[0]) > 0 ? ranked[0] : tiers[0];
}

export function sortedYears(data: SubjectData, tier: string, option?: string): number[] {
  return Object.keys(boundarySource(data, tier, option).years)
    .map(Number)
    .filter((year) => Number.isFinite(year))
    .sort((a, b) => b - a);
}

/** Grades the tier actually awards: AQA Higher stops at 3, Foundation starts at 5. */
export function availableGrades(qual: string, data: SubjectData, tier: string, option?: string): string[] {
  const all = gradesFor(qual);
  const source = boundarySource(data, tier, option).years;
  const years = Object.keys(source);
  const awarded = all.filter((grade) => years.some((year) => source[year]?.[grade] != null));
  return awarded.length > 0 ? awarded : all;
}

export function allHubPaths(): string[] {
  return listBoards().flatMap((board) =>
    listSubjects(board).map((subject) => `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`),
  );
}
