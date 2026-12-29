import { describe, expect, it } from "vitest";

import raw from "../data/roadmap.json";
import {
  buildRoadmapReleases,
  computeRoadGeometry,
  currentRoadmapReleaseId,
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

  it("keeps all 213 tracker entries exactly once with their original data", () => {
    expect(rawEntries).toHaveLength(213);
    expect(ROADMAP_RELEASES).toHaveLength(15);
    expect(ROADMAP_RELEASES.map((release) => release.version)).toEqual(
      Array.from({ length: 15 }, (_, index) => `0.${index + 1}`),
    );
    expect(ROADMAP_RELEASES.map((release) => release.id)).toEqual(
      Array.from({ length: 15 }, (_, index) => `v0.${index + 1}`),
    );

    const grouped = ROADMAP_RELEASES.flatMap((release) =>
      release.parts.flatMap((part) => part.entries),
    );
    expect(grouped).toHaveLength(213);
    expect(ROADMAP_ENTRIES).toHaveLength(213);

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
      if (release.status === "planned") {
        expect(release.parts).toHaveLength(0);
        expect(release.partCount).toBe(0);
        expect(release.entryCount).toBe(0);
        expect(release.id).toBe(releaseAnchorId(release.version));
        continue;
      }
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
        if (release.subjectGroups) {
          expect(part.entries.every((entry) => entry.partTitle === part.title)).toBe(true);
        }
        expect(partIds.has(part.id)).toBe(false);
        partIds.add(part.id);
        totalParts += 1;
      }
    }

    expect(totalParts).toBe(87);
    expect(ROADMAP_RELEASES.reduce((total, release) => total + release.partCount, 0)).toBe(87);

    for (const entry of ROADMAP_ENTRIES) {
      const release = ROADMAP_RELEASES.find((item) => item.version === entry.version);
      expect(release).toBeDefined();
      const part = release?.parts.find((item) => item.subNumber === entry.subNumber);
      expect(part).toBeDefined();
      expect(part?.entries).toContain(entry);
    }
  });

  it("starts with only the current shipped stop eligible to be open", () => {
    expect(currentRoadmapReleaseId()).toBe("v0.15");
    expect(defaultOpenReleaseId()).toBe("v0.15");
    expect(defaultOpenReleaseId(ROADMAP_RELEASES.slice(0, 1))).toBe("v0.1");
    expect(defaultOpenReleaseId([])).toBeNull();
    const withPlanned = [
      { id: "v0.1" },
      { id: "v0.2" },
      { id: "v0.3", status: "planned" as const },
    ];
    expect(defaultOpenReleaseId(withPlanned)).toBe("v0.2");
    expect(defaultOpenReleaseId([{ id: "v0.3", status: "planned" as const }])).toBeNull();
  });

  it("counts every tag from the tracker", () => {
    const counts = roadmapCounts();
    expect(counts.all).toBe(213);
    for (const tag of ROADMAP_TAGS) {
      expect(counts[tag]).toBe(rawEntries.filter((entry) => entry.tag === tag).length);
    }
    expect(ROADMAP_TAGS.reduce((total, tag) => total + counts[tag], 0)).toBe(counts.all);
  });
});

