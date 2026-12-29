import NOTES_MAP from "@/data/notes-course-map.json";
import { ALEVEL_BOARDS } from "@/lib/a-level-papers";
import { listBoards, listSubjects, subjectLabel } from "@/lib/catalog";
import { boardSlug, slugify, subjectSlug } from "@/lib/subject-urls";

export type SubjectGroupId = "core" | "languages" | "humanities" | "extras";

export const SUBJECT_GROUPS: {
  id: SubjectGroupId;
  label: string;
  blurb: string;
}[] = [
  {
    id: "core",
    label: "Core",
    blurb: "Maths, sciences, English and statistics",
  },
  {
    id: "languages",
    label: "Languages",
    blurb: "Modern, community and classical languages",
  },
  {
    id: "humanities",
    label: "Humanities",
    blurb: "History, geography, RS, business and more",
  },
  {
    id: "extras",
    label: "Extras",
    blurb: "Arts, technology, social sciences and others",
  },
];

const LANGUAGE_WORDS = [
  "french",
  "spanish",
  "german",
  "bengali",
  "chinese",
  "mandarin",
  "italian",
  "hebrew",
  "panjabi",
  "punjabi",
  "polish",
  "urdu",
  "arabic",
  "greek",
  "gujarati",
  "japanese",
  "persian",
  "portuguese",
  "russian",
  "turkish",
  "latin",
  "korean",
  "welsh",
  "irish",
  "gaelic",
  "dutch",
  "somali",
  "tamil",
];

const HUMANITIES_WORDS = [
  "history",
  "geography",
  "religious studies",
  "sociology",
  "business",
  "media studies",
  "economics",
  "law",
  "politics",
];

const CORE_PATTERNS = [
  /^mathemat/i,
  /^further mathemat/i,
  /^statistic/i,
  /^biology\b/i,
  /^chemistry\b/i,
  /^physics\b/i,
  /^combined science/i,
  /^science\b/i,
  /^english\b/i,
];

function hasWord(name: string, word: string): boolean {
  return new RegExp(`(^|[^a-z])${word}([^a-z]|$)`, "i").test(name);
}

/**
 * Subject group for menus and the notes index. Rules are name-based so newly
 * added subjects and courses appear in the right group without editing a list.
 */
export function subjectGroup(name: string): SubjectGroupId {
  const lower = name.trim().toLowerCase();
  if (CORE_PATTERNS.some((pattern) => pattern.test(lower))) return "core";
  if (LANGUAGE_WORDS.some((word) => hasWord(lower, word))) return "languages";
  if (HUMANITIES_WORDS.some((word) => hasWord(lower, word))) return "humanities";
  return "extras";
}

/** Display label without component-paper codes, spec codes or a tier suffix. */
export function baseSubjectLabel(label: string): string {
  let out = label.trim();
  let previous = "";
  while (out !== previous) {
    previous = out;
    out = out
      .replace(/\s*\((?:Foundation|Higher)\)\s*$/i, "")
      .replace(/\s*\([^()]*\b(?:Foundation|Higher)\b[^()]*\)\s*$/i, "")
      .replace(/\s*\(\s*\d[A-Z0-9]{0,4}(?:\s*(?:&|,|\s)\s*\d[A-Z0-9]{0,4})*\s*\)\s*$/i, "")
      .replace(/\s*\(\s*[A-Z]\d{2,4}[A-Z]?\s*\)\s*$/i, "")
      .replace(/\s*\(\s*\d{4}\s*[–-]\s*\d{4}\s*\)\s*$/i, "")
      .trim();
  }
  return out || label;
}

export type NavSubjectLink = {
  label: string;
  subject: string;
  subjectSlug: string;
  board: string;
  to: string;
};

export type NavBoard = {
  name: string;
  slug: string;
  to: string;
  paperBoardTo: string;
  boundaryBoardTo: string;
  subjects: NavSubjectLink[];
  groups: { id: SubjectGroupId; label: string; subjects: NavSubjectLink[] }[];
};

function groupLinks(links: NavSubjectLink[]) {
  return SUBJECT_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    subjects: links
      .filter((link) => subjectGroup(link.label) === group.id)
      .sort((a, b) => a.label.localeCompare(b.label, "en")),
  })).filter((group) => group.subjects.length > 0);
}

/** GCSE boards and every subject, read live from the catalogue. */
export function gcseBoardsNav(): NavBoard[] {
  return listBoards().map((board) => {
    const subjects: NavSubjectLink[] = listSubjects(board).map((subject) => ({
      label: subjectLabel(board, subject),
      subject,
      subjectSlug: subjectSlug(subject),
      board,
      to: `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/`,
    }));
    return {
      name: board,
      slug: boardSlug(board),
      to: `/gcse/${boardSlug(board)}/`,
      paperBoardTo: `/courses/gcse/${boardSlug(board)}/`,
      boundaryBoardTo: `/gcse/${boardSlug(board)}/`,
      subjects,
      groups: groupLinks(subjects),
    };
  });
}

