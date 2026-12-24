# FilterChips

Filter row above the template list: one chip per category with its template count.

- 38px tall, radius 999, padding 9x16, gap 8px between chips.
- Idle: white, 1px `#E3E3E4`, label 16px medium `#1D2C43`, count 14px semibold `#7E8592`.
- Active: `#FFF1EF` fill, 1px `#FF6F5B` border, label 16px bold and count `#E2553F` (count at 75% opacity). Mark it `aria-current="page"`.
- Exactly one chip is active. The group carries `role="group"` and an `aria-label`.
- Counts in the design: All templates 24, With photo 20, Word 16, ATS 5. The consumer provides live counts.
- Source: Resume Template Landing Page, `FilterChips.dc.html`.
