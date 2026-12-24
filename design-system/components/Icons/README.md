# Icons

The 82 builder icons from the FEF library, shown in their original colours, grouped by use.

- Source files: `icons/<name>.svg`. Each file keeps the exact colours, per-layer opacity, strokes and fill rules from the library, so the soft tints and two-tone details render as designed. Do not flatten them to a single fill.
- Recolouring: single-colour icons (Colour column shows a token or one hex) can be inlined with `currentColor` in place of the fill and then coloured by the parent. Multi-colour icons (resume section pictograms, `logo`, `template-selected`, `plus-soft`, `ai-improve` and similar) keep their own colours and opacity; never recolour them.
- White and near-white icons (`text-white`, `#f2f5fa`) sit on a dark or brand fill, so the card shows them on a dark tile.
- `info-dot` is a white "i" glyph set in Gilroy Medium 12px; it sits on a filled circle (tooltip trigger).
- Sizes: draw at the size listed (most are 16–24px). Pair icon-only buttons with an `aria-label`.

| Icon | Group | Size | Colour |
| --- | --- | --- | --- |
| `title-edit` | Actions | 20.8×20.8 | text-primary_alt |
| `color-picker` | Actions | 40×40 | multi-colour |
| `minus` | Actions | 10×2 | text-body-strong |
| `plus` | Actions | 10×12 | text-body-strong |
| `photo-delete` | Actions | 16×16 | #fb0007 |
| `edit` | Actions | 16×16 | text-brand-primary |
| `bookmark` | Actions | 16×16 | text-brand-primary |
| `drag-handle` | Actions | 8×13 | #2b7fff |
| `plus-circle` | Actions | 16×16 | text-brand-primary |
| `delete` | Actions | 16×16 | danger |
| `plus-circle-alt` | Actions | 16×16 | text-brand-primary |
| `section-add` | Actions | 16×16 | text-primary_alt |
| `move` | Actions | 20×20 | #0b78e8 |
| `trash` | Actions | 16×16 | text-brand-primary |
| `upload` | Actions | 24×24 | text-secondary |
| `rotate` | Actions | 24×24 | text-secondary |
| `plus-soft` | Actions | 20×21 | multi-colour |
| `clipboard` | Actions | 18×22 | text-brand-primary |
| `reset` | Actions | 16×16 | #1a4a7b |
| `section-rename` | Actions | 16×16 | #bfc5d6 |
| `chevron-down` | Navigation | 18×12 | #0099da |
| `arrow-right` | Navigation | 20×14 | text-white |
| `arrow-left` | Navigation | 16×11 | text-secondary |
| `chevron-up` | Navigation | 18×12 | text-brand-primary |
| `close-modal` | Navigation | 24×24 | text-body-strong |
| `close-small` | Navigation | 16×16 | text-body-strong |
| `close` | Navigation | 20×20 | #9c9cb5 |
| `close-large` | Navigation | 40×40 | #4c4c55 |
| `arrow-back` | Navigation | 16×16 | text-secondary |
| `close-white` | Navigation | 13×13 | text-white |
| `slider-minus` | Navigation | 12×2 | text-body-strong |
| `slider-plus` | Navigation | 12×12 | text-body-strong |
| `preview-expand` | Navigation | 26×26 | text-white |
| `preview-close` | Navigation | 18×18 | text-body-strong |
| `check-small` | Status | 12×10 | text-brand-primary |
| `check` | Status | 18×18 | text-white |
| `check-circle` | Status | 14×14 | text-white |
| `info-dot` | Status | 15×15 | text-white |
| `info-circle` | Status | 16×16 | text-brand-primary |
| `check-thin` | Status | 22×18 | text-brand-primary |
| `check-tiny` | Status | 14×14 | text-brand-primary |
| `check-circle-outline` | Status | 14×14 | text-brand-primary |
| `template-selected` | Status | 65×65 | multi-colour |
| `ai-sparkle` | AI | 19×19 | text-brand-primary |
| `translate` | AI | 24×24 | text-brand-primary |
| `proofread` | AI | 24×24 | text-brand-primary |
| `formatting` | AI | 20×20 | text-brand-primary |
| `ai-improve` | AI | 15×14 | multi-colour |
| `proofread-outline` | AI | 22×22 | text-brand-primary |
| `bold` | Editor | 24×24 | black |
| `italic` | Editor | 24×24 | black |
| `underline` | Editor | 24×24 | black |
| `strikethrough` | Editor | 24×24 | black |
| `list-numbered` | Editor | 24×24 | black |
| `list-bulleted` | Editor | 24×24 | black |
| `link` | Editor | 24×24 | black |
| `spellcheck` | Editor | 19.2×19.2 | black |
| `text-color` | Editor | 16×16 | black |
| `highlight` | Editor | 16×18 | black |
| `align` | Editor | 19×14 | black |
| `image-small` | Editor | 16×16 | text-secondary |
| `image-large` | Editor | 24×24 | text-secondary |
| `contact` | Resume sections | 22×22 | text-brand-primary |
| `summary` | Resume sections | 18×22 | text-brand-primary |
| `skills` | Resume sections | 20×20 | text-brand-primary |
| `links` | Resume sections | 20×20 | text-brand-primary |
| `personal` | Resume sections | 25×24 | multi-colour |
| `license` | Resume sections | 25×24 | multi-colour |
| `employment` | Resume sections | 22×22 | text-brand-primary |
| `education` | Resume sections | 24×24 | text-brand-primary |
| `languages` | Resume sections | 24×24 | text-primary_alt |
| `hobbies` | Resume sections | 24×24 | text-primary_alt |
| `courses` | Resume sections | 24×24 | multi-colour |
| `custom-section` | Resume sections | 24×24 | multi-colour |
| `references` | Resume sections | 24×24 | multi-colour |
| `extracurricular` | Resume sections | 24×24 | multi-colour |
| `internships` | Resume sections | 24×24 | multi-colour |
| `publications` | Resume sections | 24×24 | multi-colour |
| `custom-skills` | Resume sections | 24×24 | text-primary_alt |
| `achievements` | Resume sections | 24×24 | text-primary_alt |
| `declaration` | Resume sections | 24×24 | multi-colour |
| `logo` | Brand | 24×24 | multi-colour |
