import { Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { usePagesNav } from "@/lib/pages-nav";
import { DATA_CHECKED } from "@/lib/site";
import { ALL_BOARDS, ALL_BOARDS_TEXT, BOUNDARY_BOARDS_TEXT } from "@/lib/site-stats";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

const COLUMNS = ["Subjects", "Resources", "Dashboard", "Company"] as const;

const SUBJECT_LINKS = [
  { label: "AQA GCSE Mathematics", board: "AQA", subject: "Mathematics" },
  { label: "AQA GCSE English Language", board: "AQA", subject: "English Language" },
  {
    label: "Edexcel GCSE Mathematics",
    board: "Edexcel",
    subject: "Mathematics (Foundation) (1F 2F 3F)",
  },
  { label: "OCR GCSE Computer Science", board: "OCR", subject: "Computer Science (J277)" },
];

const TOOLS = [
  { label: "GCSE grade boundaries", to: "/gcse/" },
  { label: "Compare boundaries", to: "/explorer/" },
  { label: "Grade calculator", to: "/predictor/" },
  { label: "Past papers & notes", to: "/courses/" },
  { label: "A-Level past papers", to: "/courses/a-level/" },
  { label: "Mock tracker", to: "/study-tools/mock-tracker/" },
  { label: "Revision planner", to: "/study-tools/revision-planner/" },
  { label: "Roadmap", to: "/roadmap/" },
] as const;

type FooterPage = {
  slug: string;
  title: string;
  placement: string;
  footer_column: string | null;
  sort_order: number | null;
};

export function SiteFooter() {
  const pagesQ = usePagesNav();

  const grouped = new Map<string, Array<{ slug: string; title: string; sort_order: number }>>();
  for (const col of COLUMNS) grouped.set(col, []);
  const pageRows = (Array.isArray(pagesQ.data) ? pagesQ.data : []) as unknown as FooterPage[];
  for (const p of pageRows) {
    if (p.placement !== "footer") continue;
    const col = COLUMNS.find((column) => column === p.footer_column) ?? "Resources";
    grouped.get(col)!.push({ slug: p.slug, title: p.title, sort_order: p.sort_order ?? 0 });
  }
  for (const arr of grouped.values()) arr.sort((a, b) => a.sort_order - b.sort_order);

  // Subjects is always rendered above; avoid a duplicate column when CMS
  // pages also use the Subjects footer slot.
  const visibleColumns = COLUMNS.filter(
    (col) => col !== "Subjects" && (grouped.get(col) ?? []).length > 0,
  );

  return (
    <footer className="site-footer mt-16 border-t border-[#e2e8f0] bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 md:flex-row md:gap-14">
        <div className="shrink-0 md:w-[32%]">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-[#0f172a] text-white">
              <GraduationCap className="h-[17px] w-[17px]" aria-hidden="true" />
            </span>
            <span className="font-serif-display text-[18px] font-semibold tracking-tight text-[#0f172a]">
              Grade Explorer
            </span>
          </Link>
          <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-[#475569]">
            Academic reference for GCSE and A-Level grade boundaries from {BOUNDARY_BOARDS_TEXT},
            official past papers and revision notes across {ALL_BOARDS.length} exam boards (
            {ALL_BOARDS_TEXT}), mark conversion, and personal mock tracking.
          </p>
          <div className="mt-4 rounded-md border border-[#e2e8f0] bg-[#f8fafc] p-3 text-xs leading-relaxed text-[#475569]">
            <p className="font-semibold text-[#0f172a]">Data provenance &amp; methodology</p>
            <p className="mt-1">
              Figures are transcribed from official board PDF publications (verified {DATA_CHECKED}
              ). Next-series projections use weighted least-squares regression and are statistical
              estimates only. Independent study resource — not affiliated with any exam board.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="grid flex-1 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5"
        >
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0f172a]">
              Study tools
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {TOOLS.map((tool) => (
                <li key={tool.to}>
                  <Link
                    to={tool.to}
                    className="text-sm text-[#475569] transition-colors hover:text-[#1e40af]"
                  >
                    {tool.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0f172a]">Subjects</h2>
            <ul className="mt-3.5 space-y-2.5">
              {SUBJECT_LINKS.map((item) => (
                <li key={item.board + item.subject}>
                  <Link
                    to="/gcse/$board/$subject/"
                    params={{ board: boardSlug(item.board), subject: subjectSlug(item.subject) }}
                    search={{ tier: undefined, option: undefined }}
                    className="text-sm text-[#475569] transition-colors hover:text-[#1e40af]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {(grouped.get("Subjects") ?? []).map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/p/$slug/"
                    params={{ slug: p.slug }}
                    className="text-sm text-[#475569] transition-colors hover:text-[#1e40af]"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {visibleColumns.map((col) => (
            <div key={col}>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0f172a]">{col}</h2>
              <ul className="mt-3.5 space-y-2.5">
                {grouped.get(col)!.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to="/p/$slug/"
                      params={{ slug: p.slug }}
                      className="text-sm text-[#475569] transition-colors hover:text-[#1e40af]"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-[#e2e8f0] bg-[#f8fafc]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} Grade Explorer · Published boundaries sourced from{" "}
            {BOUNDARY_BOARDS_TEXT}.
          </p>
          <p>For academic reference only — always verify against the official board document.</p>
        </div>
      </div>
    </footer>
  );
}
