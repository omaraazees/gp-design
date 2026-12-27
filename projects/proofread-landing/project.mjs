import { LANGUAGES } from "./src/languages.mjs";
export { render } from "./src/page.mjs";
export const title = "Resume proofreader";
export const brands = ["resumedone", "dream-resume", "cv-lite", "cv-elevator", "elegant-cv"];
// Resumedone has all languages. The other brands have their own text in English only, and two of them say CV.
export const pages = [
  { id: "en", route: "/ai-resume-proofreader", label: "Resume proofreader", og: "ai-resume-proofreader.jpg", brands: ["resumedone", "dream-resume", "cv-lite"] },
  { id: "cv", route: "/ai-cv-proofreader", label: "CV proofreader", og: "ai-cv-proofreader.jpg", brands: ["cv-elevator", "elegant-cv"] },
  ...LANGUAGES.filter((l) => l.path).map(({ id, path }) => ({ id, route: `${path}/ai-resume-proofreader`, label: `Resume proofreader, ${id.toUpperCase()}`, og: `ai-resume-proofreader-${id}.jpg`, brands: ["resumedone"] })),
];
