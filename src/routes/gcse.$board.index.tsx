import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { DATA, type SubjectData } from "@/lib/grade-utils";
import { boardSlug, listBoards, listSubjects, resolveBoard, subjectSlug } from "@/lib/subjects";

const SITE = "https://gradeboundaryexplorer.com";

export const Route = createFileRoute("/gcse/$board/")({
  loader: ({ params }) => {
    const board = resolveBoard(params.board);
    if (!board) throw notFound();
    return { board, subjects: listSubjects(board) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "GCSE grade boundaries | Grade Explorer" }] };
    const { board, subjects } = loaderData;
    const title = `${board} GCSE grade boundaries — every subject | Grade Explorer`;
    const description = `${board} GCSE grade boundaries for ${subjects.length} subjects, every published series, plus a mark-to-grade calculator for each.`;
    const url = `${SITE}/gcse/${boardSlug(board)}`;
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

/** Distinct series and the latest one across every tier of a subject. */
function summarise(data: SubjectData): { series: number; latest: number | null } {
  const years = new Set<number>();
  for (const tier of data.tiers ?? []) {
    for (const year of Object.keys(data.years?.[tier] ?? {})) years.add(Number(year));
  }
  const sorted = [...years].filter(Number.isFinite).sort((a, b) => a - b);
  return { series: sorted.length, latest: sorted.length > 0 ? sorted[sorted.length - 1] : null };
}

function BoardPage() {
  const { board, subjects } = Route.useLoaderData();
  const others = listBoards().filter((name) => name !== board);
  const data = DATA.GCSE[board] ?? {};

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/gcse" className="hover:underline">GCSE</Link>
        <span aria-hidden="true"> / </span>
        <span>{board}</span>
      </nav>

      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {board} GCSE grade boundaries
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {subjects.length} subjects, each with the boundaries {board} published for every series.
          Open a subject for its table and a calculator that turns a mock mark into a grade.
        </p>
      </header>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => {
          const info = data[subject] ? summarise(data[subject]) : { series: 0, latest: null };
          return (
            <li key={subject}>
              <Link
                to="/gcse/$board/$subject"
                params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                search={{ tier: undefined, option: undefined }}
                className="flex h-full flex-col rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:bg-accent"
              >
                <span className="text-sm font-medium leading-snug">{subject}</span>
                <span className="mt-1 text-xs text-muted-foreground">
                  {info.series > 0
                    ? `${info.series} series · latest ${info.latest}`
                    : "No published series"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="mt-8 rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Other boards</h2>
        <ul className="mt-3 flex flex-wrap gap-3 text-sm">
          {others.map((name) => (
            <li key={name}>
              <Link
                to="/gcse/$board"
                params={{ board: boardSlug(name) }}
                className="inline-flex items-center rounded-md border border-border px-3 py-2 font-medium hover:bg-accent"
              >
                {name} GCSE subjects
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/explorer"
              className="inline-flex items-center rounded-md border border-border px-3 py-2 font-medium hover:bg-accent"
            >
              Compare in the explorer
            </Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
