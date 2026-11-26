import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { GraduationCap, Menu, Sparkles, X } from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { SubjectSearch } from "./SubjectSearch";
import { UserMenu } from "./UserMenu";

const NAV = [
  { label: "Grade boundaries", to: "/gcse" },
  { label: "Grade calculator", to: "/predictor" },
  { label: "Past papers", to: "/courses" },
  { label: "My mocks", to: "/mocks" },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const session = useSession();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (to: string) => pathname === to || pathname.startsWith(to + "/");

  return (
    <>
      <div className="bg-[#0b1437] text-white">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-center gap-2 px-4 text-center text-[12.5px]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c9f24d]" aria-hidden="true" />
          <p className="truncate">
            <span className="sm:hidden">
              <span className="font-semibold text-[#c9f24d]">Free forever.</span> All GCSE
              boundaries, one place.
            </span>
            <span className="hidden sm:inline">
              <span className="font-semibold text-[#c9f24d]">Free forever.</span> Every AQA, Edexcel
              and OCR grade boundary in one place.
            </span>
          </p>
          <Link
            to="/gcse"
            className="hidden shrink-0 font-semibold text-[#c9f24d] hover:underline sm:inline"
          >
            Browse →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#ececec] bg-white">
        <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 rounded-xl py-1"
            aria-label="Grade Explorer home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#265bf6] text-white shadow-[0_1px_2px_rgba(38,91,246,0.4)]">
              <GraduationCap className="h-[19px] w-[19px]" aria-hidden="true" />
            </span>
            <span className="text-[18px] font-extrabold tracking-[-0.035em] text-[#0a0a0a]">
              Grade Explorer
            </span>
          </Link>

          <nav aria-label="Main" className="ml-5 hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-[#eef2fe] text-[#265bf6]"
                      : "text-[#323232] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <SubjectSearch />
            <UserMenu />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full text-[#323232] transition-colors hover:bg-[#f5f5f5] lg:hidden"
              aria-expanded={open}
              aria-controls="site-mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div id="site-mobile-nav" className="border-t border-[#ececec] bg-white lg:hidden">
            <nav aria-label="Mobile" className="mx-auto w-full max-w-7xl px-4 py-3">
              {NAV.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors ${
                      active ? "bg-[#eef2fe] text-[#265bf6]" : "text-[#323232] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    {item.label}
                    {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#265bf6]" /> : null}
                  </Link>
                );
              })}
            </nav>
            {!session ? (
              <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 border-t border-[#ececec] px-4 py-3">
                <span className="text-xs text-[#6b6b6b]">Free to use, no ads</span>
                <Link
                  to="/auth"
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold text-[#265bf6]"
                >
                  Sign in or create an account
                </Link>
              </div>
            ) : null}
          </div>
        ) : null}
      </header>
    </>
  );
}
