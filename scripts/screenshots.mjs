// Saca capturas del sitio en celular y escritorio con Puppeteer.
// Uso: npm run dev (o npm start) y en otra terminal: npm run shots [url]
import puppeteer from "puppeteer";
import { mkdir } from "node:fs/promises";

const url = process.argv[2] ?? "http://localhost:3000";
const views = [
  { name: "mobile", width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  { name: "desktop", width: 1440, height: 900, deviceScaleFactor: 1 },
];

await mkdir("screenshots", { recursive: true });
const browser = await puppeteer.launch();
try {
  for (const v of views) {
    const page = await browser.newPage();
    await page.setViewport(v);
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    await page.screenshot({ path: `screenshots/${v.name}-hero.png` });
    await page.screenshot({ path: `screenshots/${v.name}-full.png`, fullPage: true });
    console.log(`${v.name}: ok${overflow ? " ⚠ scroll horizontal" : ""}`);
    await page.close();
  }
} finally {
  await browser.close();
}
