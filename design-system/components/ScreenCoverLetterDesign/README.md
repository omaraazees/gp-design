# ScreenCoverLetterDesign

Design tab of the redesigned cover letter builder, 1440 x 900. Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML.

- **Template**: the 7 cover letter templates as thumbnails (asset group *Cover letter previews*) instead of a select; picking one swaps the preview.
- **Accent colour**: the selected template's palette (Tokyo shown), `fef-swatch`.
- **Fonts**: title and body selects.
- **Text size**: the live builder's 14 plus and minus buttons become 7 rows in a disclosure, each with a value (`fef-size`).
- **Date and language**: date with valid state, date format, letter language.
