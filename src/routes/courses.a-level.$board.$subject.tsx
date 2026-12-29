import { createFileRoute, notFound } from "@tanstack/react-router";

import { ALevelSubjectPage } from "@/components/alevel/ALevelSubjectPage";
import { aLevelBoard, aLevelSubject } from "@/lib/a-level-papers";
import { aLevelSubjectMeta, breadcrumbJsonLd, courseJsonLd, pageHead } from "@/lib/seo";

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
        title: "A-Level past papers by subject",
        description:
          "A-Level past papers, mark schemes and examiner reports for AQA, Edexcel and OCR.",
        path: "/courses/a-level",
      });
    }
    const { board, subject } = loaderData;
    const path = `/courses/a-level/${board.name.toLowerCase()}/${subject.slug}`;
    const meta = aLevelSubjectMeta({
      board: board.name,
      name: subject.name,
      series: subject.series,
    });
    return pageHead({
      ...meta,
      path,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Past papers", path: "/courses" },
          { name: "A-Level", path: "/courses/a-level" },
          { name: board.name, path: `/courses/a-level/${board.name.toLowerCase()}` },
          { name: subject.name, path },
        ]),
        courseJsonLd({
          name: `${board.name} A-Level ${subject.name}`,
          description: meta.description,
          url: path,
          board: board.name,
        }),
      ],
    });
  },
  component: SubjectPage,
});

function SubjectPage() {
  const { board, subject } = Route.useLoaderData();
  return <ALevelSubjectPage board={board.name} subject={subject} />;
}
