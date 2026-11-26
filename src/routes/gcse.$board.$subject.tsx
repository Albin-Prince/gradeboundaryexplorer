import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";
import { gradesFor } from "@/lib/grade-utils";
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import {
  availableGrades,
  boardSlug,
  boundarySource,
  defaultTier,
  commonOptionLabels,
  optionLabels,
  resolveHub,
  seriesGaps,
  sortedYears,
  subjectSlug,
  successorSubjects,
} from "@/lib/subjects";

/** How many routes the picker lists before the "all routes" group. */
const COMMON_ROUTES = 10;

export const Route = createFileRoute("/gcse/$board/$subject")({
  validateSearch: (search: Record<string, unknown>) => ({
    tier: typeof search.tier === "string" ? search.tier : undefined,
    option: typeof search.option === "string" ? search.option : undefined,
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
  const navigate = Route.useNavigate();
  const optionList = optionLabels(data);
  const selectedOption = search.option && data.options?.[search.option] ? search.option : undefined;
  // A published route belongs to exactly one tier, so the route wins over the
  // ?tier= parameter (otherwise the page could label a route row "Higher").
  const routeTier = selectedOption ? data.options?.[selectedOption]?.tier : undefined;
  const tier =
    routeTier ?? (search.tier && data.tiers.includes(search.tier) ? search.tier : defaultTier(data));
  const years = sortedYears(data, tier, selectedOption);
  const latest = years[0];
  const source = boundarySource(data, tier, selectedOption);
  const maxMark = source.maxMark ?? data.max_mark?.[tier];
  const tiers = data.tiers ?? [];
  const successors = selectedOption ? [] : successorSubjects(board, subject);
  const gaps = seriesGaps(board, subject, data);
  const awarded = availableGrades("GCSE", data, tier, selectedOption);
  const unawarded = gradesFor("GCSE").filter((grade) => !awarded.includes(grade));
  const unawardedLabel =
    unawarded.length > 1 ? `${unawarded.slice(0, -1).join(", ")} and ${unawarded[unawarded.length - 1]}` : unawarded[0];
  // "Higher tier is marked out of 210" is only true for the latest series when
  // the specification changed total; name the series instead of generalising.
  const yearTotals = selectedOption ? {} : (data.year_max?.[tier] ?? {});
  const otherTotals = [
    ...new Set(
      years
        .map((year) => yearTotals[String(year)])
        .filter((total): total is number => total != null && total !== maxMark),
    ),
  ];

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/gcse" className="hover:underline">GCSE</Link>
        <span aria-hidden="true"> / </span>
        <Link
          to="/gcse/$board"
          params={{ board: boardSlug(board) }}
          className="hover:underline"
        >
          {board}
        </Link>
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
          {maxMark
            ? ` The ${latest ?? "latest"} series is marked out of ${maxMark}${
                otherTotals.length > 0
                  ? `; earlier series on a different total are marked above their year (${otherTotals.join(", ")}).`
                  : "."
              }`
            : ""}
        </p>
        {successors.map((successor) => (
          <p key={successor.name} className="mt-2 text-sm text-muted-foreground">
            From {successor.from} this subject is examined as{" "}
            <Link
              to="/gcse/$board/$subject"
              params={{ board: boardSlug(board), subject: subjectSlug(successor.name) }}
              search={{ tier, option: undefined }}
              className="font-medium text-foreground underline underline-offset-2"
            >
              {successor.name}
            </Link>
            .
          </p>
        ))}
      </header>

      {!selectedOption && tiers.length > 1 && (
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Tier">
          {tiers.map((option) => {
            const active = option === tier;
            return (
              <Link
                key={option}
                to="/gcse/$board/$subject"
                params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                search={{ tier: option, option: selectedOption }}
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

      {optionList.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label htmlFor="route" className="text-sm font-medium">
            Route
          </label>
          <select
            id="route"
            value={selectedOption ?? ""}
            onChange={(event) => {
              const value = event.target.value;
              navigate({
                to: "/gcse/$board/$subject",
                params: { board: boardSlug(board), subject: subjectSlug(subject) },
                search: { tier: value ? undefined : tier, option: value || undefined },
              });
            }}
            className="rounded-md border border-input bg-background px-3 py-1.5 text-sm"
          >
            <option value="">Default route (middle of the range)</option>
            {commonOptionLabels(data).map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
            {optionList.length > COMMON_ROUTES && (
              <optgroup label={"All " + optionList.length + " published routes"}>
                {optionList.slice(COMMON_ROUTES).map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
          <p className="text-xs text-muted-foreground">
            {selectedOption
              ? "Showing route " + selectedOption + " exactly as published."
              : optionList.length > COMMON_ROUTES
                ? optionList.length +
                  " published routes; the ten sat in the most series are listed first and the table shows the route nearest the middle of the range."
                : optionList.length +
                  " published routes; the table shows the route nearest the middle of the range."}
          </p>
        </div>
      )}

      <div className="mt-6 space-y-6">
        <GradeCalculator qual="GCSE" data={data} tier={tier} option={selectedOption} />

        <section aria-labelledby="boundaries-heading">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <h2 id="boundaries-heading" className="text-lg font-semibold">
              Boundaries by year
            </h2>
            <p className="text-xs text-muted-foreground">
              Source: {board} · {tier} tier · verified data
            </p>
          </div>
          <BoundariesTable qual="GCSE" data={data} tier={tier} option={selectedOption} />
          {unawarded.length > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              {board} does not award {unawarded.length > 1 ? "grades" : "grade"} {unawardedLabel} on the{" "}
              {tier} tier, so those rows are not shown.
            </p>
          )}
          {!selectedOption && gaps.length > 0 && (
            <div className="mt-3 rounded-md border border-dashed border-border px-3 py-2 text-xs">
              <p className="font-medium">Series with no overall boundary</p>
              <ul className="mt-1 space-y-1 text-muted-foreground">
                {gaps.map((gap) => (
                  <li key={gap.year}>
                    <span className="font-medium tabular-nums text-foreground">{gap.year}</span>: {gap.note}
                  </li>
                ))}
              </ul>
            </div>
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
              search={{ tier, mark: undefined, option: selectedOption }}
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
