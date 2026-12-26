import { listBoards, listSubjects, subjectLabel } from "@/lib/catalog";
import { ALEVEL_BOARDS } from "@/lib/a-level-papers";
import { subjectSlug } from "@/lib/subject-urls";

export type SubjectHit = {
  qual: "GCSE" | "A-Level";
  board: string;
  subject: string;
  label: string;
  subjectPath: string;
};

// Short names students type for subjects whose official title is longer.
const SUBJECT_ALIASES: Record<string, string[]> = {
  mathematics: ["maths", "math"],
  "further mathematics": ["further maths", "further math"],
  "english language": ["eng lang", "english lang"],
  "english literature": ["eng lit", "english lit"],
  "computer science": ["comp sci"],
  "religious studies": ["religious education", "rs"],
  "design and technology": ["d&t", "dt"],
  "physical education": ["pe"],
  "business studies": ["business"],
  "combined science": ["double science", "trilogy"],
  "food preparation and nutrition": ["food tech"],
};

function baseSubjectName(subject: string): string {
  return subject.split("(")[0].trim().toLowerCase();
}

function aliasesFor(subject: string): string[] {
  const base = baseSubjectName(subject);
  if (SUBJECT_ALIASES[base]) return SUBJECT_ALIASES[base];
  const key = Object.keys(SUBJECT_ALIASES).find((name) => base.startsWith(name));
  return key ? SUBJECT_ALIASES[key] : [];
}

type IndexedHit = SubjectHit & { aliases: string[]; searchText: string };

function indexHit(hit: SubjectHit): IndexedHit {
  const aliases = aliasesFor(hit.subject);
  const searchText =
    `${hit.label} ${hit.subject} ${aliases.join(" ")} ${hit.board} ${hit.qual}`.toLowerCase();
  return { ...hit, aliases, searchText };
}

// Both qualifications the site actually publishes, flattened once.
const INDEX: IndexedHit[] = [
  ...listBoards().flatMap((board) =>
    listSubjects(board).map((subject) =>
      indexHit({
        qual: "GCSE",
        board,
        subject,
        label: subjectLabel(board, subject),
        subjectPath: subjectSlug(subject),
      }),
    ),
  ),
  ...ALEVEL_BOARDS.flatMap((board) =>
    board.subjects.map((subject) =>
      indexHit({
        qual: "A-Level",
        board: board.name,
        subject: subject.name,
        label: subject.name,
        subjectPath: subject.slug,
      }),
    ),
  ),
];

/** Match every word in any order, so "aqa maths" finds AQA Mathematics. */
export function searchSubjects(query: string): SubjectHit[] {
  const needle = query.trim().toLowerCase();
  const tokens = needle.split(/\s+/).filter(Boolean);
  if (needle.length < 2 || tokens.length === 0) return [];
  const ranked: { hit: SubjectHit; score: number }[] = [];
  for (const hit of INDEX) {
    if (!tokens.every((token) => hit.searchText.includes(token))) continue;
    const label = hit.label.toLowerCase();
    let score = 0;
    if (label === needle || hit.aliases.includes(needle)) score += 100;
    else if (label.startsWith(needle) || hit.aliases.some((alias) => alias.startsWith(needle))) {
      score += 40;
    } else if (tokens.every((token) => label.includes(token))) {
      score += 15;
    }
    // Prefer shorter, more exact titles when several contain the same words.
    score -= Math.min(10, Math.abs(label.length - needle.length) / 10);
    ranked.push({ hit, score });
  }
  return ranked
    .sort((a, b) => b.score - a.score || a.hit.label.localeCompare(b.hit.label, "en"))
    .map((item) => item.hit);
}
