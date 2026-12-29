import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Download } from "lucide-react";

import { boardTheme } from "@/lib/board-theme";
import { subjectLabel } from "@/lib/catalog";
import { GCSE_YEAR_RANGE } from "@/lib/gcse-years";
import {
  DATA,
  GRADE_COLORS,
  MIN_PREDICTION_YEARS,
  PREDICTION_YEAR,
  gradesFor,
  predict,
  rescaleYears,
} from "@/lib/grade-utils";
import { availableGrades, suggestTargetGrade } from "@/lib/grade-answer";
import { GradeTargetAnswer } from "@/components/study-tools/GradeTargetAnswer";
import { downloadTextFile } from "@/lib/mocks-utils";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { DATA_CHECKED } from "@/lib/site";
import {
  isGcseScience,
  scienceDefaultTier,
  scienceQueryTier,
  scienceTierGapNote,
  scienceTiersWithData,
  tierBoundaryData,
} from "@/lib/science-tiers";
import { boundarySource, defaultTier, optionLabels } from "@/lib/subjects";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

type ExplorerSearch = {
  qual?: string;
  board?: string;
  subject?: string;
  tier?: string;
  option?: string;
};

function searchText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

const BOARD_SOURCES: Record<string, string> = {
  AQA: "https://www.aqa.org.uk/exams-administration/results-days/grade-boundaries",
  Edexcel:
    "https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html",
  OCR: "https://www.ocr.org.uk/administration/grade-boundaries/",
};

const REPORT_EMAIL = "albinprinceashok@gmail.com";

export const Route = createFileRoute("/explorer")({
  head: () =>
    pageHead({
      title: "Compare GCSE and A-Level grade boundaries",
      description:
        "Compare verified AQA, Edexcel and OCR GCSE and A-Level grade boundaries side by side for the subjects, tiers, routes and published series in our dataset.",
      path: "/explorer",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Compare grade boundaries", path: "/explorer" },
      ]),
    }),
  validateSearch: (search: Record<string, unknown>): ExplorerSearch => ({
    qual: searchText(search.qual),
    board: searchText(search.board),
    subject: searchText(search.subject),
    tier: searchText(search.tier),
    option: searchText(search.option),
  }),
  component: ExplorerPage,
});

type Selection = {
  qual: string;
  board: string;
  subject: string;
  tier: string;
  option: string;
};

/** Resolve URL search params to real dataset keys, falling back to the worked example. */
function resolveSelection(search: ExplorerSearch): Selection {
  const qual = search.qual && DATA[search.qual] ? search.qual : "GCSE";
  const boards = Object.keys(DATA[qual] ?? {}).sort();
  const board =
    search.board && DATA[qual]?.[search.board]
      ? search.board
      : DATA[qual]?.AQA
        ? "AQA"
        : (boards[0] ?? "");
  const subject =
    board && search.subject && DATA[qual]?.[board]?.[search.subject]
      ? search.subject
      : board && DATA[qual]?.[board]?.Mathematics
        ? "Mathematics"
        : "";
  const subjData = qual && board && subject ? (DATA[qual]?.[board]?.[subject] ?? null) : null;
  const science = isGcseScience(qual, subject);
  const view = tierBoundaryData(qual, subject, subjData);
  const tiers = view?.tiers ?? [];
  const option = search.option && subjData?.options?.[search.option] ? search.option : "";
  const routeTier = option ? view?.options?.[option]?.tier : undefined;
  const defaultTierName = subjData
    ? science
      ? scienceDefaultTier(defaultTier(subjData), subject)
      : defaultTier(subjData)
    : "";
  const queryTier = science ? scienceQueryTier(search.tier, subject) : undefined;
  const tier =
    routeTier ??
    (science
      ? queryTier && tiers.includes(queryTier)
        ? queryTier
        : defaultTierName
      : search.tier && tiers.includes(search.tier)
        ? search.tier
        : defaultTierName);
  return { qual, board, subject, tier, option };
}

