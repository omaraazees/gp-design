// node serve.mjs [port]: local preview with the same clean URLs as Vercel. Also reachable from a phone on the same Wi-Fi.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import os from "node:os";
const ROOT = path.join(import.meta.dirname, "public"), PORT = Number(process.argv[2] || 4810);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".otf": "font/otf" };
http.createServer((req, res) => {
  let rel; try { rel = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { return res.writeHead(400).end(); }
  if (rel === "/") rel = "/index";
  const base = path.join(ROOT, rel);
  const file = [base, base + ".html"].find((f) => f.startsWith(ROOT + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) return res.writeHead(404).end("Not found");
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => {
  console.log(`http://localhost:${PORT}/`);
  for (const n of Object.values(os.networkInterfaces()).flat()) if (n.family === "IPv4" && !n.internal) console.log(`Phone: http://${n.address}:${PORT}/`);
});
