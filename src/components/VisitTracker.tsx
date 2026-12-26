import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { recordVisit } from "@/lib/analytics.functions";
import { isAdminAnalyticsPath, isBotUserAgent } from "@/lib/analytics-filter";
import { isStaticPageDocument } from "@/lib/static-page";

// Keep analytics off the critical rendering path. A visit is only recorded once
// per browser session (persisted in sessionStorage so a reload isn't double
// counted), and the server never needs to resolve a Supabase auth token just to
// record an anonymous page view.
const STORAGE_KEY = "gradeexplorer_recorded_paths";

function isBot(): boolean {
  if (typeof navigator === "undefined") return false;
  if (navigator.webdriver) return true;
  return isBotUserAgent(navigator.userAgent);
}

function recordedPaths(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    return new Set(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return new Set();
  }
}

function saveRecordedPaths(paths: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...paths]));
  } catch {
    // Best effort only.
  }
}

export function VisitTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const record = useServerFn(recordVisit);
  // A static page is already on the CDN. Skip the initial page view so it costs
  // no worker request; later client-side navigations are still counted.
  const staticInitialPath = useRef<string | null>(null);
  if (
    staticInitialPath.current === null &&
    typeof window !== "undefined" &&
    isStaticPageDocument()
  ) {
    staticInitialPath.current = window.location.pathname.split(/[?#]/)[0].slice(0, 200);
  }

  useEffect(() => {
    if (!pathname) return;
    // Strip query/hash and ignore anything that is not a plain in-app pathname.
    const clean = pathname.split(/[?#]/)[0].slice(0, 200);
    if (!clean.startsWith("/") || clean.startsWith("//") || /[\s<>"'\\]/.test(clean)) return;
    // Do not count admin screens or automated traffic.
    if (isAdminAnalyticsPath(clean) || isBot()) return;
    if (staticInitialPath.current && clean === staticInitialPath.current) return;
    const paths = recordedPaths();
    if (paths.has(clean)) return;
    paths.add(clean);
    saveRecordedPaths(paths);

    // Fire-and-forget: navigation/rendering never waits for analytics.
    void record({ data: { path: clean } }).catch(() => {
      // Best effort only. Never affect the page if analytics fails.
    });
  }, [pathname, record]);

  return null;
}
