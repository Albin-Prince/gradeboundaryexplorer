import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BarChart3, ChevronDown, LogOut, ShieldCheck, UserRound } from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { refreshSession } from "@/lib/session-store";
import { isAdmin as isAdminFn } from "@/lib/is-admin.functions";

const MENU_ID = "account-menu";

function menuItems(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])'));
}

export function UserMenu() {
  const session = useSession();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });
  const hash = useRouterState({ select: (s) => s.location.hash });
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [profileName, setProfileName] = useState("");

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => setOpen(false), [pathname, searchStr, hash]);

  // Move keyboard focus into the menu when it opens. Focus in the effect
  // itself so it also works when the tab is in the background.
  useEffect(() => {
    if (!open) return;
    const first = menuItems(menuRef.current)[0];
    first?.focus();
  }, [open]);

  const isAdminCall = useServerFn(isAdminFn);
  const [isAdmin, setIsAdmin] = useState(false);

  // Only ask when the menu is actually open: the answer is cached by the server
  // function, and this keeps ordinary page views free of an extra request.
  const userId = session?.user?.id;
  useEffect(() => {
    if (!open || !userId) return;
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
  }, [open, userId]);

  // Falling back to profiles.display_name also covers accounts saved before
  // the display name was copied into auth metadata.
  const sessionUser = session?.user;
  useEffect(() => {
    const user = sessionUser;
    if (!user) {
      setProfileName("");
      return;
    }
    const meta = (user.user_metadata?.display_name ?? user.user_metadata?.full_name) as
      string | undefined;
    if (meta?.trim()) {
      setProfileName("");
      return;
    }
    let alive = true;
    import("@/integrations/supabase/client")
      .then(({ supabase }) =>
        supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle(),
      )
      .then(({ data }) => {
        if (alive) setProfileName((data?.display_name as string | null | undefined) ?? "");
      })
      .catch(() => {
        if (alive) setProfileName("");
      });
    return () => {
      alive = false;
    };
  }, [sessionUser]);

  function onTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      closeMenu(true);
    }
  }

  function onMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const items = menuItems(menuRef.current);
    if (!items.length) return;
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
      return;
    }
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    let next = -1;
    if (event.key === "ArrowDown") next = index < 0 ? 0 : (index + 1) % items.length;
    else if (event.key === "ArrowUp")
      next = index < 0 ? items.length - 1 : (index - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next >= 0) {
      event.preventDefault();
      items[next].focus();
    }
  }

  // The session resolves after the first paint. Draw neutral pills instead of
  // "Log in", so a returning student never sees signed-out actions flash.
  if (session === undefined) {
    return (
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="hidden h-9 w-[62px] rounded-md bg-[#f1f5f9] sm:block" />
        <span className="h-9 w-[86px] rounded-md bg-[#eff6ff]" />
      </div>
    );
  }

  if (!session?.user) {
    const authPath = pathname.replace(/\/+$/, "") === "/auth";
    const nextPath = pathname && !authPath ? `${pathname}${searchStr}${hash}` : "/";
    return (
      <div className="flex items-center gap-1.5">
        <Link
          to="/auth/"
          search={{ next: nextPath }}
          className="hidden h-9 items-center rounded-md px-3 text-sm font-medium text-[#334155] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f172a] sm:inline-flex"
        >
          Sign in
        </Link>
        <Link
          to="/auth/"
          search={{ mode: "signup", next: nextPath }}
          className="pressable inline-flex h-11 items-center rounded-md bg-[#1e40af] px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] sm:h-9"
        >
          Register
        </Link>
      </div>
    );
  }

  const user = session.user;
  const email = user.email ?? "Account";
  const metaName = (user.user_metadata?.display_name ?? user.user_metadata?.full_name) as
    string | undefined;
  const name = metaName?.trim() || profileName?.trim() || email.split("@")[0];
  const initial = (name[0] ?? "?").toUpperCase();

  const signOut = async () => {
    setOpen(false);
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.signOut();
    refreshSession();
    router.navigate({ to: "/auth/", replace: true });
  };

  return (
    <div ref={ref} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKeyDown}
        className="flex h-11 items-center gap-2 rounded-md border border-[#e2e8f0] bg-white pl-1.5 pr-2.5 text-sm font-semibold text-[#0f172a] transition-colors hover:bg-[#f8fafc] sm:h-9"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? MENU_ID : undefined}
        aria-label="Account menu"
      >
        <span className="grid h-6 w-6 place-items-center rounded bg-[#0f172a] text-[11px] font-bold text-white">
          {initial}
        </span>
        <span className="hidden max-w-[130px] truncate sm:inline">{name}</span>
        <ChevronDown
          className={`hidden h-3.5 w-3.5 text-muted-foreground transition-transform sm:block ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          id={MENU_ID}
          role="menu"
          aria-label="Account"
          onKeyDown={onMenuKeyDown}
          className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-lg border border-border bg-popover shadow-lg"
        >
          <div className="border-b border-border bg-[#f8fafc] px-3.5 py-2.5">
            <p className="truncate text-sm font-semibold text-foreground">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{email}</p>
          </div>
          <div className="p-1.5">
            {isAdmin ? (
              <Link
                to="/admin/"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Admin dashboard
              </Link>
            ) : null}
            <Link
              to="/profile/"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <UserRound className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              My profile
            </Link>
            <Link
              to="/study-tools/mock-tracker/"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <BarChart3 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              Mock tracker
            </Link>
          </div>
          <div className="border-t border-border p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={signOut}
              className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm font-medium text-destructive transition-colors hover:bg-muted"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
