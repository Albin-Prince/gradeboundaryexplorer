import { useQuery, type QueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";

import { listPagesPublic } from "@/lib/pages.functions";
import { isStaticPageDocument } from "@/lib/static-page";

export const PAGES_NAV_QUERY_KEY = ["pages-nav"] as const;
const STORAGE_KEY = "gbe_pages_nav_cache_v1";
const CACHE_TTL_MS = 5 * 60 * 1000;

type PagesNavData = unknown[];
type CachedPagesNav = { data: PagesNavData; updatedAt: number };

function readCache(): CachedPagesNav | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedPagesNav> | null;
    if (!parsed || !Array.isArray(parsed.data) || typeof parsed.updatedAt !== "number") return null;
    if (Date.now() - parsed.updatedAt > CACHE_TTL_MS) return null;
    return { data: parsed.data, updatedAt: parsed.updatedAt };
  } catch {
    return null;
  }
}

function writeCache(data: PagesNavData) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ data, updatedAt: Date.now() } satisfies CachedPagesNav),
    );
  } catch {
    // Storage can be full or disabled; the footer still renders its static links.
  }
}

/** Drop the persisted footer/sidebar page list after an admin edit. */
export function clearPagesNavCache() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Best effort only.
  }
}

/** Clear both the in-memory query cache and the cross-reload session cache. */
export async function invalidatePagesNav(queryClient: QueryClient) {
  clearPagesNavCache();
  await queryClient.invalidateQueries({ queryKey: PAGES_NAV_QUERY_KEY });
}

/**
 * Shared public CMS page list for the footer/sidebar. The last response is kept
 * in sessionStorage for five minutes so repeat hard page loads in one tab do not
 * each spend a worker request on navigation that rarely changes.
 */
export function usePagesNav() {
  const listPages = useServerFn(listPagesPublic);
  // Static pages already contain the durable footer links. Do not spend a
  // worker request on the CMS footer page list when the document is static.
  const staticPage = typeof document !== "undefined" && isStaticPageDocument();
  const cached = staticPage ? null : readCache();
  return useQuery<PagesNavData>({
    queryKey: PAGES_NAV_QUERY_KEY,
    queryFn: async () => {
      const data = await listPages();
      const rows = Array.isArray(data) ? (data as unknown[]) : [];
      writeCache(rows);
      return rows;
    },
    initialData: staticPage ? [] : cached?.data,
    initialDataUpdatedAt: staticPage ? undefined : cached?.updatedAt,
    staleTime: CACHE_TTL_MS,
    retry: false,
    enabled: !staticPage,
  });
}
