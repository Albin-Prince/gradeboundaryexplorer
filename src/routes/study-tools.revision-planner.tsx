import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";
import { PlannerScreen } from "./planner";

export const Route = createFileRoute("/study-tools/revision-planner")({
  head: () =>
    pageHead({
      title: `Revision planner — exam dates and weekly notes plan | ${SITE_NAME}`,
      description:
        "Set your exam dates and weekly study hours to get a week-by-week revision plan. Every study block links to the matching revision notes. Free, and syncs when you sign in.",
      path: "/study-tools/revision-planner",
    }),
  component: RevisionPlannerPage,
});

function RevisionPlannerPage() {
  return <PlannerScreen variant="study-tool" />;
}
