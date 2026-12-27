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
  version: string;
  subNumber: number;
  partTitle?: string;
};

export type RoadmapReleaseInfo = {
  version: string;
  title: string;
  summary: string;
  date: string;
  /** A planned stop has no subject sets or updates yet. */
  status?: "planned";
  /** Notes groups list subject sets (with their boards and notes) as sub-items. */
  subjectGroups?: boolean;
};

export type RoadmapPart = {
  /** Anchor id, for example "v0.7.1". */
  id: string;
  version: string;
  subNumber: number;
  /** Display number, for example "0.7.1". */
  number: string;
  title: string;
  date: string;
  tags: RoadmapTag[];
  entries: RoadmapEntry[];
};

export type RoadmapRelease = RoadmapReleaseInfo & {
  /** Anchor id, for example "v0.7". */
  id: string;
  parts: RoadmapPart[];
  entryCount: number;
  partCount: number;
};

export type RoadmapAnchorTarget = {
  releaseId: string;
  version: string;
  partId?: string;
  subNumber?: number;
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

export const ROADMAP_UPDATED = typeof raw.updated === "string" ? raw.updated : "";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTag(value: unknown): value is RoadmapTag {
  return typeof value === "string" && (ROADMAP_TAGS as readonly string[]).includes(value);
}

/** Parse a dotted numeric version such as "0.7" or "0.7.1". */
export function parseRoadmapVersion(value: string): number[] | null {
  if (!/^\d+(?:\.\d+)*$/.test(value)) return null;
  return value.split(".").map(Number);
}

/** Compare versions numerically so 0.10 comes after 0.9. */
export function compareRoadmapVersions(a: string, b: string): number {
  const left = parseRoadmapVersion(a) ?? [];
  const right = parseRoadmapVersion(b) ?? [];
  const length = Math.max(left.length, right.length);
  for (let index = 0; index < length; index += 1) {
    const difference = (left[index] ?? 0) - (right[index] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}

function isTopLevelVersion(value: string): boolean {
  const parsed = parseRoadmapVersion(value);
  return parsed !== null && parsed.length === 2;
}

export function releaseAnchorId(version: string): string {
  return `v${version}`;
}

export function partAnchorId(version: string, subNumber: number): string {
  return `v${version}.${subNumber}`;
}

function normaliseEntry(value: unknown): RoadmapEntry | null {
  if (!isRecord(value)) return null;
  const { date, title, description, tag, commits, version, subNumber, partTitle } = value;
  if (
    typeof date !== "string" ||
    typeof title !== "string" ||
    typeof description !== "string" ||
    !isTag(tag) ||
    typeof version !== "string" ||
    !isTopLevelVersion(version) ||
    typeof subNumber !== "number" ||
    !Number.isInteger(subNumber) ||
    subNumber < 1
  ) {
    return null;
  }
  const cleanCommits = Array.isArray(commits)
    ? commits.filter((hash): hash is string => typeof hash === "string" && hash.trim().length > 0)
    : [];
  return {
    date,
    title,
    description,
    tag,
    ...(cleanCommits.length > 0 ? { commits: cleanCommits } : {}),
    version,
    subNumber,
    ...(typeof partTitle === "string" && partTitle.trim().length > 0
      ? { partTitle: partTitle.trim() }
      : {}),
  };
}

function normaliseReleaseInfo(value: unknown): RoadmapReleaseInfo | null {
  if (!isRecord(value)) return null;
  const { version, title, summary, date, status, subjectGroups } = value;
  if (
    typeof version !== "string" ||
    !isTopLevelVersion(version) ||
    typeof title !== "string" ||
    typeof summary !== "string" ||
    typeof date !== "string" ||
    (status !== undefined && status !== "planned") ||
    (subjectGroups !== undefined && typeof subjectGroups !== "boolean")
  ) {
    return null;
  }
  return {
    version,
    title,
    summary,
    date,
    ...(status === "planned" ? { status: "planned" as const } : {}),
    ...(subjectGroups === true ? { subjectGroups: true } : {}),
  };
}

function entrySearchText(entry: RoadmapEntry): string {
  return [
    entry.title,
    entry.description,
    entry.tag,
    ROADMAP_TAG_LABELS[entry.tag],
    entry.date,
    entry.commits?.join(" ") ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

/**
 * Turn the tracker's flat entries into releases and numbered sub-items.
 * Releases sort oldest first (0.1, 0.2, ...); parts sort by sub-number.
 */
export function buildRoadmapReleases(
  rawEntries: unknown = raw.entries,
  rawReleases: unknown = raw.releases,
): RoadmapRelease[] {
  const releaseInfo = (Array.isArray(rawReleases) ? rawReleases : [])
    .map(normaliseReleaseInfo)
    .filter((release): release is RoadmapReleaseInfo => release !== null)
    .sort((a, b) => compareRoadmapVersions(a.version, b.version));
  if (releaseInfo.length === 0) return [];

  const knownVersions = new Set(releaseInfo.map((release) => release.version));
  const entriesByVersion = new Map<string, Array<{ entry: RoadmapEntry; order: number }>>();
  (Array.isArray(rawEntries) ? rawEntries : []).forEach((value, order) => {
    const entry = normaliseEntry(value);
    if (!entry || !knownVersions.has(entry.version)) return;
    const list = entriesByVersion.get(entry.version) ?? [];
    list.push({ entry, order });
    entriesByVersion.set(entry.version, list);
  });

  return releaseInfo.map((info) => {
    const releaseEntries = (entriesByVersion.get(info.version) ?? [])
      .slice()
      .sort((a, b) => {
        const byDate = a.entry.date.localeCompare(b.entry.date);
        // The tracker stores newest entries first; reverse ties so details read oldest first.
        return byDate !== 0 ? byDate : b.order - a.order;
      })
      .map(({ entry }) => entry);

    const entriesBySub = new Map<number, RoadmapEntry[]>();
    for (const entry of releaseEntries) {
      const list = entriesBySub.get(entry.subNumber) ?? [];
      list.push(entry);
      entriesBySub.set(entry.subNumber, list);
    }

    const parts: RoadmapPart[] = [...entriesBySub.entries()]
      .sort(([left], [right]) => left - right)
      .map(([subNumber, entries]) => {
        const title = entries.find((entry) => entry.partTitle)?.partTitle ?? entries[0].title;
        const number = `${info.version}.${subNumber}`;
        const id = partAnchorId(info.version, subNumber);
        const tags = ROADMAP_TAGS.filter((tag) => entries.some((entry) => entry.tag === tag));
        return {
          id,
          version: info.version,
          subNumber,
          number,
          title,
          date: entries[entries.length - 1]?.date ?? info.date,
          tags,
          entries,
        };
      });

    return {
      ...info,
      id: releaseAnchorId(info.version),
      parts,
      entryCount: parts.reduce((total, part) => total + part.entries.length, 0),
      partCount: parts.length,
    };
  });
}

export const ROADMAP_RELEASES: RoadmapRelease[] = buildRoadmapReleases(raw.entries, raw.releases);

/** All entries, newest first. Used for counts and numbering helpers. */
export const ROADMAP_ENTRIES: RoadmapEntry[] = ROADMAP_RELEASES.flatMap((release) =>
  release.parts.flatMap((part) => part.entries),
).sort((a, b) => {
  const byDate = b.date.localeCompare(a.date);
  if (byDate !== 0) return byDate;
  const byVersion = compareRoadmapVersions(a.version, b.version);
  return byVersion !== 0 ? byVersion : a.subNumber - b.subNumber;
});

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

function filterPartEntries(part: RoadmapPart, entries: RoadmapEntry[]): RoadmapPart {
  if (entries.length === part.entries.length) return part;
  return {
    ...part,
    entries,
    date: entries[entries.length - 1]?.date ?? part.date,
    tags: ROADMAP_TAGS.filter((tag) => entries.some((entry) => entry.tag === tag)),
  };
}

/**
 * Filter releases by type and/or text. Matching looks inside sub-items.
 * Returns releases with only matching parts and entries; releases with no
 * match are dropped.
 */
export function filterRoadmapReleases(
  releases: RoadmapRelease[] = ROADMAP_RELEASES,
  filter: RoadmapFilter = "all",
  query = "",
): RoadmapRelease[] {
  const needle = query.trim().toLowerCase();
  if (filter === "all" && !needle) return releases.slice();

  const result: RoadmapRelease[] = [];
  for (const release of releases) {
    const releaseMetadata = [release.version, release.title, release.summary]
      .join(" ")
      .toLowerCase();
    const releaseMatches =
      needle.length > 0 &&
      releaseMetadata.includes(needle) &&
      (filter === "all" || release.status === "planned");

    const parts: RoadmapPart[] = [];
    for (const part of release.parts) {
      const partTitleMatches = needle.length > 0 && part.title.toLowerCase().includes(needle);
      const matchingEntries = part.entries.filter((entry) => {
        if (filter !== "all" && entry.tag !== filter) return false;
        return !needle || partTitleMatches || entrySearchText(entry).includes(needle);
      });
      if (matchingEntries.length > 0) {
        parts.push(filterPartEntries(part, matchingEntries));
        continue;
      }
      if (filter === "all" && partTitleMatches) {
        parts.push(part);
      }
    }
    if (parts.length === 0) {
      // A release title or summary match still opens the whole release when no child matches.
      if (releaseMatches) result.push(release);
      continue;
    }
    result.push({
      ...release,
      parts,
      partCount: parts.length,
      entryCount: parts.reduce((total, part) => total + part.entries.length, 0),
    });
  }
  return result;
}

type RoadmapStopLike = Pick<RoadmapRelease, "id"> & Pick<Partial<RoadmapReleaseInfo>, "status">;

/** The newest shipped release is the current point of the road; planned stops do not count. */
export function currentRoadmapReleaseId(
  releases: RoadmapStopLike[] = ROADMAP_RELEASES,
): string | null {
  const shipped = releases.filter((release) => release.status !== "planned");
  return shipped.length > 0 ? shipped[shipped.length - 1].id : null;
}

/** The current point is the stop allowed to start open on first load. */
export function defaultOpenReleaseId(
  releases: RoadmapStopLike[] = ROADMAP_RELEASES,
): string | null {
  return currentRoadmapReleaseId(releases);
}

export type RoadmapStopState = "done" | "current" | "planned";

/** A planned stop is not started; the newest shipped stop is current; older stops are done. */
export function roadmapStopState(
  releaseId: string,
  releases: RoadmapStopLike[] = ROADMAP_RELEASES,
): RoadmapStopState {
  const release = releases.find((item) => item.id === releaseId);
  if (release?.status === "planned") return "planned";
  return releaseId === currentRoadmapReleaseId(releases) ? "current" : "done";
}

/** Keep the chosen stop if it is visible; otherwise use the current stop, then the newest visible stop. */
export function resolveRoadStopId(
  activeStopId: string | null,
  visibleReleases: RoadmapStopLike[],
  currentReleaseId: string | null = currentRoadmapReleaseId(),
): string | null {
  if (visibleReleases.some((release) => release.id === activeStopId)) return activeStopId;
  if (visibleReleases.some((release) => release.id === currentReleaseId)) return currentReleaseId;
  return visibleReleases.length > 0 ? visibleReleases[visibleReleases.length - 1].id : null;
}

export type RoadGeometry = {
  top: number;
  length: number;
  fill: number;
};

export type RoadGeometryInput = {
  /** Distance from the road top to the first visible node centre, in px. */
  firstCenter: number;
  /** Distance from the road top to the last visible node centre, in px. */
  lastCenter: number;
  /** Distance from the road top to the active node centre, in px. */
  activeCenter: number | null;
  /** True when only one stop is visible, so the road becomes a short stub. */
  single: boolean;
};

/** Measure the road rail and its fill up to the active stop. */
export function computeRoadGeometry({
  firstCenter,
  lastCenter,
  activeCenter,
  single,
}: RoadGeometryInput): RoadGeometry {
  const top = single ? Math.max(firstCenter - 26, 4) : firstCenter;
  const end = single ? firstCenter + 26 : lastCenter;
  const length = Math.max(end - top, 0);
  const fill = activeCenter === null ? 0 : Math.min(Math.max(activeCenter - top, 0), length);
  return { top: Math.round(top), length: Math.round(length), fill: Math.round(fill) };
}

/** Resolve "#v0.7" or "#v0.7.1" to an existing release or part. */
export function parseRoadmapHash(
  hash: string,
  releases: RoadmapRelease[] = ROADMAP_RELEASES,
): RoadmapAnchorTarget | null {
  let clean = String(hash).trim();
  if (clean.startsWith("#")) clean = clean.slice(1);
  if (!clean.startsWith("v")) return null;
  for (const release of releases) {
    if (release.id === clean) {
      return { releaseId: release.id, version: release.version };
    }
    for (const part of release.parts) {
      if (part.id === clean) {
        return {
          releaseId: release.id,
          version: release.version,
          partId: part.id,
          subNumber: part.subNumber,
        };
      }
    }
  }
  return null;
}

/** Next top-level version. A new milestone always opens a new top-level version. */
export function nextTopLevelVersion(
  releases: Array<Pick<RoadmapReleaseInfo, "version">> = ROADMAP_RELEASES,
): string {
  let highestMinor = 0;
  for (const release of releases) {
    const parsed = parseRoadmapVersion(release.version);
    if (parsed && parsed.length === 2 && parsed[0] === 0) {
      highestMinor = Math.max(highestMinor, parsed[1]);
    }
  }
  return `0.${highestMinor + 1}`;
}

/** Next sub-number inside a release. A new subject set uses the open release. */
export function nextSubNumber(version: string, entries: RoadmapEntry[] = ROADMAP_ENTRIES): number {
  const used = entries.filter((entry) => entry.version === version).map((entry) => entry.subNumber);
  return used.length > 0 ? Math.max(...used) + 1 : 1;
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
