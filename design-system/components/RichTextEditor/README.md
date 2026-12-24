# RichTextEditor

Multi-line editor for descriptions and the summary: floating label, a formatting toolbar along the bottom, and "Improve with AI" bottom-right.

- `.fef-editor` (white, `field-border`, radius 8, min 200px) with `.fef-editor__body`, `.fef-editor__toolbar` of `.fef-tool` buttons (bold, italic, underline, strike, lists, link, spell check, colour, highlight, align) and a `fef-btn--ai`.
- Placeholder copy is a realistic example sentence, in `field-placeholder`.
- AI button is disabled until there is text.
