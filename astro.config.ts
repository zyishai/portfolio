import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";
import { externalLinks } from "./src/external-links";

export default defineConfig({
  site: "https://www.yishaizehavi.com",
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
});
