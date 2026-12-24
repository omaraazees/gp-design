// The part of design-system/ that build.mjs puts in dist/: tokens, brand colors, Gilroy, and the components shown at /design-system.
// dist/ is what reviewers see, so product screens and unreleased features are not listed here.
import fs from "node:fs";
import path from "node:path";

const DS = path.join(import.meta.dirname, "design-system");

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

// Component CSS without the rules of components that are not listed, and without @font-face.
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

// Path in dist/ and content of every file.
export function files() {
  const out = new Map([
    ["shared/tokens.css", variables(read("tokens.css"))],
    ["shared/brands.css", read("brands.css")],
  ]);
  for (const [weight, name] of [[500, "Medium"], [600, "SemiBold"], [700, "Bold"]]) out.set(`shared/fonts/gilroy-${weight}.otf`, fs.readFileSync(path.join(DS, `fonts/Gilroy-${name}.otf`)));
  const assets = new Set();
  for (const name of names) {
    const file = "preview.html";
    const text = read(`components/${name}/${file}`).replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/g, "");
    for (const [, ref] of text.matchAll(/\.\.\/\.\.\/((?:assets|icons)\/[^"')<> ]+)/g)) assets.add(decodeURIComponent(ref.split("#")[0]));
    out.set(`design-system/components/${name}/${file}`, text);
  }
  const used = new Set([...out.values()].join("\n").match(/fef-[\w-]+/g));
  let css = trim(noComments(read("components/bundle.css")), used);
  const all = css.join("\n");
  css = css.filter((rule) => { const frames = rule.match(/^@keyframes ([\w-]+)/); return !frames || all.split(frames[1]).length > 2; });
  out.set("design-system/components.css", css.join("\n") + "\n");
  for (const file of fs.readdirSync(path.join(DS, "icons")).filter((f) => f.endsWith(".svg"))) assets.add(`icons/${file}`);
  for (const pack of ["phosphor", "lucide"]) for (const file of fs.readdirSync(path.join(DS, "icons", pack)).filter((f) => /\.(svg|txt)$/.test(f))) assets.add(`icons/${pack}/${file}`);
  for (const rel of assets) out.set(`design-system/${rel}`, fs.readFileSync(path.join(DS, rel)));

  // Last guard before it reaches reviewers.
  for (const [rel, data] of out) {
    if (typeof data !== "string") continue;
    const leak = data.match(/claude\.ai\/|[\w.+-]+@(?!example\.com|media|supports|keyframes)[\w-]+\.[a-z]{2,}/i);
    if (leak) throw new Error(`${rel}: "${leak[0]}" should not reach reviewers`);
  }
  return out;
}
