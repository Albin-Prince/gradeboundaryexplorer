import NOTES_MAP from "@/data/notes-course-map.json";
import PLANNER_NOTES_TOPICS from "@/data/planner-notes-topics.json";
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
const DEFAULT_PLAN_WEEKS = 4;

const FALLBACK_TOPICS = [
  "Diagnostic: past paper + mark it",
  "Topic review and flashcards",
  "Exam questions with mark scheme",
  "Weak-area practice",
];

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
/* Matching revision notes                                            */
/* ------------------------------------------------------------------ */

type NotesMapCourse = {
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
};

export type PlannerNotesLink = {
  courseSlug: string;
  sectionSlug: string;
  title: string;
  href: string;
};

type ParsedNotesCourse = NotesMapCourse & {
  board: string;
  qual: string;
  subjectLabel: string;
  tier: string;
};

const NOTES_TITLE_PATTERN = /^(AQA|Edexcel|OCR|WJEC|Eduqas|CCEA)\s+(GCSE|A-Level)\s+(.+)$/i;

function notesCourseHref(course: Pick<NotesMapCourse, "courseSlug" | "sectionSlug">): string {
  return `/courses/${encodeURIComponent(course.courseSlug)}/${encodeURIComponent(course.sectionSlug)}/`;
}

function tierFromText(value: string): string {
  const text = String(value ?? "");
  if (/\bhigher\b/i.test(text)) return "Higher";
  if (/\bfoundation\b/i.test(text)) return "Foundation";
  // OCR and some other subjects use a trailing code whose last letter is F or H.
  if (/\([^)]*[A-Z0-9]H\)\s*$/i.test(text)) return "Higher";
  if (/\([^)]*[A-Z0-9]F\)\s*$/i.test(text)) return "Foundation";
  return "";
}

function isCodeOrTierToken(token: string): boolean {
  return (
    /^(foundation|higher|intermediate|f|h)$/i.test(token) ||
    (/^[a-z0-9]{1,8}$/i.test(token) && /\d/.test(token))
  );
}

function subjectTokens(value: string): string[] {
  return (
    String(value ?? "")
      .toLowerCase()
      .replace(/&/g, " and ")
      // Parentheticals hold either a subject descriptor or a board code/tier.
      // Keep the descriptor words, drop pure codes and tier labels.
      .replace(/\(([^)]*)\)/g, (_match, inner: string) => {
        const kept = inner
          .split(/\s+/)
          .map((token) => token.trim())
          .filter(Boolean)
          .filter((token) => !isCodeOrTierToken(token));
        return kept.length > 0 ? ` ${kept.join(" ")} ` : " ";
      })
      .replace(/\b(?:gcse|gce|a[\s-]*level|alevel)\b/g, " ")
      .replace(/\b(?:aqa|edexcel|ocr|wjec|eduqas|ccea)\b/g, " ")
      .replace(/\b(?:foundation|higher|intermediate|tier)\b/g, " ")
      .replace(/[^a-z0-9]+/g, " ")
      .split(/\s+/)
      .filter(Boolean)
  );
}

function variantTokens(tokens: string[]): string[] {
  return tokens.filter((token) => token === "a" || token === "b");
}

const PARSED_NOTES_COURSES: ParsedNotesCourse[] = (
  (NOTES_MAP as { courses?: NotesMapCourse[] }).courses ?? []
).flatMap((course) => {
  if (!course?.courseSlug || !course?.sectionSlug || !course?.courseTitle) return [];
  const match = NOTES_TITLE_PATTERN.exec(course.courseTitle.trim());
  if (!match) return [];
  return [
    {
      ...course,
      board: match[1],
      qual: normalizeQual(match[2]),
      subjectLabel: match[3],
      tier: tierFromText(match[3]),
    },
  ];
});

type NotesSubject = Pick<PlannerSubject, "qual" | "board" | "subject"> & { tier?: string };

function wantedTierFor(subject: { subject: string; tier?: string }): string {
  const explicit = String(subject.tier ?? "").trim();
  if (explicit) return explicit.charAt(0).toUpperCase() + explicit.slice(1).toLowerCase();
  return tierFromText(subject.subject);
}

