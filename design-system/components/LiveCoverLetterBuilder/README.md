# LiveCoverLetterBuilder

The cover letter builder (`resumedone.co/cover-letter/<id>/finish`), copied 1:1 from the live app on 19 Dec 2026. This is where the AI Cover Letter landing hands people over after Generate. It replaces the redesign in the **Cover letter builder** group for that flow (decided: the builder must not be redesigned, it has to match the product).

- **How it was copied.** The rendered DOM and every CSS rule of the logged-in page, at three widths, are in `source/` (kept in the local project only, not in this repo or the artifact). Nothing is redrawn: markup, class names, styles and inline SVG icons are the product's own. Built by `tools/build_live_cover_letter_builder.py`: change the script, not the HTML.
- **Three layouts, as React renders them live:**
  - 1200px and up: form column plus the live A4 preview (`source/finish-closed.html`).
  - 980 to 1199px: the form alone, the AI superpowers cards stacked (`source/finish-tablet.html`).
  - Below 980px: the mobile form, with "Write my Cover Letter with AI" at the top and the AI translation block under Next: Download (`source/finish-mobile.html`).
  The page mounts the layout for the window width and reloads when a breakpoint is crossed.
- **Open states.** `source/finish-open.html` is the desktop page with "Show font and size settings" and the closing "Show more (5)" opened; `finish.css` also holds the rules the live page injected when each dropdown opened.
- **Fonts.** Gilroy from `fonts/`; Rubik, Geist, DM Sans and the nine signature fonts from `fonts/builder/` (downloaded from resumedone.co); Alex Brush from `fonts/templates/`. The other fonts only appear inside the title and body font pickers and still load from resumedone.co; where a host blocks that, those option names show in a fallback font.
- **Tokens.** Colours stay as the product's CSS has them. They are not remapped to DS tokens by value, because tokens are picked by role, not by a matching number.
- **Behaviour replayed by the script.** Dropdowns open and close with the live classes, chips for salutation and closing, Show more (5), font and size settings, accent colour (swatch and the Tokyo section bars), signature font, date format, and typing in fields and both editors updates the preview. The preview scale follows the pane (36vw for the 794px sheet) as live.
- **Not replayed.** Picking another template (only Tokyo was captured), the Draw signature tab, font size sliders, AI actions, Upload photo, Add link and Next: Download. Each looks as live but does nothing.
- **Data.** The test account's dummy person is swapped for the landing persona: Lena Hoffmann applying for Senior Product Marketing Manager at Harbor Labs, the same letter as the landing's LetterSheet (`who=lena`), email on `@example.com`. Employer fields stay empty, as the live page had them after AI generation. Grey values (San Francisco, Apple, Frank Doyle) are the product's placeholders.
