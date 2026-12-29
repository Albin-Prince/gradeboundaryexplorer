/**
 * Build a Summer 2027 exam timetable iCalendar (.ics) file for one board +
 * one year-month.
 *
 * The source timetable data (src/data/timetables/*.json) records only the exam
 * date and the session (AM/PM). It does not include clock times. To produce a
 * usable calendar file we apply sensible defaults:
 *   - AM sessions → start 09:00 local time
 *   - PM sessions → start 13:00 local time
 *   - An exam with no session (untiered writing/terminal or other) is treated as
 *     all-day on its date.
 *   - Durations are parsed from strings like "1h 45m", "2h", "35m". If parsing
 *     fails the event is given a 1-hour duration as a fallback.
 *
 * Each event is:
 *   - UID: stable, derived from the exam id from @/lib/exam-timetable.
 *   - DTSTART/DTEND: derived from the date + session default time. All-day events
 *     use DATE only (no time, no VTIMEZONE).
 *   - SUMMARY: subject + component, e.g. "Biology Paper 1".
 *   - DESCRIPTION: board + qualification + code + duration + a note that times are
 *     defaults because the source data has no clock time.
 *
 * This exports a single function used by the calendar and list routes. The routes
 * offer one download per chosen board + month; the browser downloads a Blob, there
 * is no backend.
 */

export type IcsExam = {
  id: string;
  date: string;
  session: string;
  qualification: string;
  subject: string;
  component: string;
  code: string;
  duration: string;
  board: string;
};

export type IcsOptions = {
  board: string;
  year: number;
  month: number;
  exams: IcsExam[];
};

export type IcsEvent = {
  uid: string;
  summary: string;
  description: string;
  isAllDay: boolean;
  start: string; // YYYY-MM-DD for all-day, YYYY-MM-DDTHH:mm:ss for timed
  end: string;
  stamp: string;
};

const LOCAL_TZ_OFFSET = new Date().getTimezoneOffset(); // minutes, local only
const PAD = (n: number) => (n < 10 ? `0${n}` : `${n}`);

/** Parse a duration string like "1h 45m", "2h", "35m", "1h30m" into minutes. */
export function parseDurationMinutes(duration: string): number {
  const trimmed = duration.trim();
  if (!trimmed) return 60;

  const hours = new RegExp(/^((?:\d+)\s*\/?\s*hr?s?)?\s*((?:\d+)\s*\/?\s*m(?:in)?)?$/i);
  const m = trimmed.toLowerCase().replace(/\s+/g, " ");
  const hourMatch = m.match(/^(\d+(?:\.\d+)?)\s*\/?\s*hr?s?$/);
  const minMatch = m.match(/^(\d+(?:\.\d+)?)\s*\/?\s*(?:m(?:in)?)?$/);

  if (hourMatch && !minMatch) {
    return Math.round(Number(hourMatch[1]) * 60);
  }
  if (minMatch && !hourMatch) {
    return Math.max(1, Math.round(Number(minMatch[1])));
  }

  // Mixed form: "1h 45m" or "1h30m"
  const h = m.match(/(\d+(?:\.\d+)?)\s*hr?s?/);
  const mn = m.match(/(\d+(?:\.\d+)?)\s*(?:m(?:in)?)?$/);
  const hh = h ? Number(h[1]) : 0;
  const mm = mn ? Number(mn[1]) : 0;
  if (hh || mm) return Math.max(1, Math.round(hh * 60 + mm));
  return 60;
}

/** Derive a start time from session. AM → 09:00, PM → 13:00. */
function sessionStartTime(session: string): { hour: number; minute: number } {
  const s = session.trim().toUpperCase();
  if (s === "AM") return { hour: 9, minute: 0 };
  if (s === "PM") return { hour: 13, minute: 0 };
  return { hour: 9, minute: 0 };
}

/** Build the all-day or timed DTSTART/DTEND strings. */
function buildDateStrings(
  isoDate: string,
  isAllDay: boolean,
  startHour: number,
  startMinute: number,
  durationMinutes: number,
): { start: string; end: string } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    // Fallback: treat as all-day on today if the date is unparseable.
    const today = new Date().toISOString().slice(0, 10);
    const compact = today.replace(/-/g, "");
    return {
      start: compact,
      end: compact,
    };
  }
  const [, y, m, d] = match;
  if (isAllDay) {
    const compact = `${y}${m}${d}`;
    return { start: compact, end: compact };
  }
  const startMin = startHour * 60 + startMinute;
  const endMin = startMin + durationMinutes;
  const endHour = Math.floor(endMin / 60) % 24;
  const endMinute = endMin % 60;
  return {
    start: `${y}${m}${d}T${PAD(startHour)}${PAD(startMinute)}00`,
    end: `${y}${m}${d}T${PAD(endHour)}${PAD(endMinute)}00`,
  };
}

