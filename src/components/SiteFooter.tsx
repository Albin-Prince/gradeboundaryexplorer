import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listPagesPublic } from "@/lib/pages.functions";

const COLUMNS = ["Resources", "Dashboard", "Company", "Subjects"] as const;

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
    <footer className="mt-12 border-t border-[var(--border)] bg-[var(--sidebar-bg)] text-[var(--sidebar-fg)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4">
        {COLUMNS.map((col) => (
          <div key={col}>
            <h4 className="mb-3 text-sm font-semibold text-[var(--sidebar-fg)]">{col}</h4>
            <ul className="space-y-2">
              {grouped.get(col)!.length === 0 && (
                <li className="text-xs text-[var(--sidebar-muted)]">—</li>
              )}
              {grouped.get(col)!.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/p/$slug"
                    params={{ slug: p.slug }}
                    className="text-sm text-[var(--sidebar-muted)] hover:text-[var(--sidebar-fg)]"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--sidebar-border)] px-6 py-4 text-center text-xs text-[var(--sidebar-muted)]">
        © {new Date().getFullYear()} Grade Explorer — Data for reference only.
      </div>
    </footer>
  );
}
