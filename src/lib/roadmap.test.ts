import { describe, expect, it } from "vitest";

import raw from "../data/roadmap.json";
import {
  buildRoadmapReleases,
  computeRoadGeometry,
  defaultOpenReleaseId,
  filterRoadmapReleases,
  formatRoadmapDate,
  nextSubNumber,
  nextTopLevelVersion,
  parseRoadmapHash,
  partAnchorId,
  releaseAnchorId,
  resolveRoadStopId,
  ROADMAP_ENTRIES,
  ROADMAP_RELEASES,
  ROADMAP_TAGS,
  roadmapCounts,
  roadmapStopState,
  type RoadmapEntry,
} from "./roadmap";

const fixtureReleases = [
  { version: "0.1", title: "First release", summary: "First build.", date: "2026-01-02" },
  { version: "0.2", title: "Second release", summary: "Subject notes.", date: "2026-02-01" },
];

const fixtureEntries: RoadmapEntry[] = [
  {
    date: "2026-02-01",
    tag: "notes",
    title: "Subject B notes",
    description: "Notes for Subject B.",
    version: "0.2",
    subNumber: 2,
  },
  {
    date: "2026-02-01",
    tag: "fix",
    title: "Deploy fix",
    description: "Fixed a deploy issue.",
    version: "0.2",
    subNumber: 1,
  },
  {
    date: "2026-01-01",
    tag: "feature",
    title: "First build",
    description: "Built the first page.",
    commits: ["abc1234"],
    version: "0.1",
    subNumber: 1,
  },
  {
    date: "2026-01-02",
    tag: "fix",
    title: "Small fix",
    description: "Fixed a small bug.",
    version: "0.1",
    subNumber: 1,
    partTitle: "Build and fixes",
  },
];

const rawEntries = (
  raw as {
    entries: Array<{
      date: string;
      tag: string;
      title: string;
      description: string;
      commits?: string[];
    }>;
  }
).entries;

function signature(entry: {
  date: unknown;
  tag: unknown;
  title: unknown;
  description: unknown;
  commits?: unknown;
}): string {
  return JSON.stringify([
    entry.date,
    entry.tag,
    entry.title,
    entry.description,
    entry.commits ?? [],
  ]);
}

