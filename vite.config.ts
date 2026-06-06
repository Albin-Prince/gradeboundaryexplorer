import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import pkg from "@lovable.dev/vite-tanstack-config";

// Destructure the plugin from the default export package as requested by the bundler
const { lovableTanStackConfig } = pkg;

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
