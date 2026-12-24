# ScreenCoverLetter

The cover letter builder after "Generate", redesigned. Letter tab, 1440 x 900. Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML.

- **Why it changed.** The live page is one 4,200px scroll: design settings first, then 14 personal and employer fields copied from the resume, then the letter. People arrive from Generate to read and fix the letter, so the letter now comes first and the rest moves into tabs.
- **Layout.** Form column 720px on `bg-secondary`, preview 720px on `bg-quaternary` with the live A4 sheet (the `LetterTokyo` card) scaled to the pane, close X top right and the expand button bottom right, both the product's icons.
- **Header.** Title with rename pencil, a small Saved pill, and the three AI tools from the live "AI superpowers" card as compact buttons (Write with AI, Application Kit, Translate) instead of a 171px card.
- **Tabs.** **BuilderTabs**: Letter, Details, Design. The tab bar sticks to the top of the form column.
- **Letter tab.** Greeting (**PhrasePicker**, the hiring manager's name first), Letter body (toolbar plus **CoverLetterAiBar** with labelled quick actions), Closing (**PhrasePicker** with Show more), Signature (**SignatureField**).
- **Footer.** "Next: Download" primary with the product's arrow, right aligned, as on every builder step.
- Wired in the card: tabs, chips fill the field, Type and Draw, AI quick actions fill the prompt and enable Send, template thumbnails swap the preview.
