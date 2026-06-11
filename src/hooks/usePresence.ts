import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/** Tracks number of unique browsers currently subscribed to the global presence channel. */
export function useOnlineCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const clientId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2);

    const channel = supabase.channel("presence:online", {
      config: { presence: { key: clientId } },
    });

    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState();
        setCount(Object.keys(state).length);
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({ at: Date.now() });
        }
      });

    return () => {
      channel.unsubscribe();
      supabase.removeChannel(channel);
    };
  }, []);

  return count;
}
