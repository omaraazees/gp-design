# PhotoPrompt

"Add a photo to your CV?" modal, shown after a template is chosen on **Elegant CV** (left, brand blue) and **CV Elevator** (right, orange). Resumedone and Dream Resume skip it. Choosing *Skip for now* adds `uploadPhotoConfirmation=skipForNow` to the next URL.

- Modal `.fef-photo`: 650px, white, radius 8, padding 24×48 (24 all round on Elegant CV), centered text, close button top-right.
- Sample portrait 92px, radius 12, with a green check badge (`badge-popular`). The portrait here is the library sample `avatar-sample.jpg` (assets *Account*); the live sites use their own stock photo.
- Title Gilroy Bold 32/44 `text-body-strong`; lead Regular 16/24 (15.4px on CV Elevator).
- AI panel `.fef-photo__ai`: `checkout-guarantee-bg` #f4f9ff, radius 8, padding 24; title Medium 16 `text-primary` with a sparkle-wand icon ("Optional: AI Professional Photo Maker" on Elegant CV, "AI Photo Enhancer" on CV Elevator); three perks Medium 16 #1e1e1e with a checkbox icon (green on Elegant CV, orange on CV Elevator).
- Elegant CV: note "**Don’t worry!** If you can’t do it now, you can do it later." Regular 16/24; buttons 200×56, radius 4, SemiBold 18/24: *Skip for now* `format-tag-bg` #f6f6f6 with `modal-title` text, *Add Photo Now* `bg-brand-solid`.
- CV Elevator `.fef-photo--cve`: buttons 200×49, SemiBold 16: *Skip for now* white with `cvelevator-cta` text, *Add Photo* `cvelevator-cta` fill with a 10px "You can do it later" line.
