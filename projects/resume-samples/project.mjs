// Resume samples: the sample page (EN, and FR for the CTA banner copy) and the samples hub.
// The pages in src/ are the prototype rendered once; render() fills the asset path, the site and the banner text.
import fs from "node:fs";

export const title = "Resume samples";
export const brands = ["resumedone"];
export const pages = [
  { id: "sample", route: "/resume-samples/full-stack-developer", label: "Sample page", og: "sample.png" },
  { id: "sample-fr", route: "/resume-samples/full-stack-developer/fr", label: "Sample page - FR banner", og: "sample.png", parent: "/resume-samples/full-stack-developer" },
  { id: "hub", route: "/resume-samples", label: "Samples hub", og: "hub.png" },
];

// CTA banner under the sample (Ruben, 24 Dec 2026). Same text on every sample page.
const CTA = {
  en: { ctaLang: "en", ctaHead: "Like this resume?", ctaSub: "Make it yours, or start with a blank one.", ctaUse: "Use this template", ctaCreate: "Create my resume" },
  // U+202F narrow no-break space before the question mark, as French typography wants.
  fr: { ctaLang: "fr", ctaHead: "Ce CV vous plaît\u202f?", ctaSub: "Personnalisez-le ou partez de zéro.", ctaUse: "Utiliser ce modèle", ctaCreate: "Créer mon CV" },
};
const read = (file) => fs.readFileSync(new URL(`src/${file}`, import.meta.url), "utf8");

export function render(id, brand) {
  const html = read(id === "hub" ? "hub.html" : "sample.html");
  const copy = CTA[id === "sample-fr" ? "fr" : "en"];
  return html
    .replaceAll("{{A}}", "/resume-samples/assets")
    .replaceAll("{{site}}", brand.site)
    .replace(/\{\{(cta\w+)\}\}/g, (_, key) => copy[key]);
}
