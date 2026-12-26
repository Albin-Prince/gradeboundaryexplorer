import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Search } from "lucide-react";

import PAPER_COUNTS from "@/data/paper-counts.json";
import { boardTheme } from "@/lib/board-theme";
import { listCoursesPublic } from "@/lib/courses.functions";
import { isPaperOnly, listBoards, listSubjects, subjectLabel } from "@/lib/catalog";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

const COUNTS = PAPER_COUNTS as Record<string, number>;

type PublicCourse = {
  id: string;
  slug: string;
  title: string;
  exam_board: string;
  qualification?: string | null;
};

/** True when the subject page has official papers to show. */
function hasPapers(board: string, subject: string): boolean {
  return (COUNTS[`${board}|${subject}`] ?? 0) > 0;
}

/** Documents available for a board, used for the board-card caption. */
function boardDocuments(board: string): number {
  return Object.entries(COUNTS).reduce(
    (total, [key, count]) => (key.startsWith(`${board}|`) ? total + count : total),
    0,
  );
}

export function QualificationHub() {
  const listCourses = useServerFn(listCoursesPublic);
  const coursesQuery = useQuery({
    queryKey: ["courses-public"],
    queryFn: () => listCourses(),
    retry: false,
  });
  const courses = (
    (Array.isArray(coursesQuery.data) ? coursesQuery.data : []) as unknown as PublicCourse[]
  ).filter((course) => (course.qualification || "GCSE") === "GCSE");

  const boards = listBoards();
  const subjectCount = boards.reduce((total, board) => total + listSubjects(board).length, 0);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/" className="hover:text-primary">
              Past papers
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">GCSE</span>
          </nav>

          <p className="eyebrow mt-4">GCSE · Papers &amp; Notes</p>
          <h1 className="mt-3">GCSE past papers</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            <span className="font-mono-num font-medium text-foreground">{subjectCount}</span> GCSE
            subject entries across {boards.length} awarding bodies — select a board, then your
            specification. Combined Science (double award) has past papers in the library; its
            paired-grade boundaries are not included yet.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        <section>
          <div className="border-b border-border pb-3">
            <h2 className="section-title">Choose your exam board</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Each board publishes its own specifications, question papers, and mark schemes.
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board) => {
              const subjects = listSubjects(board);
              const documents = boardDocuments(board);
              const theme = boardTheme(board);
              return (
                <Link
                  key={board}
                  to="/courses/gcse/$board/"
                  params={{ board: boardSlug(board) }}
                  className={`card-panel card-hover group border-l-4 ${theme.borderAccent} flex h-full flex-col gap-3 p-6`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-md border text-sm font-bold ${theme.tile}`}
                    >
                      {board[0]}
                    </span>
                    <div>
                      <span className="font-serif-display block text-xl font-semibold text-foreground group-hover:text-primary">
                        {board}
                      </span>
                      <span className="block text-xs text-muted-foreground">{theme.fullName}</span>
                    </div>
                  </div>
                  <span className="font-mono-num block text-sm text-muted-foreground">
                    {subjects.length} GCSE subjects
                    {documents > 0
                      ? ` · ${documents.toLocaleString("en-GB")} official papers`
                      : " · boundaries and mark converter"}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
                    Browse {board} subjects
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {courses.length > 0 && (
          <section>
            <div className="border-b border-border pb-3">
              <h2 className="section-title">GCSE revision notes</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Curated topic notes and structured paper sets stored in the revision library.
              </p>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => {
                const theme = boardTheme(course.exam_board);
                return (
                  <li key={course.id}>
                    <Link
                      to="/courses/$slug/"
                      params={{ slug: course.slug }}
                      className="card-panel card-hover group flex items-center justify-between gap-3 p-4"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-foreground group-hover:text-primary">
                          {course.title}
                        </span>
                        <span className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                          {course.exam_board ? (
                            <span
                              className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${theme.badge}`}
                            >
                              {course.exam_board}
                            </span>
                          ) : null}
                          {course.qualification ? <span>{course.qualification}</span> : null}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

export function BoardSubjects({ board }: { board: string }) {
  const subjects = useMemo(() => listSubjects(board), [board]);
  const theme = boardTheme(board);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = needle
    ? subjects.filter((subject) => {
        const label = subjectLabel(board, subject);
        return label.toLowerCase().includes(needle) || subject.toLowerCase().includes(needle);
      })
    : subjects;

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/" className="hover:text-primary">
              Past papers
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/gcse/" className="hover:text-primary">
              GCSE
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{board}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
              {board}
            </span>
            <span className="text-xs text-muted-foreground">{theme.fullName}</span>
          </div>

          <h1 className="mt-2">{board} GCSE past papers</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            <span className="font-mono-num font-medium text-foreground">{subjects.length}</span>{" "}
            subject entries — grade boundaries and a mark converter where published, plus public
            past papers, mark schemes, and examiner reports where verified links exist.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <h2 className="section-title">All {board} subjects</h2>
          <div className="relative w-full sm:w-80">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Filter ${board} subjects…`}
              aria-label="Filter subjects"
              className="w-full rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="mt-6 rounded-md border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
            No {board} subject matches “{query}”.
          </p>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((subject) => {
              const label = subjectLabel(board, subject);
              const count = COUNTS[`${board}|${subject}`] ?? 0;
              return (
                <li key={subject}>
                  <Link
                    to="/gcse/$board/$subject/"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{ tier: undefined, option: undefined }}
                    className="card-panel card-hover group flex h-full items-center justify-between gap-3 p-4"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-foreground group-hover:text-primary">
                        {label}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {isPaperOnly(board, subject)
                          ? hasPapers(board, subject)
                            ? `Past papers · ${count} official docs`
                            : "No published papers yet"
                          : hasPapers(board, subject)
                            ? `Boundaries · converter · ${count} official docs`
                            : "Boundaries · converter"}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-8 text-sm text-muted-foreground">
          <Link to="/gcse/" className="link-accent">
            All GCSE grade boundaries ↗
          </Link>
        </p>
      </div>
    </div>
  );
}
