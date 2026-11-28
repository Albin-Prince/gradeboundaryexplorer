import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabase } from "@/integrations/supabase/client";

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
export const recordVisit = createServerFn({ method: "POST" })
  .validator(z.object({ path: z.string().min(1).max(500) }))
  .handler(async ({ data }) => {
    let country: string | null = null;
    let referrer: string | null = null;
    let clientKey = "unknown";

    try {
      const { getRequest } = await import("@tanstack/react-start/server");
      const req = getRequest();
      country = req?.headers?.get("cf-ipcountry")?.slice(0, 2).toUpperCase() || null;
      referrer = req?.headers?.get("referer")?.slice(0, 1000) || null;
      clientKey = req?.headers?.get("cf-connecting-ip") || "unknown";
    } catch {
      // Metadata is optional; still record the visit.
    }

    if (!shouldRecord(clientKey)) return { ok: true };

    const { error } = await (supabase as any)
      .from("page_visits")
      .insert({ path: data.path, user_id: null, country, referrer });
    if (error) console.error("[analytics] record visit failed", error);
    return { ok: true };
  });

async function assertAdmin(supabaseClient: any, userId: string) {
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
      totalSignups = (data as any).total ?? data.users.length;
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
    const { data: visits, error: vErr } = await (supabaseAdmin as any)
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
      const day = (v.created_at as string).slice(0, 10);
      if (byDay.has(day)) byDay.set(day, byDay.get(day)! + 1);
      if (v.country) countries.set(v.country, (countries.get(v.country) ?? 0) + 1);
      if (v.referrer) {
        try {
          const host = new URL(v.referrer).hostname.replace(/^www\./, "");
          if (host) referrers.set(host, (referrers.get(host) ?? 0) + 1);
        } catch {}
      }
      if (v.path) pages.set(v.path, (pages.get(v.path) ?? 0) + 1);
    }

    const visitsPerDay = Array.from(byDay.entries()).map(([date, count]) => ({ date, count }));
    const totalVisits30d = visitsPerDay.reduce((s, x) => s + x.count, 0);
    const topCountries = Array.from(countries.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([country, count]) => ({ country, count }));
    const topReferrers = Array.from(referrers.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([referrer, count]) => ({ referrer, count }));
    const topPages = Array.from(pages.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([path, count]) => ({ path, count }));

    return { totalSignups, signupsLast7, visitsPerDay, totalVisits30d, topCountries, topReferrers, topPages };
  });
