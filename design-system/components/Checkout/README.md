# Checkout

The Download step's paywall (`/checkout`), measured on resumedone.co and dreamresume.app and checked on elegantcv.app and cvelevator.app. All four render it with the same tokens; only the header logo changes, and CV Elevator offers just the first plan (no monthly option). Nothing on this page was submitted.

## Layout
- Header: brand logo on white, then a full-width guarantee banner `checkout-banner` #0099da, Gilroy SemiBold 14/22 white, 8px padding.
- Page title 40/55 Gilroy Bold `text-body-strong`, centered, 48px top.
- Two columns, max 1240px: the offer card (white, radius 8, padding 32) and a 397px plan column, 24px gap.

## Offer card
- "Included in this offer" 32/44 Bold, centered.
- Six features in a 2×2+2 grid. Icon 48×48 (assets *Checkout*: `unlimited-cvs` green, `cover-letter` orange, `multiple-formats` orange, `ai-models` blue, `cancel-anytime` cyan, `trial-calendar` navy), title Gilroy Bold 18/24, text Regular 18/24 `text-body-strong`.
- Guarantee box `checkout-guarantee-bg` #f4f9ff, radius 16, padding 16, with the 90px `guarantee-badge` rosette; title chip `checkout-guarantee-chip` #c8e0ff, text `checkout-guarantee-text` #0050c7 Bold 18/24, radius 16px 0 (two corners); body Regular 18/24.

## Plan column
- Locked-file card: radius 12, large shadow. Head strip `checkout-dark` #0d1240, `check-ready` icon 18px + "Your files are ready!" Medium 14/20 white. Body 196px: a blurred capture of the user's resume (shown here as a neutral gradient), `lock` icon 40px and "Unlock your files" Medium 20/30 white.
- Plan options: radius 8, padding 16×24, 1px `checkout-plan-border` #c4c4c7; selected uses `checkout-banner` border and a filled radio. Price Gilroy Bold 40 with 24px superscript cents; label Bold 16/24. "MOST POPULAR" pill `checkout-popular` #fc8302, 12px SemiBold uppercase, radius 100, padding 8×16.
- Continue button: full width, 52px, radius 8, `checkout-banner`, Gilroy SemiBold 18 white.
- Trust list: 22px line icons (`trust-guarantee`, `trust-cancel`, `trust-instant`, dark #14141f) + Regular 12px.

## Below
- Fine print Medium 18/24 `checkout-muted` #a4a4a4, "email" link Bold `checkout-banner`.
- Legal line Medium 16/14 black with three links in `checkout-banner`.
- Testimonials: title Bold 30, quotes Regular 18/24, author Bold 18/24, 72px round avatar. Avatars are real customer photos on the site and are not copied here.
- Footer `checkout-footer` #14141f: "We accept these payments:" SemiBold 18/32 white + payment marks 28px tall (assets *Payment methods*: CB, Mastercard, Visa, Amex), then the company name.

## Copy and pricing
Prices and renewal terms are copied as seen on 2026-12-07 ($0.60 for 3 days, then $29.99 a month; or $9.99 first month). Check them against the live page before reusing; they are business data, not design tokens.

## Loading state
While prices load, the page shows a skeleton: a full-width title bar and three plan-card placeholders (white, radius 12, soft shadow) with grey bars (#ececec, radius 4) for the title, price, button and seven feature lines. Use the same bar colour for any loading state on this page.
