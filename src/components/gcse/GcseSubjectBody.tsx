import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import { PapersSection } from "@/components/hub/PapersSection";
import { ViewerPdfLink } from "@/components/viewer/ViewerPdfLink";
import { deriveGcseSubjectView } from "@/lib/gcse-subject-view";
import { scienceTierGapNote } from "@/lib/science-tiers";
import { DATA_CHECKED } from "@/lib/site";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { commonOptionLabels } from "@/lib/subjects";
import type { SubjectData } from "@/lib/grade-utils";

// Recharts is heavy and only needed for this chart. Load it after the page
// shell paints so the table and calculator are not blocked by the chart bundle.
const BoundariesTrendChart = lazy(() =>
  import("@/components/hub/BoundariesTrendChart").then((module) => ({
    default: module.BoundariesTrendChart,
  })),
);

/**
 * Recharts is ~108 kB gzipped. Keep the chart bundle out of the initial load
 * and only fetch it when the trend card is about to enter the viewport.
 */
function TrendChartSlot({
  data,
  tier,
  option,
}: {
  data: SubjectData;
  tier: string;
  option?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} id="trend" className="min-h-[380px] scroll-mt-24">
      {show ? (
        <Suspense
          fallback={
            <div
              className="card-panel min-h-[320px] animate-pulse p-6"
              aria-label="Loading grade boundary trend chart"
              role="status"
            />
          }
        >
          <BoundariesTrendChart qual="GCSE" data={data} tier={tier} option={option} />
        </Suspense>
      ) : (
        <div className="card-panel min-h-[380px] p-6" aria-hidden="true" />
      )}
    </div>
  );
}

/** How many routes the picker lists before the "all routes" group. */
const COMMON_ROUTES = 10;

export function GcseSubjectBody({
  board,
  subject,
  data,
}: {
  board: string;
  subject: string;
  data: SubjectData;
}) {
  const search = useSearch({ strict: false }) as { tier?: string; option?: string };
  const navigate = useNavigate();
  const {
    name,
    theme,
    science,
    view,
    optionList,
    selectedOption,
    tier,
    years,
    latest,
    hasBoundaries,
    maxMark,
    tiers,
    tiersWithData,
    gaps,
    subjectPath,
    sourceUrl,
    sourceLabel,
    reportHref,
    unawarded,
    unawardedLabel,
    latestBoundaries,
    keyGrades,
  } = deriveGcseSubjectView({
    board,
    subject,
    data,
    searchTier: search.tier,
    searchOption: search.option,
  });

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Save My Exams-style sticky left syllabus & controls rail */}
        <aside className="space-y-4 lg:sticky lg:top-20">
          <div className={`card-panel border-l-4 ${theme.borderAccent} p-4`}>
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Specification
            </p>
            <p className="mt-1 font-serif-display text-lg font-semibold text-foreground">{name}</p>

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
                {board} does not award {unawarded.length > 1 ? "grades" : "grade"} {unawardedLabel}{" "}
                on the {tier} tier, so those rows are omitted.
              </p>
            )}

            {!selectedOption && hasBoundaries && gaps.length > 0 && (
              <div className="mt-3 rounded-md border border-dashed border-border bg-card px-4 py-3 text-xs">
                <p className="font-semibold text-foreground">Series with no overall boundary</p>
                <ul className="mt-1 space-y-1 text-muted-foreground">
                  {gaps.map((gap) => (
                    <li key={gap.year}>
                      <span className="font-mono-num font-medium text-foreground">{gap.year}</span>:{" "}
                      {gap.note}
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
              <TrendChartSlot data={view} tier={tier} option={selectedOption} />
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
              examination series. Boundaries shift slightly each year in response to question paper
              demand and cohort performance, which is why the same raw mark can map to different
              grades across series.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Grade Explorer is an independent academic reference and is not endorsed by {board}.
              Figures are transcribed from official {board} publications; if you spot a discrepancy,{" "}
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
  );
}
