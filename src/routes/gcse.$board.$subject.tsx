import { lazy, Suspense } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";

// Recharts is heavy and only needed for this chart. Load it after the page
// shell paints so the table and calculator are not blocked by the chart bundle.
const BoundariesTrendChart = lazy(() =>
  import("@/components/hub/BoundariesTrendChart").then((module) => ({
    default: module.BoundariesTrendChart,
  })),
);
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import { PaperOnlyHub } from "@/components/hub/PaperOnlyHub";
import { PapersSection } from "@/components/hub/PapersSection";
import { ViewerPdfLink } from "@/components/viewer/ViewerPdfLink";
import { boardTheme } from "@/lib/board-theme";
import { subjectLabel } from "@/lib/catalog";
import { gradesFor, type SubjectData } from "@/lib/grade-utils";
import {
  isScienceCourse,
  scienceBoundaryData,
  scienceDefaultTier,
  scienceQueryTier,
  scienceTierGapNote,
} from "@/lib/science-tiers";
import { breadcrumbJsonLd, clipText, gcseSubjectMeta, pageHead, type JsonLd } from "@/lib/seo";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";
import { DATA_CHECKED } from "@/lib/site";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import {
  availableGrades,
  boundarySource,
  commonOptionLabels,
  defaultTier,
  optionLabels,
  seriesGaps,
  sortedYears,
  successorSubjects,
} from "@/lib/subjects";

/** How many routes the picker lists before the "all routes" group. */
const COMMON_ROUTES = 10;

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
    const fallbackPath = "/gcse";
    const fallback = pageHead({
      title: "GCSE grade boundaries by board and subject",
      description:
        "Browse AQA, Edexcel and OCR GCSE grade boundaries by board and subject, with every published series and a free mark-to-grade calculator.",
      path: fallbackPath,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "GCSE", path: fallbackPath },
      ]),
    });
    if (!loaderData) return fallback;
    const { board, subject, data } = loaderData;
    const name = subjectLabel(board, subject);
    const path = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
    const crumbs = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "GCSE", path: "/gcse" },
      { name: board, path: `/gcse/${boardSlug(board)}` },
      { name, path },
    ]);
    if (!data) {
      const meta = gcseSubjectMeta({ board, name, paperOnly: true });
      return pageHead({ ...meta, path, jsonLd: crumbs });
    }
    // Same latest-series choice as the static page: Higher (or first tier) first.
    const tiers = Array.isArray(data.tiers) ? data.tiers : [];
    const dataTier = tiers.includes("Higher") ? "Higher" : tiers[0];
    const years = Object.keys(data.years?.[dataTier] ?? {})
      .map(Number)
      .filter(Number.isFinite)
      .sort((a, b) => b - a);
    const latestYear = years[0];
    const meta = gcseSubjectMeta({ board, name, latestYear });
    const latestBoundaries =
      (dataTier && latestYear != null ? data.years?.[dataTier]?.[String(latestYear)] : null) ?? {};
    const maxMark =
      (dataTier && latestYear != null
        ? (data.year_max?.[dataTier]?.[String(latestYear)] ?? data.max_mark?.[dataTier])
        : 0) ?? 0;
    const tierLabel = dataTier === "Higher" ? "Higher" : dataTier || "Foundation";
    const faq: JsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          q: `What is the grade 7 boundary for ${board} GCSE ${name} in ${latestYear}?`,
          a:
            latestBoundaries?.["7"] != null
              ? `${latestBoundaries["7"]} out of ${maxMark} marks on the ${tierLabel} tier.`
              : `This subject does not award grade 7 on the ${tierLabel} tier.`,
        },
        {
          q: `What mark is a grade 4 in ${board} GCSE ${name}?`,
          a:
            latestBoundaries?.["4"] != null
              ? `${latestBoundaries["4"]} out of ${maxMark} marks in ${latestYear}.`
              : `Grade 4 is not awarded on the ${tierLabel} tier for this subject.`,
        },
        {
          q: "Are these grade boundaries official?",
          a: `Yes. They are taken from ${board}’s published grade-boundary documents and checked on ${DATA_CHECKED}. The official ${board} document remains the authority.`,
        },
      ].map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: clipText(item.a, 500) },
      })),
    };
    return pageHead({ ...meta, path, jsonLd: [crumbs, faq] });
  },
  component: SubjectHubPage,
});

