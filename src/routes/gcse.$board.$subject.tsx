import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";
import { gradesFor } from "@/lib/grade-utils";
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import {
  availableGrades,
  boardSlug,
  defaultTier,
  resolveHub,
  sortedYears,
  subjectSlug,
} from "@/lib/subjects";

export const Route = createFileRoute("/gcse/$board/$subject")({
  validateSearch: (search: Record<string, unknown>) => ({
    tier: typeof search.tier === "string" ? search.tier : undefined,
  }),
  loader: ({ params }) => {
    const resolved = resolveHub(params.board, params.subject);
    if (!resolved) throw notFound();
    return resolved;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Grade boundaries | Grade Explorer" }] };
    const { board, subject } = loaderData;
    const title = `${board} GCSE ${subject} grade boundaries | Grade Explorer`;
    const description = `${board} GCSE ${subject} grade boundaries for every series, plus a free mark-to-grade calculator. Check what mark you need for each grade.`;
    const url = `https://gradeboundaryexplorer.com/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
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
  component: SubjectHubPage,
});

function SubjectHubPage() {
  const { board, subject, data } = Route.useLoaderData();
  const search = Route.useSearch();
  const tier = search.tier && data.tiers.includes(search.tier) ? search.tier : defaultTier(data);
  const years = sortedYears(data, tier);
  const latest = years[0];
  const maxMark = data.max_mark?.[tier];
  const tiers = data.tiers ?? [];
  const awarded = availableGrades("GCSE", data, tier);
  const unawarded = gradesFor("GCSE").filter((grade) => !awarded.includes(grade));
  const unawardedLabel =
    unawarded.length > 1 ? `${unawarded.slice(0, -1).join(", ")} and ${unawarded[unawarded.length - 1]}` : unawarded[0];

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>GCSE</span>
        <span aria-hidden="true"> / </span>
        <span>{board}</span>
        <span aria-hidden="true"> / </span>
        <span className="text-foreground">{subject}</span>
      </nav>

      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {board} GCSE {subject} grade boundaries
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {latest != null
            ? `Every published series from ${years[years.length - 1]} to ${latest}, sourced from ${board} and checked against the official documents.`
            : "Grade boundaries will appear here once the board publishes them."}
          {maxMark ? ` ${tier} tier is marked out of ${maxMark}.` : ""}
        </p>
      </header>

      {tiers.length > 1 && (
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Tier">
          {tiers.map((option) => {
            const active = option === tier;
            return (
              <Link
                key={option}
                to="/gcse/$board/$subject"
                params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                search={{ tier: option }}
                className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-accent"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {option}
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-6 space-y-6">
        <GradeCalculator qual="GCSE" data={data} tier={tier} />

        <section aria-labelledby="boundaries-heading">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <h2 id="boundaries-heading" className="text-lg font-semibold">
              Boundaries by year
            </h2>
            <p className="text-xs text-muted-foreground">
              Source: {board} · {tier} tier · verified data
            </p>
          </div>
          <BoundariesTable qual="GCSE" data={data} tier={tier} />
          {unawarded.length > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              {board} does not award {unawarded.length > 1 ? "grades" : "grade"} {unawardedLabel} on the{" "}
              {tier} tier, so those rows are not shown.
            </p>
          )}
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">How to read these boundaries</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            A boundary is the lowest mark that earned a grade in that series, so a row shows the total
            marks needed for each grade. Boundaries move a little every year with the difficulty of the
            paper, which is why the same mark can be two grades apart across years. Use the calculator
            above to convert your mock mark using the latest published series.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Grade Explorer is independent and is not endorsed by {board}. Boundaries are facts with a
            source; if you find a discrepancy, the official {board} document is the authority.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <Link
              to="/gcse/$board/$subject/calculator"
              params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
              search={{ tier, mark: undefined }}
              className="inline-flex items-center rounded-md bg-primary px-3 py-2 font-medium text-primary-foreground hover:bg-primary/90"
            >
              Open the full calculator
            </Link>
            <Link
              to="/explorer"
              className="inline-flex items-center rounded-md border border-border px-3 py-2 font-medium hover:bg-accent"
            >
              Compare with other subjects
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
