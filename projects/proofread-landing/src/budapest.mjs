// The Budapest template from design-system/components/TemplateBudapest, filled with the sample resume. Its CSS is scoped to .bp.
import fs from "node:fs";

const FILE = new URL("../../../design-system/components/TemplateBudapest/preview.html", import.meta.url);
const ASSETS = "/proofread-landing/assets/resume";
const src = fs.readFileSync(FILE, "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const css = `
@font-face{font-family:"Lato";src:url(${ASSETS}/Lato-a75407.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Lato Bold";src:url(${ASSETS}/Lato-Bold-001a00.woff2) format("woff2");font-display:swap}
@font-face{font-family:"BebasNeue";src:url(${ASSETS}/BebasNeue-66a0b6.woff2) format("woff2");font-display:swap}
.bp{--light-values-white:white}
${src.match(/<style>([\s\S]*?)<\/style>/)[1].split("\n")
  .filter((l) => /^\.(sheet\{|t\d)/.test(l))
  .map((l) => l.replace(/^[^{]+/, (sel) => sel.split(",").map((s) => (s.startsWith(".sheet") ? ".bp" : `.bp ${s.trim()}`)).join(",")))
  .join("\n")}
.bp *{font-variant-ligatures:none;box-sizing:border-box}`;

const body = src.slice(src.indexOf('<section'), src.lastIndexOf("</section>") + 10)
  .replace(/ data-[rpf]="\d+"| scale="1"| summary="\d"| type="resume"| title="1"| rel="[^"]*"/g, "")
  .replace(/ id="[^"]*"/g, "").replace(/<a /g, "<span ").replace(/<\/a>/g, "</span>")
  .replace(/src="[^"]*photo\.webp"/, `src="${ASSETS}/photo.webp"`).replace('alt="Portrait"', 'alt="" width="142" height="142"');

// mark(i) draws issue i. A value is text, or a list of text and issue numbers. A missing key stops the build, so no English is left in a translation.
export function sheet({ fields, mark }) {
  const seen = {};
  const html = body.replace(/(data-t="([^"]*)"[^>]*>)[^<]*/g, (all, open, key) => {
    const n = (seen[key] = (seen[key] ?? -1) + 1);
    const v = fields[`${key}#${n}`] ?? fields[key];
    if (v === undefined) throw new Error(`sample.fields: "${key}#${n}" has no text`);
    const text = [v].flat().map((x) => (typeof x === "number" ? mark(x) : esc(x))).join("");
    return open.replace(/data-t="[^"]*"/, "").replace(/\s+>/, ">") + text;
  });
  return `<div class="bp">${html}</div>`;
}