/** Score a notes course against a subject without looking at the tier. */
function notesBaseScore(subject: NotesSubject, course: ParsedNotesCourse): number {
  if (course.board.toLowerCase() !== subject.board.trim().toLowerCase()) return -1;
  if (course.qual !== normalizeQual(subject.qual)) return -1;

  const wanted = subjectTokens(subject.subject);
  const offered = subjectTokens(course.subjectLabel);
  if (wanted.length === 0 || offered.length === 0) return -1;

  const wantedSet = new Set(wanted);
  const offeredSet = new Set(offered);
  const wantedVariants = variantTokens(wanted);
  const offeredVariants = variantTokens(offered);
  // Keep A and B routes apart (Biology A/B, Geography A/B, History A/B).
  if (
    wantedVariants.length > 0 &&
    offeredVariants.length > 0 &&
    !wantedVariants.some((token) => offeredSet.has(token))
  ) {
    return -1;
  }

  const [shorter, longer] =
    wantedSet.size <= offeredSet.size ? [wantedSet, offeredSet] : [offeredSet, wantedSet];
  const subset = [...shorter].every((token) => longer.has(token));
  if (!subset) return -1;

  const identical = wantedSet.size === offeredSet.size;
  return identical ? 100 : 75 + (shorter.size / longer.size) * 20;
}

function notesMatchScore(subject: NotesSubject, course: ParsedNotesCourse): number {
  const base = notesBaseScore(subject, course);
  if (base < 0) return -1;
  const wantedTier = wantedTierFor(subject);
  if (wantedTier && course.tier && wantedTier.toLowerCase() !== course.tier.toLowerCase()) {
    return -1;
  }
  let score = base;
  if (wantedTier && course.tier) score += 10;
  if (!wantedTier && !course.tier) score += 2;
  return score;
}

/**
 * Tiers that have separate notes courses for this subject, e.g. Foundation and
 * Higher for AQA GCSE Mathematics. Empty when the subject already names its
 * tier or has only one notes course.
 */
export function notesTierOptionsForSubject(
  subject: Pick<PlannerSubject, "qual" | "board" | "subject">,
): string[] {
  if (tierFromText(subject.subject)) return [];
  const tiers = new Set<string>();
  for (const course of PARSED_NOTES_COURSES) {
    if (notesBaseScore(subject, course) < 0 || !course.tier) continue;
    tiers.add(course.tier);
  }
  if (tiers.size <= 1) return [];
  const order = ["Foundation", "Higher", "Intermediate"];
  return [...tiers].sort((a, b) => {
    const left = order.indexOf(a);
    const right = order.indexOf(b);
    return (left === -1 ? 99 : left) - (right === -1 ? 99 : right) || a.localeCompare(b);
  });
}

/** Matching revision notes course for a planner subject, or null when none exist yet. */
export function notesLinkForSubject(subject: NotesSubject): PlannerNotesLink | null {
  const wantedTier = wantedTierFor(subject);
  let best: { course: ParsedNotesCourse; score: number } | null = null;
  const matchingTiers = new Set<string>();
  for (const course of PARSED_NOTES_COURSES) {
    const score = notesMatchScore(subject, course);
    if (score < 0) continue;
    if (course.tier) matchingTiers.add(course.tier);
    if (!best || score > best.score) best = { course, score };
  }
  if (!best) return null;
  // Never pick Foundation or Higher silently when the student has not chosen.
  if (!wantedTier && matchingTiers.size > 1) return null;
  return {
    courseSlug: best.course.courseSlug,
    sectionSlug: best.course.sectionSlug,
    title: best.course.courseTitle,
    href: notesCourseHref(best.course),
  };
}

type PlannerNotesTopicLink = { title: string; href: string };

type PlannerNotesTopicData = {
  courses?: Record<string, { sectionSlug?: string; topics?: { title?: string; slug?: string }[] }>;
};

/** Real topic notes for a planner subject, spread across its chapters. */
export function notesTopicsForSubject(subject: NotesSubject): PlannerNotesTopicLink[] {
  const link = notesLinkForSubject(subject);
  if (!link) return [];
  const course = (PLANNER_NOTES_TOPICS as PlannerNotesTopicData).courses?.[link.courseSlug];
  if (!course || !Array.isArray(course.topics)) return [];
  const section = course.sectionSlug || link.sectionSlug;
  return course.topics.flatMap((topic) => {
    const title = String(topic?.title ?? "").trim();
    const slug = String(topic?.slug ?? "").trim();
    if (!title || !slug) return [];
    return [
      {
        title,
        href: `/courses/${encodeURIComponent(link.courseSlug)}/${encodeURIComponent(section)}/${encodeURIComponent(slug)}/`,
      },
    ];
  });
}

/** Notes course index URL for a planner subject, or null when no notes exist yet. */
export function notesHrefForSubject(subject: NotesSubject): string | null {
  return notesLinkForSubject(subject)?.href ?? null;
}

