import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { FileText, NotebookPen } from "lucide-react";
import { getCoursePublic } from "@/lib/courses.functions";
import { SCIENCE_TIERS, isScienceCourse, tierLabel } from "@/lib/science-tiers";

export const Route = createFileRoute("/courses/$slug/")({
  head: () => ({ meta: [{ title: "Revision notes — Grade Explorer" }] }),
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
        <h1 className="text-xl font-bold">Revision notes not found</h1>
        <Link to="/courses" className="text-blue-500 hover:underline">
          ← All past papers and notes
        </Link>
      </div>
    );

  const c: any = q.data;
  const sections: any[] = c.sections || [];

  const unclassified = sections.filter((s) => !s.classification?.trim());
  const science = isScienceCourse(c.title);
  const classGroups: Record<string, any[]> = {};
  for (const section of sections) {
    const raw = (section.classification ?? "").trim();
    if (!raw) continue;
    const key = tierLabel(raw, science);
    if (!classGroups[key]) classGroups[key] = [];
    classGroups[key].push(section);
  }
  const foundNames = Object.keys(classGroups);
  // Every science course shows the three science tiers, even before a tier
  // has its first section.
  const classNames = science
    ? [
        ...SCIENCE_TIERS,
        ...foundNames.filter((name) => !SCIENCE_TIERS.some((tier) => tier === name)),
      ]
    : foundNames;
  const hasClassification = classNames.length > 0;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="text-sm text-[var(--text-muted)]">
        <Link to="/courses" className="hover:underline">
          Past papers
        </Link>
        {c.qualification && (
          <>
            <span className="mx-2">/</span>
            <span>{c.qualification}</span>
          </>
        )}
        <span className="mx-2">/</span>
        <span>{c.title}</span>
      </div>
      <header>
        <h1 className="text-3xl font-bold">{c.title}</h1>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          {c.qualification && (
            <span className="rounded bg-blue-600/10 px-2 py-0.5 text-xs font-semibold text-blue-500">
              {c.qualification}
            </span>
          )}
          {c.exam_board && <span className="text-sm text-[var(--text-muted)]">{c.exam_board}</span>}
        </div>
      </header>

      {sections.length === 0 ? (
        <p className="text-sm text-[var(--text-muted)]">No sections yet.</p>
      ) : hasClassification ? (
        <div className="space-y-8">
          {classNames.map((cls) => (
            <section key={cls}>
              <h2 className="mb-3 text-lg font-bold">{cls}</h2>
              {classGroups[cls]?.length ? (
                <SectionGrid sections={classGroups[cls]} courseSlug={c.slug} />
              ) : (
                <p className="text-sm text-[var(--text-muted)]">
                  No sections published for this tier yet.
                </p>
              )}
            </section>
          ))}
          {unclassified.length > 0 && (
            <section>
              <h2 className="mb-3 text-lg font-bold">General</h2>
              <SectionGrid sections={unclassified} courseSlug={c.slug} />
            </section>
          )}
        </div>
      ) : (
        <SectionGrid sections={sections} courseSlug={c.slug} />
      )}
    </div>
  );
}

function SectionGrid({ sections, courseSlug }: { sections: any[]; courseSlug: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {sections.map((s: any) => (
        <Link
          key={s.id}
          to="/courses/$slug/$section"
          params={{ slug: courseSlug, section: s.slug }}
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
  );
}
