import { createFileRoute } from "@tanstack/react-router";

import { MockTrackerPage } from "@/components/mocks/MockTrackerPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mocks")({
  head: () =>
    pageHead({
      title: "My progress — mocks, papers and tests | Grade Explorer",
      description:
        "Track full mocks, individual papers and class tests by subject. See percentages, compare Paper 1 with Paper 2, and check the grade your latest mock would have earned against real boundaries.",
      path: "/mocks",
    }),
  component: MockTrackerPage,
});
