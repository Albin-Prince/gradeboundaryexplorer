import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });

    // Force T&C acceptance (check browser localStorage)
    const TERMS_KEY = "gradeexplorer_terms_accepted";
    const accepted = typeof window !== "undefined" && localStorage.getItem(TERMS_KEY);
    if (!accepted) {
      throw redirect({ to: "/p/terms-and-privacy" });
    }

    return { user: data.user };
  },
  component: () => <Outlet />,
});
