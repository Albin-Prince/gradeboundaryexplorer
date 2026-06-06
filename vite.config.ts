import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import configPkg from "@lovable.dev/vite-tanstack-config";

// Extract the configuration plugin safely using index bracket notation
const lovableTanStackConfig = (configPkg as any).lovableTanStackConfig;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    ...(typeof lovableTanStackConfig === 'function' ? [lovableTanStackConfig()] : [])
  ],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