/** A-Level boards and subjects, read live from the papers index. */
export function aLevelBoardsNav(): NavBoard[] {
  return ALEVEL_BOARDS.map((board) => {
    const slug = boardSlug(board.name);
    const subjects: NavSubjectLink[] = board.subjects.map((subject) => ({
      label: subject.name,
      subject: subject.name,
      subjectSlug: subject.slug,
      board: board.name,
      to: `/courses/a-level/${slug}/${subject.slug}/`,
    }));
    return {
      name: board.name,
      slug,
      to: `/courses/a-level/${slug}/`,
      paperBoardTo: `/courses/a-level/${slug}/`,
      boundaryBoardTo: `/explorer/?qual=A-Level&board=${encodeURIComponent(board.name)}`,
      subjects,
      groups: groupLinks(subjects),
    };
  });
}

export type SubjectIndexEntry = {
  label: string;
  group: SubjectGroupId;
  boards: { board: string; boardSlug: string; to: string }[];
};

/**
 * One row per subject for the Grade Boundaries "By subject" menu. A subject
 * offered by several boards carries a link per board; the latest specification
 * wins when one board has more than one entry for the same subject name.
 */
export function gcseSubjectIndex(): SubjectIndexEntry[] {
  const boardOrder = listBoards();
  const byLabel = new Map<
    string,
    { label: string; boards: Map<string, { subject: string; to: string }> }
  >();
  for (const board of boardOrder) {
    for (const subject of listSubjects(board)) {
      const base = baseSubjectLabel(subjectLabel(board, subject));
      const key = base.toLowerCase();
      const entry = byLabel.get(key) ?? { label: base, boards: new Map() };
      const current = entry.boards.get(board);
      // Higher spec codes win (8525 runs after 8520; J560H after J560F).
      if (!current || subject.localeCompare(current.subject, "en") > 0) {
        entry.boards.set(board, {
          subject,
          to: `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/`,
        });
      }
      byLabel.set(key, entry);
    }
  }
  const entries: SubjectIndexEntry[] = [];
  for (const entry of byLabel.values()) {
    const boards = boardOrder
      .filter((board) => entry.boards.has(board))
      .map((board) => ({
        board,
        boardSlug: boardSlug(board),
        to: entry.boards.get(board)?.to as string,
      }));
    entries.push({ label: entry.label, group: subjectGroup(entry.label), boards });
  }
  const rank = new Map(SUBJECT_GROUPS.map((group, index) => [group.id, index]));
  return entries.sort(
    (a, b) =>
      (rank.get(a.group) ?? 99) - (rank.get(b.group) ?? 99) ||
      a.label.localeCompare(b.label, "en"),
  );
}

export type SubjectIndexGroup = {
  id: SubjectGroupId;
  label: string;
  blurb: string;
  entries: SubjectIndexEntry[];
};

export function gcseSubjectIndexGroups(): SubjectIndexGroup[] {
  const entries = gcseSubjectIndex();
  return SUBJECT_GROUPS.map((group) => ({
    ...group,
    entries: entries.filter((entry) => entry.group === group.id),
  }));
}

type NotesMapCourse = {
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
};

const NOTES_COURSES = ((NOTES_MAP as { courses?: NotesMapCourse[] }).courses ?? []).filter(
  (course) => course?.courseSlug && course?.sectionSlug,
);

const BOARD_PREFIX = /^(AQA|Edexcel|OCR|WJEC|Eduqas|CCEA)\s+(?:GCSE|A-Level)\s+/i;

export function notesSubjectFromTitle(title: string): string {
  const stripped = title
    .replace(BOARD_PREFIX, "")
    .replace(/\s*\((?:Foundation|Higher)\)\s*$/i, "")
    .trim();
  return stripped || title;
}

export function notesBoardFromTitle(title: string): string {
  return title.match(BOARD_PREFIX)?.[1] ?? "";
}

export type NotesCourseLink = {
  courseSlug: string;
  title: string;
  board: string;
  href: string;
};

export type NotesSubjectSection = {
  slug: string;
  label: string;
  group: SubjectGroupId;
  courses: NotesCourseLink[];
};

export type NotesGroupSection = {
  id: SubjectGroupId;
  label: string;
  blurb: string;
  subjects: NotesSubjectSection[];
  courseCount: number;
};

