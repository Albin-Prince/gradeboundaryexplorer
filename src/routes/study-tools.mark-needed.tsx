import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { gradesFor } from "@/lib/grade-utils";
import { boundaryRowsForYear, markNeededForGrade, seriesMax } from "@/lib/study-tools";
import { GradeTargetAnswer } from "@/components/study-tools/GradeTargetAnswer";
import {
  SelectField,
  SubjectControls,
  useSubjectSelection,
} from "@/components/study-tools/SubjectControls";
import { BoundaryTable } from "@/components/study-tools/BoundaryTable";
import { InfoNote, ToolCard, ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/study-tools/mark-needed")({
  head: () =>
    pageHead({
      title: "What mark do I need for grade X?",
      description:
        "Reverse grade calculator: choose your board, subject, tier, series and target grade to see the exact minimum mark you need, taken straight from the official grade boundaries.",
      path: "/study-tools/mark-needed",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "What mark do I need?", path: "/study-tools/mark-needed" },
      ]),
    }),
  component: MarkNeededPage,
});

function MarkNeededPage() {
  const selection = useSubjectSelection();
  const { state, resolved, name, theme } = selection;
  const [yearState, setYearState] = useState<number | null>(null);
  const [gradeState, setGradeState] = useState<string>("");
  const [currentMark, setCurrentMark] = useState<number | "">("");
  const year =
    yearState != null && resolved.years.includes(yearState)
      ? yearState
      : (resolved.years[0] ?? null);
  const allGrades = gradesFor(state.qual);
  const boundaries =
    year != null && resolved.source ? (resolved.source.years?.[String(year)] ?? {}) : {};
  const availableGrades = allGrades.filter((grade) => boundaries[grade] != null);
  const preferredGrade = state.qual === "GCSE" ? "7" : "A";
  const grade = availableGrades.includes(gradeState)
    ? gradeState
    : availableGrades.includes(preferredGrade)
      ? preferredGrade
      : (availableGrades[0] ?? "");
  const needed =
    resolved.source && year != null && grade
      ? markNeededForGrade(resolved.source, year, grade)
      : null;
  const rows =
    resolved.source && year != null ? boundaryRowsForYear(resolved.source, year, allGrades) : [];
  const routeLabel = resolved.selectedOption
    ? `Route ${resolved.selectedOption}`
    : resolved.effectiveTier;
  const calculatorPath =
    state.qual === "GCSE"
      ? `/gcse/${boardSlug(state.board)}/${subjectSlug(state.subject)}/calculator/`
      : "/predictor/";

  return (
    <div>
      <ToolHero
        eyebrow="Reverse calculator"
        title="What mark do I need for grade X?"
        lede="Pick the grade you are aiming for and the series you are sitting. This reverse calculator shows the exact minimum mark and percentage from the official grade boundaries."
        current="What mark do I need?"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <ToolSubnav current="mark-needed" />

        <ToolCard className="mt-6">
          <SubjectControls selection={selection} />
          <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 lg:grid-cols-3">
            <SelectField
              label="Series (year)"
              value={year != null ? String(year) : ""}
              onChange={(value) => setYearState(Number(value))}
              options={resolved.years.map((item) => ({ value: String(item), label: String(item) }))}
              placeholder={resolved.years.length === 0 ? "No published series" : undefined}
              disabled={resolved.years.length === 0}
            />
            <SelectField
              label="Target grade"
              value={grade}
              onChange={setGradeState}
              options={availableGrades}
              placeholder={availableGrades.length === 0 ? "No grades awarded" : undefined}
              disabled={availableGrades.length === 0}
            />
            <div className="flex flex-wrap items-center gap-2 self-end pb-2 text-xs text-muted-foreground sm:col-span-3 lg:col-span-1">
              <span className={`rounded border px-1.5 py-0.5 font-semibold ${theme.badge}`}>
                {state.board}
              </span>
              <span className="font-medium text-foreground">{name}</span>
              <span aria-hidden="true">·</span>
              <span>{routeLabel || "—"}</span>
            </div>
          </div>
        </ToolCard>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          {resolved.source && year != null ? (
            <GradeTargetAnswer
              className="flex flex-col justify-center border-violet-200 bg-violet-50/50"
              board={state.board}
              qual={state.qual}
              name={name}
              tierLabel={routeLabel}
              year={year}
              maxMark={needed?.maxMark ?? seriesMax(resolved.source, year)}
              gradeOrder={allGrades}
              boundaries={boundaries}
              targetGrade={grade}
              onTargetGradeChange={setGradeState}
              currentMark={currentMark === "" ? null : currentMark}
              onCurrentMarkChange={setCurrentMark}
              markLabel="Your mock mark (optional)"
              markNote={
                availableGrades.length > 0
                  ? `Enter a mark out of ${needed?.maxMark ?? seriesMax(resolved.source, year)} to see exactly how many marks and percentage points separate you from Grade ${grade || "X"}.`
                  : undefined
              }
              showTargetSelect={false}
            />
          ) : (
            <ToolCard className="flex flex-col justify-center border-violet-200 bg-violet-50/50">
              <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                No boundary for that combination
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                This subject or tier has no published boundary rows in the archive yet.
              </p>
            </ToolCard>
          )}

          <ToolCard>
            <h2 className="font-serif-display text-xl font-semibold text-violet-950">
              {year != null ? `${year} boundaries in full` : "Grade boundaries"}
            </h2>
            <div className="mt-3">
              <BoundaryTable
                rows={rows}
                highlightGrade={grade || undefined}
                caption={
                  year != null
                    ? `Target grade ${grade || "—"} highlighted. Marks are raw marks out of the series total.`
                    : undefined
                }
              />
            </div>
          </ToolCard>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={calculatorPath} className="btn btn-primary btn-sm">
            {state.qual === "GCSE" ? "Turn a mark into a grade" : "Open the grade calculator"}
          </a>
          <a
            href="/study-tools/boundary-lookup/"
            className="text-sm font-semibold text-violet-800 hover:text-violet-950 hover:underline"
          >
            Look up all boundaries for a series →
          </a>
        </div>

        <div className="mt-5">
          <InfoNote>
            The reverse calculator reads the same published boundary rows as the grade calculator
            and boundary lookup: the answer is the exact minimum mark for your chosen grade, tier,
            route and series, not an estimate.
          </InfoNote>
        </div>
      </div>
    </div>
  );
}
