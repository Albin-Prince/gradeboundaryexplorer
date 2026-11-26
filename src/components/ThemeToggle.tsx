import { Link, useRouterState } from "@tanstack/react-router";

// The public site uses one light theme, so there is nothing to toggle. The
// admin header still gets its analytics shortcut from here.
export function ThemeToggle() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  if (!pathname.startsWith("/admin")) return null;

  return (
    <Link
      to="/admin/analytics"
      className="hidden items-center gap-2 rounded-full border border-[#e2e2e2] bg-white px-3 py-2 text-xs font-semibold text-[#171717] transition hover:border-[#265bf6] hover:text-[#265bf6] sm:inline-flex"
      title="Open visitor analytics"
    >
      <span aria-hidden="true">📊</span>
      <span>Analytics</span>
    </Link>
  );
}
