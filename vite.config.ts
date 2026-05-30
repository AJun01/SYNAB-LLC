import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// Standalone build. Server reads process.env.PORT (never hardcode a port).
// BASE_URL defaults to "/" but can be overridden via VITE_BASE for sub-path hosting.
export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  server: {
    host: true,
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
  },
  preview: {
    host: true,
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
  },
});
