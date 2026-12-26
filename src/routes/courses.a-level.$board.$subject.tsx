import { createFileRoute, notFound } from "@tanstack/react-router";

import { ALevelSubjectPage } from "@/components/alevel/ALevelSubjectPage";
import { aLevelBoard, aLevelSubject } from "@/lib/a-level-papers";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/a-level/$board/$subject")({
  loader: ({ params }) => {
    const board = aLevelBoard(params.board);
    const subject = aLevelSubject(params.board, params.subject);
    if (!board || !subject) throw notFound();
    return { board, subject };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageHead({
        title: "A-Level past papers | Grade Explorer",
        description:
          "A-Level past papers, mark schemes and examiner reports for AQA, Edexcel and OCR.",
        path: "/courses/a-level",
      });
    }
    const { board, subject } = loaderData;
    return pageHead({
      title: `${board.name} A-Level ${subject.name} past papers — QP, mark schemes and reports | Grade Explorer`,
      description: `Official ${board.name} A-Level ${subject.name} past papers: question papers, mark schemes and examiner reports for ${subject.series} series, with direct PDF links.`,
      path: `/courses/a-level/${board.name.toLowerCase()}/${subject.slug}`,
    });
  },
  component: SubjectPage,
});

function SubjectPage() {
  const { board, subject } = Route.useLoaderData();
  return <ALevelSubjectPage board={board.name} subject={subject} />;
}
