import AQA_RAW from "@/data/timetables/aqa.json";
import CCEA_RAW from "@/data/timetables/ccea.json";
import EDEXCEL_RAW from "@/data/timetables/edexcel.json";
import EDUQAS_RAW from "@/data/timetables/eduqas.json";
import OCR_RAW from "@/data/timetables/ocr.json";
import WJEC_RAW from "@/data/timetables/wjec.json";

export type TimetableStatus = "published" | "not_published" | "partly_published";

export type RawExam = {
  date: string;
  session: string;
  qualification: string;
  subject: string;
  component: string;
  code: string;
  duration: string;
  tier?: string | null;
};

export type RawBoardTimetable = {
  board: string;
  series: string;
  status: string;
  sourcePage?: string;
  sourcePdf?: string;
  checkedAt?: string;
  notes?: string;
  exams?: RawExam[];
  [key: string]: unknown;
};

export type TimetableExam = RawExam & {
  board: string;
  id: string;
};

export type SourceLink = {
  label: string;
  url: string;
};

export type TimetableBoard = {
  board: string;
  series: string;
  status: TimetableStatus;
  sourcePage: string;
  sourcePdf: string;
  sourceLinks: SourceLink[];
  checkedAt: string;
  notes: string;
  exams: TimetableExam[];
};

export type TimetableFilters = {
  board?: string;
  qualification?: string;
  subject?: string;
  tier?: string;
  fromDate?: string;
  toDate?: string;
  query?: string;
};

export const UNTIERED_VALUE = "__untiered__";
export const ALL_VALUE = "";

