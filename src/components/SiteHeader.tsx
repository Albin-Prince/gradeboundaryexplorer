import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpenCheck, ChevronDown, GraduationCap, Menu, Search } from "lucide-react";

import { GCSE_LATEST_YEAR } from "@/lib/gcse-years";
import { DATA_CHECKED } from "@/lib/site";
import { UserMenu } from "./UserMenu";
import type { PanelId } from "./nav/MenuPanels";

// Desktop mega-menu panels only render when a menu opens; keep their content
// (and nav data) out of the initial bundle.
const loadMenuPanels = () => import("./nav/MenuPanels");
const MenuPanelContent = lazy(() =>
  loadMenuPanels().then((module) => ({ default: module.MenuPanelContent })),
);

// The search modal opens from the header button or Cmd/Ctrl+K; only load it
// (and the search index helper) when someone opens it.
const loadSubjectSearchPanel = () => import("./SubjectSearch");
const SubjectSearchPanel = lazy(() =>
  loadSubjectSearchPanel().then((module) => ({ default: module.SubjectSearchPanel })),
);

// The mobile drawer brings in Radix Dialog and all mobile menu content. Load it
// only when the visitor opens the menu (or hovers/focuses the trigger).
const loadMobileNav = () => import("./nav/MobileNav");
const MobileNav = lazy(() => loadMobileNav().then((module) => ({ default: module.MobileNav })));

type NavItem = {
  id: string;
  label: string;
  to:
    | "/gcse/"
    | "/courses/"
    | "/courses/gcse/"
    | "/courses/a-level/"
    | "/predictor/"
    | "/study-notes/"
    | "/study-tools/";
  panel: PanelId | null;
};

const NAV_ITEMS: NavItem[] = [
  { id: "grade-boundaries", label: "Grade Boundaries", to: "/gcse/", panel: "grade-boundaries" },
  { id: "past-papers", label: "Past Papers", to: "/courses/", panel: "past-papers" },
  { id: "gcse", label: "GCSE", to: "/courses/gcse/", panel: "gcse" },
  { id: "a-level", label: "A Level", to: "/courses/a-level/", panel: "a-level" },
  { id: "grade-calculator", label: "Grade Calculator", to: "/predictor/", panel: null },
  { id: "study-notes", label: "Courses", to: "/study-notes/", panel: "study-notes" },
  { id: "study-tools", label: "Study Tools", to: "/study-tools/", panel: "study-tools" },
];

function cleanPath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

