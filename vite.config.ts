import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths()
  ],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  // This explicitly forces Vite to drop the server bundling environment steps
  ssr: {
    noExternal: true,
  },
  build: {
    ssr: false, // Forces a strict static client build
    rollupOptions: {
      external: ["node:async_hooks"],
    }
  }
});
