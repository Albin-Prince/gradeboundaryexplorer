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
  // Replaces the variable token globally with a safe object literal string string structure
  define: {
    "AsyncLocalStorage": "Object"
  },
  build: {
    rollupOptions: {
      // Directs Rollup to completely drop external lookup bindings for node modules
      external: ["node:async_hooks"],
    }
  }
});
