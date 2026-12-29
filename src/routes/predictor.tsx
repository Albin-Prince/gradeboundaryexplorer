import { createFileRoute, Link } from "@tanstack/react-router";
import { useId, useMemo, useRef, useState } from "react";
import { Info } from "lucide-react";

import { boardTheme } from "@/lib/board-theme";
import { GradeTargetAnswer } from "@/components/study-tools/GradeTargetAnswer";
import { availableGrades, suggestTargetGrade } from "@/lib/grade-answer";
import { subjectLabel } from "@/lib/catalog";
import { GCSE_LATEST_YEAR } from "@/lib/gcse-years";
import {
  DATA,
  GRADE_COLORS,
  PREDICTION_YEAR,
  clampMark,
  gradeForMark,
  gradesFor,
  predict,
  rescaleYears,
} from "@/lib/grade-utils";
import {
  isGcseScience,
  scienceDefaultTier,
  scienceTierGapNote,
  scienceTiersWithData,
  tierBoundaryData,
} from "@/lib/science-tiers";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { boundarySource, defaultTier, optionLabels } from "@/lib/subjects";

export const Route = createFileRoute("/predictor")({
  head: () =>
    pageHead({
      title: "GCSE & A-Level grade calculator: mark to grade",
      description: `Enter your raw mock mark and see what grade it would have achieved in published AQA, Edexcel and OCR GCSE and A-Level series, plus a ${PREDICTION_YEAR} projection.`,
      path: "/predictor",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Grade calculator", path: "/predictor" },
      ]),
    }),
  component: Predictor,
});

type Row = {
  year: string;
  grade: string;
  boundary: number | null;
  seriesMax: number;
  pct: number;
  color: string;
  converted: number | null;
};

