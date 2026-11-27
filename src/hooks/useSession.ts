import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";

/**
 * One subscription per caller to the Supabase session. The header uses it to
 * decide whether the mobile menu should offer a sign-in link, and the account
 * menu uses it to render the signed-in state.
 *
 * `undefined` means the session has not been resolved yet. Callers that render
 * account-specific content should use that state instead of treating it as a
 * signed-out visitor.
 */
export function useSession(): Session | null | undefined {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    let unsubscribe: (() => void) | undefined;

    // Supabase is a large dependency and only account state needs it, so load
    // it after the first paint. There is no artificial delay: the page renders
    // a skeleton until the real session is known.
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
            if (alive) setSession(null);
          });
        const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
        unsubscribe = () => data.subscription.unsubscribe();
      })
      .catch(() => {
        // The public site works without an account if Supabase is unavailable.
        if (alive) setSession(null);
      });

    return () => {
      alive = false;
      unsubscribe?.();
    };
  }, []);

  return session;
}
