// Revisión visual con Puppeteer en varios celulares y escritorio.
// Uso: npm run build && npm start   (en otra terminal)   npm run shots [url]
// Genera capturas en /screenshots y avisa de: scroll horizontal, botón principal fuera de pantalla,
// zonas táctiles chicas (< 44px). También simula fechas (después de la preventa / el día del evento).
import puppeteer from "puppeteer";
import { mkdir } from "node:fs/promises";

const url = process.argv[2] ?? "http://localhost:3000";

const devices = [
  { name: "360x640", width: 360, height: 640 }, // Android chico
  { name: "375x667", width: 375, height: 667 }, // iPhone SE
  { name: "390x844", width: 390, height: 844 }, // iPhone 13/14
  { name: "430x932", width: 430, height: 932 }, // iPhone Pro Max
  { name: "768x1024", width: 768, height: 1024 }, // tablet
  { name: "1440x900", width: 1440, height: 900, desktop: true },
];

// Fechas simuladas (hora Argentina) — null = la hora real
const scenarios = [
  { name: "hoy", at: null },
  { name: "post-preventa", at: "2026-12-14T10:00:00-03:00" },
];

function fakeClock(iso) {
  const offset = Date.parse(iso) - Date.now();
  return `(() => {
    const RealDate = Date, off = ${offset};
    class FakeDate extends RealDate {
      constructor(...a) { a.length ? super(...a) : super(RealDate.now() + off); }
      static now() { return RealDate.now() + off; }
    }
    globalThis.Date = FakeDate;
  })();`;
}

await mkdir("screenshots", { recursive: true });
const browser = await puppeteer.launch();
let problems = 0;

try {
  for (const sc of scenarios) {
    for (const d of devices) {
      const page = await browser.newPage();
      await page.setViewport({
        width: d.width,
        height: d.height,
        deviceScaleFactor: d.desktop ? 1 : 2,
        isMobile: !d.desktop,
        hasTouch: !d.desktop,
      });
      if (sc.at) await page.evaluateOnNewDocument(fakeClock(sc.at));
      await page.goto(url, { waitUntil: "networkidle0" });
      await page.evaluate(() => document.fonts.ready);
      await new Promise((r) => setTimeout(r, 1200)); // deja correr el contador

      const report = await page.evaluate(() => {
        const out = [];
        if (document.documentElement.scrollWidth > innerWidth) {
          const wide = [...document.querySelectorAll("body *")]
            .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
            .slice(0, 3)
            .map((el) => el.className || el.tagName);
          out.push(`scroll horizontal (${document.documentElement.scrollWidth}px) por: ${wide.join(", ")}`);
        }
        const bar = document.querySelector(".sticky").getBoundingClientRect();
        if (bar.bottom > innerHeight + 1 || bar.top >= innerHeight) out.push("la barra fija no está visible");
        const cta = document.querySelector("#cta-hero .buy").getBoundingClientRect();
        if (cta.bottom > bar.top) out.push(`la barra fija tapa el botón del hero (${Math.round(cta.bottom)} > ${Math.round(bar.top)})`);
        const maps = [...document.querySelectorAll('a[href*="google.com/maps"]')];
        const badMaps = maps.filter((a) => !a.href.includes("/maps/dir/?api=1&destination="));
        if (!maps.length || badMaps.length) out.push(`links de "Cómo llegar" sin recorrido: ${badMaps.length}`);
        const small = [...document.querySelectorAll("a, summary, button")]
          .filter((el) => !el.closest("p, .q p, footer"))
          .map((el) => [el, el.getBoundingClientRect()])
          .filter(([, r]) => r.width && (r.height < 44 || r.width < 44))
          .map(([el, r]) => `${(el.textContent || "").trim().slice(0, 24)} ${Math.round(r.width)}x${Math.round(r.height)}`);
        if (small.length) out.push(`zonas táctiles chicas: ${small.join(" | ")}`);
        return {
          out,
          price: document.querySelector(".tier.now .p")?.textContent,
          presaleShown: !!document.querySelector(".tier.later"),
          countdown: document.querySelector("#cta-hero .cd-label")?.textContent,
        };
      });

      const tag = `${sc.name}/${d.name}`;
      await page.screenshot({ path: `screenshots/${sc.name}-${d.name}-hero.png` });
      // A mitad de página: se ve la barra fija como la ve el usuario
      await page.evaluate(() => document.getElementById("entrada").scrollIntoView({ behavior: "instant" }));
      await new Promise((r) => setTimeout(r, 600));
      await page.screenshot({ path: `screenshots/${sc.name}-${d.name}-mid.png` });
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      if (sc.name === "hoy" || d.name === "390x844") {
        await page.screenshot({ path: `screenshots/${sc.name}-${d.name}-full.png`, fullPage: true });
      }
      console.log(
        `${tag.padEnd(24)} precio=${report.price} preventa=${report.presaleShown ? "sí" : "no"} · "${report.countdown}"`
      );
      for (const p of report.out) {
        problems++;
        console.log(`   ⚠ ${p}`);
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log(problems ? `\n${problems} aviso(s)` : "\nSin problemas");
