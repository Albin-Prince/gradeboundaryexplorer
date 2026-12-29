import type { ReactNode } from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { ArrowRight } from "lucide-react";

import {
  aLevelBoardsNav,
  gcseBoardsNav,
  gcseSubjectIndexGroups,
  notesIndexGroups,
  notesShortcuts,
  STUDY_TOOLS,
  type NavBoard,
  type NotesGroupSection,
  type SubjectGroupId,
} from "@/lib/nav-data";
import { StudyToolIcon } from "@/components/study-tools/StudyToolIcon";

const GCSE_BOARDS = gcseBoardsNav();
const ALEVEL_BOARDS = aLevelBoardsNav();
const GCSE_INDEX_GROUPS = gcseSubjectIndexGroups();
const NOTES_GROUPS = notesIndexGroups();
const NOTES_SHORTCUTS = notesShortcuts(NOTES_GROUPS);
const NOTES_COURSE_COUNT = NOTES_GROUPS.reduce((total, group) => total + group.courseCount, 0);
const NOTES_SUBJECT_COUNT = NOTES_GROUPS.reduce((total, group) => total + group.subjects.length, 0);

const LINK =
  "block rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-900 focus-visible:bg-violet-50 focus-visible:text-violet-900 focus-visible:outline-none";
const CHIP =
  "inline-flex max-w-full items-center rounded-lg border border-transparent px-2 py-1 text-left text-[12.5px] font-medium leading-5 text-slate-700 transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-900 focus-visible:border-violet-300 focus-visible:bg-violet-50 focus-visible:text-violet-900 focus-visible:outline-none";
const TILE =
  "group flex h-full flex-col rounded-xl border border-violet-100 bg-violet-50/50 p-3.5 text-left transition-colors hover:border-violet-300 hover:bg-violet-50 focus-visible:border-violet-400 focus-visible:bg-violet-50 focus-visible:outline-none";
const BOARD_CHIP =
  "inline-flex items-center rounded-md border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-violet-800 transition-colors hover:border-violet-400 hover:bg-violet-100 hover:text-violet-950 focus-visible:border-violet-500 focus-visible:outline-none";

type PanelLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
  "aria-label"?: string;
};

/** Anchor that joins Radix's focus group so arrow keys move through panel links. */
export function PanelLink({ href, className, children, onNavigate, ...rest }: PanelLinkProps) {
  return (
    <NavigationMenuPrimitive.Link asChild>
      <a href={href} className={className} onClick={onNavigate} {...rest}>
        {children}
      </a>
    </NavigationMenuPrimitive.Link>
  );
}

function PanelFrame({ children }: { children: ReactNode }) {
  return (
    <div className="max-h-[min(72vh,660px)] w-full overflow-y-auto overscroll-contain bg-white p-5 sm:p-6">
      {children}
    </div>
  );
}

function GroupTitle({ children }: { children: ReactNode }) {
  return (
    <p className="font-serif-display text-[11.5px] font-bold uppercase tracking-[0.13em] text-violet-700">
      {children}
    </p>
  );
}

