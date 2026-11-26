import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { boardSlug, listBoards, listSubjects, subjectSlug } from "@/lib/subjects";

type Hit = { board: string; subject: string };

// Every GCSE subject the site holds, flattened once for the header search.
const ALL_SUBJECTS: Hit[] = listBoards().flatMap((board) =>
  listSubjects(board).map((subject) => ({ board, subject })),
);

export function SubjectSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const hits = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (term.length < 2) return [];
    return ALL_SUBJECTS.filter(
      (hit) => hit.subject.toLowerCase().includes(term) || hit.board.toLowerCase().includes(term),
    ).slice(0, 8);
  }, [query]);

  const go = (hit: Hit) => {
    setOpen(false);
    setQuery("");
    navigate({
      to: "/gcse/$board/$subject",
      params: { board: boardSlug(hit.board), subject: subjectSlug(hit.subject) },
      search: { tier: undefined, option: undefined },
    });
  };

  return (
    <div ref={box} className="relative hidden xl:block">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b8b8b]"
        aria-hidden="true"
      />
      <input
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
        placeholder="Search a subject"
        aria-label="Search a subject"
        className="h-10 w-[210px] rounded-full border border-[#e2e2e2] bg-white pl-9 pr-4 text-sm text-[#171717] outline-none transition-[border-color,box-shadow] placeholder:text-[#8b8b8b] focus:border-[#265bf6] focus:ring-4 focus:ring-[#265bf6]/10 lg:w-[230px]"
      />

      {open && query.trim().length >= 2 ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-[330px] overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white shadow-[0_24px_48px_-20px_rgba(16,24,40,0.3)]">
          {hits.length === 0 ? (
            <p className="px-4 py-4 text-sm text-[#6b6b6b]">No subject matches “{query}”.</p>
          ) : (
            <ul role="listbox" aria-label="Subject results" className="p-1.5">
              {hits.map((hit, index) => (
                <li key={hit.board + hit.subject}>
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
                        {hit.subject}
                      </span>
                      <span className="text-xs text-[#6b6b6b]">GCSE · {hit.board}</span>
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
