import { describe, expect, it } from "vitest";

import { DATA, type SubjectData } from "./grade-utils";
import {
  COMBINED_SCIENCE_TIERS,
  SEPARATE_SCIENCE_TIERS,
  canonicalTierKey,
  displayTier,
  gcseSciencePaperTier,
  gcseScienceTier,
  isCombinedScience,
  isGcseScience,
  isScienceCourse,
  scienceBoundaryData,
  scienceDefaultTier,
  sciencePaperGroups,
  sciencePaperSubgroups,
  scienceQueryTier,
  scienceTier,
  scienceTierChoices,
  scienceTierGapNote,
  scienceTierKey,
  scienceTiersFor,
  scienceTiersWithData,
  tierBoundaryData,
  tierLabel,
} from "./science-tiers";

describe("science tiers", () => {
  it("uses Foundation and Higher for separate sciences and keeps the Combined Science tiers", () => {
    expect(SEPARATE_SCIENCE_TIERS).toEqual(["Foundation", "Higher"]);
    expect(COMBINED_SCIENCE_TIERS).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(scienceTiersFor("Biology")).toEqual(["Foundation", "Higher"]);
    expect(scienceTiersFor("Physics")).toEqual(["Foundation", "Higher"]);
    expect(scienceTiersFor("Combined Science: Trilogy")).toEqual([
      "Foundation",
      "Double Higher",
      "Triple",
    ]);
  });

  it("recognises science courses but not Computer Science", () => {
    expect(isScienceCourse("Physics")).toBe(true);
    expect(isScienceCourse("Combined Science")).toBe(true);
    expect(isScienceCourse("GCSE Biology")).toBe(true);
    expect(isScienceCourse("Computer Science")).toBe(false);
    expect(isScienceCourse("GCSE Further Maths")).toBe(false);
  });

  it("normalises the old revision tier labels", () => {
    expect(scienceTier("Double Foundation")).toBe("Foundation");
    expect(scienceTier("Triple Foundation")).toBe("Foundation");
    expect(scienceTier("Higher")).toBe("Double Higher");
    expect(scienceTier("Triple Higher")).toBe("Triple");
    expect(scienceTier("Triple ")).toBe("Triple");
    expect(scienceTier("Paper 1")).toBeNull();
    expect(tierLabel("Double Foundation", true)).toBe("Foundation");
    expect(tierLabel("Higher", false)).toBe("Higher");
    expect(tierLabel("Higher", true, "Biology")).toBe("Higher");
    expect(tierLabel("Triple Higher", true, "Biology")).toBe("Higher");
    expect(tierLabel("Higher", true, "Combined Science: Trilogy")).toBe("Double Higher");
  });

  it("shows Foundation and Higher per separate science paper group in order", () => {
    const groups = sciencePaperSubgroups(
      "g1",
      [
        { id: "a", title: "Triple Higher", rows: [] },
        { id: "b", title: "Double Foundation", rows: [] },
        { id: "c", title: "Higher", rows: ["higher-paper"] },
      ],
      "Physics",
    );
    expect(groups.map((group) => group.title)).toEqual(["Foundation", "Higher"]);
    expect(groups.map((group) => group.id)).toEqual(["b", "a"]);
    expect(groups[0].rows).toEqual([]);
    expect(groups[1].rows).toEqual(["higher-paper"]);
  });

  it("shows all three tiers per Combined Science paper group in order", () => {
    const groups = sciencePaperSubgroups(
      "g1",
      [
        { id: "a", title: "Triple Higher", rows: [] },
        { id: "b", title: "Double Foundation", rows: [] },
      ],
      "Combined Science: Trilogy",
    );
    expect(groups.map((group) => group.title)).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(groups.map((group) => group.id)).toEqual(["b", "g1-double-higher", "a"]);
  });

  it("keeps other subgroup titles after the tiers", () => {
    const groups = sciencePaperSubgroups(
      "g2",
      [
        { id: "x", title: "Paper 1", rows: [] },
        { id: "y", title: "Higher", rows: [] },
      ],
      "Biology",
    );
    expect(groups.map((group) => group.title)).toEqual(["Foundation", "Higher", "Paper 1"]);
  });

  it("leaves a group with no tier subgroup unchanged", () => {
    const input = [
      { id: "x", title: "Paper 1", rows: [] },
      { id: "y", title: "Paper 2", rows: [] },
    ];
    expect(sciencePaperSubgroups("g3", input, "Biology")).toBe(input);
  });

  it("keeps the rows of two old labels for the same tier", () => {
    const groups = sciencePaperSubgroups(
      "g4",
      [
        { id: "old", title: "Higher", rows: ["old-paper"] },
        { id: "new", title: "Triple Higher", rows: ["new-paper"] },
      ],
      "Biology",
    );
    const higher = groups.find((group) => group.title === "Higher");
    expect(higher?.rows).toEqual(["old-paper", "new-paper"]);
    expect(groups.map((group) => group.title)).toEqual(["Foundation", "Higher"]);
  });
});

