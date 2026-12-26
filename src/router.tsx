import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
      },
    },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // Canonical URLs, the sitemap and static files all use a trailing slash.
    // Keep client-side links and navigations on the same URLs so a reload does
    // not need a redirect.
    trailingSlash: "always",
    // The PDF viewer keeps its own per-document position; letting the router
    // also restore the pane's scroll put a paper back on the previous document's
    // page (the tab switches reuse the same location key).
    scrollRestoration: ({ location }) => !location.pathname.startsWith("/viewer"),
    // Avoid eagerly refetching every preloaded route. Public data is cached by
    // React Query for five minutes instead of being treated as immediately stale.
    defaultPreloadStaleTime: 30 * 1000,
  });

  return router;
};
