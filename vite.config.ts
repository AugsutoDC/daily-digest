import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serve em /daily-digest/ quando o repo se chama daily-digest.
const base = process.env.VITE_BASE || "/daily-digest/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: {
    host: "127.0.0.1",
    port: 3847,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 3847,
  },
});
