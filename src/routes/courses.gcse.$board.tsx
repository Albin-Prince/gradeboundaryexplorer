import { createFileRoute, notFound } from "@tanstack/react-router";

import { BoardSubjects } from "@/components/courses/QualificationHub";
import { listSubjects, resolveBoard } from "@/lib/catalog";
import { boardSlug } from "@/lib/subject-urls";

const SITE = "https://gradeboundaryexplorer.com";

export const Route = createFileRoute("/courses/gcse/$board")({
  loader: ({ params }) => {
    const board = resolveBoard(params.board);
    if (!board) throw notFound();
    return { board, subjects: listSubjects(board) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "GCSE past papers | Grade Explorer" }] };
    const { board, subjects } = loaderData;
    const isEdexcel = board === "Edexcel";
    const title = isEdexcel
      ? "Edexcel GCSE grade boundaries and mark converter | Grade Explorer"
      : `${board} GCSE past papers — boundaries, mark schemes and notes | Grade Explorer`;
    const description = isEdexcel
      ? "Every Edexcel GCSE subject with grade boundaries and a mark-to-grade converter. Official Edexcel GCSE paper links are still being added."
      : `All ${subjects.length} ${board} GCSE subjects with grade boundaries, a mark-to-grade converter and official past papers, mark schemes and examiner reports.`;
    const url = `${SITE}/courses/gcse/${boardSlug(board)}`;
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
  return <BoardSubjects board={board} />;
}
