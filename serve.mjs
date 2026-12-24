// node serve.mjs [port]: builds, serves dist/ with the same clean URLs as Vercel, and builds again when a source file changes.
// Also reachable from a phone on the same Wi-Fi.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import os from "node:os";
import { spawnSync } from "node:child_process";
const HERE = import.meta.dirname, ROOT = path.join(HERE, "dist"), PORT = Number(process.argv[2] || 4810);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".otf": "font/otf" };
const build = () => spawnSync(process.execPath, [path.join(HERE, "build.mjs")], { stdio: "inherit" });
build();
let timer;
for (const dir of ["projects", "shared", "preview", "design-system"]) fs.watch(path.join(HERE, dir), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(build, 80); });
// Pages link to each other with the address of the live site. Opened from here, those links stay on this machine.
const local = (rel, html) => {
  const [, project, brand] = rel.split("/");
  return html.replace(/(<a href=")https:\/\/[^/"]+(\/[^"]*)"/g, (all, start, to) => (fs.existsSync(path.join(ROOT, project, brand || "", `${to.split("#")[0]}.html`)) ? `${start}/${project}/${brand}${to}"` : all));
};
http.createServer((req, res) => {
  let rel; try { rel = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { return res.writeHead(400).end(); }
  if (rel === "/") rel = "/index";
  const base = path.join(ROOT, rel);
  const file = [base, base + ".html"].find((f) => f.startsWith(ROOT + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) return res.writeHead(404).end("Not found");
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
  if (file.endsWith(".html")) return res.end(local(rel, fs.readFileSync(file, "utf8")));
  fs.createReadStream(file).on("error", () => res.destroy()).pipe(res);
}).listen(PORT, () => {
  console.log(`http://localhost:${PORT}/`);
  for (const n of Object.values(os.networkInterfaces()).flat()) if (n.family === "IPv4" && !n.internal) console.log(`Phone: http://${n.address}:${PORT}/`);
});
