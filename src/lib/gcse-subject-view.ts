import { boardTheme } from "@/lib/board-theme";
import { subjectLabel } from "@/lib/catalog";
import { gradesFor, type SubjectData } from "@/lib/grade-utils";
import {
  isScienceCourse,
  scienceBoundaryData,
  scienceDefaultTier,
  scienceQueryTier,
} from "@/lib/science-tiers";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import {
  availableGrades,
  boundarySource,
  defaultTier,
  optionLabels,
  seriesGaps,
  sortedYears,
  successorSubjects,
} from "@/lib/subjects";

const BOARD_SOURCES: Record<string, string> = {
  AQA: "https://www.aqa.org.uk/exams-administration/results-days/grade-boundaries",
  Edexcel:
    "https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html",
  OCR: "https://www.ocr.org.uk/administration/grade-boundaries/",
};

export const REPORT_EMAIL = "albinprinceashok@gmail.com";

/** Values shared by the fast hero shell and the lazy GCSE subject body. */
export function deriveGcseSubjectView({
  board,
  subject,
  data,
  searchTier,
  searchOption,
}: {
  board: string;
  subject: string;
  data: SubjectData;
  searchTier?: string;
  searchOption?: string;
}) {
  const name = subjectLabel(board, subject);
  const theme = boardTheme(board);
  const science = isScienceCourse(subject);
  const view = science ? scienceBoundaryData(data, subject) : data;
  const optionList = optionLabels(view);
  const selectedOption = searchOption && view.options?.[searchOption] ? searchOption : undefined;
  const routeTier = selectedOption ? view.options?.[selectedOption]?.tier : undefined;
  const defaultTierName = science
    ? scienceDefaultTier(defaultTier(data), subject)
    : defaultTier(view);
  const queryTier = science ? scienceQueryTier(searchTier, subject) : undefined;
  const tier =
    routeTier ??
    (science
      ? queryTier && view.tiers.includes(queryTier)
        ? queryTier
        : defaultTierName
      : searchTier && view.tiers.includes(searchTier)
        ? searchTier
        : defaultTierName);
  const years = sortedYears(view, tier, selectedOption);
  const latest = years[0];
  const hasBoundaries = years.length > 0;
  const source = boundarySource(view, tier, selectedOption);
  const maxMark = source.maxMark ?? view.max_mark?.[tier];
  const tiers = view.tiers ?? [];
  const tiersWithData = tiers.filter(
    (option) => sortedYears(view, option, selectedOption).length > 0,
  );
  const successors = selectedOption ? [] : successorSubjects(board, subject);
  const gaps = seriesGaps(board, subject, data);
  const subjectPath = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/`;
  const sourceUrl = seriesSource(board, latest) ?? BOARD_SOURCES[board] ?? BOARD_SOURCES.AQA;
  const sourceLabel = seriesSource(board, latest)
    ? seriesSourceLabel(board, latest) + " (PDF)"
    : board + " official grade boundaries";
  const reportHref = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(
    `Boundary correction: ${board} GCSE ${name} (${tier})`,
  )}`;
  const awarded = availableGrades("GCSE", view, tier, selectedOption);
  const unawarded = gradesFor("GCSE").filter((grade) => !awarded.includes(grade));
  const unawardedLabel =
    unawarded.length > 1
      ? `${unawarded.slice(0, -1).join(", ")} and ${unawarded[unawarded.length - 1]}`
      : unawarded[0];
  const yearTotals = source.yearMax ?? {};
  const otherTotals = [
    ...new Set(
      years
        .map((year) => yearTotals[String(year)])
        .filter((total): total is number => total != null && total !== maxMark),
    ),
  ];
  const latestBoundaries = latest != null ? source.years[String(latest)] : undefined;
  const keyGrades = ["9", "7", "5", "4"].filter((g) => latestBoundaries?.[g] != null);

  return {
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
    source,
    maxMark,
    tiers,
    tiersWithData,
    successors,
    gaps,
    subjectPath,
    sourceUrl,
    sourceLabel,
    reportHref,
    unawarded,
    unawardedLabel,
    otherTotals,
    latestBoundaries,
    keyGrades,
  };
}
