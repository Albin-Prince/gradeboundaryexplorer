import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { getPrerenderRoutes } from "./scripts/prerender-routes";

export default defineConfig(async () => {
  // Discover dynamic course/section routes at build time; falls back to the
  // static set when Supabase env vars aren't available.
  const routes = await getPrerenderRoutes();

  return {
    plugins: [
      tanstackStart({
        server: { entry: "server" },
      }),
      nitro({
        preset: "cloudflare-pages",
        prerender: {
          crawlLinks: false,
          routes,
        },
      }),
      tailwindcss(),
      tsconfigPaths(),
      viteReact(),
    ],
    server: {
      host: "0.0.0.0",
      port: 5000,
      strictPort: true,
      allowedHosts: true,
    },
  };
});
