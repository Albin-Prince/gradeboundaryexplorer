import { defineConfig } from "@tanstack/react-start/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  // Directs TanStack Router to look inside your /src directory for files
  tsr: {
    appDirectory: "src",
  },
  // Optimizes compilation output targets for deployment
  server: {
    preset: "cloudflare-pages",
  },
  vite: {
    plugins: [
      tsconfigPaths({
        projects: ["./tsconfig.json"],
      }),
    ],
    resolve: {
      alias: {
        "@": "/src",
      },
    },
  },
});
