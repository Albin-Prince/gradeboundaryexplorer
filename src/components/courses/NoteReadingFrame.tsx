import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { readStaticNoteHydration } from "@/lib/static-page";
import type { NoteTopic } from "@/lib/notes-meta";
import type { NoteHeading } from "@/lib/notes";

export function NoteReadingFrame({
  courseSlug,
  sectionSlug,
  courseTitle,
  sectionTitle,
  topic,
  heading,
  eyebrow,
  embedded = false,
  children,
}: {
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
  sectionTitle: string;
  topic?: NoteTopic | null;
  heading?: string;
  eyebrow?: string;
  embedded?: boolean;
  children: ReactNode;
}) {
  if (embedded) return <>{children}</>;
  const title = heading ?? topic?.title ?? sectionTitle;
  const tag = eyebrow ?? (topic?.specCode ? `Spec ${topic.specCode}` : "Revision notes");
  // Built static notes reload the pre-rendered CDN page, so clicking between
  // built notes makes no worker request. An unbuilt notes section uses the
  // client fetch fallback instead.
  const reloadStatic = Boolean(readStaticNoteHydration());
  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/" className="hover:text-primary">
              Past papers
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/$slug/" params={{ slug: courseSlug }} className="hover:text-primary">
              {courseTitle}
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to="/courses/$slug/$section/"
              params={{ slug: courseSlug, section: sectionSlug }}
              reloadDocument={reloadStatic}
              className="hover:text-primary"
            >
              {sectionTitle}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="min-w-0 break-words font-medium text-foreground">
              {topic?.title ?? title}
            </span>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/courses/$slug/$section/"
              params={{ slug: courseSlug, section: sectionSlug }}
              reloadDocument={reloadStatic}
              className="btn btn-outline btn-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to topics
            </Link>
          </div>
          <p className="eyebrow mt-4">{tag}</p>
          <h1 className="mt-3 break-words">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {courseTitle} · {sectionTitle}
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">{children}</div>
    </div>
  );
}
