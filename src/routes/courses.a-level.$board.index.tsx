import { createFileRoute, notFound } from "@tanstack/react-router";

import { ALevelBoardPage } from "@/components/alevel/ALevelBoardPage";
import { aLevelBoard } from "@/lib/a-level-papers";
import { SITE_URL } from "@/lib/site";

const SITE = SITE_URL;

export const Route = createFileRoute("/courses/a-level/$board/")({
  loader: ({ params }) => {
    const board = aLevelBoard(params.board);
    if (!board) throw notFound();
    return { board };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "A-Level past papers | Grade Explorer" }] };
    const { board } = loaderData;
    const title = `${board.name} A-Level past papers — question papers and mark schemes | Grade Explorer`;
    const description = `Every ${board.name} A-Level subject with official question papers, mark schemes and examiner reports, grouped by exam series and linked to ${board.name} PDFs.`;
    const url = `${SITE}/courses/a-level/${board.name.toLowerCase()}`;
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
  component: BoardPage,
});

function BoardPage() {
  const { board } = Route.useLoaderData();
  return <ALevelBoardPage board={board} />;
}
