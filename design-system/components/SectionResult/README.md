# SectionResult

Shown after the user applies the changes for one section. Confirms the change, shows the score gain and moves on to the next section on its own.

- Card: white, 1px `#E3E3E4`, radius 8, padding 28, gap 20.
- Success mark: 88px circle `#E6F7F2` with a green check. Title 22px bold, line 16px medium `text-secondary`.
- Before / After: before 32px bold `#9A9AB8`, after 40px bold `#0B7A62`, labels 14px semibold; arrow between them. Gain pill: `#E6F7F2`, 13px bold `#0B7A62`.
- Changes row: `#F5F6FA`, radius 8, padding 12/16; "View changes" opens the diff with Undo per change.
- Next: primary 50px "Continue to <section>", a 4px countdown bar, then "Moving on in 2s." with a Stay here link.
- Variants in the source: score unchanged (no gain pill, neutral copy), score decreased (amber note), all sections reviewed (final summary with Undo all and Finish).
- Source: ATS Score - Resumedone, 05a to 05e result screens, 07, 10a, 10b.
