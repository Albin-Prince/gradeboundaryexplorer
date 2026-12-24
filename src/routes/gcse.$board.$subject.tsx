import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";
import { gradesFor, type SubjectData } from "@/lib/grade-utils";
import {
  SCIENCE_TIERS,
  gcseScienceTier,
  isScienceCourse,
  scienceBoundaryData,
  scienceQueryTier,
  scienceTierGapNote,
} from "@/lib/science-tiers";
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import { PaperOnlyHub } from "@/components/hub/PaperOnlyHub";
import { PapersSection } from "@/components/hub/PapersSection";
import {
  availableGrades,
  boundarySource,
  defaultTier,
  commonOptionLabels,
  optionLabels,
  seriesGaps,
  sortedYears,
  successorSubjects,
} from "@/lib/subjects";
import { subjectLabel } from "@/lib/catalog";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";
import { SITE_URL } from "@/lib/site";

/** How many routes the picker lists before the "all routes" group. */
const COMMON_ROUTES = 10;

const DATA_CHECKED = "26 November 2026";
const REPORT_EMAIL = "albinprinceashok@gmail.com";

const BOARD_SOURCES: Record<string, string> = {
  AQA: "https://www.aqa.org.uk/exams-administration/results-days/grade-boundaries",
  Edexcel:
    "https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html",
  OCR: "https://www.ocr.org.uk/administration/grade-boundaries/",
};

