# IconPack

Two general-purpose icon packs for anything the FEF set in **Icons** does not cover:

- **Phosphor Icons** 2.1.1 (MIT, © Phosphor Icons, `icons/phosphor/LICENSE.txt`): all 1,512 icons in all six weights.
- **Lucide** 1.92.0 (ISC, © Lucide Icons and Contributors, `icons/lucide/LICENSE.txt`): all 2,197 icons, plus 325 older alias names.

## Which pack
- **FEF icons first.** Builder UI already drawn in the FEF icon set (resume section pictograms, editor toolbar, AI sparkle, close, chevrons) keeps the FEF icon so screens stay identical to production.
- **Phosphor is the default pack for gaps**: new features, marketing pages, dashboards, empty states, settings. Every shipped project so far (Share, CV Elevator, LinkedIn to Resume, ATS) uses Phosphor.
- **Lucide only when Phosphor has no fitting icon**, or when a page is built against a codebase that already uses Lucide.
- One pack and one weight per control group (a toolbar, a menu, a list of sections, a feature grid). Never mix Phosphor and Lucide, or two weights, side by side.

## Phosphor weights
- `regular` (default): matches the FEF line icons. Use it for UI.
- `fill`: the selected or active state of the same icon (a filled `bookmark` once saved), and small sizes on busy backgrounds.
- `duotone`: regular line plus a 20% tint of the same colour. Feature lists, empty states and marketing, not dense UI.
- `bold`: large marketing icons (40px and up) and icon tiles where regular looks thin.
- `light` and `thin`: display sizes only (48px and up), such as hero illustrations. Below 24px they break up on 1x screens.

## Lucide stroke
Lucide has one drawing per icon. Its variants come from the stroke, set on the outer `<svg>`: `fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`. Use 2 (default) in UI, 1.5 next to Phosphor-regular-weight type at 24px, 1 only at 40px and up, 2.5 for small icons on busy backgrounds.

## Sizes and colour
- Render at 16, 20, 24 (default) or 32px. Keep 24px for buttons and list rows, 20px inside 40px controls, 16px inline with 13 to 14px text.
- Colour is `currentColor`: set `color` on the parent with a text token (`text-primary_alt` for neutral UI, `text-brand-primary` for actions, `text-secondary` for muted, `danger` for destructive). Never hard-code a hex inside the SVG.
- Icon-only buttons need an `aria-label`; decorative icons get `aria-hidden="true"`.

## Files
- `icons/phosphor/phosphor-<weight>.svg` for `thin`, `light`, `regular`, `bold`, `fill` and `duotone`: one sprite per weight with every icon as `<symbol id="ph-<name>">`. Use `<svg width="24" height="24"><use href="icons/phosphor/phosphor-bold.svg#ph-briefcase"/></svg>`.
- `icons/lucide/lucide.svg`: every Lucide icon as `<symbol id="lucide-<name>">`, without stroke settings so the outer `<svg>` decides them: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="icons/lucide/lucide.svg#lucide-briefcase"/></svg>`.
- `icons/phosphor/regular/<name>.svg`: standalone regular-weight files for the 110 icons in this card, picked for the resume builder.
- Name lists with search tags: **Icon pack** (`phosphor.md`, with categories) and **Lucide** (`lucide.md`, with the alias names).
- In code the same names work with the official packages: `@phosphor-icons/web` (`<i class="ph-bold ph-briefcase">`), `@phosphor-icons/react` (`<Briefcase weight="bold" />`), `lucide-react` (`<Briefcase strokeWidth={1.5} />`), `lucide-static`.

## Not included
- Brand marks: Phosphor has 78 simplified brand logos (`linkedin-logo`, `google-logo` and others) for small UI use such as share buttons. Where the brand itself matters, use its official mark. Lucide ships no brand logos.
- Lucide Lab (community icons outside the core set) is not bundled.
