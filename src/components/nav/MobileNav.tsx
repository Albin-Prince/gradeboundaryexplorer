import { useEffect, useState, type ReactNode, type RefObject } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, ChevronDown, GraduationCap, Search, X } from "lucide-react";

import { useSession } from "@/hooks/useSession";
import {
  aLevelBoardsNav,
  gcseBoardsNav,
  gcseSubjectIndexGroups,
  notesIndexGroups,
  notesShortcuts,
  STUDY_TOOLS,
  type NavBoard,
} from "@/lib/nav-data";
import { StudyToolIcon } from "@/components/study-tools/StudyToolIcon";

const GCSE_BOARDS = gcseBoardsNav();
const ALEVEL_BOARDS = aLevelBoardsNav();
const GCSE_INDEX_GROUPS = gcseSubjectIndexGroups();
const NOTES_GROUPS = notesIndexGroups();
const NOTES_SHORTCUTS = notesShortcuts(NOTES_GROUPS);
const NOTES_COURSE_COUNT = NOTES_GROUPS.reduce((total, group) => total + group.courseCount, 0);
const NOTES_SUBJECT_COUNT = NOTES_GROUPS.reduce(
  (total, group) => total + group.subjects.length,
  0,
);

type MobilePanelId =
  | "grade-boundaries"
  | "past-papers"
  | "gcse"
  | "a-level"
  | "study-notes"
  | "study-tools";

const SECTIONS: { id: string; label: string; href: string; panel?: MobilePanelId }[] = [
  { id: "grade-boundaries", label: "Grade Boundaries", href: "/gcse/", panel: "grade-boundaries" },
  { id: "past-papers", label: "Past Papers", href: "/courses/", panel: "past-papers" },
  { id: "gcse", label: "GCSE", href: "/courses/gcse/", panel: "gcse" },
  { id: "a-level", label: "A Level", href: "/courses/a-level/", panel: "a-level" },
  { id: "grade-calculator", label: "Grade Calculator", href: "/predictor/" },
  { id: "study-notes", label: "Study Notes", href: "/study-notes/", panel: "study-notes" },
  { id: "study-tools", label: "Study Tools", href: "/study-tools/", panel: "study-tools" },
];

const SECTION_LINK =
  "flex min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-3 py-3 text-left text-[15px] font-semibold text-slate-800 transition-colors hover:bg-violet-50 hover:text-violet-900 focus-visible:bg-violet-50 focus-visible:text-violet-900 focus-visible:outline-none";
const MOBILE_CHIP =
  "inline-flex max-w-full break-words rounded-lg border border-violet-100 bg-violet-50/50 px-2.5 py-1.5 text-left text-[13px] font-medium leading-5 text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-900 focus-visible:border-violet-400 focus-visible:outline-none";
const MOBILE_GROUP_TITLE =
  "font-serif-display text-[11px] font-bold uppercase tracking-[0.13em] text-violet-700";

function MobileGroupTitle({ children }: { children: ReactNode }) {
  return <p className={MOBILE_GROUP_TITLE}>{children}</p>;
}

