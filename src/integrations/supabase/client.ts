import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

function createSupabaseClient() {
  // Moving these inside the function ensures they are read at request-time on Cloudflare
  const SUPABASE_URL = 
    (typeof process !== "undefined" ? process.env.SUPABASE_URL : undefined) || 
    import.meta.env.VITE_SUPABASE_URL;
    
  const SUPABASE_PUBLISHABLE_KEY =
    (typeof process !== "undefined" ? process.env.SUPABASE_PUBLISHABLE_KEY : undefined) || 
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    const missing = [
      ...(!SUPABASE_URL ? ["SUPABASE_URL"] : []),
      ...(!SUPABASE_PUBLISHABLE_KEY ? ["SUPABASE_PUBLISHABLE_KEY"] : []),
    ];
    const message = `Missing Supabase environment variable(s): ${missing.join(", ")}.`;
    console.error(`[Supabase] ${message}`);
    throw new Error(message);
  }

  // Stale session detection: if the stored session was for a different Supabase project, clear it.
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("supabase.auth.token");
      if (raw) {
        const parsed = JSON.parse(raw);
        const storedUrl = parsed?.currentSession?.user?.aud;
        const currentUrl = new URL(SUPABASE_URL).hostname;
        if (storedUrl && storedUrl !== "authenticated" && !storedUrl.includes(currentUrl)) {
          console.warn("[Supabase] Stale session detected for different project. Clearing auth tokens.");
          localStorage.removeItem("supabase.auth.token");
          const keys = Object.keys(localStorage).filter((k) => k.startsWith("supabase."));
          for (const k of keys) localStorage.removeItem(k);
        }
      }
    } catch {
      // Ignore parse errors
    }
  }

  return createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: typeof window !== "undefined" ? localStorage : undefined,
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}

let _supabase: ReturnType<typeof createSupabaseClient> | undefined;

// The Proxy is excellent because it delays initialization until an endpoint calls methods on 'supabase'
export const supabase = new Proxy({} as ReturnType<typeof createSupabaseClient>, {
  get(_, prop, receiver) {
    if (!_supabase) _supabase = createSupabaseClient();
    return Reflect.get(_supabase, prop, receiver);
  },
});
