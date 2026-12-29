import { boardSlug, subjectSlug } from "./subject-urls";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type PlannerSubject = {
  id: string;
  qual: string;
  board: string;
  subject: string;
  /** Optional tier for tiered subjects, e.g. "Foundation" or "Higher". */
  tier?: string;
  /** Exam date as a local calendar day (`YYYY-MM-DD`), or "" when not set. */
  examDate: string;
};

export type PlannerData = {
  version: 1;
  hoursPerWeek: number;
  subjects: PlannerSubject[];
  updatedAt?: string;
};

/** Shape returned by `computeWeakTopics` in `@/lib/topics`. */
export type PlannerWeakTopic = {
  qual: string;
  board: string;
  subject: string;
  topic: string;
  percent: number;
  attempts: number;
  href: string;
};

/** Minimal mock result shape needed to ask `computeWeakTopics` for weak topics. */
export type PlannerMockInput = {
  qual: string;
  board: string;
  subject: string;
  tier: string;
  mock_date?: string | null;
  mock_label?: string | null;
  marks?: Record<string, number> | null;
  max_marks?: Record<string, number> | null;
};

export type PlanBlock = {
  subjectId: string;
  qual: string;
  board: string;
  subject: string;
  label: string;
  topic: string;
  hours: number;
  topicHref: string;
  /** Matching revision notes: a direct topic note when known, else the course index. */
  notesHref: string | null;
  /** "topic" for a specific topic note, "subject" for the course notes index. */
  notesKind: "topic" | "subject" | null;
  weak: boolean;
  percent?: number;
};

export type PlanWeekExam = {
  subjectId: string;
  label: string;
  examDate: string;
  daysLeft: number;
};

export type PlanWeek = {
  weekNumber: number;
  startDate: string;
  endDate: string;
  totalHours: number;
  blocks: PlanBlock[];
  exams: PlanWeekExam[];
};

export type StudyPlan = {
  today: string;
  weeks: PlanWeek[];
  totalHours: number;
  nextExam: PlanWeekExam | null;
  examCount: number;
  note: string | null;
};

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

export const PLANNER_STORAGE_KEY = "gbe:planner:v1";
export const PLANNER_META_KEY = "planner";
export const DEFAULT_HOURS_PER_WEEK = 6;
export const MIN_HOURS_PER_WEEK = 1;
export const MAX_HOURS_PER_WEEK = 60;
export const MAX_PLAN_WEEKS = 16;
/* ------------------------------------------------------------------ */
/* Dates (local calendar days, never UTC-shifted)                      */
/* ------------------------------------------------------------------ */

export type DateParts = { year: number; month: number; day: number };

const pad2 = (value: number) => String(value).padStart(2, "0");

