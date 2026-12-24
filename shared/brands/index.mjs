// One entry per brand. The mark is <slug>.svg, the colors are in ../brands.css.
import fs from "node:fs";
const brand = (slug, name, site, { markSize = 24, linkedin = "/linkedin-to-resume", photoPage = null } = {}) => {
  const svg = fs.readFileSync(new URL(`${slug}.svg`, import.meta.url), "utf8").trim();
  return {
    slug, name, site,
    linkedin, // page of the LinkedIn import, null hides the copy about it
    photoPage, // live page with photo templates, null when the brand has none
    mark: svg.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/, `<svg width="${markSize}" height="${markSize}" viewBox="$1" fill="none" aria-hidden="true">`),
  };
};

export const BRANDS = Object.fromEntries([
  brand("resumedone", "Resumedone", "https://resumedone.co", { photoPage: "/resume-templates/with-photo" }),
  // cv-lite.com/linkedin-to-resume redirects to a 404 (24 Dec 2026), so CV Lite does not mention the import.
  brand("cv-lite", "CV Lite", "https://cv-lite.com", { markSize: 30, linkedin: null }),
].map((b) => [b.slug, b]));
