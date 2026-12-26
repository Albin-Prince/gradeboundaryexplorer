import SEEDS from "@/data/topic-seeds.json";
import ALEVEL_INDEX from "@/data/a-level-papers-index.json";
import { boardSlug, hubPath, slugify } from "@/lib/subject-urls";

/**
 * Topic tags and weak-topic analysis.
 *
 * Topics come from board specification topic lists in topic-seeds.json. Paper
 * rows carry a `topic` string (semicolon-separated when one paper covers
 * several spec areas). Question-level tags are supported when question data
 * exists, keyed by question number.
 */

export type SeedComponent = { match: string; topic: string };
export type TopicSeedRule = {
  id: string;
  qual?: string;
  board: string;
  subject: string;
  defaultTopic?: string;
  useLabelAsTopic?: boolean;
  components?: SeedComponent[];
};

export type PaperTopicLookup = {
  qual?: string | null;
  board: string;
  subject: string;
  code?: string | null;
  label?: string | null;
  tier?: string | null;
  seriesId?: string | null;
  question?: string | null;
  overrides?: Record<string, string> | null;
};

export type MockTopicInput = {
  id?: string;
  qual: string;
  board: string;
  subject: string;
  tier: string;
  mock_date?: string | null;
  mock_label?: string | null;
  created_at?: string | null;
  marks?: unknown;
  max_marks?: unknown;
};

export type WeakTopic = {
  qual: string;
  board: string;
  subject: string;
  tier: string;
  topic: string;
  percent: number;
  attempts: number;
  marks: number;
  maxMarks: number;
  href: string;
};

export type PaperTopicOverrideRow = {
  qual: string;
  board: string;
  subject: string;
  series_id?: string | null;
  paper_code: string;
  question?: string | null;
  topic: string;
};

/** Slug used by the admin editor / client cache for saved topic overrides. */
export const TOPIC_OVERRIDES_SLUG = "paper-topics";
export const PAPER_TOPICS_MIGRATION = "20261226000000_paper_topics.sql";

type CompiledComponent = { regex: RegExp; topic: string };
type CompiledRule = Omit<TopicSeedRule, "components"> & {
  subjectRegex: RegExp;
  components: CompiledComponent[];
  defaultTopics: string[];
};

function compileRegex(pattern: string): RegExp | null {
  try {
    return new RegExp(pattern, "i");
  } catch {
    return null;
  }
}

/** Split a stored topic string into trimmed, case-insensitively unique topics. */
export function splitTopics(value: string | null | undefined): string[] {
  if (typeof value !== "string") return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of value.split(";")) {
    const topic = part.replace(/\s+/g, " ").trim();
    if (!topic) continue;
    const key = topic.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(topic);
  }
  return out;
}

function compileRules(): CompiledRule[] {
  const raw = (SEEDS as { rules?: TopicSeedRule[] }).rules ?? [];
  const compiled: CompiledRule[] = [];
  for (const rule of raw) {
    if (!rule || !rule.board || !rule.subject) continue;
    const subjectRegex = compileRegex(rule.subject);
    if (!subjectRegex) continue;
    const components: CompiledComponent[] = [];
    for (const component of rule.components ?? []) {
      const regex = compileRegex(component.match);
      if (regex) components.push({ regex, topic: component.topic });
    }
    compiled.push({
      ...rule,
      subjectRegex,
      components,
      defaultTopics: splitTopics(rule.defaultTopic),
    });
  }
  return compiled;
}

const RULES: CompiledRule[] = compileRules();

function normQual(value: string | null | undefined): string {
  const q = String(value ?? "")
    .trim()
    .toLowerCase();
  if (q === "gcse") return "GCSE";
  if (q === "a-level" || q === "alevel" || q === "a level") return "A-Level";
  return String(value ?? "").trim();
}

function matchRule(board: string, subject: string, qual?: string | null): CompiledRule | null {
  const b = String(board ?? "")
    .trim()
    .toLowerCase();
  const s = String(subject ?? "").trim();
  if (!b || !s) return null;
  const candidates = RULES.filter(
    (rule) => rule.board.toLowerCase() === b && rule.subjectRegex.test(s),
  );
  if (candidates.length === 0) return null;
  const wantedQual = normQual(qual);
  if (wantedQual) {
    const exact = candidates.find((rule) => rule.qual === wantedQual);
    if (exact) return exact;
    const generic = candidates.find((rule) => !rule.qual);
    if (generic) return generic;
    return null;
  }
  return candidates.find((rule) => !rule.qual) ?? candidates[0];
}

function labelLooksLikeCode(label: string): boolean {
  const trimmed = label.trim();
  return (
    !trimmed || /^(paper|option|unit)\s+[\w-]+$/i.test(trimmed) || /^[a-z0-9-]{1,6}$/i.test(trimmed)
  );
}

