import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { FileText, NotebookPen } from "lucide-react";
import { getCoursePublic } from "@/lib/courses.functions";
import { isScienceCourse, scienceTiersFor, tierLabel } from "@/lib/science-tiers";
import {
  DESCRIPTION_MAX,
  TITLE_MAX,
  breadcrumbJsonLd,
  clipText,
  courseJsonLd,
  pageHead,
} from "@/lib/seo";
import { canonicalUrl } from "@/lib/site";

type CourseSection = {
  id: string;
  slug: string;
  title: string;
  kind: string;
  sort_order: number;
  classification: string | null;
};

type CourseData = {
  id: string;
  slug: string;
  title: string;
  exam_board: string;
  qualification: string | null;
  sections: CourseSection[];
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

export const Route = createFileRoute("/courses/$slug/")({
  head: ({ params }) => {
    const slug = /^[a-z0-9-]+$/.test(params.slug) ? params.slug : "course";
    const path = `/courses/${slug}`;
    return pageHead({
      title: "Course past papers and revision notes",
      description: clipText(
        "Past papers, mark schemes and revision notes for this course in the Grade Explorer revision library.",
        DESCRIPTION_MAX,
      ),
      path,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "Course", path },
      ]),
    });
  },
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

  const c = q.data as unknown as CourseData | undefined;
  const courseTitle = c?.title;
  const courseBoard = c?.exam_board;
  const loadFailed = q.isError && !isNotFoundError(q.error) && !c;

  useEffect(() => {
    if (!courseTitle) return;
    const previousTitle = document.title;
    const label = `${courseTitle}${courseBoard ? ` (${courseBoard})` : ""}`;
    const title = clipText(`${label}: past papers and revision notes`, TITLE_MAX);
    document.title = title;
    const description = clipText(
      `Official past papers, mark schemes and revision notes for ${label}.`,
      DESCRIPTION_MAX,
    );
    const restores = [
      setMetaContent('meta[name="description"]', description),
      setMetaContent('meta[property="og:title"]', title),
      setMetaContent('meta[property="og:description"]', description),
      setMetaContent('meta[name="twitter:title"]', title),
      setMetaContent('meta[name="twitter:description"]', description),
    ];
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.dataset.dynamicCourseLd = "1";
    ld.textContent = JSON.stringify(
      courseJsonLd({
        name: courseTitle,
        description,
        url: `/courses/${slug}`,
        board: courseBoard,
      }),
    );
    document.head.appendChild(ld);
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute("href") ?? null;
    if (canonical) canonical.setAttribute("href", canonicalUrl(`/courses/${slug}`));
    return () => {
      document.title = previousTitle;
      for (const restore of restores) restore();
      ld.remove();
      if (canonical && previousCanonical != null) canonical.setAttribute("href", previousCanonical);
    };
  }, [courseTitle, courseBoard, slug]);

  if (q.isLoading) return <div className="p-6 text-sm text-[var(--text-muted)]">Loading…</div>;
  if (loadFailed) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Course could not be loaded</h1>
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
  if (!c) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Course not found</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          This course may have moved or been removed.
        </p>
        <Link to="/courses/" className="mt-3 inline-block text-blue-500 hover:underline">
          ← All past papers and notes
        </Link>
      </div>
    );
  }
  const sections = c.sections || [];

  const science = isScienceCourse(c.title);
  const classGroups: Record<string, CourseSection[]> = {};
  for (const section of sections) {
    const raw = (section.classification ?? "").trim();
    if (!raw) continue;
    const key = tierLabel(raw, science, c.title);
    (classGroups[key] ??= []).push(section);
  }
  const unclassified = sections.filter((s) => !s.classification?.trim());
  const foundNames = Object.keys(classGroups);
  // Every science course shows its science tiers, even before a tier has its
  // first section. Separate sciences show Foundation and Higher; Combined
  // Science keeps its double-award tiers.
  const tierNames = science ? scienceTiersFor(c.title) : [];
  const classNames = science
    ? [...tierNames, ...foundNames.filter((name) => !tierNames.some((tier) => tier === name))]
    : foundNames;
  const hasClassification = classNames.length > 0;

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/courses/" className="hover:text-primary">
              Past papers
            </Link>
            {c.qualification && (
              <>
                <span aria-hidden="true"> / </span>
                <span>{c.qualification}</span>
              </>
            )}
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{c.title}</span>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {c.qualification && <span className="eyebrow">{c.qualification}</span>}
            {c.exam_board && <span className="chip">{c.exam_board}</span>}
          </div>
          <h1 className="mt-3">{c.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {sections.length === 0 ? (
          <p className="rounded-md border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
            No sections published yet.
          </p>
        ) : hasClassification ? (
          <div className="space-y-8">
            {classNames.map((cls) => (
              <section key={cls}>
                <h2 className="font-serif-display mb-3 text-xl font-semibold">{cls}</h2>
                {classGroups[cls]?.length ? (
                  <SectionGrid sections={classGroups[cls]} courseSlug={c.slug} />
                ) : (
                  <p className="rounded-md border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                    No sections published for this tier yet.
                  </p>
                )}
              </section>
            ))}
            {unclassified.length > 0 && (
              <section>
                <h2 className="font-serif-display mb-3 text-xl font-semibold">General</h2>
                <SectionGrid sections={unclassified} courseSlug={c.slug} />
              </section>
            )}
          </div>
        ) : (
          <SectionGrid sections={sections} courseSlug={c.slug} />
        )}
      </div>
    </div>
  );
}

function SectionGrid({ sections, courseSlug }: { sections: CourseSection[]; courseSlug: string }) {
  return (
    <div className="grid gap-3.5 sm:grid-cols-2">
      {sections.map((s) => (
        <Link
          key={s.id}
          to="/courses/$slug/$section/"
          params={{ slug: courseSlug, section: s.slug }}
          className="card-panel card-hover group flex items-start gap-3.5 p-5"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border bg-[#eff6ff] text-primary">
            {s.kind === "papers" ? (
              <FileText className="h-5 w-5" />
            ) : (
              <NotebookPen className="h-5 w-5" />
            )}
          </span>
          <div>
            <div className="text-base font-semibold text-foreground group-hover:text-primary">
              {s.title}
            </div>
            <div className="mt-0.5 text-xs capitalize text-muted-foreground">{s.kind}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