function BoardColumn({
  board,
  qual,
  onNavigate,
}: {
  board: NavBoard;
  qual: "GCSE" | "A-Level";
  onNavigate?: () => void;
}) {
  const boundariesTo =
    qual === "GCSE"
      ? `/gcse/${board.slug}/`
      : `/explorer/?qual=A-Level&board=${encodeURIComponent(board.name)}`;
  const papersTo =
    qual === "GCSE" ? `/courses/gcse/${board.slug}/` : `/courses/a-level/${board.slug}/`;
  return (
    <section aria-label={`${board.name} ${qual} subjects`} className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 border-b border-violet-100 pb-2">
        <PanelLink
          href={qual === "GCSE" ? board.to : papersTo}
          onNavigate={onNavigate}
          className="font-serif-display rounded text-lg font-semibold text-violet-950 hover:text-violet-700 focus-visible:text-violet-700 focus-visible:outline-none"
        >
          {board.name}
        </PanelLink>
        <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold">
          <PanelLink
            href={boundariesTo}
            onNavigate={onNavigate}
            className="rounded px-1 py-0.5 text-violet-700 hover:bg-violet-50 hover:text-violet-950 focus-visible:bg-violet-50 focus-visible:outline-none"
          >
            Boundaries
          </PanelLink>
          <span aria-hidden="true" className="text-violet-200">
            ·
          </span>
          <PanelLink
            href={papersTo}
            onNavigate={onNavigate}
            className="rounded px-1 py-0.5 text-violet-700 hover:bg-violet-50 hover:text-violet-950 focus-visible:bg-violet-50 focus-visible:outline-none"
          >
            Papers
          </PanelLink>
        </span>
      </div>
      {board.groups.map((group) => (
        <div key={group.id} className="mt-3">
          <GroupTitle>
            {group.label}{" "}
            <span className="font-sans text-[10.5px] font-semibold normal-case tracking-normal text-slate-600">
              {group.subjects.length}
            </span>
          </GroupTitle>
          <div className="mt-1 flex flex-wrap gap-0.5">
            {group.subjects.map((subject) => (
              <PanelLink
                key={subject.to}
                href={subject.to}
                className={CHIP}
                onNavigate={onNavigate}
              >
                {subject.label}
              </PanelLink>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function QualificationPanel({
  qual,
  onNavigate,
}: {
  qual: "GCSE" | "A-Level";
  onNavigate?: () => void;
}) {
  const boards = qual === "GCSE" ? GCSE_BOARDS : ALEVEL_BOARDS;
  const subjectCount = boards.reduce((total, board) => total + board.subjects.length, 0);
  const boundariesTo = qual === "GCSE" ? "/gcse/" : "/explorer/?qual=A-Level";
  const papersTo = qual === "GCSE" ? "/courses/gcse/" : "/courses/a-level/";
  return (
    <PanelFrame>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-violet-100 pb-3">
        <div>
          <GroupTitle>{qual === "GCSE" ? "GCSE" : "A Level"}</GroupTitle>
          <p className="mt-0.5 font-serif-display text-xl font-semibold text-violet-950">
            {subjectCount} subjects by board and subject group
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[12px] font-semibold">
          <PanelLink
            href={boundariesTo}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-violet-800 hover:bg-violet-50 focus-visible:bg-violet-50 focus-visible:outline-none"
          >
            All {qual === "GCSE" ? "GCSE" : "A-Level"} boundaries
          </PanelLink>
          <PanelLink
            href={papersTo}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-violet-800 hover:bg-violet-50 focus-visible:bg-violet-50 focus-visible:outline-none"
          >
            All {qual === "GCSE" ? "GCSE" : "A-Level"} past papers
          </PanelLink>
        </div>
      </div>
      <div className="grid gap-x-7 gap-y-6 lg:grid-cols-3">
        {boards.map((board) => (
          <BoardColumn key={board.name} board={board} qual={qual} onNavigate={onNavigate} />
        ))}
      </div>
    </PanelFrame>
  );
}

export function GradeBoundariesPanel({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <PanelFrame>
      <GroupTitle>By board</GroupTitle>
      <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {GCSE_BOARDS.map((board) => (
          <PanelLink
            key={board.name}
            href={board.boundaryBoardTo}
            className={TILE}
            onNavigate={onNavigate}
          >
            <span className="font-serif-display text-lg font-semibold text-violet-950 group-hover:text-violet-800">
              GCSE {board.name}
            </span>
            <span className="mt-0.5 text-xs text-slate-600">
              {board.subjects.length} subjects · every published series
            </span>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700">
              Open boundaries <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </PanelLink>
        ))}
        <PanelLink
          href="/explorer/?qual=A-Level"
          className="group flex h-full flex-col rounded-xl border border-violet-900 bg-violet-900 p-3.5 text-left text-white transition-colors hover:bg-violet-950 focus-visible:bg-violet-950 focus-visible:outline-none"
          onNavigate={onNavigate}
        >
          <span className="font-serif-display text-lg font-semibold">A-Level boundaries</span>
          <span className="mt-0.5 text-xs text-violet-100">
            AQA · Edexcel · OCR in the boundary explorer
          </span>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-100">
            Open explorer <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </PanelLink>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-violet-100 pt-3">
        <GroupTitle>By subject</GroupTitle>
        <PanelLink
          href="/gcse/"
          onNavigate={onNavigate}
          className="rounded text-[12px] font-semibold text-violet-700 hover:text-violet-950 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
        >
          All grade boundaries →
        </PanelLink>
      </div>
      <div className="mt-2.5 grid gap-x-7 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
        {GCSE_INDEX_GROUPS.map((group) => (
          <div key={group.id} className="min-w-0">
            <GroupTitle>{group.label}</GroupTitle>
            <ul className="mt-1.5 space-y-0.5">
              {group.entries.map((entry) => (
                <li key={entry.label} className="flex flex-wrap items-center gap-1 py-0.5">
                  <span className="text-[13px] font-medium leading-5 text-slate-800">
                    {entry.label}
                  </span>
                  {entry.boards.map((board) => (
                    <PanelLink
                      key={board.board}
                      href={board.to}
                      className={BOARD_CHIP}
                      onNavigate={onNavigate}
                      aria-label={`${board.board} GCSE ${entry.label} grade boundaries`}
                    >
                      {board.board}
                    </PanelLink>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PanelFrame>
  );
}

export function PastPapersPanel({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <PanelFrame>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <GroupTitle>By qualification</GroupTitle>
          <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
            <PanelLink href="/courses/gcse/" className={TILE} onNavigate={onNavigate}>
              <span className="font-serif-display text-lg font-semibold text-violet-950 group-hover:text-violet-800">
                GCSE past papers
              </span>
              <span className="mt-0.5 text-xs text-slate-600">
                Question papers, mark schemes and examiner reports by board and subject.
              </span>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700">
                Browse GCSE <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </PanelLink>
            <PanelLink href="/courses/a-level/" className={TILE} onNavigate={onNavigate}>
              <span className="font-serif-display text-lg font-semibold text-violet-950 group-hover:text-violet-800">
                A-Level past papers
              </span>
              <span className="mt-0.5 text-xs text-slate-600">
                Papers, mark schemes and examiner reports across AQA, Edexcel and OCR.
              </span>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700">
                Browse A-Level <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </PanelLink>
          </div>
          <PanelLink href="/courses/" className={`${LINK} mt-2`} onNavigate={onNavigate}>
            All past papers and revision notes →
          </PanelLink>
        </div>

        <div>
          <GroupTitle>By board</GroupTitle>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                GCSE
              </p>
              <ul className="mt-1">
                {GCSE_BOARDS.map((board) => (
                  <li key={board.name}>
                    <PanelLink
                      href={board.paperBoardTo}
                      className={`${LINK} flex items-center justify-between`}
                      onNavigate={onNavigate}
                    >
                      <span>{board.name}</span>
                      <span className="text-[11px] font-medium text-slate-600">
                        {board.subjects.length} subjects
                      </span>
                    </PanelLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                A Level
              </p>
              <ul className="mt-1">
                {ALEVEL_BOARDS.map((board) => (
                  <li key={board.name}>
                    <PanelLink
                      href={board.paperBoardTo}
                      className={`${LINK} flex items-center justify-between`}
                      onNavigate={onNavigate}
                    >
                      <span>{board.name}</span>
                      <span className="text-[11px] font-medium text-slate-600">
                        {board.subjects.length} subjects
                      </span>
                    </PanelLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}

function previewSubjects(group: NotesGroupSection): string[] {
  const popular = NOTES_SHORTCUTS.filter((item) => item.group === group.id).map(
    (item) => item.label,
  );
  const labels: string[] = [];
  const add = (label: string) => {
    if (!labels.includes(label)) labels.push(label);
  };
  for (const label of popular) add(label);
  for (const subject of group.subjects) {
    if (popular.some((name) => subject.label.startsWith(name + " "))) continue;
    add(subject.label);
  }
  for (const subject of group.subjects) add(subject.label);
  return labels.slice(0, 5);
}

export function StudyNotesPanel({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <PanelFrame>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <GroupTitle>Courses</GroupTitle>
          <p className="mt-0.5 font-serif-display text-2xl font-semibold text-violet-950">
            Free GCSE and A-level revision courses
          </p>
          <p className="mt-1 text-[13px] text-slate-600">
            <span className="font-mono-num font-semibold text-slate-800">{NOTES_COURSE_COUNT}</span>{" "}
            courses across{" "}
            <span className="font-mono-num font-semibold text-slate-800">
              {NOTES_SUBJECT_COUNT}
            </span>{" "}
            subjects · clear topic notes, worked examples and no paywall.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <PanelLink
            href="/study-notes/"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-800 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-900 focus-visible:bg-violet-900 focus-visible:outline-none"
          >
            All courses <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PanelLink>
          <PanelLink
            href="/courses/"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-white px-3.5 py-2 text-sm font-semibold text-violet-800 transition-colors hover:bg-violet-50 focus-visible:bg-violet-50 focus-visible:outline-none"
          >
            Past papers
          </PanelLink>
        </div>
      </div>

      <div className="mt-4 border-t border-violet-100 pt-3">
        <GroupTitle>Most used subjects</GroupTitle>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {NOTES_SHORTCUTS.map((shortcut) => (
            <PanelLink
              key={shortcut.href}
              href={shortcut.href}
              className={CHIP}
              onNavigate={onNavigate}
            >
              {shortcut.label}
            </PanelLink>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {NOTES_GROUPS.map((group) => (
          <div
            key={group.id}
            className="min-w-0 rounded-xl border border-violet-100 bg-violet-50/40 p-3.5"
          >
            <PanelLink
              href={`/study-notes/#group-${group.id}`}
              onNavigate={onNavigate}
              className="group flex items-baseline justify-between gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <span className="font-serif-display text-lg font-semibold text-violet-950 group-hover:text-violet-700">
                {group.label}
              </span>
              <span className="shrink-0 text-[11px] font-semibold text-violet-700">
                {group.courseCount} courses
              </span>
            </PanelLink>
            <p className="mt-0.5 text-xs text-slate-600">{group.blurb}</p>
            <ul className="mt-2 space-y-0.5">
              {previewSubjects(group).map((label) => (
                <li key={label}>
                  <PanelLink
                    href={`/study-notes/#group-${group.id}`}
                    onNavigate={onNavigate}
                    className="block truncate rounded px-1 py-0.5 text-[12.5px] font-medium text-slate-700 hover:bg-white hover:text-violet-800 focus-visible:bg-white focus-visible:text-violet-800 focus-visible:outline-none"
                  >
                    {label}
                  </PanelLink>
                </li>
              ))}
            </ul>
            {group.subjects.length > 5 ? (
              <PanelLink
                href={`/study-notes/#group-${group.id}`}
                onNavigate={onNavigate}
                className="mt-1.5 inline-block rounded px-1 text-[12px] font-semibold text-violet-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                +{group.subjects.length - 5} more subjects →
              </PanelLink>
            ) : null}
          </div>
        ))}
      </div>
    </PanelFrame>
  );
}

export function StudyToolsPanel({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <PanelFrame>
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-violet-100 pb-3">
        <div>
          <GroupTitle>Study tools</GroupTitle>
          <p className="mt-0.5 font-serif-display text-xl font-semibold text-violet-950">
            Every helper in one place
          </p>
        </div>
        <PanelLink
          href="/study-tools/"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-800 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-900 focus-visible:bg-violet-900 focus-visible:outline-none"
        >
          Open Study Tools hub <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </PanelLink>
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {STUDY_TOOLS.map((tool) => (
          <PanelLink
            key={tool.id}
            href={tool.to}
            onNavigate={onNavigate}
            className="group flex h-full flex-col rounded-xl border border-violet-100 bg-white p-3.5 text-left transition-colors hover:border-violet-300 hover:bg-violet-50/60 focus-visible:border-violet-400 focus-visible:bg-violet-50/60 focus-visible:outline-none"
          >
            <span className="flex items-center gap-2">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-100 text-violet-800">
                <StudyToolIcon id={tool.id} className="h-4 w-4" />
              </span>
              <span className="font-serif-display text-[15px] font-semibold leading-tight text-violet-950 group-hover:text-violet-800">
                {tool.title}
              </span>
              {tool.badge ? (
                <span className="ml-auto shrink-0 rounded-full border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-violet-700">
                  {tool.badge}
                </span>
              ) : null}
            </span>
            <span className="mt-1.5 text-xs leading-relaxed text-slate-600">{tool.blurb}</span>
          </PanelLink>
        ))}
      </div>
      <p className="mt-3 text-[11.5px] leading-relaxed text-slate-600">
        Everything is free. No account is needed for the timetables, converters and planner; the
        mock tracker works without an account on this device and syncs privately when you sign in.
      </p>
    </PanelFrame>
  );
}

export type PanelId =
  "grade-boundaries" | "past-papers" | "gcse" | "a-level" | "study-notes" | "study-tools";

export function MenuPanelContent({
  panel,
  onNavigate,
}: {
  panel: PanelId;
  onNavigate?: () => void;
}) {
  if (panel === "grade-boundaries") return <GradeBoundariesPanel onNavigate={onNavigate} />;
  if (panel === "past-papers") return <PastPapersPanel onNavigate={onNavigate} />;
  if (panel === "gcse") return <QualificationPanel qual="GCSE" onNavigate={onNavigate} />;
  if (panel === "a-level") return <QualificationPanel qual="A-Level" onNavigate={onNavigate} />;
  if (panel === "study-notes") return <StudyNotesPanel onNavigate={onNavigate} />;
  return <StudyToolsPanel onNavigate={onNavigate} />;
}

export { GCSE_BOARDS, ALEVEL_BOARDS, GCSE_INDEX_GROUPS, NOTES_GROUPS, NOTES_SHORTCUTS };
export type { SubjectGroupId };
