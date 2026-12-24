// node build.mjs: writes every project, brand and page into dist/. No dependencies.
// URL: /<project>/<brand>/<page>. A folder in projects/ with a project.mjs is picked up on its own.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { BRANDS } from "./shared/brands/index.mjs";
import { check } from "./check.mjs";
import { COMPONENTS } from "./sync.mjs";

// Built in its own folder and swapped in at the end, so two builds at once never mix.
const ROOT = import.meta.dirname, OUT = path.join(ROOT, "dist"), DIST = path.join(ROOT, `dist-${process.pid}`);
process.on("exit", () => fs.rmSync(DIST, { recursive: true, force: true }));
const write = (rel, text) => {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};

check();
const noFont = [500, 600, 700].some((w) => !fs.existsSync(path.join(ROOT, `shared/fonts/gilroy/gilroy-${w}.otf`)));
if (noFont) console.warn("WARNING: Gilroy is missing, so pages use another font and line breaks and heights will differ. See shared/fonts/README.md");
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
fs.cpSync(path.join(ROOT, "shared"), path.join(DIST, "shared"), { recursive: true, filter: (f) => !/(\.mjs|\.md|[\\/]\.git)$/.test(f) });
// Design system page: every component in its own frame, with the shared tokens.
const DSYS = path.join(ROOT, "design-system");
fs.cpSync(DSYS, path.join(DIST, "design-system"), { recursive: true, filter: (f) => !f.endsWith(".md") });
const card = (name) => {
  const html = fs.readFileSync(path.join(DSYS, "components", name, "preview.html"), "utf8");
  write(`design-system/components/${name}/preview.html`, html.replace(/<head>/i, `<head><meta charset="utf-8"><title>${name}</title><link rel="stylesheet" href="/shared/fonts/gilroy.css"><link rel="stylesheet" href="/shared/tokens.css"><link rel="stylesheet" href="/design-system/components.css">`));
  const height = Number(html.match(/@dsCard[^>]*height=(\d+)/)?.[1] || 240);
  return `<section id="${name}"><h3>${name}</h3><iframe src="/design-system/components/${name}/preview.html" title="${name}" loading="lazy" height="${height}" onload="this.height = Math.max(this.height, this.contentDocument.documentElement.scrollHeight + 2)"></iframe></section>`;
};
write("design-system.html", `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design system - Great Ponton Projects</title>
<style>body{margin:0;padding:48px 24px;font:500 16px/24px system-ui,sans-serif;color:#1d2c43}main{max-width:1200px;margin:0 auto}h1{font-size:28px;line-height:36px}h2{margin:56px 0 0;font-size:22px}h3{margin:24px 0 8px;font-size:16px}nav{display:flex;flex-wrap:wrap;gap:4px 16px}a{color:#0f73db}iframe{display:block;width:100%;border:1px solid #e3e3e4;border-radius:2px;background:#fff}</style>
<main>
<h1>Design system</h1>
<nav aria-label="Components">${Object.values(COMPONENTS).flat().map((n) => `<a href="#${n}">${n}</a>`).join("")}</nav>
${Object.entries(COMPONENTS).map(([group, list]) => `<h2>${group}</h2>\n${list.map(card).join("\n")}`).join("\n")}
</main>
</html>
`);
write("preview.html", fs.readFileSync(path.join(ROOT, "preview/index.html"), "utf8").replace("/*MANIFEST*/[]", JSON.stringify(manifest))
  .replace("<!--FONT-->", noFont ? `<p class="warn" role="status">Gilroy is missing. Line breaks and heights differ from the design.</p>` : ""));
write("index.html", `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Great Ponton Projects</title>
<style>body{margin:0;padding:48px 24px;font:500 16px/24px system-ui,sans-serif;color:#1d2c43}main{max-width:640px;margin:0 auto}h1{font-size:28px;line-height:36px}h2{margin-top:40px;font-size:20px}table{width:100%;border-collapse:collapse}th,td{padding:10px 12px 10px 0;border-bottom:1px solid #e3e3e4;text-align:left}td a{margin-right:16px}a{color:#0f73db}</style>
<main>
<h1>Great Ponton Projects</h1>
<p><a href="/preview">Compare widths and brands</a> &nbsp; <a href="/design-system">Design system</a></p>
${manifest.map((p) => `<h2>${p.title}</h2>
<table>${p.brands.map((b) => `<tr><th scope="row">${b.name}</th><td>${p.pages.map((x) => `<a href="/${p.slug}/${b.slug}${x.route}">${x.label}</a>`).join("")}</td></tr>`).join("")}</table>`).join("\n")}
</main>
</html>
`);
for (let tries = 5; tries--;) {
  try { fs.rmSync(OUT, { recursive: true, force: true }); fs.renameSync(DIST, OUT); break; } catch (error) { if (!tries) throw error; }
}
