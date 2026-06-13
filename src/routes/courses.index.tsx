import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { BookOpen } from "lucide-react";
import { listCoursesPublic } from "@/lib/courses.functions";

export const Route = createFileRoute("/courses/")({
  head: () => ({ meta: [{ title: "Courses — Grade Explorer" }] }),
  component: CoursesIndex,
});

const QUAL_ORDER = ["GCSE", "A-Level", "Other"];

function CoursesIndex() {
  const fn = useServerFn(listCoursesPublic);
  const q = useQuery({ queryKey: ["courses-public"], queryFn: () => fn(), retry: false });

  const courses: any[] = q.data || [];

  const grouped = QUAL_ORDER.reduce(
    (acc, qual) => {
      const list = courses.filter((c) => (c.qualification || "GCSE") === qual);
      if (list.length) acc[qual] = list;
      return acc;
    },
    {} as Record<string, any[]>,
  );
  const extraQuals = [...new Set(courses.map((c) => c.qualification || "GCSE"))].filter(
    (q) => !QUAL_ORDER.includes(q),
  );
  extraQuals.forEach((qual) => {
    grouped[qual] = courses.filter((c) => c.qualification === qual);
  });

  const sections = Object.keys(grouped);
  const flat = sections.length <= 1;

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-6">
      <header>
        <h1 className="text-3xl font-bold">Courses</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Past papers, mark schemes, and revision notes.
        </p>
      </header>

      {q.isLoading && <p className="text-sm text-[var(--text-muted)]">Loading…</p>}
      {!q.isLoading && courses.length === 0 && (
        <p className="text-sm text-[var(--text-muted)]">
          No courses yet. Admins can add them from the admin dashboard.
        </p>
      )}

      {flat
        ? courses.length > 0 && (
            <CourseGrid courses={courses} />
          )
        : sections.map((qual) => (
            <section key={qual}>
              <h2 className="mb-4 text-xl font-bold">{qual}</h2>
              <CourseGrid courses={grouped[qual]} />
            </section>
          ))}
    </div>
  );
}

function CourseGrid({ courses }: { courses: any[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c: any) => (
        <Link
          key={c.id}
          to="/courses/$slug"
          params={{ slug: c.slug }}
          className="group flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-colors hover:border-blue-500 hover:bg-[var(--card-alt-bg)]"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-600/10 text-blue-500">
            <BookOpen className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-base font-semibold text-[var(--text-main)]">
              {c.title}
            </div>
            {c.exam_board && (
              <div className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                {c.exam_board}
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