export function parseDateKey(value: string | null | undefined): DateParts | null {
  if (typeof value !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return { year, month, day };
}

/** Local calendar day of a Date as `YYYY-MM-DD`. */
export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/** Parse a date key as local midnight (so it never shifts a day in negative UTC offsets). */
export function dateKeyToLocalDate(value: string): Date | null {
  const parts = parseDateKey(value);
  if (!parts) return null;
  return new Date(parts.year, parts.month - 1, parts.day);
}

/** Add days to a date key, staying on local calendar days across DST changes. */
export function addDaysKey(value: string, days: number): string {
  const parts = parseDateKey(value);
  if (!parts) return value;
  return toDateKey(new Date(parts.year, parts.month - 1, parts.day + days));
}

/**
 * Whole calendar days from today until `dateStr` (local time). Returns 0 for
 * today, a negative number for a past date, and null for an invalid date.
 */
export function daysUntil(dateStr: string, now: Date = new Date()): number | null {
  const target = parseDateKey(dateStr);
  if (!target) return null;
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const targetUtc = Date.UTC(target.year, target.month - 1, target.day);
  return Math.round((targetUtc - todayUtc) / 86_400_000);
}

/** Short readable date label for a date key, e.g. "Sat 5 Jan". */
export function formatDateKey(value: string): string {
  const parts = parseDateKey(value);
  if (!parts) return value || "No date";
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

/** "in 24 days", "today", "yesterday" or "12 days ago". */
export function formatDaysFromToday(days: number): string {
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  if (days === -1) return "yesterday";
  return days > 0 ? `in ${days} days` : `${Math.abs(days)} days ago`;
}

/* ------------------------------------------------------------------ */
/* Data normalisation, storage and account merge                       */
/* ------------------------------------------------------------------ */

export function normalizeQual(value: string): string {
  const trimmed = String(value ?? "").trim();
  if (/^a[\s-]*level$/i.test(trimmed) || /^alevel$/i.test(trimmed) || /^al$/i.test(trimmed)) {
    return "A-Level";
  }
  if (/^gcse$/i.test(trimmed)) return "GCSE";
  return trimmed;
}

export function makeSubjectId(qual: string, board: string, subject: string, tier = ""): string {
  const base = `${normalizeQual(qual)}|${board.trim()}|${subject.trim()}`;
  return tier.trim() ? `${base}|${tier.trim()}` : base;
}

export function defaultPlanner(): PlannerData {
  return { version: 1, hoursPerWeek: DEFAULT_HOURS_PER_WEEK, subjects: [] };
}

function normalizeHours(value: unknown): number {
  const numeric = typeof value === "string" ? Number(value) : value;
  if (typeof numeric !== "number" || !Number.isFinite(numeric)) return DEFAULT_HOURS_PER_WEEK;
  return Math.min(MAX_HOURS_PER_WEEK, Math.max(MIN_HOURS_PER_WEEK, Math.round(numeric)));
}

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function normalizeSubject(raw: unknown): PlannerSubject | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Record<string, unknown>;
  const qual = normalizeQual(cleanText(item.qual, 20));
  const board = cleanText(item.board, 40);
  const subject = cleanText(item.subject, 120);
  if (!qual || !board || !subject) return null;
  const parsedDate = parseDateKey(typeof item.examDate === "string" ? item.examDate : "");
  const examDate = parsedDate
    ? toDateKey(new Date(parsedDate.year, parsedDate.month - 1, parsedDate.day))
    : "";
  const tier = cleanText(item.tier, 20);
  const id = cleanText(item.id, 240) || makeSubjectId(qual, board, subject, tier);
  return tier
    ? { id, qual, board, subject, tier, examDate }
    : { id, qual, board, subject, examDate };
}

/** Accepts unknown JSON and always returns a safe, usable planner object. */
export function normalizePlanner(value: unknown): PlannerData {
  if (!value || typeof value !== "object" || Array.isArray(value)) return defaultPlanner();
  const raw = value as Record<string, unknown>;
  const hoursPerWeek = normalizeHours(raw.hoursPerWeek);
  const subjects: PlannerSubject[] = [];
  const positions = new Map<string, number>();
  if (Array.isArray(raw.subjects)) {
    for (const entry of raw.subjects.slice(0, 30)) {
      const subject = normalizeSubject(entry);
      if (!subject) continue;
      const existing = positions.get(subject.id);
      if (existing != null) {
        subjects[existing] = subject;
      } else {
        positions.set(subject.id, subjects.length);
        subjects.push(subject);
      }
    }
  }
  const data: PlannerData = { version: 1, hoursPerWeek, subjects };
  if (typeof raw.updatedAt === "string" && raw.updatedAt) data.updatedAt = raw.updatedAt;
  return data;
}

export function parsePlanner(raw: unknown): PlannerData {
  if (typeof raw === "string") {
    try {
      return normalizePlanner(JSON.parse(raw));
    } catch {
      return defaultPlanner();
    }
  }
  return normalizePlanner(raw);
}

function defaultStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

type ReadableStorage = Pick<Storage, "getItem">;
type WritableStorage = Pick<Storage, "setItem">;

export function loadPlanner(storage: ReadableStorage | null = defaultStorage()): PlannerData {
  if (!storage) return defaultPlanner();
  try {
    return parsePlanner(storage.getItem(PLANNER_STORAGE_KEY));
  } catch {
    return defaultPlanner();
  }
}

export function savePlanner(
  data: PlannerData,
  storage: WritableStorage | null = defaultStorage(),
): PlannerData {
  const normalized = normalizePlanner({
    ...data,
    updatedAt: new Date().toISOString(),
  });
  if (storage) {
    try {
      storage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Storage can be full or blocked (private mode). The in-memory state still works.
    }
  }
  return normalized;
}

/** Plain object stored in Supabase auth user metadata under `planner`. */
export function plannerForMetadata(data: PlannerData): PlannerData {
  const normalized = normalizePlanner(data);
  return {
    version: 1,
    hoursPerWeek: normalized.hoursPerWeek,
    subjects: normalized.subjects,
  };
}

/** Read planner JSON from Supabase `user.user_metadata`, or null when absent/invalid. */
export function readPlannerMetadata(meta: unknown): PlannerData | null {
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) return null;
  const raw = (meta as Record<string, unknown>)[PLANNER_META_KEY];
  if (raw == null) return null;
  if (typeof raw === "string") {
    try {
      return normalizePlanner(JSON.parse(raw));
    } catch {
      return null;
    }
  }
  if (typeof raw !== "object") return null;
  return normalizePlanner(raw);
}

