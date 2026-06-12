import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { FileText, NotebookPen } from "lucide-react";
import { getCoursePublic } from "@/lib/courses.functions";

export const Route = createFileRoute("/courses/$slug/")({
  head: () => ({ meta: [{ title: "Course — Grade Explorer" }] }),
  component: CoursePage,
});

function CoursePage() {
  const { slug } = Route.useParams();
  const fn = useServerFn(getCoursePublic);
  const q = useQuery({
    queryKey: ["course", slug],
    queryFn: () => fn({ data: { slug } }),
    retry: false,
  });

  if (q.isLoading) return <div className="p-6 text-sm text-[var(--text-muted)]">Loading…</div>;
  if (q.isError || !q.data)
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Course not found</h1>
        <Link to="/courses" className="text-blue-500 hover:underline">
          ← All courses
        </Link>
      </div>
    );

  const c: any = q.data;
  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="text-sm text-[var(--text-muted)]">
        <Link to="/courses" className="hover:underline">
          Courses
        </Link>
        <span className="mx-2">/</span>
        <span>{c.title}</span>
      </div>
      <header>
        <h1 className="text-3xl font-bold">{c.title}</h1>
        {c.exam_board && <p className="mt-1 text-sm text-[var(--text-muted)]">{c.exam_board}</p>}
      </header>

      {c.sections.length === 0 ? (
        <p className="text-sm text-[var(--text-muted)]">No sections yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {c.sections.map((s: any) => (
            <Link
              key={s.id}
              to="/courses/$slug/$section"
              params={{ slug: c.slug, section: s.slug }}
              className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-colors hover:border-blue-500 hover:bg-[var(--card-alt-bg)]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-600/10 text-blue-500">
                {s.kind === "papers" ? (
                  <FileText className="h-5 w-5" />
                ) : (
                  <NotebookPen className="h-5 w-5" />
                )}
              </span>
              <div>
                <div className="text-base font-semibold">{s.title}</div>
                <div className="mt-0.5 text-xs capitalize text-[var(--text-muted)]">{s.kind}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
