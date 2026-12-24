// node artifact.mjs: writes dist-artifact/, the preview as a claude.ai Artifact for people without the repo.
// Same pages as dist/, with relative paths because an Artifact is not served from the root.
import fs from "node:fs";
import path from "node:path";

process.env.GP_OUT = "dist-artifact";
await import("./build.mjs");
const OUT = path.join(import.meta.dirname, "dist-artifact");
// Not part of the review: the page list, the component page and the share images.
for (const rel of ["design-system", "design-system.html", ...fs.readdirSync(OUT).map((p) => `${p}/assets/og`)]) fs.rmSync(path.join(OUT, rel), { recursive: true, force: true });
for (const rel of fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith(".html"))) {
  const file = path.join(OUT, rel), up = "../".repeat(rel.split(path.sep).length - 1);
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(/(["(,] ?)\/(?=[\w-]+\/(?:assets|fonts|brands)\/|shared\/)/g, `$1${up}`));
}
const swap = (text, from, to) => { if (!text.includes(from)) throw new Error(`preview/index.html: "${from}" not found`); return text.replace(from, to); };
let page = fs.readFileSync(path.join(OUT, "preview.html"), "utf8");
page = swap(page, "</title>", `</title>\n<meta name="claude:search" content="Review page for the Great Ponton landing page designs. Pick a page and a brand, then look at it on a phone, a tablet, a desktop or side by side. Clickable HTML prototypes, not screenshots.">`);
page = swap(page, "`/${slug}/${brand}/${route}`", "`${slug}/${brand}/${route}.html`");
page = swap(page, '/*VIEW*/"all"', '"full"');
page = swap(page, '  <a id="open" target="_blank" rel="noopener">Open page</a>\n', "");
page = swap(page, '  $("open").href = url;\n', "");
fs.writeFileSync(path.join(OUT, "index.html"), page);
fs.rmSync(path.join(OUT, "preview.html"));
const left = fs.readdirSync(OUT, { recursive: true }).filter((f) => /\.(html|css)$/.test(f)).flatMap((f) => [...fs.readFileSync(path.join(OUT, f), "utf8").matchAll(/(?:src|srcset|href)="\/[^"]*"|url\(["']?\/[^)]*\)/g)].map((m) => `${f}: ${m[0]}`));
if (left.length) console.warn(`Absolute paths left:\n  ${left.slice(0, 20).join("\n  ")}`);
console.log(`dist-artifact: ${fs.readdirSync(OUT, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).length} files`);
