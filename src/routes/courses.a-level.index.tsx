import { createFileRoute } from "@tanstack/react-router";

import { ALevelHub } from "@/components/alevel/ALevelHub";
import { SITE_URL } from "@/lib/site";

const SITE = SITE_URL;

export const Route = createFileRoute("/courses/a-level/")({
  head: () => {
    const title =
      "A-Level past papers — question papers, mark schemes and examiner reports | Grade Explorer";
    const description =
      "Official A-Level past papers for AQA, Edexcel and OCR: question papers, mark schemes and examiner reports grouped by subject and exam series.";
    const url = `${SITE}/courses/a-level`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ALevelHub,
});
