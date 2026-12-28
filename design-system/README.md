# Great Ponton

One design system for every Great Ponton product on the FEF platform: Resumedone, Dream Resume, CV Elevator, Elegant CV, CV-Lite and the brands that follow. The builder, components, templates and tokens are shared; each brand changes only its mark, accent colour and marketing pages (see `brands.md`). Resumedone is the reference brand: every component was first matched to the live Resumedone builder (Contact details → Experience → Education → Skills → Summary → Finish → Download). This folder is the main source: colours and spacing are the tokens in `tokens.css` and `tokens.json`, brand colours are in `brands.css`. Component shapes, sizes and states were checked against the live builder on resumedone.co, and where the two differ the live builder wins.

## Brands

What changes per brand is listed in `brands.md`: mark, wordmark, accent, hero type and the steps before the builder. Rules for adding a brand:

- Start from the shared components. Only the mark, the accent tokens and marketing-page colours change; the builder keeps brand blue `bg-brand-solid` on every brand.
- Brand-only components live in a `Brand - <name>` card group (for example **CveHeader** and **HeroUpload** under *Brand - CV Elevator*).
- A page that ships on several brands is one master with a brand switch, laid out one canvas page per brand (as in the AI Resume Translator project), each with its own OG image.
- Text and icons on a coloured CTA follow the lightness of the fill. Light fills (OKLCH L above 0.6, such as amber) take dark text, `wordmark`; dark fills take `text-white`. Aim for 4.5:1, keep the brand colour and change the text. Main CTAs that copy a live site keep its white text: Resumedone coral and brand blue, CV Elevator orange. That is the only exception, confirmed 25 Dec 2026, and those CTAs still fail WCAG AA (coral 2.74:1, orange 2.85:1). A white or outlined button takes the brand colour for its text. Decided 24 Dec 2026.
- Check every brand accent for contrast before using it as a button fill: several brand oranges fail 3:1 with white text.

## Projects using this system

