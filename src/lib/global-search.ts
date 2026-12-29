export type GlobalSearchHit = {
  kind: "course" | "note";
  title: string;
  subtitle: string;
  url: string;
  code: string;
  board: string;
  searchText: string;
};

type CompactIndex = {
  version: number;
  courses: [string, string, string, string, string, string, string][];
  notes: [number, string, string, string, string, string, string][];
};

let cachedEntries: GlobalSearchHit[] | null = null;
let loadPromise: Promise<void> | null = null;

function parseIndex(data: CompactIndex): GlobalSearchHit[] {
  const entries: GlobalSearchHit[] = [];
  const courses = Array.isArray(data?.courses) ? data.courses : [];
  for (const [title, slug, sectionSlug, board, qual, subject, spec] of courses) {
    const subtitle = [
      "Course page",
      [board, qual, subject].filter(Boolean).join(" "),
      spec ? `(${spec})` : "",
    ]
      .filter(Boolean)
      .join(" · ");
    entries.push({
      kind: "course",
      title,
      subtitle,
      url: `/courses/${slug}/`,
      code: "Course",
      board,
      searchText:
        `${title} ${board} ${qual} ${subject} ${spec} ${slug} ${sectionSlug}`.toLowerCase(),
    });
  }
  const notes = Array.isArray(data?.notes) ? data.notes : [];
  for (const [
    courseIndex,
    title,
    noteSlug,
    specCode,
    chapterTitle,
    topicTitle,
    description,
  ] of notes) {
    const course = courses[courseIndex];
    if (!course) continue;
    const [courseTitle, slug, sectionSlug, board, qual, subject] = course;
    const subtitle = [courseTitle, qual, chapterTitle].filter(Boolean).join(" · ");
    entries.push({
      kind: "note",
      title,
      subtitle,
      url: `/courses/${slug}/${sectionSlug}/${noteSlug}/`,
      code: specCode || "Note",
      board,
      searchText:
        `${title} ${courseTitle} ${board} ${qual} ${subject} ${specCode} ${chapterTitle} ${topicTitle} ${description}`.toLowerCase(),
    });
  }
  return entries;
}

/** Start loading the lazy browser index. Safe to call more than once. */
export function prefetchGlobalSearch(): Promise<void> {
  if (cachedEntries) return Promise.resolve();
  if (!loadPromise) {
    loadPromise = fetch("/search-index.json", { credentials: "omit" })
      .then((response) => {
        if (!response.ok) throw new Error(`search index ${response.status}`);
        return response.json() as Promise<CompactIndex>;
      })
      .then((data) => {
        cachedEntries = parseIndex(data);
      })
      .catch(() => {
        cachedEntries = [];
      })
      .finally(() => {
        loadPromise = null;
      });
  }
  return loadPromise;
}

export function isGlobalSearchReady(): boolean {
  return cachedEntries !== null;
}

/** Match every word in any order, with title matches ranked above metadata matches. */
export function searchGlobal(query: string, limit = 10): GlobalSearchHit[] {
  if (!cachedEntries) return [];
  const needle = query.trim().toLowerCase();
  const tokens = needle.split(/\s+/).filter(Boolean);
  if (needle.length < 2 || tokens.length === 0) return [];
  const ranked: { hit: GlobalSearchHit; score: number }[] = [];
  for (const hit of cachedEntries) {
    if (!tokens.every((token) => hit.searchText.includes(token))) continue;
    const title = hit.title.toLowerCase();
    let score = hit.kind === "note" ? 12 : 8;
    if (title === needle) score += 100;
    else if (title.startsWith(needle)) score += 45;
    else if (title.includes(needle)) score += 25;
    else if (tokens.some((token) => title.includes(token))) score += 10;
    if (hit.kind === "course") score += 8;
    score -= Math.min(8, Math.abs(title.length - needle.length) / 12);
    ranked.push({ hit, score });
  }
  return ranked
    .sort((a, b) => b.score - a.score || a.hit.title.localeCompare(b.hit.title, "en"))
    .slice(0, limit)
    .map((item) => item.hit);
}
