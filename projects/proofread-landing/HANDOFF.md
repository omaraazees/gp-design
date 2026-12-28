# Handoff - Resume proofreader

Landing page for the Proofread resume feature. Resumedone in the 54 languages of the live site, and Dream Resume, CV Lite, CV Elevator and Elegant CV in English. Not final.

| Brand | Route | Main query | Order of the sections |
| --- | --- | --- | --- |
| Resumedone | `/ai-resume-proofreader` | ai resume proofreader | answer, checks, steps, compare, checklist, hand, ats, faq |
| Dream Resume | `/ai-resume-proofreader` | resume typo checker | answer, checks, steps, compare, checklist, hand, ats, faq |
| CV Lite | `/ai-resume-proofreader` | resume grammar checker | answer, checks, steps, compare, checklist, hand, ats, faq |
| CV Elevator | `/ai-cv-proofreader` | cv spell checker | answer, checks, steps, compare, checklist, hand, ats, faq |
| Elegant CV | `/ai-cv-proofreader` | cv proofreading | answer, checks, steps, compare, checklist, hand, ats, faq |

The main queries of the four new brands are a choice of ours, without search volumes. The routes of those brands were not checked against their live sites.

## Get this project

This clones only this project and the shared files it needs. Node is the only requirement, there is nothing to install.

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/gp-design.git proofread-landing
cd proofread-landing
git sparse-checkout set projects/proofread-landing shared design-system preview
node serve.mjs   # http://localhost:4810/preview/proofread-landing
```

**Review preview**: https://claude.ai/artifact/2cJ9SDfezvWM5cwf7WMNNU holds all five brands and the 54 languages of Resumedone, as pages without a frame. A small bar on top switches brand.

Live route: `/ai-resume-proofreader`, other languages at `/<lang>/ai-resume-proofreader`, next to `/ai-resume-translator`. It returned a 404 on 24 Dec 2026, so it is free to use.

## Decision

Three directions were compared on 24 Dec 2026. **Editor** was chosen: the hero is the Proofread panel of the product next to a resume, because it is the easiest to translate.

- Kept from the product: groups by resume section, before and after with the sentence around it, Apply fix, Dismiss, Undo, Apply all. The resume itself carries no marks, because the product has none.
- 4 sample mistakes instead of 7: a repeated address, a repeated skill, a typo and a grammar mistake (27 Dec 2026, was 3).
- Rejected, Red pen: the headline was a typo corrected in the text ("tpyo"). It needs a new joke in every language, and a crawler reads the wrong word in the H1.
- Rejected, Before / after slider: it shows the result and not the feature, and it depends on red marks in the resume that the product does not have.

Three sections were compared as variants on 25 Dec 2026:

- **Comparison: Same typo.** Rejected: the table (nothing to see), Versus (a switch hides one rival) and Work left (a score out of 5 that we gave ourselves).
- **Own checks: Marked.** Replaced on 27 Dec 2026 by the checklist with 10 points. Rejected before that: four text columns, a checklist to tick (work that leads nowhere on a landing page) and a split panel.
- **What does it do: Lens.** A magnifier over the sample resume. The panel is `dashboard-bg` like the other pictures: on brand blue it pulled the eye away from the text. Rejected: Canvas (its connecting lines disappear on tablet and phone), Mosaic (the bento grid every product page has), Flow, Statement and a plain resume (not strong enough as a picture).

## The four other brands

Rebuilt on 27 Dec 2026, because the first versions looked too much like Resumedone. Since 28 Dec 2026 all pages have the same sections in the same order, so that they can be reviewed side by side. Each brand has its own hero, pictures, layout and text. Above the fold every hero shows its title and both buttons, from 360x560 to 1920x950.

| Brand | Idea | Hero | Sections of its own kind |
| --- | --- | --- | --- |
| Dream Resume | The app window | Workspace: the resume in a window, with corrections to approve | One correction up close, three corrections in one window, steps as rows, ours large next to three other kinds of help, a checklist that starts half done, four small screen scenes for proofreading by hand with a table of typos that are real words, a job ad with marked words, the window of the hero again with everything checked |
| CV Lite | Silk | Silk: the resume of Grace on folds of blue and coral silk, with one correction to apply | The same silk behind the pictures of every section, close-ups cut from the resume, steps as rows, a checklist that counts, a photo of Grace next to the habits and the typo table, the finished resume on silk at the end |
| CV Elevator | Above the clouds | Above: the CV of Hannah rises out of the clouds over a city, with one correction to accept | The sky changes with the page: sunrise, day, dusk at the job advert and the next morning at the end. A flight path through the parts of the CV, one window whose view goes to each mistake, steps as a staircase, a comparison table, a checklist that climbs out of the clouds with each tick, Hannah at the window next to the habits, a table of real words, and the advert against the CV on a dark sky |
| Elegant CV | The comma | Comma: a portrait of Isla in the shape of a comma, her CV and one correction in front of it | The sign has another job in each section: it lands in the sentence that answers the first question, stands behind the steps with a full stop at the last, fills with each tick until its tail goes, and becomes a pair of quotation marks with Isla reading aloud. Four large words that change by one character, the same line as four readers give it back, the advert as the index of a book, a full stop at the end |

- Rejected on 27 Dec 2026: Spot it, Letter by letter, Tense switch, Sentence map, The lift, UK or US, In the margin and One mark as heroes (drawn, without people or the real template), and Fan, Close-up, Layers and Portrait (Elegant CV).
- Dream Resume, decided on 28 Dec 2026: the hero is Workspace, and every section below it follows the same look: white windows with 1px lines and 16px corners on white or pale blue, blue for what is picked, green for what is corrected. No tilted cards, orange circles or kitchen words any more. In the hero the first correction is approved by itself, the visitor can approve the other three and take each one back. The row under the pointer shows its place on the resume. Phones show one correction at a time, with the number that is left. Rejected as heroes: Portrait (the version before), Scan, Prompt, Horizon, Night, Studio, Grid and Poster.
- Decided on 28 Dec 2026: "What does it do?" uses Card, one correction with its reason, because the hero does not show the reason. Rejected: Run, Sentence, Daylight and Zoom.
- Reviewed on 28 Dec 2026 for polish, type, layout, color, motion and access, also with texts 35% longer, from right to left and at 320px. "typo checker" in the headline is the brand blue, 3.5:1, because the orange was 1.9:1, below the 3:1 for large text. The design of Dream Resume is approved.
- CV Lite, decided on 28 Dec 2026: the hero is Silk, and every section follows it: pictures of silk in blue and coral with white product cards on them, white grounds, brand blue for what is picked. The person is Grace Park, a marketing manager in San Diego, on the black Budapest. Rejected as heroes: Field, Wires, Gallery, Billboard, Sarah, Paper, Objects, Halo, Orbit, Stream, Glass, Machine, Dots, Sky, Dawn, Desk and Tour. The user approved the design on 28 Dec 2026, then asked for more motion and for moving icons.
- In the CV Lite hero the four corrections run once by themselves, about 10 seconds. The run waits while the mouse or the keyboard focus is on the card and in a hidden tab, then goes on from there. A press on the button ends the run and the visitor goes on by hand.
- CV Elevator, decided on 28 Dec 2026: the hero is Above, and every section follows it. White cards with 8px corners on the sky, orange only for the headline word and the buttons, brand blue for the product. The skies dissolve into the white page, so text stands on white or on a light part of the sky. Rejected as heroes: Lobby (the version before), Ride, Shaft, Board and Floors. The design below the hero is waiting for the review of the user.
- Elegant CV, decided on 28 Dec 2026: the hero is Comma, and every section follows it. White and pale blue pages, large type, and the sky and peach of the photos only inside the signs (`g-glow`, made from the brand tokens). The word "comma" in the headline first misses an m, then gets it. The page itself always holds the correct word, so crawlers and readers without motion never see the mistake. Rejected as heroes: Desk (the version before), Water, Arch, Salon, Garden, Light, Breeze, Monolith, Depth and Window. The sections were matched with the brief: four corrections, 13 questions on its topics and one on full stops, four habits, a table of real words, 10 points, and no `own`. The design below the hero is waiting for the review of the user.
- Photos that no page uses any more: `elevator-office`, `elevator-talk`, `elevator-uk`, `elevator-us`, `dream-maya`, `dream-table`, `lite-pen`, `lite-phone`, `lite-sarah`, `elegant-desk`, `elegant-envelope`, `elegant-tea`, `elegant-pen`, `elegant-isla`, `elegant-lines-0` and `elegant-lines-1`.
- Step 2 shows the Proofread card as it is in the builder of Resumedone (Finish step, AI superpowers), checked on the live product on 28 Dec 2026: 279px wide, white, 1px line, the A with a check, "Typos, grammar & more" and an arrow. The line turns blue under the pointer, as in the product.
- Every brand shows its resume in the Budapest template, asked on 28 Dec 2026, each with its own person, mistakes and accent (a `resume-accent` color of the design system). `tools/resumes.mjs` holds the content, draws the pictures and writes the places of the mistakes to `src/brands/resumes.json`. Run it again after a change of the content. All four use the black Budapest, the default of the design system: Umar called it the best template to put in front on 28 Dec 2026.
- CV Elevator, changed on 28 Dec 2026: Hannah has a new face (`tools/portraits/elevator.webp` and `assets/photo/above-hannah.webp`, AI generated, the same person in both), and the window in "Four mistakes" stays in the middle of the screen while the texts scroll (`--view` in `assets/cv-elevator.css`).
- Dream Resume uses the colors of dreamresume.app, checked on 28 Dec 2026, through tokens: `bg-brand-solid` for Upload, `dreamresume-accent` for Create, `inline-cta-bg` and `samples-chip-bg` for the pale grounds. `design-system/brands.css` still sets its first button to `start-cta`, a darker blue that belongs to one modal, so `assets/brands.css` overrides it. The text on the orange button is white, as on the live site and in the design system (decided on 28 Dec 2026). It is 2.1:1, below AA.
- The people, hands and rooms are AI-generated pictures of people who do not exist. Names and addresses are fictional.
- `cv-lite`, `dream-resume` and the others share no section markup, so a change in one brand cannot break another.

## Files

- `src/resumedone.json`: every word of the English page, the demo, the sample resume, the footer and the screen reader labels included. `src/resumedone.<lang>.json`: the same for each language
- `src/languages.mjs`: the 54 languages in the order of the live dialog, and the extra font of each script
- `src/<brand>.json`: the same for the other brands, English only
- `src/page.mjs`: markup, metadata and JSON-LD, built from that text
- `src/budapest.mjs`: fills the Budapest template of the design system with the sample resume
- `assets/styles.css`: layout and components, tokens only
- `src/brands/<brand>.mjs`: the sections of that brand. `src/brands/parts.mjs`: the pieces they share, such as the cropped resume, the photos and the questions
- `assets/brands.css`: the colors of the other brands. `assets/brand.css`: their hero and shared pieces. `assets/<brand>.css`: the sections of that brand
- `assets/brand.js`: their motion, the cards, the switches, the steps and the checklist
- `assets/photo/`: the pictures, as WebP
- `assets/copies.js`: the pictures that repeat the sample resume. The HTML holds the resume once, so a crawler does not read it four times
- `assets/demo.js`: the demo. It has no text of its own
- `assets/lens.js`: the magnifier. It measures the words on the page, so it has no places per language
- `assets/lang.js`: opens and closes the language list
- `assets/motion.js`: starts the motion of a section when it comes into view, and shows the bar with the upload button on phones
- `og/render.mjs`: draws the share image of each brand, 2400 by 1260. The only words are the ones of the interface, in English, and the translated pages use the same file. `og/scenes.mjs` has the scenes, `og/bars.mjs` turns the text of a resume into bars, `og/resumes` comes from `tools/resumes.mjs`
- `tools/fonts.py`: cuts the Noto and Oswald files down, one file per script, loaded only by the languages that need it. The Japanese, Chinese and Korean files hold only the characters of the page: run it again after a change in those texts (`python3 tools/fonts.py <folder with the source fonts> noto-japanese`), or new characters fall back to a system font
- Header, footer, prices and payment logos are placeholders for the product's own components.

## Languages

All 54 languages of the live site, with the same codes in the URL (`zh-cn`, `tj`, `tl`, `no`, `pt-br`). Each language has its own sample person, city, photo and typing mistakes. The search words of English, Arabic, French, German, Indonesian, Japanese, Portuguese (Brazil) and Spanish come from Google suggestions. Those of the other 46 are a translation of the same intent and were not researched.

- The people are invented and the photos are AI-generated. Nobody in them is a real person.
- **The translations were written by Claude and no native speaker has checked them.** Do that before launch.
- The name of the feature, the footer and the title of the language dialog come from the live language files (`/i18n/<lang>.json`, read 25 Dec 2026), except for a few with a clear mistake.
- The names in the language dialog come from the browser standard (CLDR), not from the live files: some there are wrong, such as Polish translated as "polishing" in Arabic, Japanese and Kazakh.
- **Prices, subscription terms and footer texts are binding.** Use the official translations of the live site, not the ones here.
- It is not confirmed that the check itself works in these languages. Do not launch a language before it is.
- Arabic, Persian and Hebrew are mirrored, the sample resume too. Check whether the product mirrors the Budapest template.

## New brand or language

For a language: copy `resumedone.json` to `resumedone.<lang>.json`, translate the values, keep the keys, and add the language to `src/languages.mjs`. The build makes the route, the `hreflang` links and the entry in the language list, and stops on a missing key or an empty text. For a brand: write a new JSON with its own text, its sections in `src/brands/<brand>.mjs` and `assets/<brand>.css`, and add it to `project.mjs` and `page.mjs`. Only the labels of the interface are shared.

- `order` is the order of the sections, `tone` the color of the sidebar of the sample resume. The other languages take both from the English file.
- `hand.words` is the table of typos that are real words. It is left out in the languages where it is not written yet: only English, German, French, Spanish, Italian, Portuguese (Brazil), Dutch and Russian have it.

- `lang` and `dir` set the language, the date format, the numbers and the direction.
- `fixAll`, `left` and `applied` have one text per plural form (`one`, `few`, `many`, `other`, as in `Intl.PluralRules`). `other` is required.
- `sample.fields` is the resume. A number in a list is the place of that issue in `sample.issues`. A missing field stops the build.
- `answer.issues` lists the mistakes the magnifier shows, `answer.tabs` their names, in the same order.
- Write a real typo of the language in issue 0. Do not translate "releaunch".
- Issue 3 is the grammar mistake. For a language without articles, take a mistake that language does have.

Checked with every text 35% longer and with `dir="rtl"`: nothing is cut off and the corrected word stays in view. The magnifier was checked at 320 and 1440 px with long German words, Arabic (RTL), Japanese, Hindi and Thai, with Noto Sans: the word stays in the middle of the glass, and a word that is too long is made smaller. Every script that Gilroy does not cover has its own font file, loaded only by the languages that need it (`tools/fonts.py`). `lang` must be right, because the line breaks of Japanese and Korean depend on it.

## Sections

This is the Resumedone page. The other brands are described above.

Hero, the sections of `order`, closing buttons. The names in `order`:

- `answer`: what the tool does, with the magnifier
- `checks`: one enlarged part of the resume per group
- `steps`: how to proofread in 4 steps
- `compare`: our tool, a spell checker, AI chat and a human proofreader, with the time each takes
- `checklist`: 10 points in three groups, what the tool does, what the template does, what is left for the reader. The boxes can be ticked, nothing is saved
- `hand`: four habits to proofread by hand, and typos that are real words. The four brands have the same four habits (wait, start at the end, one thing at a time, check the final file), each in its own words and with its own four typos.
- `ats`: what to do after the typos: ATS score and tailoring
- `faq`: questions. 13 on every page, on the same topics in other words, and one more on Elegant CV: full stops after bullet points

The four brands were written separately, so that they are not duplicate pages. Between two brands at most 0.8% of the phrases of five words are the same.

## Demo

- A fix folds its card to one green line with Undo, changes the resume and lights up the new word once.
- On a phone (up to 767px) the panel is a sheet with one issue at a time, chosen on 25 Dec 2026 over a list and a stack of cards. The resume above it moves to the mistake, shows the correction for 650 ms and goes to the next one. The sheet has no Apply all, and the word is marked in the resume, which the product does not do. The sheet and the panel share their state.
- Without JavaScript the resume and the issues are readable and the buttons are hidden.
- The first fix plays by itself, once, when its button is in view. A click, key or scroll in the demo stops it.
- After a fix the other cards slide to their new place in 280 ms. A second click starts from the place on screen, so nothing jumps. The old card fades in 120 ms while they move.
- A fix made with the keyboard shows its result at once, without motion.

## Motion

The four other brands follow the same rules: each motion shows something about the feature, plays again when its section comes back, and does not loop, except on Dream Resume, CV Lite and CV Elevator. With reduced motion nothing moves. The table is about Resumedone.

Loops on Dream Resume, asked on 28 Dec 2026: the correction up close, the three typos, the four steps and the four scenes without a tool. Only parts with `data-loop` loop. One part plays at a time on the whole page, then rests for a few seconds with the finished result on screen. Loops stop off screen and in a hidden tab, and "Pause animations" under each of these windows stops all of them, because motion of more than 5 seconds needs a way to stop it (WCAG 2.2.2). The hero does not loop, the visitor approves the corrections there. The closing window does not loop either, it is the end of the work.

CV Lite uses the same loops and the same rules, with "Pause motion" under each looping picture. On CV Elevator the flight path and the four steps loop, with "Pause animation". The window of `checks` follows the scroll and corrects a mistake when its text is read; scrolled back, it shows the later mistakes again. On phones each text has its own close-up instead.

Icons on CV Lite and CV Elevator move in their own way: lines with `.k-ink` (`.e-ink` on CV Elevator) are drawn, and `PARTS` in `src/brands/parts.mjs` splits the other icons. The mark of Proofread writes its A, and its tick comes when the scene is done (in the hero with each correction). A file lands and its type is stamped, the lens of the camera opens, the download arrow drops into its tray. In the comparison each kind of help marks the bullet in its own way, the typo table sweeps its marks row by row, the words of the job ad get their ticks out of order. These three play once each time they come into view. Kept still on purpose: titles, paragraphs, the four habits, the outlined words that are missing, and the facts in the comparison.

Icons on Dream Resume move in parts (`PARTS` in `src/brands/dream-resume.mjs`): the lines of the file are written, the letter A and its check are drawn, PDF and DOC drop into the file, ticks are drawn. They move with the loop, so touch screens show it too, and when a mouse points at the row.

Every section has one, and each shows something about the feature. Titles and paragraphs do not fade in, only the hero lead does.

| Section | What moves |
| --- | --- |
| Hero | Lead and buttons rise, the demo follows from 72px lower and grows to full size. The H1 does not wait, it counts for the loading speed |
| Demo | A highlighter passes over the corrected word and leaves on the other side. With "Apply all" the marks follow each other. The check is written in its circle, the cards slide to their new place |
| What it catches | The view moves in on the word, the mistake is marked, the note slides up, the strike line is drawn, the new text appears, then the resume is corrected. Starts when 60% is in view and plays again each time it comes back on screen |
| Steps | The pictures arrive in reading order. Then the arrow goes up, the proofread mark is drawn, the button is pressed and the word changes, the check is written. Plays again each time the steps come back on screen, and one step plays when you point at it. It does not loop: four loops next to the text pull the eye away from reading |
| Magnifier | The glass moves to the mistake, and after 1.2 s the word is corrected. The buttons choose the mistake, and a mouse can move the glass freely. On a phone only the buttons move it, so scrolling keeps working |
| Comparison | The same typo starts in three tools at once. Ours: marked, Apply fix is pressed, the note folds and the resume is corrected. Spell checker: wavy line, menu, one pick. AI chat: question, answer, Copy. It ends on "Copied", because pasting is still to do. Plays again like the steps |
| Checklist | The boxes do not move on arrival. A tick is drawn in its box, and a second click turns it back from where it is |
| Compare, fourth card | The human proofreader: the circle is drawn, then the word is written above it |
| Questions | They only fade in, they are there to be read |
| Closing | The corrected resume slides up at an angle and settles straight, then its fixes are marked one by one |

**Icons:** only the part that means the action moves. The two main buttons have the icons and the hover of the CV templates pages (`ctaIcon`, asked on 25 Dec 2026): a new arrow follows the first one up into the file, and the Create page tips 6 degrees while its plus grows. Change both projects together. The arrow and the plus also move once on arrival. Undo turns back on hover. The section icons in the demo stay still: they label a list that people read.

- `assets/motion.js` hides only parts that are still below the screen, and the examples each time they are fully off screen. Without it, with reduced motion and in print, everything is visible at once.
- In a group the gaps get shorter, for example 140, 95, 84 ms. Equal gaps look mechanical.
- Curves come from the design system tokens: `--ease-out` for enters, `--ease-in-out` for the marks and drawn lines, `--ease-drawer` for the resume and the phone bar, `ease` for color and opacity. No `ease-in`, so `--ease-exit` is not used.
- The intro does not play again after the back button of the browser. With reduced motion, only fades are left. Actions in the demo made with a key have no movement.
- Besides opacity, translate, scale and rotate, these change: the size of the marks and strike lines (background), the clip of the checks, a short blur on new words, and the height of an opened question.

## Design system

The page follows the Great Ponton Design System in `design-system/`.

- **Type** uses "Landing type steps" (H1 64, 52, 36). The `landing-display` token has the same desktop size since 25 Dec 2026.
- **Spacing** is 96, 80, 64 on white and 80, 64, 64 on `dashboard-bg`. White and tinted sections alternate. In CV Elevator a sky counts as the tint. "By hand" and its table of words are one section of the brief, so both stay white in CV Elevator and Elegant CV.
- **Components:** SiteHeader, Breadcrumb, CtaButtons, NumberedSteps, Faq, SiteFooter. The demo copies the live Proofread panel and keeps its own sizes.
- **Text** is `text-secondary` on white. The hero and the tinted sections use `link-muted`, because `text-secondary` is below 4.5:1 there.

Checked on 25 Dec 2026 against the tokens and the component pages, at 1440, 768 and 390 px. Changed: spacing that was not on the scale, 6px button corners to `radius-sm`, hand-written shadows to `shadow-lg` and `shadow-xl`, the panel of the magnifier to `radius-lg`, 48px between a heading and its content on phones too, and the line break rules for Japanese, Korean, Thai, Khmer, Hindi and Bengali. The footer no longer makes the page wider than the screen at 320px.

Two pages of the design system disagree on the width of the questions: 800px in Faq, 880px in the README. This page uses 800px.

On purpose different from the system:

| Point | Here | Why |
| --- | --- | --- |
| Order of the two buttons | Upload first, create second | The page is for people who already have a resume |
| Upload below 980px | Shown in the hero and the closing section. The sticky bar on phones has it too | See Buttons |
| Icons in the buttons | Yes | Design choice for this page |
| NumberedSteps | Four cards, each with a piece of the product, no coral words in the title | Coral on a light background is 2.7:1 |
| Language in the header | Opens a list with links to the 54 pages | Connect it to the language list of the product |
| SiteFooter | The plan texts of the live footer stay above the payments | They hold the price conditions |
| Small blue text | One step darker than the brand blue | `text-brand-primary` is 3.5:1 on white and fails for small text. |
| Apply buttons | Brand blue `button-primary-bg` with white text, 3.5:1 | Chosen on 25 Dec 2026, so every blue button is the same blue. Below 4.5:1 for 15px text, like the live buttons |
| Spacing inside the demo panel | 10, 12 and 14px in places | It copies the live Proofread panel |
| Shadow of the demo | Softer than `shadow-lg` | Asked for in the review: subtle |
| HeroUpload | Not used | It is the orange CV Elevator zone and would push the demo down |

## Buttons

Upload is coral and create is blue, in every place, and the bar on phones has upload (feedback of 26 Dec 2026). This replaces upload in blue, create in coral and the bar with create, which were chosen on 25 Dec 2026. White on coral is 2.74:1 and below AA, kept as on the live site. The other brands use their own two button colors.

- Upload shows at every width. The design system hides it below 980px, but visitors of this page already have a resume, and the CV templates pages show it too. Decided on 24 Dec 2026.
- At 767px and below a bar with the upload button shows once the hero buttons are out of view, and hides when the closing buttons are on screen.
- `data-cta` values: `header_create`, `hero_upload`, `hero_create`, `demo_apply`, `demo_apply_all`, `footer_upload`, `footer_create`, `sticky_upload`.

## SEO and GEO

- **Main query: ai resume proofreader** (with "resume proofreader" and "proofread my resume"). It names what the tool does, and only one of the results on page one is a page made for it (Resume Worded). It is in the title, the H1, the lead and the URL.
- **Second: resume grammar checker.** In the title and the text, not in the H1. Enhancv, Resume Worded and Teal have a page for it, next to Grammarly and Scribbr. In Google Trends (worldwide, 5 years) it was the largest of the group until 2025 and fell in 2026, while "resume proofreading" went up. All of them are small, so the lines are noisy. Check the volumes in a keyword tool.
- **Not a target: resume checker.** Far more searches, but the results are ATS score tools and this tool gives no score. One question explains the difference.
- **Do not write "free" on the page** (decided on 25 Dec 2026). It is in most of the suggestions for these queries, but a PDF or Word download needs a subscription.
- The answer section opens with a sentence that defines the tool and names the brand, so it can be quoted on its own. The formats and the download rule are in the note under the magnifier, each tool in the comparison is a heading with its own `dl`, the steps are an `ol`.
- Questions from Google US, 25 Dec 2026: "Can AI proofread my resume?" and "How do I proofread my resume?" (People also ask), "can chatgpt proofread my resume" (suggestion).
- "What are common resume mistakes?" replaced "Do I need a subscription?" on 26 Dec 2026. Google suggests "common resume mistakes" and "common resume mistakes to avoid", and the same query in German, French, Spanish, Portuguese, Indonesian, Arabic, Polish and Russian. The other languages have a translation. The subscription is still named in the note of the answer section and in the footer, the prices only in the footer.
- The numbers in "Do spelling mistakes on a resume matter?" come from Sterkens et al. (2023), a survey experiment with fictional resumes. Do not write that they are real hiring results. A question takes a source as its third value in the JSON.
- After launch, add the page to Key pages in `llms.txt`, for example: `[AI resume proofreader](https://resumedone.co/ai-resume-proofreader): checks a resume for spelling, grammar, punctuation and repeated details and applies the fixes in the resume.` The file does not mention proofreading today.
- The names in the demo panel are not headings, so the outline of the page starts with its own sections and not with "Contact details, 1 issue".
- Two links go from the text to other pages: `/resume-samples` and `/resume-templates`.
- Measured on a slow phone (1.6 Mbit/s, 4x slower processor, local server, 25 Dec 2026): largest text at 1.7 s, layout shift 0.013, 270 KB in total.
- Everything is in the first HTML response. Keep it that way.
- JSON-LD: Organization, WebSite, WebPage, WebApplication, BreadcrumbList, FAQPage. It is built from the visible text. FAQ markup no longer gives a rich result for most sites.
- After launch: add the URL to the sitemap and link to it from the home page and `/ai-resume-translator`. Add all language URLs to the sitemap. Remove a language from `src/languages.mjs` if it does not launch, so `hreflang` never points to a missing page.
- `updated` in the JSON is the date on the page. Change it only when the content changes.

## Before going live

- Copy the images in `assets/og/<brand>/` to `/og/` on the site of that brand. The share tags point there and it returned a 404 on 25 Dec 2026.
- The preview server sends `noindex` (`vercel.json`). The live page must not.
- `shared/brands` and `design-system/brands.css` got an entry for Dream Resume, because this page is its first in the repo. Check its colors against the live site.
- The favicon comes from the site itself, the page does not set one.
- The links of all five pages were checked on 28 Dec 2026 and answer with 200, except `cv-lite.com/resume-templates`, which returned a 404. That page has to be live before the CV Lite proofreader page goes live, because this page links to it.

## Decided

- **An upload opens the builder**, as on the rest of Resumedone (26 Dec 2026). The check is on the last step there, so step 2 of the page says "Open the Finish it step and choose Proofread resume". Change that step in all languages if the check moves.
- **Proofread works before paying** (26 Dec 2026). A subscription is needed for the PDF or Word download only, as the page says.

## Confirm before launch

| Point | Used on the page | Why |
| --- | --- | --- |
| Upload formats | PDF, Word, ODT, TXT, RTF, HTML, JPG, PNG, HEIC | Read from the upload field on 16 Dec 2026 |
| Languages | Not mentioned | If the check supports more than English, add it. The top result for the main query accepts English resumes only |
| Layout stays the same after a fix | Comparison and questions | Longer text can move a line to the next page |

## Not done

**Not tested in Safari or on a real iPhone or Android phone.** The animations were checked in Chromium only, at 1440, 768, 390 and 360 px wide, and the four other brands from 320 to 1920 px. Look first at the zoom in the examples, the strike lines, the short blur on new words and the moving icons.

Translations for the four other brands (after the English text is approved), search word research for 46 languages, a native check of the translations, a screen reader test, a structured data validator run, final header and footer, analytics events beyond the `data-cta` names.