function isNavActive(id: string, path: string): boolean {
  if (id === "grade-boundaries")
    return (
      path === "/gcse" ||
      path.startsWith("/gcse/") ||
      path === "/explorer" ||
      path.startsWith("/explorer/")
    );
  if (id === "past-papers") return path === "/courses";
  if (id === "gcse") return path === "/courses/gcse" || path.startsWith("/courses/gcse/");
  if (id === "a-level") return path === "/courses/a-level" || path.startsWith("/courses/a-level/");
  if (id === "grade-calculator") return path === "/predictor" || path.endsWith("/calculator");
  if (id === "study-notes") return path === "/study-notes" || path.includes("/study-notes");
  if (id === "study-tools") return path === "/study-tools" || path.startsWith("/study-tools/");
  return false;
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuValue, setMenuValue] = useState("");
  const [compact, setCompact] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuValueRef = useRef(menuValue);
  const openedByHoverRef = useRef(false);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pendingFocusRef = useRef<"first" | "last" | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const searchButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const path = cleanPath(pathname);
  const activeItem = NAV_ITEMS.find((item) => item.id === menuValue);
  const activePanel = activeItem?.panel ?? null;

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const cancelTimers = useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
  }, [clearOpenTimer, clearCloseTimer]);

  const closeMenu = useCallback(() => {
    cancelTimers();
    pendingFocusRef.current = null;
    openedByHoverRef.current = false;
    setMenuValue("");
  }, [cancelTimers]);

  const openNow = useCallback(
    (value: string, focus: "first" | "last" | null = null) => {
      cancelTimers();
      pendingFocusRef.current = focus;
      openedByHoverRef.current = false;
      setMenuValue(value);
    },
    [cancelTimers],
  );

  const queueOpen = useCallback(
    (value: string) => {
      if (menuValueRef.current === value) {
        clearCloseTimer();
        return;
      }
      clearCloseTimer();
      if (menuValueRef.current) {
        // A panel is already open: switch straight away, like a mega menu.
        clearOpenTimer();
        pendingFocusRef.current = null;
        openedByHoverRef.current = true;
        setMenuValue(value);
        return;
      }
      if (openTimerRef.current !== null) return;
      openTimerRef.current = window.setTimeout(() => {
        openTimerRef.current = null;
        pendingFocusRef.current = null;
        openedByHoverRef.current = true;
        setMenuValue(value);
      }, 110);
    },
    [clearCloseTimer, clearOpenTimer],
  );

  const queueClose = useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      pendingFocusRef.current = null;
      setMenuValue("");
    }, 160);
  }, [clearCloseTimer, clearOpenTimer]);

  useEffect(() => {
    menuValueRef.current = menuValue;
  }, [menuValue]);

  // Escape closes a hover-opened panel even when focus is outside the nav.
  useEffect(() => {
    if (!menuValue) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      const trigger = triggerRefs.current[menuValue];
      closeMenu();
      trigger?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuValue, closeMenu]);

  // Close every overlay when the route changes.
  useEffect(() => {
    cancelTimers();
    pendingFocusRef.current = null;
    openedByHoverRef.current = false;
    setMenuValue("");
    setSearchOpen(false);
    setMobileOpen(false);
  }, [pathname, cancelTimers]);

  // Clean up hover timers on unmount.
  useEffect(() => cancelTimers, [cancelTimers]);

  // Compact sticky bar after a short scroll with a subtle shadow.
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Move focus into the panel when a menu was opened with ArrowDown/ArrowUp.
  useEffect(() => {
    if (!menuValue || !pendingFocusRef.current) return;
    const direction = pendingFocusRef.current;
    pendingFocusRef.current = null;
    let frame = 0;
    let attempts = 0;
    const moveFocus = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.tabIndex >= 0 && element.offsetParent !== null);
      if (items.length === 0 && attempts < 12) {
        attempts += 1;
        frame = window.requestAnimationFrame(moveFocus);
        return;
      }
      const target = direction === "last" ? items[items.length - 1] : items[0];
      target?.focus();
    };
    frame = window.requestAnimationFrame(moveFocus);
    return () => window.cancelAnimationFrame(frame);
  }, [menuValue]);

  return (
    <>
      <div className="site-top-strip border-b border-violet-950 bg-[#2e1065] text-violet-200">
        <div className="mx-auto flex min-h-11 w-full max-w-7xl items-center justify-between gap-3 px-4 py-1 text-[12px] sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-violet-300" aria-hidden="true" />
            <p className="truncate">
              <span className="font-medium text-white">
                June {GCSE_LATEST_YEAR} series verified
              </span>
              <span className="hidden text-violet-300 sm:inline">
                {" "}
                · Official AQA, Pearson Edexcel &amp; OCR publications · Checked {DATA_CHECKED}
              </span>
            </p>
          </div>
          <Link
            to="/gcse/"
            className="inline-flex min-h-11 shrink-0 items-center rounded px-1 font-medium text-violet-200 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 [--focus-ring:#bfdbfe]"
          >
            Browse GCSE →
          </Link>
        </div>
      </div>

      <header
        className={`site-header sticky top-0 z-40 border-b border-violet-100 bg-white transition-shadow duration-200 ${
          compact ? "shadow-[0_8px_22px_-14px_rgba(76,29,149,0.45)]" : ""
        }`}
      >
        <div className={`mx-auto flex w-full max-w-7xl items-center gap-1 px-3 transition-[height] duration-200 sm:gap-2 sm:px-6 xl:gap-3 ${
            compact ? "h-14" : "h-16"
          }`}
        >
          <Link
            to="/"
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 xl:gap-2.5"
            aria-label="Grade Explorer home"
          >
            <span
              className={`grid shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-700 to-violet-900 text-white transition-all duration-200 ${
                compact ? "h-8 w-8" : "h-8 w-8 xl:h-9 xl:w-9"
              }`}
            >
              <GraduationCap
                className={`text-white transition-all duration-200 ${compact ? "h-[16px] w-[16px]" : "h-[17px] w-[17px] xl:h-[18px] xl:w-[18px]"}`}
                aria-hidden="true"
              />
            </span>
            <span className="font-serif-display whitespace-nowrap text-[17px] font-semibold tracking-tight text-violet-950 sm:text-[18px] xl:text-[19px]">
              Grade Explorer
            </span>
          </Link>

          <div className="hidden min-w-0 xl:flex xl:items-center">
            <nav
              aria-label="Main"
              className="static"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  closeMenu();
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape" && menuValueRef.current) {
                  event.preventDefault();
                  const trigger = triggerRefs.current[menuValueRef.current];
                  closeMenu();
                  trigger?.focus();
                }
              }}
            >
              <ul className="flex items-center gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.id, path);
                  if (!item.panel) {
                    return (
                      <li key={item.id}>
                        <Link
                          to={item.to}
                          onClick={closeMenu}
                          onFocus={() => {
                            if (menuValueRef.current) closeMenu();
                          }}
                          aria-current={active ? "page" : undefined}
                          className={`pressable inline-flex h-10 items-center rounded-lg px-2 text-[13px] font-semibold transition-colors 2xl:px-2.5 ${
                            active
                              ? "bg-violet-100 text-violet-900"
                              : "text-slate-700 hover:bg-violet-50 hover:text-violet-900"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }
                  const open = menuValue === item.id;
                  return (
                    <li
                      key={item.id}
                      className="static"
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") {
                          void loadMenuPanels();
                          queueOpen(item.id);
                        }
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === "mouse") queueClose();
                      }}
                    >
                      <div className="flex items-center">
                        <Link
                          to={item.to}
                          onClick={closeMenu}
                          onFocus={() => {
                            if (menuValueRef.current && menuValueRef.current !== item.id)
                              closeMenu();
                          }}
                          aria-current={active ? "page" : undefined}
                          className={`pressable inline-flex h-10 items-center rounded-l-lg px-2 text-[13px] font-semibold transition-colors 2xl:px-2.5 ${
                            active || open
                              ? "bg-violet-100 text-violet-900"
                              : "text-slate-700 hover:bg-violet-50 hover:text-violet-900"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          ref={(element) => {
                            triggerRefs.current[item.id] = element;
                          }}
                          type="button"
                          aria-label={`${item.label} menu`}
                          aria-expanded={open}
                          aria-haspopup="true"
                          aria-controls={`site-nav-panel-${item.id}`}
                          data-state={open ? "open" : "closed"}
                          onClick={() => {
                            cancelTimers();
                            void loadMenuPanels();
                            if (menuValueRef.current === item.id) {
                              if (openedByHoverRef.current) {
                                // The hover timer opened the panel just before this
                                // click; keep it open instead of toggling it shut.
                                openedByHoverRef.current = false;
                              } else {
                                closeMenu();
                              }
                            } else {
                              pendingFocusRef.current = null;
                              openedByHoverRef.current = false;
                              setMenuValue(item.id);
                            }
                          }}
                          onPointerEnter={() => void loadMenuPanels()}
                          onFocus={() => {
                            void loadMenuPanels();
                            if (menuValueRef.current && menuValueRef.current !== item.id) {
                              closeMenu();
                            }
                          }}
                          onKeyDown={(event) => {
                            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
                            event.preventDefault();
                            const direction = event.key === "ArrowDown" ? "first" : "last";
                            if (menuValueRef.current === item.id) {
                              const panel = panelRef.current;
                              if (!panel) return;
                              const focusables = Array.from(
                                panel.querySelectorAll<HTMLElement>(
                                  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
                                ),
                              ).filter(
                                (element) => element.tabIndex >= 0 && element.offsetParent !== null,
                              );
                              const target =
                                direction === "last"
                                  ? focusables[focusables.length - 1]
                                  : focusables[0];
                              target?.focus();
                              return;
                            }
                            void loadMenuPanels().then(() => openNow(item.id, direction));
                          }}
                          className={`pressable inline-flex h-10 w-8 items-center justify-center rounded-r-lg transition-colors data-[state=open]:bg-violet-100 data-[state=open]:text-violet-900 ${
                            active || open
                              ? "bg-violet-100 text-violet-900"
                              : "text-violet-500 hover:bg-violet-50 hover:text-violet-900"
                          }`}
                        >
                          <ChevronDown
                            className="h-3.5 w-3.5 transition-transform duration-150 data-[state=open]:rotate-180"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div
                className={`absolute inset-x-0 top-full z-50 px-3 pt-1.5 sm:px-6 ${
                  menuValue ? "pointer-events-auto" : "pointer-events-none"
                }`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") clearCloseTimer();
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") queueClose();
                }}
              >
                {activeItem && activePanel ? (
                  <div
                    ref={panelRef}
                    id={`site-nav-panel-${activeItem.id}`}
                    data-menu-panel={activePanel}
                    className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-[0_24px_60px_-20px_rgba(76,29,149,0.5)]"
                    onKeyDown={(event) => {
                      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                      const panel = panelRef.current;
                      if (!panel) return;
                      const focusables = Array.from(
                        panel.querySelectorAll<HTMLElement>(
                          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
                        ),
                      ).filter((element) => element.tabIndex >= 0 && element.offsetParent !== null);
                      if (focusables.length === 0) return;
                      const current = focusables.indexOf(document.activeElement as HTMLElement);
                      let next = 0;
                      if (event.key === "End") next = focusables.length - 1;
                      else if (event.key === "ArrowDown")
                        next = (current + 1 + focusables.length) % focusables.length;
                      else if (event.key === "ArrowUp")
                        next = (current - 1 + focusables.length) % focusables.length;
                      event.preventDefault();
                      focusables[next]?.focus();
                    }}
                  >
                    <Suspense fallback={null}>
                      <MenuPanelContent panel={activePanel} onNavigate={closeMenu} />
                    </Suspense>
                  </div>
                ) : null}
              </div>
            </nav>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5 xl:gap-2">
            <button
              ref={searchButtonRef}
              type="button"
              onClick={(event) => {
                event.currentTarget.focus();
                closeMenu();
                setSearchOpen(true);
              }}
              onPointerEnter={() => void loadSubjectSearchPanel()}
              onFocus={() => void loadSubjectSearchPanel()}
              className="pressable grid h-11 w-11 place-items-center rounded-lg border border-violet-200 bg-white text-violet-900 transition-colors hover:border-violet-300 hover:bg-violet-50 xl:h-10 xl:w-10"
              aria-label="Search notes, courses and subjects"
              title="Search notes, courses and subjects"
            >
              <Search className="h-[17px] w-[17px]" aria-hidden="true" />
            </button>
            <div className="hidden shrink-0 min-[400px]:block">
              <UserMenu />
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={(event) => {
                event.currentTarget.focus();
                closeMenu();
                setMobileOpen(true);
              }}
              onPointerEnter={() => void loadMobileNav()}
              onFocus={() => void loadMobileNav()}
              className="pressable grid h-11 w-11 place-items-center rounded-lg border border-violet-200 bg-white text-violet-900 transition-colors hover:border-violet-300 hover:bg-violet-50 xl:hidden"
              aria-expanded={mobileOpen}
              aria-haspopup="dialog"
              aria-label="Open menu"
            >
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <Suspense
          fallback={
            <div role="status" className="sr-only">
              Opening menu…
            </div>
          }
        >
          <MobileNav
            open={mobileOpen}
            onOpenChange={setMobileOpen}
            onSearch={() => setSearchOpen(true)}
            returnFocusRef={menuButtonRef}
          />
        </Suspense>
      ) : null}
      {searchOpen ? (
        <Suspense fallback={null}>
          <SubjectSearchPanel
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            returnFocusRef={searchButtonRef}
          />
        </Suspense>
      ) : null}
    </>
  );
}
