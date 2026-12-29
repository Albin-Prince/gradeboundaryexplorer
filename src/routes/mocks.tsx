import { createFileRoute } from "@tanstack/react-router";

import { MockTrackerPage } from "@/components/mocks/MockTrackerPage";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mocks")({
  head: () =>
    pageHead({
      title: "My progress: mock exams, papers and tests",
      description:
        "See how progress tracking works before you sign in: log full mocks, individual papers and tests, then compare percentages and grades across the year.",
      path: "/mocks",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "My progress", path: "/mocks" },
      ]),
    }),
  component: MockTrackerPage,
});