describe("roadmap grouping", () => {
  it("groups tested entries into releases oldest first and numbers parts from 1", () => {
    const releases = buildRoadmapReleases(fixtureEntries, [...fixtureReleases].reverse());

    expect(releases.map((release) => release.id)).toEqual(["v0.1", "v0.2"]);
    expect(releases.map((release) => release.version)).toEqual(["0.1", "0.2"]);
    expect(releases.map((release) => release.partCount)).toEqual([1, 2]);
    expect(releases.map((release) => release.entryCount)).toEqual([2, 2]);
    expect(releases[0].parts[0].id).toBe("v0.1.1");
    expect(releases[0].parts[0].number).toBe("0.1.1");
    expect(releases[0].parts[0].title).toBe("Build and fixes");
    expect(releases[0].parts[0].entries.map((entry) => entry.title)).toEqual([
      "First build",
      "Small fix",
    ]);
    expect(releases[1].parts.map((part) => part.number)).toEqual(["0.2.1", "0.2.2"]);
    expect(releases[1].parts.map((part) => part.title)).toEqual(["Deploy fix", "Subject B notes"]);
  });

  it("sorts numeric versions correctly rather than alphabetically", () => {
    const releases = buildRoadmapReleases(
      [],
      [
        { version: "0.10", title: "Ten", summary: "Ten.", date: "2026-03-01" },
        { version: "0.2", title: "Two", summary: "Two.", date: "2026-02-01" },
        { version: "0.1", title: "One", summary: "One.", date: "2026-01-01" },
      ],
    );
    expect(releases.map((release) => release.version)).toEqual(["0.1", "0.2", "0.10"]);
  });

  it("keeps all 160 tracker entries exactly once with their original data", () => {
    expect(rawEntries).toHaveLength(160);
    expect(ROADMAP_RELEASES).toHaveLength(28);
    expect(ROADMAP_RELEASES.map((release) => release.version)).toEqual(
      Array.from({ length: 28 }, (_, index) => `0.${index + 1}`),
    );
    expect(ROADMAP_RELEASES.map((release) => release.id)).toEqual(
      Array.from({ length: 28 }, (_, index) => `v0.${index + 1}`),
    );

    const grouped = ROADMAP_RELEASES.flatMap((release) =>
      release.parts.flatMap((part) => part.entries),
    );
    expect(grouped).toHaveLength(160);
    expect(ROADMAP_ENTRIES).toHaveLength(160);

    const before = rawEntries.map((entry) => signature(entry)).sort();
    const after = grouped.map((entry) => signature(entry)).sort();
    expect(after).toEqual(before);

    const combined = grouped.map(
      (entry) => `${entry.version}|${entry.subNumber}|${signature(entry)}`,
    );
    expect(new Set(combined).size).toBe(rawEntries.length);
  });

  it("gives every release contiguous sub-numbers and unique anchors", () => {
    const partIds = new Set<string>();
    let totalParts = 0;

    for (const release of ROADMAP_RELEASES) {
      expect(release.parts.length).toBeGreaterThan(0);
      expect(release.partCount).toBe(release.parts.length);
      expect(release.entryCount).toBe(
        release.parts.reduce((total, part) => total + part.entries.length, 0),
      );
      expect(release.parts.map((part) => part.subNumber)).toEqual(
        Array.from({ length: release.parts.length }, (_, index) => index + 1),
      );
      expect(release.id).toBe(releaseAnchorId(release.version));

      for (const part of release.parts) {
        expect(part.id).toBe(partAnchorId(release.version, part.subNumber));
        expect(part.number).toBe(`${release.version}.${part.subNumber}`);
        expect(part.version).toBe(release.version);
        expect(part.title.trim().length).toBeGreaterThan(0);
        expect(partIds.has(part.id)).toBe(false);
        partIds.add(part.id);
        totalParts += 1;
      }
    }

    expect(totalParts).toBe(100);
    expect(ROADMAP_RELEASES.reduce((total, release) => total + release.partCount, 0)).toBe(100);

    for (const entry of ROADMAP_ENTRIES) {
      const release = ROADMAP_RELEASES.find((item) => item.version === entry.version);
      expect(release).toBeDefined();
      const part = release?.parts.find((item) => item.subNumber === entry.subNumber);
      expect(part).toBeDefined();
      expect(part?.entries).toContain(entry);
    }
  });

  it("starts with only the newest release eligible to be open", () => {
    expect(defaultOpenReleaseId()).toBe("v0.28");
    expect(defaultOpenReleaseId(ROADMAP_RELEASES.slice(0, 1))).toBe("v0.1");
    expect(defaultOpenReleaseId([])).toBeNull();
  });

  it("counts every tag from the tracker", () => {
    const counts = roadmapCounts();
    expect(counts.all).toBe(160);
    for (const tag of ROADMAP_TAGS) {
      expect(counts[tag]).toBe(rawEntries.filter((entry) => entry.tag === tag).length);
    }
    expect(ROADMAP_TAGS.reduce((total, tag) => total + counts[tag], 0)).toBe(counts.all);
  });
});

describe("roadmap road helpers", () => {
  it("marks only the newest release as the current point of the road", () => {
    expect(roadmapStopState("v0.28")).toBe("current");
    expect(roadmapStopState("v0.27")).toBe("done");
    expect(roadmapStopState("v0.1")).toBe("done");
    expect(roadmapStopState("v0.1", [])).toBe("done");

    const stops = [{ id: "v0.1" }, { id: "v0.2" }];
    expect(roadmapStopState("v0.2", stops)).toBe("current");
    expect(roadmapStopState("v0.1", stops)).toBe("done");
  });

  it("keeps a visible active stop and otherwise falls back to the newest visible stop", () => {
    const visible = [{ id: "v0.7" }, { id: "v0.14" }];
    expect(resolveRoadStopId("v0.7", visible)).toBe("v0.7");
    expect(resolveRoadStopId("v0.27", visible)).toBe("v0.14");
    expect(resolveRoadStopId(null, visible)).toBe("v0.14");
    expect(resolveRoadStopId("v0.7", [])).toBeNull();
  });

  it("fills the road from the first stop to the active stop", () => {
    expect(
      computeRoadGeometry({ firstCenter: 40, lastCenter: 5021, activeCenter: 2339, single: false }),
    ).toEqual({ top: 40, length: 4981, fill: 2299 });
    expect(
      computeRoadGeometry({ firstCenter: 40, lastCenter: 5021, activeCenter: 5021, single: false }),
    ).toEqual({ top: 40, length: 4981, fill: 4981 });
  });

  it("clamps the fill inside the road when the active node is outside the range", () => {
    expect(
      computeRoadGeometry({ firstCenter: 40, lastCenter: 400, activeCenter: 10, single: false }),
    ).toEqual({ top: 40, length: 360, fill: 0 });
    expect(
      computeRoadGeometry({ firstCenter: 40, lastCenter: 400, activeCenter: 900, single: false }),
    ).toEqual({ top: 40, length: 360, fill: 360 });
    expect(
      computeRoadGeometry({ firstCenter: 40, lastCenter: 400, activeCenter: null, single: false }),
    ).toEqual({ top: 40, length: 360, fill: 0 });
  });

  it("draws a short centered road stub when search leaves one stop", () => {
    expect(
      computeRoadGeometry({ firstCenter: 36, lastCenter: 36, activeCenter: 36, single: true }),
    ).toEqual({ top: 10, length: 52, fill: 26 });
    expect(
      computeRoadGeometry({ firstCenter: 18, lastCenter: 18, activeCenter: 18, single: true }),
    ).toEqual({ top: 4, length: 40, fill: 14 });
  });
});

