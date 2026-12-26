import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabase } from "@/integrations/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { isAdminAnalyticsPath, isBotUserAgent } from "./analytics-filter";

type PageVisitInsert = {
  path: string;
  user_id: string | null;
  country: string | null;
  referrer: string | null;
};
type PageVisitRow = {
  created_at: string;
  path: string | null;
  country: string | null;
  referrer: string | null;
};
type AnalyticsClient = {
  from(table: "page_visits"): {
    insert(row: PageVisitInsert): PromiseLike<{ error: { message?: string } | null }>;
    select(columns: string): {
      gte(
        column: string,
        value: string,
      ): {
        order(
          column: string,
          options: { ascending: boolean },
        ): {
          limit(
            count: number,
          ): PromiseLike<{ data: PageVisitRow[] | null; error: { message?: string } | null }>;
        };
      };
    };
  };
};

const ERR_GENERIC = "Operation failed. Please try again.";

// Best-effort burst guard inside a worker isolate. Cloudflare runs many
// isolates, so this complements (not replaces) platform-level rate limiting.
const recentVisits = new Map<string, number>();

function shouldRecord(key: string): boolean {
  const now = Date.now();
  const previous = recentVisits.get(key) ?? 0;
  if (now - previous < 1500) return false;
  recentVisits.set(key, now);
  if (recentVisits.size > 5000) recentVisits.clear();
  return true;
}

// Public analytics deliberately records anonymous visits only. There is no
// reason to validate a JWT just to write a page-view row; that extra auth work
// used to add latency to every navigation.
// Only real, same-origin page paths belong in analytics. Reject free text,
// protocol-relative URLs, whitespace, control characters and query strings so a
// script cannot flood the table with arbitrary values or fake paths.
const SAFE_PATH = /^\/(?:[A-Za-z0-9\-._~!$&'()*+,;=:@%]|\/)*$/;

export const recordVisit = createServerFn({ method: "POST" })
  .validator(
    z.object({
      path: z
        .string()
        .min(1)
        .max(200)
        .refine(
          (value) => value.startsWith("/") && !value.startsWith("//") && SAFE_PATH.test(value),
          "Invalid page path",
        ),
    }),
  )
  .handler(async ({ data }) => {
    // Admin screens are not visitor analytics; ignore them even if a client
    // calls the endpoint directly.
    if (isAdminAnalyticsPath(data.path)) return { ok: true };

    let country: string | null = null;
    let referrer: string | null = null;
    let clientKey = "unknown";
    let userAgent: string | null = null;

    try {
      const { getRequest } = await import("@tanstack/react-start/server");
      const req = getRequest();
      country = req?.headers?.get("cf-ipcountry")?.slice(0, 2).toUpperCase() || null;
      referrer = req?.headers?.get("referer")?.slice(0, 1000) || null;
      clientKey = req?.headers?.get("cf-connecting-ip") || "unknown";
      userAgent = req?.headers?.get("user-agent") || null;
    } catch {
      // Metadata is optional; still record the visit.
    }

    // Crawlers, link previews and headless test browsers are not students.
    if (isBotUserAgent(userAgent)) return { ok: true };

    if (!shouldRecord(clientKey)) return { ok: true };

    const { error } = await (supabase as unknown as AnalyticsClient)
      .from("page_visits")
      .insert({ path: data.path, user_id: null, country, referrer });
    if (error) console.error("[analytics] record visit failed", error);
    return { ok: true };
  });

async function assertAdmin(supabaseClient: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabaseClient
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error || !data) throw new Error("Unauthorized");
}

export const getDashboardStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    let totalSignups = 0;
    try {
      const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1 });
      if (error) throw error;
      totalSignups = (data as { total?: number }).total ?? data.users.length;
    } catch (e) {
      console.error("[analytics] listUsers failed", e);
    }

    let signupsLast7 = 0;
    try {
      const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
      // listUsers is paginated and unordered by date; scan every page instead
      // of silently counting only the oldest 200 accounts.
      for (let page = 1; page <= 50; page += 1) {
        const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 1000 });
        if (error) throw error;
        const users = data?.users ?? [];
        signupsLast7 += users.filter((u) => u.created_at && u.created_at >= since).length;
        if (users.length < 1000) break;
      }
    } catch (e) {
      console.error("[analytics] signups week failed", e);
    }

    const since30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { data: visits, error: vErr } = await (supabaseAdmin as unknown as AnalyticsClient)
      .from("page_visits")
      .select("created_at, path, country, referrer")
      .gte("created_at", since30)
      .order("created_at", { ascending: true })
      .limit(50000);
    if (vErr) {
      console.error("[analytics] visits fetch failed", vErr);
      throw new Error(ERR_GENERIC);
    }

    const byDay = new Map<string, number>();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      byDay.set(d.toISOString().slice(0, 10), 0);
    }
    const countries = new Map<string, number>();
    const referrers = new Map<string, number>();
    const pages = new Map<string, number>();

    for (const v of visits || []) {
      const day = v.created_at.slice(0, 10);
      if (byDay.has(day)) byDay.set(day, byDay.get(day)! + 1);
      if (v.country) countries.set(v.country, (countries.get(v.country) ?? 0) + 1);
      if (v.referrer) {
        try {
          const host = new URL(v.referrer).hostname.replace(/^www\./, "");
          if (host) referrers.set(host, (referrers.get(host) ?? 0) + 1);
        } catch {
          // Not a valid URL: ignore this referrer.
        }
      }
      if (v.path) pages.set(v.path, (pages.get(v.path) ?? 0) + 1);
    }

    const visitsPerDay = Array.from(byDay.entries()).map(([date, count]) => ({ date, count }));
    const totalVisits30d = visitsPerDay.reduce((s, x) => s + x.count, 0);
    const topCountries = Array.from(countries.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([country, count]) => ({ country, count }));
    const topReferrers = Array.from(referrers.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([referrer, count]) => ({ referrer, count }));
    const topPages = Array.from(pages.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([path, count]) => ({ path, count }));

    return {
      totalSignups,
      signupsLast7,
      visitsPerDay,
      totalVisits30d,
      topCountries,
      topReferrers,
      topPages,
    };
  });
