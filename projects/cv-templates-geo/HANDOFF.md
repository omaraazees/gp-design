# Handoff - CV templates by country

One layout, three countries. Same HTML at every width; CSS does the rest.

## Get this project

This clones only this project and the shared files it needs. Node is the only requirement, there is nothing to install.

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/great-ponton.git cv-templates
cd cv-templates
git sparse-checkout set projects/cv-templates-geo shared design-system preview
node serve.mjs   # http://localhost:4810/preview
```

| Country | Page |
| --- | --- |
| United Kingdom | `cv-templates-uk` |
| United Arab Emirates | `cv-templates-uae` |
| United States | `resume-templates` |

Prototype URL: `/cv-templates-geo/<brand>/<page>`. On the live site the page sits at the root, for example `resumedone.co/cv-templates-uk`. `/uk/` is the Ukrainian locale on resumedone.co, so the UK page needs a flat route.

## Brands

| Brand | Status |
| --- | --- |
| Resumedone | Final design |
| CV Lite | Design ready, open points below |

A brand changes the logo, name, domain in the metadata, CTA colors, headline color and badge color. Layout stays the same. CV Lite has its own title, description, H1, intro and gallery heading (the `cv-lite` block per country in `content.json`). Open points before CV Lite can go live:

- **Copy**: the head and hero differ, but about 95% of the sentences below them are the same as on Resumedone. Write a CV Lite version before launch, or launch these pages on one domain only.
- **Free downloads and prices**: the "Are the templates free?" answer follows the llms.txt of each site. Confirm it with product.
- **LinkedIn**: `cv-lite.com/linkedin-to-resume` redirects to `/linkedin-to-cv`, which is a 404 (24 Dec 2026). CV Lite does not mention the LinkedIn import until that is fixed. Set `linkedin` in `shared/brands/index.mjs` to bring the copy back.
- **Header, footer and prices**: these are the Resumedone versions with the brand name swapped in. The word for the document follows the country: CV in the UK and the UAE, resume in the US. Do the same in the product's own footer.

## Files

- `src/content.json`: all country copy and template data
- `src/locales.json`: languages of the live `/resume-templates` page, for hreflang
- `src/page.mjs`: the markup, metadata and structured data
- `assets/styles.css`: layout and components
- `assets/motion.css`: everything that moves, with the two springs at the top
- `assets/main.js`: gallery filter, hero pile, step scenes, sticky bar
- `../../shared/tokens.css`: Great Ponton design system tokens
- `../../shared/brands.css`: CTA, headline and badge colors per brand
- `../../shared/brands/`: name, domain and mark per brand

Run `node build.mjs` in the repo root for plain HTML in `dist/`.

## Breakpoints

| Range | Main changes |
| --- | --- |
| 1100px and up | Two-column hero, 4 gallery columns, 3 cards per row |
| 768 to 1099px | Stacked hero, 3 gallery columns, steps become rows |
| Under 768px | Full-width buttons, 2 gallery columns, filters scroll sideways, sticky Upload bar |
| 380px and under | Smaller logo, heading and hero preview; the header tightens again at 340px |

## Behavior

- **CTAs**: only two on every page and brand. "Upload my CV" opens `/upload-resume`, "Create new CV" opens `/onboard/start`. The US page says resume. Template cards keep "Use template".
- **Gallery**: all 24 templates are in the HTML. A filter reorders and hides cards. Lists longer than 8 show "See all" and "Show fewer".
- **Gallery motion**: cards that stay slide to their new place in 380ms, new cards fade in 30ms apart.
- **Hero preview**: a new template lands on the pile every 3.4 seconds. Clicking a tab stops the loop on that template, hovering pauses it. With a mouse, the page leans toward the pointer.
- **How to choose**: the scan ticks each row as it passes, the page writes itself, the two files fan out once.
- **Button icons**: on hover the upload arrow travels up through the file and the plus makes a quarter turn, both on the same spring. Leaving early turns the movement around.
- **Section by section**: each card icon plays once when it comes into view, 110ms apart in a row, and again when a mouse enters the card. The shapes are Phosphor duotone split into parts, in `src/section-icons.mjs`.
- **Steps**: three short scenes in `SCENES` (pick, type, download). They start when the mockup is on screen and go back to the finished state when it leaves.
- **Closing pages**: rise once when the band comes into view.
- **FAQ**: native `details` with a shared `name`, so one answer is open at a time.
- **Sticky Upload bar**: phones only, appears once the hero buttons scroll out of view. It is `inert` while hidden.
- **Reduced motion**: nothing travels or loops, fades and colors stay, and every mockup shows its finished state. The page looks the same without JavaScript.
- **Tracking hooks**: every main button has a `data-cta` value.

## Final

Layout, copy, template order per country, breakpoints and motion.

## SEO and GEO

Google's own guide treats AI search as normal SEO: no llms.txt, special markup or text rewrites needed. So the work is in the page itself.

- **One query per page**: cv templates uk, cv template uae, resume templates. CV Lite targets the "simple" version of each.
- **Render on the server**: head tags, JSON-LD, all 24 cards and all FAQ answers must be in the first HTML response.
- **JSON-LD** is built from the visible text. Change the text and the markup follows. The Organization and WebSite `@id` values match the live site. FAQ markup no longer gives a rich result in Google; it is kept because it costs nothing.
- **hreflang** only works when pages link back to each other. Add `en-GB`, `en-AE` and `en-US` to the live `/resume-templates` page and to each of its language versions, in the same release as the new pages.
- **US page** replaces the content of the live `/resume-templates`. That page has a comparison table and ATS, Word and photo sections that this design does not have. Compare Search Console data before replacing it.
- **Sources**: UK advice follows the National Careers Service, US photo advice follows the EEOC. The UAE page has no official source, so its photo advice says "often", not "always".
- **After launch**: add the new URLs to the sitemap, link to them from `/resume-templates`, and request indexing in Search Console.
- **Update date**: `UPDATED` in `page.mjs`. Change it only when the content changes.

## Links

All links point to live pages, checked on 24 Dec 2026, except the new UK and UAE pages. Those return a 404 until launch. Template cards use the same `/resume-options?template=...&color=...` link as the live grid.

## Placeholder or to connect

- Header, footer, prices and payment logos: use the product's own components
- Share images are in `assets/og/<brand>/`, 2400 x 1260 JPEG (1200 x 630 at 2x), one per country and brand. Upload each brand's files to `/og/` on its own domain; the metadata expects them there. They have no text besides the template, so they work in every language. The source is `og/og.html`; `node og/render.mjs` draws them again (needs Chrome).

## Prototype only

`vercel.json` sends `noindex` so the review link stays out of search. Do not copy that header to production.
