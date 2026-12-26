import { createFileRoute, notFound } from "@tanstack/react-router";

import { ALevelBoardPage } from "@/components/alevel/ALevelBoardPage";
import { aLevelBoard } from "@/lib/a-level-papers";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/a-level/$board/")({
  loader: ({ params }) => {
    const board = aLevelBoard(params.board);
    if (!board) throw notFound();
    return { board };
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
    const { board } = loaderData;
    return pageHead({
      title: `${board.name} A-Level past papers — question papers and mark schemes | Grade Explorer`,
      description: `${board.name} A-Level subjects with official question papers, mark schemes and examiner reports, grouped by exam series and linked to ${board.name} PDFs.`,
      path: `/courses/a-level/${board.name.toLowerCase()}`,
    });
  },
  component: BoardPage,
});

function BoardPage() {
  const { board } = Route.useLoaderData();
  return <ALevelBoardPage board={board} />;
}
