# PhrasePicker

Field plus suggestion chips for the salutation and the closing. Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML.

- `fef-phrases` holds `fef-chip` buttons with `aria-pressed`; the pressed chip uses `chip-active` with a brand border.
- Picking a chip writes it into the field above (with the comma). Typing in the field unpresses all chips.
- Salutation: the hiring manager's name comes first when it is known, then the live five, then No greeting with the product's icon.
- Closing: five chips and "Show more (5)".
