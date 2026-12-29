import { createFileRoute } from "@tanstack/react-router";

import { ALevelHub } from "@/components/alevel/ALevelHub";
import { breadcrumbJsonLd, clipText, DESCRIPTION_MAX, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/a-level/")({
  head: () =>
    pageHead({
      title: "A-Level past papers and revision notes",
      description: clipText(
        "Official A-Level past papers for AQA, Edexcel and OCR: question papers, mark schemes and examiner reports grouped by subject and exam series.",
        DESCRIPTION_MAX,
      ),
      path: "/courses/a-level",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "A-Level", path: "/courses/a-level" },
      ]),
    }),
  component: ALevelHub,
});
