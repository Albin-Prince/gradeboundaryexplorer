import { describe, expect, it } from "vitest";

import {
  MAX_ONBOARDING_SUBJECTS,
  ONBOARDING_STORAGE_KEY,
  emptyOnboardingProfile,
  loadOnboarding,
  mergeOnboarding,
  optionToOnboardingSubject,
  parseOnboarding,
  prioritizeSubjects,
  qualificationForYearGroup,
  saveOnboarding,
  subjectDisplayName,
  subjectHref,
  subjectOptions,
  type OnboardingProfile,
} from "./onboarding";

function memoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

const localProfile: OnboardingProfile = {
  yearGroup: "Year 11",
  board: "AQA",
  completed: true,
  subjects: [
    { qual: "GCSE", board: "AQA", subject: "Mathematics", label: "Mathematics" },
    { qual: "GCSE", board: "AQA", subject: "Biology", label: "Biology" },
  ],
  updatedAt: "2026-12-26T10:00:00.000Z",
};

describe("onboarding profile storage", () => {
  it("round-trips a profile in localStorage under gbe:onboarding:v1", () => {
    const storage = memoryStorage();
    saveOnboarding(localProfile, storage);
    expect(storage.getItem(ONBOARDING_STORAGE_KEY)).toContain('"Year 11"');
    expect(loadOnboarding(storage)).toEqual(localProfile);
  });

  it("falls back to an empty profile for missing or broken data", () => {
    const storage = memoryStorage();
    expect(loadOnboarding(storage)).toEqual(emptyOnboardingProfile());
    storage.setItem(ONBOARDING_STORAGE_KEY, "{not json");
    expect(loadOnboarding(storage)).toEqual(emptyOnboardingProfile());
    expect(loadOnboarding(null)).toEqual(emptyOnboardingProfile());
    expect(parseOnboarding("nope")).toBeNull();
  });

  it("drops invalid subjects, dedupes and caps at six", () => {
    const parsed = parseOnboarding({
      yearGroup: "Year 12",
      board: "Edexcel",
      completed: true,
      subjects: [
        { qual: "A-Level", board: "Edexcel", subject: "Mathematics" },
        { qual: "A-Level", board: "Edexcel", subject: "Mathematics" },
        { qual: "GCSE", board: "Edexcel", subject: "" },
        { qual: "A-Level", board: "Not sure", subject: "Physics" },
        ...Array.from({ length: 10 }, (_, index) => ({
          qual: "A-Level",
          board: "AQA",
          subject: `Subject ${index}`,
        })),
      ],
    });
    expect(parsed).not.toBeNull();
    expect(parsed!.subjects).toHaveLength(MAX_ONBOARDING_SUBJECTS);
    expect(parsed!.subjects[0].subject).toBe("Mathematics");
    expect(parsed!.subjects.filter((row) => row.subject === "Mathematics")).toHaveLength(1);
    expect(parsed!.subjects.some((row) => String(row.board) === "Not sure")).toBe(false);
  });
});

describe("mergeOnboarding", () => {
  it("lets remote content win over local content", () => {
    const remote: OnboardingProfile = {
      yearGroup: "Year 12",
      board: "Edexcel",
      completed: true,
      subjects: [
        { qual: "A-Level", board: "Edexcel", subject: "Mathematics", slug: "mathematics" },
      ],
    };
    const merged = mergeOnboarding(localProfile, remote);
    expect(merged.yearGroup).toBe("Year 12");
    expect(merged.board).toBe("Edexcel");
    expect(merged.subjects).toEqual(remote.subjects);
    expect(merged.completed).toBe(true);
  });

  it("keeps local values when the remote profile is absent", () => {
    expect(mergeOnboarding(localProfile, null)).toEqual(localProfile);
  });

  it("fills missing remote fields from local and keeps completion", () => {
    const remote: OnboardingProfile = {
      yearGroup: "Year 10",
      board: "",
      subjects: [],
      completed: false,
    };
    const merged = mergeOnboarding(localProfile, remote);
    expect(merged.yearGroup).toBe("Year 10");
    expect(merged.board).toBe("AQA");
    expect(merged.subjects).toEqual(localProfile.subjects);
    expect(merged.completed).toBe(true);
  });
});

describe("subject options and links", () => {
  it("builds valid GCSE and A-Level routes from real subjects", () => {
    const gcseMaths = subjectOptions("GCSE", "AQA").find(
      (option) => option.subject === "Mathematics",
    );
    expect(gcseMaths).toBeDefined();
    expect(gcseMaths!.href).toBe("/gcse/aqa/mathematics/");
    expect(gcseMaths!.popular).toBe(true);

    const aLevelMaths = subjectOptions("A-Level", "AQA").find(
      (option) => option.subject === "Mathematics",
    );
    expect(aLevelMaths).toBeDefined();
    expect(aLevelMaths!.href).toBe("/courses/a-level/aqa/mathematics/");

    const subject = optionToOnboardingSubject(aLevelMaths!);
    expect(subjectHref(subject)).toBe("/courses/a-level/aqa/mathematics/");
    expect(subjectDisplayName(subject)).toBe("Mathematics");
  });

  it("lists real subjects for every board and filters by search text", () => {
    expect(subjectOptions("GCSE", "Edexcel").some((option) => /french/i.test(option.label))).toBe(
      true,
    );
    expect(subjectOptions("A-Level", "OCR").some((option) => option.slug === "chemistry-a")).toBe(
      true,
    );
    expect(subjectOptions("GCSE", "Not sure").some((option) => option.board === "OCR")).toBe(true);
    expect(
      subjectOptions("GCSE", "AQA", "maths").some((option) => option.label === "Mathematics"),
    ).toBe(true);
    expect(subjectOptions("GCSE", "AQA", "zzzz")).toHaveLength(0);
  });

  it("defaults qualification from the year group", () => {
    expect(qualificationForYearGroup("Year 10")).toBe("GCSE");
    expect(qualificationForYearGroup("Year 12")).toBe("A-Level");
    expect(qualificationForYearGroup("Year 13")).toBe("A-Level");
    expect(qualificationForYearGroup("Other")).toBe("GCSE");
  });
});

describe("prioritizeSubjects", () => {
  it("moves onboarded subjects first and keeps the remaining order", () => {
    const list = [
      { board: "AQA", subject: "Mathematics" },
      { board: "AQA", subject: "English Language" },
      { board: "AQA", subject: "Biology" },
      { board: "Edexcel", subject: "Mathematics (Foundation) (1F 2F 3F)" },
    ];
    const ordered = prioritizeSubjects(
      {
        ...localProfile,
        subjects: [
          { qual: "GCSE", board: "AQA", subject: "Biology", label: "Biology" },
          {
            qual: "GCSE",
            board: "Edexcel",
            subject: "Mathematics (Foundation) (1F 2F 3F)",
            label: "Mathematics",
          },
        ],
      },
      list,
    );
    expect(ordered.map((item) => `${item.board}:${item.subject}`)).toEqual([
      "AQA:Biology",
      "Edexcel:Mathematics (Foundation) (1F 2F 3F)",
      "AQA:Mathematics",
      "AQA:English Language",
    ]);
  });

  it("returns the original list when there is no profile", () => {
    const list = [{ board: "AQA", subject: "Biology" }];
    expect(prioritizeSubjects(null, list)).toEqual(list);
  });
});
