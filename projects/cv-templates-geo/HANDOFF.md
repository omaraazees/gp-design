# Handoff - CV templates by country

Three countries. Each has one main page and one page per filter. Same HTML at every width; CSS does the rest.

## Get this project

This clones only this project and the shared files it needs. Node is the only requirement, there is nothing to install.

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/gp-design.git cv-templates
cd cv-templates
git sparse-checkout set projects/cv-templates-geo shared design-system preview
node serve.mjs   # http://localhost:4810/preview/cv-templates-geo
```

| Country | Page |
| --- | --- |
| United Kingdom | `cv-templates-uk` |
| United Arab Emirates | `cv-templates-uae` |
| United States | `resume-templates` |

Every filter is a page under its country, for example `cv-templates-uk/ats`:

| Filter | Path | Templates | Brands |
| --- | --- | --- | --- |
| ATS | `/ats` | 5 | both |
| Simple | `/simple` | 8, white page, little or no color | Resumedone. The main CV Lite pages already target "simple" |
| Modern | `/modern` | 10, bold header or side column | both |
| Creative | `/creative` | 6, unusual layout | both |
| Word | `/word` | 16 | both |

Simple, Modern and Creative come from `style` in `content.json`. Each template has exactly one style.

There is no photo filter, because 22 of the 24 templates can show a photo. Keep the live `/resume-templates/with-photo` page as it is. The US page links to it.

**Section order**, main page: hero, filter bar, templates, three steps, categories, country guide, closing band, FAQ. Filter page: short hero, filter bar, templates, advice, other categories, closing band, FAQ.

Prototype URL: `/cv-templates-geo/<brand>/<page>`. On the live site the page sits at the root, for example `resumedone.co/cv-templates-uk`. `/uk/` is the Ukrainian locale on resumedone.co, so the UK page needs a flat route.

## Brands

| Brand | Status |
| --- | --- |
| Resumedone | Final design |
| CV Lite | Design ready, open points below |

Both brands use the same page: the same sections in the same order, from `page.mjs`, `styles.css` and `motion.css`. CV Lite adds `cv-lite.css` for the look and `cv-lite.js` for the colors:

| | Resumedone | CV Lite |
| --- | --- | --- |
| Background | White, tinted bands | Pale blue canvas, white bands |
| Corners | 20 to 24px, round chips and tabs | 4 to 8px, square chips and tabs |
| Buttons | Coral, then blue | Blue, then white with a blue outline |
| Headline | First line in blue | One dark color |
| Hero preview | Drawing grid and crop marks | Color swatches on the edge of the page, the panel takes a tint of the color |
| Steps | Drawn mockups | Pictures of real templates in color |
| Categories | Cards with a drawing on top | Cards with the text first and a scene that acts out the answer |
| Share image | One template with pieces lifted off | One template in three colors |
| Template and category cards | Picture with the text under it | One white card around both |
| FAQ | Lines | White boxes |
| Closing band | Light | Deep blue |

**Colors in the CV Lite hero**

- A swatch recolors the template with the accent colors of the live builder. Ink runs from the swatch over the page in 1350ms, `cubic-bezier(0.38, 0.3, 0.3, 1)`. Both pictures have the same text in the same place, so only the colored parts change.
- On its own the hero shows two colors, then the next template. It stops for good after a click on a swatch or a tab, and pauses under a mouse or with the focus inside.
- Riga and Napoli show no swatches. Napoli has one color, and the two of Riga look almost the same.
- The swatches do not change the "Create new" link. It could carry the color, like the gallery links do, if product wants that.
- With reduced motion the color fades in 180ms and the step scenes stand still.
- Lists, start colors and order are in `src/colors.json`. `tools/colors.py` draws the pictures again, it needs the portrait photos, which are not in this repo.
- Tried and rejected: notes on a dimmed page (the template got too dark) and a before and after slider (the category cards looked alike).

**Category cards of CV Lite**

- Each card shows what its question is about. ATS: a line reads the page and the fields come out. Modern: the color moves from the side to the top. Creative: a portrait and a name, still. Word: somebody changes one word in the file.
- The scenes are `read`, `turn` and `retype` in `cv-lite.js`. They run only on screen, go back to the finished picture when they leave it, and stand still with reduced motion.
- The names and photos follow the country (`NAMES` and `CAST` in `page.mjs`). Change them together with the template pictures.
- From 1280px the text sits beside the scene, below that above it. Filter pages have three cards: three columns, rows on a tablet.
- Tried and rejected: fanned pages, three pages side by side, a close-up of one page, a list with one large preview, panels that slide open, and big category words.

CV Lite has its own text on all 15 pages, main and filter: title, description, intro, template lines, steps, country guide and FAQ. It lives in `src/cv-lite.json` and replaces the shared text. The facts are the same, the wording is not, so the two domains do not compete with the same page. Open points before CV Lite can go live:

- **Free downloads and prices**: the "Are the templates free?" answer follows the llms.txt of each site. Confirm it with product.
- **LinkedIn**: `cv-lite.com/linkedin-to-resume` redirects to `/linkedin-to-cv`, which is a 404 (24 Dec 2026). CV Lite does not mention the LinkedIn import.
- **Header, footer and prices**: these are the Resumedone versions with the brand name swapped in. The word for the document follows the country: CV in the UK and the UAE, resume in the US. Do the same in the product's own footer.

## Files

- `src/content.json`: country copy and template data
- `src/cv-lite.json`: the CV Lite text
- `src/filters.json`: filter pages: label, category card, title, intro, advice and FAQ per country
- `src/locales.json`: languages of the live `/resume-templates` pages, for hreflang
- `src/page.mjs`: the markup, metadata and structured data
- `src/colors.json`: template colors of the CV Lite hero
- `assets/cv-lite.css`: the CV Lite look, loaded after the other two stylesheets
- `assets/cv-lite.js`: swatches, step scenes and category scenes of CV Lite, loaded before `main.js`
- `assets/styles.css`: layout and components
- `assets/motion.css`: everything that moves, with the two springs at the top
- `assets/main.js`: "See all", hero pile, step scenes, sticky bar
- `../../shared/tokens.css`: Great Ponton design system tokens
- `../../shared/brands.css`: CTA, headline and badge colors per brand
- `../../shared/brands/`: name, domain and mark per brand

Run `node build.mjs` in the repo root for plain HTML in `dist/`.

## Breakpoints

| Range | Main changes |
| --- | --- |
| 1100px and up | Two-column hero, 3 gallery columns, categories in one row (five cards: three, then two) |
| 768 to 1099px | Stacked hero, 3 gallery columns, steps become rows, categories 2 by 2, or in rows when the number is odd |
| Under 768px | Full-width buttons, 2 gallery columns, filter bar scrolls sideways, sticky Upload bar |
| 380px and under | Smaller logo, heading and hero preview; the header tightens again at 340px |

## Behavior

- **CTAs**: "Upload my CV" (`/upload-resume`) and "Create new CV" (`/onboard/start`), in the hero and in the closing band. The header has "Create new CV". The US page says resume. Template cards keep "Use template".
- **Hero templates**: the most used ones, `HERO` in `page.mjs`. UK and UAE: Budapest, Riga, Vienna, Tokyo. US: the four one-column templates and Budapest. They are shown with the photo of the template library. Tokyo has none.
- **Filter bar**: links, not buttons. It stays 12px from the top while the templates scroll and leaves with the last one. On a phone it scrolls to the active filter.
- **Between filter pages**: a cross-document view transition (`@view-transition` in `motion.css`). The dark pill slides and templates on both pages move to their new place in 380ms. It needs a full page load on the same domain. If the product uses client-side routing, use `document.startViewTransition` with the same names. A browser without support just opens the page.
- **Gallery**: every template of the page is in the HTML. Longer lists show "See all" and "Show fewer", new cards fade in 30ms apart. Without JavaScript all cards show.
- **Hero preview**: a new template lands on the pile every 3.4 seconds. Clicking a tab stops the loop on that template, hovering pauses it. With a mouse, the page leans toward the pointer.
- **Categories**: each card opens a filter page. In the pictures, the scan ticks each row as it passes, the page writes itself, the two files fan out once.
- **Button icons**: on hover the upload arrow travels up through the file and the plus makes a quarter turn, both on the same spring. Leaving early turns the movement around.
- **Section by section**: each card icon plays once when it comes into view, 110ms apart in a row, and again when a mouse enters the card. The shapes are Phosphor duotone split into parts, in `src/section-icons.mjs`. The advice on filter pages uses the same icons and timing.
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

- **One query per page**: cv templates uk, cv template uae, resume templates, and the ATS, simple, modern, creative and Word version of each. CV Lite uses other queries: simple cv templates uk, simple uae cv templates and simple resume templates on the main pages, "ats-friendly" on ATS, "professional, modern" on modern, "for designers" on creative and "editable" on Word.
- **Render on the server**: head tags, JSON-LD, all cards and all FAQ answers must be in the first HTML response.
- **JSON-LD** is built from the visible text. Change the text and the markup follows. The Organization and WebSite `@id` values match the live site. FAQ markup no longer gives a rich result in Google; it is kept because it costs nothing.
- **hreflang** only works when pages link back to each other. Add `en-GB`, `en-AE` and `en-US` to the live `/resume-templates` page and to each of its language versions, in the same release as the new pages.
- **US pages** replace the content of the live `/resume-templates`, `/ats` and `/word` on resumedone.co. The template lists are the same, but the live pages have more text: a comparison table on the main page and longer guides on the other two. Compare Search Console data before replacing them.
- **Sources**: UK advice follows the National Careers Service, US photo advice follows the EEOC. The UAE page has no official source, so its photo advice says "often", not "always".
- **After launch**: add the new URLs to the sitemap, link to them from `/resume-templates`, and request indexing in Search Console.
- **Update date**: `UPDATED` in `page.mjs`. Change it only when the content changes.

## Links

All links point to live pages, checked on 24 Dec 2026, except the new pages: UK, UAE, `/simple`, `/modern` and `/creative`, and every filter page on CV Lite. Those return a 404 until launch. Template cards use the same `/resume-options?template=...&color=...` link as the live grid.

## Placeholder or to connect

- Header, footer, prices and payment logos: use the product's own components
- Share images are in `assets/og/<brand>/`, 2400 x 1260 JPEG (1200 x 630 at 2x), one per country and brand. Upload each brand's files to `/og/` on its own domain; the metadata expects them there. They have no text besides the template, so they work in every language. The source is `og/og.html`; `node og/render.mjs` draws them again (needs Chrome).

## Prototype only

`vercel.json` sends `noindex` so the review link stays out of search. Do not copy that header to production.
