import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BoundariesTable } from "@/components/hub/BoundariesTable";
import { GradeCalculator } from "@/components/hub/GradeCalculator";
import { boardSlug, defaultTier, resolveHub, sortedYears, subjectSlug } from "@/lib/subjects";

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
      mark: Number.isFinite(mark) ? mark : undefined,
    };
  },
  loader: ({ params }) => {
    const resolved = resolveHub(params.board, params.subject);
    if (!resolved) throw notFound();
    return resolved;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Grade calculator | Grade Explorer" }] };
    const { board, subject } = loaderData;
    const title = `${board} GCSE ${subject} grade calculator | Grade Explorer`;
    const description = `Enter your ${board} GCSE ${subject} mock mark and see which grade it would have earned, plus the marks needed for the next grade.`;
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
  const search = Route.useSearch();
  const tier = search.tier && data.tiers.includes(search.tier) ? search.tier : defaultTier(data);
  const years = sortedYears(data, tier);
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
        <Link to="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link
          to="/gcse/$board/$subject"
          params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
          search={{ tier }}
          className="hover:underline"
        >
          {board} GCSE {subject}
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-foreground">Calculator</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        {board} GCSE {subject} grade calculator
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Enter a mark to see the grade, or use the slider. The result updates live and the link keeps your mark.
      </p>

      <div className="mt-6">
        <GradeCalculator
          qual="GCSE"
          data={data}
          tier={tier}
          initialMark={Number.isFinite(search.mark) ? search.mark : undefined}
          onMarkChange={(value) => setLastMark(value)}
        />
      </div>

      <div className="mt-6">
        <BoundariesTable qual="GCSE" data={data} tier={tier} />
      </div>

      <p className="mt-6 text-sm">
        <Link
          to="/gcse/$board/$subject"
          params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
          search={{ tier }}
          className="text-primary hover:underline"
        >
          Back to all {subject} boundaries
        </Link>
        {years.length > 0 ? ` · ${years.length} series` : ""}
      </p>
    </main>
  );
}
