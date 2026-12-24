# SuggestionCard

One AI suggestion for a CV section (Headline, Summary, Work Experience, Education). The user applies it or keeps the original and moves on.

- Section title above the card: 20px icon + 22px semibold (18px in the builder column), status on the right ("Completed" in `#0B7A62`, or "N suggestions to review" in `text-secondary`).
- Card: white, 1px `#E3E3E4`, radius 8, padding 20, gap 16.
- What to improve: `#F5F6FA` box, radius 8, padding 16. Title 15px bold, bullets 14px semibold `#46466B` with a 5px brand-blue dot.
- Suggested version: label 16px bold, Regenerate link (arrows icon, 14px semibold brand). Text box white, 1px border, radius 8, padding 12/14, text 15px medium `field-text`. Note under it 14px semibold `text-secondary`.
- Actions: primary 50px "Apply & continue" with arrow; secondary is a text link "Keep original & continue" 16px semibold `#46466B`.
- Work Experience shows one card per role with a "1 of 3" counter; loading and error states reuse the card with the text box replaced by a skeleton or a "could not load" message with Try again.
- Source: ATS Score - Resumedone, 05a to 05d, 11a to 11d.
