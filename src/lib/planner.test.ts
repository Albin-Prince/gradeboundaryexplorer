import { describe, expect, it } from "vitest";

import NOTES_MAP from "@/data/notes-course-map.json";

import {
  GUEST_MOCK_STORAGE_KEY,
  PLANNER_STORAGE_KEY,
  addDaysKey,
  daysUntil,
  formatDaysFromToday,
  loadPlanner,
  makeSubjectId,
  mergePlanner,
  normalizePlanner,
  normalizeQual,
  parsePlanner,
  plannerForMetadata,
  plannerSubjectLabel,
  plannersEqual,
  readGuestMocks,
  readPlannerMetadata,
  savePlanner,
  subjectHref,
  type PlannerData,
  type PlannerSubject,
  type PlannerWeakTopic,
} from "./planner";
import {
  buildStudyPlan,
  isNotesHref,
  isTopicNotesHref,
  notesHrefForSubject,
  notesLinkForSubject,
  notesTierOptionsForSubject,
  notesTopicsForSubject,
  planToCsv,
  weakTopicsForSubject,
} from "./planner-plan";

const NOW = new Date(2026, 11, 26, 12, 0, 0); // Sat 26 Dec 2026, local noon

function subject(
  name: string,
  examDate: string,
  overrides: Partial<PlannerSubject> = {},
): PlannerSubject {
  const qual = overrides.qual ?? "GCSE";
  const board = overrides.board ?? "AQA";
  return {
    id: makeSubjectId(qual, board, name, overrides.tier ?? ""),
    qual,
    board,
    subject: name,
    examDate,
    ...overrides,
  };
}

function planner(subjects: PlannerSubject[], hoursPerWeek = 8): PlannerData {
  return { version: 1, hoursPerWeek, subjects };
}

function weakTopic(overrides: Partial<PlannerWeakTopic> = {}): PlannerWeakTopic {
  return {
    qual: "GCSE",
    board: "AQA",
    subject: "Mathematics",
    topic: "Number",
    percent: 40,
    attempts: 2,
    href: "/gcse/aqa/mathematics/",
    ...overrides,
  };
}

function memoryStorage(initial: Record<string, string> = {}) {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    raw: (key: string) => map.get(key) ?? null,
  };
}

