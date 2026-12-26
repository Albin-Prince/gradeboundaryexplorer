import { describe, expect, it } from "vitest";

import {
  computeWeakTopics,
  getPaperTopic,
  papersHrefFor,
  resolveSeedTopics,
  splitTopics,
  topicOverridesFromRows,
  type MockTopicInput,
} from "./topics";

describe("splitTopics", () => {
  it("trims, drops blanks and de-duplicates case-insensitively", () => {
    expect(splitTopics(" Algebra ; Number ;; algebra ; Geometry ")).toEqual([
      "Algebra",
      "Number",
      "Geometry",
    ]);
    expect(splitTopics(null)).toEqual([]);
    expect(splitTopics("")).toEqual([]);
  });
});

describe("seeded topic resolution", () => {
  it("resolves AQA GCSE Maths and Biology component topics", () => {
    expect(resolveSeedTopics("AQA", "Mathematics", "1F", "Paper 1 (Foundation)", "GCSE")).toEqual([
      "Number",
      "Algebra",
      "Ratio, proportion and rates of change",
      "Geometry and measures",
      "Probability",
      "Statistics",
    ]);
    expect(resolveSeedTopics("AQA", "Biology", "1H", "Paper 1 (Higher)", "GCSE")).toEqual([
      "Cell biology",
      "Organisation",
      "Infection and response",
      "Bioenergetics",
    ]);
    expect(resolveSeedTopics("AQA", "Biology", "2F", "Paper 2 (Foundation)", "GCSE")).toEqual([
      "Homeostasis and response",
      "Inheritance, variation and evolution",
      "Ecology",
    ]);
  });

  it("splits AQA Combined Science Trilogy by subject paper", () => {
    expect(
      resolveSeedTopics(
        "AQA",
        "Combined Science: Trilogy",
        "C2H",
        "Chemistry Paper 2 (Higher)",
        "GCSE",
      ),
    ).toEqual([
      "The rate and extent of chemical change",
      "Organic chemistry",
      "Chemical analysis",
      "Chemistry of the atmosphere",
      "Using resources",
    ]);
  });

  it("uses specification themes for GCSE languages and label topics for OCR options", () => {
    const french = resolveSeedTopics("Edexcel", "French (1FR0)", "Paper 1F", "Paper 1F", "GCSE");
    expect(french).toContain("Identity and culture");
    expect(french).toContain("International and global dimension");

    const ocrBio = resolveSeedTopics("OCR", "Biology A", "01", "Biological processes", "A-Level");
    expect(ocrBio).toEqual(["Biological processes"]);

    const history = resolveSeedTopics(
      "OCR",
      "History A",
      "01",
      "Alfred and the making of England 871–1016",
      "A-Level",
    );
    expect(history).toEqual(["Alfred and the making of England 871–1016"]);
  });

  it("returns no topics for unknown subjects", () => {
    expect(resolveSeedTopics("AQA", "Underwater Basket Weaving", "1", "Paper 1", "GCSE")).toEqual(
      [],
    );
  });
});

describe("getPaperTopic", () => {
  it("returns the seeded topic when there is no override", () => {
    expect(
      getPaperTopic({
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        code: "1H",
        label: "Paper 1 (Higher)",
      }),
    ).toBe("Cell biology; Organisation; Infection and response; Bioenergetics");
  });

  it("prefers a series-specific admin override over the seed and subject override", () => {
    const overrides = {
      "GCSE|AQA|Biology|2025-jun|1H": "Cell biology; Organisation",
      "GCSE|AQA|Biology|2025-jun|1H|Q1": "Cell biology",
      "GCSE|AQA|Biology": "Subject default",
    };
    expect(
      getPaperTopic({
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        tier: "Higher",
        seriesId: "2025-jun",
        code: "1H",
        label: "Paper 1 (Higher)",
        overrides,
      }),
    ).toBe("Cell biology; Organisation");
    expect(
      getPaperTopic({
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        seriesId: "2025-jun",
        code: "1H",
        question: "Q1",
        overrides,
      }),
    ).toBe("Cell biology");
  });
});

