import assert from "node:assert/strict";
import { artist } from "../src/scenes.js";
import { preview } from "astro";
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
const rehearsal = process.env.STUDIO_PREVIEW === "1";
const dir = rehearsal ? "test-output/site" : "dist";
const slug = "test-post";
const article = "stories/" + slug + "/";
const base = rehearsal ? "/linear-ink-site/" : "/";
const out = "test-output";
mkdirSync(out, { recursive: true });
const server = await preview({ server: { host: "127.0.0.1", port: 4343 } });
const url = "http://127.0.0.1:" + server.port + base;
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const errors = [];
  for (const [width, height] of [
    [1440, 900],
    [375, 812],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: width === 375 ? "reduce" : "no-preference",
      hasTouch: width === 375,
    });
    page.setDefaultTimeout(7500);
    page.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url() + " " + r.status());
    });
    const response = await page.goto(url);
    assert.equal(response.status(), 200);
    assert.equal(await page.textContent("h1.nm span"), artist);
    assert.match(await page.textContent("p.st"), /^I’m teaching an AI to draw in Krita\./);
    await page.waitForSelector("#load.done", { state: "attached" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1400);
    await page.screenshot({ path: out + "/home-" + width + ".png" });
    await page.click("#dirB");
    await page.click('#dir [data-go="2"]');
    await page.waitForSelector("#right .h");
    await page.waitForTimeout(850);
    assert.match(await page.innerText("#right"), /One curve/);
    const link = page.locator('#right a[href$="' + article + '"]');
    if (
      rehearsal ||
      existsSync("src/entries/published/" + slug + "/index.md")
    ) {
      assert.equal(await link.count(), 1);
      await link.click();
      await page.waitForURL(url + article);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.textContent("h1"), "Test post");
      assert.equal(
        await page.locator("[name=robots]").count(),
        rehearsal ? 1 : 0,
      );
      assert.match(
        await page.textContent(".byline"),
        /Written and compiled by AI for a publishing test/,
      );
      if (!rehearsal)
        assert.equal(
          await page.locator("link[rel=canonical]").getAttribute("href"),
          "https://linjarink.se/" + article,
        );
      assert.equal(await page.locator(".switch button").count(), 3);
      await page.screenshot({
        path: out + "/post-" + width + ".png",
        fullPage: true,
      });
      for (const i of [0, 1, 2]) {
        await page.locator(".switch button").nth(i).click();
        const img = page.locator(".paper a:visible img");
        assert.equal(await img.count(), 1);
        assert.equal(
          await img.evaluate((im) => im.naturalWidth),
          [820, 760, 790][i],
        );
        assert.equal(
          await img.getAttribute("alt"),
          await page.textContent("#caption"),
        );
        const file = await img.getAttribute("src");
        assert.deepEqual(
          readFileSync(resolve(dir, article, file)),
          readFileSync(
            resolve(
              "src/entries",
              rehearsal ? "preview" : "published",
              slug,
              file,
            ),
          ),
        );
      }
      await page.locator("article button").filter({ hasText: "Boat" }).click();
      assert.equal(
        await page.locator(".switch [aria-pressed=true]").textContent(),
        "Boat",
      );
      assert.equal(
        await page.locator("meta[name=author]").getAttribute("content"),
        "AI",
      );
      assert(!(await page.content()).includes(artist));
      await page.reload();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      await page.click("header a:last-child");
      await page.waitForSelector("#right .h");
    } else {
      assert.equal(await link.count(), 0);
      assert(!existsSync(resolve(dir, article)));
      assert(!readFileSync(dir + "/index.html", "utf8").includes(slug));
    }
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await page.close();
    console.log(width + "px passed");
  }
  assert.deepEqual(errors, []);
  console.log(rehearsal ? "Rehearsal passed" : "Release build passed");
} finally {
  await browser?.close();
  await server.stop();
}
