import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { checkSuspended } from "@/lib/admin-users.functions";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    let user;

    // 1. Authenticate user session safely
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        throw redirect({ to: "/auth" });
      }
      user = data.user;
    } catch (e: any) {
      // If it's a TanStack Router redirect, let it execute!
      if (e instanceof Response || (e && typeof e === 'object' && 'isRedirect' in e)) throw e;

      // Stale JWT or general auth error — sign out and force re-login
      console.error("[auth] session invalid, signing out", e);
      if (typeof window !== "undefined") {
        await supabase.auth.signOut();
      }
      throw redirect({ to: "/auth" });
    }

    // 2. Check if user is suspended
    try {
      const result = await checkSuspended();
      if (result.suspended) {
        const until = result.suspendedUntil
          ? new Date(result.suspendedUntil).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "an unknown date";
        throw redirect({
          to: "/auth",
          search: { suspended: `Account suspended until ${until}` } as any,
        });
      }
    } catch (e: any) {
      // Always bubble up router redirects
      if (e instanceof Response || (e && typeof e === 'object' && 'isRedirect' in e)) throw e;
      console.error("[auth] error checking suspension status", e);
    }

    // 3. Force T&C acceptance (check browser localStorage)
    const TERMS_KEY = "gradeexplorer_terms_accepted";
    const accepted = typeof window !== "undefined" && localStorage.getItem(TERMS_KEY);
    if (!accepted) {
      throw redirect({ to: "/p/$slug", params: { slug: "terms-and-privacy" } });
    }

    return { user };
  },
  component: () => <Outlet />,
});
