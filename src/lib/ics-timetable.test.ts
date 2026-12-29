import { describe, expect, it } from "vitest";

import { buildIcsText, icsEscape, icsFilename, parseDurationMinutes } from "./ics-timetable";

describe("icsEscape", () => {
  it("escapes a backslash", () => {
    expect(icsEscape("a\\b")).toBe("a\\\\b");
  });
  it("escapes a comma", () => {
    expect(icsEscape("a,b")).toBe("a\\,b");
  });
  it("escapes a semicolon", () => {
    expect(icsEscape("a;b")).toBe("a\\;b");
  });
  it("escapes a newline", () => {
    expect(icsEscape("a\nb")).toBe("a\\nb");
  });
  it("handles all three together", () => {
    expect(icsEscape("a\\,b;c\nd")).toBe("a\\\\\\,b\\;c\\nd");
  });
  it("keeps plain text unchanged", () => {
    expect(icsEscape("Biology Paper 1")).toBe("Biology Paper 1");
  });
});

describe("parseDurationMinutes", () => {
  it("parses '1h 45m'", () => {
    expect(parseDurationMinutes("1h 45m")).toBe(105);
  });
  it("parses '2h'", () => {
    expect(parseDurationMinutes("2h")).toBe(120);
  });
  it("parses '35m'", () => {
    expect(parseDurationMinutes("35m")).toBe(35);
  });
  it("parses '1h30m'", () => {
    expect(parseDurationMinutes("1h30m")).toBe(90);
  });
  it("parses '1h 30m'", () => {
    expect(parseDurationMinutes("1h 30m")).toBe(90);
  });
  it("parses '1h / 45m' with slash", () => {
    expect(parseDurationMinutes("1h / 45m")).toBe(105);
  });
  it("returns 1 minute for '1m'", () => {
    expect(parseDurationMinutes("1m")).toBe(1);
  });
  it("returns 60 for empty string", () => {
    expect(parseDurationMinutes("")).toBe(60);
  });
  it("returns 60 for unparseable input", () => {
    expect(parseDurationMinutes("no duration")).toBe(60);
  });
});

describe("icsFilename", () => {
  it("builds a sensible filename", () => {
    expect(icsFilename("AQA", 2027, 4)).toBe("AQA-Summer-2027-2027-05.ics");
  });
  it("pads the month", () => {
    expect(icsFilename("OCR", 2027, 0)).toBe("OCR-Summer-2027-2027-01.ics");
  });
});