const BOARD_ORDER = ["AQA", "Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];
const TIER_ORDER = ["Foundation", "Intermediate", "Higher"];

function normalizeStatus(value: string): TimetableStatus {
  if (value === "published" || value === "partly_published" || value === "not_published") {
    return value;
  }
  return "not_published";
}

function officialHttpUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

/** Collect every official source URL stored on a board record. */
export function sourceLinksFor(raw: RawBoardTimetable): SourceLink[] {
  const links: SourceLink[] = [];
  const seen = new Set<string>();
  const add = (label: string, value: unknown) => {
    if (typeof value !== "string") return;
    for (const piece of value.split("|")) {
      const url = officialHttpUrl(piece);
      if (!url || seen.has(url)) continue;
      seen.add(url);
      links.push({ label, url });
    }
  };

  add("Official timetable page", raw.sourcePage);
  const pdfs = raw.sourcePdfs;
  if (pdfs && typeof pdfs === "object" && !Array.isArray(pdfs)) {
    for (const [key, value] of Object.entries(pdfs as Record<string, unknown>)) {
      const keyLower = key.toLowerCase();
      const label =
        keyLower === "gcse"
          ? "GCSE timetable PDF"
          : keyLower === "alevel" || keyLower === "a-level"
            ? "A-Level timetable PDF"
            : `Timetable PDF (${key})`;
      add(label, value);
    }
  } else if (raw.sourcePdf) {
    add("Official timetable PDF", raw.sourcePdf);
  }
  add("A-Level timetable PDF", raw.sourcePdfAlevel);
  const spreadsheets = raw.sourceSpreadsheet;
  if (typeof spreadsheets === "string") {
    let index = 0;
    for (const piece of spreadsheets.split("|")) {
      const url = officialHttpUrl(piece);
      if (!url || seen.has(url)) continue;
      seen.add(url);
      index += 1;
      links.push({
        label: spreadsheets.includes("|") ? `Official timetable spreadsheet ${index}` : "Official timetable spreadsheet",
        url,
      });
    }
  }
  return links;
}

/** Build the normalised board object used by the page and tests. */
export function normaliseBoard(raw: RawBoardTimetable): TimetableBoard {
  const board = String(raw.board ?? "").trim();
  const exams = (Array.isArray(raw.exams) ? raw.exams : []).map((exam, index) => ({
    board,
    id: `${board}:${exam.date}:${exam.session}:${exam.code}:${index}`,
    date: String(exam.date ?? "").trim(),
    session: String(exam.session ?? "").trim().toUpperCase(),
    qualification: String(exam.qualification ?? "").trim(),
    subject: String(exam.subject ?? "").trim(),
    component: String(exam.component ?? "").trim(),
    code: String(exam.code ?? "").trim(),
    duration: String(exam.duration ?? "").trim(),
    tier: String(exam.tier ?? "").trim(),
  }));
  const sourceLinks = sourceLinksFor(raw);
  return {
    board,
    series: String(raw.series ?? "Summer 2026"),
    status: normalizeStatus(String(raw.status ?? "")),
    sourcePage: officialHttpUrl(raw.sourcePage) ?? "",
    sourcePdf: officialHttpUrl(raw.sourcePdf) ?? "",
    sourceLinks,
    checkedAt: String(raw.checkedAt ?? "").trim(),
    notes: String(raw.notes ?? "").trim(),
    exams,
  };
}

const RAW_BOARDS: RawBoardTimetable[] = [
  AQA_RAW as RawBoardTimetable,
  EDEXCEL_RAW as RawBoardTimetable,
  OCR_RAW as RawBoardTimetable,
  WJEC_RAW as RawBoardTimetable,
  EDUQAS_RAW as RawBoardTimetable,
  CCEA_RAW as RawBoardTimetable,
];

function boardRank(board: string): number {
  const index = BOARD_ORDER.findIndex((item) => item === board);
  return index === -1 ? 99 : index;
}

export const TIMETABLES: TimetableBoard[] = RAW_BOARDS.map(normaliseBoard).sort(
  (a, b) => boardRank(a.board) - boardRank(b.board) || a.board.localeCompare(b.board),
);

export type TimetableSummary = {
  boards: number;
  publishedBoards: number;
  unpublishedBoards: number;
  exams: number;
  series: string;
  checkedAt: string;
};

export function summariseTimetables(boards: TimetableBoard[] = TIMETABLES): TimetableSummary {
  const publishedBoards = boards.filter((board) => board.status === "published").length;
  return {
    boards: boards.length,
    publishedBoards,
    unpublishedBoards: boards.length - publishedBoards,
    exams: boards.reduce((total, board) => total + board.exams.length, 0),
    series: boards[0]?.series ?? "Summer 2026",
    checkedAt: boards.map((board) => board.checkedAt).filter(Boolean).sort().slice(-1)[0] ?? "",
  };
}

export function getStatusLabel(status: TimetableStatus): string {
  if (status === "published") return "Published";
  if (status === "partly_published") return "Partly published";
  return "Not published";
}

/** Format an ISO date (YYYY-MM-DD) without timezone drift. */
export function formatExamDate(isoDate: string, style: "short" | "long" = "short"): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (style === "long") {
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
      .format(date)
      .replace(",", "");
  }
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

/** Format the checked date (YYYY-MM-DD) for display. */
export function formatCheckedDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function tierLabel(tier: string): string {
  return tier ? tier : "Untiered";
}

export function boardSourceText(board: TimetableBoard): string {
  return `${board.board} ${board.series} · checked ${formatCheckedDate(board.checkedAt)}`;
}

/** Sort rows by date, then AM before PM, then board, subject, component and code. */
export function sortExams(exams: TimetableExam[]): TimetableExam[] {
  const sessionRank = (session: string) => (session === "AM" ? 0 : session === "PM" ? 1 : 2);
  return [...exams].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      sessionRank(a.session) - sessionRank(b.session) ||
      boardRank(a.board) - boardRank(b.board) ||
      a.subject.localeCompare(b.subject, "en") ||
      a.component.localeCompare(b.component, "en") ||
      a.code.localeCompare(b.code, "en"),
  );
}

type ScopeFilters = Pick<TimetableFilters, "board" | "qualification" | "subject" | "tier">;

function examQuery(exam: TimetableExam): string {
  return `${exam.subject} ${exam.component} ${exam.code}`.toLowerCase();
}

function inScope(exam: TimetableExam, filters: ScopeFilters): boolean {
  if (filters.board && exam.board !== filters.board) return false;
  if (filters.qualification && exam.qualification !== filters.qualification) return false;
  if (filters.subject && exam.subject !== filters.subject) return false;
  if (filters.tier) {
    if (filters.tier === UNTIERED_VALUE) {
      if (exam.tier) return false;
    } else if (exam.tier !== filters.tier) {
      return false;
    }
  }
  return true;
}