/** True when a href points at one specific topic note. */
export function isTopicNotesHref(href: string | null | undefined): boolean {
  return (
    typeof href === "string" &&
    /^\/courses\/[^/?#]+\/study-notes\/[^/?#]+\/?(?:[?#].*)?$/.test(href)
  );
}

/** True when a weak-topic href already points at a revision note or notes index. */
export function isNotesHref(href: string | null | undefined): boolean {
  return (
    typeof href === "string" &&
    /^\/courses\/[^/?#]+\/study-notes(?:\/[^?#]+)?\/?(?:[?#].*)?$/.test(href)
  );
}

/* ------------------------------------------------------------------ */
/* Weak-topic matching                                                 */
/* ------------------------------------------------------------------ */

function subjectKey(value: string): string {
  return String(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b(foundation|higher|separate|combined|triple|double)\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function sameSubject(
  a: Pick<PlannerSubject, "qual" | "board" | "subject">,
  b: Pick<PlannerWeakTopic, "qual" | "board" | "subject">,
): boolean {
  if (normalizeQual(a.qual) !== normalizeQual(b.qual)) return false;
  if (
    a.board.trim().toLowerCase() !==
    String(b.board ?? "")
      .trim()
      .toLowerCase()
  )
    return false;
  const left = subjectKey(a.subject);
  const right = subjectKey(b.subject);
  if (!left || !right) return false;
  return left === right || left.startsWith(right + " ") || right.startsWith(left + " ");
}

/** Weak topics for one planner subject, weakest first. */
export function weakTopicsForSubject(
  subject: Pick<PlannerSubject, "qual" | "board" | "subject">,
  weakTopics: PlannerWeakTopic[],
): PlannerWeakTopic[] {
  const seen = new Map<string, PlannerWeakTopic>();
  for (const item of weakTopics ?? []) {
    if (!item || typeof item.topic !== "string" || !item.topic.trim()) continue;
    if (!sameSubject(subject, item)) continue;
    if (typeof item.percent !== "number" || !Number.isFinite(item.percent)) continue;
    const key = item.topic.trim().toLowerCase();
    const existing = seen.get(key);
    if (!existing || item.percent < existing.percent) {
      seen.set(key, {
        ...item,
        topic: item.topic.trim(),
        percent: Math.min(100, Math.max(0, item.percent)),
      });
    }
  }
  return [...seen.values()].sort((a, b) => a.percent - b.percent || a.topic.localeCompare(b.topic));
}

/* ------------------------------------------------------------------ */
/* Allocation and plan generation                                      */
/* ------------------------------------------------------------------ */

/**
 * Split whole half-hour units across weights with largest-remainder rounding,
 * so the result always sums to `totalUnits`. When `minEach` is set and there
 * are enough units, every entry gets at least that many units first.
 */
function allocateUnits(totalUnits: number, weights: number[], minEach = 0): number[] {
  const count = weights.length;
  if (count === 0 || totalUnits <= 0) return weights.map(() => 0);
  const safeWeights = weights.map((weight) =>
    Number.isFinite(weight) && weight > 0 ? weight : 0.0001,
  );
  const result = weights.map(() => 0);
  let remaining = Math.floor(totalUnits);

  if (minEach > 0) {
    if (remaining >= count * minEach) {
      for (let i = 0; i < count; i += 1) result[i] = minEach;
      remaining -= count * minEach;
    } else {
      // Not enough units for everyone: give one unit to the highest weights first.
      const order = safeWeights
        .map((weight, index) => ({ index, weight }))
        .sort((a, b) => b.weight - a.weight || a.index - b.index);
      for (let i = 0; i < Math.min(remaining, count); i += 1) result[order[i].index] += 1;
      return result;
    }
  }

  if (remaining <= 0) return result;
  const totalWeight = safeWeights.reduce((sum, weight) => sum + weight, 0);
  const fractions: { index: number; remainder: number }[] = [];
  let used = 0;
  for (let i = 0; i < count; i += 1) {
    const raw = (remaining * safeWeights[i]) / totalWeight;
    const base = Math.floor(raw);
    result[i] += base;
    used += base;
    fractions.push({ index: i, remainder: raw - base });
  }
  let leftover = remaining - used;
  fractions.sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; leftover > 0 && fractions.length > 0; i += 1, leftover -= 1) {
    result[fractions[i % fractions.length].index] += 1;
  }
  return result;
}

function fallbackTopic(weekIndex: number): string {
  return FALLBACK_TOPICS[weekIndex % FALLBACK_TOPICS.length];
}

type PlanSubject = PlannerSubject & { daysLeft: number | null };

function buildSubjectBlocks(
  subject: PlanSubject,
  subjectUnits: number,
  weak: PlannerWeakTopic[],
  weekIndex: number,
): PlanBlock[] {
  const hoursOf = (units: number) => units / 2;
  const base = {
    subjectId: subject.id,
    qual: subject.qual,
    board: subject.board,
    subject: subject.subject,
    label: plannerSubjectLabel(subject),
  };
  const subjectNotesHref = notesHrefForSubject(subject);
  if (weak.length > 0) {
    const topics = weak.slice(0, 4);
    const weights = topics.map((_, index) => (index === 0 ? 3 : index === 1 ? 2 : 1));
    const unitShares = allocateUnits(subjectUnits, weights, topics.length <= subjectUnits ? 1 : 0);
    const blocks: PlanBlock[] = [];
    topics.forEach((topic, index) => {
      const units = unitShares[index];
      if (units <= 0) return;
      const directTopicNote = isTopicNotesHref(topic.href);
      const notesHref = isNotesHref(topic.href) ? topic.href : subjectNotesHref;
      blocks.push({
        ...base,
        topic: topic.topic,
        hours: hoursOf(units),
        topicHref: topic.href || subjectHref(subject),
        notesHref,
        notesKind: directTopicNote ? "topic" : notesHref ? "subject" : null,
        weak: true,
        percent: topic.percent,
      });
    });
    return blocks;
  }
  if (subjectUnits <= 0) return [];
  // No weak-topic mock data yet: use a real topic from the matching notes.
  const noteTopics = notesTopicsForSubject(subject);
  if (noteTopics.length > 0) {
    const note = noteTopics[weekIndex % noteTopics.length];
    return [
      {
        ...base,
        topic: note.title,
        hours: hoursOf(subjectUnits),
        topicHref: subjectHref(subject),
        notesHref: note.href,
        notesKind: "topic",
        weak: false,
      },
    ];
  }
  return [
    {
      ...base,
      topic: fallbackTopic(weekIndex),
      hours: hoursOf(subjectUnits),
      topicHref: subjectHref(subject),
      notesHref: subjectNotesHref,
      notesKind: subjectNotesHref ? "subject" : null,
      weak: false,
    },
  ];
}

/**
 * Build a week-by-week study plan from exam dates, weekly hours and weak topics.
 * Weeks start today (local calendar day); each week covers seven days.
 */
export function buildStudyPlan(
  plannerInput: PlannerData,
  weakTopics: PlannerWeakTopic[] = [],
  now: Date = new Date(),
): StudyPlan {
  const planner = normalizePlanner(plannerInput);
  const today = toDateKey(now);
  const hoursPerWeek = planner.hoursPerWeek;
  const weakList = Array.isArray(weakTopics) ? weakTopics : [];

  const subjects: PlanSubject[] = planner.subjects.map((subject) => ({
    ...subject,
    daysLeft: parseDateKey(subject.examDate) ? daysUntil(subject.examDate, now) : null,
  }));
  const past = subjects.filter((subject) => subject.daysLeft != null && subject.daysLeft < 0);
  const relevant = subjects.filter((subject) => subject.daysLeft == null || subject.daysLeft >= 0);
  const dated = relevant
    .filter((subject): subject is PlanSubject & { daysLeft: number } => subject.daysLeft != null)
    .sort((a, b) => a.daysLeft - b.daysLeft || a.subject.localeCompare(b.subject));
  const undated = relevant
    .filter((subject) => subject.daysLeft == null)
    .sort((a, b) => a.subject.localeCompare(b.subject));

  if (subjects.length === 0) {
    return {
      today,
      weeks: [],
      totalHours: 0,
      nextExam: null,
      examCount: 0,
      note: "Add a subject and its exam date to build your revision plan.",
    };
  }

  if (relevant.length === 0) {
    return {
      today,
      weeks: [],
      totalHours: 0,
      nextExam: null,
      examCount: 0,
      note: "All exam dates have passed. Update an exam date to rebuild the plan.",
    };
  }

  const maxDays = dated.length > 0 ? Math.max(...dated.map((subject) => subject.daysLeft)) : null;
  const rawWeeks = maxDays != null ? Math.floor(maxDays / 7) + 1 : DEFAULT_PLAN_WEEKS;
  const weekCount = Math.min(MAX_PLAN_WEEKS, Math.max(1, rawWeeks));
  const totalUnits = Math.round(hoursPerWeek * 2);
  const notes: string[] = [];

  if (past.length > 0) {
    notes.push(
      `${past.length} past exam ${past.length === 1 ? "date is" : "dates are"} left out of the plan.`,
    );
  }
  if (maxDays == null) {
    notes.push("Add exam dates to count down to each exam and focus the plan.");
  }
  if (rawWeeks > MAX_PLAN_WEEKS) {
    notes.push(
      `Plan covers the next ${MAX_PLAN_WEEKS} weeks (to ${formatDateKey(
        addDaysKey(today, MAX_PLAN_WEEKS * 7 - 1),
      )}); later exams continue after that.`,
    );
  }

  const weeks: PlanWeek[] = [];
  for (let weekIndex = 0; weekIndex < weekCount; weekIndex += 1) {
    const startDate = addDaysKey(today, weekIndex * 7);
    const endDate = addDaysKey(startDate, 6);
    const weekStartOffset = weekIndex * 7;

    const active = relevant
      .filter((subject) => subject.daysLeft == null || subject.daysLeft >= weekStartOffset)
      .sort((a, b) => {
        const left = a.daysLeft ?? Number.POSITIVE_INFINITY;
        const right = b.daysLeft ?? Number.POSITIVE_INFINITY;
        return left - right || a.subject.localeCompare(b.subject);
      });

    const weights = active.map((subject) => {
      const weak = weakTopicsForSubject(subject, weakList);
      const weakest = weak.length > 0 ? weak[0].percent : null;
      const weakBoost =
        weakest != null ? 1 + (1 - Math.min(100, Math.max(0, weakest)) / 100) * 0.5 : 1;
      if (subject.daysLeft == null) {
        const horizon = maxDays ?? 28;
        return (1 / (horizon + 28)) * weakBoost;
      }
      const daysFromWeekStart = Math.max(0, subject.daysLeft - weekStartOffset);
      return (1 / (daysFromWeekStart + 7)) * weakBoost;
    });

    const units = allocateUnits(totalUnits, weights, active.length > 0 ? 1 : 0);
    const blocks: PlanBlock[] = [];
    active.forEach((subject, index) => {
      const subjectUnits = units[index];
      if (subjectUnits <= 0) return;
      const weak = weakTopicsForSubject(subject, weakList);
      blocks.push(...buildSubjectBlocks(subject, subjectUnits, weak, weekIndex));
    });

    const exams: PlanWeekExam[] = dated
      .filter(
        (subject) => subject.daysLeft >= weekStartOffset && subject.daysLeft <= weekStartOffset + 6,
      )
      .map((subject) => ({
        subjectId: subject.id,
        label: plannerSubjectLabel(subject),
        examDate: subject.examDate,
        daysLeft: subject.daysLeft,
      }));

    const totalHours = blocks.reduce((sum, block) => sum + block.hours, 0);
    weeks.push({
      weekNumber: weekIndex + 1,
      startDate,
      endDate,
      totalHours,
      blocks,
      exams,
    });
  }

  const nextExam: PlanWeekExam | null =
    dated.length > 0
      ? {
          subjectId: dated[0].id,
          label: plannerSubjectLabel(dated[0]),
          examDate: dated[0].examDate,
          daysLeft: dated[0].daysLeft,
        }
      : null;

  return {
    today,
    weeks,
    totalHours: weeks.reduce((sum, week) => sum + week.totalHours, 0),
    nextExam,
    examCount: dated.length,
    note: notes.length > 0 ? notes.join(" ") : null,
  };
}

/* ------------------------------------------------------------------ */
/* Plan export                                                         */
/* ------------------------------------------------------------------ */

function csvCell(value: string | number | null | undefined): string {
  const text = value == null ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

/** Downloadable CSV of the full plan. Every week is included, even when the screen shows one week. */
export function planToCsv(plan: StudyPlan): string {
  const header = ["Week", "Start date", "End date", "Subject", "Topic", "Focus", "Hours", "Link"];
  const rows: Array<Array<string | number>> = [header];
  for (const week of plan.weeks) {
    for (const exam of week.exams) {
      rows.push([
        week.weekNumber,
        week.startDate,
        week.endDate,
        exam.label,
        "Exam",
        "Exam day",
        0,
        "",
      ]);
    }
    if (week.blocks.length === 0) {
      rows.push([
        week.weekNumber,
        week.startDate,
        week.endDate,
        "",
        "No active subjects this week",
        "",
        0,
        "",
      ]);
      continue;
    }
    for (const block of week.blocks) {
      rows.push([
        week.weekNumber,
        week.startDate,
        week.endDate,
        block.label,
        block.topic,
        block.weak ? "Weak topic" : "Core",
        block.hours,
        block.topicHref || block.notesHref || "",
      ]);
    }
  }
  return rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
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
