// One entry per brand. The mark is <slug>.svg, the colors are in ../brands.css.
import fs from "node:fs";
const brand = (slug, name, site, { markSize = 24, hub = "/resume-templates", linkedin = "/linkedin-to-resume", translator = "/ai-resume-translator", more = [], savings = true, footer } = {}) => {
  const svg = fs.readFileSync(new URL(`${slug}.svg`, import.meta.url), "utf8").trim();
  return {
    slug, name, site,
    hub, // live page with every template, for all countries
    linkedin, // page of the LinkedIn import, null hides the copy about it
    translator,
    more, // live pages that are not part of a design here, so the links to them stay
    savings, // the live footer lists the yearly plan
    footer, // two rows of links, in the order of the live site
    mark: svg.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/, `<svg width="${markSize}" height="${markSize}" viewBox="$1" fill="none" aria-hidden="true">`),
  };
};
// Links of the live footers (24 Dec 2026).
const TO = { "Login": "/login", "Contact Us": "/contact-us", "Cancel Subscription": "/cancel-subscription", "Terms & Conditions": "/terms-and-conditions", "Terms of Use": "/terms-and-conditions", "Terms and Conditions of Sale": "/terms-and-conditions-of-sale", "Privacy Policy": "/privacy-policy", "Pricing": "/checkout", "Cookie Policy": "/cookie-policy", "Legal Notice": "/legal-notice", "LinkedIn to CV Converter": "/linkedin-to-cv" };
const rows = (...list) => list.map((names) => names.split(", ").map((n) => [n, TO[n]]));

export const BRANDS = Object.fromEntries([
  brand("resumedone", "Resumedone", "https://resumedone.co", { footer: rows("Login, Contact Us, Cancel Subscription", "Terms & Conditions, Terms and Conditions of Sale, Privacy Policy, Cookie Policy, Legal Notice") }),
  // cv-lite.com/linkedin-to-resume redirects to a 404 (24 Dec 2026), so CV Lite does not mention the import.
  brand("cv-lite", "CV Lite", "https://cv-lite.com", { markSize: 30, linkedin: null, footer: rows("Login, Terms of Use, Terms and Conditions of Sale, Privacy Policy, Contact Us", "Pricing, Cookie Policy, Cancel Subscription, Legal Notice") }),
  brand("cv-elevator", "CV Elevator", "https://cvelevator.app", { hub: "/cv-templates", linkedin: "/linkedin-to-cv", translator: "/ai-cv-translator", savings: false, more: [["/cv-templates/word", "Word CV templates"], ["/cv-templates/with-photo", "CV templates with photo"]], footer: rows("Login, Contact Us, Cancel Subscription", "Terms & Conditions, Terms and Conditions of Sale, Privacy Policy, Pricing, Cookie Policy, LinkedIn to CV Converter, Legal Notice") }),
  brand("elegant-cv", "Elegant CV", "https://elegantcv.app", { hub: "/cv-templates", linkedin: "/linkedin-to-cv", translator: "/ai-cv-translator", more: [["/cv-templates/word", "Word CV templates"], ["/cv-templates/with-photo", "CV templates with photo"]], footer: rows("Terms of Use, Terms and Conditions of Sale, Privacy Policy, Contact Us, Pricing", "Cookie Policy, Cancel Subscription, LinkedIn to CV Converter, Login, Legal Notice") }),
].map((b) => [b.slug, b]));
