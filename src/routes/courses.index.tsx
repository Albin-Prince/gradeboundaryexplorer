import { lazy, Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { breadcrumbJsonLd, clipText, DESCRIPTION_MAX, pageHead } from "@/lib/seo";
import { ALL_BOARDS_TEXT, BOUNDARY_BOARDS_TEXT } from "@/lib/site-stats";

const CoursesIndexBody = lazy(() =>
  import("@/components/courses/CoursesIndexBody").then((module) => ({
    default: module.CoursesIndexBody,
  })),
);

export const Route = createFileRoute("/courses/")({
  head: () =>
    pageHead({
      title: "Past papers and revision notes: GCSE & A-Level",
      description: clipText(
        `Official GCSE and A-Level past papers, mark schemes and examiner reports, plus grade boundaries, mark converters and revision notes across ${ALL_BOARDS_TEXT}.`,
        DESCRIPTION_MAX,
      ),
      path: "/courses",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
      ]),
    }),
  component: CoursesIndex,
});

function CoursesIndex() {
  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Past papers</span>
          </nav>

          <p className="eyebrow mt-4">Revision Archive</p>
          <h1 className="mt-3">Past papers and notes</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            GCSE and A-Level specifications across {ALL_BOARDS_TEXT} — official question papers,
            mark schemes, examiner reports, and curated revision notes. Grade boundaries use{" "}
            {BOUNDARY_BOARDS_TEXT}.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading courses and revision notes"
            className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card-panel min-h-[104px] animate-pulse p-6" />
              <div className="card-panel min-h-[104px] animate-pulse p-6" />
            </div>
            <div className="card-panel min-h-[320px] animate-pulse p-6" />
          </div>
        }
      >
        <CoursesIndexBody />
      </Suspense>
    </div>
  );
}