describe("date helpers", () => {
  it("counts local calendar days without time-of-day or DST drift", () => {
    expect(daysUntil("2026-12-26", NOW)).toBe(0);
    expect(daysUntil("2026-12-27", NOW)).toBe(1);
    expect(daysUntil("2026-12-25", NOW)).toBe(-1);
    expect(daysUntil("2027-01-05", NOW)).toBe(10);
    // Late evening on the day before the UK DST change still counts calendar days.
    expect(daysUntil("2026-03-30", new Date(2026, 2, 28, 23, 59))).toBe(2);
    expect(daysUntil("", NOW)).toBeNull();
    expect(daysUntil("2026-02-30", NOW)).toBeNull();
    expect(daysUntil("not-a-date", NOW)).toBeNull();
  });

  it("adds days across month, year and DST boundaries", () => {
    expect(addDaysKey("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDaysKey("2026-03-28", 2)).toBe("2026-03-30");
    expect(addDaysKey("2026-03-28", 7)).toBe("2026-04-04");
    expect(addDaysKey("2026-01-01", -1)).toBe("2025-12-31");
  });

  it("formats day gaps in plain English", () => {
    expect(formatDaysFromToday(0)).toBe("today");
    expect(formatDaysFromToday(1)).toBe("tomorrow");
    expect(formatDaysFromToday(-1)).toBe("yesterday");
    expect(formatDaysFromToday(24)).toBe("in 24 days");
    expect(formatDaysFromToday(-4)).toBe("4 days ago");
  });
});

describe("planner data, storage and account metadata", () => {
  it("normalises bad input, clamps hours and dedupes subjects", () => {
    const cleaned = normalizePlanner({
      hoursPerWeek: 500,
      subjects: [
        {
          qual: "GCSE",
          board: "AQA",
          subject: "Mathematics",
          examDate: "2027-06-10",
        },
        { qual: "GCSE", board: "AQA", subject: "Mathematics", examDate: "2027-06-12" },
        { qual: "", board: "AQA", subject: "Biology", examDate: "2027-06-01" },
        { qual: "GCSE", board: "AQA", subject: "Biology", examDate: "not-a-date" },
      ],
    });
    expect(cleaned.version).toBe(1);
    expect(cleaned.hoursPerWeek).toBe(60);
    expect(cleaned.subjects).toHaveLength(2);
    expect(cleaned.subjects[0].examDate).toBe("2027-06-12");
    expect(cleaned.subjects[1].subject).toBe("Biology");
    expect(cleaned.subjects[1].examDate).toBe("");
    expect(cleaned.subjects[0].id).toBe("GCSE|AQA|Mathematics");
    expect(normalizePlanner({ hoursPerWeek: 0 }).hoursPerWeek).toBe(1);
    expect(normalizePlanner({ hoursPerWeek: "nonsense" }).hoursPerWeek).toBe(6);
    expect(normalizePlanner(null).subjects).toEqual([]);
  });

  it("normalises qualification names when making ids", () => {
    expect(normalizeQual("A Level")).toBe("A-Level");
    expect(normalizeQual("alevel")).toBe("A-Level");
    expect(normalizeQual("gcse")).toBe("GCSE");
    expect(makeSubjectId("A Level", "AQA", "French")).toBe(
      makeSubjectId("A-Level", "AQA", "French"),
    );
  });

  it("parses corrupt stored JSON safely", () => {
    expect(parsePlanner("{broken")).toEqual({ version: 1, hoursPerWeek: 6, subjects: [] });
    expect(parsePlanner('{"hoursPerWeek":12,"subjects":[]}').hoursPerWeek).toBe(12);
  });

  it("round-trips through local storage and survives bad stored values", () => {
    const storage = memoryStorage();
    const saved = savePlanner(planner([subject("Mathematics", "2027-06-10")], 9), storage);
    expect(saved.updatedAt).toBeTruthy();
    expect(storage.raw(PLANNER_STORAGE_KEY)).toContain("Mathematics");
    const loaded = loadPlanner(storage);
    expect(loaded.hoursPerWeek).toBe(9);
    expect(loaded.subjects[0].examDate).toBe("2027-06-10");
    expect(loadPlanner(memoryStorage({ [PLANNER_STORAGE_KEY]: "{oops" })).subjects).toEqual([]);
    expect(loadPlanner(null).hoursPerWeek).toBe(6);
  });

  it("reads and writes the Supabase user metadata shape", () => {
    const data = planner([subject("Mathematics", "2027-06-10")], 8);
    const meta = { planner: plannerForMetadata({ ...data, updatedAt: "2026-12-26T00:00:00Z" }) };
    expect(meta.planner).not.toHaveProperty("updatedAt");
    const parsed = readPlannerMetadata(meta);
    expect(parsed?.hoursPerWeek).toBe(8);
    expect(parsed?.subjects[0].subject).toBe("Mathematics");
    expect(readPlannerMetadata(null)).toBeNull();
    expect(readPlannerMetadata({})).toBeNull();
    expect(readPlannerMetadata({ planner: "{bad" })).toBeNull();
    expect(readPlannerMetadata({ planner: "not-an-object" })).toBeNull();
    expect(readPlannerMetadata({ planner: '{"hoursPerWeek":4,"subjects":[]}' })?.hoursPerWeek).toBe(
      4,
    );
  });

  it("compares planners without updatedAt", () => {
    const a = { ...planner([subject("Mathematics", "2027-06-10")]), updatedAt: "a" };
    const b = { ...planner([subject("Mathematics", "2027-06-10")]), updatedAt: "b" };
    expect(plannersEqual(a, b)).toBe(true);
    expect(plannersEqual(a, planner([subject("Mathematics", "2027-06-11")]))).toBe(false);
    expect(plannersEqual(a, planner(a.subjects, 9))).toBe(false);
  });
});

describe("mergePlanner (local + signed-in account)", () => {
  it("keeps local data when the account has no plan", () => {
    const local = planner([subject("Mathematics", "2027-06-10")], 8);
    expect(mergePlanner(local, null)).toEqual(normalizePlanner(local));
  });

  it("adopts account study hours even when the account has no subjects yet", () => {
    const local = planner([subject("Mathematics", "2027-06-10")], 8);
    const merged = mergePlanner(local, planner([], 4));
    expect(merged.subjects.map((item) => item.subject)).toEqual(["Mathematics"]);
    expect(merged.hoursPerWeek).toBe(4);
    const hoursOnly = mergePlanner(planner([], 6), planner([], 9));
    expect(hoursOnly.hoursPerWeek).toBe(9);
    expect(hoursOnly.subjects).toEqual([]);
  });

  it("adopts the account plan when this device is empty", () => {
    const remote = planner([subject("Biology", "2027-05-20")], 10);
    const merged = mergePlanner(planner([]), remote);
    expect(merged.subjects.map((item) => item.subject)).toEqual(["Biology"]);
    expect(merged.hoursPerWeek).toBe(10);
  });

  it("lets the account win for matching subjects and keeps local-only exams", () => {
    const local = planner(
      [subject("Mathematics", "2027-06-10"), subject("Biology", "2027-05-20")],
      6,
    );
    const remote = planner(
      [subject("Mathematics", "2027-06-14"), subject("Chemistry", "2027-05-18")],
      9,
    );
    const merged = mergePlanner(local, remote);
    expect(merged.hoursPerWeek).toBe(9);
    expect(merged.subjects.map((item) => item.subject)).toEqual([
      "Mathematics",
      "Chemistry",
      "Biology",
    ]);
    expect(merged.subjects.find((item) => item.subject === "Mathematics")?.examDate).toBe(
      "2027-06-14",
    );
    expect(merged.subjects.find((item) => item.subject === "Biology")?.examDate).toBe("2027-05-20");
  });
});

describe("weak topic matching", () => {
  it("ranks weak topics weakest first and dedupes repeated topics", () => {
    const topics = [
      weakTopic({ topic: "Geometry", percent: 55 }),
      weakTopic({ topic: "Number", percent: 25 }),
      weakTopic({ topic: "Algebra", percent: 40 }),
      weakTopic({ topic: "Number", percent: 35 }),
    ];
    const ranked = weakTopicsForSubject(subject("Mathematics", "2027-06-10"), topics);
    expect(ranked.map((item) => item.topic)).toEqual(["Number", "Algebra", "Geometry"]);
    expect(ranked[0].percent).toBe(25);
  });

  it("matches subject names with or without tier suffixes", () => {
    const topics = [
      weakTopic({ subject: "Mathematics (Foundation)", topic: "Ratio", percent: 30 }),
      weakTopic({ qual: "A-Level", subject: "Mathematics", topic: "Calculus", percent: 10 }),
      weakTopic({ board: "Edexcel", subject: "Mathematics", topic: "Vectors", percent: 10 }),
    ];
    const GCSE = weakTopicsForSubject(subject("Mathematics", "2027-06-10"), topics);
    expect(GCSE.map((item) => item.topic)).toEqual(["Ratio"]);
    const AL = weakTopicsForSubject(
      subject("Mathematics", "2027-06-10", { qual: "A-Level" }),
      topics,
    );
    expect(AL.map((item) => item.topic)).toEqual(["Calculus"]);
    expect(weakTopicsForSubject(subject("Physics", "2027-06-10"), topics)).toEqual([]);
  });
});

describe("buildStudyPlan", () => {
  it("asks for subjects when the planner is empty", () => {
    const plan = buildStudyPlan(planner([]), [], NOW);
    expect(plan.weeks).toEqual([]);
    expect(plan.note).toContain("Add a subject");
    expect(plan.nextExam).toBeNull();
  });

  it("builds weeks up to the last exam with weekly hours and exam week markers", () => {
    const plan = buildStudyPlan(
      planner([subject("Mathematics", "2027-01-05", { tier: "Foundation" })], 10),
      [],
      NOW,
    );
    // 10 days away: week 1 covers days 0–6, week 2 covers days 7–13.
    expect(plan.weeks).toHaveLength(2);
    expect(plan.weeks[0].startDate).toBe("2026-12-26");
    expect(plan.weeks[0].endDate).toBe("2027-01-01");
    expect(plan.weeks[1].startDate).toBe("2027-01-02");
    expect(plan.weeks[1].endDate).toBe("2027-01-08");
    expect(plan.weeks[0].totalHours).toBe(10);
    expect(plan.weeks[1].totalHours).toBe(10);
    expect(plan.totalHours).toBe(20);
    expect(plan.weeks[0].exams).toEqual([]);
    expect(plan.weeks[1].exams).toHaveLength(1);
    expect(plan.weeks[1].exams[0]).toMatchObject({
      label: "AQA GCSE Mathematics (Foundation)",
      examDate: "2027-01-05",
      daysLeft: 10,
    });
    expect(plan.nextExam).toMatchObject({ examDate: "2027-01-05", daysLeft: 10 });
    expect(plan.examCount).toBe(1);
    expect(plan.weeks[0].blocks[0].topic).toBe("N1 Ordering numbers and inequalities");
    expect(plan.weeks[1].blocks[0].topic).toBe("N13 Units and measures");
    expect(plan.weeks[0].blocks[0].topicHref).toBe("/gcse/aqa/mathematics/");
    expect(plan.weeks[0].blocks[0].notesHref).toBe(
      "/courses/aqa-maths-foundation/study-notes/8300-n1-ordering-numbers-and-inequalities/",
    );
    expect(plan.weeks[0].blocks[0].notesKind).toBe("topic");
  });

  it("handles an exam today without dropping it", () => {
    const plan = buildStudyPlan(planner([subject("Mathematics", "2026-12-26")], 6), [], NOW);
    expect(plan.weeks).toHaveLength(1);
    expect(plan.weeks[0].exams[0].daysLeft).toBe(0);
    expect(plan.nextExam?.daysLeft).toBe(0);
    expect(plan.totalHours).toBe(6);
    expect(plan.weeks[0].blocks).toHaveLength(1);
  });

  it("includes exams on the last day of a week in that week, not the next", () => {
    const daySix = buildStudyPlan(planner([subject("Mathematics", "2027-01-01")], 4), [], NOW);
    expect(daySix.weeks).toHaveLength(1);
    expect(daySix.weeks[0].exams).toHaveLength(1);
    const daySeven = buildStudyPlan(planner([subject("Mathematics", "2027-01-02")], 4), [], NOW);
    expect(daySeven.weeks).toHaveLength(2);
    expect(daySeven.weeks[0].exams).toEqual([]);
    expect(daySeven.weeks[1].exams).toHaveLength(1);
  });

  it("leaves past exam dates out gracefully", () => {
    const mixed = buildStudyPlan(
      planner([subject("Mathematics", "2026-12-20"), subject("Biology", "2027-01-02")], 8),
      [],
      NOW,
    );
    expect(mixed.weeks).toHaveLength(2);
    expect(mixed.note).toContain("1 past exam date");
    expect(mixed.examCount).toBe(1);
    expect(mixed.nextExam?.label).toBe("AQA GCSE Biology");
    expect(
      mixed.weeks.flatMap((week) => week.blocks).some((block) => block.subject === "Mathematics"),
    ).toBe(false);

    const allPast = buildStudyPlan(planner([subject("Mathematics", "2026-01-01")], 8), [], NOW);
    expect(allPast.weeks).toEqual([]);
    expect(allPast.nextExam).toBeNull();
    expect(allPast.note).toContain("passed");
    expect(allPast.totalHours).toBe(0);
  });

  it("builds a general four-week plan for subjects without dates", () => {
    const plan = buildStudyPlan(planner([subject("Mathematics", "")], 6), [], NOW);
    expect(plan.weeks).toHaveLength(4);
    expect(plan.totalHours).toBe(24);
    expect(plan.examCount).toBe(0);
    expect(plan.nextExam).toBeNull();
    expect(plan.note).toContain("Add exam dates");
    const topics = plan.weeks.map((week) => week.blocks[0].topic);
    expect(new Set(topics).size).toBe(4);
    expect(plan.weeks[3].blocks[0].topicHref).toBe("/gcse/aqa/mathematics/");
  });

  it("uses A-Level archive links for A-Level fallback topics", () => {
    const plan = buildStudyPlan(
      planner([subject("French", "", { qual: "A-Level", board: "Edexcel" })], 4),
      [],
      NOW,
    );
    expect(plan.weeks[0].blocks[0].label).toBe("Edexcel A-Level French");
    expect(plan.weeks[0].blocks[0].topicHref).toBe("/courses/a-level/edexcel/french/");
    // No Edexcel A-Level French notes exist in the notes map yet.
    expect(plan.weeks[0].blocks[0].notesHref).toBeNull();
  });

  it("caps far-off exams at sixteen weeks and says so", () => {
    const plan = buildStudyPlan(planner([subject("Mathematics", "2027-12-31")], 5), [], NOW);
    expect(plan.weeks).toHaveLength(16);
    expect(plan.totalHours).toBe(80);
    expect(plan.note).toContain("16 weeks");
    expect(plan.weeks[15].endDate).toBe("2027-04-16");
    expect(plan.nextExam?.daysLeft).toBe(370);
  });

  it("gives more hours to the more urgent exam and always sums to weekly hours", () => {
    const plan = buildStudyPlan(
      planner([subject("Mathematics", "2027-01-25"), subject("Biology", "2026-12-28")], 10),
      [],
      NOW,
    );
    const week = plan.weeks[0];
    const maths = week.blocks.filter((block) => block.subject === "Mathematics");
    const biology = week.blocks.filter((block) => block.subject === "Biology");
    const sum = (blocks: typeof week.blocks) =>
      blocks.reduce((total, block) => total + block.hours, 0);
    expect(sum(week.blocks)).toBe(10);
    expect(week.totalHours).toBe(10);
    expect(sum(biology)).toBeGreaterThan(sum(maths));
    expect(week.blocks[0].subject).toBe("Biology");
  });

  it("spreads half-hour blocks across every active subject when hours allow", () => {
    const plan = buildStudyPlan(
      planner(
        [
          subject("Mathematics", "2027-01-10"),
          subject("Biology", "2027-01-20"),
          subject("Chemistry", "2027-01-30"),
        ],
        5,
      ),
      [],
      NOW,
    );
    for (const week of plan.weeks) {
      expect(week.totalHours).toBe(5);
      for (const block of week.blocks) {
        expect(Number.isInteger(block.hours * 2)).toBe(true);
        expect(block.hours).toBeGreaterThanOrEqual(0.5);
      }
    }
    const firstWeekSubjects = new Set(plan.weeks[0].blocks.map((block) => block.subject));
    expect(firstWeekSubjects.size).toBe(3);
  });

  it("still respects tiny weekly hours with more subjects than half-hour slots", () => {
    const plan = buildStudyPlan(
      planner(
        [
          subject("Mathematics", "2027-01-01"),
          subject("Biology", "2027-03-01"),
          subject("Chemistry", "2027-06-01"),
        ],
        1,
      ),
      [],
      NOW,
    );
    expect(plan.weeks[0].totalHours).toBe(1);
    expect(plan.weeks[0].blocks).toHaveLength(2);
    // The two most urgent subjects get the two half-hour units.
    expect(plan.weeks[0].blocks.map((block) => block.subject)).toEqual(["Mathematics", "Biology"]);
  });

  it("prioritises weak topics weakest first and gives them more time", () => {
    const weak = [
      weakTopic({ topic: "Geometry", percent: 55, href: "/papers/geometry" }),
      weakTopic({ topic: "Number", percent: 25, href: "/papers/number" }),
      weakTopic({ topic: "Algebra", percent: 40, href: "/papers/algebra" }),
    ];
    const plan = buildStudyPlan(
      planner([subject("Mathematics", "2027-01-05", { tier: "Foundation" })], 8),
      weak,
      NOW,
    );
    const blocks = plan.weeks[0].blocks;
    expect(blocks.map((block) => block.topic)).toEqual(["Number", "Algebra", "Geometry"]);
    expect(blocks.every((block) => block.weak)).toBe(true);
    expect(blocks[0].percent).toBe(25);
    expect(blocks[0].topicHref).toBe("/papers/number");
    // A paper link is not a note link, so the block falls back to the notes index.
    expect(blocks[0].notesHref).toBe("/courses/aqa-maths-foundation/study-notes/");
    expect(blocks[0].notesKind).toBe("subject");
    expect(blocks[0].hours).toBeGreaterThan(blocks[2].hours);
    expect(blocks.reduce((total, block) => total + block.hours, 0)).toBe(8);
    // The weakest topic stays first in later weeks too.
    expect(plan.weeks[1].blocks[0].topic).toBe("Number");
  });

  it("matches weak topics even when the mock subject carries a tier suffix", () => {
    const weak = [weakTopic({ subject: "Mathematics (Foundation)", topic: "Ratio", percent: 30 })];
    const plan = buildStudyPlan(planner([subject("Mathematics", "2027-01-05")], 6), weak, NOW);
    expect(plan.weeks[0].blocks[0].topic).toBe("Ratio");
    expect(plan.weeks[0].blocks[0].weak).toBe(true);
  });

  it("keeps a direct note href on a weak topic block", () => {
    const direct = "/courses/aqa-maths-higher/study-notes/algebra-notation/";
    const weak = [weakTopic({ topic: "Algebra", href: direct, percent: 35 })];
    const plan = buildStudyPlan(
      planner([subject("Mathematics", "2027-01-05", { subject: "Mathematics" })], 6),
      weak,
      NOW,
    );
    expect(plan.weeks[0].blocks[0].notesHref).toBe(direct);
    expect(plan.weeks[0].blocks[0].topicHref).toBe(direct);
    expect(plan.weeks[0].blocks[0].notesKind).toBe("topic");
  });

  it("gives a weak subject more hours than a stronger subject with the same exam date", () => {
    const plan = buildStudyPlan(
      planner([subject("Mathematics", "2027-01-20"), subject("Biology", "2027-01-20")], 10),
      [weakTopic({ subject: "Mathematics", topic: "Algebra", percent: 20 })],
      NOW,
    );
    const blocks = plan.weeks[0].blocks;
    const mathsHours = blocks
      .filter((block) => block.subject === "Mathematics")
      .reduce((total, block) => total + block.hours, 0);
    const biologyHours = blocks
      .filter((block) => block.subject === "Biology")
      .reduce((total, block) => total + block.hours, 0);
    expect(mathsHours).toBeGreaterThan(biologyHours);
    expect(mathsHours + biologyHours).toBe(10);
  });

  it("does not schedule a subject after its exam has passed", () => {
    // Biology is first (in 2 days), Mathematics is later (in 16 days).
    const plan = buildStudyPlan(
      planner([subject("Biology", "2026-12-28"), subject("Mathematics", "2027-01-11")], 8),
      [],
      NOW,
    );
    expect(plan.weeks).toHaveLength(3);
    expect(plan.weeks[0].blocks.some((block) => block.subject === "Mathematics")).toBe(true);
    // Week 2 starts on day 7, which is before 16 January, so both are active.
    // Week 1's Biology exam has passed, but week 1 itself still has both.
    expect(plan.weeks[2].blocks.some((block) => block.subject === "Biology")).toBe(false);
    expect(plan.weeks[2].blocks.some((block) => block.subject === "Mathematics")).toBe(true);
  });
});

describe("guest mock reader for weak topics", () => {
  it("reads guest mocks defensively from the shared local storage key", () => {
    const storage = memoryStorage({
      [GUEST_MOCK_STORAGE_KEY]: JSON.stringify({
        version: 1,
        pinned: [],
        mocks: [
          {
            qual: "GCSE",
            board: "AQA",
            subject: "Mathematics",
            tier: "Higher",
            mock_date: "2026-12-01",
            marks: { paper1: 40 },
            max_marks: { paper1: 80 },
          },
          { qual: "GCSE", board: "AQA" },
        ],
      }),
    });
    const mocks = readGuestMocks(storage);
    expect(mocks).toHaveLength(1);
    expect(mocks[0].subject).toBe("Mathematics");
    expect(readGuestMocks(memoryStorage({ [GUEST_MOCK_STORAGE_KEY]: "{bad" }))).toEqual([]);
    expect(readGuestMocks(memoryStorage({ [GUEST_MOCK_STORAGE_KEY]: '{"mocks":"no"}' }))).toEqual(
      [],
    );
    expect(readGuestMocks(null)).toEqual([]);
  });
});

describe("planToCsv", () => {
  it("exports every week with weak topics, exam rows and escaped cells", () => {
    const weak = [
      weakTopic({
        topic: 'Algebra, brackets "x"',
        percent: 25,
      }),
    ];
    const plan = buildStudyPlan(planner([subject("Mathematics", "2027-01-05")], 6), weak, NOW);
    const csv = planToCsv(plan);
    expect(csv.split("\r\n")[0]).toBe(
      '"Week","Start date","End date","Subject","Topic","Focus","Hours","Link"',
    );
    expect(csv).toContain('"Weak topic"');
    expect(csv).toContain('"Algebra, brackets ""x"""');
    expect(csv).toContain('"Exam"');
    expect(csv).toContain('"Exam day"');
    const dataRows = csv.split("\r\n").slice(1);
    expect(dataRows.length).toBeGreaterThan(1);
    for (const row of dataRows) {
      expect(row.startsWith('"')).toBe(true);
    }
  });

  it("exports a clear empty-week row when there are no blocks", () => {
    const csv = planToCsv({
      today: "2026-12-26",
      weeks: [
        {
          weekNumber: 1,
          startDate: "2026-12-26",
          endDate: "2027-01-01",
          totalHours: 0,
          blocks: [],
          exams: [],
        },
      ],
      totalHours: 0,
      nextExam: null,
      examCount: 0,
      note: null,
    });
    expect(csv).toContain('"No active subjects this week"');
  });
});

describe("labels and links", () => {
  it("builds readable labels and subject links", () => {
    expect(plannerSubjectLabel(subject("Mathematics", ""))).toBe("AQA GCSE Mathematics");
    expect(plannerSubjectLabel(subject("French", "", { qual: "A-Level", board: "Edexcel" }))).toBe(
      "Edexcel A-Level French",
    );
    expect(subjectHref(subject("Mathematics", ""))).toBe("/gcse/aqa/mathematics/");
    expect(subjectHref(subject("French", "", { qual: "A-Level", board: "Edexcel" }))).toBe(
      "/courses/a-level/edexcel/french/",
    );
  });
});

describe("revision notes links", () => {
  it("resolves AQA, Edexcel and OCR subjects to their matching notes course", () => {
    expect(notesHrefForSubject(subject("Biology", ""))).toBe("/courses/biology/study-notes/");
    // Tiered subjects never silently pick Foundation or Higher.
    expect(notesHrefForSubject(subject("Mathematics", ""))).toBeNull();
    expect(notesHrefForSubject(subject("Mathematics", "", { tier: "Foundation" }))).toBe(
      "/courses/aqa-maths-foundation/study-notes/",
    );
    expect(notesHrefForSubject(subject("Mathematics", "", { tier: "Higher" }))).toBe(
      "/courses/aqa-maths-higher/study-notes/",
    );
    expect(notesTierOptionsForSubject(subject("Mathematics", ""))).toEqual([
      "Foundation",
      "Higher",
    ]);
    expect(notesTierOptionsForSubject(subject("Biology", ""))).toEqual([]);
    expect(notesTierOptionsForSubject(subject("Mathematics (Higher)", ""))).toEqual([]);
    expect(
      notesHrefForSubject(subject("English Literature A", "", { qual: "A-Level", board: "AQA" })),
    ).toBe("/courses/aqa-a-level-english-literature/study-notes/");
    expect(
      notesHrefForSubject(subject("French (Foundation) (1F 2F)", "", { board: "Edexcel" })),
    ).toBe("/courses/edexcel-french-foundation/study-notes/");
    expect(notesHrefForSubject(subject("French (Higher) (1F 2F)", "", { board: "Edexcel" }))).toBe(
      "/courses/edexcel-french-higher/study-notes/",
    );
    expect(
      notesHrefForSubject(subject("English Language 2.0 (01 02)", "", { board: "Edexcel" })),
    ).toBe("/courses/edexcel-english-language-2/study-notes/");
    expect(notesHrefForSubject(subject("English Language (01 02)", "", { board: "Edexcel" }))).toBe(
      "/courses/edexcel-english-language/study-notes/",
    );
  });

  it("keeps OCR A/B routes separate and ignores level codes when matching", () => {
    expect(
      notesHrefForSubject(subject("Biology A (Gateway Science) (J247H)", "", { board: "OCR" })),
    ).toBe("/courses/ocr-biology/study-notes/");
    expect(
      notesHrefForSubject(
        subject("Biology B (Twenty First Century Science) (J257F)", "", { board: "OCR" }),
      ),
    ).toBe("/courses/ocr-b-biology/study-notes/");
    expect(notesHrefForSubject(subject("History A", "", { board: "OCR" }))).toBe(
      "/courses/ocr-history-a/study-notes/",
    );
    expect(notesHrefForSubject(subject("History B", "", { board: "OCR" }))).toBe(
      "/courses/ocr-history-b/study-notes/",
    );
    expect(notesHrefForSubject(subject("Mathematics (J560H)", "", { board: "OCR" }))).toBe(
      "/courses/ocr-maths-higher/study-notes/",
    );
    expect(notesHrefForSubject(subject("Mathematics (J560F)", "", { board: "OCR" }))).toBe(
      "/courses/ocr-maths-foundation/study-notes/",
    );
  });

  it("returns real topic notes for fallback blocks and keeps tiers apart", () => {
    const foundation = notesTopicsForSubject(subject("Mathematics", "", { tier: "Foundation" }));
    const higher = notesTopicsForSubject(subject("Mathematics", "", { tier: "Higher" }));
    expect(foundation.length).toBeGreaterThan(2);
    expect(foundation[0]).toEqual({
      title: "N1 Ordering numbers and inequalities",
      href: "/courses/aqa-maths-foundation/study-notes/8300-n1-ordering-numbers-and-inequalities/",
    });
    expect(higher[0].href).toContain("/courses/aqa-maths-higher/study-notes/");
    // Without a chosen tier there is no silent topic fallback.
    expect(notesTopicsForSubject(subject("Mathematics", ""))).toEqual([]);
  });

  it("returns null when a subject has no matching notes yet", () => {
    expect(
      notesLinkForSubject(subject("French", "", { qual: "A-Level", board: "Edexcel" })),
    ).toBeNull();
    expect(
      notesHrefForSubject(subject("Accounting", "", { qual: "A-Level", board: "AQA" })),
    ).toBeNull();
  });

  it("resolves every notes course in the notes map back to itself", () => {
    const courses =
      (
        NOTES_MAP as {
          courses?: { courseSlug: string; sectionSlug: string; courseTitle: string }[];
        }
      ).courses ?? [];
    expect(courses.length).toBeGreaterThan(100);
    for (const course of courses) {
      const match = /^(AQA|Edexcel|OCR|WJEC|Eduqas|CCEA)\s+(GCSE|A-Level)\s+(.+)$/i.exec(
        course.courseTitle,
      );
      expect(match, course.courseTitle).not.toBeNull();
      const href = notesHrefForSubject({
        qual: match![2],
        board: match![1],
        subject: match![3],
      });
      expect(href, course.courseTitle).toBe(`/courses/${course.courseSlug}/${course.sectionSlug}/`);
    }
  });

  it("keeps a chosen tier in storage and in the subject label", () => {
    const id = makeSubjectId("GCSE", "AQA", "Mathematics", "Higher");
    const data = normalizePlanner({
      version: 1,
      hoursPerWeek: 6,
      subjects: [
        {
          id,
          qual: "GCSE",
          board: "AQA",
          subject: "Mathematics",
          tier: "Higher",
          examDate: "2027-06-01",
        },
      ],
    });
    expect(data.subjects[0].id).toBe(id);
    expect(data.subjects[0].tier).toBe("Higher");
    expect(plannerSubjectLabel(data.subjects[0])).toBe("AQA GCSE Mathematics (Higher)");
    expect(notesHrefForSubject(data.subjects[0])).toBe("/courses/aqa-maths-higher/study-notes/");
  });

  it("recognises note hrefs and keeps other links separate", () => {
    expect(isNotesHref("/courses/biology/study-notes/")).toBe(true);
    expect(isNotesHref("/courses/biology/study-notes/4-1-cell-biology/")).toBe(true);
    expect(isTopicNotesHref("/courses/biology/study-notes/")).toBe(false);
    expect(isTopicNotesHref("/courses/biology/study-notes/4-1-cell-biology/")).toBe(true);
    expect(isNotesHref("/gcse/aqa/biology/")).toBe(false);
    expect(isNotesHref("/papers/number")).toBe(false);
    expect(isNotesHref("")).toBe(false);
    expect(isNotesHref(null)).toBe(false);
  });
});
