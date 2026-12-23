import fs from "node:fs";
import path from "node:path";

import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { SITE_URL } from "./site.config.js";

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
        { path: base },
        ...(board.subjects ?? []).map((subject) => ({ path: `${base}/${subject.slug}` })),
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
      ...boards.map((board) => ({ path: `/gcse/${slug(board)}` })),
      ...boards.flatMap((board) =>
        (listed.get(board) ?? []).flatMap((subject) => {
          const base = `/gcse/${slug(board)}/${slug(subject)}`;
          if (!raw.GCSE[board]?.[subject]) return [{ path: base }];
          return [{ path: base }, { path: `${base}/calculator` }];
        }),
      ),
    ];
  } catch {
    return [];
  }
}

export default defineConfig(() => {
  const pages = [
    { path: "/" },
    { path: "/gcse" },
    { path: "/explorer" },
    { path: "/predictor" },
    { path: "/courses" },
    { path: "/mocks" },
    { path: "/courses/gcse" },
    ...["AQA", "Edexcel", "OCR"].map((board) => ({ path: `/courses/gcse/${slug(board)}` })),
    { path: "/courses/a-level" },
    ...aLevelPages(),
    ...hubPages(),
  ];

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
        handlers: [
          { route: "/api/paper", handler: "src/lib/pdf-proxy-handler.ts" },
          { route: "/_serverFn/**", handler: "src/lib/server-fn-handler.ts" },
        ],
      }),
      tailwindcss(),
      tsconfigPaths(),
      viteReact(),
    ],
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
