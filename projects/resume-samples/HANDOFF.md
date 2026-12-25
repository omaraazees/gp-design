# Handoff - Resume samples

The Resumedone resume sample page and the samples hub, as built on feat, with the two changes requested on 24 Dec 2026: a CTA banner under the sample and a more visible Get started button.

## Get this project

This clones only this project and the shared files it needs. Node is the only requirement, there is nothing to install.

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/gp-design.git resume-samples
cd resume-samples
git sparse-checkout set projects/resume-samples shared design-system preview
node serve.mjs   # http://localhost:4810/preview
```

| Page | Route | Live |
| --- | --- | --- |
| Sample page | `/resume-samples/full-stack-developer` | `/resume-samples/<job>` |
| Sample page, FR banner copy | `/resume-samples/full-stack-developer/fr` | the same banner on the FR sample pages |
| Samples hub | `/resume-samples` | `/resume-samples` |

Local: http://localhost:4810/resume-samples/resumedone/resume-samples/full-stack-developer and http://localhost:4810/resume-samples/resumedone/resume-samples

## What is in this folder

- `src/sample.html` and `src/hub.html`: the two pages, rendered once from the prototype. `project.mjs` fills in the asset path, the site address and the banner text (EN or FR).
- `assets/hub.js`: the hub's category chips, search, See more and Show 12 more samples. Without JavaScript the hub still shows every chip and the first 12 samples.
- `assets/img/`: thumbnails, logo and icons. `sample-cv-full-stack-developer.webp` is the sample resume as an image at 2x (794 x 1123), the way the live page shows its preview.
- `assets/og/resumedone/`: share images for the sample page and the hub.
- Colours are tokens from `design-system/tokens.css`. Six were added for these pages: `--samples-chip-bg`, `--samples-chip-fg`, `--samples-card-bg`, `--samples-card-label`, `--samples-step-bg` and `--footer-divider`, all values from the live page.
- Links to other sample pages go to resumedone.co; only the Full Stack Developer page is in this project.

Review without the repo: https://claude.ai/artifact/SFQ6pN3sMrmF68Ld11Xm2v has the three pages as they are. Move between them with the links in the design: the breadcrumb and the first hub card for the hub, the language link in the header for the FR banner (hidden on phones, as in the design). Resize the window to see the other widths.

## Change on 24 Dec 2026: CTA banner under the sample

Requested: a CTA banner on all resume sample pages (EN and FR), directly under the resume preview image. The text is fixed and the same on every page.

| | EN | FR |
| --- | --- | --- |
| Headline | Like this resume? | Ce CV vous plaît ? |
| Subline | Make it yours, or start with a blank one. | Personnalisez-le ou partez de zéro. |
| Button 1 | Use this template | Utiliser ce modèle |
| Button 2 | Create my resume | Créer mon CV |

- Button 1: same action as the existing Use this template button. Button 2: opens the classic builder, blank.
- Layout from the first dev build (24 Dec), refined: one centred column, headline, subline, then the two buttons side by side; stacked and full width below 600 px.
- Banner: `--dashboard-bg` `#F5F8FC`, no border, radius 12 px, padding 32 px 24 px (24 px 16 px on phone), 16 px below the preview card. Same surface as the preview card, so it reads as part of the sample, not a separate ad.
- Buttons: same size and same label weight, different fill (design decision, 24 Dec: in the first build they looked like two equal choices). Two equal columns (`repeat(2, minmax(0, 1fr))`), max 480 px wide in total, 12 px gap, 52 px high, radius 12 px, 18/700 label.
  - Use this template: filled primary, `--button-primary-bg` `#1688FE`, white label.
  - Create my resume: outlined secondary, white fill, 1.5 px `--button-secondary-border` edge and `--button-secondary-fg` label.
  - Reason: one main action per view. The page is about this sample, so using it leads; starting blank is the alternative. On phones the sticky Use this sample bar is also on screen, so two filled buttons in the banner would make three. **The request was two buttons of equal size and weight: size and label weight are kept, the fill is not. Confirm with the product owner before shipping.**
- Hover and press, the same on every button of the sample page and the hub (24 Dec):

| Kind | Buttons | Hover (fine pointers only) | Pressed |
| --- | --- | --- | --- |
| Filled | Use this template, Get started, Use this sample (sidebar and phone bar) | `--button-primary-bg_hover` `#0F73DB`, label stays white | `--button-primary-bg_active` `#1057BD`, scale 0.97 |
| Outlined | Create my resume, Show 12 more samples, Skip it, write my CV from scratch | fill `--bg-brand-subtle` `#EDF8FF`, label and edge `--link-hover` `#0F73DB` | fill `--bg-brand-subtle`, scale 0.97 |
| Text | Read more, See more, Write my CV from scratch | label `--link-hover` | scale 0.97 |

  150 ms colour change, 160 ms press, ease-out. No scale with reduced motion. Fixes the live Use this sample buttons, whose white label turned blue on hover because only the generic link hover applied.
- Icons, Phosphor regular 20 px, before the label: `PencilSimple` on Use this template, `Plus` on Create my resume. Same weight, quicker to tell apart.
- Headline is a `<p>`, 24/32 bold `#1D2C43`, `text-wrap: balance`; not H1 or H2. Subline 16/24 medium `#7171A6`, 6 px under it. 20 px from text to buttons. Set `lang` on the banner for the FR copy.
- Tracking, one event per button: `sample_cta_use_template` and `sample_cta_create_resume` (in the prototype as `data-track`). Send the page slug and locale with each.
- French "Ce CV vous plaît ?" keeps the narrow no-break space before the question mark (U+202F).
- **Open question for dev, before shipping:** confirm that Use this template opens the builder prefilled with this sample's content. If it only applies the design, tell the product owner first.
- In this project: `src/sample.html` (banner markup and CSS), `project.mjs` (EN and FR text).

## Change on 24 Dec 2026: Get started more visible

Requested on `/resume-samples/contract-administrator`: the Get started button should stand out more. The live button is white on a white header, so only its shadow marks it as a button. It becomes the primary button. Applies to the header on the sample pages and the hub, EN and FR.

| | Live (before) | New | Token |
| --- | --- | --- | --- |
| Background | `#FFFFFF` | `#1688FE` | `--button-primary-bg` |
| Label | `#4F5E75`, 15/600 | `#FFFFFF`, 16/600 | `--button-primary-fg` |
| Shadow | `0 6px 24px rgba(20,20,31,.12)` | none | |
| Hover | - | `#0F73DB` | `--button-primary-bg_hover` |
| Pressed | - | `#1057BD`, scale 0.97 (no scale with reduced motion) | `--button-primary-bg_active` |

- Unchanged: 40 px high, 20 px side padding, radius 4 px, position, label and link.
- Use this template stays the main action: 52 px high and 18/700, against 40 px and 16/600 here.
- If the header component is shared with other pages, limit the change to the resume samples routes until the product owner confirms it for the rest.

## Decision 22 Dec 2026: keep the page as built

Decided: the sample page stays as built on feat; nothing in the layout changes (the header button changed on 24 Dec, see above). The Compact and Fit screen alternatives from 21 Dec are not adopted and are not in this repo.

## Not design

- Cashier bullets run together in one paragraph: content from the generator, back end is regenerating it.
- Cashier industry is Retail, which is not a hub category, so the breadcrumb cannot link it (found 18 Dec). 21 Dec: Retail is in the generation sheet but not on the hub, and searching Retail does not find Cashier. The hub categories and the sheet categories must be one list. Until then, render a category crumb with no hub page as plain text, not a link.
