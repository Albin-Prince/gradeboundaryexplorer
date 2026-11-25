import { DATA, gradesFor, type Boundaries, type SubjectData } from "./grade-utils";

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

/** Published routes for subjects printed as many option rows, in natural order. */
export function optionLabels(data: SubjectData): string[] {
  return Object.keys(data.options ?? {}).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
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
