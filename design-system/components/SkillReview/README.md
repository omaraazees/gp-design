# SkillReview

Skills step of the ATS review. The user picks which recommended skills to add and which to remove; the estimated score updates with the selection.

- Card: white, 1px `#E3E3E4`, radius 8, padding 20, gap 20. Title 18px bold, lead 14px semibold. Estimated score on the right: 16px bold `#0B7A62` ("83% → 90%") over a 12px caption.
- Additions: heading 15px bold `#0B7A62`. Chips wrap, radius full, padding 7/12, 14px semibold. Off: `#F5F6FA`, 1px `#DCDDE5`, plus icon, `#46466B`. On (`aria-pressed=true`): `#E6F7F2`, 1px `#14967C`, check icon, `#0B7A62`.
- Removals: heading 15px bold `#8A5A00`. Each row: skill name, Remove or Undo link. A removed skill is struck through.
- Summary line centered 14px bold ("3 skills to add, 1 to remove"), then Apply & continue / Keep original & continue as in **SuggestionCard**.
- Long lists (over 20 or 40 skills) add the group-into-categories flow from the source screens 08a to 08i.
- Source: ATS Score - Resumedone, 05e.
