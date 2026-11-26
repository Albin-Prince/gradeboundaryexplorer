import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Search } from "lucide-react";

import PAPER_COUNTS from "@/data/paper-counts.json";
import { listCoursesPublic } from "@/lib/courses.functions";
import { boardSlug, listBoards, listSubjects, subjectSlug } from "@/lib/subjects";

const COUNTS = PAPER_COUNTS as Record<string, number>;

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

export function QualificationHub({ qualification }: { qualification: "GCSE" | "A-Level" }) {
  const listCourses = useServerFn(listCoursesPublic);
  const coursesQuery = useQuery({ queryKey: ["courses-public"], queryFn: () => listCourses(), retry: false });
  const courses: any[] = Array.isArray(coursesQuery.data)
    ? (coursesQuery.data as any[]).filter(
        (course) => (course.qualification || "GCSE") === qualification,
      )
    : [];

  const boards = qualification === "GCSE" ? listBoards() : [];
  const subjectCount = boards.reduce((total, board) => total + listSubjects(board).length, 0);
  const isGcse = qualification === "GCSE";

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses" className="hover:text-primary">
              Courses
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{qualification}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-lg font-extrabold text-primary-foreground">
              {isGcse ? "G" : "A"}
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {qualification} courses
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {isGcse
                  ? `${subjectCount} subjects across ${boards.length} exam boards — pick a board, then your subject.`
                  : "A-Level course notes and past papers, added subject by subject."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        {isGcse ? (
          <section>
            <h2 className="section-title">Choose your exam board</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Every board publishes different subjects and papers — start with the one you sit.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {boards.map((board) => {
                const subjects = listSubjects(board);
                const documents = boardDocuments(board);
                return (
                  <Link
                    key={board}
                    to="/courses/gcse/$board"
                    params={{ board: boardSlug(board) }}
                    className="card-panel card-hover group flex h-full flex-col gap-4 p-6"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-base font-extrabold text-primary-foreground">
                        {board[0]}
                      </span>
                      <span className="text-xl font-extrabold tracking-tight">{board}</span>
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {subjects.length} GCSE subjects
                      {documents > 0 ? ` · ${documents.toLocaleString("en-GB")} official papers` : ""}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Browse {board} subjects
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="card-panel p-6">
            <h2 className="text-lg font-bold">A-Level is being built</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              A-Level courses and papers are added as they are created. In the meantime, every GCSE board and
              subject is already here with its boundaries, mark converter and official papers.
            </p>
            <Link to="/courses/gcse" className="btn btn-primary btn-sm mt-4">
              Browse GCSE
            </Link>
          </section>
        )}

        {courses.length > 0 && (
          <section>
            <h2 className="section-title">{qualification} course notes</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Curated notes and paper sets stored in the revision library.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <li key={course.id}>
                  <Link to="/courses/$slug" params={{ slug: course.slug }} className="card-panel card-hover flex items-center justify-between gap-3 p-4">
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{course.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {[course.exam_board, course.qualification].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}

export function BoardSubjects({ board }: { board: string }) {
  const subjects = useMemo(() => listSubjects(board), [board]);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = needle ? subjects.filter((subject) => subject.toLowerCase().includes(needle)) : subjects;

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses" className="hover:text-primary">
              Courses
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/gcse" className="hover:text-primary">
              GCSE
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{board}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-lg font-extrabold text-primary-foreground">
              {board[0]}
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{board} GCSE subjects</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {subjects.length} subjects — boundaries, mark converter and official papers where published.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">All {board} subjects</h2>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a subject…"
              aria-label="Filter subjects"
              className="w-full rounded-full border border-input bg-card py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            No {board} subject matches “{query}”.
          </p>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((subject) => (
              <li key={subject}>
                <Link
                  to="/gcse/$board/$subject"
                  params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                  search={{ tier: undefined, option: undefined }}
                  className="card-panel card-hover flex h-full items-center justify-between gap-3 p-4"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{subject}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {hasPapers(board, subject)
                        ? "Boundaries · converter · past papers"
                        : "Boundaries · converter"}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-8 text-sm text-muted-foreground">
          <Link to="/gcse" className="link-accent">
            All GCSE grade boundaries ↗
          </Link>
        </p>
      </main>
    </div>
  );
}