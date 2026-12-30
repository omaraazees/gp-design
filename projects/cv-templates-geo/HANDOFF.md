# Handoff - CV templates by country

Five brands with four countries, and a page for all countries. Each country has one main page and one page per filter. Same HTML at every width; CSS does the rest.

## Get this project

This clones only this project and the shared files it needs. Node is the only requirement, there is nothing to install.

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/gp-design.git cv-templates
cd cv-templates
git sparse-checkout set projects/cv-templates-geo shared design-system preview
node serve.mjs   # http://localhost:4810/preview/cv-templates-geo
```

**Review preview**: https://claude.ai/artifact/U4FQSPRX36R7hDhLdbYPqf holds all five brands. It is the only preview; the older ones, "Resume Geo UK US UAE" and one per brand, were deleted on 26 Dec 2026. `node artifact.mjs cv-templates-geo` writes that older kind, with the pages in a frame, so do not publish its output here. In this preview the page changes in place, without loading everything again. A small bar switches brand and country, and the filter bar on the page switches filters. Every page is a file of its own and there are no iframes, so a comment stays on its element and on its page.

| Country | Resumedone, CV Lite, Dream Resume | CV Elevator, Elegant CV |
| --- | --- | --- |
| United Kingdom | `cv-templates-uk` | same |
| United Arab Emirates | `cv-templates-uae` | same |
| Australia | `resume-templates-australia` | same |
| Every country, with a section for the US | `resume-templates` | `cv-templates` |

The last row is the page with the live text of Resumedone, CV Elevator and Elegant CV plus "Applying in the US?". On CV Lite and Dream Resume it is a plain US page. It is meant for `/resume-templates-us`. CV Lite has no template page online yet (checked 28 Dec 2026).

**Page for all countries** (28 Dec 2026), "Global" in the preview.

> **Only CV Lite's page for all countries is new work** (decided 30 Dec 2026). The pages of Resumedone, Dream Resume, CV Elevator and Elegant CV that are online stay as they are, do not rebuild them. The preview shows still copies of those live pages under "Global". The files below for these four brands are an alternative that is not in use.

One per brand:

| Brand | Prototype file | Live address | Online today |
| --- | --- | --- | --- |
| Resumedone | `resume-templates-global` | `resumedone.co/resume-templates` | yes, keep the live page |
| Dream Resume | `resume-templates-global` | `dreamresume.app/resume-templates` | yes, keep the live page |
| CV Lite | `resume-templates-global` | `cv-lite.com/resume-templates` | no, build this one first |
| CV Elevator | `cv-templates-global` | `cvelevator.app/cv-templates` | yes, keep the live page |
| Elegant CV | `cv-templates-global` | `elegantcv.app/cv-templates` | yes, keep the live page |

- All five follow the section order of [resumedone.co/resume-templates](https://resumedone.co/resume-templates): hero, filters, all 24 templates, categories, three cards each for ATS, Word and photo, article with a comparison table and a side card, FAQ, last call. The look is that of each live page.
- New next to the live pages: links to the country pages before the FAQ, the filter "With photo" and corrected facts: four ATS templates instead of a list with Budapest, and Sydney has two columns. Leave out a country link until its page is online.
- Put this page and the one with the US section at two addresses, never at the same one. Both files still carry the hub address as canonical: change the one of the US page when it moves.
- CV Lite opens with all 24 templates as a tilted wall that runs off the page, so it does not look like Resumedone. The wall is decoration, hidden from screen readers and not clickable: the gallery right below is for choosing. Its pictures are 400px copies in `assets/wall`, about 390 KB together, made by `tools/wall.py`. Run that again when a template picture changes. Tried and not chosen: a list of names with one large preview, a row to swipe through, a hero in the color of the resume.
- CV Lite's copy on this page has no number of templates, so a new template needs no new text. The numbers next to the filters are counted by the build. The other four brands still write 24, 20 and 16 in their copy.
- Filters sort in place and write `#photo`, `#word` or `#ats` in the address. They have no pages of their own here.
- The photo is optional in all 24 templates. The 20 with the tag "With photo" are the ones shown with one.
- Code: `src/global.mjs`, pictures of the hero and the last section in `src/global-art.mjs`, copy in `src/<brand>-global.json`, styles in `assets/global.css` with one part per brand. Update date: `OVERVIEW` in `page.mjs`.
- Each page has its own share image, `assets/og/<brand>/<file>.jpg`, with many templates instead of one: a hand of templates (Resumedone), the wall of the hero lying down (CV Lite), a round of templates in the dark (Dream Resume), stacks that rise like floors (CV Elevator) and a straight wall with one larger template (Elegant CV). Source: `og/global.html`. Upload it to `/og/` like the others.

