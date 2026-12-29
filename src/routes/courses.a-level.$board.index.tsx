import { createFileRoute, notFound } from "@tanstack/react-router";

import { ALevelBoardPage } from "@/components/alevel/ALevelBoardPage";
import { aLevelBoard } from "@/lib/a-level-papers";
import { aLevelBoardMeta, breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/a-level/$board/")({
  loader: ({ params }) => {
    const board = aLevelBoard(params.board);
    if (!board) throw notFound();
    return { board };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageHead({
        title: "A-Level past papers by exam board",
        description:
          "A-Level past papers, mark schemes and examiner reports for AQA, Edexcel and OCR.",
        path: "/courses/a-level",
      });
    }
    const { board } = loaderData;
    const path = `/courses/a-level/${board.name.toLowerCase()}`;
    return pageHead({
      ...aLevelBoardMeta(board.name, board.subjects.length),
      path,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "A-Level", path: "/courses/a-level" },
        { name: board.name, path },
      ]),
    });
  },
  component: BoardPage,
});

function BoardPage() {
  const { board } = Route.useLoaderData();
  return <ALevelBoardPage board={board} />;
}
