import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeftRight, ArrowRight, ExternalLink, Info } from "lucide-react";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import {
  ANCHOR_POINTS,
  COMPARISON_TABLE,
  GRADE_SCALE_SOURCES,
  NEW_GRADES,
  OLD_GRADES,
  compareGrade,
  type GradeDirection,
} from "@/lib/grade-converter-old-new";
import { InfoNote, ToolCard, ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/study-tools/grade-converter-old-new")({
  head: () =>
    pageHead({
      title: "Old to new GCSE grade converter: A*–G to 9–1",
      description:
        "Compare old GCSE A*–G grades with the new 9–1 grades using Ofqual's official comparable points and broad grade groups. Includes both directions and named official sources.",
      path: "/study-tools/grade-converter-old-new",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Old to new grade converter", path: "/study-tools/grade-converter-old-new" },
      ]),
    }),
  component: OldNewGradeConverterPage,
});

const directionButtonClass = (active: boolean) =>
  `inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
    active
      ? "border-violet-700 bg-violet-700 text-white"
      : "border-violet-200 bg-white text-violet-900 hover:border-violet-300 hover:bg-violet-50"
  }`;

const gradeButtonClass = (active: boolean) =>
  `grid min-h-11 min-w-0 place-items-center rounded-lg border px-2 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
    active
      ? "border-violet-700 bg-violet-700 text-white"
      : "border-violet-200 bg-white text-violet-950 hover:border-violet-400 hover:bg-violet-50"
  }`;

