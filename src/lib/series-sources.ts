import SOURCES from "@/data/gcse-sources.json";

type SourceMap = Record<string, Record<string, string>>;

const SERIES_SOURCES = SOURCES as SourceMap;

/** The official board PDF that contains this subject's boundaries for a series. */
export function seriesSource(board: string, year: string | number): string | null {
  return SERIES_SOURCES[board]?.[String(year)] ?? null;
}

/** Human label for a series source link, e.g. "AQA June 2026 grade boundaries". */
export function seriesSourceLabel(board: string, year: string | number): string {
  return board + " June " + year + " grade boundaries";
}
