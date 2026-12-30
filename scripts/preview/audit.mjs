// Usage: node scripts/preview/audit.mjs s/<slug>/ [t/<template>/ ...]  Independent rule check: one browser, all pages, six widths.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "../..");
const targets = process.argv.slice(2);
const b = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--enable-unsafe-swiftshader", "--hide-scrollbars"],
});
const one = async t => {
  const out = [],
    [k, n] = t.split("/"),
    dir = path.join(ROOT, k === "t" ? "templates" : "sites", n);
  const files = fs
    .readdirSync(dir, { recursive: true })
    .map(String)
    .filter(f => /\.(html|css|js)$/.test(f));
  const read = f => fs.readFileSync(path.join(dir, f), "utf8");
  const html = read("index.html");
  for (const [name, re] of [
    ["noindex", /noindex/],
    ["badge", /preview-badge\.js/],
    ["view", /preview\.js/],
    ["footer slot", /data-yt-preview/],
  ])
    if (!re.test(html)) out.push("MISSING " + name);
  if (k === "s" && /__[A-Z_]+__/.test(html)) out.push("placeholder left");
  if (!/noindex/.test(read("panel.html"))) out.push("panel without noindex");
  for (const f of files) {
    const s = read(f);
    if (/[·•]/.test(s)) out.push(`middle dot in ${f}: ` + s.match(/.{0,30}[·•].{0,30}/)[0]);
    if (/fonts\.googleapis[^"']*(Inter|Playfair|Fraunces|Cormorant|Instrument|Space\+Grotesk|DM\+Serif|Marcellus)/.test(s))
      out.push("slop font in " + f);
    if (/eyebrow|kicker|overline/i.test(s)) out.push("eyebrow-like name in " + f);
  }
  if (k === "s") for (const f of ["config.js"]) if (/^\s*\/\//m.test(read(f))) out.push("comment in public config");
  const page = await b.newPage();
  const log = new Set();
  page.on("pageerror", e => log.add("pageerror " + String(e).slice(0, 160)));
  page.on("console", m => m.type() === "error" && log.add("console " + m.text().slice(0, 140)));
  page.on("response", r => r.status() >= 400 && log.add(r.status() + " " + r.url()));
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto("http://127.0.0.1:4317/" + t, { waitUntil: "load", timeout: 25000 });
  await page.evaluate(() => document.fonts.ready.then(() => 1));
  for (const w of [360, 390, 768, 1000, 1440, 1920]) {
    await page.setViewport({ width: w, height: w < 700 ? 780 : 900, isMobile: w < 700, hasTouch: w < 700 });
    await new Promise(r => setTimeout(r, 350));
    const r = await page.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const vis = e => {
        const r = e.getBoundingClientRect(),
          c = getComputedStyle(e);
        return r.width > 1 && r.height > 1 && c.visibility !== "hidden" && c.opacity !== "0";
      };
      const cut = [...document.querySelectorAll("button,label,h1,h2,h3,a,dt,dd,th,td,span,p")]
        .filter(
          e =>
            vis(e) &&
            e.children.length === 0 &&
            e.scrollWidth > e.clientWidth + 2 &&
            getComputedStyle(e).overflow !== "visible" &&
            getComputedStyle(e).display !== "inline",
        )
        .slice(0, 4)
        .map(e => e.textContent.trim().slice(0, 30));
      const h1 = document.querySelector("h1")?.getBoundingClientRect();
      const act = [...document.querySelectorAll("a,button")]
        .filter(vis)
        .map(e => [e.getBoundingClientRect(), e.textContent.trim().slice(0, 28)])
        .filter(([r]) => r.bottom + scrollY < innerHeight && r.height >= 40)
        .map(x => x[1])
        .filter(Boolean)
        .slice(0, 5);
      const tiny = [...document.querySelectorAll("body *")]
        .filter(e => vis(e) && e.children.length === 0 && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 12)
        .slice(0, 4)
        .map(e => e.textContent.trim().slice(0, 20));
      const upper = [...document.querySelectorAll("body *")]
        .filter(
          e =>
            vis(e) &&
            e.children.length === 0 &&
            e.textContent.trim().length > 2 &&
            getComputedStyle(e).textTransform === "uppercase",
        )
        .slice(0, 4)
        .map(e => e.textContent.trim().slice(0, 24));
      const italics = [...document.querySelectorAll("h1,h2,h3,em,i")].filter(
        e => vis(e) && getComputedStyle(e).fontStyle === "italic",
      ).length;
      const fonts = [
        ...new Set([...document.querySelectorAll("body *")].filter(vis).map(e => getComputedStyle(e).fontFamily.split(",")[0])),
      ];
      const broken = [...document.images].filter(i => i.complete && !i.naturalWidth && i.getAttribute("src")).map(i => i.src);
      return {
        over: document.documentElement.scrollWidth - W,
        cut,
        h1: h1 && Math.round(h1.top + scrollY),
        act,
        tiny,
        upper,
        italics,
        fonts,
        broken,
        H: document.documentElement.scrollHeight,
      };
    });
    if (r.over > 0) out.push(`${w}: overflow ${r.over}px`);
    if (r.cut.length) out.push(`${w}: cut ${JSON.stringify(r.cut)}`);
    if (r.broken.length) out.push(`${w}: broken ${r.broken}`);
    if (w === 390)
      out.push(
        `390: height ${r.H}, h1 at ${r.h1}, first-screen actions ${JSON.stringify(r.act)}, fonts ${r.fonts.join("|")}${r.tiny.length ? ", tiny " + JSON.stringify(r.tiny) : ""}${r.upper.length ? ", UPPER " + JSON.stringify(r.upper) : ""}${r.italics ? ", italics " + r.italics : ""}`,
      );
  }
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto("http://127.0.0.1:4317/" + t + "panel", { waitUntil: "load", timeout: 25000 }).catch(e => log.add(String(e)));
  const p = await page.evaluate(() => ({
    t: document.body.innerText.slice(0, 160).replace(/\n+/g, " / "),
    over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }));
  out.push(`panel: ${p.t}${p.over > 0 ? " OVERFLOW" : ""}`);
  await page.close();
  console.log(`\n# ${t}\n` + [...out, ...log].join("\n"));
};
try {
  const q = [...targets];
  await Promise.all(
    [1, 2, 3].map(async () => {
      while (q.length) {
        const t = q.shift();
        await one(t).catch(e => console.log("\n# " + t + " FAILED " + e.message));
      }
    }),
  );
} finally {
  await b.close();
}
