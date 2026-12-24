# CtaButtons

The pair of landing-page calls to action: Create my resume (coral) and Upload my resume (blue).

- Both 52px tall, padding 0 28, radius 12px, 18px semibold white, gap 12px, wrapping.
- Create my resume: `#FF6F5B` with shadow `0 8px 24px rgba(29,44,67,.12)`. It is the main action and comes first.
- Upload my resume: `#1688FE`, no shadow.
- Align `center` under centered heroes, `flex-start` in left-aligned sections.
- Landing pages only. Inside the builder use Button (48px, radius 4px).
- White on `#FF6F5B` is 2.74:1 and fails AA, even the 3:1 for large text (18px semibold is not large text; that starts at 18.66px bold or 24px). Kept as on the live landing page.
- Source: Resume Template Landing Page, `CtaButtons.dc.html`.
