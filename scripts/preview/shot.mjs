// Usage: node scripts/preview/shot.mjs <path without leading slash, e.g. s/<slug>/> <outDir> [--m|--d] [--script file.js] [--max N]
// Screenshots a page in headless Chrome as viewport-high slices (mobile 390x844 and desktop 1440x900, in parallel) and
// prints console errors, failed requests, horizontal overflow and small tap targets.
// --script runs in the page before the slices (async function body); if it returns "stay", only the current viewport is shot.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
const [url, out, ...rest] = process.argv.slice(2);
const flag = n => {
  const i = rest.indexOf(n);
  return i < 0 ? null : rest[i + 1];
};
const script = flag("--script") && fs.readFileSync(flag("--script"), "utf8");
const max = Number(flag("--max") || 14);
const only = rest.includes("--m") ? ["m"] : rest.includes("--d") ? ["d"] : ["m", "d"];
fs.mkdirSync(out, { recursive: true });
const launch = () =>
  puppeteer.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
    args: ["--enable-unsafe-swiftshader", "--hide-scrollbars"],
  });
const VP = {
  m: { width: 390, height: 844, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true },
  d: { width: 1440, height: 900, deviceScaleFactor: 1 },
};
const browsers = [];
try {
  await Promise.all(
    only.map(async k => {
      const browser = await launch();
      browsers.push(browser);
      const page = await browser.newPage();
      await page.setViewport(VP[k]);
      const log = [];
      page.on("console", m => m.type() === "error" && log.push("console: " + m.text().slice(0, 200)));
      page.on("pageerror", e => log.push("pageerror: " + String(e).slice(0, 300)));
      page.on("response", r => r.status() >= 400 && log.push(`${r.status()} ${r.url()}`));
      let bytes = 0;
      page.on("response", async r => {
        bytes += Number(r.headers()["content-length"] || 0) || (await r.buffer().catch(() => "")).length;
      });
      await page.goto(new URL(url, "http://127.0.0.1:4317").href, { waitUntil: "load", timeout: 20000 });
      await page.evaluate(() => document.fonts.ready.then(() => 1));
      await new Promise(r => setTimeout(r, 700));
      const first = bytes;
      const res = script ? await page.evaluate(`(async()=>{${script}\n})()`) : null;
      if (script) {
        log.push("script -> " + JSON.stringify(res));
        await new Promise(r => setTimeout(r, 500));
      }
      const snap = n =>
        page.screenshot({ path: path.join(out, `${k}-${String(n).padStart(2, "0")}.jpg`), type: "jpeg", quality: 72 });
      let n = 0;
      if (res === "stay") await snap(n++);
      else {
        const H = await page.evaluate(() => document.documentElement.scrollHeight);
        const step = VP[k].height - 60;
        for (let y = 0; n < max; y += step) {
          await page.evaluate(v => scrollTo({ top: v, behavior: "instant" }), y);
          await new Promise(r => setTimeout(r, 450));
          await snap(n++);
          if (y + VP[k].height >= H) break;
        }
      }
      const info = await page.evaluate(() => {
        const W = document.documentElement.clientWidth;
        const wide = [...document.body.querySelectorAll("*")]
          .filter(e => {
            const r = e.getBoundingClientRect();
            return r.width && (r.right > W + 1 || r.left < -1) && getComputedStyle(e).position !== "fixed";
          })
          .slice(0, 6)
          .map(e => e.tagName + "." + e.className);
        const small = [...document.querySelectorAll("button,a,input,select")]
          .filter(e => {
            const r = e.getBoundingClientRect();
            return r.width && r.height && r.height < 36 && getComputedStyle(e).display !== "inline";
          })
          .slice(0, 8)
          .map(e => e.tagName + ":" + (e.textContent || e.name || "").trim().slice(0, 24));
        return {
          height: document.documentElement.scrollHeight,
          overflowX: document.documentElement.scrollWidth > W,
          maybeWide: wide,
          smallTargets: small,
        };
      });
      console.log(
        `[${k}] ${n} shots, first load ${(first / 1024).toFixed(0)} KB`,
        JSON.stringify(info),
        log.length ? "\n  " + [...new Set(log)].join("\n  ") : "",
      );
    }),
  );
} finally {
  await Promise.all(browsers.map(b => b.close()));
}
