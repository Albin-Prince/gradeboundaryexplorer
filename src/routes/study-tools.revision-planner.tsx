import { createFileRoute } from "@tanstack/react-router";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { PlannerScreen } from "@/components/planner/PlannerScreen";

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
  return <PlannerScreen />;
}
