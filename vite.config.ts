import fs from "node:fs";
import path from "node:path";

import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { SITE_URL } from "./site.config.js";
import { noteStaticPagePaths } from "./scripts/notes-snapshot.mjs";
import { createSitemapLastmodMap, sitemapLastmodFor } from "./scripts/sitemap-lastmod.mjs";

/** Canonical page paths use a trailing slash because Cloudflare Pages redirects to one. */
function pagePath(value: string): string {
  const clean = value.replace(/^\/+|\/+$/g, "");
  return clean ? `/${clean}/` : "/";
}

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Every A-Level board and subject gets the same build-time HTML treatment. */
function aLevelPages(): { path: string }[] {
  try {
    const raw = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), "src/data/a-level-papers-index.json"), "utf8"),
    ) as { boards?: Record<string, { name: string; subjects?: { slug: string }[] }> };
    return Object.values(raw.boards ?? {}).flatMap((board) => {
      const base = `/courses/a-level/${slug(board.name)}`;
      return [
        { path: pagePath(base) },
        ...(board.subjects ?? []).map((subject) => ({ path: pagePath(`${base}/${subject.slug}`) })),
      ];
    });
  } catch {
    return [];
  }
}

/** Every subject hub becomes real HTML at build time; the worker only serves the shell for new routes. */
function hubPages(): { path: string }[] {
  try {
    const raw = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), "src/data/gcse.json"), "utf8"),
    );
    const catalog = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), "src/data/gcse-catalog.json"), "utf8"),
    ) as { boards?: { name: string; subjects?: string[] }[] };
    const boards = Object.keys(raw?.GCSE ?? {});
    // The catalogue adds paper-only subjects (Combined Science) that are not in
    // gcse.json; they have a past-paper page but no calculator.
    const listed = new Map<string, string[]>();
    for (const board of boards) listed.set(board, Object.keys(raw.GCSE[board] ?? {}));
    for (const board of catalog.boards ?? []) {
      const known = listed.get(board.name) ?? [];
      listed.set(board.name, [...new Set([...known, ...(board.subjects ?? [])])]);
    }
    return [
      ...boards.map((board) => ({ path: pagePath(`/gcse/${slug(board)}`) })),
      ...boards.flatMap((board) =>
        (listed.get(board) ?? []).flatMap((subject) => {
          const base = `/gcse/${slug(board)}/${slug(subject)}`;
          if (!raw.GCSE[board]?.[subject]) return [{ path: pagePath(base) }];
          return [{ path: pagePath(base) }, { path: pagePath(`${base}/calculator`) }];
        }),
      ),
    ];
  } catch {
    return [];
  }
}

export default defineConfig(() => {
  const rawPages = [
    { path: "/" },
    { path: pagePath("/gcse") },
    { path: pagePath("/explorer") },
    { path: pagePath("/predictor") },
    { path: pagePath("/courses") },
    { path: pagePath("/roadmap") },
    { path: pagePath("/study-notes") },
    { path: pagePath("/study-tools") },
    { path: pagePath("/study-tools/boundary-lookup") },
    { path: pagePath("/study-tools/mark-needed") },
    { path: pagePath("/study-tools/grade-converter") },
    { path: pagePath("/study-tools/grade-converter-old-new") },
    { path: pagePath("/study-tools/exam-timetable") },
    { path: pagePath("/study-tools/exam-timetable/calendar") },
    { path: pagePath("/study-tools/exam-timetable/list") },
    { path: pagePath("/study-tools/mock-tracker") },
    { path: pagePath("/study-tools/revision-planner") },
    { path: pagePath("/courses/gcse") },
    ...["AQA", "Edexcel", "OCR"].map((board) => ({
      path: pagePath(`/courses/gcse/${slug(board)}`),
    })),
    { path: pagePath("/courses/a-level") },
    ...aLevelPages(),
    ...hubPages(),
    ...noteStaticPagePaths().map((notePath) => ({ path: pagePath(notePath) })),
  ];

  // One sitemap entry per page, with lastmod taken from the source file that
  // owns the page instead of the build clock.
  const lastmod = createSitemapLastmodMap();
  const seen = new Set<string>();
  const pages = rawPages
    .filter((page) => {
      const key = page.path.replace(/\/+$/, "") || "/";
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((page) => ({
      ...page,
      sitemap: { lastmod: sitemapLastmodFor(page.path, lastmod) },
    }));

  return {
    plugins: [
      tanstackStart({
        server: { entry: "server" },
        sitemap: { enabled: true, host: SITE_URL },
        pages,
        // Content and metadata are written by scripts/emit-static-html.mjs after
        // the build. Start's prerender cannot render route content through the
        // custom client entry, so it would only duplicate the SPA shell.
        prerender: { enabled: false },
      }),
      // Cloudflare Pages serves the static HTML from the asset binding and falls
      // back to the worker for anything generated after the build.
      //
      // Nitro would otherwise answer every request from the static index.html
      // renderer, including `/_serverFn/*`, so server functions (auth, courses,
      // admin) never reached TanStack Start. Route that namespace explicitly.
      nitro({
        preset: "cloudflare-pages",
        plugins: ["src/lib/nitro-security-plugin.ts"],
        // Local workerd accepts dates up to 2026-11-30; keep the generated
        // wrangler.json in line so `wrangler pages dev dist` needs no flag.
        compatibilityDate: "2026-11-30",
        handlers: [
          { route: "/api/paper", handler: "src/lib/pdf-proxy-handler.ts" },
          { route: "/api/notes", handler: "src/lib/notes-proxy-handler.ts" },
          { route: "/api/note-image", handler: "src/lib/note-image-handler.ts" },
          { route: "/_serverFn/**", handler: "src/lib/server-fn-handler.ts" },
          // Middleware runs before the route handlers. It returns a 404 for
          // unknown paths and lets every real SPA route fall through to Nitro's
          // renderer (and API/server functions to their own handlers).
          { route: "/**", handler: "src/lib/spa-fallback-handler.ts", middleware: true },
        ],
      }),
      tailwindcss(),
      tsconfigPaths(),
      viteReact(),
    ],
    build: {
      rollupOptions: {
        treeshake: {
          // Data JSON has no side effects. Without this, the eager JSON.parse
          // in every route module keeps the whole boundary dataset in the
          // entry chunk even when only lazy route components use it.
          moduleSideEffects(id) {
            if (/[\\/]src[\\/]data[\\/][^?]*\.json(\?.*)?$/.test(id)) return false;
            return true;
          },
        },
      },
    },
    server: {
      host: "0.0.0.0",
      port: 5000,
      strictPort: true,
      allowedHosts: true as const,
      // Editors write atomically through a temp directory next to the file.
      // Watching it crashes the dev server with EBUSY on Windows, so skip it.
      watch: { ignored: ["**/.*tmpdir/**"] },
    },
  };
});