| Project | Brands | What it adds |
| --- | --- | --- |
| [Resumedone App - Live Clone](https://claude.ai/artifact/SkZRqugRCYXa5QLWAPzhXq) | Resumedone | 1:1 copy of the shipped app, source of the Live and Screen cards |
| [ATS Score](https://claude.ai/artifact/Wt9kac3qkrTkx9fUxv1vs8) | Resumedone | ATS components (see below) |
| [AI Resume Translator](https://claude.ai/artifact/BU1fRAfJMRAbe4oRjDxSbk) | Resumedone, Dream Resume, CV Elevator, Elegant CV | Tool landing per brand, OG image per brand |
| [Resume Template Landing Page](https://claude.ai/artifact/Y8Jr6qpioNBSv5U5qS3caq) | Resumedone, Dream Resume, CV Elevator, Elegant CV | Landing scale and breakpoints; four page types (Resume templates, With photo, Word, ATS) per brand at the full viewport set, OG image per brand |
| [Resume Samples SEO rework](https://claude.ai/artifact/HmSS9BbudWzXayvJg1Th4Q) | Resumedone | Samples hub, category and sample pages. Link not found when checked on 25 and 28 Dec 2026. The current pages are in GP Design, `projects/resume-samples`, with a [preview](https://claude.ai/artifact/SFQ6pN3sMrmF68Ld11Xm2v) |
| [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) | Resumedone | Share group |
| [Resumedone Resume to Website (.cv) - Redesign](https://claude.ai/artifact/3cDMh3AoqpLfJb6aUSU38S) | Resumedone | In progress (14 Dec): URL import hero (**UrlImportField**), per-viewport landing type steps. Until 25 Dec 2026 this row was called "Resumedone LinkedIn to Resume - Redesign" |
| [CV Elevator Landing - A/B Test](https://claude.ai/artifact/9D1ZjeDuWHfUXcGNFH9Cbe) | CV Elevator | Brand - CV Elevator group, upload dropzone with all states, landing spacing rules, 54-language check |
| [CV-Lite Dashboard - Redesign](https://claude.ai/artifact/UGkNJQQozTjP9VRBXdbaPV) | CV-Lite | In progress (14 Dec): Brand - CV-Lite group, three dashboard directions, 54-language dashboard with RTL |
| [AI Cover Letter landing - Prototype](https://claude.ai/artifact/868VKmSZq8AS751dkEtyiQ) | Resumedone, Dream Resume, CV Elevator, Elegant CV, CV-Lite | Landing ends in the live cover letter builder, copied 1:1 (LiveCoverLetterBuilder) |
| [Resumedone AI Cover Letter Generator - Landing](https://claude.ai/artifact/YAp1RNc1j7kFZ9iGfpfbon) | Resumedone, Dream Resume, CV Elevator, Elegant CV, CV-Lite | Design canvas of the AI Cover Letter landing: one hero per brand, upload card states, dev, motion and SEO handoff |
| [Resumedone Canva Alternative - Landing](https://claude.ai/artifact/MwvKwgbiT2F2vyLYYeJqgh) | Resumedone | Comparison landing at the full viewport set, OG image, SEO and GEO handoff |
| [Resumedone CV and Resume Templates - Geo landings](https://claude.ai/artifact/324mALtpU8gz9EXdvbw7D8) | Resumedone | UK, UAE and US template landings at the full viewport set, OG image per country |
| [GP Design](https://github.com/omaraazees/gp-design) | Resumedone, Dream Resume, CV Elevator, Elegant CV, CV-Lite | Landing pages in code, and the home of this folder: [CV templates by country](https://claude.ai/artifact/U4FQSPRX36R7hDhLdbYPqf), [Resume proofreader](https://claude.ai/artifact/2cJ9SDfezvWM5cwf7WMNNU) and [Resume samples](https://claude.ai/artifact/SFQ6pN3sMrmF68Ld11Xm2v) |
| [Builder share images](https://claude.ai/artifact/SeHNKd8odEmJ4fvTgH6hZ2) | Resumedone, Dream Resume, CV Elevator, Elegant CV, CV-Lite | One Open Graph image of the builder per brand, 2400 x 1260. Only the product in the image: no logo, brand name, headline or phone mockup. Code: `projects/builder-og` |

## How to use it

- Load `tokens.css` and `components/bundle.css`, then write plain HTML with the `fef-` classes. Images, fonts and icons are plain files referenced by relative path (`assets/<Group>/<file>`, `fonts/…`, `icons/…`); nothing loads from the old artifact's `/_blob/` store. Images that had no named group sit in `assets/Uploads/` as `<id>.<ext>`. There is no JS bundle; each component's README shows its markup.
- Use semantic tokens (`text-primary`, `field-border_focus`) rather than raw hex.
- For a landing page on several brands, load `brands.css` after `tokens.css`, set `data-brand` on `<html>`, and style CTAs, headline accents and badges with its slots (`--cta-bg`, `--headline-accent`, `--badge-bg` ...).
- Put forms on `bg-secondary` (#F7F7FC): the floating field labels take that colour to cut the input border.

## Typeface

**Gilroy**, loaded in production as one family per weight: Bold (700) for titles and links; SemiBold (600) for buttons, input values, field labels and section titles; Medium (500) for leads, step labels, options and checkbox labels; Regular (400) for tooltips and error text. The four weights (Regular, Medium, SemiBold, Bold) are bundled in `fonts/` as OTF and registered in the type tokens, so every card renders in Gilroy; Plus Jakarta Sans stays in the stack only as a fallback.

## The builder page

- **Two halves.** Form column on the left (fields 362px wide in two columns, 30px apart, 28px between rows), live resume preview on the right on a grey ground.
- **Top stepper** across the form column; the current and finished steps turn brand blue.
- **Space under the stepper** (approved 28 Dec 2026, not live yet): **24px** from the bottom of the stepper to the title. Live has 50px (20px panel padding + 30px), which pushes the form down for no reason. The space above the stepper stays 20px and the title keeps 15px below it. All six steps share this space, so change it in all of them together, or the title jumps between steps. 980px and up only; the mobile header is unchanged. The Screen cards still show live. First used in `projects/best-resume-layout`.
- **Scrollbars of the form and the preview** (approved 28 Dec 2026, not live yet): thin and quiet, in place of the wide grey bar on live. `scrollbar-width: thin`, no track, thumb `text-secondary` at 35%, 60% while the pointer is over that half. Use the standard properties, not `::-webkit-scrollbar`, which switches off the overlay scrollbar on a Mac.
- **Step heading:** 34px bold title with the first words in brand blue ("**Tell us** about your skills"), then a 15px lead in `text-secondary`.
- **Fields** are 48px, radius 8, flat (no shadow), with the uppercase label chip on the top border. Required fields say "(REQUIRED)" in the label. Placeholders are realistic examples.
- **Validation is inline:** a green check block inside the field when valid; red border, alert icon and an 11px message when not.
- **List sections** (employment, education, skills, links) use a dashed "Add …" row, a one-line note under it, and collapsible entries.
- **Footer of each step:** Back (text, left) and "Next: <step>" primary with an arrow (right).
- **Autosave** shows as a small "Saved" pill.

## Visual foundations

- One brand colour, blue `bg-brand-solid` (#1688FE), for actions, links, active steps and focus. Green only for validation and skill level.
- Text greys have a lilac tint: `text-primary` (#33334F) titles, `field-text` (#484870) values, `text-secondary` (#7171A6) leads and labels, `text-heading` (#262B33) section titles.
- Radii: 4px buttons, 8px fields, cards and editor, 10px tooltips, full for toggles and swatches.
- Depth is rare: only the open select menu (`shadow-menu`) and the AI button (`shadow-ai`).

## Landing pages

The public landing pages (Resume Template Landing, tool landings such as the AI Resume Translator) use the same Gilroy and colours as the builder, with their own scale, in tokens.json:

- **Type:** the *Landing* group: `landing-display` 64px hero H1, 52px on tablet and 36px on mobile (first words in `text-brand-primary`), `landing-title` 40px section H2, `landing-subtitle` 22px card H3, `landing-lead` 18px, `landing-body` 16px, `landing-eyebrow` 14px bold. Headings in `wordmark` (#1D2C43), text in `text-secondary`.
- **Width:** content capped at `landing-container` (1200px); header, sections and CTA band all use side padding `max(16px, (100% - 1200px) / 2)` so their edges line up. FAQ and reading columns: `landing-container-narrow` (880px).
- **FAQ:** always centered: section title centered, question column centered under it, question and answer text left-aligned. No split layout with the title on the left. See **Faq**.
- **Rhythm:** sections alternate white (`spacing-section-lg`, 96px top and bottom) and `dashboard-bg` (`spacing-section-md`, 80px). Footer and CTA band inner padding: `spacing-section-sm` (64px).
- **Shapes:** cards and panels `radius-lg` (12px), icon tiles `radius-md` (8px), pills `radius-full`. CTA buttons are the **CtaButtons** pair (52px, radius 12).
- **Icon tiles:** solid tile with a white Phosphor icon, colours from **VisualPanel**: blue #5B9BF8, pink #F28B9A, yellow #F2C14E.
- **Translation-safe:** all copy is HTML text (none inside images), rows wrap, no fixed widths on text, so longer languages fit.
- **No invented social proof:** no ratings, user counts or customer logos unless the team supplies real ones; show the product instead.

### Viewports and breakpoints

Design and hand off at the widths front end builds and checks against, so every px value in the design matches the coded page:

- **Desktop:** artboards 1440px wide, the reference width for review and QA. Never zoom or scale a page to fit another artboard width; build it at the real viewport.
- **Mobile:** 390 x 844 (iPhone 12 to 15). Every landing page has a mobile artboard.
- **Tablet:** check at 768px, where layouts switch between one and two columns.
- **Full viewport set** for pages going into an A/B test or a multi-brand launch (used in the AI Resume Translator, Resume Template Landing and CV Elevator landing projects): 1920 x 1080, 1536 x 864, 1440 x 900, 1366 x 768, 768 x 1024, 414 x 896, 390 x 844, 360 x 800. Build one master page and render it at each width; do not draw each size by hand. The floating viewport switcher, with English labels, belongs on Claude Design canvases only. A coded landing shared for review is published as the page itself, without switcher, dashboard or iframe, so comments attach to the element. Lay a multi-brand project out as one canvas page per brand, one row per page type, the widths left to right, and the full-length masters underneath.

### Landing type steps

The LinkedIn to Resume landing steps its type per viewport instead of scaling it fluidly, the same way the spacing rules below step spacing. Desktop / tablet / mobile:

| Role | Size / line height |
| --- | --- |
| H1 | 64/72, 52/60, 36/44, letter-spacing -0.02em |
| Lead | 20/30, 18/28, 17/26 |
| H2 | 40/48, 34/42, 28/36 |
| H3 | 32/40, 28/36, 24/32 |

The `landing-display` token holds the desktop step, 64/72. Decided 25 Dec 2026: 64px replaces the older 52/57 on every new landing. Pages built with 52px before that date keep it until they are next reworked.

### Landing spacing

Set on the CV Elevator landing on 11 Dec and meant for every landing:

- Every padding, margin and gap snaps to the spacing scale in tokens.json: 2, 4, 6, 8, 11, 13, 16, 18, 20, 24, 28, 32, 40, 48, 64, 80, 96.
- Sections on white: 96 desktop, 80 tablet, 64 mobile (`spacing-section-lg`). Tinted bands: 80, 64, 64 (`spacing-section-md`). CTA band: 64 (`spacing-section-sm`). Section heading block to its content: 48. Feature panels: 48, 40, 24.
- No fluid `clamp()` spacing: values step per viewport, so no in-between sizes reach the build.
- Exempt: a header kept identical to live for an A/B test, and resume pages drawn inside illustrations (scaled documents).

### Upload on landings

Below 980px a landing never offers file upload (dev rule for every Great Ponton landing). The hero keeps only Create a new CV, and a sticky bottom CTA appears once the hero CTA has scrolled out of view. On desktop, upload uses **HeroUpload** and its six states.

Three exceptions, decided 25 Dec 2026. The Resume proofreader and CV templates by country landings show upload at every width, in the sticky bar too, because their visitors already have a resume. The AI Cover Letter landing also shows upload at every width. Any other landing needs a new decision.

### Languages

Landings ship in the 54 live languages. Text never sits in images, rows wrap, and buttons have a min-width instead of a fixed width. Arabic, Persian and Hebrew set `dir="rtl"`. Japanese uses `word-break: auto-phrase`, Korean `keep-all`, and Thai, Khmer, Hindi and Bengali headings get line-height 1.35. The font stack falls back to the matching Noto Sans family for each script. New translations need a native speaker's check before launch.

Breakpoints used on the landing pages:

| Width | What changes |
| --- | --- |
| 1240px / 1100px and below | hero visual stacks under the text, sticky side CTA becomes static |
| 767px and below | sticky bottom CTA appears ("Create my resume" or "Create my CV", full width, 52px, brand CTA colour) |
| 640px and below | H1 34 to 44px, H2 26 to 32px, section padding 56px top / 64px bottom, all content buttons full width (min 48px), header as in **SiteHeader**: logo, language and the Login icon |

## Accessibility notes

These pairs come from production and fall below WCAG AA. They are kept so designs match the product; flag them when you can:

| Pair | Ratio | Rule |
| --- | --- | --- |
| `field-placeholder` on white | about 1.7:1 | never put instructions only in a placeholder |
| white on `bg-brand-solid`, brand text on white | about 3.5:1 | brand text 14px+ only; button labels 16px semibold |
| `field-error-text` on `bg-secondary` | about 3.6:1 | error text is 11px in production; prefer 13px+ if you can change it |

## Resume accents

Resume templates are documented in `templates.md` and cover letter templates in `cover-letters.md`, with how each one looks without a photo or link icons.

`resume-accent-1` to `-6` are the template colours in the Accent color picker. They belong to resume templates, not to the app UI.

## Iconography

82 builder icons are in the **Icons** card and as source files in `icons/<name>.svg`, in their original colours, per-layer opacity and strokes (most brand blue or near-black; a few white for use on dark or brand fills; resume-section pictograms are multi-colour). Use them at their native size, recolour single-colour icons only through `currentColor`, and never recolour multi-colour ones. The Icons card lists each icon with its colour token.

For anything the FEF set does not cover, use **Phosphor** 2.1.1 (MIT): all 1,512 icons in all six weights (thin, light, regular, bold, fill, duotone), one sprite per weight in `icons/phosphor/`, plus a curated set of 110 standalone files. **Lucide** 1.92.0 (ISC) is also installed: all 2,197 icons plus 325 alias names in `icons/lucide/lucide.svg`, with stroke width set by the outer `<svg>`. Phosphor stays the default; use Lucide only when Phosphor has no fitting icon, and never mix the two in one control group. See the **IconPack** card for which pack and weight to use, the **Icon pack** section for every Phosphor name, tag and category, and the **Lucide** section for every Lucide name and tag.

## Pages

Besides the builder steps, the system covers the **Dashboard** (My resumes) and **EmptyDashboard**, the **TemplatePicker** (Create New) with its ribbons and the picker stepper, the **RecommendModal** (Resumedone and Dream Resume versions) and CV Elevator's **SmartChoiceModal**, the **PhotoPrompt** (Elegant CV, CV Elevator), **StartOptions**, **DetailChips** and the **Checkout** paywall behind Download. See also the Brands, Resume templates and Icons sections.

## ATS Score and SEO pages

- **ATS Score** (builder tab next to Form): **AtsIntro** to start, **AtsScoreHeader** in the form column or **AtsSectionChips** in the 600px panel and on phone, then one **SuggestionCard** per section, **SkillReview** for skills and **SectionResult** after each apply. Status colours: green `#0B7A62` / `#27CFB1` for done and gains, yellow `#FFC744` for sections to review, amber `#8A5A00` for removals. The CV never changes without the user's approval, so every step has Apply and Keep original.
- **Resume Samples** pages (hub, category, per-job sample): **Breadcrumb**, **SampleCard** grid and related row, **UseSampleCard** aside, **SampleContent** blocks and **Faq**.
- **Tool landings** (AI Resume Translator and similar): **NumberedSteps** for how it works, **LanguagePicker** for language choice, **Faq**.

## Cover letter builder (redesign)

> **19 Dec 2026: not used.** Decided: the builder must match the product 1:1, not a redesign. The AI Cover Letter landing now opens **LiveCoverLetterBuilder** (group *Live app - builder*, built by `tools/build_live_cover_letter_builder.py`). The cards below stay as an exploration only.

Redesign of the live builder at `resumedone.co/cover-letter/<id>/finish`, 19 Dec 2026, where the AI Cover Letter landing hands people over after Generate. Cards are in the **Cover letter builder** group, built by `tools/build_cover_letter_builder.py` (edit the script, then rerun it). Styles are in the *Cover letter builder* block at the end of `bundle.css`.

- **Problem with the live page:** one 4,200px scroll that opens on template, accent, font and size settings, then 14 personal and employer fields copied from the resume and a Profile Summary that repeats the letter, and only then the letter itself. People arriving from Generate want to read and fix the letter.
- **Structure:** header (title, Saved, the three AI tools as compact buttons), then **BuilderTabs**: *Letter* (greeting, body with toolbar and AI bar, closing, signature), *Details* (your details, employer, links, profile summary, with a note that they come from the resume) and *Design* (template thumbnails, accent, fonts, sizes, date and language). The preview pane and Next: Download stay as on every builder step.
- **Screens:** **ScreenCoverLetter**, **ScreenCoverLetterDetails**, **ScreenCoverLetterDesign** (1440 x 900) and **ScreenCoverLetterMobile** (390 x 844, sticky Preview and Next: Download bar).
- **Components:** **CoverLetterAiBar** (four labelled quick actions instead of grey icon-only buttons; idle, typing, working, done), **PhrasePicker** (salutation with the hiring manager's name first, closing with Show more), **SignatureField** (Type or Draw), **BuilderTabs**.
- **Icons:** the product's own, in `icons/resumedone-builder/` and the **IconsCoverLetterBuilder** card. Use them on builder screens; Phosphor only for what the set lacks.
- **Preview:** the live HTML templates (`Letter<Name>` cards) scaled into the pane, Tokyo by default. The sample letter belongs to the template library (Sarah Jenkins applying to Deloitte); the form shows the same data so form and preview agree.
- **Open points:** the AI bar states and Undo need the API's real behaviour; whether Profile Summary should stay at all, given it repeats the opening paragraph, is a product question.

## Share feature

From the [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) project (Dec 2026). A CV can be shared two ways: a read-only link at `resumedone.co/r/<slug>` (not indexed) and a public personal website at `<name>.cv` (indexed, can be switched off). Cards are in the **Share** group:

- **ShareButton** in the dark preview top bar, same for free and subscribed users (free users go to pricing).
- **ShareModal**: desktop modal (520px) and mobile bottom sheet, with two option cards.
- **CopyLinkField**: read-only URL with Open and a Copy button that turns green "Copied!" for 2s.
- **PublishSwitch**: 35 x 20 switch in a 44 x 44 hit area for the .cv website.
- **PublicPageChrome**: 70px dark header and footer CTA on the public CV page.
- **StatusCard**: "This resume is no longer available" for visitors, with a Reactivate membership action for the signed-in owner.
- **LinkPreviewImage**: the 1200 x 630 Open Graph image (tilted resume plus logo, no text in the image).

Status colours reuse the ATS set: copied and live state are green (`#0B7A62` text, `#70E6CB` border, `#F1F8F7` fill, `#19CCA3` live dot).

## LinkedIn to Resume (redesign, in progress)

From the [Resumedone Resume to Website (.cv) - Redesign](https://claude.ai/artifact/3cDMh3AoqpLfJb6aUSU38S) project, started 14 Dec 2026 on request to follow the structure of the Macaly LinkedIn-to-website page while keeping Resumedone's Gilroy, brand blue and Phosphor icons.

- Page order: pale blue `#EAF3FF` hero with a LinkedIn pill and **UrlImportField**, a LinkedIn profile to resume showcase with a template switcher, three illustrated steps on `#F5F8FC`, alternating feature rows with a tag pill, a 4-up "why not just export your LinkedIn PDF" grid, FAQ (the 9 live answers), and a closing `#EAF3FF` band with the field again.
- Product UI instead of mascots; the persona (Daniel Okafor) is invented, with no photos and no social proof.
- Open points: the FAQ links to a pricing section the live page does not have; the live comparison table became the 4-up grid (check whether SEO needs the table).

## CV Elevator landing (A/B test)

From the [CV Elevator Landing - A/B Test](https://claude.ai/artifact/9D1ZjeDuWHfUXcGNFH9Cbe) project (Dec 2026), variant B against the live cvelevator.app page. Cards are in the **Brand - CV Elevator** group:

- **CveHeader**: the live header, 104px desktop and 88px mobile, header CTAs in `#FFA41C`.
- **HeroUpload**: upload dropzone that mirrors the two real funnels (Improve my CV, Build new CV), with an "or" divider and Create a new CV under it. Six states: default, dragging, uploading, uploaded, unsupported file, upload failed. Buttons 56px, radius 6.
- Test metric: hero CTA clicks per visitor, counting Upload your CV clicks, files dropped on the zone and Create a new CV clicks. Secondary: upload completed.
- Share image: the project now has its own 1200 x 630 OG image (`OgImage`), alongside the per-brand OG images of the other landings.
- Page pattern: soft blue `#EDF4FF` to white hero, centred title with one orange word, product UI cards (ATS check, translate, cover letter, job-specific CVs, AI photo) on `#EDF4FF` panels instead of illustrations, a `#F5F8FC` facts strip, How it works as selectable steps with time pills.
- Landing orange: CTAs `#F17634`, text and links `#C2531B`, tint `#FFF3EA`, pill text `#A64712`. White on `#F17634` is 2.85:1 and fails; text in `#C2531B` passes (4.6:1).
- No social proof anywhere (legal). The Budapest, Riga, Chicago and Rotterdam template previews in that project still contain lorem ipsum.

## CV-Lite (support pages and dashboard redesign)

From cv-lite.com/contact-us, help.cv-lite.com and the [CV-Lite Dashboard - Redesign](https://claude.ai/artifact/UGkNJQQozTjP9VRBXdbaPV) project (Dec 2026). Cards are in the **Brand - CV-Lite** group.

- **Grid canvas**: `bg-secondary` with 1px `cvlite-grid-line` lines every 40px, behind contact, help center and dashboard. Content always sits on white cards.
- **Help center**: **CvlHelpHero** (title with the last words in brand blue, search with an inside button, popular chips), **CvlArticleList**, **CvlTopicAccordion**, **CvlStillNeedHelp**. Live type: title 36/54 Bold, lead 18/27 Medium, card titles 18/27 SemiBold, section titles 24/36 SemiBold.
- **Contact**: **CvlContactCard**, radius 16, `shadow-cvlite-card`, 300px 3D illustration beside the form.
- **Dashboard redesign** (in progress, not live): **CvlSideNav** with the 9 tools from the Figma sidebar and Pro pills (`cvlite-pro-bg`, `cvlite-pro-fg`), **CvlResumeCard** with a progress status, **CvlActionMenu**, **CvlDeleteConfirm**. The live floating Create bar that covered cards is removed; on phones a sticky bottom bar holds Create new resume.
- Upgrade: brand-blue button in a card instead of the live orange gradient, which fails contrast with white text.
- Which tools are Pro, and the completeness score behind the progress bar, still need product confirmation.

## Audit fixes (Emil Kowalski pass)

Applied on top of the live look on 9 Dec 2026. Brand and status colours are unchanged; every rule is in the "Emil Kowalski audit" block at the end of `bundle.css`.

- **Focus**: 2px `focus-ring` (navy `#1d2c43`) outline with 2px offset on every control; inputs get a soft blue halo. Brand blue is never the ring.
- **Type**: error text 13px with a warning icon (was 11px, colour only). Step labels 12px with 0.05em tracking. Field labels 0.04em. Page titles balance, leads wrap pretty. Prices and save status use tabular numbers. Inputs are 16px on touch screens so iOS does not zoom.
- **Surfaces**: one navy-tinted shadow ladder, three layers each (`shadow-md` raised, `shadow-lg` and `shadow-menu` overlay, `shadow-xl` and `shadow-modal` modal, `shadow-raised-hover`). Modals and cards use `radius-lg`; menu corners follow `radius-md`. Template images get a 10% inner outline. Entry dividers are hairlines on 2x screens.
- **Hit areas**: icon buttons, entry actions and toolbar tools reach 40px on desktop and 44px on touch through `::before`, without changing their drawn size. Checkbox and toggle rows are at least 40/44px.
- **Narrow screens**: below 560px the stepper keeps the dots and shows only the current label (at 390px the labels pushed the page to 519px wide).
- **Disabled**: no shadow, `not-allowed` cursor.
- Contrast gaps from the audit (brand blue text, placeholder, error text) stay as live and are listed under Accessibility notes.

## Motion

Motion here is feedback, not decoration. Tokens live in the `motion` group and as CSS variables (`--ease-out`, `--duration-menu` and so on); every rule is in the Motion block at the end of `bundle.css`. Colours did not change: the hover colours are the live ones, only gated and eased.

- **What moves**: buttons and CTAs scale to 0.97 on press (icon buttons 0.92). Select menu grows from the field (0.95 plus 4px, 180ms). Modals scale in from 0.97 (220ms). Tooltip 0.97, 125ms. Banners that appear after an action rise 8px. Checkbox tick pops in. Template card Select rises 6px on hover and on keyboard focus.
- **What does not**: arrow-key highlight inside the menu, typing, anything on page load (a banner only animates with `data-enter`), text links and the Back link.
- **Easing**: `ease-out` for enters, hovers and presses; `ease-in-out` for things already on screen that resize; `ease-drawer` for modals; `ease-exit` only on exits of 150ms or less. Never `transition: all`.
- **Exits**: add `data-closing` to `.fef-menu`, `.fef-modal`, `.fef-recmodal`, `.fef-smart`, `.fef-photo` or `.fef-banner`, wait 150ms, then remove the node.
- **Touch**: hover border, shadow and colour only apply with a real pointer (`hover:hover`). On touch, the template card Select is always visible.
- **Reduced motion**: movement is removed, fades and colour stay, so state changes still read.
- Only `transform` and `opacity` move. Durations stay within 100 to 250ms in the product.

## Live app reference (resumedone.co)

On 9 Dec 2026 the logged-in app was copied 1:1 into the [Resumedone App - Live Clone](https://claude.ai/artifact/SkZRqugRCYXa5QLWAPzhXq) canvas: dashboard, the six builder steps (Contact details, Experience, Education, Skills, Summary, Finish) and the Preview page, each at 1440 x 900 and 390 wide. Every element carries the browser's computed styles, so the canvas is the reference for what ships today; the components above are the cleaned-up versions to design with.

The pieces that come back on several screens are also cards here, in the four **Live app** groups (dashboard, builder, preview, mobile), each named `Live…` with a README of its measured size, type, colours, radii and shadow. Where a Live card and a system component disagree, the Live card is the shipped look.

The cover letter builder (`/cover-letter/<id>/finish`) was copied whole on 19 Dec 2026 as **LiveCoverLetterBuilder**: the product's own DOM and CSS at desktop, tablet and mobile widths, with fonts from the system. See its README.

What the live app does that the system did not spell out yet:

- **Layout.** Dashboard: 80px top bar, 270px side nav, content card on `#F5F8FC`. Builder and Preview: the screen splits 720 / 720, form column 620 wide, resume preview on the right; each side scrolls on its own.
- **Builder chrome.** Stepper 50px tall with labels in caps, Back and Next row at 48px, Next as a filled `#1688FE` button with an arrow.
- **Fields.** 48px fields with the floating caps label on the border and a green check square on the right once valid.
- **Summary step.** Fixed-height editor that scrolls inside, toolbar under the text, Improve with AI button with a red count badge, and an AI voice transcription row on mobile.
- **Finish step.** AI superpowers card (Translate resume, Proofread resume) above Resume formatting (template, accent colour, title and body font, language).
- **Preview page.** Dark 70px top bar with the Download button, 408px sidebar with Template / Font tabs, accent colours and the template grid.
- **Mobile.** 75px header with logo, language and avatar; builder steps get a header with the step name and an x/6 counter, and a 64px bottom bar with the Next button.

Captured with a test account: emails are swapped for @example.com, the resume photo for a placeholder, and the ATS template thumbnail has no asset yet. Hover, focus and scroll states are not in the capture.

### Live screens

The 16 full screens are also cards here, in the **Live screens - desktop** and **Live screens - mobile** groups, named `Screen…` (ScreenDashboard, ScreenContact, ScreenExperience, ScreenEducation, ScreenSkills, ScreenSummary, ScreenFinish, ScreenPreview, each with a `…Mobile` twin at 390px). Use them to see a Live card in its real context, or as the starting point when a design changes a shipped screen: copy the screen, change only what the brief asks, and every untouched part still matches production.

### Matching rules (corrected 10 Dec 2026)

The first copy was checked side by side against live at both widths and these mismatches were fixed. Keep the same rules when you rebuild a live screen by hand:

- **Form controls inherit text.** Buttons, inputs and selects take the font, size, spacing and alignment of their parent, as on live. Without this a browser falls back to 13.33px Arial, which made the mobile Next buttons too small.
- **No border unless live has one.** Buttons and fields set every border side to none unless the live style draws it, and inputs use `box-sizing: border-box`. The default button border was the grey line on both sides of Add Employment, and the default box model broke the field widths.
- **Alignment values.** Live uses `flow-start` / `flow-end`, which only Chrome reads. They are written as `flex-start` / `flex-end` so the stepper dots line up everywhere.
- **Heights are fixed to live.** A box that is 75px on live is 75px here, even if its content would push it taller (the mobile dashboard header grew to 97px before this).
- **Visible borders keep their colour.** Where live draws a border in black, the colour is written out instead of left to `currentColor` (the avatar dropdown caret had turned blue).
- **Small details:** the footer company line (GREAT PONTON LIMITED and the Dublin address) is filled in, the Preview template check has its drop shadow, and the mobile Preview header keeps live's right-to-left order (close on the left, Download on the right).
- **Gilroy weight follows the family name** (gilroyMedium is 500, gilroySemiBold 600), not the separate weight value, so labels such as "My Photos" and "Untitled" keep live's width and do not wrap or truncate.

## Known gaps

- **Template fonts**: every template font except two loads from Google Fonts. Kelson Sans (Shanghai titles) and Butler (one Rotterdam heading) are not on Google Fonts and were not in the local assets, so they fall back to Montserrat and Playfair Display. Arial (Kiev, Monte Carlo) uses the system font, with Arimo from Google Fonts as a metric-compatible fallback.
- **Payment form** after *Continue* on the checkout was not opened, since it takes card details.
- **Testimonial avatars** on the checkout are customer photos and are not copied.
