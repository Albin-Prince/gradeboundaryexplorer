import { createFileRoute, redirect } from "@tanstack/react-router";

/** Legacy /planner URL: keep old links working by sending them to the study-tools planner. */
export const Route = createFileRoute("/planner")({
  beforeLoad: () => {
    throw redirect({ to: "/study-tools/revision-planner/", replace: true });
  },
  component: PlannerRedirectPage,
});

function PlannerRedirectPage() {
  return null;
}
