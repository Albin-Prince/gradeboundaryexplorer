import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const OWNER_EMAIL = "albinprinceashok@gmail.com";
const ERR_GENERIC = "Operation failed. Please try again.";
const ERR_UNAUTHORIZED = "Unauthorized";

function assertOwner(claims: any) {
  const email = (claims?.email || "").toLowerCase();
  if (email !== OWNER_EMAIL) throw new Error(ERR_UNAUTHORIZED);
}

export const isOwner = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const email = (context.claims?.email || "").toLowerCase();
    return { isOwner: email === OWNER_EMAIL };
  });

export const listUsersWithRoles = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    assertOwner(context.claims);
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

    const adminSet = new Set((roles || []).filter((r: any) => r.role === "admin").map((r: any) => r.user_id));
    return usersData.users.map((u) => ({
      id: u.id,
      email: u.email || "",
      created_at: u.created_at,
      is_admin: adminSet.has(u.id),
      is_owner: (u.email || "").toLowerCase() === OWNER_EMAIL,
    }));
  });

export const grantAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { userId: string }) => z.object({ userId: z.string().uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    assertOwner(context.claims);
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

export const revokeAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { userId: string }) => z.object({ userId: z.string().uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    assertOwner(context.claims);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Look up email to protect the owner from being demoted.
    const { data: ures, error: uerr } = await supabaseAdmin.auth.admin.getUserById(data.userId);
    if (uerr) {
      console.error("[admin-users] getUserById failed", uerr);
      throw new Error(ERR_GENERIC);
    }
    if ((ures.user?.email || "").toLowerCase() === OWNER_EMAIL) {
      throw new Error("The owner account cannot be demoted.");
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
