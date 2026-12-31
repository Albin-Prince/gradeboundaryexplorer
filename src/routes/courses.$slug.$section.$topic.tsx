import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { getSectionPublic } from "@/lib/courses.functions";
import { NoteReadingFrame } from "@/components/courses/NoteReadingFrame";
import { extractNoteDescription, findTopicBySlug } from "@/lib/notes-meta";
import {
  DESCRIPTION_MAX,
  TITLE_MAX,
  articleJsonLd,
  breadcrumbJsonLd,
  clipText,
  isBoilerplateNoteSummary,
  noteDescription,
  pageHead,
} from "@/lib/seo";
import { readStaticNoteHydration } from "@/lib/static-page";

const NoteReader = lazy(() =>
  import("@/components/courses/NoteReader").then((module) => ({
    default: module.NoteReader,
  })),
);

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
        const path = `/courses/${slug}/${section}/${topic}`;
        const noteText = hydration.markdown ? extractNoteDescription(hydration.markdown, 150) : "";
        const summary = isBoilerplateNoteSummary(found.topic.description)
          ? noteText || found.topic.title
          : found.topic.description || noteText || found.topic.title;
        const title =
          hydration.seo?.title ||
          clipText(
            `${found.topic.specCode ? `${found.topic.specCode} ` : ""}${found.topic.title}`,
            TITLE_MAX,
          );
        const description =
          hydration.seo?.description ||
          noteDescription(manifest, hydration.courseTitle, found.topic, summary);
        return pageHead({
          title,
          description,
          path,
          ogType: "article",
          jsonLd: [
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Past papers", path: "/courses" },
              { name: hydration.courseTitle, path: `/courses/${slug}` },
              { name: hydration.sectionTitle, path: `/courses/${slug}/${section}` },
              { name: found.topic.title, path },
            ]),
            articleJsonLd({
              headline: found.topic.title,
              description,
              url: path,
              dateModified: hydration.seo?.dateModified,
            }),
          ],
        });
      }
    }
    return pageHead({
      title: "Revision note",
      description: clipText(
        "Free GCSE and A-Level revision notes with clear explanations, key facts and exam tips.",
        DESCRIPTION_MAX,
      ),
      path: `/courses/${slug}/${section}/${topic}`,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "Revision note", path: `/courses/${slug}/${section}/${topic}` },
      ]),
    });
  },
  component: TopicPage,
});

function TopicPage() {
  const { slug, section, topic } = Route.useParams();
  const [readerReady, setReaderReady] = useState(false);
  useEffect(() => setReaderReady(true), []);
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

  const staticTopicMatch =
    hydration && hydration.kind === "note" && staticData
      ? findTopicBySlug(hydration.manifest, topic)
      : undefined;
  const heroTopic = staticTopicMatch?.topic;

  const reader = (
    <NoteReader
      courseSlug={data.course.slug}
      sectionSlug={section}
      courseTitle={data.course.title}
      sectionTitle={data.section.title}
      repoPath={data.notesRepoPath ?? ""}
      topicSlug={topic}
      embedded={Boolean(heroTopic)}
    />
  );

  if (heroTopic && staticData) {
    return (
      <NoteReadingFrame
        courseSlug={data.course.slug}
        sectionSlug={section}
        courseTitle={data.course.title}
        sectionTitle={data.section.title}
        topic={heroTopic}
      >
        <Suspense
          fallback={
            <div
              role="status"
              aria-label="Loading revision note"
              className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8"
            >
              <div className="card-panel hidden min-h-[220px] animate-pulse p-4 lg:block" />
              <div className="card-panel min-h-[60vh] animate-pulse p-4 sm:p-6 md:p-8" />
            </div>
          }
        >
          {readerReady ? reader : null}
        </Suspense>
      </NoteReadingFrame>
    );
  }

  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading revision note"
          className="mx-auto min-h-[60vh] w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8"
        >
          <div className="card-panel min-h-[60vh] animate-pulse p-4 sm:p-6 md:p-8" />
        </div>
      }
    >
      {readerReady ? reader : null}
    </Suspense>
  );
}