Every filter is a page under its country, for example `cv-templates-uk/ats`:

| Filter | Path | Templates | Brands and countries |
| --- | --- | --- | --- |
| ATS | `/ats` | 4 | all brands, all countries |
| Simple | `/simple` | 8, white page, little or no color | Resumedone, not Australia |
| Modern | `/modern` | 10, bold header or side column | Resumedone and CV Lite, not Australia |
| Creative | `/creative` | 6, unusual layout | Resumedone and CV Lite, not Australia |
| Word | `/word` | 16 | Resumedone and CV Lite, not Australia |
| With photo | `/with-photo` | 20 | Resumedone, global page only. The UAE pages have a chip that sorts in place |

The filter bar and the categories are the same on every brand and country: ATS, Simple, Modern, Creative, Word. The UAE has one chip more, "With photo" (`chipIn` in `filters.json`). Where a filter has a page (table above) they link to it. Where it has none, the main page sorts its templates in place: the link is `#simple`, `main.js` hides the other cards and the address keeps the hash, so it can be shared and the back button works. That adds no page for search engines. To give such a filter its own page later, add the brand to `brands` or the country to `geos` in `filters.json` and write its copy. The live `/cv-templates/word` and `/cv-templates/with-photo` pages of CV Elevator and Elegant CV stay as they are and are linked under the FAQ.

Simple, Modern and Creative come from `style` in `content.json`. Each template has exactly one style.

**Sections** of a main page: hero, filter bar and templates come first, FAQ and closing band last. What is between them has its own order per brand, `ORDER` in `page.mjs`, so the four sites do not read alike. White and tinted sections always take turns. The global page keeps the live article right after the templates and puts all US advice under "Applying in the US?". ATS pages have the live guide or a short one, the table and one tip.

**Sections of one brand** (copy in `src/blocks.json`, never on another brand):

| Brand | Section | Countries |
| --- | --- | --- |
| Resumedone | What large employers ask for, a table with a source link per employer and a FAQ item | all |
| Resumedone | Licences and certificates | UAE |
| CV Elevator | Four lines before and after, `[brackets]` get the marker | all |
| Dream Resume | First experience: what you have, and the line it becomes | all |
| CV Lite | Checks before you send, plain checkboxes. Nothing is stored | all |
| Elegant CV | Portrait guide with three drawings | UAE |
| Elegant CV | Layout guide with small drawings | UK, US, Australia |

The drawings are in `src/drawings.mjs`. No employer logo, uniform or company color anywhere. The tables turn into one card per row on phones. Employer rules were read on 25 December 2026: open every source again before launch and change the date in `blocks.json`. Two sources could not be opened from here: the Tesco FAQ (server error) and MOHAP (no answer).

Prototype URL: `/cv-templates-geo/<brand>/<page>`. On the live site the page sits at the root, for example `resumedone.co/cv-templates-uk`. `/uk/` is the Ukrainian locale on resumedone.co, so the UK page needs a flat route.

## Brands

| Brand | Status |
| --- | --- |
| Resumedone | Final design |
| CV Lite | Design ready, open points below |
| CV Elevator | Ready for review |
| Elegant CV | Ready for review |
| Dream Resume | Country pages ready for review. An earlier plan listed four brands and no Dream Resume country pages, so confirm the scope before you publish them |

All brands use the same sections from `page.mjs`, `styles.css` and `motion.css`. CV Lite adds `cv-lite.css` for the look and `cv-lite.js` for the colors:

| | Resumedone | CV Lite |
| --- | --- | --- |
| Header | Near white, blue button | White, blue button |
| Background | White, tinted bands | Pale blue canvas, white bands |
| Corners | 20 to 24px, round chips and tabs | 4 to 8px, square chips and tabs |
| Buttons | Coral, then blue | Blue, then white with a blue outline |
| Headline | First line in blue | One dark color |
| Hero preview | Drawing grid and crop marks | Color swatches on the edge of the page, the panel takes a tint of the color |
| Steps | Drawn mockups | Pictures of real templates in color |
| Categories | Cards with a drawing on top | Cards with a scene on top that acts out the answer |
| Share image | One template with pieces lifted off | One template in three colors |
| Template and category cards | Picture with the text under it | One white card around both |
| FAQ | Lines | White boxes |
| Closing band | Light | Deep blue |

