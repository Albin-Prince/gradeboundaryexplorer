import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, ChevronRight, GraduationCap } from "lucide-react";

import { ALEVEL_BOARDS } from "@/lib/a-level-papers";
import { boardTheme } from "@/lib/board-theme";
import { listCoursesPublic } from "@/lib/courses.functions";
import { BOUNDARY_BOARDS_TEXT } from "@/lib/site-stats";

const A_LEVEL_SUBJECTS = ALEVEL_BOARDS.reduce((total, board) => total + board.subjects.length, 0);
const A_LEVEL_DOCUMENTS = ALEVEL_BOARDS.reduce(
  (total, board) => total + board.subjects.reduce((sum, subject) => sum + subject.count, 0),
  0,
);

export function CoursesIndexBody() {
  const listCourses = useServerFn(listCoursesPublic);
  const query = useQuery({
    queryKey: ["courses-public"],
    queryFn: () => listCourses(),
    retry: false,
  });
  const courses = Array.isArray(query.data) ? query.data : [];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6">
      <section>
        <h2 className="sr-only">Choose a qualification</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to="/courses/gcse/"
            className="card-panel card-hover group flex items-center gap-4 border-l-4 border-l-[#1e40af] p-6"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#eff6ff] text-[#1e40af]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-serif-display block text-xl font-semibold text-foreground group-hover:text-primary">
                GCSE Archive
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">
                {BOUNDARY_BOARDS_TEXT} · boundaries, papers &amp; notes
              </span>
            </span>
            <ArrowRight
              className="h-4.5 w-4.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </Link>

          <Link
            to="/courses/a-level/"
            className="card-panel card-hover group flex items-center gap-4 border-l-4 border-l-[#0f172a] p-6"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#f1f5f9] text-[#0f172a]">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-serif-display block text-xl font-semibold text-foreground group-hover:text-primary">
                A-Level Archive
              </span>
              <span className="font-mono-num mt-1 block text-sm text-muted-foreground">
                {A_LEVEL_SUBJECTS} subjects · {A_LEVEL_DOCUMENTS.toLocaleString("en-GB")} official
                PDFs
              </span>
            </span>
            <ArrowRight
              className="h-4.5 w-4.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
          <h2 className="section-title">Revision notes</h2>
          <Link to="/gcse/" className="link-accent text-sm">
            Browse grade boundaries ↗
          </Link>
        </div>

        {query.isLoading && <p className="mt-4 text-sm text-muted-foreground">Loading notes…</p>}
        {query.isError && (
          <p className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Notes could not be loaded right now. Please refresh in a moment.
          </p>
        )}

        {!query.isLoading && !query.isError && courses.length === 0 && (
          <p className="mt-4 rounded-md border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
            No revision notes have been published yet. Browse GCSE subjects for grade boundaries and
            available past papers — start from{" "}
            <Link to="/courses/gcse/" className="link-accent">
              GCSE
            </Link>
            .
          </p>
        )}

        {courses.length > 0 && (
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
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
