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

export function QualificationHub({ qualification }: { qualification: "GCSE" | "A-Level" }) {
  const listCourses = useServerFn(listCoursesPublic);
  const coursesQuery = useQuery({ queryKey: ["courses-public"], queryFn: () => listCourses(), retry: false });
  const courses: any[] = Array.isArray(coursesQuery.data)
    ? coursesQuery.data.filter((course) => (course.qualification || "GCSE") === qualification)
    : [];

  const boards = qualification === "GCSE" ? listBoards() : [];
  const subjectsByBoard = useMemo(
    () => boards.map((board) => ({ board, subjects: listSubjects(board) })),
    [boards],
  );
  const subjectCount = subjectsByBoard.reduce((total, group) => total + group.subjects.length, 0);

  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const matches = (name: string) => !needle || name.toLowerCase().includes(needle);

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
                  ? `${subjectCount} subjects across ${boards.length} boards — every one with grade boundaries, the mark converter and official papers.`
                  : "A-Level course notes and past papers, added subject by subject."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6">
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

        {isGcse ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="section-title">Every {qualification} subject</h2>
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

            {subjectsByBoard.map(({ board, subjects }) => {
              const visible = subjects.filter(matches);
              if (visible.length === 0) return null;
              return (
                <section key={board} aria-labelledby={`board-${board}-`} className="mt-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground">
                      {board[0]}
                    </span>
                    <h3 id={`board-${board}-`} className="text-lg font-bold">
                      {board}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {subjects.length} subjects
                    </span>
                  </div>

                  <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((subject) => (
                      <li key={subject}>
                        <Link
                          to="/gcse/$board/$subject"
                          params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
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
                </section>
              );
            })}

            {needle && subjectsByBoard.every(({ subjects }) => !subjects.some(matches)) && (
              <p className="mt-6 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                No subject matches “{query}”. Try a board name, e.g. “AQA”.
              </p>
            )}
          </>
        ) : (
          <section className="card-panel p-6">
            <h2 className="text-lg font-bold">A-Level is being built</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              A-Level courses and papers are added as they are created. In the meantime, every GCSE subject is
              already here with its boundaries, mark converter and official papers.
            </p>
            <Link to="/courses/gcse" className="btn btn-primary btn-sm mt-4">
              Browse GCSE
            </Link>
          </section>
        )}
      </main>
    </div>
  );
}