function Predictor() {
  const [qual, setQual] = useState("GCSE");
  const [board, setBoard] = useState("AQA");
  const [subject, setSubject] = useState("Mathematics");
  const [tier, setTier] = useState("Higher");
  const [option, setOption] = useState("");
  const [mark, setMark] = useState<number | "">(142);
  const [targetGrade, setTargetGrade] = useState("");
  const markInputRef = useRef<HTMLInputElement>(null);
  const exampleBoundaries = DATA.GCSE?.AQA?.Mathematics?.years?.Higher?.[GCSE_LATEST_YEAR] ?? {};
  const exampleGrade = gradeForMark(142, exampleBoundaries, "GCSE");
  const [isExample, setIsExample] = useState(true);

  const loadExample = () => {
    setQual("GCSE");
    setBoard("AQA");
    setSubject("Mathematics");
    setTier("Higher");
    setOption("");
    setMark(142);
    setTargetGrade("");
    setIsExample(true);
  };

  const startBlank = () => {
    setQual("");
    setBoard("");
    setSubject("");
    setTier("");
    setOption("");
    setMark("");
    setTargetGrade("");
    setIsExample(false);
  };

  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const science = isGcseScience(qual, subject);
  const view = tierBoundaryData(qual, subject, subjData);
  const tiers = view ? view.tiers : [];
  const routes = subjData ? optionLabels(subjData) : [];
  const selectedOption = option && subjData?.options?.[option] ? option : "";
  const routeTier = selectedOption ? view?.options?.[selectedOption]?.tier : undefined;
  const effectiveTier = routeTier || tier || (tiers.length === 1 ? tiers[0] : "");
  const source =
    view && effectiveTier ? boundarySource(view, effectiveTier, selectedOption || undefined) : null;
  const yearsData = source?.years ?? null;
  const maxMark = source?.maxMark ?? 0;
  const hasBoundaries = Boolean(yearsData && Object.keys(yearsData).length > 0);
  const scienceGap = Boolean(science && view && effectiveTier && !hasBoundaries);
  const tiersWithData = science && view ? scienceTiersWithData(view) : [];
  const name = qual === "GCSE" && board && subject ? subjectLabel(board, subject) : subject;
  const subjectOptions = Object.fromEntries(
    subjects.map((item) => [item, qual === "GCSE" ? subjectLabel(board, item) : item]),
  );
  const yearMax = source?.yearMax;
  const enteredMark =
    mark === "" ? null : clampMark(Number(mark), maxMark > 0 ? maxMark : Number(mark));

  const rows = useMemo<Row[]>(() => {
    if (!hasBoundaries || !yearsData || enteredMark === null || !qual) return [];
    const years = Object.keys(yearsData)
      .map(Number)
      .sort((a, b) => a - b);

    const rowFor = (
      label: string,
      boundaries: Record<string, number | null>,
      seriesMax: number,
    ): Row => {
      const comparable =
        seriesMax > 0 && maxMark > 0
          ? Math.round((enteredMark / maxMark) * seriesMax)
          : enteredMark;
      const grade = gradeForMark(comparable, boundaries, qual);
      const boundary = boundaries[grade] ?? null;
      return {
        year: label,
        grade,
        boundary,
        seriesMax,
        pct: boundary != null && seriesMax > 0 ? (boundary / seriesMax) * 100 : 0,
        color: GRADE_COLORS[grade] || "#475569",
        converted: seriesMax !== maxMark ? comparable : null,
      };
    };

    const out = years.map((y) =>
      rowFor(String(y), yearsData[String(y)] ?? {}, Number(yearMax?.[String(y)] ?? maxMark)),
    );
    const pred = predict(rescaleYears(yearsData, maxMark, yearMax), { maxMark });
    if (pred) out.push(rowFor(`${PREDICTION_YEAR}*`, pred, maxMark));
    return out;
  }, [hasBoundaries, yearsData, enteredMark, qual, maxMark, yearMax]);

  const rescaled = rows.filter((row) => row.converted !== null);
  const yourPct =
    maxMark > 0 && enteredMark !== null ? Math.min(100, (enteredMark / maxMark) * 100) : 0;
  const publishedRows = rows.filter((row) => !row.year.endsWith("*"));
  const latestRow = publishedRows[publishedRows.length - 1];
  const latest = latestRow?.grade ?? null;
  const order = gradesFor(qual || "GCSE");
  const rankOf = (grade: string) => {
    const index = order.indexOf(grade);
    return index === -1 ? order.length : index;
  };
  const best = publishedRows.reduce<string | null>(
    (top, row) => (top === null || rankOf(row.grade) < rankOf(top) ? row.grade : top),
    null,
  );

  // Target-grade answer on the latest published series.
  const publishedYearNumbers = useMemo(
    () =>
      yearsData
        ? Object.keys(yearsData)
            .map(Number)
            .sort((a, b) => a - b)
        : [],
    [yearsData],
  );
  const latestPublishedYear = publishedYearNumbers[publishedYearNumbers.length - 1] ?? null;
  const latestPublishedBounds =
    latestPublishedYear != null ? (yearsData?.[String(latestPublishedYear)] ?? {}) : {};
  const latestPublishedMax =
    latestPublishedYear != null
      ? Number(yearMax?.[String(latestPublishedYear)] ?? maxMark)
      : maxMark;
  const targetAvailable = availableGrades(order, latestPublishedBounds);
  const resolvedTargetGrade = targetAvailable.includes(targetGrade)
    ? targetGrade
    : suggestTargetGrade(order, latestPublishedBounds, latest);
  const latestEnteredMark =
    enteredMark != null && maxMark > 0 && latestPublishedMax > 0
      ? latestPublishedMax === maxMark
        ? enteredMark
        : Math.round((enteredMark / maxMark) * latestPublishedMax)
      : enteredMark;
  const targetTierLabel = selectedOption
    ? `Route ${selectedOption}`
    : qual === "A-Level"
      ? undefined
      : effectiveTier && effectiveTier !== "Overall"
        ? `${effectiveTier} tier`
        : effectiveTier || undefined;
  const theme = boardTheme(board);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Grade calculator</span>
          </nav>

          <p className="eyebrow mt-4">Mark-to-Grade Analysis</p>
          <h1 className="mt-3">Grade calculator</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Enter a raw mock mark to see the grade it would have achieved in each published
            examination series, alongside the projected threshold for {PREDICTION_YEAR}.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        {isExample ? (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-blue-200 bg-accent px-4 py-2.5 text-xs text-accent-foreground">
            <span>
              <strong>Sample loaded:</strong> AQA GCSE Mathematics · Higher ·{" "}
              <span className="font-mono-num">142/240</span> → Grade {exampleGrade} in{" "}
              {GCSE_LATEST_YEAR}.
            </span>
            <button
              type="button"
              onClick={startBlank}
              className="inline-flex min-h-11 items-center px-1 font-semibold underline underline-offset-2 hover:text-primary sm:min-h-0"
            >
              Start blank
            </button>
          </div>
        ) : null}

        <div className="card-panel p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <Sel
              label="Qualification"
              value={qual}
              onChange={(v) => {
                setQual(v);
                setBoard("");
                setSubject("");
                setTier("");
                setOption("");
                setTargetGrade("");
                setIsExample(false);
              }}
              options={quals}
            />
            <Sel
              label="Board"
              value={board}
              onChange={(v) => {
                setBoard(v);
                setSubject("");
                setTier("");
                setOption("");
                setTargetGrade("");
                setIsExample(false);
              }}
              options={boards}
              disabled={!qual}
            />
            <Sel
              label="Subject"
              value={subject}
              onChange={(v) => {
                setSubject(v);
                const next = qual && board ? DATA[qual]?.[board]?.[v] : null;
                // Science subjects open on their main tier (Higher for separate
                // sciences, Foundation for a Foundation-only OCR entry).
                setTier(
                  next
                    ? isGcseScience(qual, v)
                      ? scienceDefaultTier(defaultTier(next), v)
                      : defaultTier(next)
                    : "",
                );
                setOption("");
                setTargetGrade("");
                setIsExample(false);
              }}
              options={subjects}
              labels={subjectOptions}
              disabled={!board}
            />
            <Sel
              label="Tier"
              value={
                selectedOption && routeTier && !tiers.includes(routeTier) ? tier : effectiveTier
              }
              onChange={(v) => {
                setTier(v);
                setOption("");
                setTargetGrade("");
                setIsExample(false);
              }}
              options={tiers}
              disabled={!subjData || tiers.length <= 1}
            />
            <Sel
              label="Route"
              value={selectedOption}
              onChange={(v) => {
                setOption(v);
                setTargetGrade("");
                setIsExample(false);
              }}
              options={routes}
              placeholder={routes.length > 0 ? "Default route (mid-range)" : "No routes"}
              disabled={!subjData || routes.length === 0}
            />
            <div>
              <label
                htmlFor="predictor-mark"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Your mark
              </label>
              <input
                ref={markInputRef}
                id="predictor-mark"
                type="number"
                inputMode="numeric"
                min={0}
                max={maxMark || undefined}
                value={enteredMark ?? ""}
                onChange={(e) => {
                  if (e.target.value === "") {
                    setMark("");
                  } else {
                    const next = Number(e.target.value);
                    if (!Number.isFinite(next)) setMark("");
                    else setMark(maxMark > 0 ? clampMark(next, maxMark) : next);
                  }
                  setIsExample(false);
                }}
                placeholder={maxMark ? `/ ${maxMark}` : "—"}
                className="font-mono-num min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base font-semibold outline-none transition focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 sm:text-sm"
              />
            </div>
          </div>
          {maxMark > 0 && effectiveTier ? (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
              <span className={`rounded border px-1.5 py-0.5 font-semibold ${theme.badge}`}>
                {board}
              </span>
              <span className="font-medium text-foreground">{name}</span>
              <span aria-hidden="true">·</span>
              <span>
                {selectedOption
                  ? `route ${selectedOption}`
                  : qual === "A-Level"
                    ? "Overall"
                    : `${effectiveTier} tier`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">max {maxMark} marks</span>
            </div>
          ) : null}
        </div>

        {hasBoundaries && yearsData && latestPublishedYear != null ? (
          <GradeTargetAnswer
            className="mt-5"
            board={board}
            qual={qual}
            name={name}
            tierLabel={targetTierLabel}
            year={latestPublishedYear}
            maxMark={latestPublishedMax}
            gradeOrder={order}
            boundaries={latestPublishedBounds}
            targetGrade={resolvedTargetGrade}
            onTargetGradeChange={setTargetGrade}
            currentMark={latestEnteredMark}
            markLabel="Your raw mock mark"
            markNote={
              enteredMark == null
                ? `Enter your raw mock mark above (out of ${maxMark}) to see how far you are from Grade ${resolvedTargetGrade || "X"}.`
                : latestEnteredMark !== enteredMark
                  ? `Your mark ${enteredMark}/${maxMark} is converted to ${latestEnteredMark}/${latestPublishedMax} for the ${latestPublishedYear} boundaries.`
                  : `Using your raw mark of ${enteredMark}/${maxMark} on the latest published ${latestPublishedYear} series, not the projection.`
            }
          />
        ) : null}

        {hasBoundaries && yearsData && enteredMark !== null ? (
          <div className="card-panel mt-6 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <h2 className="font-serif-display text-2xl font-semibold text-foreground">
                  <span className="font-mono-num">
                    {enteredMark} / {maxMark}
                  </span>{" "}
                  <span className="text-base font-normal text-muted-foreground">
                    ({Math.round(yourPct)}%) across {publishedRows.length} series
                  </span>
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Bar height indicates the boundary percentage for that awarded grade; the indigo
                  rule indicates your score.
                </p>
              </div>
              <div className="flex gap-2">
                {[
                  { label: "Latest", grade: latest },
                  { label: "Highest", grade: best },
                ].map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-[#f8fafc] px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <span className="text-muted-foreground">{item.label}</span>
                    <span
                      className="font-mono-num grid h-6 min-w-6 place-items-center rounded px-1.5 text-xs font-bold text-white"
                      style={{ background: GRADE_COLORS[item.grade ?? ""] ?? "#475569" }}
                    >
                      {item.grade ?? "—"}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-3" aria-hidden="true">
              <div className="font-mono-num flex h-64 w-9 flex-col justify-between pb-0 text-right text-[10px] font-medium text-muted-foreground">
                {[100, 75, 50, 25, 0].map((tick) => (
                  <span key={tick}>{tick}%</span>
                ))}
              </div>

              <div className="min-w-0 flex-1">
                <div className="relative h-64">
                  {[0, 25, 50, 75, 100].map((tick) => (
                    <div
                      key={tick}
                      className="absolute inset-x-0 border-t border-dashed border-border"
                      style={{ bottom: `${tick}%` }}
                      aria-hidden="true"
                    />
                  ))}

                  {enteredMark !== null ? (
                    <div
                      className="absolute inset-x-0 z-20 border-t-2 border-primary"
                      style={{ bottom: `${yourPct}%` }}
                    >
                      <span className="font-mono-num absolute -top-6 right-0 rounded bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                        You {Math.round(yourPct)}%
                      </span>
                    </div>
                  ) : null}

                  <div className="absolute inset-0 flex items-end gap-1.5 sm:gap-2">
                    {rows.map((row) => (
                      <div
                        key={row.year}
                        className="flex h-full min-w-0 flex-1 flex-col justify-end"
                      >
                        {row.boundary == null && (
                          <span className="font-mono-num mb-0.5 text-center text-[10px] font-bold text-muted-foreground">
                            {row.grade}
                          </span>
                        )}
                        <div
                          className="relative w-full rounded-t-sm transition-[height] duration-300"
                          style={{
                            height: `${Math.max(1.5, Math.min(100, row.pct))}%`,
                            background: row.color,
                            opacity: row.year.endsWith("*") ? 0.65 : 1,
                          }}
                          title={
                            row.boundary == null
                              ? `${row.year}: below the lowest grade`
                              : `${row.year}: ${row.boundary}/${row.seriesMax} marks for grade ${row.grade} (${Math.round(row.pct)}%)`
                          }
                        >
                          {row.boundary != null && row.pct > 14 && (
                            <span className="font-mono-num absolute inset-x-0 top-1 text-center text-[10px] font-bold text-white/95">
                              {row.grade}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex gap-1.5 sm:gap-2">
                  {rows.map((row) => (
                    <span
                      key={row.year}
                      className="font-mono-num flex-1 truncate text-center text-[11px] font-medium text-muted-foreground"
                      title={row.year}
                    >
                      <span className="sm:hidden">{row.year.slice(2)}</span>
                      <span className="hidden sm:inline">{row.year}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <ul
              className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4"
              aria-label="Grade achieved by published series"
            >
              {rows.map((row) => (
                <li
                  key={row.year}
                  className="flex items-center justify-between gap-2 rounded-md border border-border bg-[#f8fafc] px-3 py-2.5"
                >
                  <span className="min-w-0">
                    <span className="font-mono-num block text-sm font-semibold text-foreground">
                      {row.year}
                    </span>
                    <span className="font-mono-num text-[11px] text-muted-foreground">
                      {row.boundary == null
                        ? "below lowest grade"
                        : `${row.boundary} / ${row.seriesMax}`}
                    </span>
                  </span>
                  <span
                    className="font-mono-num grid h-8 w-8 shrink-0 place-items-center rounded text-sm font-bold text-white"
                    style={{ background: row.color }}
                  >
                    {row.grade}
                  </span>
                </li>
              ))}
            </ul>

            {rescaled.length > 0 ? (
              <p className="mt-4 flex items-start gap-2 rounded-md border border-border bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {rescaled.map((row) => row.year).join(", ")}{" "}
                  {rescaled.length === 1 ? "was" : "were"} marked out of a different total, so your
                  mark was converted proportionally before comparing it with those boundaries.
                </span>
              </p>
            ) : null}
          </div>
        ) : scienceGap ? (
          <div className="card-panel mt-6 flex flex-col items-start gap-3 p-8 sm:p-10">
            <h2 className="font-serif-display text-xl font-semibold">
              No {effectiveTier} grade boundaries yet
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {scienceTierGapNote(effectiveTier, subject)}
            </p>
            <p className="text-xs text-muted-foreground">
              {tiersWithData.length > 0
                ? `Tiers with boundaries recorded: ${tiersWithData.join(", ")}.`
                : "No tier has boundaries recorded for this subject yet."}
            </p>
          </div>
        ) : hasBoundaries && yearsData && enteredMark === null ? (
          <div className="card-panel mt-6 flex flex-col items-start gap-4 p-6 sm:p-8">
            <p className="eyebrow">Step 3 of 3</p>
            <h2 className="font-serif-display text-xl font-semibold">Enter your raw mock mark</h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Your specification is selected. Enter the mark from your mock or paper in the “Your
              mark” box above (out of {maxMark}) to see the grade in every published series.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => markInputRef.current?.focus()}
                className="btn btn-primary btn-sm"
              >
                Enter my mark
              </button>
              <button
                type="button"
                onClick={() => {
                  setMark(Math.round(maxMark * 0.6));
                  setIsExample(false);
                }}
                className="btn btn-outline btn-sm"
              >
                Try a sample mark
              </button>
            </div>
          </div>
        ) : qual && board && subject && effectiveTier && source ? (
          <div className="card-panel mt-6 flex flex-col items-start gap-4 p-6 sm:p-8">
            <p className="eyebrow">No boundaries yet</p>
            <h2 className="font-serif-display text-xl font-semibold">
              No published grade boundaries for this selection
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              We do not have boundary rows for {board} {qual} {name}
              {targetTierLabel ? ` (${targetTierLabel})` : ""} yet. Try another tier, subject or
              board above.
            </p>
            <Link to="/explorer/" className="btn btn-outline btn-sm">
              Compare boundaries for another subject
            </Link>
          </div>
        ) : (
          <div className="card-panel mt-6 p-6 sm:p-8">
            <p className="eyebrow">Start here</p>
            <h2 className="font-serif-display mt-2 text-2xl font-semibold">
              Turn a mock mark into a grade in three steps
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Choose your specification above, enter your raw mock mark, and see the grade it would
              have earned in each published series.
            </p>
            <ol className="mt-5 grid gap-3 md:grid-cols-3">
              <li className="min-w-0 rounded-md border border-border bg-card p-4">
                <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white">
                  1
                </span>
                <h3 className="mt-2 text-sm font-semibold">Choose qualification and board</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Pick GCSE or A-Level, then AQA, Edexcel or OCR.
                </p>
              </li>
              <li className="min-w-0 rounded-md border border-border bg-card p-4">
                <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white">
                  2
                </span>
                <h3 className="mt-2 text-sm font-semibold">Choose subject and tier</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Choose the exact specification, tier or route you are sitting.
                </p>
              </li>
              <li className="min-w-0 rounded-md border border-border bg-card p-4">
                <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white">
                  3
                </span>
                <h3 className="mt-2 text-sm font-semibold">Enter your raw mock mark</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  See the grade, the mark you need for your target, and how far away it is.
                </p>
              </li>
            </ol>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={loadExample} className="btn btn-primary btn-sm">
                Try the worked example (AQA GCSE Maths)
              </button>
              <Link to="/gcse/" className="btn btn-outline btn-sm">
                Browse GCSE subjects
              </Link>
              <Link to="/explorer/" className="btn btn-outline btn-sm">
                Compare boundaries
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Sel({
  label,
  value,
  onChange,
  options,
  labels,
  placeholder,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  labels?: Record<string, string>;
  placeholder?: string;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base font-medium outline-none transition focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-50 sm:text-sm"
      >
        <option value="">{placeholder ?? "Select..."}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {labels?.[o] ?? o}
          </option>
        ))}
      </select>
    </div>
  );
}
