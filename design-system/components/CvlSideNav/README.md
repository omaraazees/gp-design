# CvlSideNav

Dashboard side navigation for CV-Lite and the FEF dashboard redesign: the 9 tools from the Figma sidebar (Resumedone A/B test file, node 38865:33383), Pro pills for free users, and an upgrade card.

- Panel 264px, white, radius 16, padding 16, shadow `0 4px 15px rgba(95,95,95,.07)`.
- Item: 44px min, radius 8, gap 11. Tile 32px radius 8 `#F4F6FB` with an 18px Phosphor icon in #5E6390. Label Medium 15/20 `text-primary`.
- Current item: `bg-brand-subtle`, label SemiBold #0F73DB, white tile with a brand-blue icon, `aria-current="page"`.
- Pro pill (free plan only): 11px Bold, `cvlite-pro-bg` #FFF1EE with `cvlite-pro-fg` #B93A26 (5.6:1). Clicking a locked tool opens the Pro modal, never a dead page.
- Upgrade card replaces the live orange gradient button (white on #FEC344 to #FE9E44 is about 2:1). Brand-blue button, crown in #E8553F. Pro users see the domain status card ("No domain yet") instead.
- Below 1100px the panel moves into a 320px drawer behind a menu button.
- Which tools are Pro is an assumption from the redesign; confirm with product.
