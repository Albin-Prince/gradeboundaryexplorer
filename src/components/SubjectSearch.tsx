import { useEffect, useId, useMemo, useRef, useState, type RefObject } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";

import { boardTheme } from "@/lib/board-theme";
import type { GlobalSearchHit } from "@/lib/global-search";
import { searchSubjects, type SubjectHit as Hit } from "@/lib/subject-search";

// Loading the note/course index helper is deferred until someone focuses or
// types in search, keeping it out of the initial bundle.
type GlobalSearchModule = typeof import("@/lib/global-search");
let globalSearchModule: GlobalSearchModule | null = null;
let globalSearchPromise: Promise<GlobalSearchModule> | null = null;
function loadGlobalSearch(): Promise<GlobalSearchModule> {
  if (!globalSearchPromise) {
    globalSearchPromise = import("@/lib/global-search").then((module) => {
      globalSearchModule = module;
      return module;
    });
  }
  return globalSearchPromise;
}
function prefetchGlobalSearch(): Promise<void> {
  return loadGlobalSearch().then((module) => module.prefetchGlobalSearch());
}
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

type DisplayHit = {
  key: string;
  kind: "subject" | "note" | "course";
  title: string;
  subtitle: string;
  badge: string;
  board: string;
  subjectHit?: Hit;
  url?: string;
};

