import { Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";

import { listPagesPublic } from "@/lib/pages.functions";

const COLUMNS = ["Resources", "Dashboard", "Company"] as const;

const TOOLS = [
  { label: "GCSE grade boundaries", to: "/gcse" },
  { label: "Compare boundaries", to: "/explorer" },
  { label: "Grade calculator", to: "/predictor" },
  { label: "Past papers & notes", to: "/courses" },
  { label: "A-Level past papers", to: "/courses/a-level" },
  { label: "My progress", to: "/mocks" },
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

  const visibleColumns = COLUMNS.filter((col) => (grouped.get(col) ?? []).length > 0);

  return (
    <footer className="mt-20 border-t border-[#ececec] bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 md:flex-row md:gap-14">
        <div className="shrink-0 md:w-[32%]">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#265bf6] text-white">
              <GraduationCap className="h-[19px] w-[19px]" aria-hidden="true" />
            </span>
            <span className="text-[17px] font-extrabold tracking-[-0.03em] text-[#0a0a0a]">
              Grade Explorer
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5f5f5f]">
            GCSE grade boundaries from AQA, Edexcel and OCR, A-Level past papers, a mark-to-grade
            calculator and mock tracking. Built for students, free to use.
          </p>
          <p className="mt-4 text-xs text-[#8a8a8a]">
            Independent study tool. Not endorsed by any exam board.
          </p>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
          <div>
            <h4 className="text-[13px] font-semibold text-[#0a0a0a]">Study tools</h4>
            <ul className="mt-3.5 space-y-2.5">
              {TOOLS.map((tool) => (
                <li key={tool.to}>
                  <Link
                    to={tool.to as any}
                    className="text-sm text-[#5f5f5f] transition-colors hover:text-[#265bf6]"
                  >
                    {tool.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {visibleColumns.map((col) => (
            <div key={col}>
              <h4 className="text-[13px] font-semibold text-[#0a0a0a]">{col}</h4>
              <ul className="mt-3.5 space-y-2.5">
                {grouped.get(col)!.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to="/p/$slug"
                      params={{ slug: p.slug }}
                      className="text-sm text-[#5f5f5f] transition-colors hover:text-[#265bf6]"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#ececec]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-[#8a8a8a] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} Grade Explorer. Boundaries are facts, sourced from the
            boards.
          </p>
          <p>Data for reference only — always check the official board document.</p>
        </div>
      </div>
    </footer>
  );
}
