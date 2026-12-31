/**
 * Lightweight note metadata helpers. This module has no Markdown or maths
 * dependencies so route-level code (head, loaders) can read topic metadata
 * without pulling the Marked and KaTeX renderers into the main bundle.
 */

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

export type NotesManifest = {
  version: number;
  qualification?: string;
  board?: string;
  subject?: string;
  spec?: string;
  updated?: string;
  topics: NoteTopic[];
};

export function findTopicBySlug(
  manifest: NotesManifest,
  slug: string,
): { topic: NoteTopic; index: number } | null {
  const index = manifest.topics.findIndex((t) => t.slug === slug);
  if (index < 0) return null;
  return { topic: manifest.topics[index], index };
}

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

export function splitInlineCode(line: string): { code: boolean; value: string }[] {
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
  const toPlain = (paragraph: string) =>
    paragraph
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/\$\$?([^$]+)\$\$?/g, "$1")
      .replace(/[`*_~]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  // Skip the label line at the top of a note ("Specification: ...", "Focus: ..."):
  // it says what the note is, not what it teaches.
  const isLabel = (text: string) =>
    /^(Specification|Focus|Sub-point|Tier|Paper|Course overview)\s*:/i.test(text);
  const plain =
    paragraphs
      .map(toPlain)
      .find((text) => text.replace(/[#>-]/g, "").trim().length > 0 && !isLabel(text)) ?? "";
  if (plain.length <= maxLength) return plain;
  const cut = plain.slice(0, maxLength - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > maxLength * 0.6 ? cut.slice(0, space) : cut).trim()}…`;
}
