import { useEffect, useRef, useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export function UserMenu() {
  const [session, setSession] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    }).catch((e) => {
      console.error("[UserMenu] session error", e);
      // Stale token — clear and let user re-login
      supabase.auth.signOut().then(() => window.location.reload());
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!session?.user) {
    return (
      <Link
        to="/auth"
        className="hidden rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-flex"
      >
        Sign in
      </Link>
    );
  }

  const email: string = session.user.email ?? "Account";
  const initial = email[0]?.toUpperCase() ?? "?";

  const signOut = async () => {
    setOpen(false);
    await supabase.auth.signOut();
    router.navigate({ to: "/auth", replace: true });
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 items-center gap-2 rounded-full border border-border bg-card pl-1 pr-1 text-sm font-medium text-foreground transition-colors hover:border-primary/50 sm:pr-3"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {initial}
        </span>
        <span className="hidden max-w-[150px] truncate sm:inline">{email}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
        >
          <div className="border-b border-border bg-muted/60 px-4 py-3 text-xs text-muted-foreground">
            Signed in as
            <div className="truncate text-sm font-semibold text-foreground">{email}</div>
          </div>
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted"
          >
            My profile
          </Link>
          <Link
            to="/mocks"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted"
          >
            My mocks
          </Link>
          <button
            onClick={signOut}
            className="block w-full border-t border-border px-4 py-2.5 text-left text-sm font-medium text-destructive hover:bg-muted"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
