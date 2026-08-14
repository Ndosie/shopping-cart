import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  globals: true,
  test: {
    environment: "jsdom",
  },
  setupFiles: ".tests/setup.js",
});
