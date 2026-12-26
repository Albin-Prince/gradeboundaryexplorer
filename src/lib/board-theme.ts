export type BoardTheme = {
  /** Subtle badge background + text + border classes */
  badge: string;
  /** Left-border accent class for cards/callouts */
  borderAccent: string;
  /** Monogram tile classes */
  tile: string;
  /** Short descriptor shown on board cards */
  fullName: string;
};

const BOARD_THEMES: Record<string, BoardTheme> = {
  AQA: {
    badge: "border-violet-200 bg-violet-50 text-violet-800",
    borderAccent: "border-l-violet-700",
    tile: "border-violet-200 bg-violet-50 text-violet-800",
    fullName: "Assessment and Qualifications Alliance",
  },
  Edexcel: {
    badge: "border-sky-200 bg-sky-50 text-sky-800",
    borderAccent: "border-l-sky-700",
    tile: "border-sky-200 bg-sky-50 text-sky-800",
    fullName: "Pearson Edexcel",
  },
  OCR: {
    badge: "border-teal-200 bg-teal-50 text-teal-800",
    borderAccent: "border-l-teal-700",
    tile: "border-teal-200 bg-teal-50 text-teal-800",
    fullName: "Oxford, Cambridge and RSA",
  },
};

const DEFAULT_THEME: BoardTheme = {
  badge: "border-slate-200 bg-slate-50 text-slate-700",
  borderAccent: "border-l-slate-700",
  tile: "border-slate-200 bg-slate-50 text-slate-800",
  fullName: "UK Examination Board",
};

export function boardTheme(board: string): BoardTheme {
  return BOARD_THEMES[board] ?? DEFAULT_THEME;
}
