import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

// Using a standard dynamic require bypasses the ESM named export restriction entirely
const lovableTanStackConfig = require("@lovable.dev/vite-tanstack-config").lovableTanStackConfig;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    lovableTanStackConfig()
  ],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
