import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://louislasserre.fr",
  integrations: [sitemap()],
  server: { port: 3100, host: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
