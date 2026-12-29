import { Marked, type Tokens } from "marked";
import katex from "katex";

export const NOTES_REPO_OWNER = "Albin-Prince";
export const NOTES_REPO_NAME = "gbe-notes";
export const NOTES_REPO_BRANCH = "main";
/**
 * jsDelivr's @main branch cache can stay stale for up to 12 hours, even after a
 * purge. The @latest alias follows HEAD when the repo has no releases and is
 * purgeable, so files updated in place show up right away.
 */
export const NOTES_JSDELIVR_REF = "latest";
export const NOTES_MANIFEST_FILE = "manifest.json";

/** Browser, worker memory and edge cache lifetime for manifests and notes. */
export const NOTES_CACHE_SECONDS = 10 * 60;
export const NOTES_CACHE_MS = NOTES_CACHE_SECONDS * 1000;
/** Cache lifetime for note images. */
export const NOTES_IMAGE_CACHE_SECONDS = 24 * 60 * 60;

export const NOTES_JSDELIVR_BASE = `https://cdn.jsdelivr.net/gh/${NOTES_REPO_OWNER}/${NOTES_REPO_NAME}`;
export const NOTES_RAW_BASE = `https://raw.githubusercontent.com/${NOTES_REPO_OWNER}/${NOTES_REPO_NAME}`;

const SAFE_PATH_SEGMENT = /^[A-Za-z0-9][A-Za-z0-9._~-]*$/;
const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif"]);

export type NoteTopic = {
  specCode: string;
  title: string;
  /** Repo-root relative path to the markdown file, e.g. gcse/aqa/physics/4.5.1-forces.md */
  file: string;
  /** URL-safe slug derived from the file name, used in /courses/$slug/$section/$topic */
  slug: string;
  description?: string;
  /** Optional tier label from the manifest, e.g. "Combined and Separate" or "Separate only". */
  tier?: string;
  /** Optional chapter grouping fields used by A-level manifests (manifest v2). */
  chapterCode?: string;
  chapterTitle?: string;
  topicCode?: string;
  topicTitle?: string;
};

export type NoteTopicGroup = {
  code: string;
  title: string;
  notes: NoteTopic[];
};

export type NoteChapter = {
  code: string;
  title: string;
  topics: NoteTopicGroup[];
  noteCount: number;
};

export type NotesManifest = {
  version: number;
  qualification?: string;
  board?: string;
  subject?: string;
  spec?: string;
  updated?: string;
  topics: NoteTopic[];
};

export type NoteHeading = {
  id: string;
  text: string;
  level: number;
};

export type RenderedNote = {
  html: string;
  headings: NoteHeading[];
  usedKatex: boolean;
};

export class NotesManifestError extends Error {
  constructor(message = "The notes list could not be read.") {
    super(message);
    this.name = "NotesManifestError";
  }
}

export type NoteFetchFailureKind = "missing" | "unavailable";

export class NoteFetchError extends Error {
  kind: NoteFetchFailureKind;
  status?: number;

  constructor(kind: NoteFetchFailureKind, message: string, status?: number) {
    super(message);
    this.name = "NoteFetchError";
    this.kind = kind;
    this.status = status;
  }
}

/**
 * Normalise a course's notes repo path (for example "gcse/aqa/physics/").
 * Returns "" for empty or unsafe input so callers can reject bad values.
 */
