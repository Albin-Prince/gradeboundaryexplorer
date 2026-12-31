import { ORGANIZATION_DESCRIPTION } from "./site-stats";
import { canonicalUrl, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "./site";

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;

export function cleanText(value: unknown): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Trim to a character budget at a word boundary, with an ellipsis if cut. */
export function clipText(value: unknown, max: number): string {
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
export function clipSentence(value: unknown, max = DESCRIPTION_MAX): string {
  const text = cleanText(value);
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1).trimEnd();
  let best = -1;
  for (const match of slice.matchAll(/[.!?](?=\s|$)/g)) {
    if (match.index >= Math.floor(max * 0.5)) best = match.index + 1;
  }
  if (best > 0) return slice.slice(0, best).trim();
  const trimDangling = (input: string) => {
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

/** Trim to a word boundary without leaving an ellipsis or dangling word. */
function trimWords(value: string, max: number): string {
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

/** First candidate that fits whole, otherwise a clean word-boundary trim. */
function pickTitle(candidates: string[]): string {
  for (const candidate of candidates) {
    const text = cleanText(candidate);
    if (text && text.length <= TITLE_MAX) return text;
  }
  const first = cleanText(candidates.find(Boolean));
  return trimWords(first, TITLE_MAX) || clipText(first, TITLE_MAX);
}

export type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    description: ORGANIZATION_DESCRIPTION,
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: ORGANIZATION_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function courseJsonLd({
  name,
  description,
  url,
  board,
}: {
  name: string;
  description: string;
  url: string;
  board?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: canonicalUrl(url),
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    provider: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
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

export function articleJsonLd({
  headline,
  description,
  url,
  dateModified,
}: {
  headline: string;
  description: string;
  url: string;
  dateModified?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: canonicalUrl(url),
    ...(dateModified ? { dateModified } : {}),
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.svg` },
    },
  };
}

type PageHeadOptions = {
  title: string;
  description: string;
  path: string;
  /** Private or transient pages are kept out of search indexes. */
  noindex?: boolean;
  ogType?: "website" | "article";
  /** One or more JSON-LD objects for this page. */
  jsonLd?: JsonLd | JsonLd[];
};

/**
 * Complete head metadata for a page. Supplying every tag on each route keeps
 * canonical, Open Graph and Twitter tags intact during client-side navigation
 * instead of letting the router clear tags the previous route owned.
 */
export function pageHead({
  title,
  description,
  path,
  noindex = false,
  ogType = "website",
  jsonLd,
}: PageHeadOptions) {
  const url = canonicalUrl(path);
  const finalTitle = clipText(title, TITLE_MAX);
  const finalDescription = clipText(description, DESCRIPTION_MAX);
  const imageAlt = "Grade Explorer — know the mark, know the grade";
  const items = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
  return {
    meta: [
      { title: finalTitle },
      { name: "description", content: finalDescription },
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: finalTitle },
      { property: "og:description", content: finalDescription },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: finalTitle },
      { name: "twitter:description", content: finalDescription },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      ...items.map((item) => ({ "script:ld+json": item }) as unknown as Record<string, string>),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/* ------------------------------------------------------------------ */
/* Page-type metadata (kept in step with scripts/lib/page-meta.mjs)   */
/* ------------------------------------------------------------------ */

export function titleSubjectName(name: string): string {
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

export function gcseSubjectMeta({
  board,
  name,
  latestYear,
  paperOnly = false,
}: {
  board: string;
  name: string;
  latestYear?: number | null;
  paperOnly?: boolean;
}) {
  const titleName = titleSubjectName(name);
  const fullName = cleanText(name);
  const noParen = fullName.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const afterColon = fullName.includes(":") ? fullName.split(":").pop()!.trim() : "";
  const afterColonNoParen = afterColon.replace(/\s*\([^)]*\)\s*$/, "").trim();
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

export function gcseCalculatorMeta({ board, name }: { board: string; name: string }) {
  const titleName = titleSubjectName(name);
  const fullName = cleanText(name);
  const noParen = fullName.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const afterColon = fullName.includes(":") ? fullName.split(":").pop()!.trim() : "";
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

export function gcseBoardMeta(board: string, count: number) {
  return {
    title: `${board} GCSE grade boundaries by subject`,
    description: clipSentence(
      `${board} GCSE grade boundaries for ${count} subjects, with every published series in our dataset and a free mark-to-grade calculator.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function aLevelSubjectMeta({
  board,
  name,
  series,
}: {
  board: string;
  name: string;
  series: number;
}) {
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

export function aLevelBoardMeta(board: string, count: number) {
  return {
    title: `${board} A-Level past papers & mark schemes`,
    description: clipSentence(
      `${board} A-Level subjects with official question papers, mark schemes and examiner reports for ${count} subjects, grouped by exam series.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function courseBoardMeta(board: string, count: number) {
  return {
    title: `${board} GCSE past papers and revision notes`,
    description: clipSentence(
      `Grade boundaries, a mark-to-grade converter and public past papers for ${count} ${board} GCSE subjects where published publicly.`,
      DESCRIPTION_MAX,
    ),
  };
}

export function notesCourseLabel(
  manifest: { board?: string; qualification?: string; subject?: string; spec?: string },
  courseTitle?: string,
) {
  const label =
    cleanText(courseTitle) ||
    [manifest.board, manifest.qualification, manifest.subject].filter(Boolean).join(" ");
  if (label.length > 34) {
    const board = cleanText(manifest.board);
    const spec = cleanText(manifest.spec).split(/\s+/)[0];
    if (board && spec) return clipText(`${board} ${spec}`, 28);
  }
  return label;
}

/**
 * Old note manifests carry this filler line instead of a real summary. Treat it
 * as "no summary" so the description falls back to the note text or title
 * rather than showing "Key facts and exam tips." on every page.
 */
export function isBoilerplateNoteSummary(value: unknown): boolean {
  const text = cleanText(value);
  return !text || /specification requirement, key content and exam tips?/i.test(text);
}

export function noteDescription(
  manifest: { board?: string; qualification?: string; subject?: string; spec?: string },
  courseTitle: string,
  topic: { specCode?: string; title?: string; slug?: string },
  summary: string,
) {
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
