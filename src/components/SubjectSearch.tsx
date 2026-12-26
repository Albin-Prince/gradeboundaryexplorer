import { useEffect, useId, useMemo, useRef, useState, type RefObject } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";

import { boardTheme } from "@/lib/board-theme";
import { searchSubjects, type SubjectHit as Hit } from "@/lib/subject-search";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

export function SearchField({
  onNavigate,
  placeholder = "Search subject or code…",
  variant = "compact",
}: {
  onNavigate?: () => void;
  placeholder?: string;
  variant?: "compact" | "prominent";
}) {
  const navigate = useNavigate();
  const listboxId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close on any outside click, including the desktop field that has no
  // onNavigate callback.
  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // Support `/` shortcut on prominent search bars or desktop header field
  useEffect(() => {
    if (variant !== "compact") return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        if (inputRef.current && inputRef.current.offsetParent !== null) {
          event.preventDefault();
          inputRef.current.focus();
          setOpen(true);
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [variant]);

  const hits = useMemo(() => searchSubjects(query), [query]);
  const activeIndex = hits.length > 0 ? Math.min(active, hits.length - 1) : -1;
  const showList = open && query.trim().length >= 2;
  const optionId = (index: number) => `${listboxId}-option-${index}`;
  const activeOptionId = activeIndex >= 0 ? optionId(activeIndex) : undefined;

  const go = (hit: Hit) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    if (hit.qual === "A-Level") {
      navigate({
        to: "/courses/a-level/$board/$subject/",
        params: { board: hit.board.toLowerCase(), subject: hit.subjectPath },
      });
      return;
    }
    navigate({
      to: "/gcse/$board/$subject/",
      params: { board: boardSlug(hit.board), subject: subjectSlug(hit.subject) },
      search: { tier: undefined, option: undefined },
    });
  };

  return (
    <div ref={box} className="relative w-full">
      <Search
        className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#475569] ${
          variant === "prominent" ? "h-4.5 w-4.5" : "h-4 w-4"
        }`}
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={showList ? activeOptionId : undefined}
        aria-label="Search GCSE or A-Level subjects"
        autoComplete="off"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            return;
          }
          if (!hits.length) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActive((current) => (Math.min(current, hits.length - 1) + 1) % hits.length);
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
            setActive(
              (current) => (Math.min(current, hits.length - 1) - 1 + hits.length) % hits.length,
            );
          }
          if (event.key === "Home" && open) {
            event.preventDefault();
            setActive(0);
          }
          if (event.key === "End" && open) {
            event.preventDefault();
            setActive(hits.length - 1);
          }
          if (event.key === "Enter" && showList) {
            event.preventDefault();
            if (hits[activeIndex]) go(hits[activeIndex]);
          }
        }}
        placeholder={placeholder}
        className={`w-full rounded-md border border-[#cbd5e1] text-sm text-[#0f172a] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[#64748b] focus:border-[#1e40af] focus:bg-white focus:ring-2 focus:ring-[#1e40af]/15 ${
          variant === "prominent"
            ? "h-11 bg-white pl-10 pr-4 shadow-xs"
            : "h-9 bg-[#f8fafc] pl-9 pr-12"
        }`}
      />
      {variant === "compact" && !query ? (
        <kbd
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded border border-[#cbd5e1] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#64748b] sm:inline-block"
        >
          ⌘K
        </kbd>
      ) : null}

      {showList ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-lg">
          {hits.length === 0 ? (
            <p className="px-4 py-4 text-sm text-[#475569]" role="status">
              No subject matches &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              <ul
                id={listboxId}
                role="listbox"
                aria-label="Subject results"
                className="max-h-[min(60vh,420px)] overflow-y-auto p-1.5"
              >
                {hits.map((hit, index) => {
                  const theme = boardTheme(hit.board);
                  return (
                    <li key={hit.qual + hit.board + hit.subject} role="presentation">
                      <button
                        id={optionId(index)}
                        type="button"
                        role="option"
                        aria-selected={index === activeIndex}
                        tabIndex={-1}
                        onMouseEnter={() => setActive(index)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => go(hit)}
                        className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left transition-colors ${
                          index === activeIndex ? "bg-[#eff6ff]" : "hover:bg-[#f8fafc]"
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-[#0f172a]">
                            {hit.label}
                          </span>
                          <span className="text-xs text-[#475569]">{hit.qual}</span>
                        </span>
                        <span
                          className={`shrink-0 rounded border px-1.5 py-0.5 text-[11px] font-semibold ${theme.badge}`}
                        >
                          {hit.board}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="border-t border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-[11px] text-[#475569]">
                {hits.length} {hits.length === 1 ? "result" : "results"} · use arrow keys and Enter
              </p>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function SubjectSearch() {
  return (
    <div className="hidden w-[250px] xl:block">
      <SearchField />
    </div>
  );
}

export function SubjectSearchPanel({
  open,
  onClose,
  returnFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  /** Used when the element that opened the dialog was removed (mobile menu). */
  returnFocusRef?: RefObject<HTMLElement | null>;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const fallbackFocus = returnFocusRef?.current ?? null;
    const dialog = dialogRef.current;
    const focusables = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.tabIndex >= 0 && element.offsetParent !== null);
    // Focus the search input once the dialog is mounted.
    const first = focusables().find((element) => element.tagName === "INPUT") ?? focusables()[0];
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === firstItem || !dialog?.contains(active))) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && (active === lastItem || !dialog?.contains(active))) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      const previous = previousFocus.current;
      // Restore focus to the opener. If it was inside the mobile menu it is now
      // gone, so use the menu button instead of leaving focus on <body>.
      const target =
        previous &&
        previous.isConnected &&
        previous !== document.body &&
        !dialog?.contains(previous)
          ? previous
          : fallbackFocus;
      target?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  if (!open) return null;
  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subject-search-title"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0f172a]/50 backdrop-blur-[2px]"
      />
      <div className="relative mx-auto mt-20 w-[min(92vw,560px)] rounded-lg border border-[#e2e8f0] bg-white p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p id="subject-search-title" className="text-sm font-semibold text-[#0f172a]">
            Find subject or qualification
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="grid h-8 w-8 place-items-center rounded-md text-[#334155] hover:bg-[#f1f5f9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <SearchField onNavigate={onClose} variant="prominent" />
        <p className="mt-3 text-xs text-[#475569]">
          Type at least two letters, then press Enter or select a result. Search by subject, board,
          or qualification.
        </p>
      </div>
    </div>
  );
}