describe("roadmap numbering helpers", () => {
  it("gives a new milestone the next top-level number", () => {
    expect(nextTopLevelVersion()).toBe("0.29");
    expect(nextTopLevelVersion([])).toBe("0.1");
    expect(nextTopLevelVersion([{ version: "0.9" }, { version: "0.10" }])).toBe("0.11");
  });

  it("gives a new subject set under an open release the next sub-number", () => {
    expect(nextSubNumber("0.28")).toBe(4);
    expect(nextSubNumber("0.27")).toBe(4);
    expect(nextSubNumber("0.25")).toBe(3);
    expect(nextSubNumber("0.1")).toBe(3);
    expect(nextSubNumber("0.99")).toBe(1);
    expect(nextSubNumber("0.2", fixtureEntries)).toBe(3);
    expect(nextSubNumber("0.1", fixtureEntries)).toBe(2);
  });

  it("formats dates without local-time drift", () => {
    expect(formatRoadmapDate("2026-12-27")).toBe("27 December 2026");
    expect(formatRoadmapDate("2025-01-01")).toBe("1 January 2025");
  });
});

describe("roadmap anchors", () => {
  it("builds release and sub-item anchor ids", () => {
    expect(releaseAnchorId("0.7")).toBe("v0.7");
    expect(partAnchorId("0.7", 1)).toBe("v0.7.1");
    expect(partAnchorId("0.10", 3)).toBe("v0.10.3");
  });

  it("resolves valid release and sub-item hashes", () => {
    expect(parseRoadmapHash("#v0.7")).toMatchObject({ releaseId: "v0.7", version: "0.7" });
    expect(parseRoadmapHash("#v0.7.1")).toMatchObject({
      releaseId: "v0.7",
      version: "0.7",
      partId: "v0.7.1",
      subNumber: 1,
    });
    expect(parseRoadmapHash("#v0.10.3")).toMatchObject({
      releaseId: "v0.10",
      version: "0.10",
      partId: "v0.10.3",
      subNumber: 3,
    });
    expect(parseRoadmapHash("#v0.25.2")).toMatchObject({
      releaseId: "v0.25",
      partId: "v0.25.2",
      subNumber: 2,
    });
    expect(parseRoadmapHash("#v0.27.3")).toMatchObject({
      releaseId: "v0.27",
      partId: "v0.27.3",
      subNumber: 3,
    });
    expect(parseRoadmapHash("#v0.28.3")).toMatchObject({
      releaseId: "v0.28",
      partId: "v0.28.3",
      subNumber: 3,
    });
    expect(parseRoadmapHash("v0.13")).toMatchObject({ releaseId: "v0.13" });
  });

  it("rejects unknown or malformed hashes", () => {
    expect(parseRoadmapHash("")).toBeNull();
    expect(parseRoadmapHash("#v0.99")).toBeNull();
    expect(parseRoadmapHash("#v0.7.99")).toBeNull();
    expect(parseRoadmapHash("#roadmap")).toBeNull();
  });
});

