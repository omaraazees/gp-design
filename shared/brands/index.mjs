// One entry per brand. The mark is <slug>.svg, the colors are in ../brands.css.
import fs from "node:fs";
const brand = (slug, name, site, markSize = 24) => {
  const svg = fs.readFileSync(new URL(`${slug}.svg`, import.meta.url), "utf8").trim();
  return {
    slug, name, site,
    mark: svg.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/, `<svg width="${markSize}" height="${markSize}" viewBox="$1" fill="none" aria-hidden="true">`),
  };
};

export const BRANDS = Object.fromEntries([
  brand("resumedone", "Resumedone", "https://resumedone.co"),
  brand("cv-lite", "CV Lite", "https://cv-lite.com", 30),
  brand("dream-resume", "Dream Resume", "https://dreamresume.app"),
].map((b) => [b.slug, b]));
