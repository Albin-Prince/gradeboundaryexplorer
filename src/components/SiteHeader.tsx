import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpenCheck, ChevronDown, GraduationCap, Menu, Search, X } from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { GCSE_LATEST_YEAR } from "@/lib/gcse-years";
import { DATA_CHECKED } from "@/lib/site";
import { SubjectSearch, SubjectSearchPanel } from "./SubjectSearch";
import { UserMenu } from "./UserMenu";

const PRIMARY = [
  { label: "Grade boundaries", to: "/gcse/" },
  { label: "Past papers", to: "/courses/", exact: true },
  { label: "A-Level", to: "/courses/a-level/" },
] as const;

const TOOLS = [
  { label: "Compare boundaries", to: "/explorer/", detail: "Boards, tiers and years side by side" },
  { label: "Grade calculator", to: "/predictor/", detail: "Turn a mark into a grade" },
  { label: "My progress", to: "/mocks/", detail: "Mocks, papers and tests" },
  { label: "Study planner", to: "/planner/", detail: "Week-by-week plan and exam countdown" },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });
  const fullHref = useRouterState({ select: (s) => s.location.href });
  const session = useSession();
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsButtonRef = useRef<HTMLButtonElement>(null);
  const toolsMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const initialToolFocus = useRef(0);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    setOpen(false);
    setToolsOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const toolItems = () =>
    Array.from(toolsMenuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  const focusToolItem = (index: number) => {
    const items = toolItems();
    if (items.length === 0) return;
    const next = ((index % items.length) + items.length) % items.length;
    items[next]?.focus();
  };

  const openTools = (focusIndex: number) => {
    initialToolFocus.current = focusIndex;
    setToolsOpen(true);
  };

  // Move focus into the menu when it opens from click or the keyboard. Focus
  // directly in the effect (not in requestAnimationFrame) so it also works
  // when the tab is in the background.
  useEffect(() => {
    if (!toolsOpen) return;
    const items = Array.from(
      toolsMenuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );
    if (items.length === 0) return;
    const requested = initialToolFocus.current;
    const index = requested < 0 ? items.length - 1 : Math.min(requested, items.length - 1);
    items[index]?.focus();
  }, [toolsOpen]);

  useEffect(() => {
    if (!toolsOpen) return;
    const onDown = (event: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) setToolsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [toolsOpen]);

  useEffect(() => {
    if (!open && !toolsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (toolsOpen) {
        setToolsOpen(false);
        toolsButtonRef.current?.focus();
      }
      if (open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, toolsOpen]);

  // URLs carry a trailing slash; compare paths with it removed.
  const trimSlash = (value: string) => (value.length > 1 ? value.replace(/\/+$/, "") : value);
  const isActive = (to: string, exact = false) => {
    const path = trimSlash(pathname);
    const target = trimSlash(to);
    return exact ? path === target : path === target || path.startsWith(target + "/");
  };
  const isALevelExplorerActive =
    isActive("/explorer/") && /(?:^|[?&])qual=A-Level(?:&|$)/.test(searchStr);
  const isToolActive = (to: string) =>
    trimSlash(to) === "/explorer" ? isActive(to) && !isALevelExplorerActive : isActive(to);
  const toolActive = TOOLS.some((item) => isToolActive(item.to));
  const nextPath = pathname === "/auth" || pathname === "/auth/" ? "/" : fullHref;

  const navLinkClass = (active: boolean) =>
    `pressable rounded-md px-2.5 py-1.5 text-[14px] font-medium transition-colors ${
      active
        ? "bg-[#eff6ff] text-[#1e40af] font-semibold"
        : "text-[#334155] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
    }`;
  const mobileLinkClass = (active: boolean) =>
    `flex items-center justify-between rounded-md px-3 py-2.5 text-[14.5px] font-medium transition-colors ${
      active ? "bg-[#eff6ff] text-[#1e40af] font-semibold" : "text-[#334155] hover:bg-[#f1f5f9]"
    }`;

  return (
    <>
      <div className="border-b border-slate-800 bg-[#0f172a] text-slate-300">
        <div className="mx-auto flex min-h-8 w-full max-w-7xl items-center justify-between gap-3 px-4 py-1 text-[12px] sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
            <p className="truncate">
              <span className="font-medium text-white">
                June {GCSE_LATEST_YEAR} series verified
              </span>
              <span className="hidden text-slate-400 sm:inline">
                {" "}
                · Official AQA, Pearson Edexcel &amp; OCR publications · Checked {DATA_CHECKED}
              </span>
            </p>
          </div>
          <Link
            to="/gcse/"
            className="shrink-0 font-medium text-sky-300 transition-colors hover:text-white hover:underline"
          >
            Browse GCSE →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link
            to="/"
            className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-md py-1 sm:min-h-0"
            aria-label="Grade Explorer home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-md bg-[#0f172a] text-white">
              <GraduationCap className="h-[17px] w-[17px]" aria-hidden="true" />
            </span>
            <span className="font-serif-display text-[19px] font-semibold tracking-tight text-[#0f172a]">
              Grade Explorer
            </span>
          </Link>

          <nav aria-label="Main" className="ml-3 hidden items-center gap-1 lg:flex">
            <Link
              to="/gcse/"
              aria-current={isActive("/gcse/") ? "page" : undefined}
              className={navLinkClass(isActive("/gcse/"))}
            >
              Grade boundaries
            </Link>
            <Link
              to="/explorer/"
              search={{ qual: "A-Level" }}
              aria-current={isALevelExplorerActive ? "page" : undefined}
              className={navLinkClass(isALevelExplorerActive)}
            >
              A-Level boundaries
            </Link>
            {PRIMARY.filter((item) => item.to !== "/gcse/").map((item) => {
              const active = isActive(item.to, "exact" in item ? item.exact : false);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={navLinkClass(active)}
                >
                  {item.label}
                </Link>
              );
            })}
            <div ref={toolsRef} className="relative">
              <button
                ref={toolsButtonRef}
                type="button"
                onClick={() => {
                  if (toolsOpen) setToolsOpen(false);
                  else openTools(0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    openTools(0);
                  }
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    openTools(-1);
                  }
                }}
                aria-expanded={toolsOpen}
                aria-haspopup="menu"
                aria-controls="site-tools-menu"
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[14px] font-medium transition-colors ${
                  toolActive
                    ? "bg-[#eff6ff] font-semibold text-[#1e40af]"
                    : "text-[#334155] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
                }`}
              >
                Tools
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${toolsOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {toolsOpen ? (
                <div
                  ref={toolsMenuRef}
                  id="site-tools-menu"
                  role="menu"
                  aria-label="Tools"
                  onKeyDown={(event) => {
                    const items = toolItems();
                    const current = items.indexOf(document.activeElement as HTMLElement);
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      focusToolItem(current + 1);
                    } else if (event.key === "ArrowUp") {
                      event.preventDefault();
                      focusToolItem(current - 1);
                    } else if (event.key === "Home") {
                      event.preventDefault();
                      focusToolItem(0);
                    } else if (event.key === "End") {
                      event.preventDefault();
                      focusToolItem(items.length - 1);
                    } else if (event.key === "Escape") {
                      event.preventDefault();
                      setToolsOpen(false);
                      toolsButtonRef.current?.focus();
                    } else if (event.key === "Tab") {
                      setToolsOpen(false);
                    }
                  }}
                  className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white p-1.5 shadow-lg"
                >
                  {TOOLS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      tabIndex={-1}
                      onClick={() => setToolsOpen(false)}
                      className="block rounded-md px-3 py-2 transition-colors hover:bg-[#f8fafc] focus:bg-[#f8fafc] focus:outline-none"
                    >
                      <span className="block text-sm font-semibold text-[#0f172a]">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#475569]">{item.detail}</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <SubjectSearch />
            <button
              type="button"
              onClick={(event) => {
                // Focus explicitly so closing the dialog returns focus here even
                // in browsers that do not focus buttons on mouse click.
                event.currentTarget.focus();
                setSearchOpen(true);
              }}
              className="grid h-11 w-11 place-items-center rounded-md border border-[#e2e8f0] text-[#334155] transition-colors hover:bg-[#f1f5f9] sm:h-9 sm:w-9 xl:hidden"
              aria-label="Search GCSE or A-Level subjects"
            >
              <Search className="h-[17px] w-[17px]" aria-hidden="true" />
            </button>
            <UserMenu />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-md border border-[#e2e8f0] text-[#334155] transition-colors hover:bg-[#f1f5f9] sm:h-9 sm:w-9 lg:hidden"
              aria-expanded={open}
              aria-controls="site-mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {open ? (
          <div id="site-mobile-nav" className="border-t border-[#e2e8f0] bg-white lg:hidden">
            <nav aria-label="Mobile" className="mx-auto w-full max-w-7xl px-4 py-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setSearchOpen(true);
                }}
                className="mb-2 flex w-full items-center gap-2 rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3 py-2.5 text-left text-[14.5px] font-medium text-[#334155]"
              >
                <Search className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                Search GCSE or A-Level subjects
              </button>
              <Link
                to="/gcse/"
                onClick={() => setOpen(false)}
                aria-current={isActive("/gcse/") ? "page" : undefined}
                className={mobileLinkClass(isActive("/gcse/"))}
              >
                Grade boundaries
                {isActive("/gcse/") ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1e40af]" aria-hidden="true" />
                ) : null}
              </Link>
              <Link
                to="/explorer/"
                search={{ qual: "A-Level" }}
                onClick={() => setOpen(false)}
                aria-current={isALevelExplorerActive ? "page" : undefined}
                className={mobileLinkClass(isALevelExplorerActive)}
              >
                A-Level boundaries
                {isALevelExplorerActive ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1e40af]" aria-hidden="true" />
                ) : null}
              </Link>
              {PRIMARY.filter((item) => item.to !== "/gcse/").map((item) => {
                const active = isActive(item.to, "exact" in item ? item.exact : false);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={mobileLinkClass(active)}
                  >
                    {item.label}
                    {active ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1e40af]" aria-hidden="true" />
                    ) : null}
                  </Link>
                );
              })}
              <p className="mt-4 px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569]">
                Tools
              </p>
              {TOOLS.map((item) => {
                const active = isToolActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={mobileLinkClass(active)}
                  >
                    {item.label}
                    {active ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1e40af]" aria-hidden="true" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
            {session === null ? (
              <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 border-t border-[#e2e8f0] px-4 py-3">
                <span className="text-xs text-[#475569]">Open academic reference</span>
                <Link
                  to="/auth/"
                  search={{ next: nextPath }}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-[#1e40af]"
                >
                  Sign in or register
                </Link>
              </div>
            ) : null}
          </div>
        ) : null}
      </header>

      <SubjectSearchPanel open={searchOpen} onClose={closeSearch} returnFocusRef={menuButtonRef} />
    </>
  );
}