export function normalizeNotesRepoPath(input: string | null | undefined): string {
  if (!input) return "";
  const s = input
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\/{2,}/g, "/");
  if (!s || s.length > 200 || s.includes("\\") || /[?#\s]/.test(s)) return "";
  const parts = s.split("/");
  if (!parts.every((p) => SAFE_PATH_SEGMENT.test(p) && p !== "." && p !== "..")) return "";
  return parts.join("/");
}

/** Validate and normalise a repo-root relative file path. Returns null when unsafe. */
export function normalizeRepoFilePath(input: string | null | undefined): string | null {
  if (!input) return null;
  const s = String(input).trim().replace(/^\/+/, "");
  if (!s || s.length > 300 || s.includes("\\") || /[?#\s]/.test(s)) return null;
  const parts = s.split("/");
  if (parts.length > 12) return null;
  if (!parts.every((p) => SAFE_PATH_SEGMENT.test(p) && p !== "." && p !== "..")) return null;
  return parts.join("/");
}

/** Repo paths the notes proxy is allowed to fetch: markdown notes and manifests. */
export function normalizeNotesFetchPath(input: string | null | undefined): string | null {
  const path = normalizeRepoFilePath(input);
  if (!path) return null;
  const parts = path.split("/");
  if (parts[0] === ".github") return null;
  const file = parts[parts.length - 1];
  if (file === NOTES_MANIFEST_FILE && path.endsWith(`/${NOTES_MANIFEST_FILE}`)) return path;
  if (file === NOTES_MANIFEST_FILE && parts.length === 1) return path;
  if (path.endsWith(".md") && parts.length >= 2) return path;
  return null;
}

/** Repo paths the image proxy is allowed to fetch. */
export function normalizeNoteImagePath(input: string | null | undefined): string | null {
  const path = normalizeRepoFilePath(input);
  if (!path || !path.startsWith("images/")) return null;
  const lower = path.toLowerCase();
  const ext = lower.slice(lower.lastIndexOf("."));
  if (!IMAGE_EXTENSIONS.has(ext)) return null;
  return path;
}

export function jsDelivrUrl(repoPath: string, options: { commit?: string } = {}): string {
  const ref = options.commit?.trim() ? options.commit.trim() : NOTES_JSDELIVR_REF;
  const safe = normalizeRepoFilePath(repoPath);
  if (!safe) throw new Error("Unsafe notes repo path");
  return `${NOTES_JSDELIVR_BASE}@${encodeURIComponent(ref)}/${safe}`;
}

export function rawGitHubUrl(repoPath: string, options: { commit?: string } = {}): string {
  const ref = options.commit?.trim() ? options.commit.trim() : NOTES_REPO_BRANCH;
  const safe = normalizeRepoFilePath(repoPath);
  if (!safe) throw new Error("Unsafe notes repo path");
  return `${NOTES_RAW_BASE}/${encodeURIComponent(ref)}/${safe}`;
}

export function noteSourceUrls(
  repoPath: string,
  options: { commit?: string } = {},
): { jsdelivr: string; raw: string } {
  return {
    jsdelivr: jsDelivrUrl(repoPath, options),
    raw: rawGitHubUrl(repoPath, options),
  };
}

/** Path of the subject manifest inside the notes repo. */
export function manifestRepoPath(repoPath: string): string {
  const base = normalizeNotesRepoPath(repoPath);
  if (!base) throw new Error("This course does not have a notes repo path yet.");
  return `${base}/${NOTES_MANIFEST_FILE}`;
}

/** Same-origin worker endpoints used by the app. */
export function notesProxyUrl(repoPath: string): string {
  return `/api/notes?path=${encodeURIComponent(repoPath)}`;
}

export function noteImageProxyUrl(repoPath: string): string {
  return `/api/note-image?path=${encodeURIComponent(repoPath)}`;
}

function topicSlugFromFile(file: string): string {
  const base = file.split("/").pop() ?? file;
  return base
    .replace(/\.md$/i, "")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Parse and validate a manifest.json payload. */
export function parseNotesManifest(raw: unknown): NotesManifest {
  let data: unknown = raw;
  if (typeof raw === "string") {
    try {
      data = JSON.parse(raw.replace(/^\uFEFF/, ""));
    } catch {
      throw new NotesManifestError();
    }
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new NotesManifestError();
  const obj = data as Record<string, unknown>;
  if (!Array.isArray(obj.topics)) throw new NotesManifestError();

  const seen = new Set<string>();
  const topics: NoteTopic[] = [];
  for (const item of obj.topics) {
    if (!item || typeof item !== "object") continue;
    const t = item as Record<string, unknown>;
    const fileValue =
      typeof t.file === "string" ? t.file : typeof t.path === "string" ? t.path : "";
    const rawFile = fileValue.replace(/^\.\//, "").replace(/^\/+/, "");
    const file = normalizeRepoFilePath(rawFile);
    if (!file || !file.endsWith(".md")) continue;
    const title = typeof t.title === "string" ? t.title.trim() : "";
    if (!title) continue;
    const rawCode = t.specCode;
    const specCode =
      typeof rawCode === "string" || typeof rawCode === "number" ? String(rawCode).trim() : "";
    let slug = typeof t.slug === "string" ? t.slug.trim() : "";
    if (!slug || !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(slug)) slug = topicSlugFromFile(file);
    if (!slug) continue;
    let unique = slug;
    let n = 2;
    while (seen.has(unique)) unique = `${slug}-${n++}`;
    seen.add(unique);
    const description = typeof t.description === "string" ? t.description.trim() : undefined;
    const tier = typeof t.tier === "string" ? t.tier.trim() : undefined;
    const chapterCode = typeof t.chapterCode === "string" ? t.chapterCode.trim() : undefined;
    const chapterTitle = typeof t.chapterTitle === "string" ? t.chapterTitle.trim() : undefined;
    const topicCode = typeof t.topicCode === "string" ? t.topicCode.trim() : undefined;
    const topicTitle = typeof t.topicTitle === "string" ? t.topicTitle.trim() : undefined;
    topics.push({
      specCode,
      title,
      file,
      slug: unique,
      ...(description ? { description } : {}),
      ...(tier ? { tier } : {}),
      ...(chapterCode ? { chapterCode } : {}),
      ...(chapterTitle ? { chapterTitle } : {}),
      ...(topicCode ? { topicCode } : {}),
      ...(topicTitle ? { topicTitle } : {}),
    });
  }
  const str = (v: unknown) => (typeof v === "string" ? v : undefined);
  return {
    version: typeof obj.version === "number" ? obj.version : 1,
    qualification: str(obj.qualification),
    board: str(obj.board),
    subject: str(obj.subject),
    spec: str(obj.spec),
    updated: str(obj.updated),
    topics,
  };
}

/**
 * Groups chapter/topic manifests into chapters, each with expandable topic groups.
 * Returns null when the manifest has no chapter/topic metadata so callers can
 * keep the flat topic list used by GCSE notes.
 */
export function groupNoteTopics(topics: NoteTopic[]): NoteChapter[] | null {
  if (!topics.some((topic) => topic.chapterTitle || topic.topicTitle)) return null;
  const chapters: NoteChapter[] = [];
  const chapterIndex = new Map<string, NoteChapter>();
  const topicIndex = new Map<string, NoteTopicGroup>();
  for (const topic of topics) {
    const chapterCode = topic.chapterCode ?? "";
    const chapterTitle = topic.chapterTitle ?? "Other topics";
    const chapterKey = `${chapterCode}\u0000${chapterTitle}`;
    let chapter = chapterIndex.get(chapterKey);
    if (!chapter) {
      chapter = { code: chapterCode, title: chapterTitle, topics: [], noteCount: 0 };
      chapterIndex.set(chapterKey, chapter);
      chapters.push(chapter);
    }
    const topicCode = topic.topicCode ?? topic.specCode;
    const topicTitle = topic.topicTitle ?? topic.title;
    const topicKey = `${chapterKey}\u0000${topicCode}\u0000${topicTitle}`;
    let group = topicIndex.get(topicKey);
    if (!group) {
      group = { code: topicCode, title: topicTitle, notes: [] };
      topicIndex.set(topicKey, group);
      chapter.topics.push(group);
    }
    group.notes.push(topic);
    chapter.noteCount += 1;
  }
  return chapters;
}

export function findTopicBySlug(
  manifest: NotesManifest,
  slug: string,
): { topic: NoteTopic; index: number } | null {
  const index = manifest.topics.findIndex((t) => t.slug === slug);
  if (index < 0) return null;
  return { topic: manifest.topics[index], index };
}

export function noteTopicHref(courseSlug: string, sectionSlug: string, topicSlug: string): string {
  return `/courses/${encodeURIComponent(courseSlug)}/${encodeURIComponent(sectionSlug)}/${encodeURIComponent(topicSlug)}/`;
}

export function notesIndexHref(courseSlug: string, sectionSlug: string): string {
  return `/courses/${encodeURIComponent(courseSlug)}/${encodeURIComponent(sectionSlug)}/`;
}

// ---------------------------------------------------------------------------
// Markdown cleaning
// ---------------------------------------------------------------------------

const DANGEROUS_BLOCK =
  /<(script|style|iframe|object|embed|noscript|template|svg|math|form|textarea|title|head)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;
const DANGEROUS_TAG =
  /<\/?(?:script|style|iframe|object|embed|noscript|template|svg|math|form|textarea|title|head|base|meta|link)\b[^>]*>/gi;
const DANGEROUS_LINK_DEST = /(\]\(\s*<?\s*)(?:javascript|vbscript|file|data)\s*:/gi;
const DANGEROUS_REF_DEST =
  /(^\s*(?:>\s*)*\[[^\]]+\]:\s*<?\s*)(?:javascript|vbscript|file|data)\s*:/gim;

function neutralizeDangerousSchemes(text: string): string {
  return text.replace(DANGEROUS_LINK_DEST, "$1#").replace(DANGEROUS_REF_DEST, "$1#");
}

function splitInlineCode(line: string): { code: boolean; value: string }[] {
  const parts: { code: boolean; value: string }[] = [];
  const re = /(`+)([^`]*?)\1/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(line))) {
    if (match.index > last) parts.push({ code: false, value: line.slice(last, match.index) });
    parts.push({ code: true, value: match[0] });
    last = match.index + match[0].length;
  }
  if (last < line.length) parts.push({ code: false, value: line.slice(last) });
  return parts;
}

/**
 * Strip or neutralise raw HTML and dangerous link schemes in untrusted markdown.
 * Fenced and indented code blocks are left alone (marked escapes code itself).
 */
export function sanitizeMarkdownSource(markdown: string): string {
  const input = String(markdown ?? "").replace(/\r\n?/g, "\n");
  const lines = input.split("\n");
  const out: string[] = [];
  let fence: { char: string; len: number } | null = null;

  for (const line of lines) {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) fence = { char: marker[0], len: marker.length };
      else if (marker[0] === fence.char && marker.length >= fence.len) fence = null;
      out.push(line);
      continue;
    }
    if (fence) {
      out.push(line);
      continue;
    }
    // Indented code blocks are escaped by the code renderer; keep them intact.
    if (/^(?: {4}|\t)/.test(line)) {
      out.push(line);
      continue;
    }

    const parts = splitInlineCode(line).map((part) => {
      // Inline code is rendered as code by marked; keep its text untouched so
      // examples like `<script>` stay visible instead of being deleted.
      if (part.code) return part.value;
      let cleaned = part.value;
      // Remove paired dangerous elements with their content (repeat for nesting).
      let prev = "";
      while (prev !== cleaned) {
        prev = cleaned;
        cleaned = cleaned.replace(DANGEROUS_BLOCK, "");
      }
      cleaned = cleaned.replace(DANGEROUS_TAG, "");
      cleaned = cleaned.replace(/<!--[\s\S]*?-->/g, "");
      cleaned = cleaned.replace(/<!--/g, "");
      cleaned = neutralizeDangerousSchemes(cleaned);
      // Escape any remaining HTML-like tag so marked never treats it as markdown HTML.
      return cleaned.replace(/<(?=\/?[A-Za-z!?])/g, "&lt;");
    });
    out.push(parts.join(""));
  }
  return out.join("\n");
}

