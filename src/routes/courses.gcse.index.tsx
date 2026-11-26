import { createFileRoute } from "@tanstack/react-router";

import { QualificationHub } from "@/components/courses/QualificationHub";

const SITE = "https://gradeboundaryexplorer.com";

export const Route = createFileRoute("/courses/gcse/")({
  head: () => {
    const title = "GCSE past papers and notes — every subject and board | Grade Explorer";
    const description =
      "Every GCSE subject across AQA, Edexcel and OCR in one place: grade boundaries, a mark-to-grade converter and official past papers, mark schemes and examiner reports.";
    const url = `${SITE}/courses/gcse`;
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
  component: () => <QualificationHub qualification="GCSE" />,
});
