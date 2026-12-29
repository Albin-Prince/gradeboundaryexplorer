import { createFileRoute } from "@tanstack/react-router";

import { QualificationHub } from "@/components/courses/QualificationHub";
import { breadcrumbJsonLd, clipText, DESCRIPTION_MAX, pageHead } from "@/lib/seo";
import { BOUNDARY_BOARDS_TEXT } from "@/lib/site-stats";

export const Route = createFileRoute("/courses/gcse/")({
  head: () =>
    pageHead({
      title: "GCSE past papers and revision notes",
      description: clipText(
        `GCSE grade boundaries, mark-to-grade converters and official past papers for ${BOUNDARY_BOARDS_TEXT} subjects, with paired 9-9 to 1-1 Combined Science boundaries.`,
        DESCRIPTION_MAX,
      ),
      path: "/courses/gcse",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "GCSE", path: "/courses/gcse" },
      ]),
    }),
  component: QualificationHub,
});
