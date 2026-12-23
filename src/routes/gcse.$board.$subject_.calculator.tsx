import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import { subjectLabel } from "@/lib/catalog";
import { commonOptionLabels, defaultTier, optionLabels, sortedYears } from "@/lib/subjects";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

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
    if (!loaderData) return { meta: [{ title: "Grade calculator | Grade Explorer" }] };
    const { board, subject } = loaderData;
    const name = subjectLabel(board, subject);
    const title = `${board} GCSE ${name} grade calculator | Grade Explorer`;
    const description = `Enter your ${board} GCSE ${name} mock mark and see which grade it would have earned, plus the marks needed for the next grade.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: CalculatorPage,
});

function CalculatorPage() {
  const { board, subject, data } = Route.useLoaderData();
  const name = subjectLabel(board, subject);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const optionList = optionLabels(data);
  const selectedOption = search.option && data.options?.[search.option] ? search.option : undefined;
  const routeTier = selectedOption ? data.options?.[selectedOption]?.tier : undefined;
  const tier =
    routeTier ??
    (search.tier && data.tiers.includes(search.tier) ? search.tier : defaultTier(data));
  const years = sortedYears(data, tier, selectedOption);
  const [lastMark, setLastMark] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (lastMark == null) return;
    const url = new URL(window.location.href);
    url.searchParams.set("mark", String(lastMark));
    url.searchParams.set("tier", tier);
    window.history.replaceState(null, "", url.toString());
  }, [lastMark, tier]);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <span aria-hidden="true"> / </span>
        <Link
          to="/gcse/$board/$subject"
          params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
          search={{ tier, option: selectedOption }}
          className="hover:underline"
        >
          {board} GCSE {name}
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-foreground">Calculator</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        {board} GCSE {name} grade calculator
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Enter a mark to see the grade, or use the slider. The result updates live and the link keeps
        your mark.
      </p>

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
                to: "/gcse/$board/$subject/calculator",
                params: { board: boardSlug(board), subject: subjectSlug(subject) },
                search: {
                  tier: value ? undefined : tier,
                  mark: search.mark,
                  option: value || undefined,
                },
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
        </div>
      )}

      <div className="mt-6">
        <GradeCalculator
          qual="GCSE"
          data={data}
          tier={tier}
          option={selectedOption}
          initialMark={Number.isFinite(search.mark) ? search.mark : undefined}
          onMarkChange={(value) => setLastMark(value)}
        />
      </div>

      <div className="mt-6">
        <BoundariesTable
          qual="GCSE"
          board={board}
          data={data}
          tier={tier}
          option={selectedOption}
        />
      </div>

      <p className="mt-6 text-sm">
        <Link
          to="/gcse/$board/$subject"
          params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
          search={{ tier, option: selectedOption }}
          className="text-primary hover:underline"
        >
          Back to all {name} boundaries
        </Link>
        {years.length > 0 ? ` · ${years.length} series` : ""}
      </p>
    </main>
  );
}
