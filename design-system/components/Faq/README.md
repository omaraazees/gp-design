# Faq

Question list on landing and sample pages, built on native `details` / `summary` so it works without JS and the answers stay in the HTML for SEO.

- **Always centered.** Every FAQ, on every page, uses one layout: the section title centered (`text-align: center`) and the question column centered on the page under it (`max-width: 800px; margin: 0 auto`). Never put the title in a left column with the questions on the right.
- Questions and answers stay left-aligned inside the column, caret on the right edge. Only the title text is centered.
- Width: FAQ column capped at 800px, 16px side padding on phones. Title 40/46 bold, 32px above the list.
- Row: bottom border 1px `#E3E3E4`, plus the same line above the first question. Summary min-height 44, padding 20/0, question 18/26 semibold `#1D2C43` as an `h3`, caret 20px brand blue that turns 180deg when open.
- Answer: 16/26 medium `#575E6F`, 20px under.
- First question open by default. Mark up with FAQPage structured data.
- Source: Resume Samples SEO rework (sample page) and AI Resume Translator. Centered layout confirmed for all FAQs by the team on 17 Dec 2026.