// ---------------------------------------------------------------------------
// Relative image rewriting
// ---------------------------------------------------------------------------

function normalizePosix(input: string): string[] {
  const result: string[] = [];
  for (const part of input.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") {
      if (result.length === 0) return [".."];
      result.pop();
    } else {
      result.push(part);
    }
  }
  return result;
}

/**
 * Resolve an image path in a markdown file to a repo-root path.
 * "images/..." and "/images/..." are repo-root paths; other relative paths resolve
 * against the note file's folder (so ../../../images/... works too).
 */
export function resolveRepoImagePath(src: string, noteFile: string): string | null {
  const raw = src.trim().replace(/^<|>$/g, "");
  if (!raw) return null;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) return null;
  const rawParts = raw.split(/(?=[?#])/, 2);
  let pathPart = rawParts[0];
  const suffix = rawParts[1] ?? "";
  try {
    pathPart = decodeURIComponent(pathPart);
  } catch {
    // keep raw path
  }
  pathPart = pathPart.replace(/\\/g, "/");
  const cleanNote = normalizeRepoFilePath(noteFile);
  if (!cleanNote) return null;
  let segments: string[];
  if (pathPart.startsWith("/")) {
    segments = normalizePosix(pathPart);
  } else if (pathPart.startsWith("images/")) {
    segments = normalizePosix(pathPart);
  } else {
    const dir = cleanNote.split("/").slice(0, -1).join("/");
    segments = normalizePosix(`${dir}/${pathPart}`);
  }
  if (segments.length === 0 || segments.includes("..")) return null;
  const resolved = normalizeRepoFilePath(segments.join("/"));
  if (!resolved || resolved.startsWith(".github/")) return null;
  // Keep query/hash suffix out of the CDN URL path; jsDelivr resolves plain file URLs.
  return resolved + (suffix.startsWith("#") ? suffix : "");
}

/** Rewrite relative markdown image links to jsDelivr URLs. */
export function rewriteRelativeImages(
  markdown: string,
  noteFile: string,
  options: { commit?: string } = {},
): string {
  const input = String(markdown ?? "").replace(/\r\n?/g, "\n");
  const lines = input.split("\n");
  const out: string[] = [];
  let fence: { char: string; len: number } | null = null;

  for (const line of lines) {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) fence = { char: marker[0], len: marker.length };
      else if (marker[0] === fence.char && marker.length >= fence.len) fence = null;
      out.push(line);
      continue;
    }
    if (fence) {
      out.push(line);
      continue;
    }
    const rewritePart = (text: string) =>
      text.replace(
        /!\[([^\]]*)\]\(\s*(<[^>\n]+>|[^)\s]+)((?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?)\s*\)/g,
        (whole, alt: string, rawSrc: string, title: string) => {
          const src = rawSrc.replace(/^<|>$/g, "");
          if (/^(?:https?:)?\/\//i.test(src)) return whole;
          const resolved = resolveRepoImagePath(src, noteFile);
          if (!resolved) return whole;
          const [pathPart, hash = ""] = resolved.split(/(?=[#])/, 2);
          const imagePath = normalizeRepoFilePath(pathPart.replace(/#.*$/, ""));
          if (!imagePath) return whole;
          const url = jsDelivrUrl(imagePath, options) + (hash || "");
          return `![${alt}](${url}${title})`;
        },
      );
    out.push(
      splitInlineCode(line)
        .map((part) => (part.code ? part.value : rewritePart(part.value)))
        .join(""),
    );
  }
  return out.join("\n");
}

// ---------------------------------------------------------------------------
// Markdown rendering (marked + KaTeX)
// ---------------------------------------------------------------------------

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(value: string): string {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

function sanitizeLinkHref(href: string | null | undefined): string | null {
  const raw = String(href ?? "").trim();
  if (!raw) return null;
  if (/^(?:javascript|vbscript|file|data)\s*:/i.test(raw)) return null;
  if (/^https?:\/\//i.test(raw) || /^mailto:/i.test(raw)) return raw;
  if (raw.startsWith("#") || raw.startsWith("/")) return raw;
  return null;
}

function sanitizeImageHref(href: string | null | undefined): string | null {
  const raw = String(href ?? "").trim();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith("/api/note-image?") || raw.startsWith("/")) return raw;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(raw) && !raw.startsWith("//")) return raw;
  return null;
}

export function slugifyHeading(text: string): string {
  const base = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "section";
}

function plainHeadingText(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\$\$?([^$]+)\$\$?/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Clean, rewrite images and render a note to safe HTML.
 * Raw HTML is escaped, relative image links point at jsDelivr, $...$ uses KaTeX.
 */
/** A YouTube video id is exactly 11 URL-safe characters. */
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

/**
 * Reads the body of a ```youtube block: `id: ...`, optional `title: ...` and
 * `channel: ...` lines. Returns null when the id is missing or malformed so a
 * bad block can never render a broken embed.
 */
export function parseYouTubeClip(
  body: string,
): { id: string; title: string; channel: string } | null {
  let id = "";
  let title = "";
  let channel = "";
  for (const line of body.split(/\r?\n/)) {
    const m = /^\s*(id|title|channel)\s*:\s*(.+?)\s*$/.exec(line);
    if (!m) continue;
    if (m[1] === "id") id = m[2];
    if (m[1] === "title") title = m[2];
    if (m[1] === "channel") channel = m[2];
  }
  if (!YOUTUBE_ID.test(id)) return null;
  return { id, title, channel };
}

export function renderNoteMarkdown(
  markdown: string,
  noteFile: string,
  options: { commit?: string; mathOutput?: "html" | "mathml" } = {},
): RenderedNote {
  const cleaned = sanitizeMarkdownSource(markdown);
  const prepared = rewriteRelativeImages(cleaned, noteFile, options);
  const headings: NoteHeading[] = [];
  const usedIds = new Map<string, number>();
  let usedKatex = false;

  const makeHeadingId = (text: string): string => {
    const base = slugifyHeading(text);
    const count = (usedIds.get(base) ?? 0) + 1;
    usedIds.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  };

  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    extensions: [
      {
        name: "mathBlock",
        level: "block",
        start(src: string) {
          const i = src.indexOf("$$");
          return i < 0 ? undefined : i;
        },
        tokenizer(src: string) {
          const m = /^\$\$([\s\S]+?)\$\$(?:\n+|$)/.exec(src);
          if (m) return { type: "mathBlock", raw: m[0], text: m[1].trim() };
          return undefined;
        },
        renderer(token: Tokens.Generic) {
          usedKatex = true;
          const text = String(token.text ?? "");
          try {
            return `<div class="note-math-block">${katex.renderToString(text, {
              displayMode: true,
              output: options.mathOutput ?? "html",
              throwOnError: false,
              strict: "ignore",
            })}</div>\n`;
          } catch {
            return `<pre class="note-math-fallback">${escapeHtml(text)}</pre>\n`;
          }
        },
      },
      {
        name: "youtubeClip",
        level: "block",
        start(src: string) {
          const i = src.indexOf("```youtube");
          return i < 0 ? undefined : i;
        },
        tokenizer(src: string) {
          const m = /^```youtube[ \t]*\n([\s\S]*?)```(?:\n+|$)/.exec(src);
          if (m) return { type: "youtubeClip", raw: m[0], text: m[1] };
          return undefined;
        },
        renderer(token: Tokens.Generic) {
          const clip = parseYouTubeClip(String(token.text ?? ""));
          if (!clip) return "";
          const watch = `https://www.youtube.com/watch?v=${clip.id}`;
          const title = clip.title || "YouTube clip";
          const channel = clip.channel ? ` data-youtube-channel="${escapeAttr(clip.channel)}"` : "";
          return (
            `<div class="note-clip" data-youtube-id="${clip.id}" data-youtube-title="${escapeAttr(title)}"${channel}>` +
            `<a href="${watch}" target="_blank" rel="noopener noreferrer">Watch on YouTube: ${escapeHtml(title)}</a>` +
            `</div>\n`
          );
        },
      },
      {
        name: "mathInline",
        level: "inline",
        start(src: string) {
          const i = src.indexOf("$");
          return i < 0 ? undefined : i;
        },
        tokenizer(src: string) {
          const m = /^\$(?!\s)((?:\\.|[^$\\])+?)(?<!\s)\$/.exec(src);
          if (m) return { type: "mathInline", raw: m[0], text: m[1] };
          return undefined;
        },
        renderer(token: Tokens.Generic) {
          usedKatex = true;
          const text = String(token.text ?? "");
          try {
            return katex.renderToString(text, {
              displayMode: false,
              output: options.mathOutput ?? "html",
              throwOnError: false,
              strict: "ignore",
            });
          } catch {
            return `<code>${escapeHtml(text)}</code>`;
          }
        },
      },
    ],
    renderer: {
      html({ text }: Tokens.HTML | Tokens.Tag) {
        return escapeHtml(text);
      },
      heading({ tokens, depth, text }: Tokens.Heading) {
        const raw = (tokens ?? []).map((t) => t.raw ?? "").join("");
        const plain = plainHeadingText(raw || text || "");
        const id = makeHeadingId(plain || "section");
        if (depth >= 2 && depth <= 4) {
          headings.push({ id, text: plain, level: depth });
        }
        const inner = this.parser.parseInline(tokens);
        const answers = depth === 2 && /^self[\s-]?check\s+answers\b/i.test(plain);
        const answersAttr = answers ? ' class="note-answers-heading" data-note-answers="1"' : "";
        return `<h${depth} id="${escapeAttr(id)}"${answersAttr}>${inner}</h${depth}>\n`;
      },
      link({ href: rawHref, title: rawTitle, tokens }: Tokens.Link) {
        const href = sanitizeLinkHref(rawHref);
        const inner = this.parser.parseInline(tokens);
        if (!href) return inner;
        const title = rawTitle ? ` title="${escapeAttr(rawTitle)}"` : "";
        const external = /^https?:\/\//i.test(href);
        const rel = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapeAttr(href)}"${title}${rel}>${inner}</a>`;
      },
      image({ href: rawHref, title: rawTitle, text }: Tokens.Image) {
        const href = sanitizeImageHref(rawHref);
        if (!href) return escapeHtml(text ?? "");
        const title = rawTitle ? ` title="${escapeAttr(rawTitle)}"` : "";
        let fallback = "";
        const cdnMatch =
          /^https:\/\/cdn\.jsdelivr\.net\/gh\/Albin-Prince\/gbe-notes@[^/]+\/(.+)$/.exec(href);
        if (cdnMatch) {
          const repoPath = normalizeNoteImagePath(cdnMatch[1]);
          if (repoPath)
            fallback = ` data-note-fallback="${escapeAttr(noteImageProxyUrl(repoPath))}"`;
        }
        return `<img src="${escapeAttr(href)}" alt="${escapeAttr(text ?? "")}"${title}${fallback} loading="lazy" decoding="async">`;
      },
    },
  });

  const rawHtml = marked.parse(prepared, { async: false }) as string;
  // Make wide note tables scrollable by keyboard and expose column headers to
  // screen readers. The wrapper is focusable so arrow keys scroll it on phones.
  const html = rawHtml
    .replace(
      /<table>/g,
      '<div class="note-table-scroll" tabindex="0" role="region" aria-label="Data table"><table>',
    )
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<th(?=[ >])/g, '<th scope="col"');
  return { html, headings, usedKatex };
}

/** First plain-text paragraph of a note, for meta descriptions and topic lists. */
export function extractNoteDescription(markdown: string, maxLength = 160): string {
  const cleaned = sanitizeMarkdownSource(markdown);
  const lines = cleaned.split("\n");
  const paragraphs: string[] = [];
  let current: string[] = [];
  let fence: string | null = null;
  const flush = () => {
    if (current.length) {
      paragraphs.push(current.join(" "));
      current = [];
    }
  };
  for (const line of lines) {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceMatch) {
      flush();
      if (!fence) fence = fenceMatch[1][0];
      else if (fenceMatch[1][0] === fence) fence = null;
      continue;
    }
    if (fence) continue;
    const trimmed = line.trim();
    if (!trimmed) {
      flush();
      continue;
    }
    if (
      /^#{1,6}\s/.test(trimmed) ||
      /^\|/.test(trimmed) ||
      /^[-*+]\s/.test(trimmed) ||
      /^\d+[.)]\s/.test(trimmed) ||
      /^>/.test(trimmed)
    ) {
      flush();
      continue;
    }
    current.push(trimmed);
  }
  flush();
  const first = paragraphs.find((p) => p.replace(/[*_`#>-]/g, "").trim().length > 0) ?? "";
  const plain = first
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\$\$?([^$]+)\$\$?/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLength) return plain;
  const cut = plain.slice(0, maxLength - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > maxLength * 0.6 ? cut.slice(0, space) : cut).trim()}…`;
}

// ---------------------------------------------------------------------------
// Fetching from jsDelivr with raw GitHub fallback
// ---------------------------------------------------------------------------

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export type NoteFetchResult = {
  content: string;
  source: "jsdelivr" | "raw";
  url: string;
};

export async function fetchNoteText(
  repoPath: string,
  options: { commit?: string; fetchImpl?: FetchLike; signal?: AbortSignal } = {},
): Promise<NoteFetchResult> {
  const safe = normalizeNotesFetchPath(repoPath);
  if (!safe) throw new NoteFetchError("missing", "This note path is not valid.", 400);
  const fetchImpl = options.fetchImpl ?? (globalThis.fetch as FetchLike);
  const urls = noteSourceUrls(safe, { commit: options.commit });
  const attempts: { source: "jsdelivr" | "raw"; url: string }[] = [
    { source: "jsdelivr", url: urls.jsdelivr },
    { source: "raw", url: urls.raw },
  ];

  let sawNotFound = false;
  let lastStatus: number | undefined;
  for (const attempt of attempts) {
    try {
      const res = await fetchImpl(attempt.url, {
        signal: options.signal,
        headers: { Accept: "text/plain, application/json, */*" },
      });
      if (res.ok) {
        const content = await res.text();
        return { content, source: attempt.source, url: attempt.url };
      }
      lastStatus = res.status;
      if (res.status === 404) sawNotFound = true;
    } catch {
      // try the next source
    }
  }
  if (sawNotFound) {
    throw new NoteFetchError("missing", "This note has not been published yet.", lastStatus ?? 404);
  }
  throw new NoteFetchError(
    "unavailable",
    "The notes server could not be reached. Please try again.",
    lastStatus,
  );
}

export async function fetchNoteBinary(
  repoPath: string,
  options: { commit?: string; fetchImpl?: FetchLike; signal?: AbortSignal } = {},
): Promise<{ response: Response; source: "jsdelivr" | "raw"; url: string }> {
  const safe = normalizeNoteImagePath(repoPath);
  if (!safe) throw new NoteFetchError("missing", "This image path is not valid.", 400);
  const fetchImpl = options.fetchImpl ?? (globalThis.fetch as FetchLike);
  const urls = noteSourceUrls(safe, { commit: options.commit });
  const attempts: { source: "jsdelivr" | "raw"; url: string }[] = [
    { source: "jsdelivr", url: urls.jsdelivr },
    { source: "raw", url: urls.raw },
  ];
  let sawNotFound = false;
  let lastStatus: number | undefined;
  for (const attempt of attempts) {
    try {
      const res = await fetchImpl(attempt.url, { signal: options.signal });
      if (res.ok) return { response: res, source: attempt.source, url: attempt.url };
      lastStatus = res.status;
      if (res.status === 404) sawNotFound = true;
    } catch {
      // try the next source
    }
  }
  if (sawNotFound) throw new NoteFetchError("missing", "Image not found.", lastStatus ?? 404);
  throw new NoteFetchError("unavailable", "The image server could not be reached.", lastStatus);
}
