import type { SubjectData } from "./grade-utils";

/** Tiers shown on separate GCSE science pages (Biology, Chemistry, Physics). */
export const SEPARATE_SCIENCE_TIERS = ["Foundation", "Higher"] as const;

/** Revision-library tiers for Combined Science (the double award). */
export const COMBINED_SCIENCE_TIERS = ["Foundation", "Double Higher", "Triple"] as const;

/** Revision-library tier order for science courses. */
export const SCIENCE_TIERS = COMBINED_SCIENCE_TIERS;
export type ScienceTier = "Foundation" | "Higher" | "Double Higher" | "Triple";

// Labels the revision library used before the tier names were settled.
const TIER_ALIASES: Record<string, ScienceTier> = {
  foundation: "Foundation",
  "double foundation": "Foundation",
  "triple foundation": "Foundation",
  higher: "Double Higher",
  "double higher": "Double Higher",
  triple: "Triple",
  "triple higher": "Triple",
};

/** True for science course titles such as Physics, Biology or Combined Science. */
export function isScienceCourse(title: string): boolean {
  const lower = title.toLowerCase();
  if (lower.includes("computer science")) return false;
  return /\b(biology|chemistry|physics|science)\b/.test(lower);
}

/** True for Combined Science, the double award (Trilogy, Synergy, 1SC0, J250, J260). */
export function isCombinedScience(subject: string): boolean {
  return /combined\s+science/i.test(subject);
}

/** True for GCSE science subjects; A-Level sciences keep their Overall tier. */
export function isGcseScience(qual: string, subject: string): boolean {
  return qual === "GCSE" && isScienceCourse(subject);
}

/** Tiers shown for a GCSE science subject: Foundation and Higher for separate sciences. */
export function scienceTiersFor(subject: string): readonly ScienceTier[] {
  return isCombinedScience(subject) ? COMBINED_SCIENCE_TIERS : SEPARATE_SCIENCE_TIERS;
}

/** Tier name shown in pickers and labels for a subject; non-science is unchanged. */
export function displayTier(qual: string, subject: string, tier: string): string {
  if (!isGcseScience(qual, subject)) return tier;
  return gcseScienceTier(tier, subject) ?? tier;
}

/** Boundary data keyed under the subject's science tiers. */
export function tierBoundaryData(
  qual: string,
  subject: string,
  data: SubjectData | null,
): SubjectData | null {
  if (!data || !isGcseScience(qual, subject)) return data;
  return scienceBoundaryData(data, subject);
}

/** Map a subject's raw default tier to the tier shown on science pages. */
export function scienceDefaultTier(rawDefault: string, subject: string): ScienceTier {
  return gcseScienceTier(rawDefault, subject) ?? scienceTiersFor(subject)[0] ?? "Foundation";
}

/** Science tiers that have at least one boundary row in a re-keyed science view. */
export function scienceTiersWithData(data: SubjectData | null): ScienceTier[] {
  if (!data) return [];
  const tiers = (data.tiers?.length ? data.tiers : SCIENCE_TIERS) as ScienceTier[];
  return tiers.filter((tier) => Object.keys(data.years?.[tier] ?? {}).length > 0);
}

/**
 * Stored values and shown labels for the mock-tracker science tier picker.
 * When boundary data is given, only the tiers that subject really has are offered.
 */
export function scienceTierChoices(
  subject: string,
  data?: SubjectData | null,
): { value: string; label: ScienceTier }[] {
  const all = scienceTiersFor(subject);
  const allowed = new Set<ScienceTier>();
  for (const tier of data?.tiers ?? []) {
    const mapped = gcseScienceTier(tier, subject);
    if (mapped) allowed.add(mapped);
  }
  const tiers = allowed.size > 0 ? all.filter((tier) => allowed.has(tier)) : all;
  return tiers.map((tier) => ({
    value: scienceTierKey(tier, subject),
    label: tier,
  }));
}

/**
 * The stored tier value for a science tier. Separate sciences store Foundation
 * and Higher; Combined Science keeps its double-award higher tier under Higher.
 */
export function scienceTierKey(tier: ScienceTier, subject: string): string {
  if (tier === "Foundation") return "Foundation";
  if (isCombinedScience(subject)) return tier === "Triple" ? "Triple" : "Higher";
  return "Higher";
}

/** Map a tier typed or imported for a GCSE science subject to its stored key. */
export function canonicalTierKey(qual: string, subject: string, tier: string): string {
  const trimmed = tier.trim();
  if (!isGcseScience(qual, subject)) return trimmed;
  if (isCombinedScience(subject)) {
    const match = COMBINED_SCIENCE_TIERS.find(
      (item) => item.toLowerCase() === trimmed.toLowerCase(),
    );
    return match ? scienceTierKey(match, subject) : trimmed;
  }
  return gcseScienceTier(trimmed, subject) ?? trimmed;
}