describe("computeWeakTopics", () => {
  it("puts the weakest topics first and links to the subject papers", () => {
    const mocks: MockTopicInput[] = [
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        tier: "Higher",
        marks: { paper1: 30, paper2: 45 },
        max_marks: { paper1: 100, paper2: 100 },
      },
    ];
    const weak = computeWeakTopics(mocks);
    expect(weak).toHaveLength(7);
    expect(weak[0]).toMatchObject({
      topic: "Bioenergetics",
      percent: 30,
      attempts: 1,
      href: "/gcse/aqa/biology/?tier=Higher#papers-heading",
    });
    expect(weak.map((item) => item.percent)).toEqual([30, 30, 30, 30, 45, 45, 45]);
    expect(weak.slice(0, 4).every((item) => item.percent === 30)).toBe(true);
    expect(weak[4].percent).toBe(45);
  });

  it("uses all subject topics for a full mock recorded as overall", () => {
    const weak = computeWeakTopics([
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Mathematics",
        tier: "Foundation",
        marks: { overall: 50 },
        max_marks: { overall: 100 },
      },
    ]);
    expect(weak.map((item) => item.topic)).toEqual([
      "Algebra",
      "Geometry and measures",
      "Number",
      "Probability",
      "Ratio, proportion and rates of change",
      "Statistics",
    ]);
    expect(weak.every((item) => item.percent === 50 && item.attempts === 1)).toBe(true);
  });

  it("ignores an overall total when component paper marks are present", () => {
    const weak = computeWeakTopics([
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        tier: "Higher",
        marks: { overall: 99, paper1: 25 },
        max_marks: { overall: 100, paper1: 100 },
      },
    ]);
    expect(weak).toHaveLength(4);
    expect(weak.every((item) => item.topic !== "Ecology")).toBe(true);
    expect(weak.every((item) => item.percent === 25 && item.attempts === 1)).toBe(true);
  });

  it("pools attempts per topic and orders the weakest subjects first", () => {
    const weak = computeWeakTopics([
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Mathematics",
        tier: "Higher",
        marks: { overall: 40 },
        max_marks: { overall: 100 },
      },
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        tier: "Higher",
        marks: { paper1: 20, paper2: 80 },
        max_marks: { paper1: 100, paper2: 100 },
      },
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        tier: "Higher",
        marks: { paper1: 40 },
        max_marks: { paper1: 100 },
      },
    ]);
    expect(weak[0].subject).toBe("Biology");
    expect(weak[0].percent).toBe(30);
    expect(weak[0].attempts).toBe(2);
    expect(weak[0].marks).toBe(60);
    expect(weak[0].maxMarks).toBe(200);
    expect(weak.at(-1)?.percent).toBe(80);
  });

  it("links A-Level mocks to the A-Level paper page and handles unmatched subject names", () => {
    expect(papersHrefFor("A-Level", "AQA", "Mathematics", "Year 13")).toBe(
      "/courses/a-level/aqa/mathematics/",
    );
    expect(papersHrefFor("A-Level", "Edexcel", "Biology A (Salters Nuffield)")).toBe(
      "/courses/a-level/edexcel/biology/",
    );
    const weak = computeWeakTopics([
      {
        qual: "A-Level",
        board: "AQA",
        subject: "Mathematics",
        tier: "Year 13",
        marks: { paper1: 50 },
        max_marks: { paper1: 100 },
      },
    ]);
    expect(weak).toHaveLength(1);
    expect(weak[0]).toMatchObject({
      topic: "Pure mathematics",
      percent: 50,
      href: "/courses/a-level/aqa/mathematics/",
    });
  });

  it("accepts admin extraTags component overrides", () => {
    const weak = computeWeakTopics(
      [
        {
          qual: "GCSE",
          board: "AQA",
          subject: "Biology",
          tier: "Higher",
          marks: { paper1: 10 },
          max_marks: { paper1: 100 },
        },
      ],
      { "AQA|Biology|paper1": "Cell biology; Organisation" },
    );
    expect(weak.map((item) => item.topic)).toEqual(["Cell biology", "Organisation"]);
  });

  it("is defensive about missing or malformed marks", () => {
    expect(computeWeakTopics(null)).toEqual([]);
    expect(
      computeWeakTopics([
        {
          qual: "GCSE",
          board: "AQA",
          subject: "Biology",
          tier: "Higher",
          marks: { paper1: 20, __test: 1 },
          max_marks: { paper1: 0, __test: 1 },
        },
        {
          qual: "GCSE",
          board: "AQA",
          subject: "Biology",
          tier: "Higher",
          marks: null,
          max_marks: "nonsense",
        },
      ]),
    ).toEqual([]);
  });
});

describe("topicOverridesFromRows", () => {
  it("builds series and paper keys from admin rows", () => {
    const overrides = topicOverridesFromRows([
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        series_id: "2025-jun",
        paper_code: "1H",
        question: "",
        topic: "Cell biology",
      },
      {
        qual: "GCSE",
        board: "AQA",
        subject: "Biology",
        series_id: "",
        paper_code: "2H",
        question: "Q3",
        topic: "Ecology",
      },
    ]);
    expect(overrides).toMatchObject({
      "GCSE|AQA|Biology|2025-jun|1H": "Cell biology",
      "GCSE|AQA|Biology|1H": "Cell biology",
      "GCSE|AQA|Biology|2H|Q3": "Ecology",
    });
    // A question-level tag must not overwrite the topic list for the whole paper.
    expect(overrides["GCSE|AQA|Biology|2H"]).toBeUndefined();
    expect(
      getPaperTopic({ qual: "GCSE", board: "AQA", subject: "Biology", code: "2H", overrides }),
    ).toBe("Homeostasis and response; Inheritance, variation and evolution; Ecology");
  });

  it("resolves overrides for duplicate paper codes saved as CODE — Label", () => {
    const overrides = topicOverridesFromRows([
      {
        qual: "A-Level",
        board: "Edexcel",
        subject: "Biology",
        series_id: "2025-jun",
        paper_code: "9BI0/01 — Paper 1A",
        question: "",
        topic: "Exchange and transport",
      },
    ]);
    expect(
      getPaperTopic({
        qual: "A-Level",
        board: "Edexcel",
        subject: "Biology",
        code: "9BI0/01",
        label: "Paper 1A",
        seriesId: "2025-jun",
        overrides,
      }),
    ).toBe("Exchange and transport");
    expect(
      getPaperTopic({
        qual: "A-Level",
        board: "Edexcel",
        subject: "Biology",
        code: "9BI0/01",
        label: "Paper 1B",
        seriesId: "2025-jun",
        overrides,
      }),
    ).not.toBe("Exchange and transport");
  });
});
