import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function ToolHero({
  eyebrow,
  title,
  lede,
  current,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  current?: string;
}) {
  return (
    <section className="hero-surface border-b border-violet-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground"
        >
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          {current ? (
            <>
              <Link to="/study-tools/" className="hover:text-primary">
                Study tools
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-foreground">{current}</span>
            </>
          ) : (
            <span className="font-medium text-foreground">Study tools</span>
          )}
        </nav>
        <p className="eyebrow mt-4">{eyebrow}</p>
        <h1 className="mt-3">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {lede}
        </p>
      </div>
    </section>
  );
}

export function ToolSubnav({ current }: { current: string }) {
  const links = [
    { id: "hub", label: "All tools", href: "/study-tools/" },
    { id: "lookup", label: "Boundary lookup", href: "/study-tools/boundary-lookup/" },
    { id: "mark-needed", label: "What mark do I need?", href: "/study-tools/mark-needed/" },
    {
      id: "converter",
      label: "Old ↔ new boundary converter",
      href: "/study-tools/grade-converter/",
    },
    {
      id: "old-new",
      label: "Old to new GCSE grades",
      href: "/study-tools/grade-converter-old-new/",
    },
    { id: "exam-timetable", label: "Exam timetable", href: "/study-tools/exam-timetable/" },
    { id: "revision-planner", label: "Revision planner", href: "/study-tools/revision-planner/" },
    { id: "mock-tracker", label: "Mock tracker", href: "/study-tools/mock-tracker/" },
  ];
  return (
    <nav aria-label="Study tools" className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          aria-current={link.id === current ? "page" : undefined}
          className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-[13px] font-semibold transition-colors ${
            link.id === current
              ? "border-violet-300 bg-violet-100 text-violet-900"
              : "border-violet-200 bg-white text-violet-800 hover:bg-violet-50"
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export function ToolCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card-panel min-w-0 p-5 sm:p-6 ${className}`}>{children}</div>;
}

export function InfoNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-violet-100 bg-violet-50/60 px-3 py-2.5 text-xs leading-relaxed text-violet-950">
      {children}
    </p>
  );
}

export function OpenSubjectLink({
  qual,
  board,
  subject,
  subjectSlug,
}: {
  qual: string;
  board: string;
  subject: string;
  subjectSlug: string;
}) {
  const href =
    qual === "GCSE"
      ? `/gcse/${board.toLowerCase()}/${subjectSlug}/`
      : `/explorer/?${new URLSearchParams({ qual: "A-Level", board, subject }).toString()}`;
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-800 hover:text-violet-950 hover:underline"
    >
      {qual === "GCSE" ? "Open full subject page" : "Open in boundary explorer"}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
