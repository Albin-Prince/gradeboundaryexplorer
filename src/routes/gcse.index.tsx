import { lazy, Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { GCSE_YEAR_RANGE } from "@/lib/gcse-years";
import {
  BOUNDARY_BOARDS,
  BOUNDARY_BOARDS_TEXT,
  GCSE_BOUNDARY_SUBJECT_COUNT,
} from "@/lib/site-stats";

const GcseBoardsGrid = lazy(() =>
  import("@/components/gcse/GcseBoardsGrid").then((module) => ({
    default: module.GcseBoardsGrid,
  })),
);

const TITLE = "GCSE grade boundaries by board and subject";
const DESCRIPTION = `Browse ${BOUNDARY_BOARDS_TEXT} GCSE grade boundaries by board and subject, with every published series and a free mark-to-grade calculator.`;

export const Route = createFileRoute("/gcse/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/gcse",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "GCSE", path: "/gcse" },
      ]),
    }),
  component: GcseBoardsPage,
});

function GcseBoardsPage() {
  const skeleton = (
    <div
      role="status"
      aria-label="Loading GCSE boards"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="card-panel min-h-[232px] animate-pulse p-6" />
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">GCSE</span>
          </nav>

          <p className="eyebrow mt-4">GCSE · Official Boundary Archive</p>
          <h1 className="mt-3 max-w-3xl">GCSE grade boundaries</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Published June series from {GCSE_YEAR_RANGE}, transcribed directly from the exam
            boards&rsquo; official grade-boundary documents. Select an awarding body to inspect its
            specifications.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip font-mono-num">{BOUNDARY_BOARDS.length} boundary boards</span>
            <span className="chip font-mono-num">
              {GCSE_BOUNDARY_SUBJECT_COUNT} subject entries
            </span>
            <span className="chip font-mono-num">{GCSE_YEAR_RANGE} series</span>
          </div>
        </div>
      </section>

      <Suspense fallback={skeleton}>
        <GcseBoardsGrid />
      </Suspense>
    </div>
  );
}
