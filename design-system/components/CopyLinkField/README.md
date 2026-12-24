# CopyLinkField

Read-only link field with Open and Copy, used twice in **ShareModal** (CV link and .cv website). From the [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) project.

- Field: 48px, radius 8, border `#E3E3E4`, value 15px semibold `#484870` (16px on mobile so iOS does not zoom), floating caps label 11px `#46466B` on the border. It is an `<input readonly>`: focus selects the whole URL (border `#428EFF` plus a 3px `rgb(66 142 255 / .18)` halo).
- Open: on desktop a 40px icon button inside the field on the right (field padding-right 52px). On mobile it moves out as a 48px square outline button (`#BFC5D6` border) next to Copy, so the full URL fits.
- Copy: 104 x 48 outline button in brand blue, Phosphor `copy` 16px. After a click it turns into **Copied!** for 2s (border `#70E6CB`, fill `#F1F8F7`, text `#0B7A62`, `check` icon), then goes back. A polite live region announces "Link copied".
- Website variant: green `#19CCA3` 8px dot before the value shows the site is live (value padding-left 32px).
