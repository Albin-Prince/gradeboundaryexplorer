import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const ERR_GENERIC = "Operation failed. Please try again.";

// Public: record a page visit. user_id is derived server-side from the
// authenticated session if a bearer token is attached; never trusted from the client body.
export const recordVisit = createServerFn({ method: "POST" })
  .inputValidator((input: { path: string }) =>
    z
      .object({
        path: z.string().min(1).max(500),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    let userId: string | null = null;
    try {
      const { getRequest } = await import("@tanstack/react-start/server");
      const req = getRequest();
      const authHeader = req?.headers?.get("authorization");
      if (authHeader?.startsWith("Bearer ")) {
        const token = authHeader.slice("Bearer ".length);
        const { data: claimsRes } = await supabaseAdmin.auth.getClaims(token);
        userId = (claimsRes?.claims?.sub as string | undefined) ?? null;
      }
    } catch {
      userId = null;
    }

    const { error } = await supabaseAdmin
      .from("page_visits")
      .insert({ path: data.path, user_id: userId });
    if (error) {
      // Fail silently — visit logging should never break the app
      console.error("[analytics] record visit failed", error);
    }
    return { ok: true };
  });

async function assertAdmin(supabase: any, userId: string) {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error || !data) throw new Error("Unauthorized");
}

// Admin: dashboard stats — sign-ups count + per-day visits for last 30 days
export const getDashboardStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Total signed-up users
    let totalSignups = 0;
    try {
      const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1 });
      if (error) throw error;
      totalSignups = (data as any).total ?? data.users.length;
    } catch (e) {
      console.error("[analytics] listUsers failed", e);
    }

    // Signups in last 7 days
    let signupsLast7 = 0;
    try {
      const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
      const { data } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 });
      signupsLast7 = (data?.users || []).filter(
        (u) => u.created_at && u.created_at >= since,
      ).length;
    } catch (e) {
      console.error("[analytics] signups week failed", e);
    }

    // Per-day visits last 30 days
    const since30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { data: visits, error: vErr } = await supabaseAdmin
      .from("page_visits")
      .select("created_at")
      .gte("created_at", since30)
      .order("created_at", { ascending: true })
      .limit(50000);
    if (vErr) {
      console.error("[analytics] visits fetch failed", vErr);
      throw new Error(ERR_GENERIC);
    }

    // Bucket into days
    const byDay = new Map<string, number>();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      byDay.set(d.toISOString().slice(0, 10), 0);
    }
    for (const v of visits || []) {
      const day = (v.created_at as string).slice(0, 10);
      if (byDay.has(day)) byDay.set(day, byDay.get(day)! + 1);
    }
    const visitsPerDay = Array.from(byDay.entries()).map(([date, count]) => ({ date, count }));
    const totalVisits30d = visitsPerDay.reduce((s, x) => s + x.count, 0);

    return { totalSignups, signupsLast7, visitsPerDay, totalVisits30d };
  });
