import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(() => {
  return {
    plugins: [
      tanstackStart({
        server: { entry: "server" },
      }),
      // Cloudflare Pages serves the SSR worker for every route; the worker
      // renders the HTML shell and the client entry hydrates it.
      nitro({ preset: "cloudflare-pages" }),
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