**CV Elevator** (`cv-elevator.css`, `cv-elevator.js`): orange and amber for actions, blue for icon tiles, drawings, pale backgrounds and the closing band, as on cvelevator.app, corners of 4 to 8px. The colour rules are in `design-system/brands.md`. Template cards show the whole page, top choices have a label under the name. Two ideas come back everywhere. Things go up, like the arrow in the mark: the hero sheets ride up (`data-hero-tabs="lift"` in `main.js`), and so do the scenes of the steps, the ATS card and the closing band. And the AI writer marks its words in amber: `[brackets]` in `heroLines` and `draft` in `cv-elevator.json` become `<mark>`. The good lines of the hero are printed on the samples. The scenes `rewrite`, `floors`, `draft`, `lift` and `portal` are in `cv-elevator.js`; with reduced motion they show their finished state. White on the button orange is 2.85:1, as on the live site. The header copies the live one, including white on `#FFA41C`, which is about 2:1 and fails contrast. The buttons on the page use the darker `--cvelevator-ink` (5.2:1).

**Elegant CV** (`elegant-cv.css`): SemiBold titles, thin lines, pale blue sections, corners of 5px. In the hero the sheets hang side by side and slide to the front, `data-hero-tabs="row"` in `main.js`. The tabs are the same as on the other brands.

**Dream Resume** (`dream-resume.css`, `dream-resume.js`): made for somebody who writes a first CV, one section after another. The four leaves of the mark carry the idea:

- Hero: a page that fills up section by section, once, in about three seconds. Each section has a numbered leaf, and the last one completes the mark behind the page. A click on a leaf opens that section and says what goes in it, a second click closes it. It is text, not a picture. Copy: `guided` in `blocks.json`. Only opacity and transform move. With reduced motion or without scripts the full page is there from the start.
- First experience: the leaf holds what you have, the paper on it what you write.
- The three steps rise like stairs, the five tips are a numbered list next to a sticky heading, in the example only the good half lies on paper, and the last call has a template on every leaf, like the live page.
- Leaf colors come from the logo tokens. Text on orange, pink and coral is dark, on purple white.
- Share images: three templates that open in front of the mark.
- The four templates without a photo have people of this brand. The samples with a photo show the same people as Resumedone, because the portrait pictures are not in this repo.

Blue and orange on white, soft uneven corners, template cards on warm and pale blue frames. The blue is `--bg-brand-solid`, as on dreamresume.app, not the blue of its slots in `brands.css`. White on the orange buttons is about 2:1, as on the live site, and fails contrast. The orange word in the headline is about 2:1 as well.

"English" in the headers is a label here, also on Resumedone. Connect the live language list ("Choose a language and region").

**Colors in the CV Lite hero**

- A swatch recolors the template with the accent colors of the live builder. Ink runs from the swatch over the page in 1350ms, `cubic-bezier(0.38, 0.3, 0.3, 1)`. Both pictures have the same text in the same place, so only the colored parts change.
- On its own the hero shows two colors, then the next template. It stops for good after a click on a swatch or a tab, and pauses under a mouse or with the focus inside.
- Riga shows no swatches. Its two colors look almost the same.
- The swatches do not change the "Create new" link. It could carry the color, like the gallery links do, if product wants that.
- With reduced motion the color fades in 180ms and the step scenes stand still.
- Lists, start colors and order are in `src/colors.json`. `tools/samples.py` draws the pictures again, it needs the portrait photos, which are not in this repo.
- Tried and rejected: notes on a dimmed page (the template got too dark) and a before and after slider (the category cards looked alike).

**Title of the CV Lite hero**: "Write It Once." is selected like text in an editor, with a caret (`.lt-pick`). The selection has the color of the sheet next to it and changes with the swatches: `tone()` in `cv-lite.js`. It is drawn once, with `transform`; with reduced motion it is there from the start. Only on the main page of a country.

**Category cards of CV Lite**

- Each card shows what its question is about. ATS: a line reads the page and the fields come out. Simple: the color leaves the page. Modern: the color moves from the side to the top. Creative: a portrait and a name, still. Word: somebody changes one word in the file.
- The scenes are `read`, `plain`, `turn` and `retype` in `cv-lite.js`. They run only on screen, go back to the finished picture when they leave it, and stand still with reduced motion.
- The names follow the sample: `src/tokyo.json` is written by `tools/samples.py`, `CAST` is in `page.mjs`. The name on the creative card is the person on the Vladivostok sample.
- The scene is above the text: three cards and then two wide ones, rows on a tablet. Filter pages have four cards in one row.
- Tried and rejected: fanned pages, three pages side by side, a close-up of one page, a list with one large preview, panels that slide open, and big category words.