function selectionKey(search: ExplorerSearch): string {
  return [search.qual, search.board, search.subject, search.tier, search.option]
    .map((value) => value ?? "")
    .join("\u0000");
}

function ExplorerPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const urlQual = search.qual;
  const urlBoard = search.board;
  const urlSubject = search.subject;
  const urlTier = search.tier;
  const urlOption = search.option;
  // A bare /explorer visit loads the worked example; any query selection is
  // the visitor's own choice and is not labelled as an example.
  const hasSelectionParam = Boolean(urlQual || urlBoard || urlSubject || urlTier || urlOption);
  const initial = resolveSelection(search);
  const [qual, setQual] = useState(initial.qual);
  const [board, setBoard] = useState(initial.board);
  const [subject, setSubject] = useState(initial.subject);
  const [tier, setTier] = useState(initial.tier);
  const [option, setOption] = useState(initial.option);
  const [showPct, setShowPct] = useState(false);
  const [targetGrade, setTargetGrade] = useState("");
  const [currentMark, setCurrentMark] = useState<number | "">("");
  const [isExample, setIsExample] = useState(!hasSelectionParam);
  const ownSearch = useRef<string | null>(null);

  useEffect(() => {
    const params: ExplorerSearch = {
      qual: urlQual,
      board: urlBoard,
      subject: urlSubject,
      tier: urlTier,
      option: urlOption,
    };
    const key = selectionKey(params);
    if (ownSearch.current === key) {
      ownSearch.current = null;
      return;
    }
    const next = resolveSelection(params);
    setQual(next.qual);
    setBoard(next.board);
    setSubject(next.subject);
    setTier(next.tier);
    setOption(next.option);
    setIsExample(!hasSelectionParam);
  }, [urlQual, urlBoard, urlSubject, urlTier, urlOption, hasSelectionParam]);

  const syncUrl = (next: Selection) => {
    const params: ExplorerSearch = {
      qual: next.qual || undefined,
      board: next.board || undefined,
      subject: next.subject || undefined,
      tier: next.tier || undefined,
      option: next.option || undefined,
    };
    ownSearch.current = selectionKey(params);
    void navigate({ to: "/explorer/", search: params, replace: true, resetScroll: false });
  };

  const quals = Object.keys(DATA);
  const boards = qual && DATA[qual] ? Object.keys(DATA[qual]).sort() : [];
  const subjects =
    qual && board && DATA[qual]?.[board] ? Object.keys(DATA[qual][board]).sort() : [];
  const subjData = qual && board && subject ? (DATA[qual]?.[board]?.[subject] ?? null) : null;
  const science = isGcseScience(qual, subject);
  const view = tierBoundaryData(qual, subject, subjData);
  const tiers = view ? view.tiers : [];

  const applySelection = (next: Selection) => {
    setQual(next.qual);
    setBoard(next.board);
    setSubject(next.subject);
    setTier(next.tier);
    setOption(next.option);
    setTargetGrade("");
    setCurrentMark("");
    setIsExample(false);
    syncUrl(next);
  };

  const quickStart = (params: ExplorerSearch) => {
    applySelection(resolveSelection(params));
  };

  const chooseQual = (value: string) => {
    applySelection({ qual: value, board: "", subject: "", tier: "", option: "" });
  };

  const chooseBoard = (value: string) => {
    applySelection({ qual, board: value, subject: "", tier: "", option: "" });
  };

  const chooseSubject = (value: string) => {
    setSubject(value);
    const next = DATA[qual]?.[board]?.[value];
    const nextTier = next
      ? isGcseScience(qual, value)
        ? scienceDefaultTier(defaultTier(next), value)
        : defaultTier(next)
      : "";
    setTier(nextTier);
    setOption("");
    setIsExample(false);
    syncUrl({ qual, board, subject: value, tier: nextTier, option: "" });
  };

  const clearExample = () => {
    setQual("");
    setBoard("");
    setSubject("");
    setTier("");
    setOption("");
    setTargetGrade("");
    setCurrentMark("");
    setIsExample(false);
    syncUrl({ qual: "", board: "", subject: "", tier: "", option: "" });
  };

  const routes = subjData ? optionLabels(subjData) : [];
  const selectedOption = option && subjData?.options?.[option] ? option : "";
  const routeTier = selectedOption ? view?.options?.[selectedOption]?.tier : undefined;
  const effectiveTier = routeTier || tier;
  const source =
    view && effectiveTier ? boundarySource(view, effectiveTier, selectedOption || undefined) : null;
  const showing = Boolean(source && Object.keys(source.years).length > 0);
  const scienceGap = Boolean(science && subjData && effectiveTier && !showing);
  const tiersWithData = science && view ? scienceTiersWithData(view) : [];
  const gradeOrder = qual ? gradesFor(qual) : [];
  const rawYears = showing ? source!.years : null;
  const maxMark = showing ? (source!.maxMark ?? 0) : 0;
  const yearMax = source?.yearMax;
  const yearsData = useMemo(
    () => (rawYears ? rescaleYears(rawYears, maxMark, yearMax) : null),
    [rawYears, maxMark, yearMax],
  );
  const convertedYears = useMemo(
    () =>
      rawYears && yearMax
        ? Object.keys(rawYears)
            .filter((year) => yearMax[year] != null && yearMax[year] !== maxMark)
            .sort()
        : [],
    [rawYears, maxMark, yearMax],
  );
  const pred = useMemo(
    () => (yearsData ? predict(yearsData, { maxMark }) : null),
    [yearsData, maxMark],
  );
  const sortedYears = useMemo(
    () =>
      yearsData
        ? Object.keys(yearsData)
            .map(Number)
            .sort((a, b) => b - a)
        : [],
    [yearsData],
  );
  const latestYear = sortedYears[0] ?? null;
  const latestBoundaries = latestYear != null ? (yearsData?.[String(latestYear)] ?? {}) : {};
  const latestAvailableGrades = availableGrades(gradeOrder, latestBoundaries);
  const resolvedTargetGrade = latestAvailableGrades.includes(targetGrade)
    ? targetGrade
    : suggestTargetGrade(gradeOrder, latestBoundaries);
  const routeTierLabel = routeTier || effectiveTier;
  const targetTierLabel = selectedOption
    ? `Route ${selectedOption}`
    : routeTierLabel && routeTierLabel !== "Overall"
      ? qual === "GCSE"
        ? `${routeTierLabel} tier`
        : routeTierLabel
      : undefined;
  const gradeSeries = yearsData
    ? Object.values(yearsData).filter((row) => Object.values(row).some((value) => value != null))
        .length
    : 0;
  const isCombinedScience = subject.includes("Combined Science");
  const sourceUrl = BOARD_SOURCES[board] ?? BOARD_SOURCES.AQA;
  const name = qual === "GCSE" && board && subject ? subjectLabel(board, subject) : subject;
  const subjectOptions = Object.fromEntries(
    subjects.map((item) => [item, qual === "GCSE" ? subjectLabel(board, item) : item]),
  );
  const reportHref = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(
    `Boundary correction: ${board} ${qual} ${name}`,
  )}`;
  const theme = boardTheme(board);

  const fmt = (value: number | null | undefined) => {
    if (value == null) return "—";
    if (!showPct || !maxMark) return String(value);
    return `${Math.round((value / maxMark) * 100)}%`;
  };

  const exportCsv = () => {
    if (!yearsData || sortedYears.length === 0) return;
    const header = ["Series", "MaxMark", ...gradeOrder];
    const rows = sortedYears.map((year) => {
      const marks = yearsData[String(year)] ?? {};
      return [
        String(year),
        String(maxMark || ""),
        ...gradeOrder.map((g) => (marks[g] == null ? "" : String(marks[g]))),
      ];
    });
    const csv = [header, ...rows]
      .map((line) => line.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const slug = `${board}-${qual}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    downloadTextFile(`${slug}-boundaries.csv`, csv, "text/csv;charset=utf-8");
  };

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Boundary explorer</span>
          </nav>

          <p className="eyebrow mt-4">Cross-Board Analysis</p>
          <h1 className="mt-3">Compare grade boundaries</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Compare AQA, Pearson Edexcel, and OCR GCSE and A-Level boundaries side by side. Select a
            qualification, awarding body, and specification to inspect historical series, routes,
            and projections.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6">
        <section className="card-panel relative z-10 -mt-5 mb-6 grid gap-3 p-4 sm:p-5 md:grid-cols-3 lg:grid-cols-5">
          <Field label="Qualification">
            <Select value={qual} onChange={chooseQual} options={quals} />
          </Field>
          <Field label="Exam Board">
            <Select value={board} onChange={chooseBoard} options={boards} disabled={!qual} />
          </Field>
          <Field label="Subject">
            <Select
              value={subject}
              onChange={chooseSubject}
              options={subjects}
              labels={subjectOptions}
              disabled={!board}
            />
          </Field>
          <Field label="Tier">
            <Select
              value={
                selectedOption && routeTier && !tiers.includes(routeTier) ? tier : effectiveTier
              }
              onChange={(value) => {
                setTier(value);
                setOption("");
                setTargetGrade("");
                setCurrentMark("");
                setIsExample(false);
                syncUrl({ qual, board, subject, tier: value, option: "" });
              }}
              options={tiers}
              disabled={!subject || tiers.length <= 1}
            />
          </Field>
          <Field label="Route / Option">
            <Select
              value={selectedOption}
              onChange={(value) => {
                setOption(value);
                setTargetGrade("");
                setCurrentMark("");
                setIsExample(false);
                syncUrl({ qual, board, subject, tier, option: value });
              }}
              options={routes}
              placeholder={routes.length > 0 ? "Default route (mid-range)" : "No routes"}
              disabled={!subjData || routes.length === 0}
            />
          </Field>

          <div className="col-span-full flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs font-medium text-foreground sm:min-h-0">
              <input
                type="checkbox"
                checked={showPct}
                onChange={(event) => setShowPct(event.target.checked)}
                className="h-4 w-4 rounded border-input accent-primary"
              />
              Display values as % of maximum mark
            </label>
            <p className="text-xs text-muted-foreground">
              Routes correspond to exam board option codes (e.g. History or RS). Unselected routes
              default to the median published option.
            </p>
          </div>
        </section>

        {isExample && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-blue-200 bg-accent px-4 py-2.5 text-xs text-accent-foreground">
            <span>
              <strong>Sample specification loaded:</strong> {board} {qual} {name}
              {qual === "GCSE" && effectiveTier ? ` · ${effectiveTier} tier` : ""}
              {selectedOption ? ` · route ${selectedOption}` : ""}
            </span>
            <button
              type="button"
              onClick={clearExample}
              className="inline-flex min-h-11 items-center px-1 font-semibold underline underline-offset-2 hover:text-primary sm:min-h-0"
            >
              Clear selection
            </button>
          </div>
        )}

        <div className="mb-6 rounded-md border border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
          {qual === "A-Level"
            ? "A-Level boundaries transcribed from official AQA, Edexcel and OCR June documents"
            : "GCSE boundaries transcribed from official AQA, Edexcel and OCR June documents"}{" "}
          · Checked {DATA_CHECKED}.{" "}
          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            Official {board || "board"} source ↗
          </a>
          {board && subject ? (
            <>
              {" "}
              ·{" "}
              <a
                href={reportHref}
                className="font-semibold text-foreground underline-offset-2 hover:text-primary hover:underline"
              >
                Report an error
              </a>
            </>
          ) : null}
        </div>

        {!showing ? (
          scienceGap ? (
            <div className="card-panel mt-10 p-10 text-center text-muted-foreground">
              <h2 className="font-serif-display text-2xl font-semibold text-foreground">
                No {effectiveTier} grade boundaries yet
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm">
                {scienceTierGapNote(effectiveTier, subject)}
              </p>
              <p className="mt-1 text-xs">
                {tiersWithData.length > 0
                  ? `Tiers with boundaries recorded: ${tiersWithData.join(", ")}.`
                  : "No tier has boundaries recorded for this subject yet."}
              </p>
              <p className="mt-5">
                <Link to="/gcse/" className="btn btn-primary btn-sm">
                  Browse every subject by board
                </Link>
              </p>
            </div>
          ) : (
            <div className="card-panel mt-6 p-6 sm:p-8">
              <p className="eyebrow">Start here</p>
              <h2 className="font-serif-display mt-2 text-2xl font-semibold text-foreground">
                Compare boundaries in three steps
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                New here? Choose a qualification, board, subject and tier above. Then pick a target
                grade and enter a mock mark to see exactly what you need.
              </p>
              <ol className="mt-5 grid gap-3 md:grid-cols-3">
                <li className="min-w-0 rounded-md border border-border bg-card p-4">
                  <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white">
                    1
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-foreground">
                    Pick qualification and board
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Choose GCSE or A-Level, then AQA, Edexcel or OCR in the boxes above.
                  </p>
                </li>
                <li className="min-w-0 rounded-md border border-border bg-card p-4">
                  <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white">
                    2
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-foreground">
                    Pick subject, tier and route
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Choose the exact specification, tier or route you are sitting.
                  </p>
                </li>
                <li className="min-w-0 rounded-md border border-border bg-card p-4">
                  <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white">
                    3
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-foreground">
                    Set a target grade and compare
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    See the mark you need, the series it is from, and your distance from it.
                  </p>
                </li>
              </ol>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    quickStart({
                      qual: "GCSE",
                      board: "AQA",
                      subject: "Mathematics",
                      tier: "Higher",
                    })
                  }
                  className="btn btn-primary btn-sm"
                >
                  Try AQA GCSE Maths Higher
                </button>
                <button
                  type="button"
                  onClick={() =>
                    quickStart({
                      qual: "GCSE",
                      board: "OCR",
                      subject: "Mathematics (J560H)",
                      tier: "Higher",
                    })
                  }
                  className="btn btn-outline btn-sm"
                >
                  Try OCR GCSE Maths
                </button>
                <button
                  type="button"
                  onClick={() => quickStart({ qual: "A-Level", board: "AQA", subject: "Biology" })}
                  className="btn btn-outline btn-sm"
                >
                  Try AQA A-Level Biology
                </button>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                GCSE covers published June series from {GCSE_YEAR_RANGE} (2020 and 2021 examinations
                were cancelled). A-Level covers June 2019 and 2022–2026 across AQA, Edexcel, and
                OCR. Combined Science is excluded because paired grades (9-9 … 1-1) need two-grade
                ladders; its subject pages show the official paired-grade tables.
              </p>
            </div>
          )
        ) : (
          <div className="space-y-6">
            <div
              className={`card-panel border-l-4 ${theme.borderAccent} flex flex-wrap items-start justify-between gap-4 p-5`}
            >
              <div className="min-w-0 flex-1 basis-64">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}
                  >
                    {board} {qual}
                  </span>
                  {effectiveTier && effectiveTier !== "Overall" ? (
                    <span className="chip font-mono-num">
                      {qual === "GCSE" ? `${effectiveTier} tier` : effectiveTier}
                    </span>
                  ) : null}
                  <span className="chip font-mono-num">{gradeSeries} series</span>
                  <span className="chip font-mono-num">Max {maxMark} marks</span>
                </div>
                <h2 className="font-serif-display mt-2.5 text-2xl font-semibold text-foreground">
                  {name}
                </h2>
                {selectedOption ? (
                  <p className="mt-1 break-words font-mono text-xs text-muted-foreground">
                    Route: <span className="font-semibold text-foreground">{selectedOption}</span>
                  </p>
                ) : null}
                {convertedYears.length > 0 && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {convertedYears.map((year) => `${year} (out of ${yearMax?.[year]})`).join(", ")}{" "}
                    {convertedYears.length === 1 ? "was" : "were"} marked on a different total and{" "}
                    {convertedYears.length === 1 ? "is" : "are"} scaled to /{maxMark}.
                  </p>
                )}
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                {qual === "GCSE" && board && subject ? (
                  <Link
                    to="/gcse/$board/$subject/"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{
                      tier: effectiveTier || undefined,
                      option: selectedOption || undefined,
                    }}
                    className="btn btn-outline btn-sm"
                  >
                    Open full subject hub →
                  </Link>
                ) : null}
                {qual === "A-Level" && board && subject ? (
                  <Link
                    to="/courses/a-level/$board/"
                    params={{ board: board.toLowerCase() }}
                    className="btn btn-outline btn-sm"
                  >
                    {board} A-Level papers →
                  </Link>
                ) : null}
                <button type="button" onClick={exportCsv} className="btn btn-outline btn-sm">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Export CSV
                </button>
              </div>
            </div>

            {latestYear != null ? (
              <GradeTargetAnswer
                board={board}
                qual={qual}
                name={name}
                tierLabel={targetTierLabel}
                year={latestYear}
                maxMark={maxMark}
                gradeOrder={gradeOrder}
                boundaries={latestBoundaries}
                targetGrade={resolvedTargetGrade}
                onTargetGradeChange={setTargetGrade}
                currentMark={currentMark === "" ? null : currentMark}
                onCurrentMarkChange={setCurrentMark}
                markLabel="Your mock mark (optional)"
                markNote={`Enter a mark out of ${maxMark} to see how many marks and percentage points separate you from Grade ${resolvedTargetGrade || "X"}. The answer uses the latest published ${latestYear} series, not the projection.`}
              />
            ) : null}

            {isCombinedScience && (
              <div className="rounded-md border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-900">
                Combined Science is a double award: its official paired-grade boundaries (9-9 … 1-1)
                are shown on its subject page and are not part of this single-grade explorer.
              </div>
            )}
            {routes.length > 0 && !selectedOption && (
              <div className="rounded-md border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-900">
                This specification is examined across {routes.length} published routes. The table
                displays a median route; select your specific route code above for exact values.
              </div>
            )}
            {qual === "A-Level" && (
              <div className="rounded-md border border-border bg-card p-3.5 text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">A-Level coverage:</strong> AQA, Edexcel and OCR
                for June 2019 and 2022–2026. OCR Art and Design has no published 2022 overall
                boundary, and OCR Law 2019 (H415) is stored separately from H418 (2022–2026).
                Official past papers are indexed in the{" "}
                <Link to="/courses/a-level/" className="font-semibold text-primary hover:underline">
                  A-Level paper archive
                </Link>
                .
              </div>
            )}

            {pred ? (
              <Card>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-serif-display text-lg font-semibold text-foreground">
                      {PREDICTION_YEAR} statistical boundary projection
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Weighted least-squares trend across {sortedYears.length} series (emphasising
                      2023+ cohorts). Analytical estimate only, not an official threshold.
                    </p>
                  </div>
                </div>
                <div
                  className="mt-4 grid gap-2.5"
                  style={{ gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))" }}
                >
                  {gradeOrder.map((grade) => (
                    <div
                      key={grade}
                      className="rounded-md border border-border bg-[#f8fafc] p-3 text-center"
                    >
                      <span
                        className="font-mono-num inline-flex h-6 min-w-7 items-center justify-center rounded px-2 text-xs font-bold text-white"
                        style={{ background: GRADE_COLORS[grade] || "#475569" }}
                      >
                        {grade}
                      </span>
                      <div className="font-mono-num mt-2 text-lg font-semibold text-foreground">
                        {fmt(pred[grade])}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ) : (
              <Card>
                <h3 className="font-serif-display text-lg font-semibold text-foreground">
                  {PREDICTION_YEAR} statistical boundary projection
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Requires at least {MIN_PREDICTION_YEARS} published series for regression — this
                  specification currently holds {gradeSeries}.
                </p>
              </Card>
            )}

            <Card>
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif-display text-lg font-semibold text-foreground">
                  Historical boundaries
                </h3>
                <p className="font-mono-num text-xs text-muted-foreground">
                  Grade {gradeOrder[0]} is highest · Max {maxMark} marks
                </p>
              </div>
              <div
                className="overflow-x-auto rounded-md border border-border"
                role="region"
                aria-label="Historical grade boundaries table. Scroll sideways to see every grade."
                tabIndex={0}
              >
                <table className="w-full border-collapse text-sm">
                  <caption className="sr-only">
                    Historical grade boundaries for {board} {qual} {name}
                    {selectedOption ? `, route ${selectedOption}` : ""}
                  </caption>
                  <thead>
                    <tr className="border-b border-border bg-[#f1f5f9]">
                      <th
                        scope="col"
                        className="px-3.5 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                      >
                        Series
                      </th>
                      {gradeOrder.map((grade) => (
                        <th
                          key={grade}
                          scope="col"
                          className="font-mono-num px-3.5 py-2.5 text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                        >
                          {grade}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {sortedYears.map((year) => {
                      const marks = yearsData![String(year)];
                      return (
                        <tr key={year} className="transition-colors hover:bg-muted/40">
                          <td className="font-mono-num px-3.5 py-2.5 font-semibold text-foreground">
                            {year}
                          </td>
                          {gradeOrder.map((grade) => (
                            <td
                              key={grade}
                              className="font-mono-num px-3.5 py-2.5 text-right text-muted-foreground"
                            >
                              {marks?.[grade] != null ? fmt(marks[grade]) : "—"}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            {pred && (
              <Card>
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif-display text-lg font-semibold text-foreground">
                    Projected {PREDICTION_YEAR} grade distribution
                  </h3>
                  <span className="font-mono-num text-xs text-muted-foreground">
                    Scaled to {maxMark} marks
                  </span>
                </div>
                <div className="relative h-[260px] border-b border-border">
                  <div
                    className="absolute inset-0 grid items-end gap-1 pb-7"
                    style={{
                      gridTemplateColumns: `repeat(${Math.max(1, gradeOrder.length)}, minmax(0, 1fr))`,
                    }}
                  >
                    {gradeOrder.map((grade) => {
                      const value = pred[grade];
                      const height =
                        value != null && maxMark > 0 ? Math.round((value / maxMark) * 200) : 0;
                      const barHeight = Math.max(4, Math.min(200, height));
                      return (
                        <div
                          key={grade}
                          role="img"
                          aria-label={`Projected grade ${grade}: ${fmt(value)} marks`}
                          className="flex min-w-0 flex-col items-center"
                        >
                          <div className="font-mono-num text-xs font-semibold text-muted-foreground">
                            {fmt(value)}
                          </div>
                          <div
                            className="mt-1 w-[64%] rounded-t-sm transition-all duration-500"
                            style={{
                              height: `${barHeight}px`,
                              background: GRADE_COLORS[grade] || "#475569",
                            }}
                          />
                          <div className="font-mono-num mt-1.5 text-xs font-bold text-foreground">
                            {grade}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function Select({
  value,
  onChange,
  options,
  labels,
  placeholder,
  disabled,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  labels?: Record<string, string>;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      className="min-h-11 w-full cursor-pointer rounded-md border border-input bg-background px-3 py-2 text-base font-medium text-foreground outline-none transition focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
    >
      <option value="">{placeholder ?? "Select..."}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {labels?.[option] ?? option}
        </option>
      ))}
    </select>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="card-panel p-5 sm:p-6">{children}</div>;
}
