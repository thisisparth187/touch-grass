import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5190,
    strictPort: true,
    proxy: { "/api": { target: "https://touch-grass-2-api.deployinn.com", ws: true } },
  },
});
