import { createFileRoute } from "@tanstack/react-router";

import { ALevelHub } from "@/components/alevel/ALevelHub";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/a-level/")({
  head: () =>
    pageHead({
      title:
        "A-Level past papers — question papers, mark schemes and examiner reports | Grade Explorer",
      description:
        "Official A-Level past papers for AQA, Edexcel and OCR: question papers, mark schemes and examiner reports grouped by subject and exam series.",
      path: "/courses/a-level",
    }),
  component: ALevelHub,
});
