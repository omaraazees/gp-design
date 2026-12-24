# Handoff - CV templates by country

One layout, three countries. Same HTML at every width; CSS does the rest.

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
| CV Lite | Brand check, not requested for launch |
| Dream Resume | Brand check, not requested for launch |

A brand changes the logo, name, domain in the metadata, CTA colors, headline color and badge color. Layout and copy stay the same. Open points before CV Lite or Dream Resume could go live:

- **Contrast**: white on `#ff9900` and `#ff9900` on white are about 2.1:1 and fail WCAG AA. They follow the live dreamresume.app. Change `--cta-text` and `--headline-accent` in the design system's `brands.css` to fix it.
- **Copy**: the same text on several domains competes for the same search. Each brand needs its own angle.
- **Routes**: `/resume-options` and `/resume-templates` are Resumedone routes. Confirm them on the other domains.
- **Header, footer and prices**: these are the Resumedone versions with the brand name swapped in.

## Files

- `src/content.json`: all country copy and template data
- `src/page.mjs`: the markup, metadata and structured data
- `assets/styles.css`: layout, components, motion
- `assets/main.js`: gallery filter, hero tabs, step loops, sticky bar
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

- **Gallery**: all 24 templates are in the HTML. A filter reorders and hides cards. Lists longer than 8 show "See all" and "Show fewer".
- **Hero preview**: loops through four templates, 3 seconds each, in CSS. Clicking a tab stops the loop on that template.
- **Steps**: the mockups switch state every 3.2 seconds, only while on screen.
- **FAQ**: native `details` with a shared `name`, so one answer is open at a time.
- **Sticky Upload bar**: phones only, appears once the hero buttons scroll out of view. It is `inert` while hidden.
- **Reduced motion**: loops stop and the page shows a still state.
- **Tracking hooks**: every main button has a `data-cta` value.

## Final

Layout, copy, template order per country, breakpoints and motion.

## Placeholder or to connect

- Links with `href="#"`: Upload, LinkedIn, Get started, language, footer
- Template cards link to `/resume-options`. Pass the chosen template in your own way.
- Header, footer, prices and payment logos: use the product's own components
- Share images are in `assets/og/`. The metadata expects them at `/og/` on the live site.
- Gilroy font files are not in the repo, see `shared/fonts/README.md`

## Prototype only

`vercel.json` sends `noindex` so the review link stays out of search. Do not copy that header to production.
