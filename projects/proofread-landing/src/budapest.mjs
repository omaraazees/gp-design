// The Budapest template from design-system/components/TemplateBudapest, filled with the sample resume. Its CSS is scoped to .bp.
import fs from "node:fs";

const FILE = new URL("../../../design-system/components/TemplateBudapest/preview.html", import.meta.url);
const ASSETS = "/proofread-landing/assets/resume";
const src = fs.readFileSync(FILE, "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// English loads only the small Latin part of the two resume fonts, 84 KB instead of 424 KB. The full files load when a letter outside it is used.
const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215";
const REST = "U+0100-0130,U+0132-0151,U+0154-02BA,U+02BD-02C5,U+02C7-02D9,U+02DB,U+02DD-1FFF,U+2070-20AB,U+20AD-2121,U+2123-2190,U+2192,U+2194-2211,U+2213-2214,U+2216-FFFF";
const face = (name, file, range) => `@font-face{font-family:"${name}";src:url(${ASSETS}/${file}.woff2) format("woff2");font-display:swap;unicode-range:${range}}`;

// A script that the resume fonts do not have (Arabic, Japanese) gets its own font after them. Its bold is a weight of the same file.
// Bebas Neue has fewer letters than Lato. Where it has only a part of them, the font of the script goes first, so a heading is never in two fonts.
// Right to left: the sidebar and the text start on the right, so the sides in the template CSS become start and end.
const logical = (css) => css.replace(/direction: ?ltr/g, "direction:rtl").replace(/(padding|margin)-(left|right):/g, (all, x, side) => `${x}-inline-${side === "left" ? "start" : "end"}:`).replace(/(^|[{; ])(left|right):/g, (all, start, side) => `${start}inset-inline-${side === "left" ? "start" : "end"}:`);
const own = (name, file, range, weight) => `@font-face{font-family:"${name}";src:url(/proofread-landing/assets/fonts/${file}.woff2) format("woff2");font-weight:${weight};font-display:swap;unicode-range:${range}}`;
const withScript = (css, { name, title }) => css.replace(/font-family: ?("Lato Bold"|Lato|BebasNeue);/g, (all, font) => (font === "BebasNeue" && title ? "font-family:Oswald, BebasNeue, sans-serif;font-weight:500;" : name ? `font-family:${font}, "${name}", sans-serif;${font === "Lato" ? "" : "font-weight:700;"}` : all));

// tone: the colour of the sidebar, another one per brand.
export const css = (script, rtl, tone) => `
${face("Lato", "resume-latin", LATIN)}
${face("Lato", "Lato-a75407", REST)}
${face("Lato Bold", "resume-bold-latin", LATIN)}
${face("Lato Bold", "Lato-Bold-001a00", REST)}
${script?.name ? own(script.name, script.file, script.range, "400 700") : ""}
${script?.title ? own("Oswald", script.title, script.range, "400 700") : ""}
${script?.first ? `html[lang]{--font-page:"${script.name}",Gilroy,sans-serif}` : ""}
@font-face{font-family:"BebasNeue";src:url(${ASSETS}/BebasNeue-66a0b6.woff2) format("woff2");font-display:swap}
.bp{--light-values-white:white}
${[src.match(/<style>([\s\S]*?)<\/style>/)[1].split("\n")
  .filter((l) => /^\.(sheet\{|t\d)/.test(l))
  .map((l) => l.replace(/^[^{]+/, (sel) => sel.split(",").map((s) => (s.startsWith(".sheet") ? ".bp" : `.bp ${s.trim()}`)).join(",")))
  .join("\n")].map((x) => (tone ? x.replace("background-color: rgb(67, 66, 68)", `background-color: ${tone}`) : x)).map((x) => (rtl ? logical(x) : x)).map((x) => (script ? withScript(x, script) : x))[0]}${script && !script.first && !script.title ? "\n.bp :is(div,span){letter-spacing:0!important}" : ""}
.bp *{font-variant-ligatures:none;box-sizing:border-box}`;

const body = src.slice(src.indexOf('<section'), src.lastIndexOf("</section>") + 10)
  .replace(/ data-[rpf]="\d+"| scale="1"| summary="\d"| type="resume"| title="1"| rel="[^"]*"/g, "")
  .replace(/ id="[^"]*"/g, "").replace(/<a /g, "<span ").replace(/<\/a>/g, "</span>")
  .replace(/src="[^"]*photo\.webp"/, `src="${ASSETS}/photo.webp"`).replace('alt="Portrait"', 'alt="" width="142" height="142"');

// mark(i) draws issue i. A value is text, or a list of text and issue numbers. A missing key stops the build, so no English is left in a translation.
export function sheet({ fields, mark, photo = "photo", rtl }) {
  const seen = {};
  const html = body.replace(/(data-t="([^"]*)"[^>]*>)[^<]*/g, (all, open, key) => {
    const n = (seen[key] = (seen[key] ?? -1) + 1);
    const v = fields[`${key}#${n}`] ?? fields[key];
    if (v === undefined) throw new Error(`sample.fields: "${key}#${n}" has no text`);
    const ltr = rtl && /^\{(phone|email|w\.\d\.u)\}$/.test(key); // numbers and addresses keep their own direction
    const text = [v].flat().map((x) => (typeof x === "number" ? mark(x) : esc(x))).join("");
    return open.replace(/data-t="[^"]*"/, "").replace(/\s+>/, ">") + (ltr ? `<bdi dir="ltr">${text}</bdi>` : text);
  });
  return `<div class="bp">${html.replace("/photo.webp", `/${photo}.webp`)}</div>`;
}
