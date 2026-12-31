#!/usr/bin/env node
/**
 * Takes the two pictures of each map that the front page shows, from the finished map in site/ and without the bars round it: the whole
 * board as one sees it on opening, `<name>/picture.webp`, and the room of its largest building, `<name>/inside.webp`.
 *
 *   node pictures.mjs              all that lie in site/
 *   node pictures.mjs requests     only those named
 *
 * It needs a browser, which the checkout of Live Documentation has with its tests (npx playwright install chromium). The pictures
 * are kept in this repository, so that the workflow needs none.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), tool = process.env.LIVE_DOCUMENTATION ?? path.join(here, ".."), { chromium } = await import(pathToFileURL(path.join(tool, "node_modules", "playwright", "index.mjs")).href);
const asked = process.argv.slice(2), names = JSON.parse(readFileSync(path.join(here, "examples.json"), "utf8")).flatMap(({ maps }) => maps).filter(({ name, page }) => !page && (!asked.length || asked.includes(name)) && existsSync(path.join(here, "site", `${name}.html`))).map(({ name }) => name);
const browser = await chromium.launch({ args: ["--use-gl=angle", "--enable-gpu", "--ignore-gpu-blocklist"] }), WIDE = 1080, HIGH = 675, SHARP = 1.2, /* The scene leaves so much free for its bars. */ BARS = 135;
for (const name of names) {
  const page = await browser.newPage({ viewport: { width: WIDE, height: HIGH + BARS }, deviceScaleFactor: SHARP });
  await page.goto(pathToFileURL(path.join(here, "site", `${name}.html`)).href); await page.addStyleTag({ content: ".frame-header, .perspective-controls, .history-scrubber, .local-help-btn, #name-line, .pin-tray { display: none !important } body { --history-room: 0px !important }" });
  await page.waitForFunction(() => document.body.classList.contains("scene-on"), undefined, { timeout: 180_000 }); await page.waitForTimeout(1500); await page.evaluate(() => { const { fly, home } = window.__scene; fly(home()); }); await page.waitForTimeout(6000);
  const take = async (file) => {
    const png = (await page.screenshot({ type: "png", clip: { x: 0, y: 10, width: WIDE, height: HIGH } })).toString("base64");
    // The browser writes the small format itself.
    const webp = await page.evaluate(async ({ png, wide, high }) => { const image = new Image(); image.src = `data:image/png;base64,${png}`; await image.decode(); const canvas = document.createElement("canvas"); canvas.width = wide; canvas.height = high; canvas.getContext("2d").drawImage(image, 0, 0, wide, high); return canvas.toDataURL("image/webp", 0.86).split(",")[1]; }, { png, wide: WIDE * SHARP, high: HIGH * SHARP });
    mkdirSync(path.join(here, name), { recursive: true }); writeFileSync(path.join(here, name, file), Buffer.from(webp, "base64")); console.log(name, file, `${Math.round(webp.length * 0.75 / 1024)} KB`);
  };
  await take("picture.webp");
  // Its tests, its tools and what it only carries along are not what it is.
  await page.evaluate(() => { const { systems, fly, around } = window.__scene, own = systems.filter(({ root }) => root), what = own.filter(({ kind }) => !/^(?:tests|tools|docs|copy|data)$/u.test(kind ?? "")); fly(around((what.length ? what : own).sort((a, b) => b.root.count - a.root.count)[0])); });
  await page.waitForTimeout(7500); await take("inside.webp"); await page.close();
}
await browser.close();