Every brand has its own text on every page: title, description, intro, template lines, steps, advice, tables and FAQ. The facts are the same, the wording is not, so the domains do not compete with the same page. Three sentences are the same on purpose: "If the job ad asks for something different, follow the ad.", the note about visa rules and the Greenhouse note.

## Samples

- Every country: a photo where the template has a place for it. UK, US and Australia: no date of birth. UAE: nationality, visa status and "Available from".
- This differs from the brief, which asks for UK and US samples without a photo. The advice on the pages did not change: leave the photo out for a job in the UK, the US or Australia. To go back, pass `nophoto` for a country in `tools/samples.py` and draw the pictures again.
- The global page uses US Letter samples (720 x 931), the others A4 (720 x 1018).
- Australia shows two referees.
- Every brand has other people on its first templates, listed in `src/samples.json`. All people and employers are made up.

## Check with the product first

These points change what the page may promise:

1. **Photo**: 20 templates have a photo slot. Does each layout close the gap when there is no photo? The samples assume it does.
2. **ATS**: we read the text order of PDFs made from the design system HTML, not from the product. Tokyo, Oslo and Gibraltar came out in order, Napoli almost. **Budapest did not: its two columns were mixed**, so it is no longer an ATS template here and every count says four. The live page still lists it: change it there too. The pages do not say "tested" anywhere.
3. **US Letter**: the pages say "Choose your page size in the builder". Check that the builder has this choice.
4. **Photo prompt**: cards on the UAE and global pages open the builder with `uploadPhotoConfirmation=addPhotoNow`, like the live cards. UK and Australian cards use `skipForNow`, because the advice there is to leave the photo out.

Open points before CV Lite can go live:

- **Free downloads and prices**: the answers about cost follow the llms.txt of each site. Confirm it with product.
- **LinkedIn**: `cv-lite.com/linkedin-to-resume` redirects to `/linkedin-to-cv`, which is a 404 (24 Dec 2026). CV Lite does not mention the LinkedIn import.
- **Header button**: 44px high on CV Lite and CV Elevator, because it stays on phones. On Resumedone it is 40px, as in `SiteHeader`, and leaves at 980px. Elegant CV has a text link only.
- **Tip on the ATS pages** (`.rd-tip`): as wide as the block above it, so both edges line up. At 1200px every tip fits on one line; keep a tip under 135 characters.
- **Header**: a simple version with the logo and one button. Use the live header of cv-lite.com if it has more. Footer links, plans and company follow the live site of each brand, read on 26 December 2026: `src/footers.json`. The four sites belong to four companies, and CV Elevator shows the starter plan only. The word for the document follows the country: CV in the UK and the UAE, resume in the US. Do the same in the product's own footer.

## Files

- `src/content.json`: country copy and template data
- `src/cv-lite.json`, `src/cv-elevator.json`, `src/elegant-cv.json`: the text of the other brands
- `src/live.json`: articles and FAQ copied from the live global and ATS pages
- `src/samples.json`: hero templates, recommended templates per country, people per brand and country
- `src/filters.json`: filter pages: label, category card, title, intro, advice and FAQ per country
- `src/locales.json`: languages of the live `/resume-templates` pages, for hreflang
- `src/page.mjs`: the markup, metadata and structured data
- `src/blocks.json`: the sections of one brand, see above
- `src/drawings.mjs`: portraits and small pages of the Elegant CV guides
- `src/footers.json`: footer links, plans and company per brand
- `src/colors.json`: template colors of the CV Lite hero
- `assets/cv-lite.css`: the CV Lite look, loaded after the other two stylesheets
- `assets/cv-lite.js`: swatches, step scenes and category scenes of CV Lite, loaded before `main.js`
- `assets/styles.css`: layout and components
- `assets/motion.css`: everything that moves, with the two springs at the top
- `assets/main.js`: "See all", hero pile, step scenes, sticky bar
- `../../design-system/tokens.css`: Great Ponton design system tokens
- `../../design-system/brands.css`: CTA, headline and badge colors per brand
- `../../shared/brands/`: name, domain and mark per brand

Run `node build.mjs` in the repo root for plain HTML in `dist/`.

## Breakpoints