function SubjectHubPage() {
  const { board, subject, data } = Route.useLoaderData();
  const subjectPath = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/`;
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
  const theme = boardTheme(board);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const science = isScienceCourse(subject);
  // Separate science pages show Foundation and Higher; Combined Science keeps
  // its double-award tiers. A tier with no rows gets an empty state.
  const view = science ? scienceBoundaryData(data, subject) : data;
  const optionList = optionLabels(view);
  const selectedOption = search.option && view.options?.[search.option] ? search.option : undefined;
  // A published route belongs to exactly one tier, so the route wins over the
  // ?tier= parameter (otherwise the page could label a route row "Higher").
  const routeTier = selectedOption ? view.options?.[selectedOption]?.tier : undefined;
  const defaultTierName = science
    ? scienceDefaultTier(defaultTier(data), subject)
    : defaultTier(view);
  const queryTier = science ? scienceQueryTier(search.tier, subject) : undefined;
  const tier =
    routeTier ??
    (science
      ? queryTier && view.tiers.includes(queryTier)
        ? queryTier
        : defaultTierName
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
  const subjectPath = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/`;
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
  const yearTotals = source.yearMax ?? {};
  const otherTotals = [
    ...new Set(
      years
        .map((year) => yearTotals[String(year)])
        .filter((total): total is number => total != null && total !== maxMark),
    ),
  ];

  const latestBoundaries = latest != null ? source.years[String(latest)] : undefined;
  const keyGrades = ["9", "7", "5", "4"].filter((g) => latestBoundaries?.[g] != null);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/gcse/" className="hover:text-primary">
              GCSE
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to="/gcse/$board/"
              params={{ board: boardSlug(board) }}
              className="hover:text-primary"
            >
              {board}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{name}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
              {board} GCSE
            </span>
            <span className="chip font-mono-num">{science ? tier : `${tier} tier`}</span>
            {maxMark ? <span className="chip font-mono-num">Max {maxMark} marks</span> : null}
          </div>

          <h1 className="mt-3 max-w-4xl">
            {board} GCSE {name} grade boundaries
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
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
                to="/gcse/$board/$subject/"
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
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Save My Exams-style sticky left syllabus & controls rail */}
          <aside className="space-y-4 lg:sticky lg:top-20">
            <div className={`card-panel border-l-4 ${theme.borderAccent} p-4`}>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Specification
              </p>
              <p className="mt-1 font-serif-display text-lg font-semibold text-foreground">
                {name}
              </p>

              {!selectedOption && tiers.length > 1 ? (
                <div className="mt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {science ? "Science tier" : "Paper Tier"}
                  </p>
                  <div className={`mt-1.5 grid gap-1.5 ${science ? "grid-cols-1" : "grid-cols-2"}`}>
                    {tiers.map((option) => {
                      const active = option === tier;
                      return (
                        <Link
                          key={option}
                          to="/gcse/$board/$subject/"
                          params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                          search={{ tier: option, option: selectedOption }}
                          className={`btn btn-sm ${active ? "btn-primary" : "btn-outline"}`}
                          aria-current={active ? "page" : undefined}
                        >
                          {option}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {optionList.length > 0 ? (
                <div className="mt-4">
                  <label
                    htmlFor="route"
                    className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    Route / Option
                  </label>
                  <select
                    id="route"
                    value={selectedOption ?? ""}
                    onChange={(event) => {
                      const value = event.target.value;
                      navigate({
                        to: "/gcse/$board/$subject/",
                        params: { board: boardSlug(board), subject: subjectSlug(subject) },
                        search: { tier: value ? undefined : tier, option: value || undefined },
                      });
                    }}
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-2.5 py-2 text-xs font-medium outline-none focus:border-primary"
                  >
                    <option value="">Default route (mid-range)</option>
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
                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                    {selectedOption
                      ? `Exact boundaries for route ${selectedOption}.`
                      : `${optionList.length} published routes; showing mid-range route.`}
                  </p>
                </div>
              ) : null}

              <dl className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Board</dt>
                  <dd className="font-semibold text-foreground">{board}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Series held</dt>
                  <dd className="font-mono-num font-semibold text-foreground">{years.length}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Latest total</dt>
                  <dd className="font-mono-num font-semibold text-foreground">
                    {maxMark ? `${maxMark} marks` : "—"}
                  </dd>
                </div>
              </dl>

              {latest && keyGrades.length > 0 ? (
                <div className="mt-4 border-t border-border pt-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    June {latest} Key Thresholds
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {keyGrades.map((grade) => (
                      <div
                        key={grade}
                        className="flex items-center justify-between rounded border border-border bg-[#f8fafc] px-2 py-1 text-xs"
                      >
                        <span className="font-medium text-muted-foreground">Grade {grade}</span>
                        <span className="font-mono-num font-semibold text-foreground">
                          {latestBoundaries?.[grade]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <nav aria-label="On this page" className="card-panel hidden p-2 lg:block">
              <p className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Contents
              </p>
              <ul className="space-y-0.5 text-xs font-medium">
                {[
                  { href: "#boundaries-heading", label: "Boundaries by year" },
                  ...(years.length >= 2 ? [{ href: "#trend", label: "Longitudinal trend" }] : []),
                  { href: "#calculator", label: "Mark-to-grade calculator" },
                  { href: "#papers-heading", label: "Past papers & reports" },
                  { href: "#reading-guide", label: "Methodology & source" },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main academic workspace */}
          <div className="min-w-0 space-y-8">
            <section aria-labelledby="boundaries-heading">
              <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 id="boundaries-heading" className="section-title scroll-mt-24">
                    Boundaries by year
                  </h2>
                  {!science || hasBoundaries ? (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Source:{" "}
                      <ViewerPdfLink
                        url={sourceUrl}
                        label={sourceLabel}
                        backPath={subjectPath}
                        className="font-medium text-foreground underline underline-offset-2 hover:text-primary"
                      >
                        {sourceLabel} ↗
                      </ViewerPdfLink>{" "}
                      · Checked {DATA_CHECKED} ·{" "}
                      <a
                        href={reportHref}
                        className="font-medium text-foreground underline underline-offset-2 hover:text-primary"
                      >
                        Report an error
                      </a>
                    </p>
                  ) : null}
                </div>
                {!science || hasBoundaries ? (
                  <Link
                    to="/gcse/$board/$subject/calculator/"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{ tier, mark: undefined, option: selectedOption }}
                    className="link-accent text-xs"
                  >
                    Standalone calculator →
                  </Link>
                ) : null}
              </div>

              {science && !hasBoundaries ? (
                <div className="rounded-lg border border-dashed border-border bg-card p-5">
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
                <p className="mt-2.5 text-xs text-muted-foreground">
                  {board} does not award {unawarded.length > 1 ? "grades" : "grade"}{" "}
                  {unawardedLabel} on the {tier} tier, so those rows are omitted.
                </p>
              )}

              {!selectedOption && hasBoundaries && gaps.length > 0 && (
                <div className="mt-3 rounded-md border border-dashed border-border bg-card px-4 py-3 text-xs">
                  <p className="font-semibold text-foreground">Series with no overall boundary</p>
                  <ul className="mt-1 space-y-1 text-muted-foreground">
                    {gaps.map((gap) => (
                      <li key={gap.year}>
                        <span className="font-mono-num font-medium text-foreground">
                          {gap.year}
                        </span>
                        : {gap.note}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {science && !hasBoundaries ? (
              <div id="calculator" className="card-panel scroll-mt-24 p-6">
                <h2 className="font-serif-display text-lg font-semibold">
                  No {tier} boundaries for the calculator yet
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {scienceTierGapNote(tier, subject)} The trend chart and mark-to-grade calculator
                  need boundaries for this tier.
                </p>
              </div>
            ) : (
              <>
                <Suspense
                  fallback={
                    <div
                      className="card-panel min-h-[320px] animate-pulse p-6"
                      aria-label="Loading grade boundary trend chart"
                      role="status"
                    />
                  }
                >
                  <BoundariesTrendChart
                    qual="GCSE"
                    data={view}
                    tier={tier}
                    option={selectedOption}
                  />
                </Suspense>
                <div id="calculator" className="scroll-mt-24">
                  <GradeCalculator qual="GCSE" data={view} tier={tier} option={selectedOption} />
                </div>
              </>
            )}

            <PapersSection
              board={board}
              subject={subject}
              subjectName={name}
              backPath={subjectPath}
              tiers={view.tiers}
            />

            <section id="reading-guide" className="card-panel scroll-mt-24 p-6">
              <h2 className="font-serif-display text-lg font-semibold">
                How to read these boundaries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A grade boundary is the minimum total mark required to achieve a grade in that
                examination series. Boundaries shift slightly each year in response to question
                paper demand and cohort performance, which is why the same raw mark can map to
                different grades across series.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Grade Explorer is an independent academic reference and is not endorsed by {board}.
                Figures are transcribed from official {board} publications; if you spot a
                discrepancy,{" "}
                <a href={reportHref} className="font-semibold text-primary hover:underline">
                  report it for this specification
                </a>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {!science || hasBoundaries ? (
                  <Link
                    to="/gcse/$board/$subject/calculator/"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{ tier, mark: undefined, option: selectedOption }}
                    className="btn btn-primary btn-sm"
                  >
                    Open standalone calculator
                  </Link>
                ) : null}
                <Link to="/explorer/" className="btn btn-outline btn-sm">
                  Compare across boards
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
