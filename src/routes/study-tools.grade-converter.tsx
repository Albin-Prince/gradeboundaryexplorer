import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { gradesFor } from "@/lib/grade-utils";
import { convertGradeBetweenSeries, gradeComparisonTable } from "@/lib/study-tools";
import {
  SelectField,
  SubjectControls,
  useSubjectSelection,
} from "@/components/study-tools/SubjectControls";
import { GradeBadge, pctLabel } from "@/components/study-tools/BoundaryTable";
import { InfoNote, ToolCard, ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/study-tools/grade-converter")({
  head: () =>
    pageHead({
      title: "Old and new grade boundary converter",
      description:
        "Convert a GCSE 9-1 or A-Level grade between an older series and the newest series. See the minimum mark each grade needed in both years and what an old mark would earn today.",
      path: "/study-tools/grade-converter",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Old and new grade converter", path: "/study-tools/grade-converter" },
      ]),
    }),
  component: GradeConverterPage,
});

function GradeConverterPage() {
  const selection = useSubjectSelection();
  const { state, resolved, name, theme } = selection;
  const [fromState, setFromState] = useState<number | null>(null);
  const [toState, setToState] = useState<number | null>(null);
  const [gradeState, setGradeState] = useState<string>("");
  const years = resolved.years;
  const fromYear =
    fromState != null && years.includes(fromState)
      ? fromState
      : years.length > 0
        ? years[years.length - 1]
        : null;
  const toYear = toState != null && years.includes(toState) ? toState : (years[0] ?? null);
  const fromBoundaries =
    fromYear != null && resolved.source ? (resolved.source.years?.[String(fromYear)] ?? {}) : {};
  const fromGrades = gradesFor(state.qual).filter((grade) => fromBoundaries[grade] != null);
  const preferredGrade = state.qual === "GCSE" ? "7" : "A";
  const grade = fromGrades.includes(gradeState)
    ? gradeState
    : fromGrades.includes(preferredGrade)
      ? preferredGrade
      : (fromGrades[0] ?? "");

  const conversion =
    resolved.source && fromYear != null && toYear != null && grade
      ? convertGradeBetweenSeries({
          qual: state.qual,
          grade,
          fromYear,
          toYear,
          years: resolved.source.years,
          maxMark: resolved.source.maxMark,
          yearMax: resolved.source.yearMax,
        })
      : null;
  const table =
    resolved.source && fromYear != null && toYear != null
      ? gradeComparisonTable({
          qual: state.qual,
          grades: gradesFor(state.qual),
          fromYear,
          toYear,
          years: resolved.source.years,
          maxMark: resolved.source.maxMark,
          yearMax: resolved.source.yearMax,
        })
      : [];
  const routeLabel = resolved.selectedOption
    ? `Route ${resolved.selectedOption}`
    : resolved.effectiveTier;
  const hasTwoSeries = fromYear != null && toYear != null;

  return (
    <div>
      <ToolHero
        eyebrow="Old ↔ new"
        title="Old ↔ new grade converter"
        lede="Compare what each 9–1 grade (or A*–E grade at A-Level) needed in an older series with the newest series, using the site's published grade boundaries. You can also see what an old mark would earn in the new series."
        current="Old ↔ new grade converter"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <ToolSubnav current="converter" />

        <ToolCard className="mt-6">
          <SubjectControls selection={selection} />
          <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 lg:grid-cols-4">
            <SelectField
              label="Old series"
              value={fromYear != null ? String(fromYear) : ""}
              onChange={(value) => setFromState(Number(value))}
              options={years.map((item) => ({ value: String(item), label: String(item) }))}
              placeholder={years.length === 0 ? "No published series" : undefined}
              disabled={years.length === 0}
            />
            <SelectField
              label="New series"
              value={toYear != null ? String(toYear) : ""}
              onChange={(value) => setToState(Number(value))}
              options={years.map((item) => ({ value: String(item), label: String(item) }))}
              placeholder={years.length === 0 ? "No published series" : undefined}
              disabled={years.length === 0}
            />
            <SelectField
              label={state.qual === "GCSE" ? "Grade (9–1)" : "Grade (A*–E)"}
              value={grade}
              onChange={setGradeState}
              options={fromGrades}
              placeholder={fromGrades.length === 0 ? "No grades awarded" : undefined}
              disabled={fromGrades.length === 0}
            />
            <div className="flex flex-wrap items-center gap-2 self-end pb-2 text-xs text-muted-foreground">
              <span className={`rounded border px-1.5 py-0.5 font-semibold ${theme.badge}`}>
                {state.board}
              </span>
              <span className="font-medium text-foreground">{name}</span>
              <span aria-hidden="true">·</span>
              <span>{routeLabel || "—"}</span>
            </div>
          </div>
        </ToolCard>

        {!hasTwoSeries ? (
          <ToolCard className="mt-5">
            <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
              No two series to compare yet
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              This subject, tier or route has fewer than two published series in the boundary
              archive, so there is no old-to-new comparison to make. Try another subject, tier or
              route.
            </p>
          </ToolCard>
        ) : conversion && conversion.from && conversion.equivalent ? (
          <>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <ToolCard className="border-violet-200 bg-violet-50/40">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
                  Old series · {fromYear}
                </p>
                <p className="mt-2 flex items-center gap-2 font-serif-display text-lg font-semibold text-violet-950">
                  Grade <GradeBadge grade={grade} className="h-8 min-w-8 text-sm" /> needed
                </p>
                <p className="mt-2 font-serif-display text-4xl font-semibold text-violet-950">
                  <span className="font-mono-num">{conversion.from.mark}</span>
                  <span className="font-mono-num text-lg font-medium text-slate-500">
                    {" "}
                    / {conversion.from.maxMark}
                  </span>
                </p>
                <p className="mt-1 text-sm font-semibold text-violet-800">
                  {pctLabel(conversion.from.pct)} of the total
                </p>
              </ToolCard>

              <ToolCard className="border-violet-300 bg-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
                  New series · {toYear}
                </p>
                <p className="mt-2 flex items-center gap-2 font-serif-display text-lg font-semibold text-violet-950">
                  Grade <GradeBadge grade={grade} className="h-8 min-w-8 text-sm" /> needs
                </p>
                <p className="mt-2 font-serif-display text-4xl font-semibold text-violet-950">
                  <span className="font-mono-num">{conversion.equivalent.mark}</span>
                  <span className="font-mono-num text-lg font-medium text-slate-500">
                    {" "}
                    / {conversion.equivalent.maxMark}
                  </span>
                </p>
                <p className="mt-1 text-sm font-semibold text-violet-800">
                  {pctLabel(conversion.equivalent.pct)} of the total
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {conversion.equivalent.mark != null && conversion.from.mark != null
                    ? `${Math.abs(conversion.equivalent.mark - conversion.from.mark)} mark${
                        Math.abs(conversion.equivalent.mark - conversion.from.mark) === 1 ? "" : "s"
                      } ${conversion.equivalent.mark > conversion.from.mark ? "more" : conversion.equivalent.mark < conversion.from.mark ? "fewer" : "the same"} than in ${fromYear}.`
                    : ""}
                </p>
              </ToolCard>

              <ToolCard className="border-violet-200 bg-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
                  Old mark in the new series
                </p>
                {conversion.markInToSeries && conversion.from.mark != null ? (
                  <>
                    <p className="mt-2 font-serif-display text-lg font-semibold text-violet-950">
                      {conversion.from.mark} / {conversion.from.maxMark} in {fromYear} would earn
                    </p>
                    <p className="mt-2 flex items-center gap-2 font-serif-display text-3xl font-semibold text-violet-950">
                      Grade{" "}
                      <GradeBadge
                        grade={conversion.markInToSeries.grade}
                        className="h-9 min-w-9 text-base"
                      />
                    </p>
                    <p className="mt-1 text-sm font-semibold text-violet-800">
                      in {toYear}
                      {conversion.markInToSeries.converted
                        ? ` · scaled to ${conversion.markInToSeries.mark} / ${conversion.markInToSeries.maxMark}`
                        : ""}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {conversion.equivalent.mark != null && conversion.from.mark != null
                        ? `Grade ${grade} in ${toYear} needed ${conversion.equivalent.mark} marks, so this mark ${
                            conversion.from.mark >= conversion.equivalent.mark ? "clears" : "misses"
                          } the grade ${grade} boundary.`
                        : ""}
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">
                    That grade does not appear in the {fromYear} boundaries.
                  </p>
                )}
              </ToolCard>
            </div>

            <ToolCard className="mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-violet-100 pb-3">
                <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                  Every grade, {fromYear} vs {toYear}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {state.board} {state.qual} {name} · {routeLabel}
                </span>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-violet-100 text-[11px] font-bold uppercase tracking-wider text-violet-700">
                      <th scope="col" className="py-2 pr-3">
                        Grade
                      </th>
                      <th scope="col" className="py-2 pr-3">
                        {fromYear} old series
                      </th>
                      <th scope="col" className="py-2 pr-3">
                        {toYear} new series
                      </th>
                      <th scope="col" className="py-2">
                        Change
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {table.map((row) => (
                      <tr
                        key={row.grade}
                        className={`border-b border-slate-100 last:border-b-0 ${
                          row.grade === grade ? "bg-violet-50" : ""
                        }`}
                      >
                        <td className="py-2 pr-3">
                          <GradeBadge grade={row.grade} />
                        </td>
                        <td className="font-mono-num py-2 pr-3 text-slate-800">
                          {row.fromMark == null ? (
                            <span className="text-xs text-slate-500">Not awarded</span>
                          ) : (
                            <>
                              {row.fromMark}{" "}
                              <span className="text-xs text-slate-500">
                                ({pctLabel(row.fromPct)})
                              </span>
                            </>
                          )}
                        </td>
                        <td className="font-mono-num py-2 pr-3 text-slate-800">
                          {row.toMark == null ? (
                            <span className="text-xs text-slate-500">Not awarded</span>
                          ) : (
                            <>
                              {row.toMark}{" "}
                              <span className="text-xs text-slate-500">
                                ({pctLabel(row.toPct)})
                              </span>
                            </>
                          )}
                        </td>
                        <td className="font-mono-num py-2 text-slate-700">
                          {row.delta == null
                            ? "—"
                            : row.delta > 0
                              ? `+${row.delta}`
                              : String(row.delta)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ToolCard>
          </>
        ) : (
          <ToolCard className="mt-5">
            <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
              Grade {grade || "—"} is not available in both series
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {fromYear != null
                ? `Grade ${grade || "—"} was not awarded in ${fromYear} for this selection. Choose another grade, series or tier.`
                : "Choose an old and new series to compare."}
            </p>
          </ToolCard>
        )}

        <div className="mt-5">
          <InfoNote>
            How this works: the converter reads the site&rsquo;s official boundary archive and maps
            the same 9–1 grade (or A*–E grade at A-Level) between an older series and a newer one.
            When a series was marked out of a different total, marks are scaled proportionally, just
            like the grade calculator. The site does not hold legacy A*–G letter-grade boundary
            data, so this tool converts between old and new series on the current scale.
          </InfoNote>
        </div>
      </div>
    </div>
  );
}
