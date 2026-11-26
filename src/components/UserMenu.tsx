import { useEffect, useRef, useState } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BarChart3, ChevronDown, LogOut, ShieldCheck, UserRound } from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { isAdmin as isAdminFn } from "@/lib/pages.functions";
import { supabase } from "@/integrations/supabase/client";

export function UserMenu() {
  const session = useSession();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isAdminCall = useServerFn(isAdminFn);
  const [isAdmin, setIsAdmin] = useState(false);

  // Only ask when the menu is actually open: the answer is cached by the server
  // function, and this keeps ordinary page views free of an extra request.
  useEffect(() => {
    if (!open || !session?.user) return;
    let alive = true;
    isAdminCall()
      .then((result) => {
        if (alive) setIsAdmin(!!result?.isAdmin);
      })
      .catch(() => {
        if (alive) setIsAdmin(false);
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, session?.user?.id]);

  if (!session?.user) {
    return (
      <div className="flex items-center gap-1">
        <Link
          to="/auth"
          className="hidden h-9 items-center rounded-full px-3 text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:inline-flex"
        >
          Sign in
        </Link>
        <Link
          to="/auth"
          search={{ mode: "signup" }}
          className="hidden h-9 items-center rounded-full bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground shadow-[0_8px_18px_-14px_rgba(38,91,246,0.9)] transition-colors hover:bg-primary/90 sm:inline-flex"
        >
          Sign up
        </Link>
      </div>
    );
  }

  const user = session.user;
  const email = user.email ?? "Account";
  const metaName = (user.user_metadata?.display_name ?? user.user_metadata?.full_name) as
    | string
    | undefined;
  const name = metaName?.trim() || email.split("@")[0];
  const initial = (name[0] ?? "?").toUpperCase();

  const signOut = async () => {
    setOpen(false);
    await supabase.auth.signOut();
    router.navigate({ to: "/auth", replace: true });
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 items-center gap-2 rounded-full pl-1 pr-1.5 text-[13px] font-semibold text-foreground transition-colors hover:bg-muted sm:pr-2.5"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
          {initial}
        </span>
        <span className="hidden max-w-[130px] truncate sm:inline">{name}</span>
        <ChevronDown
          className={`hidden h-3.5 w-3.5 text-muted-foreground transition-transform sm:block ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-xl border border-border bg-popover shadow-[0_24px_48px_-20px_rgba(16,24,40,0.35)]"
        >
          <div className="border-b border-border px-3.5 py-3">
            <p className="truncate text-sm font-semibold text-foreground">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{email}</p>
          </div>
          <div className="p-1.5">
            {isAdmin ? (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <ShieldCheck className="h-4 w-4 text-primary" />
                Admin dashboard
              </Link>
            ) : null}
            <Link
              to="/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <UserRound className="h-4 w-4 text-muted-foreground" />
              My profile
            </Link>
            <Link
              to="/mocks"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
              My mocks
            </Link>
          </div>
          <div className="border-t border-border p-1.5">
            <button
              type="button"
              onClick={signOut}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-destructive transition-colors hover:bg-muted"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