| Range | Main changes |
| --- | --- |
| 1100px and up | Two-column hero, 3 gallery columns, categories in one row (five cards: three, then two) |
| 768 to 1099px | Stacked hero, 3 gallery columns, steps become rows, categories 2 by 2, or in rows when the number is odd |
| From 1600px | CV Lite, page for all countries: the wall of templates fades out within 200px past the 1200px content |
| Under 768px | Full-width buttons, 2 gallery columns, filter bar scrolls sideways (CV Lite: every filter in view, icon over label, no sideways scroll; on a tap the pill slides in 320ms and turns around on a quick second tap, the icon moves once, the first four cards come up, `tap` in `main.js`), sticky Upload bar |
| 560 to 767px | CV Lite, page for all countries: the two buttons share one row. Under 768px the wall is centred and as wide as the screen needs |
| 380px and under | Smaller logo, heading and hero preview; the header tightens again at 340px |

## Behavior

- **CTAs**: "Upload my CV" (`/upload-resume`) and "Create new CV" (`/onboard/start`), in the hero and in the closing band. "From abroad" has the Upload button only. The header has "Create new CV" on CV Lite. Resumedone has `SiteHeader` of the design system, 80px high: language, Login and "Get started", as the blue primary button instead of the live white one, 40px high with 12px corners. Up to 980px Login is an icon and "Get started" leaves, as on the live site. The US page says resume. Template cards keep "Use template".
- **Hero templates**: UK and Australia open with Tokyo, Prague, Chicago and Sydney, which have no photo. The UAE and the global page keep the popular ones: Budapest, Riga, Vienna, Tokyo. `hero` per country in `src/samples.json`. The share images still show the old four, `og` in the same file.
- **Table links**: a template name goes to its card. If that card is still folded away, the list opens first. "See all templates" opens the whole list.
- **Copy buttons** in "from abroad": the icon turns into a check for 1.5 seconds.
- **Tables**: real `table` elements. On a phone the first column stays and the rest scrolls sideways. The employer and licence tables become cards instead.
- **Filter bar**: links, not buttons. The ones with `data-filter` sort the page in place. It stays 12px from the top while the templates scroll and leaves with the last one. On a phone it scrolls to the active filter.
- **Filters in the preview**: `preview/index.html` follows links itself, but leaves filters and `#` links to the page. Opening the page again would undo the filter.
- **Between filter pages**: a cross-document view transition (`@view-transition` in `motion.css`). The dark pill slides and templates on both pages move to their new place in 380ms. It needs a full page load on the same domain. If the product uses client-side routing, use `document.startViewTransition` with the same names. A browser without support just opens the page.
- **Gallery**: every template of the page is in the HTML. Longer lists show "See all" and "Show fewer", new cards fade in 30ms apart. Without JavaScript all cards show.
- **Hero preview**: a new template lands on the pile every 3.4 seconds. Clicking a tab stops the loop on that template, hovering pauses it. With a mouse, the page leans toward the pointer.
- **What a UK CV looks like**: the paragraph plus a drawing in HTML of the page: length, order of the parts, photo or not. It follows the country and the wording of the brand: `PLAN`, `PLAN_SIZE` and `PLAN_PHOTO` in `page.mjs`. Change it together with the paragraph.
- **The top of your CV**: line by line, the weak one struck out and the better one next to it. Both are text in the HTML, read out as "Weak start" and "Good start". `good` and `weak` need the same number of lines. CV Elevator uses its marker instead of the pen: words in [brackets]. The strokes draw once when the block comes into view.
- **Which template**: one answer with its page, then the table. The first row is the template that the answer names first. Pointing at a row shows its page, a click or keyboard focus keeps it and changes the button. The name links to the card. It stays a real `<table>` with every column; on a phone the first column stays and the rest scrolls sideways. Without JavaScript the first template and all rows are there.
- **Countries compared**: pick the country your CV comes from and see only what to change for the country of the page. The old habit is struck out, the new one is next to it, and one line names what already fits. Three radio buttons, the first one is checked in the HTML, and CSS shows its list. All lists and the full table (folded under a link) are in the HTML, so nothing needs JavaScript. The rows come from `compareRows`, which rows count as a change is decided by `agrees` in `page.mjs`, the short texts are `swap` in `LOOK`. Chosen on 24 December 2026 because a reader who applies from abroad needs the changes, not a comparison of four countries. Rejected: the plain table (generic, the reader has to find the differences), four drawn CV pages (repeats the drawing in the country advice), a list of exceptions per habit (the longest of all on a phone).
- **Categories**: each card opens a filter page, or goes up to the templates and sorts them. In the pictures, the scan ticks each row as it passes, the page writes itself, the two files fan out once.
- **Button icons**: on hover the upload arrow travels up through its file and the Create file (Phosphor `file-plus`, on every brand) tips 6 degrees while its plus grows, both on the same spring. Leaving early turns the movement around.
- **Section by section**: each card icon plays once when it comes into view, 110ms apart in a row, and again when a mouse enters the card. The shapes are Phosphor duotone split into parts, in `src/section-icons.mjs`. The advice on filter pages uses the same icons and timing.
- **Checks (CV Lite)**: the whole row is the label. The tick pops in on a spring, the row presses in a little. Works without JavaScript.
- **Portraits (Elegant CV)**: the three sitters step into their frame once, 70ms apart.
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