/** The revision-library tier name for a tier label, or null when it is not a tier. */
export function scienceTier(label: string | null | undefined): ScienceTier | null {
  if (!label) return null;
  return TIER_ALIASES[label.trim().toLowerCase()] ?? null;
}

/** Display label: science courses map old tier names onto their tiers. */
export function tierLabel(label: string, science: boolean, subject?: string): string {
  const trimmed = label.trim();
  if (!science) return trimmed;
  if (subject) return gcseScienceTier(trimmed, subject) ?? trimmed;
  return scienceTier(trimmed) ?? trimmed;
}

/**
 * Order the paper subgroups of a science course by tier. Separate sciences
 * show Foundation and Higher; Combined Science keeps Foundation, Double Higher
 * and Triple. Old tier names are renamed and two old labels for the same tier
 * keep all their rows together. When the group has at least one tier, a
 * missing tier gets an empty subgroup; other subgroup titles stay after the
 * tiers. A group with no tier subgroup is returned unchanged.
 */
export function sciencePaperSubgroups<T extends { id: string; title: string; rows?: unknown[] }>(
  groupId: string,
  subgroups: T[],
  subject: string,
): T[] {
  const tiers = scienceTiersFor(subject);
  const byTier = new Map<ScienceTier, T>();
  const other: T[] = [];
  for (const subgroup of subgroups) {
    const tier = gcseScienceTier(subgroup.title, subject);
    if (!tier) {
      other.push(subgroup);
      continue;
    }
    const existing = byTier.get(tier);
    if (existing) {
      byTier.set(tier, {
        ...existing,
        rows: [...(existing.rows ?? []), ...(subgroup.rows ?? [])],
      } as T);
    } else {
      byTier.set(tier, { ...subgroup, title: tier });
    }
  }
  if (byTier.size === 0) return subgroups;
  const ordered = tiers.map((tier) => {
    const found = byTier.get(tier);
    if (found) return found;
    return {
      id: `${groupId}-${tier.toLowerCase().replace(/\s+/g, "-")}`,
      title: tier,
      rows: [],
    } as unknown as T;
  });
  return [...ordered, ...other];
}

/**
 * Map a stored GCSE science tier onto the tier shown on its subject page.
 * Separate sciences use Foundation and Higher; Combined Science maps its
 * higher rows to Double Higher and keeps Triple for the revision library.
 */
export function gcseScienceTier(label: string, subject: string): ScienceTier | null {
  const key = label.trim().toLowerCase();
  if (!key) return null;
  if (key === "foundation" || key === "double foundation" || key === "triple foundation") {
    return "Foundation";
  }
  if (isCombinedScience(subject)) {
    if (key === "double higher" || key === "higher") return "Double Higher";
    if (key === "triple" || key === "triple higher") return "Triple";
    return null;
  }
  if (key === "higher" || key === "double higher" || key === "triple" || key === "triple higher") {
    return "Higher";
  }
  return null;
}

/** Resolve a ?tier= value to a science tier. Accepts the old tier names too. */
export function scienceQueryTier(
  value: string | undefined,
  subject: string,
): ScienceTier | undefined {
  if (!value) return undefined;
  const match = scienceTiersFor(subject).find((tier) => tier === value);
  return match ?? gcseScienceTier(value, subject) ?? undefined;
}

/** The real tiers a separate science subject carries its boundary rows under. */
function separateScienceTiers(data: SubjectData, subject: string): ScienceTier[] {
  const found = new Set<ScienceTier>();
  for (const tier of [...(data.tiers ?? []), ...Object.keys(data.years ?? {})]) {
    const mapped = gcseScienceTier(tier, subject);
    if (mapped) found.add(mapped);
  }
  const ordered = SEPARATE_SCIENCE_TIERS.filter((tier) => found.has(tier));
  return ordered.length > 0 ? ordered : [...SEPARATE_SCIENCE_TIERS];
}

/**
 * Re-key a science subject's boundaries under its own tiers. Separate
 * sciences keep Foundation and Higher only (one tier for an OCR Foundation or
 * Higher entry); Combined Science keeps Foundation, Double Higher and Triple.
 * Tiers with no data stay in the list so the pages can say clearly that the
 * tier has no data yet.
 */
