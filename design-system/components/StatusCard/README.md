# StatusCard

Shown at a shared link whose owner's membership has expired. From the [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) project (`Unavailable-Desktop`, `Unavailable-Mobile`, `Unavailable-*-Owner`).

- Card 420px (full width minus 16px on mobile), radius 12, padding 32 32 28, shadow `0 0 0 1px rgb(29 44 67 / .06), 0 1px 2px rgb(29 44 67 / .06), 0 4px 12px -4px rgb(29 44 67 / .08)`, centred text.
- Illustration 136 x 108: tilted resume sheets on an `#EDF4FF` circle with a navy `eye-slash` badge. Decorative, `aria-hidden`.
- Title 22/30 bold `#33334F`, body 15/22 medium `text-secondary`.
- Visitor: hairline `#F0F1F6` divider, then "Need a resume too? **Create your own**".
- Owner (signed in, viewing their own link): info note (`#EDF8FF` fill, `#69AAFF` border, radius 8) plus a full-width 48px primary "Reactivate membership". The owner variant never shows to visitors.
- Copy says why (membership expired) and what fixes it; it never says the resume was deleted.
