# Handoff - Best resume layout

A fourth AI superpower on the Finish step of the Elegant CV builder. The user picks page count, column layout and paper size, gets three layouts of their own CV, and applies one. For subscribers. Design and clickable prototype, not final: waiting for review.

## Get this project

This clones only this project and the design system it needs. Python 3 is the only requirement.

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/gp-design.git best-resume-layout
cd best-resume-layout
git sparse-checkout set projects/best-resume-layout design-system
python3 -m http.server 4820   # http://localhost:4820/projects/best-resume-layout/index.html
```

**Review preview**: https://claude.ai/artifact/UBviVS1pBgk7VDrETB3M9g (private, it opens for others once its owner shares it).

The bar at the top is for reviewers only. Each state also has a link: `#closed`, `#options`, `#loading`, `#results`, `#two-pages`, `#no-fit`, `#error`, `#applied`, `#over-limit`, `#free`.

## Files

- `index.html`, `app.css`, `app.js`: the builder screen, its states and the review bar
- `resume.js`, `resume.css`: the Budapest template redrawn so it reflows, in six layouts, real pagination, and the search for a setting that fits
- `tools/stage.py`: copies everything into one folder for the review Artifact

It has no `project.mjs`, so `node build.mjs` leaves it out of `dist/`: an unreleased product screen, not a landing page.

## States

| State | What happens |
| --- | --- |
| Closed | Fourth card, same size and style as the other three |
| Options | Panel opens under the cards, inside AI superpowers. The preview does not change |
| Loading | Three placeholders, the current CV stays visible, Cancel is there |
| Results | Three layouts, a large preview, the reasons, Use this layout and Continue editing |
| 2 pages | Page control `1 / 2`, thumbnails show a second sheet behind the first |
| Can't fit | How many lines over, which sections take the space, Try 2 pages, Review my content |
| Error | Try again. CV and choices unchanged |
| Applied | The page grows into the normal preview. Card shows "Sidebar left applied". Undo and See other layouts |
| Edited past 1 page | Notice above the preview: Fit to 1 page again, Keep 2 pages |
| Free user | Panel works, the button is Upgrade to generate and leads to the existing Checkout, choices kept |

## Decisions

- **Resume title sits 24px under the stepper**, live has 50px (owner's request, 28 Dec 2026). It belongs to the whole builder, see *The builder page* in the design system README.
- **Thin, quiet scrollbars** on the form and the preview (same request), not the wide grey bar on live. Same section of the README.
- **The example is Budapest only** (owner's choice). The three results are three layouts of the user's own template: template, photo and accent color stay, the arrangement changes. This also follows the brief: adaptations of the CV, not template switches. The Template field stays on Budapest after applying.
  - 2 columns: Sidebar left (the template as it ships), Sidebar right (skills move into the sidebar), Slim sidebar (dates go under the role).
  - 1 column: Dark header, Side headings, Compact. **Budapest has no one-column version today**, so these three are new proposals and need approval.
- **Page count starts on 1 page** when the CV is longer than one page and can fit on one. The people who ask for this want a shorter CV. Otherwise No preference. Columns always start on No preference.
- **Paper size has no "No preference"**: a file always has one size. It starts from the country in Contact details, US Letter for the US and Canada, A4 elsewhere. The prototype shows the A4 case only.
- **Selected options are pale blue with a border and a check**, not solid blue with white text: white on brand blue is 3.5:1 and fails WCAG AA at 13px.
- **The whole thumbnail is the control**, so there is no "Preview layout" button on each card. Use this layout stays in view at every width checked.
- **Reasons are measured**: text size, sections and bullet points are counted on the finished pages. Don't show a reason that can't be checked.
- **Smallest body text 11px** (the builder default is 12px). Our proposal, the product team should confirm it.
- **"Can't fit" only after every layout was tried.** The prototype tries three per column choice.

## Sizes

- 980px and up: two panes. Preview column under 648px wide: actions become a bar at the bottom of the preview, reasons go under the page.
- Below 980px: one column. Loading, results and messages open over the form, and closing returns to it.
- Checked at 1920, 1536, 1440, 1366, 1024, 980, 768, 414, 390 and 360: nothing scrolls sideways. Chromium only, not yet Safari or a real phone.

## Motion

Panel 280ms open, 220ms close. Results come in once, 280ms with 40, 70 and 90ms delays. Switching layouts fades 160ms with a pointer and is instant from the keyboard. Applying moves the page into place in 300ms. With reduced motion only fades stay.

## Open

- The template renderer, real AI and checkout are not connected: the wait is a timer, the layouts are computed in the browser.
- The CV is fictional sample data.
- Copy is English only. German and French need a check of the three-option controls.
- After approval: component cards, a README section and the project row in the design system.
