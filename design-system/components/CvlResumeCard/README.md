# CvlResumeCard

Resume card for the redesigned CV-Lite dashboard (Gallery idea). Replaces the live card whose edit, duplicate and delete were unlabeled icons stacked beside the preview.

- Card white, radius 12, shadow `0 4px 15px rgba(95,95,95,.07)`; hover lifts the shadow to `0 12px 28px rgba(29,44,67,.12)` and raises the preview 4px (pointer devices only).
- Preview well 236px (168 on phones), `#EEF1F7`, the template preview cropped from the top; the whole well and the title link to the editor.
- Title SemiBold 16, two lines then ellipsis; meta Medium 13 #6C6C9E with the date from `Intl.DateTimeFormat`.
- Status row: draft = pencil + "N% complete" in #4F5372 with a brand-blue bar; done = check + "Ready to download" in #0B7A62 with a #19CCA3 bar. Needs a completeness score from the builder.
- One visible action (Download PDF, 40px ghost, brand blue) and a 44px kebab that opens **CvlActionMenu**. On phones Download becomes a 44px icon button.
- Grid: `repeat(auto-fill, minmax(228px, 1fr))`, gap 24; two columns, gap 12, on phones.