describe("buildIcsText", () => {
  const sampleExams = [
    {
      id: "AQA:2027-05-12:AM:8461/1F:0",
      date: "2027-05-12",
      session: "AM",
      qualification: "GCSE",
      subject: "Biology",
      component: "Paper 1",
      code: "8461/1F",
      duration: "1h 45m",
      board: "AQA",
    },
    {
      id: "AQA:2027-05-12:PM:8461/2F:1",
      date: "2027-05-12",
      session: "PM",
      qualification: "GCSE",
      subject: "Biology",
      component: "Paper 2",
      code: "8461/2F",
      duration: "1h 45m",
      board: "AQA",
    },
    {
      id: "AQA:2027-06-09:AM:8461/2F:2",
      date: "2027-06-09",
      session: "AM",
      qualification: "GCSE",
      subject: "Biology",
      component: "Paper 2",
      code: "8461/2F",
      duration: "1h 45m",
      board: "AQA",
    },
    {
      id: "AQA:2027-05-13:untiered:8100/2:3",
      date: "2027-05-13",
      session: "",
      qualification: "GCSE",
      subject: "Citizenship Studies",
      component: "Paper 2",
      code: "8100/2",
      duration: "1h 45m",
      board: "AQA",
    },
  ];

  it("produces a valid VCALENDAR skeleton", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: sampleExams });
    expect(text).toMatch(/^BEGIN:VCALENDAR\r\n/);
    expect(text).toContain("VERSION:2.0");
    expect(text).toContain("PRODID:-//GradeBoundaryExplorer//Summer 2027 exam timetable//EN");
    expect(text).toContain("END:VCALENDAR\r\n");
  });

  it("contains one VEVENT per exam in the chosen month", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: sampleExams });
    // sampleExams has 4 exams: 3 in May (month 4), 1 in June.
    // buildIcsText filters to the chosen month, so only 3 events.
    expect(text.match(/BEGIN:VEVENT/g)?.length).toBe(3);
    expect(text.match(/END:VEVENT/g)?.length).toBe(3);
  });

  it("only includes exams in the chosen month", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: sampleExams });
    // May (month 4) exams should appear, June exam should not.
    expect(text).toContain("DTSTART:20270512T090000");
    expect(text).toContain("DTSTART:20270512T130000");
    expect(text).toContain("DTSTART;VALUE=DATE:20270513");
    expect(text).not.toContain("DTSTART:20270609T090000");
  });

  it("builds a timed event for an AM exam", () => {
    const text = buildIcsText({
      board: "AQA",
      year: 2027,
      month: 4,
      exams: sampleExams.slice(0, 1),
    });
    expect(text).toContain("DTSTART:20270512T090000");
    expect(text).toContain("DTEND:20270512T104500");
    expect(text).not.toContain("DTSTART;VALUE=DATE");
  });

  it("builds a timed event for a PM exam", () => {
    const text = buildIcsText({
      board: "AQA",
      year: 2027,
      month: 4,
      exams: sampleExams.slice(1, 2),
    });
    expect(text).toContain("DTSTART:20270512T130000");
    expect(text).toContain("DTEND:20270512T144500");
  });

  it("builds an all-day event for an exam with no session", () => {
    const text = buildIcsText({
      board: "AQA",
      year: 2027,
      month: 4,
      exams: sampleExams.slice(3, 4),
    });
    expect(text).toContain("DTSTART;VALUE=DATE:20270513");
    expect(text).toContain("DTEND;VALUE=DATE:20270513");
    expect(text).not.toMatch(/DTSTART:20270513T/);
  });

  it("uses the exam id as a stable UID", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: sampleExams });
    expect(text).toContain("UID:AQA:2027-05-12:AM:8461/1F:0");
    expect(text).toContain("UID:AQA:2027-05-12:PM:8461/2F:1");
  });

  it("sets SUMMARY to subject + component", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: sampleExams });
    expect(text).toContain("SUMMARY:Biology Paper 1");
    expect(text).toContain("SUMMARY:Biology Paper 2");
    expect(text).toContain("SUMMARY:Citizenship Studies Paper 2");
  });

  it("escapes a comma and semicolon in summary and description", () => {
    const exams = [
      {
        id: "X:1",
        date: "2027-05-12",
        session: "AM",
        qualification: "GCSE",
        subject: "History, War",
        component: "Paper 1; Option A",
        code: "H1",
        duration: "2h",
        board: "X",
      },
    ];
    const text = buildIcsText({ board: "X", year: 2027, month: 4, exams });
    expect(text).toContain("SUMMARY:History\\, War Paper 1\\; Option A");
    expect(text).toContain("DESCRIPTION:X · GCSE");
    expect(text).toContain("Code: H1");
  });

  it("includes a note that times are defaults", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: sampleExams });
    // The description is escaped; the note text (without commas) survives as-is.
    expect(text).toContain("Start time is a default (AM 09:00 / PM 13:00) because the board timetable data records only the date and session");
    expect(text).toContain("not a clock time.");
  });

  it("returns a valid but empty calendar when there are no exams", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: [] });
    expect(text).toMatch(/^BEGIN:VCALENDAR\r\n/);
    expect(text).toContain("SUMMARY:No Summer 2027 exams for this board and month");
    expect(text).toContain("END:VCALENDAR\r\n");
    expect(text.match(/BEGIN:VEVENT/g)?.length).toBe(1);
  });

  it("sets DTSTAMP to now (YYYYMMDDTHHMMSSZ)", () => {
    const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams: sampleExams });
    const m = text.match(/DTSTAMP:(\d{8}T\d{6}Z)/);
    expect(m).not.toBeNull();
    expect(m?.[1]).toMatch(/^\d{8}T\d{6}Z$/);
  });
});
