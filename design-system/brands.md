# Brands

Great Ponton runs several consumer products on the same FEF platform: the same builder flow, components and resume templates, with their own landing page, logo and accent colour. Everything in this system applies to every brand; only the items below change per brand. Four brands are documented in full. CV-Lite has its row, its mark and its support-page components (14 Dec 2026); its builder walk-through is still to do.

| Brand | Site | Mark | Accent | Notes |
| --- | --- | --- | --- | --- |
| Resumedone | resumedone.co | `resumedone-mark.svg` (four tiles: `logo-coral`, `logo-yellow`, `logo-purple`, `logo-pink`) | brand blue `bg-brand-solid` | Dashboard on `dashboard-bg`; cards white, radius 8, `shadow-md`. |
| Dream Resume | dreamresume.app | `dreamresume-mark.svg` (pinwheel: coral, purple, orange, pink) | `dreamresume-accent` (orange) | Hero title 40px Gilroy Bold `#1A1A1B`, one word in orange. Main CTA orange, radius 8; second CTA brand blue. |
| CV Elevator | cvelevator.app | `cvelevator-mark.svg` (orange page with blue rising arrow) | `cvelevator-accent` (orange) | Hero title 48px Gilroy Bold `#1E1E1E`, "CV" in orange. Main CTA orange fill, second CTA orange outline. |
| Elegant CV | elegantcv.app | `elegantcv-mark.svg` (blue rounded square) | `elegantcv-primary` (blue) and `elegantcv-accent` (orange) | Hero title 50px Gilroy SemiBold in blue with one orange word; buttons blue and orange, radius 5. |
| CV-Lite | cv-lite.com, help.cv-lite.com | `cvlite-mark.svg` (brand-blue C with a `logo-coral` check-arrow) | brand blue `bg-brand-solid`; coral only in the mark | Wordmark "CV Lite" (with a space) in Gilroy Bold 22px `wordmark`, 8px from a 30px mark. Contact, help center and the dashboard redesign sit on the grid canvas (`cvlite-grid-line`, see **CvlContactCard**). Cards white, radius 8 (help center) to 16 (contact). Dashboard redesign components in the *Brand - CV-Lite* group. Builder walk-through not done yet. |

## CV Elevator landing V2 (A/B test, not live)

The [CV Elevator Landing - A/B Test](https://claude.ai/artifact/9D1ZjeDuWHfUXcGNFH9Cbe) keeps the live header (`#FFA41C` Login and Build my CV, see **CveHeader**) and uses a second orange set on the page: CTA `#F17634`, text and links `#C2531B`, tint `#FFF3EA`, pill text `#A64712`, hero title up to 60px Gilroy Bold `#1D2C43` with "CV" in `#F17634`. If variant B wins, these become the CV Elevator marketing tokens. White on `#F17634` (2.85:1) and on `#FFA41C` (2.0:1) both fail contrast, so the winning version needs a darker CTA fill or dark text.

## Brand slots in code

`brands.css` holds what a landing page changes per brand: main and second CTA, CTA radius, headline accent and badge. Resumedone is the default; CV-Lite, CV Elevator, Elegant CV and Dream Resume override it with `data-brand`. Text on the Dream Resume orange button is white (`text-white`), as on the live site, decided on 28 Dec 2026. It is 2.1:1 and below AA, so keep it at 17px semibold or larger. CV Elevator uses `cvelevator-accent` for the headline and both CTAs, as in the live hero. Its text links use `cvelevator-ink`, 5.3:1.

### Colours of a CV Elevator landing page

Checked on cvelevator.app on 24 Dec 2026. Orange is for actions, blue is for everything around them.

- **Orange** `cvelevator-accent`: both CTAs, one word of the headline, picture panels. Main CTA: orange with `text-white`. Second CTA: white, with orange text and a 2px orange line. **Amber** `cvelevator-cta`: active chips and tabs, step badges. Text links use `cvelevator-ink`.
- **Blue** `cvelevator-blue`: icon tiles, check marks, line drawings, some picture panels. One full blue band per page, `cvelevator-blue-deep`, with a white button on it.
- **Backgrounds**: hero from `cvelevator-sky` to white, sections white or `cvelevator-canvas`. The live site has no cream.
- **Text**: headings `wordmark`, supporting text `cvelevator-text-muted`. `brands.css` already swaps the shared greys for it.
- **Text on amber is navy** (`wordmark`), icons too: 7.1:1, white would be 2:1. The two CTAs and the header are exceptions, kept in the colours of the live site: white on orange and orange on white are 2.85:1, so keep CTA text at 18px bold or larger.
- No blue buttons for the main action, so the page stays apart from Resumedone.

## Shared rules

- Typeface: Gilroy on every brand.
- Wordmark: product name in Gilroy Bold 22px, letter-spacing -0.44px, colour `wordmark`, 12px right of a 24px mark. Elegant CV draws its name in the logo SVG at 26px in blue.
- In the builder all four use the same brand blue (`bg-brand-solid`) for actions; the brand accent appears on the marketing pages and in highlights.

## Builder walk-through per brand

Checked end to end on 2026-12-07 with a guest account and dummy data on each site. The builder itself (stepper, fields, buttons, preview panel) is identical on all four: same tokens, same Gilroy weights, same placeholders. The differences are all before the builder and on the dashboard:

| Step | Resumedone | Dream Resume | CV Elevator | Elegant CV |
| --- | --- | --- | --- | --- |
| Template picker | **TemplatePicker** | same | adds the **PickerStepper**, Avenir title | adds the **PickerStepper**, Avenir title |
| Recommendation | **RecommendModal** (green) | **RecommendModal**, blue header version | **SmartChoiceModal** (orange) | **RecommendModal** (green) |
| Photo prompt | none | none | **PhotoPrompt**, orange | **PhotoPrompt**, blue |
| Start options | 2 options | 2 options | 3 options (adds LinkedIn import) | 2 options |
| Add more details | 2 chips | 2 chips | 10 chips | collapsed link |
| Empty dashboard | not seen (account had resumes) | **EmptyDashboard** | not reached | not reached |
| Checkout | **Checkout** | **Checkout**, identical | **Checkout** with one plan only ($0.60 / 3 days, no monthly option) | **Checkout**, identical |
