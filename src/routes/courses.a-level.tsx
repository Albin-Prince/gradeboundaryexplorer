import { createFileRoute } from "@tanstack/react-router";

import { QualificationHub } from "@/components/courses/QualificationHub";

const SITE = "https://gradeboundaryexplorer.com";

export const Route = createFileRoute("/courses/a-level")({
  head: () => {
    const title = "A-Level past papers and revision notes | Grade Explorer";
    const description =
      "A-Level revision notes and official paper sets in the Grade Explorer revision library, added subject by subject.";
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
  component: () => <QualificationHub qualification="A-Level" />,
});