/** Study notes bundled by subject group and subject, read from the course map. */
export function notesIndexGroups(): NotesGroupSection[] {
  const sections = new Map<
    string,
    { slug: string; label: string; group: SubjectGroupId; courses: NotesCourseLink[] }
  >();
  for (const course of NOTES_COURSES) {
    const label = notesSubjectFromTitle(course.courseTitle);
    const slug = slugify(label);
    const section = sections.get(slug) ?? {
      slug,
      label,
      group: subjectGroup(label),
      courses: [],
    };
    section.courses.push({
      courseSlug: course.courseSlug,
      title: course.courseTitle,
      board: notesBoardFromTitle(course.courseTitle),
      href: `/courses/${course.courseSlug}/${course.sectionSlug}/`,
    });
    sections.set(slug, section);
  }
  return SUBJECT_GROUPS.map((group) => {
    const subjects = Array.from(sections.values())
      .filter((section) => section.group === group.id)
      .map((section) => ({
        ...section,
        courses: section.courses.sort((a, b) => a.title.localeCompare(b.title, "en")),
      }))
      .sort((a, b) => a.label.localeCompare(b.label, "en"));
    return {
      ...group,
      subjects,
      courseCount: subjects.reduce((total, subject) => total + subject.courses.length, 0),
    };
  });
}

const POPULAR_NOTES_SUBJECTS = [
  "Mathematics",
  "English Language",
  "English Literature",
  "Biology",
  "Chemistry",
  "Physics",
  "History",
  "Geography",
  "French",
  "Spanish",
  "Computer Science",
  "Business",
];

export type NotesShortcut = { label: string; href: string; group: SubjectGroupId };

/** Most-used notes shortcuts: group anchors plus a few high-traffic subjects. */
export function notesShortcuts(groups = notesIndexGroups()): NotesShortcut[] {
  const bySlug = new Map<string, NotesSubjectSection>();
  for (const group of groups) {
    for (const subject of group.subjects) bySlug.set(subject.slug, subject);
  }
  const shortcuts: NotesShortcut[] = [];
  for (const label of POPULAR_NOTES_SUBJECTS) {
    const slug = slugify(label);
    const exact = bySlug.get(slug);
    const match =
      exact ??
      Array.from(bySlug.values()).find((subject) =>
        subject.label.toLowerCase().startsWith(label.toLowerCase() + " "),
      );
    if (match && !shortcuts.some((item) => item.label === match.label)) {
      shortcuts.push({
        label: match.label,
        href: `/study-notes/#subject-${match.slug}`,
        group: match.group,
      });
    }
  }
  return shortcuts;
}

export type StudyTool = {
  id: string;
  title: string;
  to: string;
  blurb: string;
  badge?: string;
};

export const STUDY_TOOLS: StudyTool[] = [
  {
    id: "grade-calculator",
    title: "Grade calculator",
    to: "/predictor/",
    blurb: "Enter a raw mock mark to see the grade it would have earned in every published series.",
    badge: "Most used",
  },
  {
    id: "boundary-explorer",
    title: "Compare boundaries",
    to: "/explorer/",
    blurb: "Line up boards, subjects and series side by side.",
  },
  {
    id: "boundary-lookup",
    title: "Grade boundary lookup",
    to: "/study-tools/boundary-lookup/",
    blurb: "Pick a board, subject and year to see every grade threshold.",
    badge: "New",
  },
  {
    id: "mark-needed",
    title: "What mark do I need?",
    to: "/study-tools/mark-needed/",
    blurb: "Reverse calculator: choose a grade and series to see the minimum mark.",
    badge: "New",
  },
  {
    id: "grade-converter",
    title: "Old ↔ new grade converter",
    to: "/study-tools/grade-converter/",
    blurb: "Compare what a grade needed in an older series with the newest series.",
    badge: "New",
  },
  {
    id: "exam-timetable",
    title: "Summer 2026 exam timetable",
    to: "/study-tools/exam-timetable/",
    blurb: "Filter official GCSE and A-Level exam dates by board, subject, tier and date.",
    badge: "New",
  },
  {
    id: "grade-converter-old-new",
    title: "Old to new GCSE grade converter",
    to: "/study-tools/grade-converter-old-new/",
    blurb: "Compare old A*–G GCSE grades with new 9–1 grades using Ofqual's official mapping.",
    badge: "New",
  },
  {
    id: "revision-planner",
    title: "Revision planner",
    to: "/study-tools/revision-planner/",
    blurb: "Set exam dates and get a week-by-week plan linked to matching revision notes.",
    badge: "New",
  },
  {
    id: "mock-tracker",
    title: "Mock exam tracker",
    to: "/study-tools/mock-tracker/",
    blurb: "Log private mock results and see them against current grade boundaries.",
    badge: "New",
  },
  {
    id: "planner",
    title: "Study planner & exam countdown",
    to: "/planner/",
    blurb: "Add exam dates and weekly hours for a week-by-week revision plan.",
  },
  {
    id: "mocks",
    title: "My progress tracker",
    to: "/mocks/",
    blurb: "Log mocks, papers and tests and watch your grades improve.",
  },
];
