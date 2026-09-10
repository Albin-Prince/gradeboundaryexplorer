import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

const KEY = "theme";

function getInitial(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem(KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdminArea = pathname.startsWith("/admin");

  useEffect(() => {
    const t = getInitial();
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem(KEY, next);
  };

  return (
    <div className="flex items-center gap-2">
      {isAdminArea && (
        <Link
          to="/admin/analytics"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm font-medium text-[var(--text-main)] shadow-sm transition hover:bg-[var(--bg)] hover:shadow"
          title="Open visitor analytics"
        >
          <span aria-hidden="true">📊</span>
          <span className="hidden sm:inline">Analytics</span>
        </Link>
      )}
      <button
        onClick={toggle}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--sidebar-border)] bg-[var(--sidebar-hover)] text-[var(--sidebar-fg)] transition hover:opacity-80"
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        aria-label="Toggle theme"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
    </div>
  );
}
