/**
 * Shared metadata helpers for the static build scripts. Client routes mirror
 * the small clip helpers in src/lib/seo.ts and use the same wording.
 */
import { SITE_URL } from "../../site.config.js";
import {
  HOME_DESCRIPTION as GENERATED_HOME_DESCRIPTION,
  ORGANIZATION_DESCRIPTION,
} from "./site-stats.mjs";

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;
export const PAGE_URL_BASE = SITE_URL;

export function cleanText(value) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Trim to a character budget at a word boundary, with an ellipsis if cut. */
export function clip(value, max) {
  const text = cleanText(value);
  if (max <= 0) return "";
  if (text.length <= max) return text;
  if (max === 1) return "…";
  const cut = text.slice(0, max - 1).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  let clipped = lastSpace >= Math.floor(max * 0.55) ? cut.slice(0, lastSpace) : cut;
  clipped = clipped.replace(/[\s,.;:—–|-]+$/g, "");
  return `${clipped || cut}…`.slice(0, max);
}

/**
 * Fit a meta description to its budget without leaving a dangling clause.
 * Prefers a sentence end, then a comma/semicolon/dash boundary, then a word
 * boundary, and finishes with a full stop instead of an ellipsis.
 */
export function clipSentence(value, max = DESCRIPTION_MAX) {
  const text = cleanText(value);
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1).trimEnd();
  let best = -1;
  for (const match of slice.matchAll(/[.!?](?=\s|$)/g)) {
    if (match.index >= Math.floor(max * 0.5)) best = match.index + 1;
  }
  if (best > 0) return slice.slice(0, best).trim();
  const trimDangling = (input) => {
    let out = input.trim();
    for (let i = 0; i < 3; i += 1) {
      const match = out.match(
        /[\s,;:—–-]+(and|or|but|with|without|for|from|to|of|in|on|at|by|as|including|plus|where|when|that|which|who|than|into|the|a|an)$/i,
      );
      if (!match) break;
      out = out.slice(0, match.index).trim();
    }
    return out.replace(/[\s,;:—–|-]+$/g, "");
  };
  best = -1;
  for (const match of slice.matchAll(/[,;:](?=\s)| — | – /g)) {
    if (match.index >= Math.floor(max * 0.55)) best = match.index;
  }
  if (best > 0) {
    const clause = trimDangling(slice.slice(0, best));
    if (clause.length >= Math.floor(max * 0.45)) return `${clause}.`.slice(0, max);
  }
  const cut = slice.replace(/\s+\S*$/, "");
  const words = trimDangling(cut) || slice;
  return `${words}.`.slice(0, max);
}

export function pageUrl(path) {
  const raw = String(path || "/").split(/[?#]/)[0];
  const clean = raw.replace(/\/+$/, "");
  if (!clean || clean === "/") return `${PAGE_URL_BASE}/`;
  return `${PAGE_URL_BASE}${clean.startsWith("/") ? clean : `/${clean}`}/`;
}

/**
 * Keep a trailing specification code such as (J257F) or (1MA1) when shortening
 * a long subject name for a title. Other names stay whole and are clipped by
 * the title builder, which keeps distinguishing prefixes visible.
 */
export function titleSubjectName(name) {
  const text = cleanText(name);
  if (text.length <= 34) return text;
  const codeMatch = text.match(/^(.*?)\s*(?:\([^)]*\)\s*)*\(([A-Z0-9]{2,}[A-Z0-9/ -]*)\)$/);
  if (codeMatch) {
    const base = codeMatch[1].replace(/\s*\([^)]*\)\s*$/g, "").trim();
    const withCode = `${base} (${codeMatch[2]})`;
    if (withCode.length <= 34) return withCode;
  }
  return text;
}

/** Build a title from a context and detail, keeping the context intact. */
export function contextTitle(context, detail, max = TITLE_MAX) {
  const ctx = cleanText(context);
  const rest = cleanText(detail);
  if (!rest) return clip(ctx, max);
  const room = max - ctx.length - 2;
  if (room < 8) return clip(`${ctx} ${rest}`, max);
  return `${ctx}: ${clip(rest, room)}`;
}

/** Ensure a title fits while trying not to cut a suffix off the end. */
export function fitTitleWithSuffix(prefix, suffix, max = TITLE_MAX) {
  const p = cleanText(prefix);
  const s = cleanText(suffix);
  if (!s) return clip(p, max);
  const room = max - s.length - 3;
  if (room >= 8) return `${clip(p, room)} | ${s}`;
  return clip(`${p} ${s}`, max);
}

