import { useEffect, useRef, useState } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BarChart3, ChevronDown, LogOut, ShieldCheck, UserRound } from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { isAdmin as isAdminFn } from "@/lib/is-admin.functions";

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

  // The session resolves after the first paint. Draw neutral pills instead of
  // "Log in", so a returning student never sees signed-out actions flash.
  if (session === undefined) {
    return (
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="hidden h-10 w-[62px] rounded-full bg-[#f5f5f5] sm:block" />
        <span className="h-10 w-[92px] rounded-full bg-[#eef2fe]" />
      </div>
    );
  }

  if (!session?.user) {
    const nextPath = pathname && pathname !== "/auth" ? pathname : "/";
    return (
      <div className="flex items-center gap-1.5">
        <Link
          to="/auth"
          search={{ next: nextPath }}
          className="hidden h-10 items-center rounded-full px-3.5 text-sm font-medium text-[#323232] transition-colors hover:bg-[#f5f5f5] hover:text-[#0a0a0a] sm:inline-flex"
        >
          Log in
        </Link>
        <Link
          to="/auth"
          search={{ mode: "signup", next: nextPath }}
          className="inline-flex h-10 items-center rounded-full bg-[#265bf6] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1c4fe0]"
        >
          Sign up free
        </Link>
      </div>
    );
  }

  const user = session.user;
  const email = user.email ?? "Account";
  const metaName = (user.user_metadata?.display_name ?? user.user_metadata?.full_name) as
    string | undefined;
  const name = metaName?.trim() || email.split("@")[0];
  const initial = (name[0] ?? "?").toUpperCase();

  const signOut = async () => {
    setOpen(false);
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.signOut();
    router.navigate({ to: "/auth", replace: true });
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-2 rounded-full pl-1 pr-2 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#f5f5f5]"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#265bf6] text-[12px] font-bold text-white">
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
              My progress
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
