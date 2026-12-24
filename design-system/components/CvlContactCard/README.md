# CvlContactCard

The CV-Lite contact page pattern, and the **grid canvas** behind every CV-Lite support and account page (contact, help center, dashboard redesign).

- **Grid canvas**: `bg-secondary` (#F7F7FC) with 1px lines every 40px in `cvlite-grid-line` (rgba(51,51,79,.03)): `linear-gradient(to right, rgba(51,51,79,.03) 1px, transparent 1px), linear-gradient(rgba(51,51,79,.03) 1px, transparent 1px)` at `40px 40px`. Decoration only: never put text on it without a card.
- **Card**: white, radius 16, padding 32 (28 here), two-layer shadow `0 5px 15px rgba(0,0,0,.07), 0 15px 35px rgba(50,50,93,.1)` (`shadow-cvlite-card`). Left: 300px 3D illustration, radius 16, with the consent text under it. Right: title Bold 30/38, lead Regular 16/24 `text-secondary`, fields 48px radius 8 with labels above (not the floating builder label), full-width 44 to 48px submit.
- The consent text is legal copy: use the official translation per language.
- Source: cv-lite.com/contact-us, 14 Dec 2026.
