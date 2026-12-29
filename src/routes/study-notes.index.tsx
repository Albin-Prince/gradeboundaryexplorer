import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";

import CARDS_RAW from "@/data/course-cards.json";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { subjectGroup, type SubjectGroupId } from "@/lib/nav-data";
import { slugify } from "@/lib/subject-urls";

type CourseCard = {
  courseSlug: string;
  sectionSlug: string;
  title: string;
  href: string;
  repoPath: string;
  level: "GCSE" | "A-Level";
  board: string;
  subject: string;
  tier: string;
  noteCount: number;
  spec: string;
  newestYear: number | null;
};

const CARDS = ((CARDS_RAW as { courses?: CourseCard[] }).courses ?? []).filter(
  (card) => card && card.href && card.title,
);

const BOARD_ORDER = ["AQA", "Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];
const BOARD_RANK = new Map(BOARD_ORDER.map((name, index) => [name, index]));
const TIER_RANK = new Map([
  ["Foundation", 0],
  ["Higher", 1],
  ["", 2],
  ["Other", 3],
]);
const LEVELS = ["GCSE", "A-Level"] as const;
const SUBJECT_GROUPS: { id: SubjectGroupId; label: string }[] = [
  { id: "core", label: "Core" },
  { id: "languages", label: "Languages" },
  { id: "humanities", label: "Humanities" },
  { id: "extras", label: "Extras" },
];

const BOARDS = [...new Set(CARDS.map((card) => card.board))].sort(
  (a, b) => (BOARD_RANK.get(a) ?? 99) - (BOARD_RANK.get(b) ?? 99) || a.localeCompare(b, "en"),
);
const TIERS = ["Foundation", "Higher"];
const TOTAL_COURSES = CARDS.length;
const TOTAL_SUBJECTS = new Set(CARDS.map((card) => `${card.level}|${card.subject}`)).size;
const GCSE_COUNT = CARDS.filter((card) => card.level === "GCSE").length;
const ALEVEL_COUNT = CARDS.filter((card) => card.level === "A-Level").length;

const ALL = "all";

function compareCards(a: CourseCard, b: CourseCard): number {
  return (
    LEVELS.indexOf(a.level as (typeof LEVELS)[number]) -
      LEVELS.indexOf(b.level as (typeof LEVELS)[number]) ||
    a.subject.localeCompare(b.subject, "en") ||
    (BOARD_RANK.get(a.board) ?? 99) - (BOARD_RANK.get(b.board) ?? 99) ||
    (TIER_RANK.get(a.tier) ?? 9) - (TIER_RANK.get(b.tier) ?? 9) ||
    a.title.localeCompare(b.title, "en")
  );
}

const ORDERED_CARDS = [...CARDS].sort(compareCards);

type FilterChip = { value: string; label: string; id?: string };

function FilterRow({
  label,
  idPrefix,
  value,
  onChange,
  options,
}: {
  label: string;
  idPrefix: string;
  value: string;
  onChange: (value: string) => void;
  options: FilterChip[];
}) {
  const labelId = `${idPrefix}-label`;
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-labelledby={labelId}>
      <span
        id={labelId}
        className="w-full text-[11px] font-bold uppercase tracking-wider text-muted-foreground sm:w-auto sm:min-w-16"
      >
        {label}
      </span>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            id={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`chip scroll-mt-28 min-h-9 cursor-pointer text-[13px] font-semibold transition-colors ${
              active
                ? "border-violet-700 bg-violet-700 text-white"
                : "border-violet-200 bg-white text-violet-900 hover:border-violet-400 hover:bg-violet-50"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function CourseCardLink({ card }: { card: CourseCard }) {
  return (
    <li className="min-w-0">
      <a
        href={card.href}
        className="card-panel card-hover group flex h-full min-w-0 flex-col gap-3 p-4 no-underline"
      >
        <span className="flex items-start justify-between gap-2">
          <span className="min-w-0">
            <span className="font-serif-display block text-[1.05rem] font-semibold leading-snug text-violet-950 group-hover:text-primary">
              {card.title}
            </span>
            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wide text-violet-700">
              {card.subject}
            </span>
          </span>
          <ArrowRight
            className="mt-1 h-4 w-4 shrink-0 text-violet-500 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span className="mt-auto flex flex-wrap gap-1.5">
          <span className="chip font-semibold">{card.board}</span>
          {card.tier ? <span className="chip">{card.tier}</span> : null}
          <span className="chip">
            {card.noteCount} {card.noteCount === 1 ? "note" : "notes"}
          </span>
          {card.newestYear ? (
            <span className="chip">Newest exam {card.newestYear}</span>
          ) : (
            <span className="chip">Boundaries coming soon</span>
          )}
        </span>
      </a>
    </li>
  );
}

export const Route = createFileRoute("/study-notes/")({
  head: () =>
    pageHead({
      title: "GCSE & A-Level revision courses by subject",
      description:
        "Free GCSE and A-level revision courses for Maths, Sciences, English, Languages and Humanities. Browse by subject, board and tier, with worked examples.",
      path: "/study-notes",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Courses", path: "/study-notes" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "GCSE and A-Level revision courses by subject",
          description:
            "Free GCSE and A-level revision courses for Maths, Sciences, English, Languages and Humanities.",
          url: `${SITE_URL}/study-notes/`,
        },
      ],
    }),
  component: CoursesPage,
});

function CoursesPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<string>(ALL);
  const [board, setBoard] = useState<string>(ALL);
  const [tier, setTier] = useState<string>(ALL);
  const [group, setGroup] = useState<string>(ALL);

  const filtered = useMemo(() => {
    const terms = query
      .toLowerCase()
      .split(/\s+/)
      .map((term) => term.trim())
      .filter(Boolean);
    return ORDERED_CARDS.filter((card) => {
      if (level !== ALL && card.level !== level) return false;
      if (board !== ALL && card.board !== board) return false;
      if (tier !== ALL && (card.tier || "none") !== tier) return false;
      if (group !== ALL && subjectGroup(card.subject) !== group) return false;
      if (terms.length === 0) return true;
      const haystack = `${card.title} ${card.subject} ${card.board} ${card.level} ${
        card.tier || "untiered"
      } ${card.spec} ${card.courseSlug.replace(/-/g, " ")}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [query, level, board, tier, group]);

  const blocks = useMemo(() => {
    const seenAnchors = new Set<string>();
    const out: {
      level: string;
      subjects: { subject: string; anchor: string | undefined; cards: CourseCard[] }[];
      count: number;
    }[] = [];
    for (const name of LEVELS) {
      const inLevel = filtered.filter((card) => card.level === name);
      if (inLevel.length === 0) continue;
      const subjects: { subject: string; anchor: string | undefined; cards: CourseCard[] }[] = [];
      for (const card of inLevel) {
        let block = subjects.find((item) => item.subject === card.subject);
        if (!block) {
          const slug = slugify(card.subject);
          const anchor = seenAnchors.has(slug) ? undefined : `subject-${slug}`;
          if (anchor) seenAnchors.add(slug);
          block = { subject: card.subject, anchor, cards: [] };
          subjects.push(block);
        }
        block.cards.push(card);
      }
      out.push({ level: name, subjects, count: inLevel.length });
    }
    return out;
  }, [filtered]);

  const dirty = query !== "" || level !== ALL || board !== ALL || tier !== ALL || group !== ALL;
  const reset = () => {
    setQuery("");
    setLevel(ALL);
    setBoard(ALL);
    setTier(ALL);
    setGroup(ALL);
  };

  return (
    <div>
      <section className="hero-surface border-b border-violet-100">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <p className="eyebrow">Courses</p>
          <h1 className="mt-3">Courses</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Free GCSE and A-level revision courses, written topic by topic with clear explanations,
            worked examples and exam practice. Courses are ordered by level, then subject, board and
            tier. Search or filter to find yours. No paywall and no ads.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="chip font-mono-num">{TOTAL_COURSES} courses</span>
            <span className="chip font-mono-num">{TOTAL_SUBJECTS} subject entries</span>
            <span className="chip font-mono-num">{GCSE_COUNT} GCSE</span>
            <span className="chip font-mono-num">{ALEVEL_COUNT} A-Level</span>
            <span className="chip">AQA, Edexcel, OCR and more</span>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="card-panel p-4 sm:p-5">
          <div>
            <label
              htmlFor="course-search"
              className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Search courses
            </label>
            <div className="relative mt-1.5">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="course-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try Maths, AQA, Physics or Foundation"
                autoComplete="off"
                className="h-11 w-full rounded-lg border border-violet-200 bg-white pl-9 pr-10 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-violet-500"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-violet-50 hover:text-violet-900"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <FilterRow
              label="Level"
              idPrefix="filter-level"
              value={level}
              onChange={setLevel}
              options={[
                { value: ALL, label: "All levels" },
                { value: "GCSE", label: `GCSE (${GCSE_COUNT})` },
                { value: "A-Level", label: `A-Level (${ALEVEL_COUNT})` },
              ]}
            />
            <FilterRow
              label="Board"
              idPrefix="filter-board"
              value={board}
              onChange={setBoard}
              options={[
                { value: ALL, label: "All boards" },
                ...BOARDS.map((name) => ({ value: name, label: name })),
              ]}
            />
            <FilterRow
              label="Tier"
              idPrefix="filter-tier"
              value={tier}
              onChange={setTier}
              options={[
                { value: ALL, label: "All tiers" },
                ...TIERS.map((name) => ({ value: name, label: name })),
                { value: "none", label: "No tier" },
              ]}
            />
            <FilterRow
              label="Subject group"
              idPrefix="filter-group"
              value={group}
              onChange={setGroup}
              options={[
                { value: ALL, label: "All groups" },
                ...SUBJECT_GROUPS.map((item) => ({
                  value: item.id,
                  label: item.label,
                  id: `group-${item.id}`,
                })),
              ]}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-violet-100 pt-3">
            <p aria-live="polite" className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
              {TOTAL_COURSES} courses
              {dirty ? " match your filters" : " shown"}
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={reset}
              disabled={!dirty}
            >
              Clear filters
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card-panel mt-6 p-6 text-center">
            <h2 className="font-serif-display text-xl font-semibold text-violet-950">
              No courses match those filters
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
              Try a different search word, or clear the filters to see all {TOTAL_COURSES} courses.
            </p>
            <button type="button" className="btn btn-primary btn-sm mt-4" onClick={reset}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {blocks.map((block) => (
              <section
                key={block.level}
                aria-labelledby={`level-${slugify(block.level)}`}
                className="scroll-mt-28"
              >
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-violet-100 pb-2">
                  <h2
                    id={`level-${slugify(block.level)}`}
                    className="font-serif-display text-2xl font-semibold text-violet-950 sm:text-3xl"
                  >
                    {block.level} courses
                  </h2>
                  <p className="font-mono-num text-xs font-semibold text-violet-700">
                    {block.count} {block.count === 1 ? "course" : "courses"} ·{" "}
                    {block.subjects.length} {block.subjects.length === 1 ? "subject" : "subjects"}
                  </p>
                </div>

                <div className="mt-5 space-y-7">
                  {block.subjects.map((subject) => (
                    <section
                      key={`${block.level}-${subject.subject}`}
                      id={subject.anchor}
                      aria-label={`${subject.subject} (${block.level})`}
                      className="scroll-mt-28"
                    >
                      <div className="mb-2.5 flex flex-wrap items-center gap-2">
                        <h3 className="font-serif-display text-xl font-semibold text-violet-950">
                          {subject.subject}
                        </h3>
                        <span className="chip font-mono-num text-[11px]">
                          {subject.cards.length} {subject.cards.length === 1 ? "course" : "courses"}
                        </span>
                      </div>
                      <ul className="grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
                        {subject.cards.map((card) => (
                          <CourseCardLink key={card.courseSlug} card={card} />
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-100 bg-white p-5">
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-violet-950">
              Ready to practise?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Test yourself with official past papers, mark schemes and examiner reports, or check
              what mark you need for your target grade.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/courses/" className="btn btn-primary btn-sm">
              Past papers
            </a>
            <a href="/study-tools/" className="btn btn-outline btn-sm">
              Study tools
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
