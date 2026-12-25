import { LANGUAGES } from "./src/languages.mjs";
export { render } from "./src/page.mjs";
export const title = "Resume proofreader";
export const brands = ["resumedone"];
export const pages = LANGUAGES.map(({ id, path }) => ({ id, route: `${path}/ai-resume-proofreader`, label: id === "en" ? "Resume proofreader" : `Resume proofreader, ${id.toUpperCase()}`, og: `ai-resume-proofreader${path && `-${id}`}.jpg` }));
