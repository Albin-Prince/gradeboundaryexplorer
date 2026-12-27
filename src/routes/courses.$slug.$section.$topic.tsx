import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getSectionPublic } from "@/lib/courses.functions";
import { NoteReader } from "@/components/courses/NoteReader";
import { extractNoteDescription, findTopicBySlug } from "@/lib/notes";
import { pageHead } from "@/lib/seo";
import { readStaticNoteHydration } from "@/lib/static-page";

type SectionData = {
  course: { slug: string; title: string };
  section: { title: string; kind: string };
  notesRepoPath?: string;
};

function errorText(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return "";
}

function isNotFoundError(error: unknown): boolean {
  return /(^|\b)not found\b/i.test(errorText(error));
}

export const Route = createFileRoute("/courses/$slug/$section/$topic")({
  head: ({ params }) => {
    const slug = /^[a-z0-9-]+$/.test(params.slug) ? params.slug : "course";
    const section = /^[a-z0-9-]+$/.test(params.section) ? params.section : "section";
    const topic = /^[A-Za-z0-9._-]+$/.test(params.topic) ? params.topic : "note";
    const hydration = readStaticNoteHydration();
    if (
      hydration &&
      hydration.kind === "note" &&
      hydration.courseSlug === params.slug &&
      hydration.sectionSlug === params.section &&
      hydration.topicSlug === params.topic
    ) {
      const found = findTopicBySlug(hydration.manifest, params.topic);
      if (found) {
        const manifest = hydration.manifest;
        const label =
          [manifest.board, manifest.qualification, manifest.subject].filter(Boolean).join(" ") ||
          hydration.courseTitle;
        const specPrefix = found.topic.specCode ? `${found.topic.specCode} ` : "";
        const title = `${specPrefix}${found.topic.title} — ${label} revision notes | Grade Explorer`;
        const description =
          found.topic.description ||
          (hydration.markdown ? extractNoteDescription(hydration.markdown, 155) : "") ||
          `Revision notes for ${found.topic.title} (${hydration.courseTitle}) on Grade Explorer.`;
        return pageHead({ title, description, path: `/courses/${slug}/${section}/${topic}` });
      }
    }
    return pageHead({
      title: "Revision note — Grade Explorer",
      description: "Free GCSE and A-level revision notes on Grade Explorer.",
      path: `/courses/${slug}/${section}/${topic}`,
    });
  },
  component: TopicPage,
});

function TopicPage() {
  const { slug, section, topic } = Route.useParams();
  const fn = useServerFn(getSectionPublic);
  const hydration = readStaticNoteHydration();
  const staticData: SectionData | null =
    hydration &&
    hydration.kind === "note" &&
    hydration.courseSlug === slug &&
    hydration.sectionSlug === section &&
    hydration.topicSlug === topic
      ? {
          course: { slug: hydration.courseSlug, title: hydration.courseTitle },
          section: { title: hydration.sectionTitle, kind: "notes" },
          notesRepoPath: hydration.repoPath,
        }
      : null;
  const q = useQuery({
    queryKey: ["section", slug, section],
    queryFn: () => fn({ data: { courseSlug: slug, sectionSlug: section } }),
    enabled: !staticData,
    retry: false,
  });

  const data = staticData ?? (q.data as unknown as SectionData | undefined);
  const loadFailed = q.isError && !isNotFoundError(q.error) && !data;
  const kindLabel = data?.section.kind === "papers" ? "Past papers" : "Revision notes";

  useEffect(() => {
    if (!data) return;
    const previousTitle = document.title;
    document.title = `${data.section.title} — ${data.course.title} · ${kindLabel} | Grade Explorer`;
    return () => {
      document.title = previousTitle;
    };
  }, [data, kindLabel]);

  if (!data && q.isLoading) {
    return <div className="p-6 text-sm text-[var(--text-muted)]">Loading…</div>;
  }
  if (loadFailed) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Section could not be loaded</h1>
        <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
          Check your connection and try again in a moment.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <button
            type="button"
            onClick={() => void q.refetch()}
            disabled={q.isFetching}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white disabled:opacity-50"
          >
            {q.isFetching ? "Trying again…" : "Try again"}
          </button>
          <Link to="/courses/" className="py-2 text-blue-500 hover:underline">
            ← All past papers and notes
          </Link>
        </div>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Section not found</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          This section may have moved or been removed.
        </p>
        <Link to="/courses/" className="mt-3 inline-block text-blue-500 hover:underline">
          ← All past papers and notes
        </Link>
      </div>
    );
  }
  if (data.section.kind !== "notes") {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Revision note not found</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          This section holds past papers, not revision notes.
        </p>
        <Link
          to="/courses/$slug/$section/"
          params={{ slug, section }}
          reloadDocument={Boolean(staticData)}
          className="mt-3 inline-block text-blue-500 hover:underline"
        >
          ← Back to {data.section.title}
        </Link>
      </div>
    );
  }

  return (
    <NoteReader
      courseSlug={data.course.slug}
      sectionSlug={section}
      courseTitle={data.course.title}
      sectionTitle={data.section.title}
      repoPath={data.notesRepoPath ?? ""}
      topicSlug={topic}
    />
  );
}
