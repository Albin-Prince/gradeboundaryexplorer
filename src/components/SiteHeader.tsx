import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { ThemeToggle } from "./ThemeToggle";
import { UserMenu } from "./UserMenu";

const NAV = [
  { label: "Explorer", to: "/explorer" },
  { label: "Predictor", to: "/predictor" },
  { label: "Courses", to: "/courses" },
  { label: "My mocks", to: "/mocks" },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const session = useSession();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes, including on back/forward.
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
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:px-6">
        <Link
          to="/"
          className="group -ml-1 flex shrink-0 items-center gap-2.5 rounded-xl py-1 pl-1 pr-2"
          aria-label="Grade Explorer home"
        >
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-primary text-[15px] font-black leading-none text-primary-foreground transition-transform duration-200 group-hover:-rotate-3">
            G
          </span>
          <span className="text-[15px] font-extrabold tracking-[-0.03em] text-foreground">
            Grade Explorer
          </span>
        </Link>

        <nav aria-label="Main" className="ml-5 hidden h-16 items-stretch md:flex">
          {NAV.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center px-3 text-[13.5px] font-semibold tracking-[-0.01em] transition-colors duration-150 ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-primary transition-opacity duration-150 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-0.5 sm:gap-1.5">
          <ThemeToggle />
          <UserMenu />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="ml-0.5 grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="site-mobile-nav" className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile" className="mx-auto w-full max-w-7xl px-3 py-2">
            {NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {active ? <span className="h-1.5 w-1.5 rounded-full bg-primary" /> : null}
                </Link>
              );
            })}
          </nav>
          {!session ? (
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 border-t border-border px-4 py-3">
              <span className="text-xs text-muted-foreground">Free to use, no ads</span>
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="text-sm font-semibold text-primary"
              >
                Sign in or create an account
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
