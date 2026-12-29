import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { gradesFor } from "@/lib/grade-utils";
import { boundaryRowsForYear } from "@/lib/study-tools";
import {
  SelectField,
  SubjectControls,
  useSubjectSelection,
} from "@/components/study-tools/SubjectControls";
import { BoundaryTable } from "@/components/study-tools/BoundaryTable";
import { InfoNote, ToolCard, ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/study-tools/boundary-lookup")({
  head: () =>
    pageHead({
      title: "GCSE & A-Level grade boundary lookup",
      description:
        "Look up the minimum mark for every grade in any published GCSE or A-Level series. Choose qualification, board, subject, tier and year to see the official grade boundaries.",
      path: "/study-tools/boundary-lookup",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Boundary lookup", path: "/study-tools/boundary-lookup" },
      ]),
    }),
  component: BoundaryLookupPage,
});

function BoundaryLookupPage() {
  const selection = useSubjectSelection();
  const { state, resolved, name, theme } = selection;
  const [yearState, setYearState] = useState<number | null>(null);
  const year =
    yearState != null && resolved.years.includes(yearState)
      ? yearState
      : resolved.years[0] ?? null;
  const grades = gradesFor(state.qual);
  const rows =
    resolved.source && year != null
      ? boundaryRowsForYear(resolved.source, year, grades)
      : [];
  const subjectPath =
    state.qual === "GCSE"
      ? `/gcse/${boardSlug(state.board)}/${subjectSlug(state.subject)}/`
      : `/explorer/?${new URLSearchParams({
          qual: "A-Level",
          board: state.board,
          subject: state.subject,
        }).toString()}`;
  const routeLabel = resolved.selectedOption
    ? `Route ${resolved.selectedOption}`
    : resolved.routeTier && !resolved.tiers.includes(resolved.routeTier)
      ? resolved.effectiveTier
      : resolved.effectiveTier;

  return (
    <div>
      <ToolHero
        eyebrow="Boundary lookup"
        title="Grade boundary lookup"
        lede="Choose a board, subject and series to see the minimum mark for every grade, exactly as the official boundary table records it."
        current="Boundary lookup"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <ToolSubnav current="lookup" />

        <ToolCard className="mt-6">
          <SubjectControls selection={selection} />
          <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 lg:grid-cols-3">
            <SelectField
              label="Series (year)"
              value={year != null ? String(year) : ""}
              onChange={(value) => setYearState(Number(value))}
              options={resolved.years.map((item) => ({
                value: String(item),
                label: String(item),
              }))}
              placeholder={resolved.years.length === 0 ? "No published series" : undefined}
              disabled={resolved.years.length === 0}
            />
            <div className="flex flex-wrap items-center gap-2 self-end pb-2 text-xs text-muted-foreground sm:col-span-2">
              <span className={`rounded border px-1.5 py-0.5 font-semibold ${theme.badge}`}>
                {state.board}
              </span>
              <span className="font-medium text-foreground">{name}</span>
              <span aria-hidden="true">·</span>
              <span>{state.qual}</span>
              {routeLabel ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{routeLabel}</span>
                </>
              ) : null}
            </div>
          </div>
        </ToolCard>

        <ToolCard className="mt-5">
          {resolved.source && year != null ? (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-violet-100 pb-3">
                <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                  {name} · {year} grade boundaries
                </h2>
                <span className="text-xs font-medium text-muted-foreground">
                  {state.board} {state.qual} · {routeLabel || resolved.effectiveTier}
                </span>
              </div>
              <div className="mt-4">
                <BoundaryTable
                  rows={rows}
                  caption={`Minimum raw marks for each grade in ${year}. Percentages use that series' own total.`}
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
                <a
                  href={subjectPath}
                  className="text-sm font-semibold text-violet-800 hover:text-violet-950 hover:underline"
                >
                  {state.qual === "GCSE"
                    ? "Open full subject page →"
                    : "Open in boundary explorer →"}
                </a>
                <a
                  href="/study-tools/mark-needed/"
                  className="text-sm font-semibold text-violet-800 hover:text-violet-950 hover:underline"
                >
                  What mark do I need for a grade? →
                </a>
              </div>
            </>
          ) : (
            <div>
              <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                No grade boundaries for this selection
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                This subject or tier has no published boundary rows in the archive yet. Try another
                tier, route or subject from the lists above.
              </p>
            </div>
          )}
        </ToolCard>

        <div className="mt-5">
          <InfoNote>
            Boundaries are shown exactly as published by the exam boards for each series. When a
            series was marked out of a different total, the percentage uses that series&rsquo; own
            total. Always check the official board document before making decisions.
          </InfoNote>
        </div>
      </div>
    </div>
  );
}
