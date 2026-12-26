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

// Text of the sample page actions: sidebar, button on the resume, popup and banner. Same on every sample page.
const CTA = {
  en: {
    ctaLang: "en", ctaHead: "Like this resume?", ctaSub: "Edit this one, or create your own with AI.",
    ctaUse: "Use this template", ctaCreate: "Create my resume", aiLabel: "Create my resume with AI",
    popText: "Create your own professional resume in minutes with AI.", popUse: "Use this content to create my resume", popClose: "Close",
  },
  // U+202F narrow no-break space before the question mark, as French typography wants.
  fr: {
    ctaLang: "fr", ctaHead: "Ce CV vous plaît\u202f?", ctaSub: "Modifiez celui-ci ou créez le vôtre avec l’IA.",
    ctaUse: "Utiliser ce modèle", ctaCreate: "Créer mon CV", aiLabel: "Créer mon CV avec l’IA",
    popText: "Créez votre CV professionnel en quelques minutes avec l’IA.", popUse: "Utiliser ce contenu pour créer mon CV", popClose: "Fermer",
  },
};
const read = (file) => fs.readFileSync(new URL(`src/${file}`, import.meta.url), "utf8");

export function render(id, brand) {
  const html = read(id === "hub" ? "hub.html" : "sample.html");
  const copy = CTA[id === "sample-fr" ? "fr" : "en"];
  return html
    .replaceAll("{{A}}", "/resume-samples/assets")
    .replaceAll("{{site}}", brand.site)
    .replace(/\{\{((?:cta|ai|pop)[A-Z]\w*)\}\}/g, (_, key) => copy[key]);
}
