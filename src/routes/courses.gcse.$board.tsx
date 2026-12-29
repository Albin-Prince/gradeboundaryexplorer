import { createFileRoute, notFound } from "@tanstack/react-router";

import { BoardSubjects } from "@/components/courses/QualificationHub";
import { listSubjects, resolveBoard } from "@/lib/catalog";
import { breadcrumbJsonLd, courseBoardMeta, pageHead } from "@/lib/seo";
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
        title: "GCSE past papers by exam board",
        description: "GCSE past papers, mark schemes and revision notes for AQA, Edexcel and OCR.",
        path: "/courses/gcse",
      });
    }
    const { board, subjects } = loaderData;
    const path = `/courses/gcse/${boardSlug(board)}`;
    return pageHead({
      ...courseBoardMeta(board, subjects.length),
      path,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "GCSE", path: "/courses/gcse" },
        { name: board, path },
      ]),
    });
  },
  component: BoardPage,
});

function BoardPage() {
  const { board } = Route.useLoaderData();
  return <BoardSubjects board={board} />;
}
