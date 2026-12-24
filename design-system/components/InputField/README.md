# InputField

Text input with the label as a small chip sitting on the top border.

- Markup: `.fef-field` wrapping `<label class="fef-field__label">` and `<input class="fef-input">`. The label chip takes the page colour (`field-label-bg`) to cut the border, so put fields on `bg-secondary`.
- Label: 11px semibold uppercase, add "(REQUIRED)" in the label text for required fields. An info icon (`.fef-info`) may follow it.
- Value and placeholder 15px semibold; placeholders show a realistic example ("Budi", "+62 21 5678901").
- Focus: border `field-border_focus`. Valid: green block `.fef-field__valid` (37×48) with a check at the right end. Error: border `field-border_error`, alert icon `.fef-field__icon`, and `.fef-field__error` below (11px `field-error-text`), with `aria-invalid` and `aria-describedby`.
- Two columns, 30px apart, 28px between rows.
