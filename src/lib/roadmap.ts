import raw from "@/data/roadmap.json";

export const ROADMAP_TAGS = ["feature", "data", "fix", "deploy", "database", "notes"] as const;
export type RoadmapTag = (typeof ROADMAP_TAGS)[number];
export type RoadmapFilter = "all" | RoadmapTag;

export type RoadmapEntry = {
  date: string;
  title: string;
  description: string;
  tag: RoadmapTag;
  commits?: string[];
};

export const ROADMAP_TAG_LABELS: Record<RoadmapTag, string> = {
  feature: "Feature",
  data: "Data",
  fix: "Fix",
  deploy: "Deploy",
  database: "Database",
  notes: "Notes",
};

/** Tailwind classes per tag. Kept literal so Tailwind includes them in the build. */
export const ROADMAP_TAG_CLASSES: Record<RoadmapTag, string> = {
  feature: "border-blue-200 bg-blue-50 text-blue-800",
  data: "border-teal-200 bg-teal-50 text-teal-800",
  fix: "border-amber-200 bg-amber-50 text-amber-800",
  deploy: "border-indigo-200 bg-indigo-50 text-indigo-800",
  database: "border-violet-200 bg-violet-50 text-violet-800",
  notes: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export const ROADMAP_UPDATED = raw.updated;

function isTag(value: unknown): value is RoadmapTag {
  return typeof value === "string" && (ROADMAP_TAGS as readonly string[]).includes(value);
}

/** All entries, newest first. Entries on the same date keep their tracker order. */
export const ROADMAP_ENTRIES: RoadmapEntry[] = (Array.isArray(raw.entries) ? raw.entries : [])
  .filter(
    (entry): entry is RoadmapEntry =>
      Boolean(entry) &&
      typeof entry.date === "string" &&
      typeof entry.title === "string" &&
      typeof entry.description === "string" &&
      isTag(entry.tag),
  )
  .map((entry) => ({
    date: entry.date,
    title: entry.title,
    description: entry.description,
    tag: entry.tag,
    ...(Array.isArray(entry.commits) && entry.commits.length > 0
      ? { commits: entry.commits.filter((hash) => typeof hash === "string" && hash.trim()) }
      : {}),
  }))
  .map((entry, index) => ({ entry, index }))
  .sort((a, b) =>
    a.entry.date === b.entry.date ? a.index - b.index : b.entry.date.localeCompare(a.entry.date),
  )
  .map(({ entry }) => entry);

export function roadmapCounts(
  entries: RoadmapEntry[] = ROADMAP_ENTRIES,
): Record<RoadmapFilter, number> {
  const counts: Record<RoadmapFilter, number> = {
    all: entries.length,
    feature: 0,
    data: 0,
    fix: 0,
    deploy: 0,
    database: 0,
    notes: 0,
  };
  for (const entry of entries) counts[entry.tag] += 1;
  return counts;
}

export function filterRoadmapEntries(
  filter: RoadmapFilter,
  entries: RoadmapEntry[] = ROADMAP_ENTRIES,
): RoadmapEntry[] {
  return filter === "all" ? entries : entries.filter((entry) => entry.tag === filter);
}

export function groupRoadmapByDate(
  entries: RoadmapEntry[],
): Array<{ date: string; entries: RoadmapEntry[] }> {
  const groups: Array<{ date: string; entries: RoadmapEntry[] }> = [];
  for (const entry of entries) {
    const last = groups[groups.length - 1];
    if (last && last.date === entry.date) last.entries.push(entry);
    else groups.push({ date: entry.date, entries: [entry] });
  }
  return groups;
}

/** Format an ISO date (YYYY-MM-DD) as "26 December 2026" without local-time drift. */
export function formatRoadmapDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