describe("roadmap road helpers", () => {
  it("marks the current shipped stop, done stops and planned fixture stops", () => {
    expect(roadmapStopState("v0.15")).toBe("current");
    expect(roadmapStopState("v0.14")).toBe("done");
    expect(roadmapStopState("v0.13")).toBe("done");
    expect(roadmapStopState("v0.1")).toBe("done");
    expect(roadmapStopState("v0.1", [])).toBe("done");

    const stops = [{ id: "v0.1" }, { id: "v0.2" }, { id: "v0.3", status: "planned" as const }];
    expect(roadmapStopState("v0.2", stops)).toBe("current");
    expect(roadmapStopState("v0.3", stops)).toBe("planned");
    expect(roadmapStopState("v0.1", stops)).toBe("done");
  });

  it("keeps a visible active stop and otherwise falls back to the current stop", () => {
    const visible = [{ id: "v0.7" }, { id: "v0.14" }];
    expect(resolveRoadStopId("v0.7", visible)).toBe("v0.7");
    expect(resolveRoadStopId("v0.27", visible)).toBe("v0.14");
    expect(resolveRoadStopId(null, visible)).toBe("v0.14");
    expect(resolveRoadStopId("v0.7", [])).toBeNull();

    const plannedOnly = [{ id: "v0.15", status: "planned" as const }];
    expect(resolveRoadStopId(null, plannedOnly)).toBe("v0.15");
    expect(resolveRoadStopId("v0.15", [{ id: "v0.14" }, ...plannedOnly])).toBe("v0.15");
    expect(
      resolveRoadStopId(null, [{ id: "v0.11" }, { id: "v0.15", status: "planned" as const }]),
    ).toBe("v0.15");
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
    expect(nextTopLevelVersion()).toBe("0.16");
    expect(nextTopLevelVersion([])).toBe("0.1");
    expect(nextTopLevelVersion([{ version: "0.9" }, { version: "0.10" }])).toBe("0.11");
  });

  it("gives a new subject set inside a notes group the next sub-number", () => {
    expect(nextSubNumber("0.11")).toBe(8);
    expect(nextSubNumber("0.12")).toBe(5);
    expect(nextSubNumber("0.13")).toBe(7);
    expect(nextSubNumber("0.14")).toBe(21);
    expect(nextSubNumber("0.15")).toBe(17);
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

  it("resolves valid stop and subject hashes", () => {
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
    expect(parseRoadmapHash("#v0.11.4")).toMatchObject({
      releaseId: "v0.11",
      partId: "v0.11.4",
      subNumber: 4,
    });
    expect(parseRoadmapHash("#v0.11.7")).toMatchObject({
      releaseId: "v0.11",
      partId: "v0.11.7",
      subNumber: 7,
    });
    expect(parseRoadmapHash("#v0.12.3")).toMatchObject({
      releaseId: "v0.12",
      partId: "v0.12.3",
      subNumber: 3,
    });
    expect(parseRoadmapHash("#v0.13.4")).toMatchObject({
      releaseId: "v0.13",
      partId: "v0.13.4",
      subNumber: 4,
    });
    expect(parseRoadmapHash("#v0.13.6")).toMatchObject({
      releaseId: "v0.13",
      partId: "v0.13.6",
      subNumber: 6,
    });
    expect(parseRoadmapHash("#v0.14.7")).toMatchObject({
      releaseId: "v0.14",
      partId: "v0.14.7",
      subNumber: 7,
    });
    expect(parseRoadmapHash("#v0.15")).toMatchObject({ releaseId: "v0.15", version: "0.15" });
    expect(parseRoadmapHash("#v0.15.1")).toMatchObject({
      releaseId: "v0.15",
      partId: "v0.15.1",
      subNumber: 1,
    });
    expect(parseRoadmapHash("v0.13")).toMatchObject({ releaseId: "v0.13" });
  });

  it("rejects unknown or malformed hashes", () => {
    expect(parseRoadmapHash("")).toBeNull();
    expect(parseRoadmapHash("#v0.99")).toBeNull();
    expect(parseRoadmapHash("#v0.7.99")).toBeNull();
    expect(parseRoadmapHash("#v0.15.17")).toBeNull();
    expect(parseRoadmapHash("#v0.28.1")).toBeNull();
    expect(parseRoadmapHash("#roadmap")).toBeNull();
  });
});

describe("GCSE notes grouping", () => {
  const stop = (version: string) => ROADMAP_RELEASES.find((release) => release.version === version);

  it("keeps the earlier non-notes releases 0.1 to 0.10 unchanged", () => {
    const earlier = ROADMAP_RELEASES.slice(0, 10);
    expect(earlier.map((release) => release.title)).toEqual([
      "Project template and first working explorer",
      "Authentication, admin panel and database",
      "Homepage, accounts and Google Docs notes",
      "Platform cleanup, courses dashboard and boundary audit",
      "Security hardening, static pages and rebuild plans",
      "June 2026 grade boundaries verified across boards",
      "Site redesign, qualification hubs and A-Level papers",
      "GCSE past-paper library and mock trackers",
      "Past-paper library rebuild and coverage audits",
      "Study tools: planner, topic tags and mock tracker",
    ]);
    expect(earlier.reduce((total, release) => total + release.entryCount, 0)).toBe(73);
    expect(earlier.reduce((total, release) => total + release.partCount, 0)).toBe(34);
    expect(earlier.some((release) => release.status === "planned")).toBe(false);
    expect(earlier.some((release) => release.subjectGroups)).toBe(false);
  });

  it("groups GCSE Core notes into Maths, Biology, Chemistry, Physics, English, the notes platform and Statistics", () => {
    const core = stop("0.11");
    expect(core).toMatchObject({ title: "GCSE Core notes", subjectGroups: true });
    expect(core?.parts.map((part) => part.title)).toEqual([
      "Maths",
      "Biology",
      "Chemistry",
      "Physics",
      "English",
      "Notes platform",
      "Statistics",
    ]);
    expect(core?.parts.map((part) => part.entries.length)).toEqual([8, 4, 2, 4, 7, 8, 6]);
    expect(core?.parts[6].id).toBe("v0.11.7");
    expect(core?.parts[6].entries.map((entry) => entry.title)).toEqual([
      "GCSE Statistics notes: AQA (8382)",
      "GCSE Statistics notes: Edexcel (1ST0)",
      "GCSE Statistics notes: CCEA (2260)",
      "GCSE Statistics notes: OCR (not offered)",
      "GCSE Statistics notes: WJEC (not offered)",
      "GCSE Statistics notes: Eduqas (not offered)",
    ]);
    expect(core?.parts[0].entries.map((entry) => entry.title)).toEqual([
      "GCSE Maths notes: AQA Foundation (8300)",
      "GCSE Maths notes: AQA Higher (8300)",
      "GCSE Maths notes: Edexcel Foundation (1MA1)",
      "GCSE Maths notes: Edexcel Higher (1MA1)",
      "GCSE Maths notes: OCR Foundation (J560)",
      "GCSE Maths notes: OCR Higher (J560)",
      "GCSE Maths notes: KaTeX inequality fix",
      "GCSE Maths notes: OCR Higher diagram corrections",
    ]);
    expect(
      core?.parts[0].entries
        .slice(0, 6)
        .every(
          (entry) =>
            entry.title.includes("AQA") ||
            entry.title.includes("Edexcel") ||
            entry.title.includes("OCR"),
        ),
    ).toBe(true);
    expect(
      core?.parts[3].entries.some(
        (entry) => entry.title === "GCSE Physics notes completed for AQA, Edexcel and OCR",
      ),
    ).toBe(true);
    expect(core?.parts[4].entries.some((entry) => entry.title.includes("English Language"))).toBe(
      true,
    );
    expect(core?.parts[4].entries.some((entry) => entry.title.includes("English Literature"))).toBe(
      true,
    );
  });

  it("groups GCSE Languages notes by language with every board inside", () => {
    const languages = stop("0.12");
    expect(languages).toMatchObject({ title: "GCSE Languages notes", subjectGroups: true });
    expect(languages?.parts.map((part) => part.title)).toEqual([
      "French",
      "Spanish",
      "German",
      "Other modern and community languages",
    ]);
    expect(languages?.parts.map((part) => part.entries.length)).toEqual([4, 4, 4, 3]);
    for (const part of languages?.parts.slice(0, 3) ?? []) {
      expect(part.entries.some((entry) => entry.title.includes("AQA"))).toBe(true);
      expect(part.entries.some((entry) => entry.title.includes("Edexcel"))).toBe(true);
      expect(part.entries.some((entry) => entry.title.includes("Foundation"))).toBe(true);
      expect(part.entries.some((entry) => entry.title.includes("Higher"))).toBe(true);
    }
    const community = languages?.parts[3];
    expect(community?.entries).toHaveLength(3);
    const edexcelCommunity = community?.entries.filter((entry) =>
      entry.title.includes("Edexcel"),
    );
    expect(edexcelCommunity).toHaveLength(2);
    const edexcelFirstSix = edexcelCommunity?.find((entry) => entry.description.includes("132"));
    const edexcelFinalFive = edexcelCommunity?.find((entry) => entry.description.includes("110"));
    const aqaCommunity = community?.entries.find((entry) => entry.title.includes("AQA"));
    expect(edexcelFirstSix?.title).toContain("Foundation and Higher");
    expect(edexcelFirstSix?.description).toContain("Persian");
    expect(edexcelFinalFive?.title).toContain("Foundation and Higher");
    expect(edexcelFinalFive?.title).toContain("group complete");
    expect(edexcelFinalFive?.description).toContain("Persian");
    expect(edexcelFinalFive?.description).toContain("Portuguese");
    expect(edexcelFinalFive?.description).toContain("Turkish");
    expect(edexcelFinalFive?.description).toContain("Urdu");
    expect(edexcelFinalFive?.description).toContain("242");
    expect(aqaCommunity?.title).toContain("Foundation and Higher");
    expect(aqaCommunity?.description).toContain("Edexcel");
  });

  it("groups GCSE Humanities notes into History, Geography, Religious Studies, Sociology, Business and Media Studies", () => {
    const humanities = stop("0.13");
    expect(humanities).toMatchObject({ title: "GCSE Humanities notes", subjectGroups: true });
    expect(humanities?.parts.map((part) => part.title)).toEqual([
      "History",
      "Geography",
      "Religious Studies",
      "Sociology",
      "Business",
      "Media Studies",
    ]);
    expect(humanities?.parts.map((part) => part.entries.length)).toEqual([4, 5, 6, 3, 3, 6]);
    const sociology = humanities?.parts.find((part) => part.title === "Sociology");
    expect(sociology?.id).toBe("v0.13.4");
    expect(sociology?.entries.map((entry) => entry.title)).toEqual([
      "GCSE Sociology notes: AQA (8192)",
      "GCSE Sociology notes: Edexcel (1SC0 is Combined Science)",
      "GCSE Sociology notes: OCR (J695 not current; J696 withdrawn)",
    ]);
    const media = humanities?.parts.find((part) => part.title === "Media Studies");
    expect(media?.id).toBe("v0.13.6");
    expect(media?.entries.map((entry) => entry.title)).toEqual([
      "GCSE Media Studies notes: AQA (8572)",
      "GCSE Media Studies notes: OCR (J200)",
      "GCSE Media Studies notes: Eduqas (C680)",
      "GCSE Media Studies notes: WJEC (3680QS; final cohort)",
      "GCSE Media Studies notes: Edexcel (not offered; 1BS0 is Business)",
      "GCSE Media Studies notes: CCEA (not offered; Moving Image Arts 5350)",
    ]);
  });

  it("groups GCSE Extras notes into Art, D&T, Food, Drama, Music, PE, Computer Science, Psychology, Citizenship Studies, Latin, Economics, Dance, Engineering, Ancient History, Classical Civilisation, Classical Greek, Astronomy, Biblical Hebrew, English Language 2.0 and Physics B", () => {
    const extras = stop("0.14");
    expect(extras).toMatchObject({ title: "GCSE Extras notes", subjectGroups: true });
    expect(extras?.parts.map((part) => part.title)).toEqual([
      "Art and Design",
      "Design and Technology",
      "Food Preparation and Nutrition",
      "Drama",
      "Music",
      "Physical Education",
      "Computer Science",
      "Psychology",
      "Citizenship Studies",
      "Latin",
      "Economics",
      "Dance",
      "Engineering",
      "Ancient History",
      "Classical Civilisation",
      "Classical Greek",
      "Astronomy",
      "Biblical Hebrew",
      "English Language 2.0",
      "Physics B (Twenty First Century Science)",
    ]);
    expect(extras?.parts.map((part) => part.entries.length)).toEqual([
      3, 3, 2, 3, 3, 4, 3, 3, 3, 1, 2, 2, 3, 1, 2, 1, 1, 1, 1, 1,
    ]);
    expect(extras?.parts[6].entries.map((entry) => entry.title)).toEqual([
      "GCSE Computer Science notes: AQA (8525)",
      "GCSE Computer Science notes: Edexcel (1CP2)",
      "GCSE Computer Science notes: OCR (J277)",
    ]);
    expect(extras?.parts[7].entries.map((entry) => entry.title)).toEqual([
      "GCSE Psychology notes: AQA (8182)",
      "GCSE Psychology notes: Edexcel (1PS0)",
      "GCSE Psychology notes: OCR (J203)",
    ]);
    expect(extras?.parts[8].entries.map((entry) => entry.title)).toEqual([
      "GCSE Citizenship Studies notes: AQA (8100)",
      "GCSE Citizenship Studies notes: Edexcel (1CS0)",
      "GCSE Citizenship Studies notes: OCR (J270)",
    ]);
    expect(extras?.parts[9].entries.map((entry) => entry.title)).toEqual([
      "GCSE Latin notes: OCR (J282)",
    ]);
    expect(extras?.parts[10].entries.map((entry) => entry.title)).toEqual([
      "GCSE Economics notes: AQA (8136)",
      "GCSE Economics notes: OCR (J205)",
    ]);
    expect(extras?.parts[11].entries.map((entry) => entry.title)).toEqual([
      "GCSE Dance notes: AQA (8236)",
      "GCSE Dance notes: WJEC (3910QS; first assessment 2028)",
    ]);
    expect(extras?.parts[13].entries.map((entry) => entry.title)).toEqual([
      "GCSE Ancient History notes: OCR (J198)",
    ]);
    expect(extras?.parts[14].entries.map((entry) => entry.title)).toEqual([
      "GCSE Classical Civilisation notes: OCR (J199)",
      "GCSE Classical Civilisation notes: AQA, Edexcel, WJEC/Eduqas and CCEA (not offered)",
    ]);
    expect(extras?.parts[15].entries.map((entry) => entry.title)).toEqual([
      "GCSE Classical Greek notes: OCR (J292)",
    ]);
    expect(extras?.parts[16].entries.map((entry) => entry.title)).toEqual([
      "GCSE Astronomy notes: Edexcel (1AS0)",
    ]);
    expect(extras?.parts[17].entries.map((entry) => entry.title)).toEqual([
      "GCSE Biblical Hebrew notes: Edexcel (1BH0)",
    ]);
    expect(extras?.parts[18].entries.map((entry) => entry.title)).toEqual([
      "GCSE English Language 2.0 notes: Edexcel (1EN2)",
    ]);
    expect(extras?.parts[19].entries.map((entry) => entry.title)).toEqual([
      "GCSE Physics B (Twenty First Century Science) notes: OCR (J259 / J260)",
    ]);
  });

  it("groups all 16 A-level subjects under stop 0.15", () => {
    const alevel = stop("0.15");
    expect(alevel).toMatchObject({ title: "A-level notes", subjectGroups: true });
    expect(alevel?.status).toBeUndefined();
    expect(alevel?.parts.map((part) => part.title)).toEqual([
      "AQA Mathematics",
      "AQA Biology",
      "AQA Chemistry",
      "AQA Physics",
      "Edexcel Mathematics",
      "OCR Computer Science",
      "AQA Computer Science",
      "AQA Economics",
      "Edexcel Economics",
      "AQA Geography",
      "Edexcel Geography",
      "AQA History",
      "AQA Psychology",
      "AQA English Literature",
      "AQA Further Mathematics",
      "OCR Mathematics",
    ]);
    expect(alevel?.partCount).toBe(16);
    expect(alevel?.entryCount).toBe(16);
    expect(alevel?.parts.map((part) => part.entries[0].title)).toEqual([
      "A-level Mathematics notes: AQA (7357)",
      "A-level Biology notes: AQA (7402)",
      "A-level Chemistry notes: AQA (7405)",
      "A-level Physics notes: AQA (7408)",
      "A-level Mathematics notes: Edexcel (9MA0)",
      "A-level Computer Science notes: OCR (H446)",
      "A-level Computer Science notes: AQA (7517)",
      "A-level Economics notes: AQA (7136)",
      "A-level Economics notes: Edexcel (9EC0)",
      "A-level Geography notes: AQA (7037)",
      "A-level Geography notes: Edexcel (9GE0)",
      "A-level History notes: AQA (7042)",
      "A-level Psychology notes: AQA (7182)",
      "A-level English Literature notes: AQA (7712)",
      "A-level Further Mathematics notes: AQA (7367)",
      "A-level Mathematics notes: OCR (H240)",
    ]);
    expect(roadmapStopState("v0.15")).toBe("current");
    expect(currentRoadmapReleaseId()).toBe("v0.15");
  });
});

describe("roadmap filtering and search inside sub-items", () => {
  it("filters by tag inside subject sets and leaves out planned fixture stops", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "notes");
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((release) => release.parts.length > 0)).toBe(true);
    expect(filtered.some((release) => release.status === "planned")).toBe(false);

    for (const release of filtered) {
      for (const part of release.parts) {
        expect(part.entries.length).toBeGreaterThan(0);
        expect(part.entries.every((entry) => entry.tag === "notes")).toBe(true);
      }
    }

    const totalNotes = filtered.reduce((total, release) => total + release.entryCount, 0);
    expect(totalNotes).toBe(roadmapCounts().notes);
    expect(filtered.map((release) => release.id)).toEqual([
      "v0.11",
      "v0.12",
      "v0.13",
      "v0.14",
      "v0.15",
    ]);

    const withTagAndQuery = filterRoadmapReleases(ROADMAP_RELEASES, "notes", "A-level Mathematics");
    expect(withTagAndQuery.map((release) => release.id)).toEqual(["v0.15"]);
    expect(withTagAndQuery[0].parts.map((part) => part.title)).toEqual([
      "AQA Mathematics",
      "Edexcel Mathematics",
      "OCR Mathematics",
    ]);
  });

  it("matches a subject when the matching entry is inside it", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "all", "inequality");
    expect(filtered.map((release) => release.id)).toEqual(["v0.11"]);
    expect(filtered[0].parts.map((part) => part.id)).toEqual(["v0.11.1"]);
    expect(filtered[0].parts[0].entries.some((entry) => entry.title.includes("inequality"))).toBe(
      true,
    );
    expect(
      filtered[0].parts[0].entries.every((entry) => signature(entry).includes("inequality")),
    ).toBe(true);
  });

  it("searches case-insensitively across subject titles and entries", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "all", "j309");
    expect(filtered.map((release) => release.id)).toEqual(["v0.14"]);
    expect(filtered[0].parts.map((part) => part.id)).toEqual(["v0.14.3"]);

    const twentyFirst = filterRoadmapReleases(ROADMAP_RELEASES, "all", "TWENTY FIRST CENTURY");
    expect(twentyFirst.map((release) => release.id)).toContain("v0.11");
    const core = twentyFirst.find((release) => release.id === "v0.11");
    expect(core?.parts.map((part) => part.id)).toEqual(["v0.11.2", "v0.11.3"]);
  });

  it("combines a type filter with a search query", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "deploy", "Physics");
    expect(filtered.map((release) => release.id)).toEqual(["v0.11"]);
    expect(filtered[0].parts.map((part) => part.id)).toEqual(["v0.11.4"]);
    expect(filtered[0].partCount).toBe(1);
    expect(filtered[0].entryCount).toBe(1);
    expect(filtered[0].parts[0].entries[0].tag).toBe("deploy");
  });

  it("returns every part when only a release title or summary matches", () => {
    const studyTools = filterRoadmapReleases(ROADMAP_RELEASES, "all", "Study tools");
    expect(studyTools.map((release) => release.id)).toEqual(["v0.10"]);
    expect(studyTools[0].parts).toHaveLength(5);

    const core = filterRoadmapReleases(ROADMAP_RELEASES, "all", "GCSE Core notes");
    expect(core.map((release) => release.id)).toEqual(["v0.11"]);
    expect(core[0].parts).toHaveLength(7);
    expect(core[0].entryCount).toBe(39);

    const languages = filterRoadmapReleases(ROADMAP_RELEASES, "all", "French, Spanish and German notes");
    expect(languages.map((release) => release.id)).toEqual(["v0.12"]);
    expect(languages[0].parts).toHaveLength(4);
    expect(languages[0].entryCount).toBe(15);
  });

  it("opens only the matching subject and entries for a subject search", () => {
    const physics = filterRoadmapReleases(ROADMAP_RELEASES, "all", "Physics").find(
      (item) => item.id === "v0.11",
    );
    const source = ROADMAP_RELEASES.find((item) => item.id === "v0.11");
    expect(source?.entryCount).toBe(39);
    expect(physics?.parts.map((part) => part.id)).toEqual(["v0.11.4", "v0.11.6"]);
    expect(physics?.entryCount).toBe(6);
    expect(physics?.parts[0].entries).toHaveLength(4);
    expect(physics?.parts[1].entries).toHaveLength(2);
    for (const entry of physics?.parts[1].entries ?? []) {
      expect(signature(entry).toLowerCase()).toContain("physics");
    }
  });

  it("keeps a whole subject when only its title matches", () => {
    const filtered = filterRoadmapReleases(ROADMAP_RELEASES, "all", "Sociology");
    expect(filtered.map((release) => release.id)).toEqual(["v0.13"]);
    const sociology = filtered[0].parts.find((part) => part.id === "v0.13.4");
    expect(sociology?.title).toBe("Sociology");
    expect(sociology?.entries).toHaveLength(3);
    expect(sociology?.entries.every((entry) => entry.title.includes("Sociology"))).toBe(true);
  });

  it("finds the A-level notes stop by its title with and without a tag filter", () => {
    const matched = filterRoadmapReleases(ROADMAP_RELEASES, "all", "A-level notes");
    expect(matched.map((release) => release.id)).toEqual(["v0.15"]);
    expect(matched[0].parts).toHaveLength(16);
    expect(matched[0].entryCount).toBe(16);

    const withNotesFilter = filterRoadmapReleases(ROADMAP_RELEASES, "notes", "A-level Mathematics");
    expect(withNotesFilter.map((release) => release.id)).toEqual(["v0.15"]);
    expect(withNotesFilter[0].parts).toHaveLength(3);
    expect(filterRoadmapReleases(ROADMAP_RELEASES, "notes")).toContainEqual(
      expect.objectContaining({ id: "v0.15" }),
    );
  });

  it("returns no releases when nothing matches", () => {
    expect(filterRoadmapReleases(ROADMAP_RELEASES, "all", "no-such-roadmap-topic-xyz")).toEqual([]);
    expect(filterRoadmapReleases(ROADMAP_RELEASES, "deploy", "inequality")).toEqual([]);
  });

  it("does not mutate the source release data when filtering", () => {
    const before = JSON.stringify(ROADMAP_RELEASES);
    filterRoadmapReleases(ROADMAP_RELEASES, "notes", "Physics");
    filterRoadmapReleases(ROADMAP_RELEASES, "all", "inequality");
    filterRoadmapReleases(ROADMAP_RELEASES, "all", "A-level notes");
    expect(JSON.stringify(ROADMAP_RELEASES)).toBe(before);
  });
});