describe("GCSE science subject pages", () => {
  const aqaBiology: SubjectData = {
    tiers: ["Foundation", "Higher"],
    max_mark: { Foundation: 200, Higher: 200 },
    years: {
      Foundation: { "2025": { "9": null, "7": 110, "4": 60 } },
      Higher: { "2025": { "9": 150, "7": 120, "4": 70 } },
    },
  };

  it("separates Combined Science from separate sciences", () => {
    expect(isCombinedScience("Combined Science: Trilogy")).toBe(true);
    expect(isCombinedScience("Combined Science (1SC0)")).toBe(true);
    expect(isCombinedScience("Biology")).toBe(false);
    expect(isCombinedScience("Physics (Foundation) (1F 2F)")).toBe(false);
  });

  it("maps separate science tiers to Foundation and Higher and keeps Combined Science on its double tiers", () => {
    expect(gcseScienceTier("Foundation", "Biology")).toBe("Foundation");
    expect(gcseScienceTier("Higher", "Biology")).toBe("Higher");
    expect(gcseScienceTier("Triple", "Biology")).toBe("Higher");
    expect(gcseScienceTier("Triple Higher", "Physics")).toBe("Higher");
    expect(gcseScienceTier("Double Higher", "Biology")).toBe("Higher");
    expect(gcseScienceTier("Higher", "Combined Science: Trilogy")).toBe("Double Higher");
    expect(gcseScienceTier("Higher", "Combined Science (1SC0)")).toBe("Double Higher");
    expect(gcseScienceTier("Double Higher", "Combined Science: Trilogy")).toBe("Double Higher");
    expect(gcseScienceTier("Triple Higher", "Combined Science: Trilogy")).toBe("Triple");
    expect(gcseScienceTier("Overall", "Biology")).toBeNull();
  });

  it("resolves new and old ?tier= values without offering Double on separate sciences", () => {
    expect(scienceQueryTier("Higher", "Biology")).toBe("Higher");
    expect(scienceQueryTier("Triple", "Biology")).toBe("Higher");
    expect(scienceQueryTier("Double Higher", "Biology")).toBe("Higher");
    expect(scienceQueryTier("Foundation", "Physics")).toBe("Foundation");
    expect(scienceQueryTier("Higher", "Combined Science: Trilogy")).toBe("Double Higher");
    expect(scienceQueryTier("Triple", "Combined Science: Trilogy")).toBe("Triple");
    expect(scienceQueryTier("Overall", "Biology")).toBeUndefined();
    expect(scienceQueryTier(undefined, "Biology")).toBeUndefined();
  });

  it("re-keys separate science boundaries under Foundation and Higher only", () => {
    const data = scienceBoundaryData(aqaBiology, "Biology");
    expect(data.tiers).toEqual(["Foundation", "Higher"]);
    expect(Object.keys(data.years)).toEqual(["Foundation", "Higher"]);
    expect(data.years.Foundation["2025"]["7"]).toBe(110);
    expect(data.years.Higher["2025"]["9"]).toBe(150);
    expect(data.years["Double Higher"]).toBeUndefined();
    expect(data.years.Triple).toBeUndefined();
    expect(data.max_mark.Foundation).toBe(200);
    expect(data.max_mark.Higher).toBe(200);
    expect(data.max_mark["Double Higher"]).toBeUndefined();
  });

  it("keeps the single real tier of an OCR Foundation or Higher entry", () => {
    const foundation = scienceBoundaryData(
      {
        tiers: ["Foundation"],
        max_mark: { Foundation: 200 },
        years: { Foundation: { "2025": { "4": 60 } } },
      },
      "Biology A (Gateway Science) (J247F)",
    );
    expect(foundation.tiers).toEqual(["Foundation"]);
    expect(Object.keys(foundation.years)).toEqual(["Foundation"]);
    expect(JSON.stringify(foundation)).not.toMatch(/Double Higher|Triple/);

    const higher = scienceBoundaryData(
      {
        tiers: ["Higher"],
        max_mark: { Higher: 200 },
        years: { Higher: { "2025": { "4": 70 } } },
      },
      "Biology A (Gateway Science) (J247H)",
    );
    expect(higher.tiers).toEqual(["Higher"]);
    expect(Object.keys(higher.years)).toEqual(["Higher"]);
    expect(JSON.stringify(higher)).not.toMatch(/Double Higher|Triple/);
  });

  it("maps published route tiers to the science tiers", () => {
    const data = scienceBoundaryData(
      {
        ...aqaBiology,
        options: {
          "Route A": { tier: "Higher", max_mark: 200, years: { "2025": { "7": 120 } } },
          "Route B": { tier: "Foundation", max_mark: 200, years: { "2025": { "7": 110 } } },
        },
      },
      "Biology",
    );
    expect(data.options?.["Route A"]?.tier).toBe("Higher");
    expect(data.options?.["Route B"]?.tier).toBe("Foundation");
  });

  it("keeps Double Higher boundaries for Combined Science", () => {
    const combined = scienceBoundaryData(
      {
        tiers: ["Foundation", "Higher"],
        max_mark: { Foundation: 180, Higher: 180 },
        years: {
          Foundation: { "2025": { "4": 50 } },
          Higher: { "2025": { "4": 60 } },
        },
      },
      "Combined Science (1SC0)",
    );
    expect(combined.tiers).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(combined.years.Triple).toEqual({});
    expect(combined.years["Double Higher"]["2025"]["4"]).toBe(60);
    expect(combined.years.Foundation["2025"]["4"]).toBe(50);
  });

  it("assigns paper tiers from the label, the paper code or the subject", () => {
    expect(gcseSciencePaperTier("Biology", { label: "Paper 1 (Foundation)", code: "1F" })).toBe(
      "Foundation",
    );
    expect(gcseSciencePaperTier("Biology", { label: "Paper 1 (Higher)", code: "1H" })).toBe(
      "Higher",
    );
    expect(
      gcseSciencePaperTier("Combined Science: Trilogy", {
        label: "Biology Paper 1 (Higher)",
        code: "B1H",
      }),
    ).toBe("Double Higher");
    expect(gcseSciencePaperTier("Physics (Foundation) (1F 2F)", { label: "Paper 1F" })).toBe(
      "Foundation",
    );
    expect(gcseSciencePaperTier("Physics (Foundation) (1F 2F)", { label: "Paper 1H" })).toBe(
      "Higher",
    );
    expect(
      gcseSciencePaperTier("Biology A (Gateway Science) (J247F)", {
        label: "Paper 1",
        code: "01",
      }),
    ).toBe("Foundation");
    expect(
      gcseSciencePaperTier("Biology A (Gateway Science) (J247H)", {
        label: "Paper 3",
        code: "03",
      }),
    ).toBe("Higher");
    expect(
      gcseSciencePaperTier("Combined Science A (Gateway Science) (J250)", {
        label: "Paper 7 (Higher)",
        code: "07",
      }),
    ).toBe("Double Higher");
    expect(gcseSciencePaperTier("Mathematics", { label: "Paper 1 (Higher)" })).toBeNull();
  });

  it("groups separate science papers into Foundation and Higher only", () => {
    const groups = sciencePaperGroups("Biology", [
      { label: "Paper 1 (Higher)", code: "1H" },
      { label: "Paper 1 (Foundation)", code: "1F" },
      { label: "Paper 2 (Higher)", code: "2H" },
    ]);
    expect(groups.map((group) => group.tier)).toEqual(["Foundation", "Higher"]);
    expect(groups[0].papers.map((paper) => paper.code)).toEqual(["1F"]);
    expect(groups[1].papers.map((paper) => paper.code)).toEqual(["1H", "2H"]);

    const single = sciencePaperGroups(
      "Biology A (Gateway Science) (J247F)",
      [{ label: "Paper 1", code: "01" }],
      ["Foundation"],
    );
    expect(single.map((group) => group.tier)).toEqual(["Foundation"]);
    expect(single[0].papers.map((paper) => paper.code)).toEqual(["01"]);
  });

  it("keeps three paper groups for Combined Science", () => {
    const groups = sciencePaperGroups("Combined Science: Trilogy", [
      { label: "Paper 1 (Higher)", code: "1H" },
      { label: "Paper 1 (Foundation)", code: "1F" },
    ]);
    expect(groups.map((group) => group.tier)).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(groups[0].papers.map((paper) => paper.code)).toEqual(["1F"]);
    expect(groups[1].papers.map((paper) => paper.code)).toEqual(["1H"]);
    expect(groups[2].papers).toEqual([]);
  });

  it("explains why a tier has no data yet", () => {
    expect(scienceTierGapNote("Double Higher", "Biology")).toContain("separate science");
    expect(scienceTierGapNote("Triple", "Physics")).toContain("separate science");
    expect(scienceTierGapNote("Triple", "Combined Science (1SC0)")).toContain("no Triple tier");
    expect(scienceTierGapNote("Foundation", "Combined Science (1SC0)")).toContain("paired grades");
    expect(scienceTierGapNote("Higher", "Biology A (Gateway Science) (J247F)")).toContain(
      "Foundation tier entry only",
    );
    expect(scienceTierGapNote("Foundation", "Biology A (Gateway Science) (J247H)")).toContain(
      "Higher tier entry only",
    );
  });
});