/**
 * Topics for one paper row from the seeded specification lists.
 * Returns an empty array when no seed rule covers the board/subject.
 */
export function resolveSeedTopics(
  board: string,
  subject: string,
  code?: string | null,
  label?: string | null,
  qual?: string | null,
): string[] {
  const rule = matchRule(board, subject, qual);
  if (!rule) return [];
  const haystack = `${code ?? ""} ${label ?? ""}`.trim();
  for (const component of rule.components) {
    if (component.regex.test(haystack)) return splitTopics(component.topic);
  }
  const rawLabel = String(label ?? "").trim();
  if (rule.useLabelAsTopic && !labelLooksLikeCode(rawLabel)) {
    const fromLabel = splitTopics(rawLabel);
    if (fromLabel.length > 0) return fromLabel;
  }
  if (rule.defaultTopics.length > 0) return [...rule.defaultTopics];
  const seen = new Set<string>();
  const union: string[] = [];
  for (const component of rule.components) {
    for (const topic of splitTopics(component.topic)) {
      const key = topic.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      union.push(topic);
    }
  }
  return union;
}

/** All seeded topics for a subject (used for full mocks and planner units). */
export function resolveFullTopics(board: string, subject: string, qual?: string | null): string[] {
  const rule = matchRule(board, subject, qual);
  if (!rule) return [];
  const split = (topics: string[]) => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const topic of topics) {
      const key = topic.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(topic);
    }
    return out;
  };
  if (rule.defaultTopics.length > 0) return [...rule.defaultTopics];
  return split(rule.components.flatMap((component) => splitTopics(component.topic)));
}

function overrideKeyCandidates(input: {
  qual?: string | null;
  board: string;
  subject: string;
  tier?: string | null;
  seriesId?: string | null;
  code?: string | null;
  label?: string | null;
  question?: string | null;
}): string[] {
  const qual = normQual(input.qual);
  const board = input.board;
  const subject = input.subject;
  const tier = String(input.tier ?? "");
  const series = String(input.seriesId ?? "");
  const code = String(input.code ?? "");
  const label = String(input.label ?? "").trim();
  const question = String(input.question ?? "");
  const keys: string[] = [];
  // The admin editor stores duplicate paper codes as "CODE — Label" so two rows
  // with the same code do not collide. Look up both the raw code and that key.
  const codeVariants: string[] = [];
  if (code) codeVariants.push(code);
  if (code && label) {
    const labelled = `${code} — ${label}`;
    if (!codeVariants.includes(labelled)) codeVariants.push(labelled);
  }
  if (codeVariants.length === 0 && label) codeVariants.push(label);
  const push = (parts: string[]) => {
    const key = parts.filter((part) => part !== undefined).join("|");
    if (key && !key.endsWith("|") && !keys.includes(key)) keys.push(key);
  };
  const withQuestion = (base: string[]) => {
    if (codeVariants.length === 0) {
      if (!question) push(base);
      return;
    }
    for (const codeValue of codeVariants) {
      if (question) push([...base, codeValue, question]);
      push([...base, codeValue]);
    }
  };
  if (qual && tier && series) withQuestion([qual, board, subject, tier, series]);
  if (series) withQuestion([qual, board, subject, series]);
  if (tier) withQuestion([qual, board, subject, tier]);
  withQuestion([qual, board, subject]);
  withQuestion([qual, board, subject, series]);
  if (qual) {
    if (series) withQuestion([board, subject, series]);
    withQuestion([board, subject, qual]);
  }
  withQuestion([board, subject]);
  return keys.filter((key) => !key.endsWith("|"));
}

function lookupOverride(
  overrides: Record<string, string> | null | undefined,
  input: Parameters<typeof overrideKeyCandidates>[0],
): string | null {
  if (!overrides) return null;
  for (const key of overrideKeyCandidates(input)) {
    const value = overrides[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return null;
}

/** Merge an admin/seed override with the seeded spec topics for one paper row. */
export function getPaperTopic(input: PaperTopicLookup): string | null {
  const override = lookupOverride(input.overrides, input);
  if (override) {
    const topics = splitTopics(override);
    return topics.length > 0 ? topics.join("; ") : null;
  }
  const seeded = resolveSeedTopics(input.board, input.subject, input.code, input.label, input.qual);
  return seeded.length > 0 ? seeded.join("; ") : null;
}

/** Convenience list of full-subject topics for planner blocks. */
export function subjectTopics(
  qual: string | null | undefined,
  board: string,
  subject: string,
): string[] {
  const full = resolveFullTopics(board, subject, qual);
  if (full.length > 0) return full;
  const rule = matchRule(board, subject, qual);
  if (!rule) return [];
  return rule.components.flatMap((component) => splitTopics(component.topic));
}

function stringRecord(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, string> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (typeof entry === "string" && entry.trim()) out[key] = entry;
  }
  return out;
}

function numberRecord(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    const num = typeof entry === "number" ? entry : Number(entry);
    if (Number.isFinite(num)) out[key] = num;
  }
  return out;
}

