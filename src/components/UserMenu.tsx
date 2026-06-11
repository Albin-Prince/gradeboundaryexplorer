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

  if (!session?.user) return null;

  const email: string = session.user.email ?? "Account";
  const initial = email[0]?.toUpperCase() ?? "?";

  const signOut = async () => {
    setOpen(false);
    await supabase.auth.signOut();
    router.navigate({ to: "/auth", replace: true });
  };

  return (
    <div ref={ref} className="fixed right-4 top-3 z-50">
      <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-2 py-1 shadow-md">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 rounded-full px-2 py-1 text-sm text-[var(--text-main)] hover:opacity-80"
          aria-haspopup="menu"
          aria-expanded={open}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
            {initial}
          </span>
          <span className="hidden max-w-[160px] truncate sm:inline">{email}</span>
        </button>
      </div>

      {open && (
        <div className="mt-2 w-56 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card-bg)] shadow-lg">
          <div className="border-b border-[var(--border)] px-4 py-2 text-xs text-[var(--text-muted)]">
            Signed in as
            <div className="truncate text-sm text-[var(--text-main)]">{email}</div>
          </div>
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm text-[var(--text-main)] hover:bg-[var(--sidebar-hover)]"
          >
            👤 My profile
          </Link>
          <Link
            to="/mocks"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm text-[var(--text-main)] hover:bg-[var(--sidebar-hover)]"
          >
            📈 My mocks
          </Link>
          <button
            onClick={signOut}
            className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-[var(--sidebar-hover)]"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
