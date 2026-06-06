import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import pkg from "@lovable.dev/vite-tanstack-config";

// Safety fallback extraction for CommonJS execution environments
const lovableTanStackConfig = (pkg as any).lovableTanStackConfig || pkg;

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    ...(typeof lovableTanStackConfig === "function" ? [lovableTanStackConfig()] : []),
  ],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
