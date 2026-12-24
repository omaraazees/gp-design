# Handoff - Resume proofreader

Landing page for the Proofread resume feature. First version, Resumedone only, not final.

## Get this project

This clones only this project and the shared files it needs. Node is the only requirement, there is nothing to install.

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/gp-design.git proofread-landing
cd proofread-landing
git sparse-checkout set projects/proofread-landing shared design-system preview
node serve.mjs   # http://localhost:4810/preview/proofread-landing
```

Live route: `/ai-resume-proofreader`, next to `/ai-resume-translator`. It returned a 404 on 24 Dec 2026, so it is free to use.

## Files

- `src/resumedone.json`: all text of the page, the demo included. A new brand gets its own `<brand>.json` with its own wording, and its slug in `project.mjs`. No text is shared between brands.
- `src/page.mjs`: markup, metadata and JSON-LD, built from that text
- `assets/styles.css`: layout and components, tokens only
- `assets/demo.js`: the hero demo
- `og/render.mjs`: draws the share image from the demo
- Header, footer, prices and payment logos are placeholders for the product's own components

## Sections

1. Hero: H1, lead, upload and create buttons, working demo of the feature
2. What does the Resumedone resume proofreader do: answer paragraph and facts
3. What it catches: spelling, grammar and punctuation, repeated details, with real corrections
4. How to proofread your resume in 4 steps
5. Resume proofreader, spell checker or AI chat: table
6. What you still need to check yourself
7. Questions and answers
8. Closing buttons

## Demo

- It copies the product: same three groups, same issue titles, before and after, Apply fix, Apply all, Undo.
- Click a marked word to see its issue. After a fix it goes to the next open issue. Issues and buttons do not change place.
- One mark for the whole page: red strike for the mistake, green for the correction, as real `del` and `ins`. It is not used as decoration.
- Without JavaScript the mistakes and the first issue are shown and the buttons are hidden.
- Motion is limited to 150 ms on hover, press and the group check mark. No scroll animation. Reduced motion removes the scale.

## Buttons

Upload is the only filled button in the hero, because the page is for people who already have a resume. Create new resume is outlined. `data-cta` values: `header_create`, `hero_upload`, `hero_create`, `demo_apply`, `demo_apply_all`, `footer_upload`, `footer_create`.

## SEO and GEO

- Main query: ai resume proofreader. Second: resume grammar checker, covered in the text and not in the H1.
- Section 2 opens with a sentence that defines the tool and names the brand, so it can be quoted on its own. The facts under it are a `dl`, the comparison is a real `table`, the steps are an `ol`.
- Two of the questions come from People also ask for the main query: "Can AI proofread my resume?" and "Can ChatGPT be used as a proofreader?" (Google US, 24 Dec 2026).
- Everything is in the first HTML response. Keep it that way.
- JSON-LD: Organization, WebSite, WebPage, WebApplication, BreadcrumbList, FAQPage. It is built from the visible text. FAQ markup no longer gives a rich result for most sites.
- After launch: add the URL to the sitemap and link to it from the home page and `/ai-resume-translator`. No `hreflang` until the page is translated.
- `updated` in the JSON is the date on the page. Change it only when the content changes.

## Confirm before launch

| Point | Used on the page | Why |
| --- | --- | --- |
| Where an upload lands | "Open the Finish it step" in step 2 | Today the check is on the last step of the builder. A visitor from this page expects the results right after the upload. Best fix: open the proofread results directly |
| Upload formats | PDF, Word, ODT, TXT, RTF, HTML, JPG, PNG, HEIC | Read from the upload field on 16 Dec 2026 |
| What is paid | "Downloading requires a subscription" | Can the check and the fixes be used before paying? If yes, say it in the hero |
| Languages | Not mentioned | If the check supports more than English, add it. The top result for the main query accepts English resumes only |
| Layout stays the same after a fix | Hero lead and comparison table | Longer text can move a line to the next page |
| Upload on phones | Button links to `/upload-resume` | The design system says no upload below 980px, the CV templates pages do offer it. Pick one |

## Not done

Other brands, translations, final header and footer, analytics events beyond the `data-cta` names.