export function scienceBoundaryData(data: SubjectData, subject: string): SubjectData {
  const combined = isCombinedScience(subject);
  const tiers: readonly ScienceTier[] = combined
    ? COMBINED_SCIENCE_TIERS
    : separateScienceTiers(data, subject);
  const years: SubjectData["years"] = {};
  const maxMark: SubjectData["max_mark"] = {};
  const yearMax: NonNullable<SubjectData["year_max"]> = {};
  for (const tier of tiers) years[tier] = {};
  for (const oldTier of new Set([...(data.tiers ?? []), ...Object.keys(data.years ?? {})])) {
    const tier = gcseScienceTier(oldTier, subject);
    if (!tier) continue;
    if (!years[tier]) years[tier] = {};
    Object.assign(years[tier], data.years?.[oldTier] ?? {});
    const mark = data.max_mark?.[oldTier];
    if (mark != null) maxMark[tier] = mark;
    const totals = data.year_max?.[oldTier];
    if (totals) yearMax[tier] = { ...(yearMax[tier] ?? {}), ...totals };
  }
  const out: SubjectData = {
    ...data,
    tiers: [...tiers],
    years,
    max_mark: maxMark,
  };
  if (data.year_max) out.year_max = yearMax;
  if (data.options) {
    out.options = Object.fromEntries(
      Object.entries(data.options).map(([label, option]) => [
        label,
        { ...option, tier: gcseScienceTier(option.tier, subject) ?? option.tier },
      ]),
    );
  }
  return out;
}

/** Tier of a subject that does not name a tier on each paper (OCR Gateway). */
function subjectPaperTier(subject: string): ScienceTier {
  if (isCombinedScience(subject)) return "Double Higher";
  if (/foundation/i.test(subject) || /\([A-Z0-9]*F\)\s*$/i.test(subject)) return "Foundation";
  return "Higher";
}

/**
 * The science tier a paper belongs to. An explicit tier label wins ("Paper 1
 * (Higher)", "Paper 1H", "Paper 1 (Foundation)"); when a paper has none (OCR
 * Gateway papers, for example), the subject's own tier decides.
 */
export function gcseSciencePaperTier(
  subject: string,
  paper: { label: string; code?: string },
): ScienceTier | null {
  if (!isScienceCourse(subject)) return null;
  const text = `${paper.label ?? ""} ${paper.code ?? ""}`;
  const lower = text.toLowerCase();
  const higher: ScienceTier = isCombinedScience(subject) ? "Double Higher" : "Higher";
  if (lower.includes("foundation")) return "Foundation";
  if (lower.includes("higher")) return higher;
  if (/\b\d\s*f\b/.test(lower)) return "Foundation";
  if (/\b\d\s*h\b/.test(lower)) return higher;
  return subjectPaperTier(subject);
}

export type SciencePaperGroup<T> = { tier: ScienceTier; papers: T[] };

/** Split a science subject's papers into its tiers, in order. */
export function sciencePaperGroups<T extends { label: string; code?: string }>(
  subject: string,
  papers: T[],
  tiers?: readonly string[],
): SciencePaperGroup<T>[] {
  const names = (
    tiers && tiers.length > 0 ? tiers : scienceTiersFor(subject)
  ) as readonly ScienceTier[];
  const groups: SciencePaperGroup<T>[] = names.map((tier) => ({ tier, papers: [] }));
  if (!isScienceCourse(subject)) return groups;
  for (const paper of papers) {
    const tier = gcseSciencePaperTier(subject, paper);
    const group = tier ? groups.find((entry) => entry.tier === tier) : undefined;
    if (group) group.papers.push(paper);
  }
  return groups;
}

/** One plain sentence that says why a science tier has no data yet. */
export function scienceTierGapNote(tier: string, subject: string): string {
  if (isCombinedScience(subject)) {
    if (tier === "Triple") {
      return "Combined Science is a double award and has no Triple tier. Triple Science papers and boundaries are on the separate Biology, Chemistry and Physics pages.";
    }
    return "Combined Science grade boundaries are paired grades (9-9 to 1-1). Its subject page shows the paired-grade tables, and the calculator supports single grades only.";
  }
  if (tier === "Double Higher" || tier === "Triple") {
    return "This is a separate science subject. Its tiers are Foundation and Higher.";
  }
  if (tier === "Higher" && /\([A-Z0-9]*F\)\s*$/i.test(subject)) {
    return "Higher is the separate science higher tier. This page holds the Foundation tier entry only.";
  }
  if (tier === "Foundation" && /\([A-Z0-9]*H\)\s*$/i.test(subject)) {
    return "Foundation is the separate science foundation tier. This page holds the Higher tier entry only.";
  }
  return `No ${tier} data is recorded for this subject yet.`;
}
