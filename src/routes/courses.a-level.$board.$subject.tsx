import { createFileRoute, notFound } from "@tanstack/react-router";

import { ALevelSubjectPage } from "@/components/alevel/ALevelSubjectPage";
import { aLevelBoard, aLevelSubject } from "@/lib/a-level-papers";
import { SITE_URL } from "@/lib/site";

const SITE = SITE_URL;

export const Route = createFileRoute("/courses/a-level/$board/$subject")({
  loader: ({ params }) => {
    const board = aLevelBoard(params.board);
    const subject = aLevelSubject(params.board, params.subject);
    if (!board || !subject) throw notFound();
    return { board, subject };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "A-Level past papers | Grade Explorer" }] };
    const { board, subject } = loaderData;
    const title = `${board.name} A-Level ${subject.name} past papers — QP, mark schemes and reports | Grade Explorer`;
    const description = `Official ${board.name} A-Level ${subject.name} past papers: question papers, mark schemes and examiner reports for ${subject.series} series, with direct PDF links.`;
    const url = `${SITE}/courses/a-level/${board.name.toLowerCase()}/${subject.slug}`;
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
  component: SubjectPage,
});

function SubjectPage() {
  const { board, subject } = Route.useLoaderData();
  return <ALevelSubjectPage board={board.name} subject={subject} />;
}
