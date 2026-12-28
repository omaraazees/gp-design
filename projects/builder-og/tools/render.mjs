// Draws the share image of each brand from src/og.html into images/<brand>/og-image.jpg, 2400 x 1260 (1200 x 630 at 2x, sharp on retina screens).
// NODE_PATH=$(npm root -g) node projects/builder-og/tools/render.mjs [brand ...]   (needs Playwright, and Python with Pillow)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";

const ROOT = path.join(import.meta.dirname, "../../.."), OUT = path.join(import.meta.dirname, "../images"), only = process.argv.slice(2);
const { chromium } = createRequire(import.meta.url)(path.join(process.env.NODE_PATH ?? "", "playwright"));
const TYPE = { ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!fs.existsSync(file)) { if (!file.endsWith("favicon.ico")) console.error("missing:", req.url); return res.writeHead(404).end(); }
  res.writeHead(200, { "content-type": TYPE[path.extname(file)] ?? "application/octet-stream" }).end(fs.readFileSync(file));
}).listen(0);
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 4 });
page.on("pageerror", (e) => console.error(e.message));
await page.goto(`http://localhost:${server.address().port}/projects/builder-og/src/og.html`);
await page.waitForSelector("html[data-ready]");
for (const el of await page.locator(".og").all()) {
  const brand = await el.getAttribute("id");
  if (only.length && !only.includes(brand)) continue;
  const file = path.join(OUT, brand, "og-image.jpg");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // Drawn at twice the final size and scaled down, so the small text of the resume stays clean.
  const png = file.replace(/jpg$/, "png");
  await el.screenshot({ path: png });
  execFileSync("python3", ["-c", "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').resize((2400,1260),Image.LANCZOS).save(sys.argv[2],quality=88,subsampling=0,progressive=True,optimize=True)", png, file]);
  fs.rmSync(png);
  console.log(`${brand}: ${Math.round(fs.statSync(file).size / 1024)} KB`);
}
await browser.close(); server.close();
