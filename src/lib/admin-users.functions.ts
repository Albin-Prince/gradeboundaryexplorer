import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const ERR_GENERIC = "Operation failed. Please try again.";
const ERR_UNAUTHORIZED = "Unauthorized";

async function checkOwner(supabase: any, userId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("is_owner", { _user_id: userId });
  if (error) {
    console.error("[admin-users] is_owner check failed", error);
    return false;
  }
  return Boolean(data);
}

async function assertOwner(supabase: any, userId: string) {
  const ok = await checkOwner(supabase, userId);
  if (!ok) throw new Error(ERR_UNAUTHORIZED);
}

export const isOwner = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const ok = await checkOwner(context.supabase, context.userId);
    return { isOwner: ok };
  });

export const listUsersWithRoles = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertOwner(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: usersData, error: usersErr } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 200,
    });
    if (usersErr) {
      console.error("[admin-users] listUsers failed", usersErr);
      throw new Error(ERR_GENERIC);
    }

    const { data: roles, error: rolesErr } = await supabaseAdmin
      .from("user_roles")
      .select("user_id, role");
    if (rolesErr) {
      console.error("[admin-users] roles fetch failed", rolesErr);
      throw new Error(ERR_GENERIC);
    }

    const { data: owners, error: ownersErr } = await supabaseAdmin
      .from("app_owners")
      .select("user_id");
    if (ownersErr) {
      console.error("[admin-users] owners fetch failed", ownersErr);
      throw new Error(ERR_GENERIC);
    }

    const { data: profiles, error: profilesErr } = await supabaseAdmin
      .from("profiles")
      .select("id, suspended_until");
    if (profilesErr) {
      console.error("[admin-users] profiles fetch failed", profilesErr);
      throw new Error(ERR_GENERIC);
    }
    const suspensionMap = new Map((profiles || []).map((p: any) => [p.id, p.suspended_until]));

    const adminSet = new Set(
      (roles || []).filter((r: any) => r.role === "admin").map((r: any) => r.user_id),
    );
    const ownerSet = new Set((owners || []).map((o: any) => o.user_id));
    return usersData.users.map((u) => ({
      id: u.id,
      email: u.email || "",
      created_at: u.created_at,
      is_admin: adminSet.has(u.id),
      is_owner: ownerSet.has(u.id),
      suspended_until: suspensionMap.get(u.id) || null,
    }));
  });

export const grantAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { userId: string }) =>
    z.object({ userId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertOwner(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: data.userId, role: "admin" });
    if (error && !String(error.message).includes("duplicate")) {
      console.error("[admin-users] grantAdmin failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { ok: true };
  });

export const suspendUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { userId: string; durationHours: number }) =>
    z
      .object({ userId: z.string().uuid(), durationHours: z.number().min(1).max(87600) })
      .parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertOwner(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const suspendedUntil = new Date(Date.now() + data.durationHours * 3600000).toISOString();
    const { error } = await supabaseAdmin
      .from("profiles")
      .update({ suspended_until: suspendedUntil })
      .eq("id", data.userId);
    if (error) {
      console.error("[admin-users] suspendUser failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { ok: true, suspendedUntil };
  });

export const unsuspendUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { userId: string }) =>
    z.object({ userId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertOwner(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("profiles")
      .update({ suspended_until: null })
      .eq("id", data.userId);
    if (error) {
      console.error("[admin-users] unsuspendUser failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { ok: true };
  });

export const deleteUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { userId: string }) =>
    z.object({ userId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertOwner(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
    if (error) {
      console.error("[admin-users] deleteUser failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { ok: true };
  });

export const checkSuspended = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("profiles")
      .select("suspended_until")
      .eq("id", context.userId)
      .maybeSingle();
    if (error) {
      console.error("[admin-users] checkSuspended failed", error);
      return { suspended: false };
    }
    if (data?.suspended_until) {
      const until = new Date(data.suspended_until);
      if (until > new Date()) {
        return { suspended: true, suspendedUntil: data.suspended_until };
      }
      // Past suspension — auto-clear it
      await supabaseAdmin
        .from("profiles")
        .update({ suspended_until: null })
        .eq("id", context.userId);
    }
    return { suspended: false };
  });

export const autoGrantAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // Look up email from auth.users — JWT claims may not include it
    const { data: userData, error: userErr } = await supabaseAdmin.auth.admin.getUserById(
      context.userId,
    );
    if (userErr || !userData?.user?.email) {
      console.error("[admin-users] autoGrantAdmin user lookup failed", userErr);
      return { ok: false };
    }
    const email = userData.user.email;
    if (email !== "albinprinceashok@gmail.com") return { ok: false };
    const { error } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: context.userId, role: "admin" });
    if (error && !String(error.message).includes("duplicate")) {
      console.error("[admin-users] autoGrantAdmin failed", error);
      return { ok: false };
    }
    return { ok: true };
  });

export const revokeAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { userId: string }) =>
    z.object({ userId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertOwner(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Don't allow demoting an owner account.
    const { data: ownerRow, error: ownerErr } = await supabaseAdmin
      .from("app_owners")
      .select("user_id")
      .eq("user_id", data.userId)
      .maybeSingle();
    if (ownerErr) {
      console.error("[admin-users] owner check failed", ownerErr);
      throw new Error(ERR_GENERIC);
    }
    if (ownerRow) {
      throw new Error("Owner accounts cannot be demoted.");
    }

    const { error } = await supabaseAdmin
      .from("user_roles")
      .delete()
      .eq("user_id", data.userId)
      .eq("role", "admin");
    if (error) {
      console.error("[admin-users] revokeAdmin failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { ok: true };
  });
