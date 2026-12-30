// Local stand-in for vercel.json: /_shared, /_t/<t>/media, /t/<template>/ (config.js <- config.example.js), /s/<slug>/
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "../..");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".mp4": "video/mp4",
  ".glb": "model/gltf-binary",
  ".woff2": "font/woff2",
};
http
  .createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let m, f;
    if ((m = p.match(/^\/_t\/([^/]+)\/media\/(.+)$/))) f = `templates/${m[1]}/media/${m[2]}`;
    else if (p.startsWith("/_shared/")) f = p.slice(1);
    else if ((m = p.match(/^\/t\/([^/]+)\/(.*)$/)))
      f = `templates/${m[1]}/${m[2] === "config.js" ? "config.example.js" : m[2] || "index.html"}`;
    else if ((m = p.match(/^\/s\/([^/]+)\/(.*)$/))) f = `sites/${m[1]}/${m[2] || "index.html"}`;
    else if (/^\/[ts]\/[^/]+$/.test(p)) {
      res.writeHead(302, { Location: p + "/" });
      return res.end();
    }
    let abs = f && path.join(ROOT, f);
    if (abs && !path.extname(abs) && fs.existsSync(abs + ".html")) abs += ".html";
    if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      res.writeHead(404);
      return res.end("404");
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(abs)] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(abs).pipe(res);
  })
  .listen(4317, "127.0.0.1", () => console.log("http://127.0.0.1:4317"));
