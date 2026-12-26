import { useCallback, useEffect, useRef, useState } from "react";

import { useSession } from "@/hooks/useSession";
import { getSessionSnapshot } from "@/lib/session-store";
import {
  PLANNER_STORAGE_KEY,
  defaultPlanner,
  loadPlanner,
  mergePlanner,
  normalizePlanner,
  plannerForMetadata,
  plannersEqual,
  readPlannerMetadata,
  savePlanner,
  type PlannerData,
} from "@/lib/planner";

export type PlannerSyncState = "local" | "syncing" | "synced" | "error";

export type UsePlannerResult = {
  data: PlannerData;
  /** False on the server and the first client render, before local storage is read. */
  ready: boolean;
  signedIn: boolean;
  syncState: PlannerSyncState;
  syncMessage: string;
  save: (next: PlannerData | ((current: PlannerData) => PlannerData)) => PlannerData;
};

type PlannerListener = (data: PlannerData, source: number) => void;

const listeners = new Set<PlannerListener>();
let nextSourceId = 0;

function publishPlanner(data: PlannerData, source: number) {
  for (const listener of listeners) listener(data, source);
}

/**
 * Study planner state shared by the planner page and the home-page countdown.
 *
 * - Always saves to local storage first, so the planner works signed out.
 * - When a session is known, merges with `user.user_metadata.planner` once per
 *   sign-in, then pushes later edits to the account with a short debounce.
 * - Keeps local data on sign-out.
 */
export function usePlanner(): UsePlannerResult {
  const session = useSession();
  const userId = session?.user?.id ?? null;
  const [sourceId] = useState(() => {
    nextSourceId += 1;
    return nextSourceId;
  });

  const [data, setData] = useState<PlannerData>(() => defaultPlanner());
  const [ready, setReady] = useState(false);
  const [syncState, setSyncState] = useState<PlannerSyncState>("local");
  const [syncMessage, setSyncMessage] = useState("Saved on this device only. Sign in to sync.");

  const dataRef = useRef<PlannerData>(data);
  const mountedRef = useRef(true);
  const userIdRef = useRef<string | null>(null);
  const mergedForUserRef = useRef<string | null>(null);
  const pushSeqRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applyExternal = useCallback((next: PlannerData) => {
    if (plannersEqual(dataRef.current, next)) return;
    dataRef.current = next;
    setData(next);
  }, []);

  // Load this device's plan once after mount, and follow edits from other tabs
  // or other components using the hook on the same page.
  useEffect(() => {
    mountedRef.current = true;
    const local = loadPlanner();
    dataRef.current = local;
    setData(local);
    setReady(true);

    const listener: PlannerListener = (next, source) => {
      if (source === sourceId || !mountedRef.current) return;
      applyExternal(next);
    };
    listeners.add(listener);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== PLANNER_STORAGE_KEY) return;
      applyExternal(loadPlanner());
    };
    window.addEventListener("storage", onStorage);

    return () => {
      mountedRef.current = false;
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [applyExternal, sourceId]);

  const pushToAccount = useCallback(async (next: PlannerData, uid: string, seq: number) => {
    try {
      if (getSessionSnapshot()?.user?.id !== uid) return;
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.auth.updateUser({
        data: { planner: plannerForMetadata(next) },
      });
      if (!mountedRef.current || seq !== pushSeqRef.current) return;
      if (getSessionSnapshot()?.user?.id !== uid) return;
      if (error) {
        setSyncState("error");
        setSyncMessage("Saved on this device. Account sync failed.");
        return;
      }
      setSyncState("synced");
      setSyncMessage("Synced to your account.");
    } catch {
      if (!mountedRef.current || seq !== pushSeqRef.current) return;
      setSyncState("error");
      setSyncMessage("Saved on this device. Account sync failed.");
    }
  }, []);

  // Merge local + account plan when the signed-in user becomes known. Runs once
  // per user id so token refreshes and metadata echoes cannot cause a save loop.
  useEffect(() => {
    userIdRef.current = userId;
    if (!ready) return;

    if (!userId) {
      mergedForUserRef.current = null;
      pushSeqRef.current += 1;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setSyncState("local");
      setSyncMessage("Saved on this device only. Sign in to sync.");
      return;
    }

    if (mergedForUserRef.current === userId) return;
    mergedForUserRef.current = userId;

    const activeUser = getSessionSnapshot()?.user ?? session?.user ?? null;
    if (!activeUser || activeUser.id !== userId) {
      // The shared session snapshot has not caught up yet; retry on the next session update.
      mergedForUserRef.current = null;
      return;
    }

    const remote = readPlannerMetadata(activeUser.user_metadata);
    const local = dataRef.current;

    // No account plan and nothing local yet: wait for the first local edit.
    // An account plan with zero subjects can still carry study hours, so let
    // the merge below adopt those hours instead of discarding them.
    if (!remote && local.subjects.length === 0) {
      setSyncState("local");
      setSyncMessage("Your plan syncs to your account when you add a subject.");
      return;
    }

    const merged = mergePlanner(local, remote);
    if (!plannersEqual(merged, local)) {
      const stored = savePlanner(merged);
      dataRef.current = stored;
      setData(stored);
      publishPlanner(stored, sourceId);
    }

    const remoteChanged = !remote || !plannersEqual(merged, remote);
    if (remoteChanged) {
      pushSeqRef.current += 1;
      const seq = pushSeqRef.current;
      setSyncState("syncing");
      setSyncMessage("Syncing your plan to your account…");
      void pushToAccount(merged, userId, seq);
    } else {
      setSyncState("synced");
      setSyncMessage("Synced to your account.");
    }
  }, [pushToAccount, ready, session, sourceId, userId]);

  const save = useCallback(
    (nextOrUpdater: PlannerData | ((current: PlannerData) => PlannerData)) => {
      const current = dataRef.current;
      const raw = typeof nextOrUpdater === "function" ? nextOrUpdater(current) : nextOrUpdater;
      const stored = savePlanner(normalizePlanner(raw));
      dataRef.current = stored;
      setData(stored);
      publishPlanner(stored, sourceId);

      const uid = userIdRef.current;
      if (!uid) {
        setSyncState("local");
        setSyncMessage("Saved on this device only. Sign in to sync.");
        return stored;
      }

      pushSeqRef.current += 1;
      const seq = pushSeqRef.current;
      setSyncState("syncing");
      setSyncMessage("Syncing your plan to your account…");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        void pushToAccount(stored, uid, seq);
      }, 600);
      return stored;
    },
    [pushToAccount, sourceId],
  );

  return {
    data,
    ready,
    signedIn: Boolean(userId),
    syncState,
    syncMessage,
    save,
  };
}
