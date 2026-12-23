export type PaperDocLinks = { qp: string | null; ms: string | null; er: string | null };
export type PaperDocKey = keyof PaperDocLinks;
export type PaperEntry = PaperDocLinks & { code: string; label: string };
export type PaperSeries = {
  id: string;
  label: string;
  year: number;
  month: string;
  papers: PaperEntry[];
};
export type SubjectPapers = { board: string; subject: string; page: string; papers: PaperSeries[] };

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
 * The paper row that a series header links to as its quick "Examiner report".
 * Prefer a report attached to a real paper row: endorsement and coursework-only
 * reports (English Language, Music, Art) sort first but are not the series
 * report students expect there.
 */
export function seriesHeaderReport(series: PaperSeries): PaperEntry | undefined {
  return (
    series.papers.find((paper) => paper.er && (paper.qp || paper.ms)) ??
    series.papers.find((paper) => paper.er)
  );
}

/**
 * The viewer search fields for one document button. The document link and the
 * qp, ms and er links all come from that same paper row, so a header report
 * never opens beside another paper's question paper or mark scheme; missing
 * documents stay undefined. Returns null when the row has no link for `docKey`.
 */
export function docViewerLinks(
  paper: PaperEntry,
  docKey: PaperDocKey,
): { src: string; doc: PaperDocKey; qp?: string; ms?: string; er?: string } | null {
  const src = paper[docKey];
  if (!src) return null;
  return {
    src,
    doc: docKey,
    qp: paper.qp ?? undefined,
    ms: paper.ms ?? undefined,
    er: paper.er ?? undefined,
  };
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
