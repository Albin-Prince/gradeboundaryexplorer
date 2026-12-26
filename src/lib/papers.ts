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
        (n, paper) =>
          n + Number(Boolean(paper.qp)) + Number(Boolean(paper.ms)) + Number(Boolean(paper.er)),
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
 * Hosts and project paths whose PDFs the in-site viewer is willing to embed.
 * Board domains are official exam-board sites; Sanity and Supabase are limited
 * to the single projects that hold the site's own paper links. Everything else
 * is rejected so a crafted link cannot turn the viewer into an open proxy.
 */
const BOARD_HOSTS = [/(^|\.)aqa\.org\.uk$/i, /(^|\.)ocr\.org\.uk$/i, /(^|\.)pearson\.com$/i];
const SANITY_HOST = "cdn.sanity.io";
const SANITY_FILES_PREFIX = "/files/p28bar15/";
const SUPABASE_HOST = "qvaeuzcnhlxelyfqxmqf.supabase.co";
const SUPABASE_STORAGE_PREFIX = "/storage/v1/object/";
const MAX_PDF_URL_LENGTH = 1000;

export function isViewablePdf(url: string): boolean {
  if (typeof url !== "string" || url.length === 0 || url.length > MAX_PDF_URL_LENGTH) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    if (BOARD_HOSTS.some((pattern) => pattern.test(host))) {
      return /\.pdf$/i.test(parsed.pathname);
    }
    if (host === SANITY_HOST) {
      return parsed.pathname.startsWith(SANITY_FILES_PREFIX) && /\.pdf$/i.test(parsed.pathname);
    }
    if (host === SUPABASE_HOST) {
      return parsed.pathname.startsWith(SUPABASE_STORAGE_PREFIX);
    }
    return false;
  } catch {
    return false;
  }
}

/** Official board ZIP archives, such as Edexcel MFL speaking-material packs. */
export function isZipDocument(url: string): boolean {
  if (typeof url !== "string" || url.length === 0 || url.length > MAX_PDF_URL_LENGTH) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    return BOARD_HOSTS.some((pattern) => pattern.test(host)) && /\.zip$/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

export type DocumentLinkKind = "viewer" | "zip" | "direct";

/** PDFs use the in-site viewer; ZIP archives and other links open directly. */
export function documentLinkKind(url: string): DocumentLinkKind {
  if (isViewablePdf(url)) return "viewer";
  if (isZipDocument(url)) return "zip";
  return "direct";
}

/** Same-origin path only, so the back link cannot be used for an open redirect. */
export function safeBackPath(path: string | undefined | null): string | null {
  if (!path || path.length > 500 || !path.startsWith("/") || path.startsWith("//")) return null;
  if (path.includes("\\")) return null;
  for (let i = 0; i < path.length; i += 1) {
    const code = path.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return null;
  }
  return path;
}
