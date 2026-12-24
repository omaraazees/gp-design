# ScreenCoverLetterDetails

Details tab of the redesigned cover letter builder, 1440 x 900. Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML.

- An info banner says the fields come from the resume and that edits only change this letter.
- **Your details** (9 fields) and **Employer** (7 fields) in the standard two-column field grid, valid fields show the green check block.
- **Links**: the dashed Add link row with the product's plus-circle icon.
- **Profile summary** moved here from between the details and the letter: in the live builder it sits above the letter and usually repeats it. It only prints in templates that have the section.
