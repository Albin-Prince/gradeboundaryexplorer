import { describe, expect, it } from "vitest";

import type { SubjectData } from "./grade-utils";
import {
  SCIENCE_TIERS,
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
  scienceTiersWithData,
  tierBoundaryData,
  tierLabel,
} from "./science-tiers";

describe("science tiers", () => {
  it("lists Foundation, Double Higher and Triple in order", () => {
    expect(SCIENCE_TIERS).toEqual(["Foundation", "Double Higher", "Triple"]);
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
  });

  it("shows all three tiers per science paper group in order", () => {
    const groups = sciencePaperSubgroups("g1", [
      { id: "a", title: "Triple Higher", rows: [] },
      { id: "b", title: "Double Foundation", rows: [] },
    ]);
    expect(groups.map((group) => group.title)).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(groups.map((group) => group.id)).toEqual(["b", "g1-double-higher", "a"]);
  });

  it("keeps other subgroup titles after the tiers", () => {
    const groups = sciencePaperSubgroups("g2", [
      { id: "x", title: "Paper 1", rows: [] },
      { id: "y", title: "Higher", rows: [] },
    ]);
    expect(groups.map((group) => group.title)).toEqual([
      "Foundation",
      "Double Higher",
      "Triple",
      "Paper 1",
    ]);
  });

  it("leaves a group with no tier subgroup unchanged", () => {
    const input = [
      { id: "x", title: "Paper 1", rows: [] },
      { id: "y", title: "Paper 2", rows: [] },
    ];
    expect(sciencePaperSubgroups("g3", input)).toBe(input);
  });

  it("keeps the rows of two old labels for the same tier", () => {
    const groups = sciencePaperSubgroups("g4", [
      { id: "old", title: "Higher", rows: ["old-paper"] },
      { id: "new", title: "Double Higher", rows: ["new-paper"] },
    ]);
    const doubleHigher = groups.find((group) => group.title === "Double Higher");
    expect(doubleHigher?.rows).toEqual(["old-paper", "new-paper"]);
    expect(groups.map((group) => group.id)).toEqual(["g4-foundation", "old", "g4-triple"]);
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

  it("maps Higher to Triple for separate sciences and Double Higher for Combined Science", () => {
    expect(gcseScienceTier("Foundation", "Biology")).toBe("Foundation");
    expect(gcseScienceTier("Higher", "Biology")).toBe("Triple");
    expect(gcseScienceTier("Higher", "Combined Science: Trilogy")).toBe("Double Higher");
    expect(gcseScienceTier("Higher", "Combined Science (1SC0)")).toBe("Double Higher");
    expect(gcseScienceTier("Triple Higher", "Physics")).toBe("Triple");
    expect(gcseScienceTier("Double Higher", "Combined Science: Trilogy")).toBe("Double Higher");
    expect(gcseScienceTier("Overall", "Biology")).toBeNull();
  });

  it("resolves new and old ?tier= values", () => {
    expect(scienceQueryTier("Double Higher", "Biology")).toBe("Double Higher");
    expect(scienceQueryTier("Triple", "Combined Science: Trilogy")).toBe("Triple");
    expect(scienceQueryTier("Higher", "Biology")).toBe("Triple");
    expect(scienceQueryTier("Higher", "Combined Science: Trilogy")).toBe("Double Higher");
    expect(scienceQueryTier("Foundation", "Physics")).toBe("Foundation");
    expect(scienceQueryTier("Overall", "Biology")).toBeUndefined();
    expect(scienceQueryTier(undefined, "Biology")).toBeUndefined();
  });

  it("re-keys boundary data under the three tiers and keeps empty tiers", () => {
    const data = scienceBoundaryData(aqaBiology, "Biology");
    expect(data.tiers).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(Object.keys(data.years)).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(data.years.Foundation["2025"]["7"]).toBe(110);
    expect(data.years["Double Higher"]).toEqual({});
    expect(data.years.Triple["2025"]["9"]).toBe(150);
    expect(data.max_mark.Foundation).toBe(200);
    expect(data.max_mark.Triple).toBe(200);
    expect(data.max_mark["Double Higher"]).toBeUndefined();
  });

  it("maps published route tiers to the three science tiers", () => {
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
    expect(data.options?.["Route A"]?.tier).toBe("Triple");
    expect(data.options?.["Route B"]?.tier).toBe("Foundation");
  });

  it("puts Higher boundaries under Double Higher for Combined Science", () => {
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
    expect(combined.years.Triple).toEqual({});
    expect(combined.years["Double Higher"]["2025"]["4"]).toBe(60);
    expect(combined.years.Foundation["2025"]["4"]).toBe(50);
  });

  it("assigns paper tiers from the label, the paper code or the subject", () => {
    expect(gcseSciencePaperTier("Biology", { label: "Paper 1 (Foundation)", code: "1F" })).toBe(
      "Foundation",
    );
    expect(gcseSciencePaperTier("Biology", { label: "Paper 1 (Higher)", code: "1H" })).toBe(
      "Triple",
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
      "Triple",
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
    ).toBe("Triple");
    expect(
      gcseSciencePaperTier("Combined Science A (Gateway Science) (J250)", {
        label: "Paper 7 (Higher)",
        code: "07",
      }),
    ).toBe("Double Higher");
    expect(gcseSciencePaperTier("Mathematics", { label: "Paper 1 (Higher)" })).toBeNull();
  });

  it("groups papers into the three tiers in order", () => {
    const groups = sciencePaperGroups("Biology", [
      { label: "Paper 1 (Higher)", code: "1H" },
      { label: "Paper 1 (Foundation)", code: "1F" },
      { label: "Paper 2 (Higher)", code: "2H" },
    ]);
    expect(groups.map((group) => group.tier)).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(groups[0].papers.map((paper) => paper.code)).toEqual(["1F"]);
    expect(groups[1].papers).toEqual([]);
    expect(groups[2].papers.map((paper) => paper.code)).toEqual(["1H", "2H"]);
  });

  it("explains why a tier has no data yet", () => {
    expect(scienceTierGapNote("Double Higher", "Biology")).toContain("separate science");
    expect(scienceTierGapNote("Triple", "Combined Science (1SC0)")).toContain("no Triple tier");
    expect(scienceTierGapNote("Foundation", "Combined Science (1SC0)")).toContain("paired grades");
    expect(scienceTierGapNote("Foundation", "Biology A (Gateway Science) (J247H)")).toContain(
      "Triple tier entry only",
    );
    expect(scienceTierGapNote("Triple", "Biology A (Gateway Science) (J247F)")).toContain(
      "Foundation tier entry only",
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

  it("only renames GCSE science subjects", () => {
    expect(isGcseScience("GCSE", "Biology")).toBe(true);
    expect(isGcseScience("GCSE", "Combined Science: Trilogy")).toBe(true);
    expect(isGcseScience("A-Level", "Biology")).toBe(false);
    expect(isGcseScience("GCSE", "Computer Science (8525)")).toBe(false);
    expect(displayTier("GCSE", "Biology", "Higher")).toBe("Triple");
    expect(displayTier("GCSE", "Biology", "Foundation")).toBe("Foundation");
    expect(displayTier("GCSE", "Biology", "Double Higher")).toBe("Double Higher");
    expect(displayTier("GCSE", "Combined Science (1SC0)", "Higher")).toBe("Double Higher");
    expect(displayTier("GCSE", "Mathematics", "Higher")).toBe("Higher");
    expect(displayTier("A-Level", "Biology", "Overall")).toBe("Overall");
  });

  it("offers three tiers with data kept under the stored keys", () => {
    const view = tierBoundaryData("GCSE", "Biology", aqaBiology);
    expect(view?.tiers).toEqual(["Foundation", "Double Higher", "Triple"]);
    expect(view?.years["Double Higher"]).toEqual({});
    expect(view?.years.Triple["2025"]["7"]).toBe(120);
    expect(tierBoundaryData("A-Level", "Biology", aqaBiology)).toBe(aqaBiology);
    expect(scienceTierKey("Foundation", "Biology")).toBe("Foundation");
    expect(scienceTierKey("Double Higher", "Biology")).toBe("Double Higher");
    expect(scienceTierKey("Triple", "Biology")).toBe("Higher");
    expect(scienceTierKey("Triple", "Combined Science (1SC0)")).toBe("Triple");
    expect(canonicalTierKey("GCSE", "Biology", "Triple")).toBe("Higher");
    expect(canonicalTierKey("GCSE", "Biology", "Higher")).toBe("Higher");
    expect(canonicalTierKey("GCSE", "Mathematics", "Triple")).toBe("Triple");
  });

  it("maps defaults, data tiers and mock picker choices", () => {
    expect(scienceDefaultTier("Higher", "Biology")).toBe("Triple");
    expect(scienceDefaultTier("Foundation", "Biology")).toBe("Foundation");
    expect(scienceDefaultTier("Higher", "Combined Science (1SC0)")).toBe("Double Higher");
    const view = tierBoundaryData("GCSE", "Biology", aqaBiology);
    expect(scienceTiersWithData(view)).toEqual(["Foundation", "Triple"]);
    expect(scienceTiersWithData(null)).toEqual([]);
    expect(scienceTierChoices("Biology")).toEqual([
      { value: "Foundation", label: "Foundation" },
      { value: "Double Higher", label: "Double Higher" },
      { value: "Higher", label: "Triple" },
    ]);
    expect(scienceTierChoices("Combined Science (1SC0)")).toEqual([
      { value: "Foundation", label: "Foundation" },
      { value: "Higher", label: "Double Higher" },
      { value: "Triple", label: "Triple" },
    ]);
  });
});
