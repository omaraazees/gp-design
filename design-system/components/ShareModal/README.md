# ShareModal

"Share your resume" panel, opened from **ShareButton**. Desktop modal and mobile bottom sheet. From the [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) project, artboards `ShareModal`, `ShareModal-Copied`, `ShareModal-Off` and `Mobile-Share*`.

- Desktop: 520px wide, radius 12, padding 24, gap 20, shadow `0 0 0 1px rgb(29 44 67 / .05), 0 8px 16px rgb(29 44 67 / .08), 0 24px 56px -12px rgb(29 44 67 / .28)`. Title 20/28 bold, close icon button 44px (`#9C9CB5`).
- Mobile sheet: full width, radius 16 16 0 0, padding 20 16 (24 + safe area) at the bottom, shadow `0 -8px 24px rgba(29,44,67,0.12)`, 40 x 4 grab handle `#DDDDE4`. Inputs go to 16px, Open moves next to Copy (see **CopyLinkField**).
- Two option cards, each radius 8, border `#E3E3E4`, padding 16: a 40px icon tile (`#EDF8FF` fill, brand blue Phosphor `link` / `globe`), 16px bold title, 14px lead in `text-secondary`.
  1. **Share CV link**: read-only view at `resumedone.co/r/<slug>`, always on. The CV link page is `noindex`.
  2. **Publish as a .cv website**: **PublishSwitch** on the right; when on, the website field with the live dot. This one is indexed.
- Behaviour: `role="dialog"`, `aria-modal`, Escape closes, Tab is trapped inside, Copy gets focus on open with a fine pointer only (no keyboard pop-up on phones). Only one Copy shows Copied! at a time.
