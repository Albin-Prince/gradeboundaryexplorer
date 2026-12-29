import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getSectionPublic } from "@/lib/courses.functions";
import { PapersView } from "@/components/courses/PapersView";
import { NotesTopics } from "@/components/courses/NotesTopics";
import { isScienceCourse, sciencePaperSubgroups } from "@/lib/science-tiers";
import {
  DESCRIPTION_MAX,
  TITLE_MAX,
  breadcrumbJsonLd,
  clipText,
  courseJsonLd,
  pageHead,
} from "@/lib/seo";
import { canonicalUrl } from "@/lib/site";
import { readStaticNoteHydration } from "@/lib/static-page";

type PaperButton = {
  id: string;
  label: string;
  url?: string | null;
  storage_path?: string | null;
};
type PaperRow = { id: string; title: string; buttons: PaperButton[] };
type PaperSubgroup = { id: string; title: string; rows: PaperRow[] };
type PaperGroup = { id: string; title: string; subgroups: PaperSubgroup[] };
type SectionData = {
  course: { slug: string; title: string };
  section: { title: string; kind: string };
  groups?: PaperGroup[];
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

function setMetaContent(selector: string, content: string): () => void {
  const node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) return () => undefined;
  const previous = node.getAttribute("content");
  node.setAttribute("content", content);
  return () => {
    if (previous == null) node.removeAttribute("content");
    else node.setAttribute("content", previous);
  };
}

export const Route = createFileRoute("/courses/$slug/$section/")({
  head: ({ params }) => {
    const slug = /^[a-z0-9-]+$/.test(params.slug) ? params.slug : "course";
    const section = /^[a-z0-9-]+$/.test(params.section) ? params.section : "section";
    const hydration = readStaticNoteHydration();
    if (
      hydration &&
      hydration.kind === "list" &&
      hydration.courseSlug === params.slug &&
      hydration.sectionSlug === params.section
    ) {
      const manifest = hydration.manifest;
      const count = manifest.topics.length;
      const path = `/courses/${slug}/${section}`;
      const title =
        hydration.seo?.title ||
        clipText(`${hydration.courseTitle} revision notes`, TITLE_MAX);
      const description =
        hydration.seo?.description ||
        clipText(
          `Free ${hydration.courseTitle} revision notes: ${count} ${count === 1 ? "topic" : "topics"} with clear explanations, tables and worked examples.`,
          DESCRIPTION_MAX,
        );
      return pageHead({
        title,
        description,
        path,
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Past papers", path: "/courses" },
            { name: hydration.courseTitle, path: `/courses/${slug}` },
            { name: hydration.sectionTitle, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: hydration.sectionTitle,
            description,
            url: canonicalUrl(path),
          },
          courseJsonLd({
            name: hydration.courseTitle,
            description,
            url: path,
            board: manifest.board,
          }),
        ],
      });
    }
    return pageHead({
      title: "Revision notes and past papers section",
      description:
        "Past papers, mark schemes and revision notes for this course section on Grade Explorer.",
      path: `/courses/${slug}/${section}`,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "Section", path: `/courses/${slug}/${section}` },
      ]),
    });
  },
  component: SectionPage,
});

function SectionPage() {
  const { slug, section } = Route.useParams();
  const fn = useServerFn(getSectionPublic);
  const hydration = readStaticNoteHydration();
  const staticData: SectionData | null =
    hydration &&
    hydration.kind === "list" &&
    hydration.courseSlug === slug &&
    hydration.sectionSlug === section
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
  const sectionTitle = data?.section.title;
  const courseTitle = data?.course.title;
  const kindLabel = data?.section.kind === "papers" ? "Past papers" : "Revision notes";
  const loadFailed = q.isError && !isNotFoundError(q.error) && !data;

  useEffect(() => {
    if (staticData || !sectionTitle || !courseTitle) return;
    const previousTitle = document.title;
    const title = clipText(`${courseTitle}: ${sectionTitle}, ${kindLabel}`, TITLE_MAX);
    document.title = title;
    const description = clipText(
      kindLabel === "Past papers"
        ? `Past papers and mark schemes for ${sectionTitle} (${courseTitle}) on Grade Explorer.`
        : `Revision notes for ${sectionTitle} (${courseTitle}) on Grade Explorer.`,
      DESCRIPTION_MAX,
    );
    const restoreDescription = setMetaContent('meta[name="description"]', description);
    const restoreOgTitle = setMetaContent('meta[property="og:title"]', title);
    const restoreOgDescription = setMetaContent('meta[property="og:description"]', description);
    return () => {
      document.title = previousTitle;
      restoreDescription();
      restoreOgTitle();
      restoreOgDescription();
    };
  }, [sectionTitle, courseTitle, kindLabel, staticData]);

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

  const { course, section: sec, groups, notesRepoPath } = data;
  const paperGroups =
    groups && isScienceCourse(course.title)
      ? groups.map((group) => ({
          ...group,
          subgroups: sciencePaperSubgroups(group.id, group.subgroups, course.title),
        }))
      : groups;
  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/courses/" className="hover:text-primary">
              Past papers
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to="/courses/$slug/"
              params={{ slug: course.slug }}
              className="hover:text-primary"
            >
              {course.title}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{sec.title}</span>
          </nav>
          <p className="eyebrow mt-4">{sec.kind === "papers" ? "Past papers" : "Revision notes"}</p>
          <h1 className="mt-3">{sec.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {sec.kind === "papers" ? (
          <PapersView groups={paperGroups ?? []} />
        ) : (
          <NotesTopics
            courseSlug={course.slug}
            sectionSlug={section}
            courseTitle={course.title}
            sectionTitle={sec.title}
            repoPath={notesRepoPath ?? ""}
          />
        )}
      </div>
    </div>
  );
}
