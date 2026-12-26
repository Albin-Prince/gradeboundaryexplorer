import { useEffect, useState } from "react";

type PresenceClient = typeof import("@/integrations/supabase/client").supabase;
type PresenceChannel = ReturnType<PresenceClient["channel"]>;

let channel: PresenceChannel | null = null;
let starting = false;
let generation = 0;
let subscribers = 0;
let onlineCount = 0;
const listeners = new Set<(count: number) => void>();

function publish(next: number) {
  if (next === onlineCount) return;
  onlineCount = next;
  for (const listener of listeners) listener(next);
}

function startPresence() {
  if (channel || starting) return;
  starting = true;
  const run = generation;
  // Supabase is a large dependency; load it after first paint so the public
  // pages do not wait for it just to count visitors.
  import("@/integrations/supabase/client")
    .then(({ supabase }) => {
      if (run !== generation || subscribers === 0 || channel) return;
      const clientId =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : Math.random().toString(36).slice(2);

      const nextChannel = supabase.channel("presence:online", {
        config: { presence: { key: clientId } },
      });
      channel = nextChannel;

      nextChannel
        .on("presence", { event: "sync" }, () => {
          if (channel !== nextChannel) return;
          publish(Object.keys(nextChannel.presenceState()).length);
        })
        .subscribe(async (status) => {
          if (status !== "SUBSCRIBED" || channel !== nextChannel) return;
          try {
            await nextChannel.track({ at: Date.now() });
          } catch {
            // Presence is best-effort; ordinary pages must not fail if it is unavailable.
          }
        });
    })
    .catch(() => {
      // Ignore a missing network/client; presence is not required for the site.
    })
    .finally(() => {
      if (run === generation) starting = false;
    });
}

function stopPresence() {
  generation += 1;
  starting = false;
  const active = channel;
  channel = null;
  publish(0);
  if (!active) return;
  void Promise.resolve(active.unsubscribe()).catch(() => undefined);
  void import("@/integrations/supabase/client")
    .then(({ supabase }) => {
      supabase.removeChannel(active);
    })
    .catch(() => undefined);
}

/**
 * Tracks the number of unique browsers subscribed to the global presence
 * channel. One shared channel is used for every caller. Only the admin
 * dashboard mounts this hook, so public pages never open a Realtime connection.
 */
export function useOnlineCount() {
  const [count, setCount] = useState(onlineCount);

  useEffect(() => {
    listeners.add(setCount);
    setCount(onlineCount);
    subscribers += 1;
    if (subscribers === 1) startPresence();

    return () => {
      listeners.delete(setCount);
      subscribers = Math.max(0, subscribers - 1);
      if (subscribers === 0) stopPresence();
    };
  }, []);

  return count;
}
