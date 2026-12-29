import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const PlannerScreen = lazy(() =>
  import("@/components/planner/PlannerScreen").then((module) => ({
    default: module.PlannerScreen,
  })),
);

export const Route = createFileRoute("/study-tools/revision-planner")({
  head: () =>
    pageHead({
      title: "Revision planner: exam dates to weekly plan",
      description:
        "Set your exam dates and weekly study hours to get a week-by-week revision plan. Each block links to a matching revision topic note, or to subject notes when only the course index is known. Free, and syncs when you sign in.",
      path: "/study-tools/revision-planner",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Revision planner", path: "/study-tools/revision-planner" },
      ]),
    }),
  component: RevisionPlannerPage,
});

function RevisionPlannerPage() {
  return (
    <div className="min-w-0">
      <div className="print:hidden">
        <ToolHero
          eyebrow="Study tools"
          title="Revision planner"
          current="Revision planner"
          lede="Set your exam dates and weekly study hours to get a week-by-week revision plan. Each study block links to a matching revision topic note, or to subject notes when only the course index is known — free, and it works without an account."
        />
      </div>
      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="print:hidden">
          <ToolSubnav current="revision-planner" />
        </div>
        <Suspense
          fallback={
            <div
              className="card-panel min-h-[60vh] space-y-3 p-5"
              aria-busy="true"
              aria-label="Loading planner"
              role="status"
            >
              <div className="h-5 w-48 animate-pulse rounded bg-muted" />
              <div className="h-11 w-full animate-pulse rounded bg-muted" />
              <div className="h-11 w-2/3 animate-pulse rounded bg-muted" />
            </div>
          }
        >
          <PlannerScreen embedded />
        </Suspense>
      </div>
    </div>
  );
}
