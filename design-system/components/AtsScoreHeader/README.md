# AtsScoreHeader

Score block at the top of the ATS Score tab in the builder form column. Shows the overall score, how many improvements are left, the Apply all action and one tile per CV section.

- Card: white, 1px `#E3E3E4`, radius 8, padding 20, gap 20.
- Score: 40px semibold `#282B32`. Bar 180 x 8, radius 4, track `#E0E2E7`. Fill colour follows the score: green `#27CFB1` from 90%, yellow `#FFC744` below.
- "N improvements available": 14px semibold `text-secondary`.
- Apply all: primary button 44px, sparkle icon, label 14px semibold on one line; the score row centres on it. Helper line 12px semibold below, one line, right-aligned to the button edge.
- Section tiles: equal width, padding 12/10, radius 8. Name 13px semibold (brand blue on the section being reviewed), score 20px semibold, full-width 4px bar, status 12px: "Done" semibold `#0B7A62` or "N to review" semibold `text-secondary`.
- Narrow panels (600px and below) use **AtsSectionChips** instead of tiles.
- Source: ATS Score - Resumedone, screens 05a to 05e.
