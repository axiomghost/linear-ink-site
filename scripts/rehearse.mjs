import { build } from "astro";
import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";

// Stage the test post and its three AI sketches in an ignored directory.
const studio = resolve(process.argv[2] || "../artist-studio");
const slug = "test-post";
const folder = "src/entries/preview/" + slug;
await mkdir(folder, { recursive: true });
await copyFile(
  resolve(studio, "writing/content/log/" + slug + ".md"),
  folder + "/index.md",
);
const images = {
  "boat.png": "05/study-3.png",
  "wheat.png": "02/wheat.png",
  "ribbon.png": "02/silk-turn.png",
};
for (const [file, source] of Object.entries(images)) {
  await copyFile(resolve(studio, "studio", source), folder + "/" + file);
}
process.env.STUDIO_PREVIEW = "1";
await build({});
execFileSync(process.execPath, ["tests/site.mjs"], { stdio: "inherit" });
