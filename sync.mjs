// node sync.mjs: copies the public part of the Great Ponton design system into this repo.
//   shared/tokens.css, shared/brands.css   design tokens and brand colors, used by every project
//   design-system/                         general components and icons, see /design-system
// This repo is public, so only what is listed here is copied. Font files and product screens never are.
// The full design system is the private submodule design-system-full/; set GP_DS to use another folder.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const HERE = import.meta.dirname;
const DS = process.env.GP_DS || path.join(HERE, "design-system-full/design-system");
const NOTE = "/* Copied from the Great Ponton design system by sync.mjs. Do not edit here. */\n";

export const COMPONENTS = {
  Actions: ["Button", "TextLink"],
  Forms: ["InputField", "Select", "RichTextEditor", "Checkbox", "Toggle", "SkillLevel", "ColorSwatches", "DetailChips", "Slider"],
  Feedback: ["Badge", "Banner", "HelperText", "ProgressBar", "SaveStatus", "Tooltip"],
  Layout: ["PageTitle", "SectionHeader", "FeatureCard", "AuthCard", "Modal", "SmallIconButton"],
  "Lists and navigation": ["AddItem", "Entry", "Breadcrumb", "Stepper"],
  Landing: ["SiteHeader", "SiteFooter", "CtaButtons", "CategoryChips", "FilterChips", "TemplateCard", "VisualPanel", "NumberedSteps", "LanguagePicker", "SideCta", "Faq"],
  Foundations: ["Icons", "IconPack", "Motion"],
};
const names = Object.values(COMPONENTS).flat();
const read = (rel) => fs.readFileSync(path.join(DS, rel), "utf8");
const noComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");

// Only the :root variable blocks. The design system's own type classes stay out.
const variables = (css) => noComments(css).split("}")
  .filter((block) => /^\s*:root\b/.test(block))
  .map((block) => `:root {\n${block.slice(block.indexOf("{") + 1).split("\n").map((l) => l.trim()).filter(Boolean).map((l) => `  ${l}`).join("\n")}\n}\n`).join("");

// Component CSS without the rules of components that are not copied, and without @font-face.
function rules(css) {
  const out = [];
  for (let i = 0; i < css.length;) {
    const open = css.indexOf("{", i);
    if (open < 0) break;
    let depth = 1, end = open + 1;
    while (depth) { if (css[end] === "{") depth++; else if (css[end] === "}") depth--; end++; }
    out.push([css.slice(i, open).trim(), css.slice(open + 1, end - 1).trim()]);
    i = end;
  }
  return out;
}
function trim(css, used) {
  return rules(css).flatMap(([head, body]) => {
    if (head.startsWith("@font-face")) return [];
    if (/^@(media|supports)/.test(head)) { const inner = trim(body, used); return inner.length ? [`${head} {\n${inner.map((r) => `  ${r}`).join("\n")}\n}`] : []; }
    if (head.startsWith("@")) return [`${head} { ${body} }`];
    const keep = head.split(/,(?![^(]*\))/).map((s) => s.trim()).filter((s) => (s.match(/\.fef-[\w-]+/g) || []).every((c) => used.has(c.slice(1))));
    return keep.length ? [`${keep.join(", ")} { ${body} }`] : [];
  });
}

function files() {
  const out = new Map([
    ["shared/tokens.css", NOTE + variables(read("tokens.css"))],
    ["shared/brands.css", NOTE + read("brands.css")],
  ]);
  const assets = new Set();
  for (const name of names) for (const file of ["README.md", "preview.html"]) {
    const text = read(`components/${name}/${file}`).replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/g, "");
    for (const [, ref] of text.matchAll(/\.\.\/\.\.\/((?:assets|icons)\/[^"')<> ]+)/g)) assets.add(decodeURIComponent(ref.split("#")[0]));
    out.set(`design-system/components/${name}/${file}`, text);
  }
  const used = new Set([...out.values()].join("\n").match(/fef-[\w-]+/g));
  let css = trim(noComments(read("components/bundle.css")), used);
  const all = css.join("\n");
  css = css.filter((rule) => { const frames = rule.match(/^@keyframes ([\w-]+)/); return !frames || all.split(frames[1]).length > 2; });
  out.set("design-system/components.css", NOTE + css.join("\n") + "\n");
  for (const file of fs.readdirSync(path.join(DS, "icons")).filter((f) => f.endsWith(".svg"))) assets.add(`icons/${file}`);
  for (const pack of ["phosphor", "lucide"]) for (const file of fs.readdirSync(path.join(DS, "icons", pack)).filter((f) => /\.(svg|txt)$/.test(f))) assets.add(`icons/${pack}/${file}`);
  for (const rel of assets) out.set(`design-system/${rel}`, fs.readFileSync(path.join(DS, rel)));

  // Last guard before anything lands in a public repo.
  for (const [rel, data] of out) {
    if (/\.(otf|ttf|woff2?)$/i.test(rel)) throw new Error(`${rel}: font files stay out of this repo`);
    if (typeof data !== "string") continue;
    const leak = data.match(/claude\.ai\/|[\w.+-]+@(?!example\.com|media|supports|keyframes)[\w-]+\.[a-z]{2,}/i);
    if (leak) throw new Error(`${rel}: "${leak[0]}" should not be public`);
  }
  return out;
}

const same = (rel, data) => { const file = path.join(HERE, rel); return fs.existsSync(file) && fs.readFileSync(file).equals(Buffer.from(data)); };
const copied = () => ["components", "icons", "assets"].flatMap((d) => { const dir = path.join(HERE, "design-system", d); return fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name !== ".DS_Store").map((e) => path.relative(HERE, path.join(e.parentPath, e.name))) : []; });

// What differs from the design system. Empty when it is not on this machine, for example on Vercel.
export function outdated() {
  if (!fs.existsSync(path.join(DS, "tokens.css"))) return { write: [], remove: [] };
  const want = files();
  return { write: [...want].filter(([rel, data]) => !same(rel, data)), remove: copied().filter((rel) => !want.has(rel)) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!fs.existsSync(path.join(DS, "tokens.css"))) { console.error(`Design system not found at ${DS}. Set GP_DS.`); process.exit(1); }
  const { write, remove } = outdated();
  for (const [rel, data] of write) { fs.mkdirSync(path.dirname(path.join(HERE, rel)), { recursive: true }); fs.writeFileSync(path.join(HERE, rel), data); }
  for (const rel of remove) fs.rmSync(path.join(HERE, rel));
  console.log(write.length + remove.length ? `Updated ${write.length} files, removed ${remove.length}` : "Already up to date");
}
