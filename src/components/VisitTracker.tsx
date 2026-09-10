import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { recordVisit } from "@/lib/analytics.functions";

// Keep analytics off the critical rendering path. Duplicate visits to the same
// path during one browser session are ignored, and the server no longer needs
// to resolve a Supabase auth token just to record an anonymous page view.
const recordedPaths = new Set<string>();

export function VisitTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const record = useServerFn(recordVisit);

  useEffect(() => {
    if (!pathname || recordedPaths.has(pathname)) return;
    recordedPaths.add(pathname);

    // Fire-and-forget: navigation/rendering never waits for analytics.
    void record({ data: { path: pathname } }).catch(() => {
      // Best effort only. Never affect the page if analytics fails.
    });
  }, [pathname, record]);

  return null;
}
