import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";

import { listPagesPublic } from "@/lib/pages.functions";

const COLUMNS = ["Resources", "Dashboard", "Company"] as const;

const TOOLS = [
  { label: "GCSE grade boundaries", to: "/gcse" },
  { label: "Grade explorer", to: "/explorer" },
  { label: "Mock predictor", to: "/predictor" },
  { label: "Courses & past papers", to: "/courses" },
  { label: "My mocks", to: "/mocks" },
];

export function SiteFooter() {
  const listPages = useServerFn(listPagesPublic);
  const pagesQ = useQuery({ queryKey: ["pages-nav"], queryFn: () => listPages() });

  const grouped = new Map<string, Array<{ slug: string; title: string; sort_order: number }>>();
  for (const col of COLUMNS) grouped.set(col, []);
  for (const p of (Array.isArray(pagesQ.data) ? pagesQ.data : []) as any[]) {
    if (p.placement !== "footer") continue;
    const col = COLUMNS.includes(p.footer_column as any) ? p.footer_column : "Resources";
    grouped.get(col)!.push({ slug: p.slug, title: p.title, sort_order: p.sort_order ?? 0 });
  }
  for (const arr of grouped.values()) arr.sort((a, b) => a.sort_order - b.sort_order);

  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.6fr_repeat(4,1fr)]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-base font-extrabold text-primary-foreground">
              G
            </span>
            <span className="text-[15px] font-extrabold tracking-tight">Grade Explorer</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Every GCSE grade boundary from AQA, Edexcel and OCR, with a mark-to-grade calculator and
            mock tracking. Built for students, free to use.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Independent study tool. Not endorsed by any exam board.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-foreground">Study tools</h4>
          <ul className="mt-3 space-y-2">
            {TOOLS.map((tool) => (
              <li key={tool.to}>
                <Link to={tool.to as any} className="text-sm text-muted-foreground hover:text-primary">
                  {tool.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {COLUMNS.map((col) => (
          <div key={col}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-foreground">{col}</h4>
            <ul className="mt-3 space-y-2">
              {grouped.get(col)!.length === 0 && (
                <li className="text-sm text-muted-foreground/70">—</li>
              )}
              {grouped.get(col)!.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/p/$slug"
                    params={{ slug: p.slug }}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Grade Explorer. Boundaries are facts, sourced from the boards.</p>
          <p>Data for reference only — always check the official board document.</p>
        </div>
      </div>
    </footer>
  );
}
