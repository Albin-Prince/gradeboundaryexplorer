import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { recordVisit } from "@/lib/analytics.functions";

// Keep analytics off the critical rendering path. A visit is only recorded once
// per browser session (persisted in sessionStorage so a reload isn't double
// counted), and the server never needs to resolve a Supabase auth token just to
// record an anonymous page view.
const STORAGE_KEY = "gradeexplorer_recorded_paths";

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

  useEffect(() => {
    if (!pathname) return;
    const paths = recordedPaths();
    if (paths.has(pathname)) return;
    paths.add(pathname);
    saveRecordedPaths(paths);

    // Fire-and-forget: navigation/rendering never waits for analytics.
    void record({ data: { path: pathname } }).catch(() => {
      // Best effort only. Never affect the page if analytics fails.
    });
  }, [pathname, record]);

  return null;
}