function OldNewGradeConverterPage() {
  const [direction, setDirection] = useState<GradeDirection>("old-to-new");
  const [oldGrade, setOldGrade] = useState("C");
  const [newGrade, setNewGrade] = useState("4");

  const selected = direction === "old-to-new" ? oldGrade : newGrade;
  const result = compareGrade(direction, selected);

  function switchDirection(next: GradeDirection) {
    setDirection(next);
  }

  return (
    <div>
      <ToolHero
        eyebrow="Old GCSE grades → 9–1"
        title="Old to new GCSE grade converter"
        lede="Compare an old A*–G GCSE grade with the 9–1 grades used in England since 2017. The scales are not directly interchangeable, so this tool shows Ofqual's official comparable points separately from the broad grade groups."
        current="Old to new grade converter"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <ToolSubnav current="old-new" />

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <ToolCard className="min-w-0">
            <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
              Choose a grade
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Pick a direction, then choose a grade. The result shows the broad replacement group
              and flags an official comparable point when one exists.
            </p>

            <div
              className="mt-4 flex flex-col gap-2 sm:flex-row"
              role="group"
              aria-label="Conversion direction"
            >
              <button
                type="button"
                aria-pressed={direction === "old-to-new"}
                onClick={() => switchDirection("old-to-new")}
                className={directionButtonClass(direction === "old-to-new")}
              >
                Old → new
                <span className="text-[11px] font-medium opacity-80">A*–G to 9–1</span>
              </button>
              <button
                type="button"
                aria-pressed={direction === "new-to-old"}
                onClick={() => switchDirection("new-to-old")}
                className={directionButtonClass(direction === "new-to-old")}
              >
                New → old
                <span className="text-[11px] font-medium opacity-80">9–1 to A*–G</span>
              </button>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
                {direction === "old-to-new" ? "Old GCSE grade" : "New GCSE grade"}
              </legend>
              <div className="grid grid-cols-5 gap-2">
                {(direction === "old-to-new" ? OLD_GRADES : NEW_GRADES).map((grade) => {
                  const active = selected === grade;
                  return (
                    <button
                      key={grade}
                      type="button"
                      aria-pressed={active}
                      aria-label={`${direction === "old-to-new" ? "Old" : "New"} grade ${grade}`}
                      onClick={() =>
                        direction === "old-to-new" ? setOldGrade(grade) : setNewGrade(grade)
                      }
                      className={gradeButtonClass(active)}
                    >
                      {grade}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-5">
              <InfoNote>
                <span className="inline-flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Grade 4 is the official comparable point for old C, grade 7 for old A, and grade
                    1 for old G. Grade 9 is a new top grade above old A*. These are comparisons, not
                    a formula for converting marks.
                  </span>
                </span>
              </InfoNote>
            </div>
          </ToolCard>

          <ToolCard className="min-w-0 border-violet-200 bg-violet-50/40">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
              Comparison result
            </p>
            {result ? (
              <div role="status" aria-live="polite" className="mt-2">
                <div className="flex flex-wrap items-center gap-2 font-serif-display text-2xl font-semibold text-violet-950 sm:text-3xl">
                  <span className="break-words">{result.inputLabel}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-violet-700" aria-hidden="true" />
                  <span className="break-words">{result.outputLabel}</span>
                </div>

                {result.anchor ? (
                  <div className="mt-4 rounded-xl border border-violet-300 bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
                      Official comparable point
                    </p>
                    <p className="mt-1 font-serif-display text-xl font-semibold text-violet-950">
                      {result.direction === "old-to-new"
                        ? `Grade ${result.anchor.newGrade} anchor for old grade ${result.anchor.oldGrade}`
                        : `Old grade ${result.anchor.oldGrade} anchor for new grade ${result.anchor.newGrade}`}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {result.anchor.text}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-violet-200 bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
                      Broad group only
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      No bottom-of-grade comparable point applies to this grade.
                    </p>
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-slate-700">{result.summary}</p>
                {result.anchorText ? (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {result.anchorText}
                  </p>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-2">
                  {result.outputGrades.map((grade) => (
                    <span
                      key={grade}
                      className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-bold ${
                        result.anchor &&
                        ((result.direction === "old-to-new" && grade === result.anchor.newGrade) ||
                          (result.direction === "new-to-old" && grade === result.anchor.oldGrade))
                          ? "border-violet-700 bg-violet-700 text-white"
                          : "border-violet-200 bg-white text-violet-950"
                      }`}
                    >
                      {grade}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  These are the grades in the broad replacement group. A highlighted chip is the
                  official comparable point, not a claim that every grade in the group is equal.
                </p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground" role="status">
                Choose a grade to compare.
              </p>
            )}
          </ToolCard>
        </div>

        <ToolCard className="mt-5 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                Full comparison
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Ofqual says the number scale is not directly equivalent to the old letter scale. Old
                A* and A were replaced by 9, 8 and 7; B and C by 6, 5 and 4; D, E, F and G by 3, 2
                and 1; U is unclassified on both scales.
              </p>
            </div>
            <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-800 sm:grid">
              <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-violet-200 text-[11px] uppercase tracking-wide text-muted-foreground">
                  <th scope="col" className="py-2 pr-3 font-bold">
                    Old grade
                  </th>
                  <th scope="col" className="py-2 pr-3 font-bold">
                    New grades in the same broad group
                  </th>
                  <th scope="col" className="py-2 font-bold">
                    Official comparable point
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_TABLE.map((row) => (
                  <tr key={row.oldGrade} className="border-b border-violet-100 last:border-0">
                    <th
                      scope="row"
                      className="py-3 pr-3 font-serif-display text-lg font-semibold text-violet-950"
                    >
                      {row.oldGrade}
                    </th>
                    <td className="py-3 pr-3 font-mono-num font-semibold text-violet-900">
                      {row.newLabel}
                    </td>
                    <td className="py-3 text-xs leading-relaxed text-slate-700">
                      {row.anchor ? (
                        <span>
                          <strong className="font-semibold text-violet-900">
                            {row.anchor.newGrade} / {row.anchor.oldGrade}:
                          </strong>{" "}
                          {row.anchor.text}
                        </span>
                      ) : (
                        row.note
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {ANCHOR_POINTS.map((point) => (
              <div
                key={point.newGrade}
                className="rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-2.5 text-xs leading-relaxed text-violet-950"
              >
                <strong className="font-semibold">
                  {point.newGrade} / {point.oldGrade}
                </strong>
                : {point.text}
              </div>
            ))}
          </div>
        </ToolCard>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <ToolCard className="min-w-0">
            <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
              How to use this comparison
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-semibold text-foreground">
                  Do not treat it as a direct conversion.
                </strong>{" "}
                The 9–1 scale has nine grades compared with eight old grades, and the content and
                assessment changed when GCSEs were reformed. A grade is a position on a scale, not a
                fixed percentage that can be translated from one system to the other.
              </p>
              <p>
                <strong className="font-semibold text-foreground">
                  Use the headline anchors for requirements.
                </strong>{" "}
                If a school, sixth form, university or employer used to ask for at least a grade C,
                Ofqual says the equivalent requirement is at least grade 4. Likewise, grade 7 is the
                anchor for old A and grade 1 for old G. Many providers also describe grade 5 as a
                strong pass, above the old C anchor, so check the exact wording of each entry
                requirement.
              </p>
              <p>
                <strong className="font-semibold text-foreground">England only.</strong> GCSEs in
                Wales and Northern Ireland use different grading arrangements. This comparison is
                for GCSEs in England graded on the 9–1 scale from 2017.
              </p>
            </div>
          </ToolCard>

          <ToolCard className="min-w-0">
            <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
              Official sources
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              The comparison above uses published guidance from Ofqual, with Pearson Edexcel board
              guidance repeating the key alignment points. Source names are listed here, with links
              to the original pages.
            </p>
            <ul className="mt-3 space-y-3">
              {GRADE_SCALE_SOURCES.map((source) => (
                <li key={source.id} className="rounded-lg border border-violet-100 bg-white p-3.5">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 text-sm font-semibold text-violet-800 hover:text-violet-950 hover:underline"
                  >
                    <span>
                      {source.publisher} — {source.name}
                    </span>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    {source.date}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{source.note}</p>
                </li>
              ))}
            </ul>
          </ToolCard>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          This tool compares grades only. For grade boundaries and minimum marks in a specific
          subject and series, use the{" "}
          <a
            href="/study-tools/grade-converter/"
            className="font-semibold text-violet-800 hover:underline"
          >
            old ↔ new grade boundary converter
          </a>{" "}
          or the{" "}
          <a
            href="/study-tools/boundary-lookup/"
            className="font-semibold text-violet-800 hover:underline"
          >
            grade boundary lookup
          </a>
          .
        </p>
      </div>
    </div>
  );
}
