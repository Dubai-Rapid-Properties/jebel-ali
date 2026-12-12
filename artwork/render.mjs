// Renders artwork/price-reduced.html to PNG + JPG (Instagram post 1080x1350, story 1080x1920).
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // run with NODE_PATH pointing at a global playwright if it is not installed locally
import { fileURLToPath } from "node:url";
const dir = fileURLToPath(new URL(".", import.meta.url));
const browser = await chromium.launch();
for (const [f, h] of [["post", 1350], ["story", 1920]]) {
  const page = await browser.newPage({ viewport: { width: 1080, height: h } });
  await page.goto(`file://${dir}price-reduced.html?f=${f}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${dir}wave-crest-price-reduced-${f}.jpg`, type: "jpeg", quality: 92 });
  await page.close();
}
await browser.close();
