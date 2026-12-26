import { createFileRoute, notFound } from "@tanstack/react-router";

import { BoardSubjects } from "@/components/courses/QualificationHub";
import { listSubjects, resolveBoard } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";
import { boardSlug } from "@/lib/subject-urls";

export const Route = createFileRoute("/courses/gcse/$board")({
  loader: ({ params }) => {
    const board = resolveBoard(params.board);
    if (!board) throw notFound();
    return { board, subjects: listSubjects(board) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageHead({
        title: "GCSE past papers | Grade Explorer",
        description: "GCSE past papers, mark schemes and revision notes for AQA, Edexcel and OCR.",
        path: "/courses/gcse",
      });
    }
    const { board, subjects } = loaderData;
    return pageHead({
      title: `${board} GCSE past papers — boundaries, mark schemes and notes | Grade Explorer`,
      description: `Grade boundaries, a mark-to-grade converter and public past papers for ${subjects.length} ${board} GCSE subjects where published publicly. Combined Science has past papers; its paired-grade boundaries are not included yet.`,
      path: `/courses/gcse/${boardSlug(board)}`,
    });
  },
  component: BoardPage,
});

function BoardPage() {
  const { board } = Route.useLoaderData();
  return <BoardSubjects board={board} />;
}