/** Same-origin path in the canonical trailing-slash form. */
export function withSlash(path) {
  const raw = String(path ?? "/");
  const match = raw.match(/^([^?#]*)(.*)$/);
  const base = match?.[1] || "/";
  const rest = match?.[2] || "";
  const clean = base.replace(/\/+$/, "") || "/";
  return clean === "/" ? `/${rest}` : `${clean}/${rest}`;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Grade Explorer",
    url: pageUrl("/"),
    logo: `${PAGE_URL_BASE}/favicon.svg`,
    description: ORGANIZATION_DESCRIPTION,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Grade Explorer",
    url: pageUrl("/"),
    description: ORGANIZATION_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${PAGE_URL_BASE}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function courseJsonLd({ name, description, url, board }) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: pageUrl(url),
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    provider: {
      "@type": "Organization",
      name: "Grade Explorer",
      url: pageUrl("/"),
    },
    ...(board
      ? {
          educationalAlignment: {
            "@type": "AlignmentObject",
            alignmentType: "educationalSubject",
            targetName: `${board} ${name}`,
          },
        }
      : {}),
  };
}

export function articleJsonLd({ headline, description, url, dateModified }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: pageUrl(url),
    ...(dateModified ? { dateModified } : {}),
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    isPartOf: { "@type": "WebSite", name: "Grade Explorer", url: pageUrl("/") },
    publisher: {
      "@type": "Organization",
      name: "Grade Explorer",
      url: pageUrl("/"),
      logo: { "@type": "ImageObject", url: `${PAGE_URL_BASE}/favicon.svg` },
    },
  };
}

/* ------------------------------------------------------------------ */
/* Page-type metadata                                                  */
/* ------------------------------------------------------------------ */

export const HOME_TITLE = "Grade Explorer: GCSE & A-Level grade boundaries";
export { GENERATED_HOME_DESCRIPTION as HOME_DESCRIPTION };

/** First candidate that fits whole, otherwise a clean word-boundary trim. */
function pickTitle(candidates) {
  for (const candidate of candidates) {
    const text = cleanText(candidate);
    if (text && text.length <= TITLE_MAX) return text;
  }
  const first = cleanText(candidates.find(Boolean));
  return trimWords(first, TITLE_MAX) || clip(first, TITLE_MAX);
}

export function gcseSubjectMeta({ board, name, latestYear, paperOnly = false }) {
  const titleName = titleSubjectName(name);
  const fullName = cleanText(name);
  const noParen = fullName.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const afterColon = fullName.includes(":") ? fullName.split(":").pop().trim() : "";
  const fixed = `${board} GCSE `;
  const baseCandidates = [
    `${fixed}${titleName} grade boundaries`,
    `${fixed}${fullName} boundaries`,
    `${fixed}${noParen} grade boundaries`,
    `${fixed}${noParen} boundaries`,
    `${fixed}${afterColon} grade boundaries`,
    `${fixed}${afterColon} boundaries`,
    `${fixed}${titleName} boundaries`,
  ];
  if (paperOnly || !latestYear) {
    return {
      title: pickTitle([`${fixed}${titleName} grade boundaries & past papers`, ...baseCandidates]),
      description: clipSentence(
        `Official ${board} GCSE ${name} grade boundaries and past papers, with mark schemes and revision notes where published.`,
        DESCRIPTION_MAX,
      ),
    };
  }
  return {
    title: pickTitle([`${fixed}${titleName} grade boundaries ${latestYear}`, ...baseCandidates]),
    description: clipSentence(
      `${board} GCSE ${name} grade boundaries for ${latestYear} and earlier series. Check the minimum mark for each grade and convert a mock mark.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function gcseCalculatorMeta({ board, name }) {
  const titleName = titleSubjectName(name);
  const fullName = cleanText(name);
  const noParen = fullName.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const afterColon = fullName.includes(":") ? fullName.split(":").pop().trim() : "";
  const afterColonNoParen = afterColon.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const fixed = `${board} GCSE `;
  return {
    title: pickTitle([
      `${fixed}${titleName} grade calculator`,
      `${fixed}${fullName} grade calculator`,
      `${fixed}${titleName} calculator`,
      `${fixed}${noParen} grade calculator`,
      `${fixed}${afterColonNoParen} grade calculator`,
      `${fixed}${afterColon} grade calculator`,
      `${fixed}${noParen} calculator`,
      `${fixed}${afterColonNoParen} calculator`,
      `${fixed}${afterColon} calculator`,
    ]),
    description: clipSentence(
      `${board} GCSE ${name}: enter a mock mark to see the grade it would have earned and the marks needed for the next grade.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function gcseBoardMeta(board, count) {
  return {
    title: `${board} GCSE grade boundaries by subject`,
    description: clipSentence(
      `${board} GCSE grade boundaries for ${count} subjects, with every published series in our dataset and a free mark-to-grade calculator.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function aLevelSubjectMeta({ board, name, series }) {
  const titleName = titleSubjectName(name);
  const fullName = cleanText(name);
  return {
    title: pickTitle([
      `${board} A-Level ${titleName} past papers & mark schemes`,
      `${board} A-Level ${titleName} past papers`,
      `${board} A-Level ${titleName} papers`,
      `${board} A-Level ${fullName}`,
      `${board} A-Level ${titleName}`,
    ]),
    description: clipSentence(
      `Official ${board} A-Level ${name} past papers: question papers, mark schemes and examiner reports for ${series} series, with direct PDF links.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function aLevelBoardMeta(board, count) {
  return {
    title: `${board} A-Level past papers & mark schemes`,
    description: clipSentence(
      `${board} A-Level subjects with official question papers, mark schemes and examiner reports for ${count} subjects, grouped by exam series.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function courseBoardMeta(board, count) {
  return {
    title: `${board} GCSE past papers and revision notes`,
    description: clipSentence(
      `Grade boundaries, a mark-to-grade converter and public past papers for ${count} ${board} GCSE subjects where published publicly.`,
      DESCRIPTION_MAX,
    ),
  };
}

/** Compact context label used in note list and note page titles. */
export function notesCourseLabel(manifest, courseTitle) {
  let label = cleanText(courseTitle);
  if (!label) {
    label = [manifest?.board, manifest?.qualification, manifest?.subject].filter(Boolean).join(" ");
  }
  if (label.length > 34) {
    const board = cleanText(manifest?.board);
    const spec = cleanText(manifest?.spec).split(/\s+/)[0];
    if (board && spec) return clip(`${board} ${spec}`, 28);
  }
  return label;
}

/** Compact context suffix used on note page titles. */
export function notesTitleContext(manifest, courseTitle) {
  let label = cleanText(courseTitle);
  if (!label) {
    label = [manifest?.board, manifest?.qualification, manifest?.subject].filter(Boolean).join(" ");
  }
  label = label.replace(/\s*\(Foundation\)$/i, " F").replace(/\s*\(Higher\)$/i, " H");
  label = label.replace(/\s*\(Short Course\)$/i, " SC");
  if (label.length > 32) {
    const board = cleanText(manifest?.board);
    const spec = cleanText(manifest?.spec).split(/\s+/)[0];
    if (board && spec) return clip(`${board} ${spec}`, 24);
  }
  return label;
}

const SLUG_ACRONYMS = new Set([
  "dna",
  "rna",
  "atp",
  "adp",
  "nad",
  "fad",
  "kp",
  "ka",
  "kw",
  "ph",
  "hiv",
  "aids",
  "uk",
  "usa",
  "eu",
  "ict",
  "cpu",
  "gpu",
  "ram",
  "rom",
  "sql",
  "html",
  "css",
  "http",
  "tcp",
  "ip",
  "url",
  "lan",
  "wan",
  "xml",
  "json",
  "api",
  "cad",
  "cam",
  "cnc",
  "emc",
  "aqa",
  "ocr",
  "edexcel",
  "wjec",
  "eduqas",
  "ccea",
]);

/** Trim to a word boundary without leaving an ellipsis or dangling word. */
function trimWords(value, max) {
  const text = cleanText(value);
  if (text.length <= max) return text;
  let out = text
    .slice(0, max)
    .replace(/\s+\S*$/, "")
    .trim();
  for (let i = 0; i < 3; i += 1) {
    const match = out.match(
      /[\s,;:—–-]+(and|or|but|with|without|for|from|to|of|in|on|at|by|as|including|plus|where|when|that|which|who|than|into|the|a|an|you|it|is|are|was|were|be|been|can|could|will|would|should|may|might|must|do|does|did|have|has|had|not|they|we|he|she|its|this|these|those|how|why|what)$/i,
    );
    if (!match) break;
    out = out.slice(0, match.index).trim();
  }
  return out.replace(/[\s,;:—–|-]+$/g, "");
}

/** A clean, human-readable fallback title built from the topic slug. */
function slugTitle(topic) {
  let slug = cleanText(topic.slug).toLowerCase();
  const code = cleanText(topic.specCode).toLowerCase();
  if (code) {
    const norm = code.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    if (norm && slug.startsWith(`${norm}-`)) slug = slug.slice(norm.length + 1);
    else if (norm && slug === norm) slug = "";
  }
  if (slug.startsWith("overview-")) slug = slug.slice("overview-".length);
  // Drop leading exam codes, tiers and spec codes from slugs such as
  // 1et0-paper-..., j282-05-verse-... and 8300-h-n1-order-... .
  const slugTokens = slug.split(/[-_]+/).filter(Boolean);
  let start = 0;
  let strippedCode = false;
  while (start < slugTokens.length) {
    const token = slugTokens[start];
    if (/^[a-z]{0,4}\d+[a-z0-9]*$/i.test(token)) {
      start += 1;
      strippedCode = true;
      continue;
    }
    if (strippedCode && /^(h|f|sc)$/i.test(token)) {
      start += 1;
      continue;
    }
    break;
  }
  const rawWords = slugTokens.slice(start);
  if (rawWords.length === 0) return "";
  const tokenMap = new Map();
  const allCaps = new Set();
  for (const token of cleanText(topic.title).split(/\s+/)) {
    const cleaned = token.replace(/^[\("'“]+|[)"'”.,;:]+$/g, "");
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!tokenMap.has(key)) tokenMap.set(key, cleaned);
    if (/^[A-Z0-9]{2,6}$/.test(cleaned)) allCaps.add(key);
  }
  const display = [];
  for (let i = 0; i < rawWords.length; i += 1) {
    const word = rawWords[i];
    const pair = rawWords[i + 1] ? `${word}-${rawWords[i + 1]}` : "";
    if (pair && tokenMap.has(pair)) {
      const original = tokenMap.get(pair);
      display.push(i === 0 ? original : original.toLowerCase());
      i += 1;
      continue;
    }
    if (allCaps.has(word) || SLUG_ACRONYMS.has(word) || /^[a-z]\d+[a-z]?$/.test(word)) {
      display.push(word.toUpperCase());
    } else if (word === "i") {
      display.push("I");
    } else if (tokenMap.has(`${word}s`)) {
      display.push(`${word}s`);
    } else {
      display.push(word);
    }
  }
  let text = display.join(" ");
  text = text.replace(/^[a-z]/, (letter) => letter.toUpperCase());
  text = text.replace(/\bA Level\b/g, "A-Level").replace(/\bAs Level\b/g, "AS-Level");
  return text;
}

/**
 * Build note title candidates. The generator tries candidates in order until
 * the title is unique across all emitted notes pages. Every candidate is a
 * complete phrase within the 60-character limit, never a clipped ellipsis.
 */
export function noteTitleCandidates(manifest, courseTitle, topic) {
  const rawCode = cleanText(topic.specCode);
  const code = rawCode.toLowerCase() === "overview" ? "" : rawCode;
  const rawTitle =
    (cleanText(topic.title) || "Revision note")
      .replace(/\s*\((?:A-level|AS-level|A level|AS) only\)\s*$/i, "")
      .replace(/:\s*\.\s*/g, ": ")
      .replace(/([a-z])\.(\d+)\s+/g, "$1 $2 ")
      .replace(/\s+\.\s+/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim() || "Revision note";
  const stripCode = (input) => {
    if (!code) return input;
    const escaped = code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let out = input
      .replace(new RegExp(`^${escaped}(?![A-Za-z0-9])\\s*[:.\\-–—]?\\s*`, "i"), "")
      .trim();
    if (out !== input) return out || input;
    const token = input.match(/^(\d+(?:\.\d+)*|[A-Za-z0-9]+)[.:]?\s+/);
    const codeLower = code.toLowerCase();
    if (token && token[1].length >= 3 && codeLower.startsWith(token[1].toLowerCase())) {
      const rest = input.slice(token[0].length).trim();
      if (rest) out = rest;
    }
    return out || input;
  };
  let title = stripCode(stripCode(rawTitle));
  const titleNoParen = title.replace(/\s*\([^)]*\)\s*$/, "").trim() || title;
  const context = notesTitleContext(manifest, courseTitle);
  const board = cleanText(manifest?.board);
  const qualification = cleanText(manifest?.qualification);
  const subject = cleanText(manifest?.subject);
  const spec = cleanText(manifest?.spec).split(/\s+/)[0];
  const contexts = [];
  const addContext = (value) => {
    const text = cleanText(value);
    if (text && !contexts.includes(text)) contexts.push(text);
  };
  addContext(context);
  addContext([board, subject].filter(Boolean).join(" "));
  addContext([board, qualification].filter(Boolean).join(" "));
  addContext([board, spec].filter(Boolean).join(" "));
  addContext(board);
  addContext("");

  const candidates = [];
  const add = (value) => {
    const text = cleanText(value);
    if (!text || text.length > TITLE_MAX || text.includes("…")) return;
    if (!candidates.includes(text)) candidates.push(text);
  };
  const addBases = (baseTitle) => {
    const tag = [code, baseTitle].filter(Boolean).join(" ");
    for (const part of [tag, baseTitle]) {
      if (!part) continue;
      for (const ctx of contexts) add(ctx ? `${part} | ${ctx}` : part);
    }
  };

  addBases(title);
  if (titleNoParen !== title) addBases(titleNoParen);
  const slug = slugTitle(topic);
  if (slug) {
    addBases(slug);
    if (slug.length > 40) addBases(trimWords(slug, 40));
  }
  for (const max of [32, 26]) {
    const trimmed = trimWords(titleNoParen, max);
    if (trimmed.length >= 12) addBases(trimmed);
  }
  if (candidates.length === 0) add(trimWords([code, title].filter(Boolean).join(" "), TITLE_MAX));
  return candidates;
}

/**
 * Old note manifests carry this filler line instead of a real summary. Treat it
 * as "no summary" so the description falls back to the note text or title
 * rather than showing "Key facts and exam tips." on every page.
 */
export function isBoilerplateNoteSummary(value) {
  const text = cleanText(value);
  return !text || /specification requirement, key content and exam tips?/i.test(text);
}

export function noteDescription(manifest, courseTitle, topic, summary, slug) {
  const context = notesCourseLabel(manifest, courseTitle);
  const code = cleanText(topic.specCode);
  const rawTitle = cleanText(topic.title) || "Revision note";
  let title = rawTitle;
  if (code) {
    const escaped = code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const stripped = rawTitle
      .replace(new RegExp(`^${escaped}(?![A-Za-z0-9])\\s*[:.\\-–—]?\\s*`, "i"), "")
      .trim();
    if (stripped) title = stripped;
  }
  let text = isBoilerplateNoteSummary(summary) ? "" : cleanText(summary);
  for (const prefix of [rawTitle, title]) {
    if (prefix && text.toLowerCase().startsWith(prefix.toLowerCase())) {
      text = text
        .slice(prefix.length)
        .replace(/^[\s:–—-]+/, "")
        .trim();
    }
  }
  const lead = `Free ${context} revision notes${code ? ` (${code})` : ""}`;
  const labelled = title ? `${lead}: ${title}` : lead;
  if (labelled.length + 26 <= DESCRIPTION_MAX) {
    if (text) {
      const room = DESCRIPTION_MAX - labelled.length - 3;
      const body = clipSentence(text, room);
      return clipSentence(`${labelled} — ${body}`, DESCRIPTION_MAX);
    }
    return clipSentence(`${labelled}.`, DESCRIPTION_MAX);
  }
  return clipSentence(`${lead}: ${text || title}.`, DESCRIPTION_MAX);
}

export function noteDescriptionVariant(manifest, courseTitle, topic, summary) {
  const context = notesCourseLabel(manifest, courseTitle);
  const code = cleanText(topic.specCode);
  const title = cleanText(topic.title);
  const slugWords = cleanText(String(topic.slug || "").replace(/[-_]+/g, " "));
  const prefix = `Free ${context} notes${code ? ` (${code})` : ""}: `;
  const body = (isBoilerplateNoteSummary(summary) ? "" : cleanText(summary)) || title;
  return clipSentence(
    `${prefix}${title ? `${title}. ` : ""}${body} (${slugWords})`,
    DESCRIPTION_MAX,
  );
}

export function notesListMeta(manifest, courseTitle, count) {
  const label =
    cleanText(courseTitle) ||
    [manifest?.board, manifest?.qualification, manifest?.subject].filter(Boolean).join(" ");
  const labelNoParen = label.replace(/\s*\([^)]*\)/g, "").trim();
  return {
    title: pickTitle([
      `${label} revision notes`,
      `${label} notes`,
      `${labelNoParen} revision notes`,
      `${labelNoParen} notes`,
      `${label}`,
    ]),
    description: clipSentence(
      `Free ${label} revision notes: ${count} ${count === 1 ? "topic" : "topics"} with clear explanations, tables and worked examples for students.`,
      DESCRIPTION_MAX,
    ),
  };
}
