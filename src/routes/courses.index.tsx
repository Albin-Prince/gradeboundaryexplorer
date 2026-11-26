import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronRight, GraduationCap } from "lucide-react";

import { listCoursesPublic } from "@/lib/courses.functions";

const SITE = "https://gradeboundaryexplorer.com";

export const Route = createFileRoute("/courses/")({
  head: () => {
    const title = "Courses — GCSE and A-Level revision library | Grade Explorer";
    const description =
      "Every GCSE subject across AQA, Edexcel and OCR with grade boundaries, mark converters and official past papers, plus A-Level courses as they are added.";
    const url = `${SITE}/courses`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CoursesIndex,
});

function CoursesIndex() {
  const listCourses = useServerFn(listCoursesPublic);
  const query = useQuery({ queryKey: ["courses-public"], queryFn: () => listCourses(), retry: false });
  const courses: any[] = Array.isArray(query.data) ? query.data : [];

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Courses</span>
          </nav>

          <p className="eyebrow mt-5">Revision library</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Courses</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Pick your qualification to reach every subject, board, grade boundary table, mark converter and
            official past paper in one place.
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        <section>
          <h2 className="sr-only">Choose a qualification</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link to="/courses/gcse" className="card-panel card-hover group flex items-center gap-4 p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold">GCSE</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  Every subject, every board, official past papers
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>

            <Link to="/courses/a-level" className="card-panel card-hover group flex items-center gap-4 p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--accent)] text-[var(--accent-foreground)]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold">A-Level</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  Course notes and papers, added subject by subject
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="section-title">Course notes in the library</h2>
            <Link to="/gcse" className="link-accent text-sm">
              Browse grade boundaries ↗
            </Link>
          </div>

          {query.isLoading && <p className="mt-4 text-sm text-muted-foreground">Loading courses…</p>}
          {query.isError && (
            <p className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              Courses could not be loaded right now. Please refresh in a moment.
            </p>
          )}

          {!query.isLoading && !query.isError && courses.length === 0 && (
            <p className="mt-4 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
              No course notes have been published yet. Every GCSE subject already has its boundaries and past
              papers — start from{" "}
              <Link to="/courses/gcse" className="link-accent">
                GCSE
              </Link>
              .
            </p>
          )}

          {courses.length > 0 && (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <li key={course.id}>
                  <Link
                    to="/courses/$slug"
                    params={{ slug: course.slug }}
                    className="card-panel card-hover flex items-center justify-between gap-3 p-4"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{course.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {[course.exam_board, course.qualification].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
