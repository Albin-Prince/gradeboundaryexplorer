export type PaperDocKey = "qp" | "ms" | "er";

/** Extra official language materials published beside a paper row. */
export const PAPER_MATERIAL_DOCS = [
  { key: "audio", label: "Listening audio (MP3)", short: "Audio" },
  { key: "audioExtra", label: "Extra-time listening audio (MP3)", short: "Extra audio" },
  {
    key: "audioExtraAlt",
    label: "Extra-time listening audio — alternate language (MP3)",
    short: "Extra audio (alt)",
  },
  { key: "transcript", label: "Transcript", short: "Transcript" },
  { key: "speaking", label: "Speaking materials (ZIP)", short: "Speaking ZIP" },
  { key: "script", label: "Teacher script", short: "Script" },
] as const;
export type MaterialDocKey = (typeof PAPER_MATERIAL_DOCS)[number]["key"];
export type MaterialDocLinks = { [K in MaterialDocKey]?: string | null };

export type PaperDocLinks = {
  qp: string | null;
  ms: string | null;
  er: string | null;
} & MaterialDocLinks;
export type PaperEntry = PaperDocLinks & {
  code: string;
  label: string;
  /** Primary topic, taken from the board specification topic list. */
  topic?: string | null;
  /** Question-level topics when question data exists, keyed by question number. */
  questionTopics?: Record<string, string> | null;
};
/** Whole-series archives or full sample documents linked from a series header. */
export type SeriesMaterial = { label: string; url: string };

export type PaperSeries = {
  id: string;
  label: string;
  year: number;
  month: string;
  papers: PaperEntry[];
  seriesMaterials?: SeriesMaterial[];
};
export type SubjectPapers = { board: string; subject: string; page: string; papers: PaperSeries[] };

export function countDocuments(data: SubjectPapers | null): number {
  if (!data) return 0;
  return data.papers.reduce(
    (total, series) =>
      total +
      (series.seriesMaterials?.length ?? 0) +
      series.papers.reduce((n, paper) => n + documentCount(paper), 0),
    0,
  );
}

/** Labelled official whole-series materials on a series header. */
export function seriesMaterials(series: PaperSeries): SeriesMaterial[] {
  return Array.isArray(series.seriesMaterials)
    ? series.seriesMaterials.filter((item) => Boolean(item?.url && item?.label))
    : [];
}

/** Number of present documents on one paper row, including language materials. */
export function documentCount(paper: PaperDocLinks): number {
  return (
    Number(Boolean(paper.qp)) +
    Number(Boolean(paper.ms)) +
    Number(Boolean(paper.er)) +
    PAPER_MATERIAL_DOCS.reduce((n, doc) => n + Number(Boolean(paper[doc.key])), 0)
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

/** Official board audio files, such as Edexcel MFL listening recordings. */
export function isAudioDocument(url: string): boolean {
  if (typeof url !== "string" || url.length === 0 || url.length > MAX_PDF_URL_LENGTH) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    const boardAudio =
      BOARD_HOSTS.some((pattern) => pattern.test(host)) &&
      /\.(mp3|m4a|wav)$/i.test(parsed.pathname);
    const sanityAudio =
      host === SANITY_HOST &&
      parsed.pathname.startsWith(SANITY_FILES_PREFIX) &&
      /\.(mp3|m4a|wav)$/i.test(parsed.pathname);
    return boardAudio || sanityAudio;
  } catch {
    return false;
  }
}

export type DocumentLinkKind = "viewer" | "zip" | "audio" | "direct";

/** PDFs use the in-site viewer; audio, ZIP archives and other links open directly. */
export function documentLinkKind(url: string): DocumentLinkKind {
  if (isViewablePdf(url)) return "viewer";
  if (isZipDocument(url)) return "zip";
  if (isAudioDocument(url)) return "audio";
  return "direct";
}

/** Materials always open directly; none of them may enter the PDF viewer. */
export function materialLinkKind(url: string): "zip" | "audio" | "direct" {
  if (isZipDocument(url)) return "zip";
  if (isAudioDocument(url)) return "audio";
  return "direct";
}

function audioFormat(url: string): "ZIP" | "WAV" | "MP3" {
  if (isZipDocument(url)) return "ZIP";
  if (/\.wav$/i.test(url.split(/[?#]/)[0] ?? url)) return "WAV";
  return "MP3";
}

/** Language published in the recording filename, e.g. Mandarin or Cantonese. */
export function alternateLanguageLabel(url: string): string {
  let filename = url.split(/[?#]/)[0] ?? url;
  try {
    filename = decodeURIComponent(filename);
  } catch {
    // Keep the raw filename if it is not valid percent-encoding.
  }
  if (/cantonese/i.test(filename)) return "Cantonese";
  if (/mandarin/i.test(filename)) return "Mandarin";
  return "alternate language";
}

export function materialLabel(key: MaterialDocKey, url: string): string {
  if (key === "audio") {
    return `Listening audio (${audioFormat(url)})`;
  }
  if (key === "audioExtra") {
    return `Extra-time listening audio (${audioFormat(url)})`;
  }
  if (key === "audioExtraAlt") {
    return `Extra-time listening audio — ${alternateLanguageLabel(url)} (${audioFormat(url)})`;
  }
  if (key === "transcript") return "Transcript";
  if (key === "speaking") {
    return isZipDocument(url) ? "Speaking materials (ZIP)" : "Speaking materials";
  }
  return "Teacher script";
}

export type MaterialLink = { key: MaterialDocKey; label: string; url: string };

/** Labelled official material links present on a paper row. */
export function materialLinks(paper: PaperDocLinks): MaterialLink[] {
  const links: MaterialLink[] = [];
  for (const doc of PAPER_MATERIAL_DOCS) {
    const url = paper[doc.key];
    if (url) links.push({ key: doc.key, label: materialLabel(doc.key, url), url });
  }
  return links;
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
