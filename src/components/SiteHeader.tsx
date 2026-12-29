import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { BookOpenCheck, ChevronDown, GraduationCap, Menu, Search } from "lucide-react";

import { GCSE_LATEST_YEAR } from "@/lib/gcse-years";
import { DATA_CHECKED } from "@/lib/site";
import { SubjectSearchPanel } from "./SubjectSearch";
import { UserMenu } from "./UserMenu";
import { MobileNav } from "./nav/MobileNav";
import { MenuPanelContent, type PanelId } from "./nav/MenuPanels";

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
  if (id === "study-tools")
    return (
      path === "/study-tools" ||
      path.startsWith("/study-tools/") ||
      path === "/planner" ||
      path === "/mocks"
    );
  return false;
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuValue, setMenuValue] = useState("");
  const [compact, setCompact] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuValueRef = useRef(menuValue);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pendingFocusRef = useRef<"first" | "last" | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const searchButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const path = cleanPath(pathname);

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
    setMenuValue("");
  }, [cancelTimers]);

  const handleValueChange = useCallback(
    (next: string) => {
      if (next === "") {
        clearOpenTimer();
        pendingFocusRef.current = null;
      }
      setMenuValue(next);
    },
    [clearOpenTimer],
  );

  const openNow = useCallback(
    (value: string, focus: "first" | "last" | null = null) => {
      cancelTimers();
      pendingFocusRef.current = focus;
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
        setMenuValue(value);
        return;
      }
      if (openTimerRef.current !== null) return;
      openTimerRef.current = window.setTimeout(() => {
        openTimerRef.current = null;
        pendingFocusRef.current = null;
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

  // Close every overlay when the route changes.
  useEffect(() => {
    cancelTimers();
    pendingFocusRef.current = null;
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
    const frame = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.tabIndex >= 0 && element.offsetParent !== null);
      const target = direction === "last" ? items[items.length - 1] : items[0];
      target?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [menuValue]);

  return (
    <>
      <div className="border-b border-violet-950 bg-[#2e1065] text-violet-200">
        <div className="mx-auto flex min-h-8 w-full max-w-7xl items-center justify-between gap-3 px-4 py-1 text-[12px] sm:px-6">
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
            className="inline-flex min-h-8 shrink-0 items-center rounded px-1 font-medium text-violet-200 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 [--focus-ring:#bfdbfe]"
          >
            Browse GCSE →
          </Link>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-violet-100 bg-white transition-shadow duration-200 ${
          compact ? "shadow-[0_8px_22px_-14px_rgba(76,29,149,0.45)]" : ""
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-7xl items-center gap-2 px-4 transition-[height] duration-200 sm:px-6 xl:gap-3 ${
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
            <span className="font-serif-display whitespace-nowrap text-[18px] font-semibold tracking-tight text-violet-950 xl:text-[19px]">
              Grade Explorer
            </span>
          </Link>

          <div className="hidden min-w-0 xl:flex xl:items-center">
            <NavigationMenuPrimitive.Root
              aria-label="Main"
              value={menuValue}
              onValueChange={handleValueChange}
              activationMode="manual"
              delayDuration={120}
              skipDelayDuration={200}
              className="static"
            >
              <NavigationMenuPrimitive.List className="flex items-center gap-0.5">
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
                  const panelId = item.panel;
                  return (
                    <NavigationMenuPrimitive.Item
                      key={item.id}
                      value={item.id}
                      className="static"
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") queueOpen(item.id);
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
                        <NavigationMenuPrimitive.Trigger
                          ref={(element) => {
                            triggerRefs.current[item.id] = element;
                          }}
                          aria-label={`${item.label} menu`}
                          onClick={cancelTimers}
                          onFocus={() => {
                            if (menuValueRef.current && menuValueRef.current !== item.id)
                              closeMenu();
                          }}
                          onKeyDown={(event) => {
                            if (
                              (event.key === "ArrowDown" || event.key === "ArrowUp") &&
                              menuValueRef.current !== item.id
                            ) {
                              event.preventDefault();
                              openNow(item.id, event.key === "ArrowDown" ? "first" : "last");
                            }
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
                        </NavigationMenuPrimitive.Trigger>
                      </div>
                      <NavigationMenuPrimitive.Content
                        data-menu-panel={panelId}
                        className="w-full bg-white focus:outline-none"
                      >
                        <MenuPanelContent panel={panelId} onNavigate={closeMenu} />
                      </NavigationMenuPrimitive.Content>
                    </NavigationMenuPrimitive.Item>
                  );
                })}
              </NavigationMenuPrimitive.List>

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
                <NavigationMenuPrimitive.Viewport
                  ref={panelRef}
                  className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-[0_24px_60px_-20px_rgba(76,29,149,0.5)] transition-[height] duration-150 ease-out"
                  style={{ height: "var(--radix-navigation-menu-viewport-height)" }}
                />
              </div>
            </NavigationMenuPrimitive.Root>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 xl:gap-2">
            <button
              ref={searchButtonRef}
              type="button"
              onClick={(event) => {
                event.currentTarget.focus();
                closeMenu();
                setSearchOpen(true);
              }}
              className="pressable grid h-11 w-11 place-items-center rounded-lg border border-violet-200 bg-white text-violet-900 transition-colors hover:border-violet-300 hover:bg-violet-50 xl:h-10 xl:w-10"
              aria-label="Search notes, courses and subjects"
              title="Search notes, courses and subjects"
            >
              <Search className="h-[17px] w-[17px]" aria-hidden="true" />
            </button>
            <UserMenu />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={(event) => {
                event.currentTarget.focus();
                closeMenu();
                setMobileOpen(true);
              }}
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

      <MobileNav
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        onSearch={() => setSearchOpen(true)}
        returnFocusRef={menuButtonRef}
      />
      <SubjectSearchPanel
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        returnFocusRef={searchButtonRef}
      />
    </>
  );
}
