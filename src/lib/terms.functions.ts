import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { TERMS_VERSION } from "./terms";

const ERR = "We could not save your acceptance. Please try again.";

export const getTermsStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("profiles")
      .select("terms_accepted_at, terms_version")
      .eq("id", context.userId)
      .maybeSingle();
    if (error) {
      // A deployment can briefly run ahead of the SQL migration. Fail open on
      // the missing-column error so existing users are not locked out of their
      // own tracker; once the migration is applied the gate is enforced again.
      const missingColumns =
        (error as { code?: string }).code === "42703" ||
        /terms_accepted_at|terms_version/.test(error.message);
      if (missingColumns) {
        console.warn("[terms] acceptance columns missing; migration not applied yet");
        return { accepted: true, acceptedAt: null, version: null, degraded: true };
      }
      console.error("[terms] status failed", error);
      throw new Error(ERR);
    }
    return {
      accepted: Boolean(data?.terms_accepted_at) && data?.terms_version === TERMS_VERSION,
      acceptedAt: data?.terms_accepted_at ?? null,
      version: data?.terms_version ?? null,
      degraded: false,
    };
  });

export const acceptTerms = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const acceptedAt = new Date().toISOString();
    const { error } = await supabaseAdmin.from("profiles").upsert(
      {
        id: context.userId,
        terms_accepted_at: acceptedAt,
        terms_version: TERMS_VERSION,
      },
      { onConflict: "id" },
    );
    if (error) {
      console.error("[terms] acceptance failed", error);
      throw new Error(ERR);
    }
    return { accepted: true, acceptedAt, version: TERMS_VERSION };
  });
