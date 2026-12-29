import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Home,
  BarChart3,
  Sparkles,
  LineChart,
  ShieldCheck,
  LogIn,
  UserCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  FileText,
  BookOpen,
} from "lucide-react";
import { useSession } from "@/hooks/useSession";
import { refreshSession } from "@/lib/session-store";
import { listPagesPublic, isAdmin } from "@/lib/pages.functions";
import { isOwner } from "@/lib/admin-users.functions";

type NavItem = {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  authOnly?: boolean;
};
const NAV_PRIMARY: NavItem[] = [
  { label: "Home", to: "/", icon: Home },
  { label: "Grade boundaries", to: "/gcse/", icon: BarChart3 },
  { label: "Grade calculator", to: "/predictor/", icon: Sparkles },
  { label: "Past papers", to: "/courses/", icon: BookOpen },
  { label: "Mock tracker", to: "/study-tools/mock-tracker/", icon: LineChart, authOnly: true },
];

type SidebarPage = {
  slug: string;
  title: string;
  placement: string;
  sort_order: number | null;
};

export function AppSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const session = useSession();
  const [isAdminOrOwner, setIsAdminOrOwner] = useState(false);

  const listPages = useServerFn(listPagesPublic);
  const checkAdmin = useServerFn(isAdmin);
  const checkOwner = useServerFn(isOwner);

  const pagesQ = useQuery({ queryKey: ["pages-nav"], queryFn: () => listPages() });

  useEffect(() => {
    if (!session) {
      setIsAdminOrOwner(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const [a, o] = await Promise.all([checkAdmin(), checkOwner()]);
        if (!cancelled) setIsAdminOrOwner(a.isAdmin || o.isOwner);
      } catch {
        if (!cancelled) setIsAdminOrOwner(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [session, checkAdmin, checkOwner]);

  // The public page list is best-effort: a failed request must not blank the
  // whole app, so keep the built-in navigation when the payload is not a list.
  const pageRows = (Array.isArray(pagesQ.data) ? pagesQ.data : []) as unknown as SidebarPage[];
  const sidebarPages = pageRows
    .filter((p) => p.placement === "sidebar")
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  const signedIn = !!session;

  return (
    <aside
      aria-label="Admin sidebar"
      className={`relative flex flex-col border-r border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] text-[var(--sidebar-fg)] transition-all duration-200 ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-5 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] text-[var(--sidebar-fg)] shadow hover:opacity-80"
      >
        {collapsed ? (
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <div
        className={`flex items-center gap-2 px-4 py-4 ${collapsed ? "justify-center px-2" : ""}`}
      >
        <span className="grid h-8 w-8 place-items-center rounded-md bg-blue-600 text-sm font-bold text-white">
          G
        </span>
        {!collapsed && <span className="text-sm font-semibold">Grade Explorer</span>}
      </div>

      <nav aria-label="Admin" className="flex-1 overflow-y-auto px-2">
        <ul className="space-y-1">
          {NAV_PRIMARY.map((item) => {
            if (item.authOnly && !signedIn) return null;
            const active = path === (item.to.length > 1 ? item.to.replace(/\/+$/, "") : item.to);
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-blue-600 text-white"
                      : "text-[var(--sidebar-fg)] hover:bg-[var(--sidebar-hover)]"
                  } ${collapsed ? "justify-center" : ""}`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}

          {isAdminOrOwner && (
            <li>
              <Link
                to="/admin/"
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-[var(--sidebar-hover)] ${
                  pathname.startsWith("/admin") ? "bg-blue-600 text-white" : ""
                } ${collapsed ? "justify-center" : ""}`}
                title={collapsed ? "Admin" : undefined}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span>Admin</span>}
              </Link>
            </li>
          )}
        </ul>

        {sidebarPages.length > 0 && (
          <div className="mt-6">
            {!collapsed && (
              <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-[var(--sidebar-muted)]">
                Pages
              </div>
            )}
            <ul className="space-y-1">
              {sidebarPages.map((p) => {
                const active = path === `/p/${p.slug}`;
                return (
                  <li key={p.slug}>
                    <Link
                      to="/p/$slug/"
                      params={{ slug: p.slug }}
                      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                        active ? "bg-blue-600 text-white" : "hover:bg-[var(--sidebar-hover)]"
                      } ${collapsed ? "justify-center" : ""}`}
                      title={collapsed ? p.title : undefined}
                    >
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {!collapsed && <span className="truncate">{p.title}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>

      <div className="border-t border-[var(--sidebar-border)] px-2 py-3">
        {signedIn ? (
          <>
            <Link
              to="/profile/"
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-[var(--sidebar-hover)] ${
                collapsed ? "justify-center" : ""
              }`}
              title={collapsed ? "Profile" : undefined}
            >
              <UserCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!collapsed && <span>Profile</span>}
            </Link>
            <button
              type="button"
              onClick={async () => {
                const { supabase } = await import("@/integrations/supabase/client");
                await supabase.auth.signOut();
                refreshSession();
              }}
              className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-700 hover:bg-[var(--sidebar-hover)] ${
                collapsed ? "justify-center" : ""
              }`}
              title={collapsed ? "Sign out" : undefined}
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!collapsed && <span>Sign out</span>}
            </button>
          </>
        ) : (
          <Link
            to="/auth/"
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-[var(--sidebar-hover)] ${
              collapsed ? "justify-center" : ""
            }`}
            title={collapsed ? "Sign in" : undefined}
          >
            <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>Sign in</span>}
          </Link>
        )}
      </div>
    </aside>
  );
}