function BoardDetails({ board, qual, onNavigate }: { board: NavBoard; qual: "GCSE" | "A-Level"; onNavigate: () => void }) {
  const boundariesTo =
    qual === "GCSE"
      ? `/gcse/${board.slug}/`
      : `/explorer/?qual=A-Level&board=${encodeURIComponent(board.name)}`;
  const papersTo =
    qual === "GCSE" ? `/courses/gcse/${board.slug}/` : `/courses/a-level/${board.slug}/`;
  return (
    <details className="group rounded-xl border border-violet-100 bg-white open:bg-violet-50/20">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-violet-950 marker:hidden [&::-webkit-details-marker]:hidden">
        <span>
          {board.name}{" "}
          <span className="font-mono-num text-[11px] font-medium text-slate-600">
            {board.subjects.length} subjects
          </span>
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-violet-500 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-violet-100 px-3 pb-3 pt-2">
        <div className="flex flex-wrap gap-2 pb-1 text-[12px] font-semibold">
          <a
            href={boundariesTo}
            onClick={onNavigate}
            className="rounded-md bg-violet-50 px-2 py-1 text-violet-800 hover:bg-violet-100"
          >
            Boundaries
          </a>
          <a
            href={papersTo}
            onClick={onNavigate}
            className="rounded-md bg-violet-50 px-2 py-1 text-violet-800 hover:bg-violet-100"
          >
            Past papers
          </a>
        </div>
        {board.groups.map((group) => (
          <div key={group.id} className="mt-2.5">
            <MobileGroupTitle>{group.label}</MobileGroupTitle>
            <div className="mt-1.5 flex flex-col gap-1">
              {group.subjects.map((subject) => (
                <a
                  key={subject.to}
                  href={subject.to}
                  onClick={onNavigate}
                  className={MOBILE_CHIP}
                >
                  {subject.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}

function MobileBoundaries({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {GCSE_BOARDS.map((board) => (
          <a
            key={board.name}
            href={board.boundaryBoardTo}
            onClick={onNavigate}
            className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 hover:border-violet-300"
          >
            <span className="font-serif-display block text-[15px] font-semibold text-violet-950">
              GCSE {board.name}
            </span>
            <span className="mt-0.5 block text-[11.5px] text-slate-600">
              {board.subjects.length} subjects →
            </span>
          </a>
        ))}
        <a
          href="/explorer/?qual=A-Level"
          onClick={onNavigate}
          className="rounded-xl border border-violet-900 bg-violet-900 p-3 text-white hover:bg-violet-950"
        >
          <span className="font-serif-display block text-[15px] font-semibold">
            A-Level boundaries
          </span>
          <span className="mt-0.5 block text-[11.5px] text-violet-100">AQA · Edexcel · OCR →</span>
        </a>
      </div>
      <a
        href="/gcse/"
        onClick={onNavigate}
        className="inline-flex items-center gap-1 text-[13px] font-semibold text-violet-700 hover:underline"
      >
        All grade boundaries <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <div className="space-y-2 pt-1">
        <MobileGroupTitle>By subject</MobileGroupTitle>
        {GCSE_INDEX_GROUPS.map((group) => (
          <details key={group.id} className="group rounded-xl border border-violet-100 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-[13.5px] font-semibold text-violet-950 [&::-webkit-details-marker]:hidden">
              <span>
                {group.label}{" "}
                <span className="font-mono-num text-[11px] font-medium text-slate-600">
                  {group.entries.length}
                </span>
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-violet-500 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <ul className="space-y-1.5 border-t border-violet-100 px-3 py-2.5">
              {group.entries.map((entry) => (
                <li key={entry.label} className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[13px] font-medium text-slate-800">{entry.label}</span>
                  {entry.boards.map((board) => (
                    <a
                      key={board.board}
                      href={board.to}
                      onClick={onNavigate}
                      aria-label={`${board.board} GCSE ${entry.label} grade boundaries`}
                      className="inline-flex rounded-md border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-violet-800 hover:border-violet-400 hover:bg-violet-100"
                    >
                      {board.board}
                    </a>
                  ))}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}

function MobilePapers({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="space-y-3">
      <div className="grid gap-2">
        <a
          href="/courses/gcse/"
          onClick={onNavigate}
          className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 hover:border-violet-300"
        >
          <span className="font-serif-display block text-[15px] font-semibold text-violet-950">
            GCSE past papers
          </span>
          <span className="mt-0.5 block text-[12px] text-slate-600">
            Question papers, mark schemes and examiner reports by subject →
          </span>
        </a>
        <a
          href="/courses/a-level/"
          onClick={onNavigate}
          className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 hover:border-violet-300"
        >
          <span className="font-serif-display block text-[15px] font-semibold text-violet-950">
            A-Level past papers
          </span>
          <span className="mt-0.5 block text-[12px] text-slate-600">
            Papers, mark schemes and examiner reports across AQA, Edexcel and OCR →
          </span>
        </a>
        <a
          href="/courses/"
          onClick={onNavigate}
          className="inline-flex items-center gap-1 px-1 text-[13px] font-semibold text-violet-700 hover:underline"
        >
          All past papers and revision notes <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
      <div className="space-y-2 pt-1">
        <MobileGroupTitle>By board · GCSE</MobileGroupTitle>
        {GCSE_BOARDS.map((board) => (
          <a
            key={board.name}
            href={board.paperBoardTo}
            onClick={onNavigate}
            className="flex items-center justify-between rounded-lg border border-violet-100 bg-white px-3 py-2.5 text-[13.5px] font-semibold text-slate-800 hover:bg-violet-50"
          >
            {board.name} GCSE past papers
            <span className="font-mono-num text-[11px] font-medium text-slate-600">
              {board.subjects.length} subjects
            </span>
          </a>
        ))}
        <MobileGroupTitle>By board · A Level</MobileGroupTitle>
        {ALEVEL_BOARDS.map((board) => (
          <a
            key={board.name}
            href={board.paperBoardTo}
            onClick={onNavigate}
            className="flex items-center justify-between rounded-lg border border-violet-100 bg-white px-3 py-2.5 text-[13.5px] font-semibold text-slate-800 hover:bg-violet-50"
          >
            {board.name} A-Level past papers
            <span className="font-mono-num text-[11px] font-medium text-slate-600">
              {board.subjects.length} subjects
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

function MobileQualification({ qual, onNavigate }: { qual: "GCSE" | "A-Level"; onNavigate: () => void }) {
  const boards = qual === "GCSE" ? GCSE_BOARDS : ALEVEL_BOARDS;
  const boundariesTo = qual === "GCSE" ? "/gcse/" : "/explorer/?qual=A-Level";
  const papersTo = qual === "GCSE" ? "/courses/gcse/" : "/courses/a-level/";
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-2 text-[12.5px] font-semibold">
        <a
          href={boundariesTo}
          onClick={onNavigate}
          className="rounded-md border border-violet-200 bg-white px-2.5 py-1.5 text-violet-800 hover:bg-violet-50"
        >
          All {qual === "GCSE" ? "GCSE" : "A-Level"} boundaries
        </a>
        <a
          href={papersTo}
          onClick={onNavigate}
          className="rounded-md border border-violet-200 bg-white px-2.5 py-1.5 text-violet-800 hover:bg-violet-50"
        >
          All {qual === "GCSE" ? "GCSE" : "A-Level"} past papers
        </a>
      </div>
      {boards.map((board) => (
        <BoardDetails key={board.name} board={board} qual={qual} onNavigate={onNavigate} />
      ))}
    </div>
  );
}

function MobileNotes({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3">
        <p className="text-[12.5px] text-slate-600">
          <span className="font-mono-num font-semibold text-slate-800">{NOTES_COURSE_COUNT}</span>{" "}
          free courses across{" "}
          <span className="font-mono-num font-semibold text-slate-800">{NOTES_SUBJECT_COUNT}</span>{" "}
          subjects.
        </p>
        <a
          href="/study-notes/"
          onClick={onNavigate}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-violet-800 px-3 py-2 text-[13px] font-semibold text-white hover:bg-violet-900"
        >
          All study notes <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <div>
        <MobileGroupTitle>Most used subjects</MobileGroupTitle>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {NOTES_SHORTCUTS.map((shortcut) => (
            <a
              key={shortcut.href}
              href={shortcut.href}
              onClick={onNavigate}
              className={MOBILE_CHIP}
            >
              {shortcut.label}
            </a>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <MobileGroupTitle>Subject groups</MobileGroupTitle>
        {NOTES_GROUPS.map((group) => (
          <a
            key={group.id}
            href={`/study-notes/#group-${group.id}`}
            onClick={onNavigate}
            className="flex items-center justify-between gap-2 rounded-xl border border-violet-100 bg-white px-3 py-2.5 hover:border-violet-300 hover:bg-violet-50"
          >
            <span className="min-w-0">
              <span className="font-serif-display block text-[15px] font-semibold text-violet-950">
                {group.label}
              </span>
              <span className="block text-[11.5px] text-slate-600">{group.blurb}</span>
            </span>
            <span className="shrink-0 font-mono-num text-[11px] font-semibold text-violet-700">
              {group.courseCount} courses
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

function MobileTools({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="space-y-2">
      <a
        href="/study-tools/"
        onClick={onNavigate}
        className="flex items-center justify-between gap-2 rounded-lg bg-violet-800 px-3 py-2.5 text-[13px] font-semibold text-white hover:bg-violet-900"
      >
        Open Study Tools hub <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
      {STUDY_TOOLS.map((tool) => (
        <a
          key={tool.id}
          href={tool.to}
          onClick={onNavigate}
          className="flex items-start gap-2.5 rounded-xl border border-violet-100 bg-white p-3 hover:border-violet-300 hover:bg-violet-50/60"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-100 text-violet-800">
            <StudyToolIcon id={tool.id} className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-1.5">
              <span className="font-serif-display text-[15px] font-semibold text-violet-950">
                {tool.title}
              </span>
              {tool.badge ? (
                <span className="rounded-full border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-violet-700">
                  {tool.badge}
                </span>
              ) : null}
            </span>
            <span className="mt-0.5 block text-[12px] leading-relaxed text-slate-600">
              {tool.blurb}
            </span>
          </span>
        </a>
      ))}
      <p className="px-1 pt-1 text-[11.5px] leading-relaxed text-slate-600">
        An exam timetable view needs an official exam-date dataset the site does not hold yet. Add
        your own dates in the study planner.
      </p>
    </div>
  );
}

function SectionBody({ panel, onNavigate }: { panel: MobilePanelId; onNavigate: () => void }) {
  if (panel === "grade-boundaries") return <MobileBoundaries onNavigate={onNavigate} />;
  if (panel === "past-papers") return <MobilePapers onNavigate={onNavigate} />;
  if (panel === "gcse") return <MobileQualification qual="GCSE" onNavigate={onNavigate} />;
  if (panel === "a-level") return <MobileQualification qual="A-Level" onNavigate={onNavigate} />;
  if (panel === "study-notes") return <MobileNotes onNavigate={onNavigate} />;
  return <MobileTools onNavigate={onNavigate} />;
}

export function MobileNav({
  open,
  onOpenChange,
  onSearch,
  returnFocusRef,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSearch: () => void;
  returnFocusRef?: RefObject<HTMLElement | null>;
}) {
  const session = useSession();
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (open) setExpanded(null);
  }, [open]);

  const close = () => onOpenChange(false);
  const nextPath =
    typeof window === "undefined"
      ? "/"
      : `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const signInHref = `/auth/?next=${encodeURIComponent(nextPath)}`;
  const registerHref = `/auth/?mode=signup&next=${encodeURIComponent(nextPath)}`;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[80] bg-violet-950/50" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef?.current?.focus();
          }}
          className="fixed inset-y-0 right-0 z-[90] flex h-[100dvh] w-full max-w-[440px] flex-col overflow-hidden bg-white shadow-2xl outline-none"
        >
          <DialogPrimitive.Title className="sr-only">Grade Explorer menu</DialogPrimitive.Title>
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-violet-100 bg-white px-4">
            <a
              href="/"
              onClick={close}
              className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-700 to-violet-900 text-white">
                <GraduationCap className="h-[17px] w-[17px]" aria-hidden="true" />
              </span>
              <span className="font-serif-display truncate text-[19px] font-semibold tracking-tight text-violet-950">
                Grade Explorer
              </span>
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-violet-200 text-violet-900 transition-colors hover:bg-violet-50"
            >
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 py-4">
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onSearch();
              }}
              className="pressable mb-3 flex w-full items-center gap-2 rounded-lg border border-violet-200 bg-violet-50/60 px-3 py-2.5 text-left text-[13.5px] font-medium text-violet-900 transition-colors hover:bg-violet-50"
            >
              <Search className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
              Search notes, courses or subjects…
            </button>

            <nav aria-label="Mobile" className="min-w-0">
              <ul className="space-y-1">
                {SECTIONS.map((section) => {
                  const isOpen = expanded === section.id;
                  return (
                    <li key={section.id} className="min-w-0 border-b border-violet-50 pb-1 last:border-b-0">
                      <div className="flex min-w-0 items-stretch gap-1">
                        <a
                          href={section.href}
                          onClick={close}
                          className={SECTION_LINK}
                        >
                          <span className="min-w-0 break-words">{section.label}</span>
                        </a>
                        {section.panel ? (
                          <button
                            type="button"
                            onClick={() => setExpanded(isOpen ? null : section.id)}
                            aria-expanded={isOpen}
                            aria-controls={`mobile-panel-${section.id}`}
                            aria-label={`${isOpen ? "Hide" : "Show"} ${section.label} links`}
                            className="pressable grid w-11 shrink-0 place-items-center rounded-lg text-violet-700 transition-colors hover:bg-violet-50"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            />
                          </button>
                        ) : null}
                      </div>
                      {section.panel && isOpen ? (
                        <div
                          id={`mobile-panel-${section.id}`}
                          className="min-w-0 px-1 pb-3 pt-1"
                        >
                          <SectionBody panel={section.panel} onNavigate={close} />
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="shrink-0 border-t border-violet-100 bg-violet-50/40 px-4 py-3">
            {session === null ? (
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 text-xs text-slate-600">Free account</span>
                <span className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={signInHref}
                    onClick={close}
                    className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2 text-sm font-semibold text-violet-800 hover:bg-violet-50"
                  >
                    Sign in
                  </a>
                  <a
                    href={registerHref}
                    onClick={close}
                    className="pressable inline-flex min-h-11 items-center whitespace-nowrap rounded-md bg-violet-800 px-3 text-sm font-semibold text-white hover:bg-violet-900"
                  >
                    Register
                  </a>
                </span>
              </div>
            ) : (
              <p className="text-center text-[11.5px] text-slate-600">
                Free revision tools · no ads · no paywall
              </p>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
