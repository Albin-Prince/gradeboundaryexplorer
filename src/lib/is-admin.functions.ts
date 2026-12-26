import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

const ERR_GENERIC = "Operation failed. Please try again.";
const ERR_UNAUTHORIZED = "Unauthorized";

/**
 * Shared admin check. It deliberately lives outside pages.functions.ts so the
 * account menu does not pull the Supabase client (and every page function) into
 * the first client bundle just to decide whether to show an Admin link.
 */
export async function assertAdmin(supabaseClient: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabaseClient
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) {
    console.error("[auth] role check failed", error);
    throw new Error(ERR_GENERIC);
  }
  if (data) return;

  // The owner row in app_owners is the source of truth for this site. If the
  // matching admin role is missing (a database restore, or an account that has
  // not signed in since owner access moved into the database), repair it so the
  // owner can never be locked out of the panel they own.
  const { data: owner, error: ownerError } = await supabaseClient.rpc("is_owner", {
    _user_id: userId,
  });
  if (ownerError) {
    console.error("[auth] owner check failed", ownerError);
    throw new Error(ERR_GENERIC);
  }
  if (!owner) throw new Error(ERR_UNAUTHORIZED);

  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error: grantError } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: userId, role: "admin" });
    if (grantError && !String(grantError.message).toLowerCase().includes("duplicate")) {
      console.error("[auth] owner admin repair failed", grantError);
    }
  } catch (repairError) {
    // The panel still opens for the owner; owner-only actions use the service
    // role, so access can be repaired from Admin → Users.
    console.error("[auth] owner admin repair unavailable", repairError);
  }
}

export const isAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    try {
      await assertAdmin(context.supabase, context.userId);
      return { isAdmin: true };
    } catch (error) {
      console.error("[auth] isAdmin check failed", error);
      return { isAdmin: false };
    }
  });
