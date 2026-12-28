import { Link, useRouterState } from "@tanstack/react-router";

// The public site uses one light theme, so there is nothing to toggle. The
// admin header still gets its analytics shortcut from here.
export function ThemeToggle() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  if (!pathname.startsWith("/admin")) return null;

  return (
    <Link
      to="/admin/analytics/"
      className="pressable hidden items-center gap-2 rounded-md border border-border bg-white px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary hover:text-primary sm:inline-flex"
      title="Open visitor analytics"
    >
      <span aria-hidden="true">📊</span>
      <span>Analytics</span>
    </Link>
  );
}
