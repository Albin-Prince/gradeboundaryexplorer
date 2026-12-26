import type { Session } from "@supabase/supabase-js";

/**
 * Shared Supabase session state for `useSession`. All mounted callers share
 * one lazy Supabase import, one getSession() call and one onAuthStateChange
 * subscription. The hook itself is in `src/hooks/useSession.ts`.
 *
 * `undefined` means the session has not been resolved yet. Callers that render
 * account-specific content should use that state instead of treating it as a
 * signed-out visitor.
 */
export type SessionState = Session | null | undefined;
export type SessionListener = (session: SessionState) => void;

let currentSession: SessionState = undefined;
let starting = false;
let generation = 0;
let subscribers = 0;
let stopAuth: (() => void) | undefined;
const listeners = new Set<SessionListener>();

function publish(next: SessionState) {
  currentSession = next;
  for (const listener of listeners) listener(next);
}

function startSession() {
  if (starting || stopAuth) return;
  starting = true;
  const run = generation;
  // Supabase is a large dependency and only account state needs it, so load
  // it after the first paint. There is no artificial delay: the page renders
  // a skeleton until the real session is known.
  import("@/integrations/supabase/client")
    .then(({ supabase }) => {
      if (run !== generation || subscribers === 0 || stopAuth) return;
      let gotEvent = false;
      const { data } = supabase.auth.onAuthStateChange((_event, next) => {
        if (run !== generation) return;
        gotEvent = true;
        publish(next);
      });
      const unsubscribe = () => data.subscription.unsubscribe();
      // A callback that runs during registration can publish before stopAuth
      // is set; if every subscriber left in that callback, clean up now.
      if (run !== generation || subscribers === 0) {
        try {
          unsubscribe();
        } catch {
          // The client may already be torn down.
        }
        return;
      }
      stopAuth = unsubscribe;
      void supabase.auth
        .getSession()
        .then(({ data: result }) => {
          if (run === generation && !gotEvent) publish(result.session);
        })
        .catch(() => {
          // A stale token is handled by the account menu; the header just stays signed out.
          if (run === generation && !gotEvent) publish(null);
        });
    })
    .catch(() => {
      // The public site works without an account if Supabase is unavailable.
      if (run === generation && subscribers > 0) publish(null);
    })
    .finally(() => {
      if (run === generation) starting = false;
    });
}

function stopSession() {
  generation += 1;
  starting = false;
  currentSession = undefined;
  const unsubscribe = stopAuth;
  stopAuth = undefined;
  if (unsubscribe) {
    try {
      unsubscribe();
    } catch {
      // The client may already be torn down.
    }
  }
}

/** Current session value, read by `useSession` during render and mount. */
export function getSessionSnapshot(): SessionState {
  return currentSession;
}

/**
 * Listen for session updates. The first subscriber starts the shared Supabase
 * subscription; the last one to leave tears it down.
 */
export function subscribeSession(listener: SessionListener): () => void {
  // Wrap the listener so the same callback can subscribe more than once.
  const entry: SessionListener = (session) => listener(session);
  listeners.add(entry);
  subscribers += 1;
  if (subscribers === 1) startSession();

  return () => {
    if (!listeners.delete(entry)) return;
    subscribers = Math.max(0, subscribers - 1);
    if (subscribers === 0) stopSession();
  };
}
