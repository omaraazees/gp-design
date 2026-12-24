// One entry per brand. The mark is <slug>.svg, the colors are in ../brands.css.
import fs from "node:fs";
const brand = (slug, name, site, { markSize = 24, linkedin = "/linkedin-to-resume", categories = false } = {}) => {
  const svg = fs.readFileSync(new URL(`${slug}.svg`, import.meta.url), "utf8").trim();
  return {
    slug, name, site,
    linkedin, // page of the LinkedIn import
    categories, // true when /resume-templates/ats, /word and /with-photo exist on the site
    mark: svg.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/, `<svg width="${markSize}" height="${markSize}" viewBox="$1" fill="none" aria-hidden="true">`),
  };
};

export const BRANDS = Object.fromEntries([
  brand("resumedone", "Resumedone", "https://resumedone.co", { categories: true }),
  // cv-lite.com/linkedin-to-resume redirects to a 404 (24 Dec 2026), so LinkedIn goes to the upload page for now.
  brand("cv-lite", "CV Lite", "https://cv-lite.com", { markSize: 30, linkedin: "/upload-resume" }),
].map((b) => [b.slug, b]));
