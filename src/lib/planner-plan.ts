import NOTES_MAP from "@/data/notes-course-map.json";
import PLANNER_NOTES_TOPICS from "@/data/planner-notes-topics.json";
import {
  MAX_PLAN_WEEKS,
  addDaysKey,
  daysUntil,
  formatDateKey,
  normalizePlanner,
  normalizeQual,
  parseDateKey,
  plannerSubjectLabel,
  subjectHref,
  tierFromText,
  toDateKey,
  type PlanBlock,
  type PlannerData,
  type PlannerSubject,
  type PlannerWeakTopic,
  type PlanWeek,
  type PlanWeekExam,
  type StudyPlan,
} from "./planner";
const DEFAULT_PLAN_WEEKS = 4;

const FALLBACK_TOPICS = [
  "Diagnostic: past paper + mark it",
  "Topic review and flashcards",
  "Exam questions with mark scheme",
  "Weak-area practice",
];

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
