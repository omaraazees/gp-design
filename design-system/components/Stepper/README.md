# Stepper

Top progress bar of the builder: seven uppercase step labels over dots on a track. Matches the live Resumedone builder (checked 7 Dec 2026).

- Steps, in order: CONTACT DETAILS, EXPERIENCE, EDUCATION, SKILLS, SUMMARY, FINISH, DOWNLOAD.
- `<ol class="fef-stepper">` with one `.fef-stepper__item` per step and a `.fef-stepper__dot` inside. It spans the whole form column; steps share the width equally with 2px between them.
- Track: 2px `border-tertiary` (#e6e6ff). The blue `step-active` fill runs from the left edge to the centre of the current dot.
- `data-state="done"` and `data-state="current"` (with `aria-current="step"`): label `text-brand-primary`, dot border `step-active`. Upcoming steps: label `text-secondary`, dot border `border-tertiary`.
- Dot 10px, 2px border, always white inside, the current one included.
- Labels 13px Gilroy Medium, line height 1.2, uppercase, 9px above the dot.
