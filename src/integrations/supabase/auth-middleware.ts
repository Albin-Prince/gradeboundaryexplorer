import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import { TERMS_VERSION } from "@/lib/terms";

function getCookieValue(request: Request, name: string): string | null {
  const cookie = request.headers.get("cookie");
  if (!cookie) return null;
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Use after requireSupabaseAuth on user-owned write surfaces. RLS enforces the
 * same rule, but returning a clear error beats a silent zero-row update.
 */
export const requireActiveAccount = createMiddleware({ type: "function" }).server(
  async ({ next, context }) => {
    const { supabase, userId } = context as unknown as {
      supabase: SupabaseClient<Database>;
      userId: string;
    };
    const { data, error } = await supabase
      .from("profiles")
      .select("suspended_until")
      .eq("id", userId)
      .maybeSingle();
    if (error) {
      console.error("[auth] suspension check failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    if (data?.suspended_until && new Date(data.suspended_until) > new Date()) {
      throw new Error("Your account is suspended. Contact support if you think this is a mistake.");
    }
    return next();
  },
);

/**
 * Signed-in users must accept the current terms before using saved features.
 * Keeps the same fail-open behaviour as getTermsStatus if the terms columns
 * have not been migrated yet.
 */
export const requireTermsAccepted = createMiddleware({ type: "function" }).server(
  async ({ next, context }) => {
    const { supabase, userId } = context as unknown as {
      supabase: SupabaseClient<Database>;
      userId: string;
    };
    const { data, error } = await supabase
      .from("profiles")
      .select("terms_accepted_at, terms_version")
      .eq("id", userId)
      .maybeSingle();
    if (error) {
      const missingColumns =
        (error as { code?: string }).code === "42703" ||
        /terms_accepted_at|terms_version/.test(error.message);
      if (missingColumns) return next();
      console.error("[auth] terms check failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    if (!data?.terms_accepted_at || data.terms_version !== TERMS_VERSION) {
      throw new Error("Please accept the Terms of Service and Privacy Policy to continue.");
    }
    return next();
  },
);

export const requireSupabaseAuth = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const SUPABASE_URL = process.env.SUPABASE_URL;
    const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

    if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
      const missing = [
        ...(!SUPABASE_URL ? ["SUPABASE_URL"] : []),
        ...(!SUPABASE_PUBLISHABLE_KEY ? ["SUPABASE_PUBLISHABLE_KEY"] : []),
      ];
      const message = `Missing Supabase environment variable(s): ${missing.join(", ")}.`;
      console.error(`[Supabase] ${message}`);
      throw new Error(message);
    }

    const request = getRequest();

    if (!request?.headers) {
      throw new Error("Unauthorized: No request headers available");
    }

    let token: string | null = null;
    const authHeader = request.headers.get("authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.replace("Bearer ", "");
    }
    if (!token) {
      token = getCookieValue(request, "sb-auth-token");
    }

    if (!token) {
      throw new Error("Unauthorized: No token provided");
    }

    const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      auth: {
        storage: undefined,
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data, error } = await supabase.auth.getClaims(token);
    if (error || !data?.claims) {
      throw new Error("Unauthorized: Invalid token");
    }

    if (!data.claims.sub) {
      throw new Error("Unauthorized: No user ID found in token");
    }

    return next({
      context: {
        supabase,
        userId: data.claims.sub,
        claims: data.claims,
      },
    });
  },
);
