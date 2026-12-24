# BuilderTabs

Tab bar of the cover letter builder. Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML.

- Three tabs: Letter, Details, Design. `role=tablist`, each tab `aria-selected` and `aria-controls` its panel.
- Selected tab: brand blue text and a 2px brand underline; others `text-secondary`. Weight never changes between states.
- Sticks to the top of the form column while the panel scrolls.
