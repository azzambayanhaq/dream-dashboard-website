import { chromium } from "playwright";
import assert from "node:assert/strict";
import { releaseInfo, releases } from "./release.mjs";
import { readFile } from "node:fs/promises";
import { preview } from "vite";
const release = releaseInfo(JSON.parse(await readFile("release.json", "utf8")));
const fixture = { version: "1.2.3", bytes: 100, hash: "a".repeat(64) };
assert.equal(
  releaseInfo(fixture).url,
  releases + "/download/v1.2.3/Dream-Dashboard-1.2.3-x64-setup.exe",
);
assert.throws(() => releaseInfo({ ...fixture, version: "../bad" }));
assert.throws(() => releaseInfo({ ...fixture, hash: "" }));
const server = await preview({
  configFile: "vite.config.ts",
  preview: { host: "127.0.0.1", port: 4191, strictPort: true },
});
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || "msedge",
  });
  for (const width of [1440, 390, 768, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e));
    page.on("request", (r) => {
      if (!r.url().startsWith("http://127.0.0.1:4191/")) errors.push(r.url());
    });
    await page.goto("http://127.0.0.1:4191/");
    await page.locator(".frame img").waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (process.env.SITE_SHOTS)
      await page.screenshot({ path: ".tools/site" + width + ".png" });

    for (const name of ["Masuk", "Buka Web App"]) {
      const link = page.getByRole("link", { name, exact: true });
      assert(await link.isVisible());
      assert.equal(
        await link.getAttribute("href"),
        process.env.PUBLIC_APP_URL || "https://dreamapp.nicedream.my.id",
      );
    }
    for (const link of await page.locator(".primary").all())
      assert.equal(await link.getAttribute("href"), release.url);
    async function visit(id) {
      const mobile = width <= 1200 && (id !== "unduh" || width <= 680);
      if (mobile) await page.locator(".menu").click();
      const selector = id === "unduh" && !mobile ? ".actions" : "nav";
      await page.locator(selector + ' a[href="/' + id + '"]').click();
      await page.locator("#" + id).waitFor();
      assert.equal(await page.locator("main section").count(), 1);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    await visit("fitur");
    await visit("panduan");
    await visit("unduh");
    assert.equal(
      await page.locator(".primary").getAttribute("href"),
      release.url,
    );
    if (release.version) {
      assert.equal(await page.locator("code").textContent(), release.hash);
      assert.equal(
        await page.locator("#unduh details a").getAttribute("href"),
        release.checksum,
      );
    } else {
      assert.equal(await page.locator("a[href$='.exe']").count(), 0);
      assert.match(await page.locator("#unduh").innerText(), /belum tersedia/);
    }
    await visit("pratinjau");
    for (const button of await page.locator(".tabs button").all()) {
      await button.click();
      await page.locator(".frame img").evaluate((img) => img.decode());
      assert.equal(await button.getAttribute("aria-pressed"), "true");
    }
    await visit("faq");
    await page.locator("#faq summary").first().click();
    assert(await page.locator("#faq p").first().isVisible());
    for (const id of ["privasi", "pembaruan"]) {
      await page.locator('footer a[href="/' + id + '"]').click();
      await page.locator("#" + id).waitFor();
    }
    await page.goto("http://127.0.0.1:4191/#fitur");
    await page.locator("#fitur").waitFor();
    await page.locator(".language").click();
    await page.locator(".theme").click();
    assert.equal(await page.locator("h1").innerText(), "Your day in one place");
    await page.locator("header .brand").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    if (process.env.SITE_SHOTS)
      await page.screenshot({ path: ".tools/dark" + width + ".png" });
    for (const id of [
      "pratinjau",
      "panduan",
      "faq",
      "unduh",
      "privasi",
      "pembaruan",
    ]) {
      await page.goto("http://127.0.0.1:4191/" + id);
      await page.locator("h1").waitFor();
      assert.equal(await page.locator("html").getAttribute("lang"), "en");
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        id,
      );
    }
    await page.locator(".language").click();
    await page.locator(".theme").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "id");
    assert.equal(
      await page.locator("html").getAttribute("data-theme"),
      "light",
    );
    assert.deepEqual(errors, []);
    await page.close();
    console.log(width, "OK");
  }
} finally {
  await browser?.close();
  await server.close();
}
