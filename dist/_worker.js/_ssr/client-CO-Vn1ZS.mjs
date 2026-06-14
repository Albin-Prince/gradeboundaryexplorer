import process from "node:process";
import { c as createClient } from "../_libs/supabase__supabase-js.mjs";
function createSupabaseClient() {
  const SUPABASE_URL = (typeof process !== "undefined" ? process.env.SUPABASE_URL : void 0) || "https://qvaeuzcnhlxelyfqxmqf.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = (typeof process !== "undefined" ? process.env.SUPABASE_PUBLISHABLE_KEY : void 0) || "sb_publishable_edmMGwqpYR-bYsIxNpqTzA_i48BR7KH";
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
    }
  }
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: typeof window !== "undefined" ? localStorage : void 0,
      persistSession: true,
      autoRefreshToken: true
    }
  });
}
let _supabase;
const supabase = new Proxy({}, {
  get(_, prop, receiver) {
    if (!_supabase) _supabase = createSupabaseClient();
    return Reflect.get(_supabase, prop, receiver);
  }
});
export {
  supabase as s
};
