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
      // Intercepts the framework's server hook import and neutralizes it for the browser
      "node:async_hooks": "unenv/runtime/mock/empty",
    },
  },
  build: {
    rollupOptions: {
      // Prevents bundling errors if any other server-only Node modules are referenced deep in TanStack
      external: [],
    }
  }
});
