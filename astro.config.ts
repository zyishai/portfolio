import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { externalLinks } from "./src/external-links";
import { nodeShims } from "./src/game/node-shims";

export default defineConfig({
  site: "https://www.yishaizehavi.com",
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
  vite: {
    plugins: [nodeShims()],
    optimizeDeps: {
      rolldownOptions: { plugins: [nodeShims()] },
    },
  },
});