/**
 * Merge a device planner with the signed-in account planner.
 * - No account planner (`null`): keep the local plan (and push it up).
 * - Account plan with no subjects yet: keep its study hours and merge subjects.
 * - Matching subject: the account entry wins.
 * - Local-only subjects: kept.
 * - Account hours win whenever the account has a saved planner.
 */
export function mergePlanner(
  localInput: PlannerData,
  remoteInput: PlannerData | null,
): PlannerData {
  const local = normalizePlanner(localInput);
  if (!remoteInput) return local;
  const remote = normalizePlanner(remoteInput);
  const merged: PlannerSubject[] = [];
  const seen = new Set<string>();
  for (const subject of [...remote.subjects, ...local.subjects]) {
    if (seen.has(subject.id)) continue;
    seen.add(subject.id);
    merged.push({ ...subject });
  }
  return {
    version: 1,
    hoursPerWeek: remote.hoursPerWeek,
    subjects: merged,
    updatedAt: remote.updatedAt ?? local.updatedAt,
  };
}

/** Compare two planners without caring about `updatedAt`. */
export function plannersEqual(a: PlannerData, b: PlannerData): boolean {
  const left = normalizePlanner(a);
  const right = normalizePlanner(b);
  if (left.hoursPerWeek !== right.hoursPerWeek) return false;
  if (left.subjects.length !== right.subjects.length) return false;
  return left.subjects.every((subject, index) => {
    const other = right.subjects[index];
    return (
      other != null &&
      subject.id === other.id &&
      subject.qual === other.qual &&
      subject.board === other.board &&
      subject.subject === other.subject &&
      (subject.tier ?? "") === (other.tier ?? "") &&
      subject.examDate === other.examDate
    );
  });
}

export function tierFromText(value: string): string {
  const text = String(value ?? "");
  if (/\bhigher\b/i.test(text)) return "Higher";
  if (/\bfoundation\b/i.test(text)) return "Foundation";
  // OCR and some other subjects use a trailing code whose last letter is F or H.
  if (/\([^)]*[A-Z0-9]H\)\s*$/i.test(text)) return "Higher";
  if (/\([^)]*[A-Z0-9]F\)\s*$/i.test(text)) return "Foundation";
  return "";
}

export function plannerSubjectLabel(
  subject: Pick<PlannerSubject, "qual" | "board" | "subject"> & { tier?: string },
): string {
  const label = `${subject.board} ${subject.qual} ${subject.subject}`;
  const tier = String(subject.tier ?? "").trim();
  if (!tier) return label;
  const alreadyNamed = tierFromText(subject.subject).toLowerCase() === tier.toLowerCase();
  return alreadyNamed ? label : `${label} (${tier})`;
}

/** Best public page for a subject when a weak topic has no direct paper link. */
export function subjectHref(subject: Pick<PlannerSubject, "qual" | "board" | "subject">): string {
  if (normalizeQual(subject.qual) === "A-Level") {
    return `/courses/a-level/${boardSlug(subject.board)}/${subjectSlug(subject.subject)}/`;
  }
  return `/gcse/${boardSlug(subject.board)}/${subjectSlug(subject.subject)}/`;
}

/* ------------------------------------------------------------------ */
/* Guest mock storage (read by the planner page for weak topics)       */
/* ------------------------------------------------------------------ */

export const GUEST_MOCK_STORAGE_KEY = "gbe:mock-tracker:v1";

/** Defensively read guest mock entries saved by the mock tracker. */
export function readGuestMocks(
  storage: ReadableStorage | null = defaultStorage(),
): PlannerMockInput[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(GUEST_MOCK_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return [];
    const list = (parsed as { mocks?: unknown }).mocks;
    if (!Array.isArray(list)) return [];
    const out: PlannerMockInput[] = [];
    for (const item of list) {
      if (!item || typeof item !== "object") continue;
      const raw = item as Record<string, unknown>;
      if (
        typeof raw.qual !== "string" ||
        typeof raw.board !== "string" ||
        typeof raw.subject !== "string"
      ) {
        continue;
      }
      out.push({
        qual: raw.qual,
        board: raw.board,
        subject: raw.subject,
        tier: typeof raw.tier === "string" ? raw.tier : "",
        mock_date: typeof raw.mock_date === "string" ? raw.mock_date : null,
        mock_label: typeof raw.mock_label === "string" ? raw.mock_label : null,
        marks:
          raw.marks && typeof raw.marks === "object" ? (raw.marks as Record<string, number>) : null,
        max_marks:
          raw.max_marks && typeof raw.max_marks === "object"
            ? (raw.max_marks as Record<string, number>)
            : null,
      });
    }
    return out;
  } catch {
    return [];
  }
}