function componentLookup(key: string): { code: string; label: string; full: boolean } {
  const lower = key.toLowerCase();
  const full = /^(overall|full|mock|both|total|all)$/.test(lower);
  const digit = lower.match(/\d+/)?.[0] ?? "";
  const suffix = lower.match(/\d+([a-z])/)?.[1]?.toUpperCase() ?? "";
  return {
    code: `${digit}${suffix}`,
    label: `Paper ${digit}${suffix}`.trim(),
    full,
  };
}

function componentOverride(
  extraTags: Record<string, string> | null | undefined,
  qual: string,
  board: string,
  subject: string,
  tier: string,
  key: string,
): string[] | null {
  if (!extraTags) return null;
  const candidates = [
    `${qual}|${board}|${subject}|${tier}|${key}`,
    `${qual}|${board}|${subject}|${key}`,
    `${board}|${subject}|${key}`,
    key,
  ];
  for (const candidate of candidates) {
    const value = extraTags[candidate];
    if (typeof value === "string" && value.trim()) {
      const topics = splitTopics(value);
      if (topics.length > 0) return topics;
    }
  }
  return null;
}

type ALevelIndexShape = {
  boards: Record<string, { name: string; subjects: { name: string; slug: string }[] }>;
};

const AL_INDEX = ALEVEL_INDEX as unknown as ALevelIndexShape;

function normaliseSubjectName(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function aLevelSubjectSlug(board: string, subject: string): string | null {
  const wantedBoard = board.trim().toLowerCase();
  const boardEntry = Object.entries(AL_INDEX.boards).find(
    ([name]) => name.toLowerCase() === wantedBoard,
  )?.[1];
  if (!boardEntry) return null;
  const target = normaliseSubjectName(subject);
  const targetSlug = slugify(subject);
  const exact = boardEntry.subjects.find(
    (item) =>
      item.slug === targetSlug ||
      normaliseSubjectName(item.name) === target ||
      slugify(item.name.replace(/\s*\([^)]*\)\s*$/, "")) === targetSlug,
  );
  if (exact) return exact.slug;
  const partial = boardEntry.subjects.find((item) => {
    const name = normaliseSubjectName(item.name);
    return name.length > 2 && (target.startsWith(name + " ") || name.startsWith(target + " "));
  });
  return partial?.slug ?? null;
}

/** Link to the subject page whose past-paper list covers the weak topic. */
export function papersHrefFor(
  qual: string,
  board: string,
  subject: string,
  tier?: string | null,
): string {
  if (normQual(qual) === "GCSE") {
    return `${hubPath(board, subject, tier ?? undefined)}#papers-heading`;
  }
  if (normQual(qual) === "A-Level") {
    const slug = aLevelSubjectSlug(board, subject);
    if (slug) return `/courses/a-level/${boardSlug(board)}/${slug}/`;
    const params = new URLSearchParams({
      qual: "A-Level",
      board,
      subject,
      tier: tier ?? "",
    });
    return `/explorer/?${params.toString()}`;
  }
  const params = new URLSearchParams({ qual, board, subject, tier: tier ?? "" });
  return `/explorer/?${params.toString()}`;
}

/**
 * Weakest topics first from a user's mock results.
 *
 * Component marks (paper1 / paper2 / arbitrary paper keys) map to that
 * component's seeded topics. A full-mock mark uses all topics for the subject.
 * Marks are pooled per topic so a topic score is total marks / total available
 * marks across attempts. Ties sort by attempts (more evidence first) and name.
 */
