// node build.mjs: writes every project, brand and page into dist/. No dependencies.
// URL: /<project>/<brand>/<page>. A folder in projects/ with a project.mjs is picked up on its own.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { BRANDS } from "./shared/brands/index.mjs";
import { check } from "./check.mjs";

const ROOT = import.meta.dirname, DIST = path.join(ROOT, "dist");
const write = (rel, text) => {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};

check();
fs.rmSync(DIST, { recursive: true, force: true });
const manifest = [];
for (const slug of fs.readdirSync(path.join(ROOT, "projects")).sort()) {
  const dir = path.join(ROOT, "projects", slug), entry = path.join(dir, "project.mjs");
  if (!fs.existsSync(entry)) continue;
  const project = await import(pathToFileURL(entry));
  const brands = project.brands.map((b) => {
    if (!BRANDS[b]) throw new Error(`${slug}: unknown brand "${b}"`);
    return BRANDS[b];
  });
  for (const brand of brands) for (const page of project.pages) write(`${slug}/${brand.slug}${page.route}.html`, project.render(page.id, brand));
  fs.cpSync(path.join(dir, "assets"), path.join(DIST, slug, "assets"), { recursive: true });
  manifest.push({ slug, title: project.title, brands: brands.map(({ slug, name }) => ({ slug, name })), pages: project.pages.map(({ route, label }) => ({ route, label })) });
  console.log(`${slug}: ${brands.length} brands x ${project.pages.length} pages`);
}
fs.cpSync(path.join(ROOT, "shared"), path.join(DIST, "shared"), { recursive: true, filter: (f) => !/\.(mjs|md)$/.test(f) });
write("preview.html", fs.readFileSync(path.join(ROOT, "preview/index.html"), "utf8").replace("/*MANIFEST*/[]", JSON.stringify(manifest)));
write("index.html", `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Great Ponton Projects</title>
<style>body{margin:0;padding:48px 24px;font:500 16px/24px system-ui,sans-serif;color:#1d2c43}main{max-width:640px;margin:0 auto}h1{font-size:28px;line-height:36px}h2{margin-top:40px;font-size:20px}table{width:100%;border-collapse:collapse}th,td{padding:10px 12px 10px 0;border-bottom:1px solid #e3e3e4;text-align:left}td a{margin-right:16px}a{color:#0f73db}</style>
<main>
<h1>Great Ponton Projects</h1>
<p><a href="/preview">Compare widths and brands</a></p>
${manifest.map((p) => `<h2>${p.title}</h2>
<table>${p.brands.map((b) => `<tr><th scope="row">${b.name}</th><td>${p.pages.map((x) => `<a href="/${p.slug}/${b.slug}${x.route}">${x.label}</a>`).join("")}</td></tr>`).join("")}</table>`).join("\n")}
</main>
</html>
`);
