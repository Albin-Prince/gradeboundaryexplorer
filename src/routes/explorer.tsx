import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState } from "react";

import type { ExplorerSearch } from "@/components/explorer/ExplorerTool";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { BOUNDARY_BOARDS_TEXT } from "@/lib/site-stats";

const ExplorerTool = lazy(() =>
  import("@/components/explorer/ExplorerTool").then((module) => ({
    default: module.ExplorerTool,
  })),
);

function searchText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

export const Route = createFileRoute("/explorer")({
  head: () =>
    pageHead({
      title: "Compare GCSE and A-Level grade boundaries",
      description: `Compare verified ${BOUNDARY_BOARDS_TEXT} GCSE and A-Level grade boundaries side by side for the subjects, tiers, routes and published series in our dataset.`,
      path: "/explorer",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Compare grade boundaries", path: "/explorer" },
      ]),
    }),
  validateSearch: (search: Record<string, unknown>): ExplorerSearch => ({
    qual: searchText(search.qual),
    board: searchText(search.board),
    subject: searchText(search.subject),
    tier: searchText(search.tier),
    option: searchText(search.option),
  }),
  component: ExplorerPage,
});

// The boundary dataset (~60 kB gzip) is only needed for the interactive tool,
// not for the hero. The tool is a lazy chunk under its own Suspense boundary,
// so the hero paints immediately and the skeleton keeps layout stable while
// the chunk and dataset arrive.
function DeferredExplorerTool({ search }: { search: ExplorerSearch }) {
  const [ready, setReady] = useState(false);
  // Start the tool chunk after the hero has painted, so the first commit is
  // small and the skeleton reserves the tool's space.
  useEffect(() => setReady(true), []);

  const skeleton = (
    <>
      <div className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6" aria-hidden="true">
        <div className="card-panel relative z-10 -mt-5 mb-6 grid gap-3 p-4 sm:p-5 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="h-16 animate-pulse rounded-md bg-slate-100" />
          ))}
        </div>
        <div className="min-h-[70vh] rounded-xl border border-slate-200 bg-white/60" />
      </div>
      <span role="status" className="sr-only">
        Loading boundary explorer…
      </span>
    </>
  );

  if (!ready) return skeleton;
  return (
    <Suspense fallback={skeleton}>
      <ExplorerTool search={search} />
    </Suspense>
  );
}

function ExplorerPage() {
  const search = Route.useSearch();
  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Boundary explorer</span>
          </nav>

          <p className="eyebrow mt-4">Cross-Board Analysis</p>
          <h1 className="mt-3">Compare grade boundaries</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Compare {BOUNDARY_BOARDS_TEXT} GCSE and A-Level boundaries side by side. Select a
            qualification, awarding body, and specification to inspect historical series, routes,
            and projections.
          </p>
        </div>
      </section>

      <DeferredExplorerTool search={search} />
    </div>
  );
}
