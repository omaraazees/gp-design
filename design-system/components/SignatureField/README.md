# SignatureField

Signature block of the cover letter builder. Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML.

- Show signature switch (`fef-toggle`), then a segmented Type / Draw control (`fef-seg`, radiogroup) with the product's keyboard and signature icons.
- **Type**: signature text (valid state) and a font select that previews the name in Alex Brush, the signature font of every letter template.
- **Draw**: a white pad with a baseline and Clear.
- Size slider (`fef-slider`) with minus and plus, value shown as a percentage.
