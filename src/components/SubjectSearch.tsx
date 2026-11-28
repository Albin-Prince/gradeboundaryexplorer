import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";

import { listBoards, listSubjects, subjectLabel } from "@/lib/catalog";
import { ALEVEL_BOARDS } from "@/lib/a-level-papers";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

type Hit = {
  qual: "GCSE" | "A-Level";
  board: string;
  subject: string;
  label: string;
  subjectPath: string;
};

// Both qualifications the site actually publishes, flattened once.
const ALL_SUBJECTS: Hit[] = [
  ...listBoards().flatMap((board) =>
    listSubjects(board).map((subject) => ({
      qual: "GCSE" as const,
      board,
      subject,
      label: subjectLabel(board, subject),
      subjectPath: subjectSlug(subject),
    })),
  ),
  ...ALEVEL_BOARDS.flatMap((board) =>
    board.subjects.map((subject) => ({
      qual: "A-Level" as const,
      board: board.name,
      subject: subject.name,
      label: subject.name,
      subjectPath: subject.slug,
    })),
  ),
];

function SearchField({
  autoFocus = false,
  onNavigate,
}: {
  autoFocus?: boolean;
  onNavigate?: () => void;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!onNavigate) return;
    const onDown = (event: MouseEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [onNavigate]);

  const hits = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (term.length < 2) return [];
    return ALL_SUBJECTS.filter(
      (hit) =>
        hit.label.toLowerCase().includes(term) ||
        hit.subject.toLowerCase().includes(term) ||
        hit.board.toLowerCase().includes(term) ||
        hit.qual.toLowerCase().includes(term),
    ).slice(0, 10);
  }, [query]);

  const go = (hit: Hit) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    if (hit.qual === "A-Level") {
      navigate({
        to: "/courses/a-level/$board/$subject",
        params: { board: hit.board.toLowerCase(), subject: hit.subjectPath },
      });
      return;
    }
    navigate({
      to: "/gcse/$board/$subject",
      params: { board: boardSlug(hit.board), subject: subjectSlug(hit.subject) },
      search: { tier: undefined, option: undefined },
    });
  };

  return (
    <div ref={box} className="relative w-full">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b8b8b]"
        aria-hidden="true"
      />
      <input
        autoFocus={autoFocus}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
          if (!hits.length) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive((current) => (current + 1) % hits.length);
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((current) => (current - 1 + hits.length) % hits.length);
          }
          if (event.key === "Enter") {
            event.preventDefault();
            go(hits[active]);
          }
        }}
        placeholder="Search GCSE or A-Level"
        aria-label="Search GCSE or A-Level subjects"
        className="h-10 w-full rounded-full border border-[#e2e2e2] bg-white pl-9 pr-4 text-sm text-[#171717] outline-none transition-[border-color,box-shadow] placeholder:text-[#8b8b8b] focus:border-[#265bf6] focus:ring-4 focus:ring-[#265bf6]/10"
      />

      {open && query.trim().length >= 2 ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white shadow-[0_24px_48px_-20px_rgba(16,24,40,0.3)]">
          {hits.length === 0 ? (
            <p className="px-4 py-4 text-sm text-[#6b6b6b]">No subject matches “{query}”.</p>
          ) : (
            <ul role="listbox" aria-label="Subject results" className="p-1.5">
              {hits.map((hit, index) => (
                <li key={hit.qual + hit.board + hit.subject}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={index === active}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(hit)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      index === active ? "bg-[#eef2fe]" : "hover:bg-[#f6f6f6]"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[#171717]">
                        {hit.label}
                      </span>
                      <span className="text-xs text-[#6b6b6b]">{hit.qual} · {hit.board}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function SubjectSearch() {
  return (
    <div className="hidden w-[230px] xl:block">
      <SearchField />
    </div>
  );
}

export function SubjectSearchPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Search a subject"
    >
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="absolute inset-0 bg-[#0b1437]/40 backdrop-blur-[2px]"
      />
      <div className="relative mx-auto mt-20 w-[min(92vw,560px)] rounded-2xl border border-[#e8e8e8] bg-white p-4 shadow-[0_32px_64px_-24px_rgba(16,24,40,0.4)]">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[#0a0a0a]">Find your subject</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="grid h-8 w-8 place-items-center rounded-full text-[#323232] hover:bg-[#f5f5f5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <SearchField autoFocus onNavigate={onClose} />
        <p className="mt-3 text-xs text-[#6b6b6b]">
          Type at least two letters, then press Enter or pick a result.
        </p>
      </div>
    </div>
  );
}