export const Route = createFileRoute("/gcse/$board/$subject")({
  validateSearch: (search: Record<string, unknown>) => ({
    tier: typeof search.tier === "string" ? search.tier : undefined,
    option: typeof search.option === "string" ? search.option : undefined,
  }),
  loader: async ({ params }) => {
    const { resolveHub } = await import("@/lib/subjects");
    const resolved = resolveHub(params.board, params.subject);
    if (!resolved) throw notFound();
    return resolved;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Grade boundaries | Grade Explorer" }] };
    const { board, subject, data } = loaderData;
    const name = subjectLabel(board, subject);
    const url = `${SITE_URL}/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
    const title = data
      ? `${board} GCSE ${name} grade boundaries | Grade Explorer`
      : `${board} GCSE ${name} past papers, mark schemes and examiner reports | Grade Explorer`;
    const description = data
      ? `${board} GCSE ${name} grade boundaries for every series, plus a free mark-to-grade calculator. Check what mark you need for each grade.`
      : `Official ${board} GCSE ${name} question papers, mark schemes and examiner reports by series. ${name} is a double award with paired grades (9-9 to 1-1), so its boundary tables are not shown yet.`;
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
  const subjectPath = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
  // A paper-only subject (Combined Science) has no boundary data; the two
  // views are separate components so each keeps a stable hook order.
  if (!data) return <PaperOnlyHub board={board} subject={subject} backPath={subjectPath} />;
  return <BoundaryHubPage board={board} subject={subject} data={data} />;
}

function BoundaryHubPage({
  board,
  subject,
  data,
}: {
  board: string;
  subject: string;
  data: SubjectData;
}) {
  const name = subjectLabel(board, subject);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const science = isScienceCourse(subject);
  // Science pages show the boundary rows under Foundation, Double Higher and
  // Triple; a tier with no rows stays in the list and gets an empty state.
  const view = science ? scienceBoundaryData(data, subject) : data;
  const optionList = optionLabels(view);
  const selectedOption = search.option && view.options?.[search.option] ? search.option : undefined;
  // A published route belongs to exactly one tier, so the route wins over the
  // ?tier= parameter (otherwise the page could label a route row "Higher").
  const routeTier = selectedOption ? view.options?.[selectedOption]?.tier : undefined;
  const defaultTierName = science
    ? (gcseScienceTier(defaultTier(data), subject) ?? SCIENCE_TIERS[0])
    : defaultTier(view);
  const tier =
    routeTier ??
    (science
      ? (scienceQueryTier(search.tier, subject) ?? defaultTierName)
      : search.tier && view.tiers.includes(search.tier)
        ? search.tier
        : defaultTierName);
  const years = sortedYears(view, tier, selectedOption);
  const latest = years[0];
  const hasBoundaries = years.length > 0;
  const source = boundarySource(view, tier, selectedOption);
  const maxMark = source.maxMark ?? view.max_mark?.[tier];
  const tiers = view.tiers ?? [];
  const tiersWithData = tiers.filter(
    (option) => sortedYears(view, option, selectedOption).length > 0,
  );
  const successors = selectedOption ? [] : successorSubjects(board, subject);
  const gaps = seriesGaps(board, subject, data);
  const subjectPath = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
  const sourceUrl = seriesSource(board, latest) ?? BOARD_SOURCES[board] ?? BOARD_SOURCES.AQA;
  const sourceLabel = seriesSource(board, latest)
    ? seriesSourceLabel(board, latest) + " (PDF)"
    : board + " official grade boundaries";
  const reportHref = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(
    `Boundary correction: ${board} GCSE ${name} (${tier})`,
  )}`;
  const awarded = availableGrades("GCSE", view, tier, selectedOption);
  const unawarded = gradesFor("GCSE").filter((grade) => !awarded.includes(grade));
  const unawardedLabel =
    unawarded.length > 1
      ? `${unawarded.slice(0, -1).join(", ")} and ${unawarded[unawarded.length - 1]}`
      : unawarded[0];
  // "Higher tier is marked out of 210" is only true for the latest series when
  // the specification changed total; name the series instead of generalising.
  const yearTotals = selectedOption ? {} : (view.year_max?.[tier] ?? {});
  const otherTotals = [
    ...new Set(
      years
        .map((year) => yearTotals[String(year)])
        .filter((total): total is number => total != null && total !== maxMark),
    ),
  ];

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/gcse" className="hover:text-primary">
              GCSE
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to="/gcse/$board"
              params={{ board: boardSlug(board) }}
              className="hover:text-primary"
            >
              {board}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{name}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {board} GCSE {name} grade boundaries
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {latest != null
                  ? `Every published series from ${years[years.length - 1]} to ${latest}, sourced from ${board} and checked against the official documents.`
                  : science
                    ? `No ${tier} grade boundaries for ${board} GCSE ${name} yet. Pick another tier to see the boundaries we hold.`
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
                    className="font-semibold text-primary hover:underline"
                  >
                    {subjectLabel(board, successor.name)}
                  </Link>
                  .
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!selectedOption &&
                tiers.length > 1 &&
                tiers.map((option) => {
                  const active = option === tier;
                  return (
                    <Link
                      key={option}
                      to="/gcse/$board/$subject"
                      params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                      search={{ tier: option, option: selectedOption }}
                      className={`btn btn-sm ${active ? "btn-primary" : "btn-outline"}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {science ? option : `${option} tier`}
                    </Link>
                  );
                })}
            </div>
          </div>

          {optionList.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card/70 px-4 py-3">
              <label
                htmlFor="route"
                className="text-xs font-bold uppercase tracking-wide text-muted-foreground"
              >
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
                className="rounded-full border border-input bg-background px-3 py-1.5 text-sm font-medium outline-none focus:border-primary"
              >
                <option value="">Default route (middle of the range)</option>
                {commonOptionLabels(view).map((label) => (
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
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section aria-labelledby="boundaries-heading" className="order-2 lg:order-1">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 id="boundaries-heading" className="section-title">
                  Boundaries by year
                </h2>
                {!science || hasBoundaries ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Source:{" "}
                    <a
                      href={sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-foreground underline underline-offset-2"
                    >
                      {sourceLabel} ↗
                    </a>{" "}
                    · Checked {DATA_CHECKED} ·{" "}
                    <a
                      href={reportHref}
                      className="font-medium text-foreground underline underline-offset-2"
                    >
                      Report an error
                    </a>
                  </p>
                ) : null}
              </div>
              {!science || hasBoundaries ? (
                <Link
                  to="/gcse/$board/$subject/calculator"
                  params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                  search={{ tier, mark: undefined, option: selectedOption }}
                  className="link-accent text-sm"
                >
                  Open the full calculator →
                </Link>
              ) : null}
            </div>

            {science && !hasBoundaries ? (
              <div className="rounded-xl border border-dashed border-border bg-card p-5">
                <p className="text-sm font-semibold text-foreground">
                  No {tier} grade boundaries yet
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {scienceTierGapNote(tier, subject)}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {tiersWithData.length > 0
                    ? `Tiers with boundaries recorded: ${tiersWithData.join(", ")}.`
                    : "No tier has boundaries recorded for this subject yet."}
                </p>
              </div>
            ) : (
              <BoundariesTable
                qual="GCSE"
                board={board}
                data={view}
                tier={tier}
                option={selectedOption}
              />
            )}

            {unawarded.length > 0 && (
              <p className="mt-2 text-xs text-muted-foreground">
                {board} does not award {unawarded.length > 1 ? "grades" : "grade"} {unawardedLabel}{" "}
                on the {tier} tier, so those rows are not shown.
              </p>
            )}

            {!selectedOption && hasBoundaries && gaps.length > 0 && (
              <div className="mt-3 rounded-xl border border-dashed border-border px-4 py-3 text-xs">
                <p className="font-semibold">Series with no overall boundary</p>
                <ul className="mt-1 space-y-1 text-muted-foreground">
                  {gaps.map((gap) => (
                    <li key={gap.year}>
                      <span className="font-medium tabular-nums text-foreground">{gap.year}</span>:{" "}
                      {gap.note}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <section className="card-panel mt-6 p-6">
              <h2 className="text-lg font-extrabold">How to read these boundaries</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A boundary is the lowest mark that earned a grade in that series, so a row shows the
                total marks needed for each grade. Boundaries move a little every year with the
                difficulty of the paper, which is why the same mark can be two grades apart across
                years. Use the calculator to convert your mock mark using the latest published
                series.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Grade Explorer is independent and is not endorsed by {board}. Boundaries are facts
                with a source; if you find a discrepancy, the official {board} document is the
                authority. Spotted a wrong number?{" "}
                <a href={reportHref} className="font-semibold text-foreground underline">
                  Report it for this subject
                </a>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {!science || hasBoundaries ? (
                  <Link
                    to="/gcse/$board/$subject/calculator"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{ tier, mark: undefined, option: selectedOption }}
                    className="btn btn-primary btn-sm"
                  >
                    Open the calculator
                  </Link>
                ) : null}
                <Link to="/explorer" className="btn btn-outline btn-sm">
                  Compare boundaries
                </Link>
              </div>
            </section>
          </section>

          <aside className="order-1 lg:order-2 lg:sticky lg:top-24">
            {science && !hasBoundaries ? (
              <div className="card-panel p-5">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-muted-foreground">
                  No {tier} boundaries for the calculator yet
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {scienceTierGapNote(tier, subject)} The calculator needs boundaries for this tier.
                </p>
              </div>
            ) : (
              <GradeCalculator qual="GCSE" data={view} tier={tier} option={selectedOption} />
            )}
            <div className="card-panel mt-4 p-5">
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-muted-foreground">
                At a glance
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Board</dt>
                  <dd className="font-semibold">{board}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Tier</dt>
                  <dd className="font-semibold">{tier}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Series</dt>
                  <dd className="font-semibold tabular-nums">{years.length}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Latest total</dt>
                  <dd className="font-semibold tabular-nums">
                    {maxMark ? `${maxMark} marks` : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        <PapersSection board={board} subject={subject} subjectName={name} backPath={subjectPath} />
      </main>
    </div>
  );
}
