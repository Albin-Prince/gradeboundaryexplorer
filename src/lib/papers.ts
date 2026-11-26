import PAPERS from "@/data/papers.json";

export type PaperDocLinks = { qp: string | null; ms: string | null; er: string | null };
export type PaperEntry = PaperDocLinks & { code: string; label: string };
export type PaperSeries = {
  id: string;
  label: string;
  year: number;
  month: string;
  papers: PaperEntry[];
};
export type SubjectPapers = { spec: string; page: string; papers: PaperSeries[] };

const DATA = PAPERS as unknown as Record<string, Record<string, SubjectPapers>>;

/** Official paper links for one board/subject, or null when we have none yet. */
export function getPapers(board: string, subject: string): SubjectPapers | null {
  return DATA[board]?.[subject] ?? null;
}

export function countDocuments(data: SubjectPapers | null): number {
  if (!data) return 0;
  return data.papers.reduce(
    (total, series) =>
      total +
      series.papers.reduce(
        (n, paper) => n + Number(Boolean(paper.qp)) + Number(Boolean(paper.ms)) + Number(Boolean(paper.er)),
        0,
      ),
    0,
  );
}

/**
 * Hosts whose PDFs the in-site viewer is willing to embed. Everything else is
 * rejected so a crafted link cannot turn our viewer into a window onto any site.
 */
const ALLOWED_HOSTS = [
  /(^|\.)aqa\.org\.uk$/i,
  /(^|\.)ocr\.org\.uk$/i,
  /(^|\.)pearson\.com$/i,
  /(^|\.)sanity\.io$/i,
  /(^|\.)supabase\.co$/i,
];

export function isViewablePdf(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    return ALLOWED_HOSTS.some((pattern) => pattern.test(parsed.hostname));
  } catch {
    return false;
  }
}

/** Same-origin path only, so the back link cannot be used for an open redirect. */
export function safeBackPath(path: string | undefined | null): string | null {
  if (!path || !path.startsWith("/") || path.startsWith("//")) return null;
  return path;
}