describe("roadmap filtering and search inside sub-items", () => {
  it("filters by tag inside sub-items and opens only matching parts", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "notes");
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((release) => release.parts.length > 0)).toBe(true);

    for (const release of filtered) {
      for (const part of release.parts) {
        expect(part.entries.length).toBeGreaterThan(0);
        expect(part.entries.every((entry) => entry.tag === "notes")).toBe(true);
      }
    }

    const totalNotes = filtered.reduce((total, release) => total + release.entryCount, 0);
    expect(totalNotes).toBe(roadmapCounts().notes);
    expect(filtered.some((release) => release.id === "v0.13")).toBe(true);
  });

  it("matches a sub-item when the matching entry is inside it", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "all", "inequality");
    expect(filtered.map((release) => release.id)).toEqual(["v0.14"]);
    expect(filtered[0].parts.map((part) => part.id)).toEqual(["v0.14.4"]);
    expect(filtered[0].parts[0].entries.some((entry) => entry.title.includes("inequality"))).toBe(
      true,
    );
    expect(
      filtered[0].parts[0].entries.every((entry) => signature(entry).includes("inequality")),
    ).toBe(true);
  });

  it("searches case-insensitively across sub-item titles and entries", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "all", "j309");
    expect(filtered.map((release) => release.id)).toEqual(["v0.25"]);
    expect(filtered[0].parts.map((part) => part.id)).toEqual(["v0.25.2"]);

    const fission = filterRoadmapReleases(ROADMAP_RELEASES, "all", "TWENTY FIRST CENTURY");
    expect(fission.map((release) => release.id)).toContain("v0.13");
    const biology = fission.find((release) => release.id === "v0.13");
    expect(biology?.parts.map((part) => part.id)).toContain("v0.13.4");
  });

  it("combines a type filter with a search query", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "deploy", "Physics");
    expect(filtered.map((release) => release.id)).toEqual(["v0.11"]);
    expect(filtered[0].parts.map((part) => part.id)).toEqual(["v0.11.3"]);
    expect(filtered[0].partCount).toBe(1);
    expect(filtered[0].entryCount).toBe(1);
    expect(filtered[0].parts[0].entries[0].tag).toBe("deploy");
  });

  it("returns every part when only a release title matches", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "all", "Study tools");
    expect(filtered.map((release) => release.id)).toEqual(["v0.10"]);
    expect(filtered[0].parts).toHaveLength(5);
  });

  it("prunes entries to real matches even when the release title also matches", () => {
    const release = filterRoadmapReleases(ROADMAP_RELEASES, "all", "Physics").find(
      (item) => item.id === "v0.11",
    );
    const source = ROADMAP_RELEASES.find((item) => item.id === "v0.11");
    expect(source?.entryCount).toBe(9);
    expect(release?.entryCount).toBe(6);
    expect(release?.parts).toHaveLength(4);
    for (const part of release?.parts ?? []) {
      expect(part.entries.length).toBeLessThanOrEqual(
        source?.parts.find((item) => item.id === part.id)?.entries.length ?? 0,
      );
      for (const entry of part.entries) {
        expect(signature(entry).toLowerCase()).toContain("physics");
      }
    }
  });

  it("keeps a whole sub-item when only its title matches", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "all", "Foundation and Higher");
    const maths = filtered.find((release) => release.id === "v0.14");
    expect(maths?.parts.map((part) => part.id)).toEqual(
      expect.arrayContaining(["v0.14.1", "v0.14.2", "v0.14.3"]),
    );
    expect(maths?.parts.every((part) => part.title.includes("Foundation and Higher"))).toBe(true);
  });

  it("returns no releases when nothing matches", () => {
    expect(filterRoadmapReleases(ROADMAP_RELEASES, "all", "no-such-roadmap-topic-xyz")).toEqual([]);
    expect(filterRoadmapReleases(ROADMAP_RELEASES, "deploy", "inequality")).toEqual([]);
  });

  it("does not mutate the source release data when filtering", () => {
    const before = JSON.stringify(ROADMAP_RELEASES);
    filterRoadmapReleases(ROADMAP_RELEASES, "notes", "Physics");
    filterRoadmapReleases(ROADMAP_RELEASES, "all", "inequality");
    expect(JSON.stringify(ROADMAP_RELEASES)).toBe(before);
  });
});
