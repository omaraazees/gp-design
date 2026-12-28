# Handoff - Resume samples

The Resumedone resume sample page and the samples hub, as built on feat, with the changes requested since: a CTA banner under the sample and a more visible Get started button (24 Dec 2026), and the Create my resume with AI actions (26 Dec 2026).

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

- `src/sample.html` and `src/hub.html`: the two pages, rendered once from the prototype. `project.mjs` fills in the asset path, the site address and the text of the sidebar buttons, popup and banner (EN or FR).
- `assets/hub.js`: the hub's category chips, search, See more and Show 12 more samples. Without JavaScript the hub still shows every chip and the first 12 samples.
- `assets/img/`: thumbnails, logo and icons. `sample-cv-full-stack-developer.webp` is the sample resume as an image at 2x (794 x 1123), the way the live page shows its preview.
- `tools/sample-image.mjs` draws that image from the design system's `TemplateBudapest` (28 Dec 2026), so fonts, contact icons, timeline and spacing are the template's own. Skills sit in the sidebar, as on the live sample pages. To change the resume, edit the text in the script and run it again.
- `assets/og/resumedone/`: share images for the sample page and the hub.
- Colours are tokens from `design-system/tokens.css`. Six were added for these pages: `--samples-chip-bg`, `--samples-chip-fg`, `--samples-card-bg`, `--samples-card-label`, `--samples-step-bg` and `--footer-divider`, all values from the live page.
- Links to other sample pages go to resumedone.co; only the Full Stack Developer page is in this project.

Review without the repo: https://claude.ai/artifact/SFQ6pN3sMrmF68Ld11Xm2v has the three pages as they are. Move between them with the links in the design: the breadcrumb and the first hub card for the hub, the language link in the header for the FR banner (hidden on phones, as in the design). Resize the window to see the other widths.

## Change on 26 Dec 2026: Create my resume with AI

Requested: a way to start with AI in three places on every sample page. **This section replaces the 24 Dec section below wherever the two differ** (banner text, button fill, width, icons, the phone bar).

| Place | Actions, in order | Look |
| --- | --- | --- |
| Sidebar, above the sample details | Create my resume with AI, Use this template | outlined, filled |
| Resume image | Create my resume, opens the popup | touch: outlined button. Mouse: the pointer carries the label |
| Popup | Create my resume with AI, Use this content to create my resume | filled, outlined |
| Banner under the resume | Use this template, Create my resume with AI | filled, outlined |
| Bottom bar, up to 1100 px | Use this template, as on the live site | filled |

| Text | EN | FR (draft, needs a native check) |
| --- | --- | --- |
| AI button | Create my resume with AI | Créer mon CV avec l’IA |
| Image button | Create my resume | Créer mon CV |
| Popup headline | Like this resume? | Ce CV vous plaît ? |
| Popup text | Create your own professional resume in minutes with AI. | Créez votre CV professionnel en quelques minutes avec l’IA. |
| Popup button 2 | Use this content to create my resume | Utiliser ce contenu pour créer mon CV |
| Banner subline | Edit this one, or create your own with AI. | Modifiez celui-ci ou créez le vôtre avec l’IA. |

- **Links.** Create my resume with AI goes to the builder, `/onboard/start`. Use this template and Use this content to create my resume need the builder prefilled with this sample; they are `#` in the prototype. Confirm that both do the same thing.
- **Filled button.** Use this template keeps the blue fill and arrow it has on the live site (sidebar and bottom bar), and leads the banner. Create my resume with AI is the outlined button next to it, above it in the sidebar and second in the banner, so the same action looks the same in both. In the popup AI is the first action, so there it is filled. White on `#1688FE` is 3.5:1, the approved exception for CTAs that match the live site.
- **Buttons.** 52 px high, radius 12 px, 18/700. AI has no icon in the sidebar and the popup has none: the labels are long and must fit in 54 languages, so they wrap instead of being cut. The banner buttons have icons, see Banner icons. Height is a minimum (`min-height`) in the sidebar and popup.
- **Resume image.** The whole picture opens the popup. With a mouse there is no separate button: over the resume the pointer becomes a blue arrow with a Create my resume label (20/24 bold, white on brand blue, radius 24 px, 4 px at the corner next to the arrow), and the resume gets a 3 px brand blue edge. The arrow follows the mouse exactly, with no easing; the label grows from scale 0.9 in 160 ms, goes to 0.95 while pressed, and switches to the left of the arrow near the edge of the screen. `#ai-open` is still a real button: it covers the resume and is drawn empty. Tabbing to it shows the arrow in the middle of the visible part. Without JavaScript the normal pointer stays. On touch nothing changes on hover, so the outlined button sits at the bottom of the image.
- **Rejected for the hover.** A button that is always visible, centred, follows the mouse or sits on a dark layer; a frame that fills blue; a preview of the empty template; a full blue fill; a swinging label; labels per section; a lens; a round pointer. The pointer won because the resume stays readable and the action is named where the visitor is looking.
- **Popup.** Native `<dialog>`, max 480 px wide, radius 12 px, `--shadow-modal`, `--overlay`. Opens in 220 ms from scale 0.96, closes in 150 ms. CSS transitions, so it can be closed while it opens. Closes with the cross (44 px), Escape, a click on the backdrop, or a link; focus returns to the image button. The page behind does not scroll or shift.
- **Bottom bar.** Slides away while the banner buttons are on screen, so the same button is not shown twice.
- **Reduced motion.** The popup only fades, the pointer label appears without scaling; the bar switches without sliding.
- **Banner layout.** Button row max 640 px; below 720 px the buttons stack, max 400 px.
- **Banner order.** Primary (Use this template) on the left, secondary (Create my resume with AI) on the right. Stacked on phones with the primary on top.
- **Banner icons** (28 Dec 2026), Phosphor strokes, 20 px, 10 px before the label. Create my resume with AI has the `file-plus` from the CV templates pages: on hover the page tips 6 degrees and its plus grows to 1.3. Use this template has `pencil-simple`: on hover the pencil leans 8 degrees and draws a line under itself. Both use `--spring-soft` for 550 ms in and 260 ms ease-out back, as transitions, so leaving early turns them around. With reduced motion nothing moves; the line only appears. Touch has no hover, so the icons are still.
- **What to include.** The number tile and its text are centred on each other (28 Dec 2026), at every width.
- **Tracking** (`data-track`): `sample_sidebar_create_ai`, `sample_sidebar_use_template`, `sample_preview_open`, `sample_popup_create_ai`, `sample_popup_use_content`, `sample_bar_use_template`. The banner keeps `sample_cta_use_template` and `sample_cta_create_resume`.
- The breadcrumb and See all IT samples now link to the hub.
- Checked in Chromium at 1440, 768, 390 and 320 px, EN and FR. Still to check on a real iPhone: scroll lock behind the popup.

## Change on 24 Dec 2026: CTA banner under the sample

The 26 Dec section above is newer and wins where the two differ.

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
