import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useSession } from "@/hooks/useSession";
import { getSessionSnapshot } from "@/lib/session-store";
import { isAdmin as isAdminFn } from "@/lib/pages.functions";

type AdminStatus = { admin: boolean; verifyFailed: boolean; verifyError: string };
type Checked = { userId: string; status: AdminStatus };

const SIGNED_OUT: AdminStatus = { admin: false, verifyFailed: false, verifyError: "" };

async function refreshAuthSession() {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.refreshSession();
  } catch {
    // Keep the current session; the admin check decides access.
  }
}

/**
 * Shared admin gate for the admin pages: wait for the shared session, check
 * `isAdmin` for the signed-in user, and ignore results from older checks or
 * from before a sign-out. Admin pages that refresh the session first (to pick
 * up a new role) pass `refreshBeforeCheck`.
 */
export function useAdminAccess({ refreshBeforeCheck = false } = {}) {
  const session = useSession();
  const userId = session === undefined ? undefined : (session?.user?.id ?? null);
  const [checked, setChecked] = useState<Checked | null>(null);
  const isAdminCall = useServerFn(isAdminFn);
  const runRef = useRef(0);

  const runCheck = useCallback(
    async (run: number, forUserId: string, refresh: boolean) => {
      if (refresh) await refreshAuthSession();
      if (run !== runRef.current) return;
      try {
        const result = await isAdminCall();
        if (run !== runRef.current) return;
        setChecked({
          userId: forUserId,
          status: { admin: !!result?.isAdmin, verifyFailed: false, verifyError: "" },
        });
      } catch (error) {
        console.error("[admin] admin check failed", error);
        if (run !== runRef.current) return;
        setChecked({
          userId: forUserId,
          status: {
            admin: false,
            verifyFailed: true,
            verifyError: error instanceof Error ? error.message : String(error),
          },
        });
      }
    },
    [isAdminCall],
  );

  // Called after a sign-in form succeeds; the session event also triggers the
  // effect below, and both runs share the same result slot.
  const checkAdmin = useCallback(async () => {
    const currentId = getSessionSnapshot()?.user?.id;
    if (!currentId) return;
    const run = ++runRef.current;
    await runCheck(run, currentId, false);
  }, [runCheck]);

  const recheck = useCallback(async () => {
    if (!userId) return;
    const run = ++runRef.current;
    setChecked(null);
    await runCheck(run, userId, refreshBeforeCheck);
  }, [runCheck, refreshBeforeCheck, userId]);

  useEffect(() => {
    if (userId === undefined) return;
    const run = ++runRef.current;
    if (userId === null) {
      setChecked(null);
      return;
    }
    void runCheck(run, userId, refreshBeforeCheck);
    return () => {
      // Ignore results that arrive after sign-out, a user change or unmount.
      runRef.current += 1;
    };
  }, [userId, runCheck, refreshBeforeCheck]);

  const current = userId && checked?.userId === userId ? checked.status : SIGNED_OUT;
  return {
    session,
    // A signed-in user is still checking until a result exists for this user.
    checking: session === undefined || (session !== null && checked?.userId !== userId),
    admin: current.admin,
    verifyFailed: current.verifyFailed,
    verifyError: current.verifyError,
    checkAdmin,
    recheck,
  };
}
