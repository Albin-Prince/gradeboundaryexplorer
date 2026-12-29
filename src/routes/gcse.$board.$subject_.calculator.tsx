import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import { boardTheme } from "@/lib/board-theme";
import { subjectLabel } from "@/lib/catalog";
import {
  isScienceCourse,
  scienceBoundaryData,
  scienceDefaultTier,
  scienceQueryTier,
  scienceTierGapNote,
} from "@/lib/science-tiers";
import { commonOptionLabels, defaultTier, optionLabels, sortedYears } from "@/lib/subjects";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { breadcrumbJsonLd, gcseCalculatorMeta, pageHead } from "@/lib/seo";

const COMMON_ROUTES = 10;

export const Route = createFileRoute("/gcse/$board/$subject_/calculator")({
  validateSearch: (search: Record<string, unknown>) => {
    const rawMark = search.mark;
    const mark =
      typeof rawMark === "number"
        ? rawMark
        : typeof rawMark === "string" && rawMark.trim() !== ""
          ? Number(rawMark)
          : undefined;
    return {
      tier: typeof search.tier === "string" ? search.tier : undefined,
      option: typeof search.option === "string" ? search.option : undefined,
      mark: Number.isFinite(mark) ? mark : undefined,
    };
  },
  loader: async ({ params }) => {
    const { resolveHub } = await import("@/lib/subjects");
    const resolved = resolveHub(params.board, params.subject);
    // A paper-only subject (Combined Science) has no boundaries to calculate with.
    if (!resolved || !resolved.data) throw notFound();
    return { board: resolved.board, subject: resolved.subject, data: resolved.data };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageHead({
        title: "GCSE grade boundaries by board and subject",
        description:
          "Browse AQA, Edexcel and OCR GCSE grade boundaries by board and subject, with every published series and a free mark-to-grade calculator.",
        path: "/gcse",
        jsonLd: breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "GCSE", path: "/gcse" },
        ]),
      });
    }
    const { board, subject } = loaderData;
    const name = subjectLabel(board, subject);
    const subjectPath = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
    const path = `${subjectPath}/calculator`;
    const meta = gcseCalculatorMeta({ board, name });
    return pageHead({
      ...meta,
      path,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "GCSE", path: "/gcse" },
        { name: board, path: `/gcse/${boardSlug(board)}` },
        { name, path: subjectPath },
        { name: "Grade calculator", path },
      ]),
    });
  },
  component: CalculatorPage,
});

function CalculatorPage() {
  const { board, subject, data } = Route.useLoaderData();
  const name = subjectLabel(board, subject);
  const theme = boardTheme(board);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const science = isScienceCourse(subject);
  const view = science ? scienceBoundaryData(data, subject) : data;
  const optionList = optionLabels(view);
  const selectedOption = search.option && view.options?.[search.option] ? search.option : undefined;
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
  const hasBoundaries = years.length > 0;
  const [lastMark, setLastMark] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (lastMark == null) return;
    const url = new URL(window.location.href);
    url.searchParams.set("mark", String(lastMark));
    url.searchParams.set("tier", tier);
    window.history.replaceState(null, "", url.toString());
  }, [lastMark, tier]);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to="/gcse/$board/$subject/"
              params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
              search={{ tier, option: selectedOption }}
              className="hover:text-primary"
            >
              {board} GCSE {name}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Calculator</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
              {board} GCSE
            </span>
            <span className="chip font-mono-num">{science ? tier : `${tier} tier`}</span>
          </div>

          <h1 className="mt-3">
            {board} GCSE {name} grade calculator
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Enter a raw mark or adjust the slider to determine the awarded grade and mark delta to
            the next threshold. Your mark is preserved in the page URL for sharing.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        {science && (
          <div className="card-panel px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Science tier
            </p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {view.tiers.map((option) => {
                const active = option === tier;
                return (
                  <Link
                    key={option}
                    to="/gcse/$board/$subject/calculator/"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{ tier: option, mark: search.mark, option: selectedOption }}
                    className={`btn btn-sm ${active ? "btn-primary" : "btn-outline"}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {option}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {optionList.length > 0 && (
          <div className="card-panel flex flex-wrap items-center gap-3 px-4 py-3">
            <label
              htmlFor="route"
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              Route / Option
            </label>
            <select
              id="route"
              value={selectedOption ?? ""}
              onChange={(event) => {
                const value = event.target.value;
                navigate({
                  to: "/gcse/$board/$subject/calculator/",
                  params: { board: boardSlug(board), subject: subjectSlug(subject) },
                  search: {
                    tier: value ? undefined : tier,
                    mark: search.mark,
                    option: value || undefined,
                  },
                });
              }}
              className="rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium outline-none focus:border-primary"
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
                ? "Showing the selected published route."
                : `This subject has ${optionList.length} published routes; the default is the route nearest the middle of the range.`}
            </p>
          </div>
        )}

        {science && !hasBoundaries ? (
          <div className="card-panel p-5 sm:p-6">
            <h2 className="font-serif-display text-lg font-semibold">
              No {tier} grade boundaries yet
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {scienceTierGapNote(tier, subject)} The calculator needs boundaries for this tier.
            </p>
          </div>
        ) : (
          <>
            <GradeCalculator
              qual="GCSE"
              data={view}
              tier={tier}
              option={selectedOption}
              initialMark={Number.isFinite(search.mark) ? search.mark : undefined}
              onMarkChange={(value) => setLastMark(value)}
            />

            <BoundariesTable
              qual="GCSE"
              board={board}
              data={view}
              tier={tier}
              option={selectedOption}
            />
          </>
        )}

        <p className="text-sm text-muted-foreground">
          <Link
            to="/gcse/$board/$subject/"
            params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
            search={{ tier, option: selectedOption }}
            className="link-accent"
          >
            ← Back to {name} boundaries &amp; papers
          </Link>
          {years.length > 0 ? ` · ${years.length} series` : ""}
        </p>
      </div>
    </div>
  );
}