export function computeWeakTopics(
  mocks: MockTopicInput[] | null | undefined,
  extraTags?: Record<string, string> | null,
): WeakTopic[] {
  type Acc = {
    qual: string;
    board: string;
    subject: string;
    tier: string;
    topic: string;
    marks: number;
    maxMarks: number;
    attempts: number;
  };
  const accumulators = new Map<string, Acc>();

  for (const mock of mocks ?? []) {
    if (!mock || !mock.qual || !mock.board || !mock.subject) continue;
    const marks = numberRecord(mock.marks);
    const maxMarks = numberRecord(mock.max_marks);
    const validKeys = Object.keys(marks).filter((key) => {
      if (key.startsWith("__")) return false;
      const max = maxMarks[key];
      const mark = marks[key];
      return Number.isFinite(max) && max > 0 && Number.isFinite(mark) && mark >= 0;
    });
    if (validKeys.length === 0) continue;

    const paperKeys = validKeys.filter((key) => {
      const lower = key.toLowerCase();
      if (/^(overall|full|mock|both|total|all)$/.test(lower)) return false;
      return /\d/.test(lower) && /paper|component|unit/.test(lower);
    });
    const usedKeys = paperKeys.length > 0 ? paperKeys : validKeys;
    const tier = String(mock.tier ?? "");

    for (const key of usedKeys) {
      const lower = key.toLowerCase();
      const lookup = componentLookup(key);
      let topics: string[] | null = null;
      if (lookup.full) {
        topics =
          componentOverride(extraTags, mock.qual, mock.board, mock.subject, tier, key) ??
          resolveFullTopics(mock.board, mock.subject, mock.qual);
      } else {
        const seeded = resolveSeedTopics(
          mock.board,
          mock.subject,
          lookup.code,
          lookup.label,
          mock.qual,
        );
        topics =
          componentOverride(extraTags, mock.qual, mock.board, mock.subject, tier, key) ??
          (seeded.length > 0
            ? seeded
            : resolveSeedTopics(mock.board, mock.subject, "1", "Paper 1", mock.qual));
      }
      if (!topics || topics.length === 0) continue;
      const seenInMock = new Set<string>();
      for (const topic of topics) {
        const topicKey = topic.toLowerCase();
        if (seenInMock.has(topicKey)) continue;
        seenInMock.add(topicKey);
        const groupKey = [
          normQual(mock.qual),
          mock.board.toLowerCase(),
          mock.subject.toLowerCase(),
          tier.toLowerCase(),
          topicKey,
        ].join("|");
        const existing = accumulators.get(groupKey);
        if (existing) {
          existing.marks += marks[key];
          existing.maxMarks += maxMarks[key];
          existing.attempts += 1;
        } else {
          accumulators.set(groupKey, {
            qual: normQual(mock.qual) || mock.qual,
            board: mock.board,
            subject: mock.subject,
            tier,
            topic,
            marks: marks[key],
            maxMarks: maxMarks[key],
            attempts: 1,
          });
        }
      }
    }
  }

  return [...accumulators.values()]
    .map((acc) => ({
      qual: acc.qual,
      board: acc.board,
      subject: acc.subject,
      tier: acc.tier,
      topic: acc.topic,
      percent: Math.max(0, Math.min(100, Math.round((acc.marks / acc.maxMarks) * 100))),
      attempts: acc.attempts,
      marks: Math.round(acc.marks * 10) / 10,
      maxMarks: Math.round(acc.maxMarks * 10) / 10,
      href: papersHrefFor(acc.qual, acc.board, acc.subject, acc.tier),
    }))
    .sort(
      (a, b) =>
        a.percent - b.percent ||
        b.attempts - a.attempts ||
        a.subject.localeCompare(b.subject) ||
        a.topic.localeCompare(b.topic),
    );
}

/** Build the extraTags map consumed by computeWeakTopics from saved admin rows. */
export function topicOverridesFromRows(
  rows: PaperTopicOverrideRow[] | null | undefined,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const row of rows ?? []) {
    if (!row || !row.topic || !row.board || !row.subject || !row.paper_code) continue;
    const qual = normQual(row.qual);
    const subject = row.subject;
    const series = row.series_id ?? "";
    const question = row.question ?? "";
    const base = [`${qual}|${row.board}|${subject}`];
    if (series) base.push(`${base[0]}|${series}`);
    for (const prefix of base) {
      const paperKey = `${prefix}|${row.paper_code}`;
      if (question) {
        // A question-level tag must never replace the topic list for the whole paper.
        out[`${paperKey}|${question}`] = row.topic;
      } else {
        out[paperKey] = row.topic;
        if (!series) out[`${qual}|${row.board}|${subject}`] = row.topic;
      }
    }
  }
  return out;
}

/** Shape accepted by the admin editor, exported for reuse in route components. */
export type TopicSeedRuleView = TopicSeedRule;

/** Debug helper: list the board/subject/qual combinations with seeded topics. */
export function seededCoverage(): { id: string; qual?: string; board: string; subject: string }[] {
  return RULES.map((rule) => ({
    id: rule.id,
    qual: rule.qual,
    board: rule.board,
    subject: rule.subject,
  }));
}

/** Exposed for tests and route loaders that need unparsed string fields. */
export function rawPaperTopicStrings(input: {
  qual?: string | null;
  board: string;
  subject: string;
  code?: string | null;
  label?: string | null;
  tier?: string | null;
  seriesId?: string | null;
  overrides?: Record<string, string> | null;
}): string[] {
  const override = lookupOverride(input.overrides, input);
  if (override) return splitTopics(override);
  return resolveSeedTopics(input.board, input.subject, input.code, input.label, input.qual);
}

export { stringRecord as toStringRecord };
