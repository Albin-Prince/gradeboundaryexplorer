import { DATA, gradesFor, type SubjectData } from "./grade-utils";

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

/** Higher/Foundation maths-style tiers default to Higher; single-tier subjects use their only tier. */
export function defaultTier(data: SubjectData): string {
  const tiers = data.tiers ?? [];
  if (tiers.includes("Higher")) return "Higher";
  return tiers[0] ?? "";
}

export function sortedYears(data: SubjectData, tier: string): number[] {
  return Object.keys(data.years?.[tier] ?? {})
    .map(Number)
    .filter((year) => Number.isFinite(year))
    .sort((a, b) => b - a);
}

/** Grades the tier actually awards: AQA Higher stops at 3, Foundation starts at 5. */
export function availableGrades(qual: string, data: SubjectData, tier: string): string[] {
  const all = gradesFor(qual);
  const years = Object.keys(data.years?.[tier] ?? {});
  const awarded = all.filter((grade) =>
    years.some((year) => data.years?.[tier]?.[year]?.[grade] != null),
  );
  return awarded.length > 0 ? awarded : all;
}

export function allHubPaths(): string[] {
  return listBoards().flatMap((board) =>
    listSubjects(board).map((subject) => `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`),
  );
}
