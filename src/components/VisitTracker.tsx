import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { recordVisit } from "@/lib/analytics.functions";

/** Records a page_visits row each time the pathname changes. */
export function VisitTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const record = useServerFn(recordVisit);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (cancelled) return;
        await record({ data: { path: pathname, userId: data.session?.user.id ?? null } });
      } catch {
        // best-effort tracking; never throw
      }
    })();
    return () => { cancelled = true; };
  }, [pathname]);

  return null;
}
