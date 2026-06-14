import { c as createServerRpc } from "./createServerRpc-CT_jAgzC.mjs";
import { c as createServerFn } from "./server-CLXwMKL-.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-DYct5iWZ.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";

import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";

import "../_libs/h3-v2.mjs";
import "../_libs/unenv.mjs";




import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
const ERR_GENERIC = "Operation failed. Please try again.";
const recordVisit_createServerFn_handler = createServerRpc({
  id: "27b1c4b97bced710da9b28f4772077bff9c0e5b880f1015efb5aeef7cc00ff14",
  name: "recordVisit",
  filename: "src/lib/analytics.functions.ts"
}, (opts) => recordVisit.__executeServer(opts));
const recordVisit = createServerFn({
  method: "POST"
}).validator(objectType({
  path: stringType().min(1).max(500)
})).handler(recordVisit_createServerFn_handler, async ({
  data
}) => {
  let userId = null;
  try {
    const {
      getRequest
    } = await import("./server-CvVHXoEt.mjs");
    const req = getRequest();
    const authHeader = req?.headers?.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice("Bearer ".length);
      const {
        data: claimsRes
      } = await supabase.auth.getClaims(token);
      userId = claimsRes?.claims?.sub ?? null;
    }
  } catch {
    userId = null;
  }
  const {
    error
  } = await supabase.from("page_visits").insert({
    path: data.path,
    user_id: userId
  });
  if (error) {
    console.error("[analytics] record visit failed", error);
  }
  return {
    ok: true
  };
});
async function assertAdmin(supabase2, userId) {
  const {
    data,
    error
  } = await supabase2.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
  if (error || !data) throw new Error("Unauthorized");
}
const getDashboardStats_createServerFn_handler = createServerRpc({
  id: "db8429c889ceb90e6657086700b3115588d3cdae3b05d07a10058fb5e9111aa3",
  name: "getDashboardStats",
  filename: "src/lib/analytics.functions.ts"
}, (opts) => getDashboardStats.__executeServer(opts));
const getDashboardStats = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(getDashboardStats_createServerFn_handler, async ({
  context
}) => {
  await assertAdmin(context.supabase, context.userId);
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  let totalSignups = 0;
  try {
    const {
      data,
      error
    } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 1
    });
    if (error) throw error;
    totalSignups = data.total ?? data.users.length;
  } catch (e) {
    console.error("[analytics] listUsers failed", e);
  }
  let signupsLast7 = 0;
  try {
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1e3).toISOString();
    const {
      data
    } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 200
    });
    signupsLast7 = (data?.users || []).filter((u) => u.created_at && u.created_at >= since).length;
  } catch (e) {
    console.error("[analytics] signups week failed", e);
  }
  const since30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3).toISOString();
  const {
    data: visits,
    error: vErr
  } = await supabaseAdmin.from("page_visits").select("created_at").gte("created_at", since30).order("created_at", {
    ascending: true
  }).limit(5e4);
  if (vErr) {
    console.error("[analytics] visits fetch failed", vErr);
    throw new Error(ERR_GENERIC);
  }
  const byDay = /* @__PURE__ */ new Map();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1e3);
    byDay.set(d.toISOString().slice(0, 10), 0);
  }
  for (const v of visits || []) {
    const day = v.created_at.slice(0, 10);
    if (byDay.has(day)) byDay.set(day, byDay.get(day) + 1);
  }
  const visitsPerDay = Array.from(byDay.entries()).map(([date, count]) => ({
    date,
    count
  }));
  const totalVisits30d = visitsPerDay.reduce((s, x) => s + x.count, 0);
  return {
    totalSignups,
    signupsLast7,
    visitsPerDay,
    totalVisits30d
  };
});
export {
  getDashboardStats_createServerFn_handler,
  recordVisit_createServerFn_handler
};
