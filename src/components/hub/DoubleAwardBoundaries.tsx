import { ViewerPdfLink } from "@/components/viewer/ViewerPdfLink";
import DOUBLE_AWARD from "@/data/double-award-grades.json";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";

const PAIR_GRADES = DOUBLE_AWARD.grade_order as string[];
const TIERS = DOUBLE_AWARD.tiers as ("Foundation" | "Higher")[];

type TierData = {
  max_mark: number;
  max_mark_by_year?: Record<string, number>;
  years: Record<string, Record<string, number>>;
};
type DoubleAwardSubject = { tiers: Partial<Record<(typeof TIERS)[number], TierData>> };
const BOARDS = DOUBLE_AWARD.boards as Record<string, Record<string, DoubleAwardSubject>>;

/** Paired 9-9 to 1-1 boundary tables for Combined Science double awards. */
export function DoubleAwardBoundaries({ board, subject }: { board: string; subject: string }) {
  const entry = BOARDS[board]?.[subject];
  if (!entry) return null;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {TIERS.map((tier) => {
        const data = entry.tiers[tier];
        if (!data) return null;
        const years = Object.keys(data.years)
          .map(Number)
          .filter(Number.isFinite)
          .sort((a, b) => b - a);
        const awarded = PAIR_GRADES.filter((grade) =>
          years.some((year) => data.years[String(year)]?.[grade] != null),
        );
        if (years.length === 0) return null;
        return (
          <div
            key={tier}
            className="overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-card)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[#f8fafc] px-4 py-2.5">
              <span className="text-xs font-semibold text-foreground">
                {tier} tier · Double award
              </span>
              <span className="font-mono-num text-xs text-muted-foreground">
                Max {data.max_mark} marks
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">
                  {board} GCSE {subject} {tier} paired grade boundaries by year
                </caption>
                <thead>
                  <tr className="border-b border-border bg-[#f1f5f9]">
                    <th
                      scope="col"
                      className="sticky left-0 z-10 bg-[#f1f5f9] px-3 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      Grade
                    </th>
                    {years.map((year, index) => (
                      <th
                        key={year}
                        scope="col"
                        className={`font-mono-num px-3 py-2.5 text-right text-xs font-bold uppercase tracking-wide ${
                          index === 0 ? "bg-[#eff6ff] text-primary" : "text-foreground"
                        }`}
                      >
                        {year}
                        {data.max_mark_by_year?.[String(year)] != null &&
                          data.max_mark_by_year[String(year)] !== data.max_mark && (
                            <span className="block text-[10px] font-medium normal-case tracking-normal text-muted-foreground">
                              /{data.max_mark_by_year[String(year)]}
                            </span>
                          )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {awarded.map((grade) => (
                    <tr
                      key={grade}
                      className="border-t border-border/80 transition-colors hover:bg-muted/40"
                    >
                      <th
                        scope="row"
                        className="font-mono-num sticky left-0 z-10 bg-card px-3 py-2 text-left font-semibold"
                      >
                        {grade}
                      </th>
                      {years.map((year, index) => {
                        const value = data.years[String(year)]?.[grade];
                        return (
                          <td
                            key={year}
                            className={`font-mono-num whitespace-nowrap px-3 py-2 text-right ${
                              index === 0
                                ? "bg-[#eff6ff]/60 font-semibold text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {value == null ? "—" : value}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-border bg-[#f8fafc]">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#f8fafc] px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      Source
                    </th>
                    {years.map((year) => {
                      const url = seriesSource(board, year);
                      return (
                        <td key={year} className="px-3 py-2 text-right text-xs">
                          {url ? (
                            <ViewerPdfLink
                              url={url}
                              label={seriesSourceLabel(board, year) + " (PDF)"}
                              ariaLabel={seriesSourceLabel(board, year) + " PDF"}
                              className="inline-flex min-h-11 items-center px-1 font-semibold text-primary underline-offset-2 hover:underline sm:min-h-0"
                            >
                              PDF ↗
                            </ViewerPdfLink>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
