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
  const base = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/`;
  return tier ? `${base}?tier=${encodeURIComponent(tier)}` : base;
}

export function calculatorPath(
  board: string,
  subject: string,
  mark?: number,
  tier?: string,
): string {
  const base = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/calculator/`;
  const params = new URLSearchParams();
  if (mark != null) params.set("mark", String(mark));
  if (tier) params.set("tier", tier);
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}