export function SearchField({
  onNavigate,
  placeholder = "Search notes, courses or subjects…",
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
  const [globalHits, setGlobalHits] = useState<GlobalSearchHit[]>([]);
  const [globalLoading, setGlobalLoading] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The notes and course index (~2.3 MB JSON) is fetched only when someone
  // focuses or types in search. It must never compete with the first paint.

  // Close on any outside click, including the desktop field that has no
  // onNavigate callback.
  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // Support Cmd/Ctrl+K on prominent search bars or the desktop header field.
  useEffect(() => {
    if (variant !== "compact") return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        if (inputRef.current && inputRef.current.offsetParent !== null) {
          event.preventDefault();
          inputRef.current.focus();
          setOpen(true);
          void prefetchGlobalSearch();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [variant]);

  const needle = query.trim();
  const subjectHits = useMemo(() => searchSubjects(query), [query]);

  useEffect(() => {
    if (needle.length < 2) {
      setGlobalHits([]);
      setGlobalLoading(false);
      return;
    }
    let cancelled = false;
    if (globalSearchModule?.isGlobalSearchReady()) {
      setGlobalHits(globalSearchModule.searchGlobal(needle, 10));
      setGlobalLoading(false);
      return;
    }
    setGlobalLoading(true);
    void loadGlobalSearch()
      .then(async (module) => {
        if (!module.isGlobalSearchReady()) await module.prefetchGlobalSearch();
        if (cancelled) return;
        setGlobalHits(module.searchGlobal(needle, 10));
      })
      .catch(() => {
        if (!cancelled) setGlobalHits([]);
      })
      .finally(() => {
        if (!cancelled) setGlobalLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [needle]);

  const results = useMemo<DisplayHit[]>(() => {
    const lower = needle.toLowerCase();
    const subjects: DisplayHit[] = subjectHits.map((hit) => ({
      key: `subject:${hit.qual}:${hit.board}:${hit.subject}`,
      kind: "subject",
      title: hit.label,
      subtitle: `${hit.qual} · past papers, boundaries and notes`,
      badge: hit.board,
      board: hit.board,
      subjectHit: hit,
    }));
    const globals: DisplayHit[] = globalHits.map((hit) => ({
      key: `${hit.kind}:${hit.url}`,
      kind: hit.kind,
      title: hit.title,
      subtitle: hit.subtitle,
      badge: hit.code,
      board: hit.board,
      url: hit.url,
    }));
    const subjectFirst =
      subjects.length > 0 &&
      subjects.some((item) => {
        const label = item.title.toLowerCase();
        return label === lower || label.startsWith(lower);
      });
    const merged = subjectFirst
      ? [...subjects.slice(0, 3), ...globals, ...subjects.slice(3)]
      : [...globals, ...subjects];
    return merged.slice(0, 14);
  }, [globalHits, needle, subjectHits]);

  const activeIndex = results.length > 0 ? Math.min(active, results.length - 1) : -1;
  const showList = open && needle.length >= 2;
  const optionId = (index: number) => `${listboxId}-option-${index}`;
  const activeOptionId = activeIndex >= 0 ? optionId(activeIndex) : undefined;

  const go = (hit: DisplayHit) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    if (hit.kind === "subject" && hit.subjectHit) {
      const subject = hit.subjectHit;
      if (subject.qual === "A-Level") {
        navigate({
          to: "/courses/a-level/$board/$subject/",
          params: { board: subject.board.toLowerCase(), subject: subject.subjectPath },
        });
        return;
      }
      navigate({
        to: "/gcse/$board/$subject/",
        params: { board: boardSlug(subject.board), subject: subjectSlug(subject.subject) },
        search: { tier: undefined, option: undefined },
      });
      return;
    }
    if (hit.url) window.location.assign(hit.url);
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
        aria-haspopup="listbox"
        aria-expanded={showList}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={showList ? activeOptionId : undefined}
        aria-label="Search notes, courses and subjects"
        autoComplete="off"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
          void prefetchGlobalSearch();
        }}
        onFocus={() => {
          setOpen(true);
          void prefetchGlobalSearch();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            return;
          }
          if (!results.length) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActive((current) => (Math.min(current, results.length - 1) + 1) % results.length);
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
            setActive(
              (current) =>
                (Math.min(current, results.length - 1) - 1 + results.length) % results.length,
            );
          }
          if (event.key === "Home" && open) {
            event.preventDefault();
            setActive(0);
          }
          if (event.key === "End" && open) {
            event.preventDefault();
            setActive(results.length - 1);
          }
          if (event.key === "Enter" && showList) {
            event.preventDefault();
            if (results[activeIndex]) go(results[activeIndex]);
          }
        }}
        placeholder={placeholder}
        className={`w-full rounded-md border border-[#64748b] text-sm text-[#0f172a] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[#475569] focus:border-[#1e40af] focus:bg-white focus:ring-2 focus:ring-[#1e40af]/15 ${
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
          {results.length === 0 ? (
            <p className="px-4 py-4 text-sm text-[#475569]" role="status">
              {globalLoading
                ? "Loading notes and courses…"
                : `No notes, courses or subjects match “${query}”.`}
            </p>
          ) : (
            <>
              <ul
                id={listboxId}
                role="listbox"
                aria-label="Search results"
                className="max-h-[min(60vh,420px)] overflow-y-auto p-1.5"
              >
                {results.map((hit, index) => {
                  const theme = boardTheme(hit.board);
                  return (
                    <li key={hit.key} role="presentation">
                      <button
                        id={optionId(index)}
                        type="button"
                        role="option"
                        aria-selected={index === activeIndex}
                        tabIndex={-1}
                        onMouseEnter={() => setActive(index)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => go(hit)}
                        className={`flex w-full items-center justify-between gap-2.5 rounded-md px-2.5 py-2 text-left transition-colors ${
                          index === activeIndex ? "bg-[#eff6ff]" : "hover:bg-[#f8fafc]"
                        }`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-[#0f172a]">
                            {hit.title}
                          </span>
                          <span className="block truncate text-xs text-[#475569]">
                            {hit.subtitle}
                          </span>
                        </span>
                        <span
                          className={`max-w-[34%] shrink-0 truncate rounded border px-1.5 py-0.5 text-[11px] font-semibold ${theme.badge}`}
                        >
                          {hit.badge}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="border-t border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-[11px] text-[#475569]">
                {globalLoading
                  ? "Loading more notes and courses…"
                  : `${results.length} ${results.length === 1 ? "result" : "results"} · use arrow keys and Enter`}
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
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Lock background scrolling and make the page behind the modal inert.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const host = dialog?.parentElement;
    const siblings = host
      ? Array.from(host.children).filter(
          (element): element is HTMLElement => element instanceof HTMLElement && element !== dialog,
        )
      : [];
    for (const sibling of siblings) sibling.setAttribute("inert", "");
    return () => {
      document.body.style.overflow = previousOverflow;
      for (const sibling of siblings) sibling.removeAttribute("inert");
    };
  }, [open]);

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
        onCloseRef.current();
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
  }, [open, returnFocusRef]);

  if (!open) return null;
  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[95]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subject-search-title"
      aria-describedby="subject-search-help"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => onCloseRef.current()}
        className="absolute inset-0 h-full w-full cursor-default bg-[#0f172a]/50 backdrop-blur-[2px]"
      />
      <div
        role="document"
        className="relative mx-auto mt-16 max-h-[calc(100dvh-5.5rem)] w-[min(94vw,560px)] overflow-y-auto overscroll-contain rounded-lg border border-[#e2e8f0] bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-xl sm:mt-20 sm:max-h-[calc(100dvh-7rem)]"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="subject-search-title" className="text-sm font-semibold text-[#0f172a]">
            Search notes, courses and subjects
          </h2>
          <button
            type="button"
            onClick={() => onCloseRef.current()}
            aria-label="Close search"
            className="grid h-11 w-11 place-items-center rounded-md text-[#334155] hover:bg-[#f1f5f9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <SearchField onNavigate={() => onCloseRef.current()} variant="prominent" />
        <p id="subject-search-help" className="mt-3 text-xs text-[#475569]">
          Type at least two letters to search every note, course page, subject and board. Use the
          arrow keys and Enter to open a result.
        </p>
      </div>
    </div>
  );
}