describe("tier names on explorer, predictor and mocks", () => {
  const aqaBiology: SubjectData = {
    tiers: ["Foundation", "Higher"],
    max_mark: { Foundation: 200, Higher: 200 },
    years: {
      Foundation: { "2025": { "7": 110 } },
      Higher: { "2025": { "7": 120 } },
    },
  };

  it("keeps separate science tiers on Foundation and Higher and renames only Combined Science", () => {
    expect(isGcseScience("GCSE", "Biology")).toBe(true);
    expect(isGcseScience("GCSE", "Combined Science: Trilogy")).toBe(true);
    expect(isGcseScience("A-Level", "Biology")).toBe(false);
    expect(isGcseScience("GCSE", "Computer Science (8525)")).toBe(false);
    expect(displayTier("GCSE", "Biology", "Higher")).toBe("Higher");
    expect(displayTier("GCSE", "Biology", "Triple")).toBe("Higher");
    expect(displayTier("GCSE", "Biology", "Double Higher")).toBe("Higher");
    expect(displayTier("GCSE", "Biology", "Foundation")).toBe("Foundation");
    expect(displayTier("GCSE", "Combined Science (1SC0)", "Higher")).toBe("Double Higher");
    expect(displayTier("GCSE", "Mathematics", "Higher")).toBe("Higher");
    expect(displayTier("A-Level", "Biology", "Overall")).toBe("Overall");
  });

  it("offers the real tiers with data kept under the stored keys", () => {
    const view = tierBoundaryData("GCSE", "Biology", aqaBiology);
    expect(view?.tiers).toEqual(["Foundation", "Higher"]);
    expect(view?.years.Higher["2025"]["7"]).toBe(120);
    expect(view?.years["Double Higher"]).toBeUndefined();
    expect(tierBoundaryData("A-Level", "Biology", aqaBiology)).toBe(aqaBiology);
    expect(scienceTierKey("Foundation", "Biology")).toBe("Foundation");
    expect(scienceTierKey("Higher", "Biology")).toBe("Higher");
    expect(scienceTierKey("Triple", "Biology")).toBe("Higher");
    expect(scienceTierKey("Double Higher", "Biology")).toBe("Higher");
    expect(scienceTierKey("Triple", "Combined Science (1SC0)")).toBe("Triple");
    expect(canonicalTierKey("GCSE", "Biology", "Triple")).toBe("Higher");
    expect(canonicalTierKey("GCSE", "Biology", "Double Higher")).toBe("Higher");
    expect(canonicalTierKey("GCSE", "Biology", "Higher")).toBe("Higher");
    expect(canonicalTierKey("GCSE", "Mathematics", "Triple")).toBe("Triple");
  });

  it("maps defaults, data tiers and mock picker choices", () => {
    expect(scienceDefaultTier("Higher", "Biology")).toBe("Higher");
    expect(scienceDefaultTier("Foundation", "Biology")).toBe("Foundation");
    expect(scienceDefaultTier("Higher", "Combined Science (1SC0)")).toBe("Double Higher");
    const view = tierBoundaryData("GCSE", "Biology", aqaBiology);
    expect(scienceTiersWithData(view)).toEqual(["Foundation", "Higher"]);
    expect(scienceTiersWithData(null)).toEqual([]);
    expect(scienceTierChoices("Biology")).toEqual([
      { value: "Foundation", label: "Foundation" },
      { value: "Higher", label: "Higher" },
    ]);
    expect(scienceTierChoices("Biology", view)).toEqual([
      { value: "Foundation", label: "Foundation" },
      { value: "Higher", label: "Higher" },
    ]);
    const foundationOnly = tierBoundaryData("GCSE", "Biology A (Gateway Science) (J247F)", {
      tiers: ["Foundation"],
      max_mark: { Foundation: 200 },
      years: { Foundation: { "2025": { "4": 60 } } },
    });
    expect(scienceTierChoices("Biology A (Gateway Science) (J247F)", foundationOnly)).toEqual([
      { value: "Foundation", label: "Foundation" },
    ]);
    const higherOnly = tierBoundaryData("GCSE", "Biology A (Gateway Science) (J247H)", {
      tiers: ["Higher"],
      max_mark: { Higher: 200 },
      years: { Higher: { "2025": { "4": 70 } } },
    });
    expect(scienceTierChoices("Biology A (Gateway Science) (J247H)", higherOnly)).toEqual([
      { value: "Higher", label: "Higher" },
    ]);
    expect(scienceTierChoices("Combined Science (1SC0)")).toEqual([
      { value: "Foundation", label: "Foundation" },
      { value: "Higher", label: "Double Higher" },
      { value: "Triple", label: "Triple" },
    ]);
  });
});

describe("GCSE separate science dataset", () => {
  it("carries no Double or Triple tier on separate science subjects", () => {
    let checked = 0;
    for (const board of Object.keys(DATA.GCSE)) {
      for (const [subject, data] of Object.entries(DATA.GCSE[board])) {
        if (!isScienceCourse(subject) || isCombinedScience(subject)) continue;
        checked += 1;
        for (const tier of data.tiers) {
          expect(tier, `${board} ${subject}`).not.toMatch(/double|triple/i);
          expect(["Foundation", "Higher"], `${board} ${subject}`).toContain(tier);
        }
        const view = scienceBoundaryData(data, subject);
        expect(view.tiers.length, `${board} ${subject}`).toBeGreaterThan(0);
        for (const tier of view.tiers) {
          expect(tier, `${board} ${subject}`).not.toMatch(/double|triple/i);
          expect(["Foundation", "Higher"], `${board} ${subject}`).toContain(tier);
        }
        for (const tier of Object.keys(view.years)) {
          expect(tier, `${board} ${subject}`).not.toMatch(/double|triple/i);
        }
      }
    }
    expect(checked).toBeGreaterThan(0);
  });
});
