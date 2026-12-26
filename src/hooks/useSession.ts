import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSessionSnapshot, subscribeSession } from "@/lib/session-store";

/**
 * Shared Supabase session: `undefined` while loading, `null` when signed out.
 * See `src/lib/session-store.ts` for the shared subscription contract.
 */
export function useSession(): Session | null | undefined {
  const [session, setSession] = useState<Session | null | undefined>(getSessionSnapshot);

  useEffect(() => {
    // Catch up on a session that resolved between render and this effect.
    setSession(getSessionSnapshot());
    return subscribeSession(setSession);
  }, []);

  return session;
}
