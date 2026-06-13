/**
 * SSG Route Crawler
 *
 * At build time this script fetches every course + section slug from Supabase
 * and returns the full list of URL paths that Nitro should pre-render as flat,
 * static HTML pages.
 *
 * Usage in vite.config.ts (nitro.prerender.routes):
 *   import { getPrerenderRoutes } from "./scripts/prerender-routes";
 *   nitro: { preset: "cloudflare-pages", prerender: { routes: await getPrerenderRoutes() } }
 *
 * Or run standalone before a build:
 *   npx tsx scripts/prerender-routes.ts
 */

import { createClient } from "@supabase/supabase-js";

export async function getPrerenderRoutes(): Promise<string[]> {
  const SUPABASE_URL =
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "";
  const SUPABASE_KEY =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    "";

  const staticRoutes = ["/", "/explorer", "/predictor", "/courses"];

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.warn(
      "[prerender] Supabase env vars not set — returning static routes only.",
    );
    return staticRoutes;
  }

  const client = createClient(SUPABASE_URL, SUPABASE_KEY);
  const dynamicRoutes: string[] = [];

  const { data: courses, error } = await client
    .from("courses")
    .select("slug, sections:course_sections(slug)")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[prerender] Failed to fetch courses:", error.message);
    return staticRoutes;
  }

  for (const course of courses || []) {
    dynamicRoutes.push(`/courses/${course.slug}`);
    for (const section of (course as any).sections || []) {
      dynamicRoutes.push(`/courses/${course.slug}/${section.slug}`);
    }
  }

  const allRoutes = [...staticRoutes, ...dynamicRoutes];
  console.log(`[prerender] Discovered ${allRoutes.length} routes to pre-render.`);
  return allRoutes;
}

if (import.meta.url === new URL(process.argv[1], "file://").href) {
  getPrerenderRoutes().then((routes) => {
    console.log(JSON.stringify(routes, null, 2));
  });
}
