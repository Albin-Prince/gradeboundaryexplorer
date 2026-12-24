import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { getSectionPublic } from "@/lib/courses.functions";
import { PapersView } from "@/components/courses/PapersView";
import { NotesView } from "@/components/courses/NotesView";
import { isScienceCourse, sciencePaperSubgroups } from "@/lib/science-tiers";

export const Route = createFileRoute("/courses/$slug/$section")({
  head: () => ({ meta: [{ title: "Revision notes — Grade Explorer" }] }),
  component: SectionPage,
});

function SectionPage() {
  const { slug, section } = Route.useParams();
  const fn = useServerFn(getSectionPublic);
  const q = useQuery({
    queryKey: ["section", slug, section],
    queryFn: () => fn({ data: { courseSlug: slug, sectionSlug: section } }),
    retry: false,
  });

  if (q.isLoading) return <div className="p-6 text-sm text-[var(--text-muted)]">Loading…</div>;
  if (q.isError || !q.data)
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Section not found</h1>
        <Link to="/courses" className="text-blue-500 hover:underline">
          ← All past papers and notes
        </Link>
      </div>
    );

  const { course, section: sec, groups, nodes }: any = q.data;
  const paperGroups =
    groups && isScienceCourse(course.title)
      ? groups.map(
          (group: { id: string; subgroups: Parameters<typeof sciencePaperSubgroups>[1] }) => ({
            ...group,
            subgroups: sciencePaperSubgroups(group.id, group.subgroups),
          }),
        )
      : groups;
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="text-sm text-[var(--text-muted)]">
        <Link to="/courses" className="hover:underline">
          Past papers
        </Link>
        <span className="mx-2">/</span>
        <Link to="/courses/$slug" params={{ slug: course.slug }} className="hover:underline">
          {course.title}
        </Link>
        <span className="mx-2">/</span>
        <span>{sec.title}</span>
      </div>
      <header>
        <h1 className="text-3xl font-bold">{sec.title}</h1>
      </header>

      {sec.kind === "papers" ? (
        <PapersView groups={paperGroups ?? []} />
      ) : (
        <NotesView nodes={nodes} />
      )}
    </div>
  );
}
