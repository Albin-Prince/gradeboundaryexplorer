import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { checkSuspended } from "@/lib/admin-users.functions";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) throw redirect({ to: "/auth" });

    // Check if user is suspended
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
      if (e instanceof Response) throw e;
    }

    // Force T&C acceptance (check browser localStorage)
    const TERMS_KEY = "gradeexplorer_terms_accepted";
    const accepted = typeof window !== "undefined" && localStorage.getItem(TERMS_KEY);
    if (!accepted) {
      throw redirect({ to: "/p/terms-and-privacy" });
    }

    return { user: data.user };
    } catch (e: any) {
      // Stale JWT or auth error — sign out and force re-login
      console.error("[auth] session invalid, signing out", e);
      if (typeof window !== "undefined") {
        await supabase.auth.signOut();
        window.location.reload();
      }
      throw redirect({ to: "/auth" });
    }
  },
  component: () => <Outlet />,
});
