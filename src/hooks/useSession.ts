import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";

/**
 * One subscription per caller to the Supabase session. The header uses it to
 * decide whether the mobile menu should offer a sign-in link, and the account
 * menu uses it to render the signed-in state.
 */
export function useSession(): Session | null {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    let alive = true;
    let unsubscribe: (() => void) | undefined;

    // Supabase is a large dependency and only the account state needs it. Load
    // it after the first paint so it never blocks the page becoming usable.
    const timer = window.setTimeout(() => {
      import("@/integrations/supabase/client")
        .then(({ supabase }) => {
          if (!alive) return;
          supabase.auth
            .getSession()
            .then(({ data }) => {
              if (alive) setSession(data.session);
            })
            .catch(() => {
              // A stale token is handled by the account menu; the header just stays signed out.
            });
          const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
          unsubscribe = () => data.subscription.unsubscribe();
        })
        .catch(() => {
          // The public site works without an account if Supabase is unavailable.
        });
    }, 1200);

    return () => {
      alive = false;
      window.clearTimeout(timer);
      unsubscribe?.();
    };
  }, []);

  return session;
}
