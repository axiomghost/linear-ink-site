import { defineConfig } from "astro/config";
export default defineConfig({
  outDir: process.env.STUDIO_PREVIEW === "1" ? "./test-output/site" : "./dist",
  site: "https://linjarink.se",
  base: process.env.STUDIO_PREVIEW === "1" ? "/linear-ink-site/" : "/",
  trailingSlash: "always",
});
