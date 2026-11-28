import GCSE_META from "@/data/gcse-meta.json";

const years = [...GCSE_META.years].sort((a, b) => a - b);
export const GCSE_FIRST_YEAR = years[0];
export const GCSE_LATEST_YEAR = years[years.length - 1];
export const GCSE_YEAR_RANGE = `${GCSE_FIRST_YEAR}–${GCSE_LATEST_YEAR}`;
