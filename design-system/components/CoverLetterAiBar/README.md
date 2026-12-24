# CoverLetterAiBar

AI edit bar at the bottom of the letter editor. Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML.

- Replaces the live bar of four grey icon-only buttons and a "Describe your change..." field. The four actions keep the product's icons and get labels: Improve, More professional, Add keywords, Fix grammar.
- An action fills the prompt; the person can edit it before sending. Send stays disabled until there is text.
- States: **idle**, **typing** (Send enabled), **working** (input disabled, spinner and what is being rewritten in a `role=status` line), **done** (green check, what changed, Undo).
- Spinner respects reduced motion.
