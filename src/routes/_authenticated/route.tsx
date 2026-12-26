import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { checkSuspended } from "@/lib/admin-users.functions";
import { getTermsStatus } from "@/lib/terms.functions";
import { rememberTermsNext, TERMS_KEY, TERMS_VERSION } from "@/lib/terms";

let verifiedTermsFor: string | null = null;

function isRedirectError(error: unknown): boolean {
  return (
    error instanceof Response ||
    (typeof error === "object" && error !== null && "isRedirect" in error)
  );
}

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    let user;

    // 1. Authenticate user session safely. Load the client only when a
    // protected route is visited, not on every public page.
    const { supabase } = await import("@/integrations/supabase/client");
    const returnPath = `${location.pathname}${location.searchStr}${location.hash}`;
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        throw redirect({ to: "/auth/", search: { next: returnPath } });
      }
      user = data.user;
    } catch (e) {
      // If it's a TanStack Router redirect, let it execute!
      if (isRedirectError(e)) throw e;

      // Stale JWT or general auth error — sign out and force re-login
      console.error("[auth] session invalid, signing out", e);
      if (typeof window !== "undefined") {
        await supabase.auth.signOut();
      }
      throw redirect({ to: "/auth/", search: { next: returnPath } });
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
          to: "/auth/",
          search: {
            suspended: `Account suspended until ${until}`,
            next: returnPath,
          },
        });
      }
    } catch (e) {
      // Always bubble up router redirects
      if (isRedirectError(e)) throw e;
      console.error("[auth] error checking suspension status", e);
    }

    // 3. Force T&C acceptance. A module-level memo avoids a server round-trip
    // on every child navigation, but only after the database has confirmed the
    // acceptance for this exact user and terms version. Local storage is a
    // convenience cache, never the authority for a signed-in account.
    let accepted = verifiedTermsFor === `${user.id}:${TERMS_VERSION}`;
    if (!accepted) {
      try {
        const status = await getTermsStatus();
        accepted = status.accepted;
        if (accepted) {
          verifiedTermsFor = `${user.id}:${TERMS_VERSION}`;
          localStorage.setItem(TERMS_KEY, TERMS_VERSION);
        }
      } catch (e) {
        console.error("[auth] could not check terms acceptance", e);
      }
    }
    if (!accepted) {
      if (typeof window !== "undefined") {
        rememberTermsNext(`${location.pathname}${location.searchStr}${location.hash}`);
      }
      throw redirect({ to: "/p/$slug/", params: { slug: "terms-and-privacy" } });
    }

    return { user };
  },
  component: () => <Outlet />,
});