/**
 * Escape a property value for iCalendar: strip/replace NL, escape commas,
 * semicolons and backslashes.
 */
export function icsEscape(value: string): string {
  const v = String(value ?? "");
  return v
    .replace(/\\/g, "\\\\")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;")
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "");
}

/**
 * Build one event block from an exam row.
 */
function eventBlock(e: IcsEvent): string {
  const lines = [
    "BEGIN:VEVENT",
    `UID:${e.uid}`,
    `DTSTAMP:${e.stamp}`,
    `DTSTART${e.isAllDay ? ";VALUE=DATE" : ""}:${e.start}`,
    `DTEND${e.isAllDay ? ";VALUE=DATE" : ""}:${e.end}`,
    `SUMMARY:${icsEscape(e.summary)}`,
    `DESCRIPTION:${icsEscape(e.description)}`,
    "END:VEVENT",
  ];
  return lines.join("\r\n") + "\r\n";
}

/**
 * Build the full .ics text for one board + year-month.
 *
 * Usage in the routes:
 *   import { buildIcsText } from "@/lib/ics-timetable";
 *   const text = buildIcsText({ board: "AQA", year: 2027, month: 4, exams });
 *   const blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
 *   const url = URL.createObjectURL(blob);
 *   // trigger download with <a download="..." href={url}>
 */
function inMonth(exam: IcsExam, year: number, month: number): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(exam.date);
  if (!match) return false;
  const [, ey, em] = match;
  return Number(ey) === year && Number(em) === month + 1;
}

/**
 * Filter exams to a specific board + year-month, then build the .ics.
 * The routes pass the full filtered-by-board list and the chosen month; this
 * function narrows it to the month so one file = one board + one month.
 */
export function buildIcsText(opts: IcsOptions): string {
  const { board, year, month, exams } = opts;
  const filtered = exams.filter((exam) => inMonth(exam, year, month));

  if (!filtered.length) {
    // Return a valid but empty calendar.
    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//GradeBoundaryExplorer//Summer 2027 exam timetable//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLIC",
      "BEGIN:VEVENT",
      "UID:empty",
      "DTSTAMP:20000101T000000Z",
      "DTSTART;VALUE=DATE:20000101",
      "DTEND;VALUE=DATE:20000101",
      "SUMMARY:No Summer 2027 exams for this board and month",
      "DESCRIPTION:No exams were found for the selected board and month.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n") + "\r\n";
  }

  const now = new Date();
  const stamp = `${PAD(now.getFullYear())}${PAD(now.getMonth() + 1)}${PAD(now.getDate())}T${PAD(now.getHours())}${PAD(now.getMinutes())}${PAD(now.getSeconds())}Z`;

  const events: IcsEvent[] = filtered.map((exam) => {
    const durationMinutes = parseDurationMinutes(exam.duration);
    const isAllDay = !exam.session || !["AM", "PM"].includes(exam.session.trim().toUpperCase());
    const { hour, minute } = sessionStartTime(exam.session);
    const { start, end } = buildDateStrings(exam.date, isAllDay, hour, minute, durationMinutes);

    const summary = `${exam.subject} ${exam.component}`.trim();
    const description = [
      `${exam.board} · ${exam.qualification}`,
      `Code: ${exam.code}`,
      `Duration: ${exam.duration}`,
      exam.session ? `Session: ${exam.session}` : "Session: not specified",
      "Start time is a default (AM 09:00 / PM 13:00) because the board timetable data records only the date and session, not a clock time.",
    ].join("\n");

    return {
      uid: exam.id,
      summary,
      description,
      isAllDay,
      start,
      end,
      stamp,
    };
  });

  const sorted = [...events].sort((a, b) => a.start.localeCompare(b.start));

  const header = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GradeBoundaryExplorer//Summer 2027 exam timetable//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLIC",
  ].join("\r\n") + "\r\n";

  const footer = "END:VCALENDAR\r\n";
  const body = sorted.map(eventBlock).join("");

  return header + body + footer;
}

/**
 * Suggested filename for a board + year-month download.
 */
export function icsFilename(board: string, year: number, month: number): string {
  const monthPadded = PAD(month + 1);
  const label = `${board}-Summer-2027`;
  return `${label}-${year}-${monthPadded}.ics`;
}