/** Exams matching every active filter, sorted in timetable order. */
export function filterExams(
  boards: TimetableBoard[] = TIMETABLES,
  filters: TimetableFilters = {},
): TimetableExam[] {
  const from = filters.fromDate?.trim() ?? "";
  const to = filters.toDate?.trim() ?? "";
  const query = filters.query?.trim().toLowerCase() ?? "";
  const rows = boards.flatMap((board) => board.exams).filter((exam) => {
    if (!inScope(exam, filters)) return false;
    if (from && exam.date < from) return false;
    if (to && exam.date > to) return false;
    if (query && !examQuery(exam).includes(query)) return false;
    return true;
  });
  return sortExams(rows);
}

/** Board choices with count and publish status for the status strip. */
export function boardChoices(boards: TimetableBoard[] = TIMETABLES): {
  board: string;
  status: TimetableStatus;
  statusLabel: string;
  count: number;
  checkedAt: string;
}[] {
  return boards.map((board) => ({
    board: board.board,
    status: board.status,
    statusLabel: getStatusLabel(board.status),
    count: board.exams.length,
    checkedAt: board.checkedAt,
  }));
}

/** Qualification choices that actually have rows under the current board. */
export function qualificationOptions(
  boards: TimetableBoard[] = TIMETABLES,
  filters: Pick<TimetableFilters, "board"> = {},
): string[] {
  const values = new Set<string>();
  for (const board of boards) {
    if (filters.board && board.board !== filters.board) continue;
    for (const exam of board.exams) if (exam.qualification) values.add(exam.qualification);
  }
  return [...values].sort((a, b) => {
    const rank = (value: string) => (value === "GCSE" ? 0 : value === "A-Level" ? 1 : 2);
    return rank(a) - rank(b) || a.localeCompare(b);
  });
}

/** Subject choices for the selected board and qualification. */
export function subjectOptions(
  boards: TimetableBoard[] = TIMETABLES,
  filters: Pick<TimetableFilters, "board" | "qualification" | "tier"> = {},
): string[] {
  const values = new Set<string>();
  for (const board of boards) {
    if (filters.board && board.board !== filters.board) continue;
    for (const exam of board.exams) {
      if (filters.qualification && exam.qualification !== filters.qualification) continue;
      if (filters.tier) {
        if (filters.tier === UNTIERED_VALUE ? Boolean(exam.tier) : exam.tier !== filters.tier) continue;
      }
      if (exam.subject) values.add(exam.subject);
    }
  }
  return [...values].sort((a, b) => a.localeCompare(b, "en"));
}

/** Named tier values present in the current board/qualification/subject scope. */
export function tierOptions(
  boards: TimetableBoard[] = TIMETABLES,
  filters: Pick<TimetableFilters, "board" | "qualification" | "subject"> = {},
): string[] {
  const values = new Set<string>();
  for (const board of boards) {
    if (filters.board && board.board !== filters.board) continue;
    for (const exam of board.exams) {
      if (filters.qualification && exam.qualification !== filters.qualification) continue;
      if (filters.subject && exam.subject !== filters.subject) continue;
      if (exam.tier) values.add(exam.tier);
    }
  }
  return [...values].sort((a, b) => {
    const aRank = TIER_ORDER.indexOf(a);
    const bRank = TIER_ORDER.indexOf(b);
    return (aRank === -1 ? 99 : aRank) - (bRank === -1 ? 99 : bRank) || a.localeCompare(b);
  });
}

/** Date bounds for the current board/qualification/subject/tier scope. */
export function dateBounds(
  boards: TimetableBoard[] = TIMETABLES,
  filters: ScopeFilters = {},
): { min: string; max: string } {
  let min = "";
  let max = "";
  for (const board of boards) {
    for (const exam of board.exams) {
      if (!inScope(exam, filters)) continue;
      if (!min || exam.date < min) min = exam.date;
      if (!max || exam.date > max) max = exam.date;
    }
  }
  return { min, max };
}

/** Number of distinct exam dates in a result list. */
export function countDateGroups(exams: TimetableExam[]): number {
  return new Set(exams.map((exam) => exam.date)).size;
}

/** Group sorted rows by date while keeping timetable order inside each day. */
export function groupExamsByDate(
  exams: TimetableExam[],
): { date: string; label: string; exams: TimetableExam[] }[] {
  const groups = new Map<string, TimetableExam[]>();
  for (const exam of sortExams(exams)) {
    const list = groups.get(exam.date);
    if (list) list.push(exam);
    else groups.set(exam.date, [exam]);
  }
  return [...groups.entries()].map(([date, dateExams]) => ({
    date,
    label: formatExamDate(date, "long"),
    exams: dateExams,
  }));
}
