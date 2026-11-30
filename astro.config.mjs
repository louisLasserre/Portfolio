import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  server: { port: 3100, host: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
