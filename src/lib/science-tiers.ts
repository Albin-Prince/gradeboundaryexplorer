import type { SubjectData } from "./grade-utils";

/** Tier order for GCSE science courses and subject pages. */
export const SCIENCE_TIERS = ["Foundation", "Double Higher", "Triple"] as const;
export type ScienceTier = (typeof SCIENCE_TIERS)[number];

// Labels the revision library used before the three tier names were settled.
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

/** Tier name shown in pickers and labels for a subject; non-science is unchanged. */
export function displayTier(qual: string, subject: string, tier: string): string {
  if (!isGcseScience(qual, subject)) return tier;
  return gcseScienceTier(tier, subject) ?? tier;
}

/** Boundary data keyed under the three science tiers for a GCSE science subject. */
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
  return gcseScienceTier(rawDefault, subject) ?? SCIENCE_TIERS[0];
}

/** Science tiers that have at least one boundary row in a re-keyed science view. */
export function scienceTiersWithData(data: SubjectData | null): ScienceTier[] {
  if (!data) return [];
  return SCIENCE_TIERS.filter((tier) => Object.keys(data.years?.[tier] ?? {}).length > 0);
}

/** Stored values and shown labels for the mock-tracker science tier picker. */
export function scienceTierChoices(subject: string): { value: string; label: ScienceTier }[] {
  return SCIENCE_TIERS.map((tier) => ({ value: scienceTierKey(tier, subject), label: tier }));
}

/**
 * The stored tier value for a science tier. Existing boundary rows sit under
 * Foundation and Higher, so Triple keeps storing Higher; a tier with no rows
 * stores its own name.
 */
export function scienceTierKey(tier: ScienceTier, subject: string): string {
  if (tier === "Foundation") return "Foundation";
  if (tier === "Double Higher") return isCombinedScience(subject) ? "Higher" : "Double Higher";
  return isCombinedScience(subject) ? "Triple" : "Higher";
}

/** Map a tier typed or imported for a GCSE science subject to its stored key. */
export function canonicalTierKey(qual: string, subject: string, tier: string): string {
  const trimmed = tier.trim();
  if (!isGcseScience(qual, subject)) return trimmed;
  const match = SCIENCE_TIERS.find((item) => item.toLowerCase() === trimmed.toLowerCase());
  return match ? scienceTierKey(match, subject) : trimmed;
}

/** The three tier name for a tier label, or null when it is not a tier. */
export function scienceTier(label: string | null | undefined): ScienceTier | null {
  if (!label) return null;
  return TIER_ALIASES[label.trim().toLowerCase()] ?? null;
}

/** Display label: science courses map old tier names onto the three tiers. */
export function tierLabel(label: string, science: boolean): string {
  const trimmed = label.trim();
  if (!science) return trimmed;
  return scienceTier(trimmed) ?? trimmed;
}

/**
 * Order the paper subgroups of a science course by tier: Foundation, Double
 * Higher, Triple. Old tier names are renamed and two old labels for the same
 * tier keep all their rows together. When the group has at least one tier, a
 * missing tier gets an empty subgroup; other subgroup titles stay after the
 * tiers. A group with no tier subgroup is returned unchanged.
 */
export function sciencePaperSubgroups<T extends { id: string; title: string; rows?: unknown[] }>(
  groupId: string,
  subgroups: T[],
): T[] {
  const byTier = new Map<ScienceTier, T>();
  const other: T[] = [];
  for (const subgroup of subgroups) {
    const tier = scienceTier(subgroup.title);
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
  const tiers = SCIENCE_TIERS.map((tier) => {
    const found = byTier.get(tier);
    if (found) return found;
    return {
      id: `${groupId}-${tier.toLowerCase().replace(/\s+/g, "-")}`,
      title: tier,
      rows: [],
    } as unknown as T;
  });
  return [...tiers, ...other];
}

/**
 * Map an old GCSE science boundary tier to one of the three tiers. Separate
 * sciences (Biology, Chemistry, Physics) sit in Triple at Higher; Combined
 * Science (the double award) sits in Double Higher at Higher.
 */
export function gcseScienceTier(label: string, subject: string): ScienceTier | null {
  const key = label.trim().toLowerCase();
  if (!key) return null;
  if (key === "foundation" || key === "double foundation" || key === "triple foundation") {
    return "Foundation";
  }
  if (key === "double higher") return "Double Higher";
  if (key === "triple" || key === "triple higher") return "Triple";
  if (key === "higher") return isCombinedScience(subject) ? "Double Higher" : "Triple";
  return null;
}

/** Resolve a ?tier= value to a science tier. Accepts the old tier names too. */
export function scienceQueryTier(
  value: string | undefined,
  subject: string,
): ScienceTier | undefined {
  if (!value) return undefined;
  const match = SCIENCE_TIERS.find((tier) => tier === value);
  return match ?? gcseScienceTier(value, subject) ?? undefined;
}

/**
 * Re-key a science subject's boundaries under Foundation, Double Higher and
 * Triple. A tier with no data stays in the list with no years, so the pages
 * can say clearly that it has no data yet.
 */
export function scienceBoundaryData(data: SubjectData, subject: string): SubjectData {
  const years: SubjectData["years"] = {};
  const maxMark: SubjectData["max_mark"] = {};
  const yearMax: NonNullable<SubjectData["year_max"]> = {};
  for (const tier of SCIENCE_TIERS) years[tier] = {};
  for (const oldTier of data.tiers ?? []) {
    const tier = gcseScienceTier(oldTier, subject);
    if (!tier) continue;
    Object.assign(years[tier], data.years?.[oldTier] ?? {});
    const mark = data.max_mark?.[oldTier];
    if (mark != null) maxMark[tier] = mark;
    const totals = data.year_max?.[oldTier];
    if (totals) yearMax[tier] = { ...(yearMax[tier] ?? {}), ...totals };
  }
  const out: SubjectData = {
    ...data,
    tiers: [...SCIENCE_TIERS],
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
  return "Triple";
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
  const combined = isCombinedScience(subject);
  if (lower.includes("foundation")) return "Foundation";
  if (lower.includes("higher")) return combined ? "Double Higher" : "Triple";
  if (/\b\d\s*f\b/.test(lower)) return "Foundation";
  if (/\b\d\s*h\b/.test(lower)) return combined ? "Double Higher" : "Triple";
  return subjectPaperTier(subject);
}

export type SciencePaperGroup<T> = { tier: ScienceTier; papers: T[] };

/** Split a science subject's papers into Foundation, Double Higher and Triple, in order. */
export function sciencePaperGroups<T extends { label: string; code?: string }>(
  subject: string,
  papers: T[],
): SciencePaperGroup<T>[] {
  const groups: SciencePaperGroup<T>[] = SCIENCE_TIERS.map((tier) => ({ tier, papers: [] }));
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
  if (tier === "Double Higher") {
    return "Double Higher is the Combined Science higher tier. This is a separate science subject, so its higher tier data sits under Triple.";
  }
  if (tier === "Triple") {
    return "Triple is the separate science higher tier. This page holds the Foundation tier entry only.";
  }
  if (tier === "Foundation" && /\([A-Z0-9]*H\)\s*$/i.test(subject)) {
    return "Foundation is the separate science foundation tier. This page holds the Triple tier entry only.";
  }
  return `No ${tier} data is recorded for this subject yet.`;
}
