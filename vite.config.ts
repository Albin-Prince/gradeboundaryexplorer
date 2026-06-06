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
  // This text-replaces the broken import object globally during compilation
  define: {
    "AsyncLocalStorage": "class { disable() {}; enable() {}; enterWith() {}; run(s, cb) { return cb(); }; value() {} }"
  },
  build: {
    rollupOptions: {
      // Tells Rollup to stop freaking out about this module entirely
      external: ["node:async_hooks"],
    }
  }
});