- **One query per page**: cv templates uk, cv template uae, resume templates australia and the live query of each global page, plus the filter version of each. The other brands take a longer form of it, see `title` in their files.
- **Titles** stay within 60 characters, brand name included, so search results do not cut them. The query comes first.
- **Same brand, other country**: the pages share a layout, not their text. `templatesByCountry` in `content.json` and in each brand file says what a template means for a reader there: where the profile goes in the UK, where the photo and visa status go in the UAE, where the referees go in Australia. It describes the sample on the card, so change both together. A template without a line for the country keeps the general one from `templates`. Facts that are the same everywhere (price, "follow the ad") keep the same words. Sentences of 8 words or more that two countries share: 15% at most on the main pages.
- **Filter pages, same brand, other country**: on 25 December 2026 ten of them got their own intro, advice and FAQ, because up to 67% of the five-word phrases were the same in two countries. CV Lite: UK ATS, Creative, Modern and Word, UAE Creative and Modern. Resumedone: UK Creative and Modern, UAE Creative. Elegant CV: UK ATS. A second round the same day gave every country its own wording outside the US pages: the same filter in two countries now shares 7% of its five-word phrases on average, 18% at most. Write about what differs in the country (NHS Jobs has no CV upload, the Home Office wants no name, Dubai has a freelance licence), do not swap synonyms. Global pages were left alone. A guide item in `filters` takes a source key as its fourth value.
- **Other brand, same country**: no sentence of ours is the same in two brands. The small lines that every page has (the note about the job ad, the visa note, the ATS note, table captions, the FAQ heading) are in `LOOK` in `page.mjs`, one version per brand. Still the same on purpose: the CTAs, the links to the category pages, short labels and facts, and the articles in `live.json`, which were copied from the live pages.
- **Render on the server**: head tags, JSON-LD, all cards and all FAQ answers must be in the first HTML response.
- **JSON-LD** is built from the visible text. Change the text and the markup follows. The Organization and WebSite `@id` values match the live site. FAQ markup no longer gives a rich result in Google; it is kept because it costs nothing.
- **hreflang** only works when pages link back to each other. Add `en-GB`, `en-AE` and `en-AU` to the live `/resume-templates` page and to each of its language versions, in the same release as the new pages.
- **Global pages** keep the live article, the table of all templates (folded, but in the HTML) and the live FAQ, with corrections where the live text did not match the templates. Compare Search Console data before replacing them.
- **Sources**: linked next to the advice, list in `SRC` in `page.mjs`. No page says a format is official. GulfTalent, Bayt, UC Davis and Oregon State block automated requests, so check those four links by hand. NHS Jobs, Home Office, Prospects, Filming in England, University of Bath and Dubai Media City were read on 25 December 2026. Check the first two again before launch, their rules can change.
- **After launch**: add the new URLs to the sitemap, link to them from `/resume-templates`, and request indexing in Search Console.
- **Update date**: `UPDATED` in `page.mjs`. Change it only when the content changes.

## Links

All links point to live pages, checked on 24 Dec 2026, except the new pages: UK, UAE, Australia, `/simple`, `/modern` and `/creative`, and every filter page on CV Lite. Those return a 404 until launch. Template cards use the same `/resume-options?template=...&color=...` link as the live grid.

## Placeholder or to connect

- Header, footer, prices and payment logos: use the product's own components
- Share images are in `assets/og/<brand>/`, 2400 x 1260 JPEG (1200 x 630 at 2x), one per country and brand and one for each page for all countries. Upload each brand's files to `/og/` on its own domain; the metadata expects them there. They have no text besides the template, so they work in every language. The source is `og/og.html`; `node og/render.mjs` draws them again (needs Chrome).

## Prototype only

`vercel.json` sends `noindex` so the review link stays out of search. Do not copy that header to production.
