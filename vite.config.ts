import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: false,
    open: false,
  },
  build: {
    target: "es2022",
    cssCodeSplit: true,
    sourcemap: false,
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        recharge: resolve(import.meta.dirname, "recharge/index.html"),
      },
    },
  },
});
