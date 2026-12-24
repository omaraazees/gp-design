# Motion

How things move in the Resumedone UI. Tokens are in the `motion` group; the rules are the Motion block at the end of `bundle.css`, so components pick them up without extra classes.

| Thing | Enter | Exit |
| --- | --- | --- |
| Button, CTA, chip press | scale 0.97, 150ms `ease-out` | back on release, same curve |
| Icon button, close, tool | scale 0.92, 150ms | same |
| Select menu `.fef-menu` | from field: translateY -4px, scale 0.95, 180ms `ease-out` | 150ms `ease-exit`, add `data-closing` |
| Modal (`.fef-modal`, `.fef-recmodal`, `.fef-smart`, `.fef-photo`) | scale 0.97, 220ms `ease-drawer` | 150ms, `data-closing` |
| Tooltip | scale 0.97, 125ms; `data-instant` skips it for the next tooltip in a row | none |
| Banner with `data-enter` | rise 8px, 220ms | sink 8px, 150ms |
| Checkbox tick | scale 0.5 to 1, 150ms | fade |
| Template card Select | rise 6px on hover and keyboard focus | reverse |

Rules:

- No animation on arrow keys in a menu, on typing, or on page load.
- Hover effects only with `@media (hover:hover)`; on touch the template card Select is always shown.
- Reduced motion keeps fades and colour, drops movement.
- When not to use: do not add motion to the stepper, the form fields or anything that changes on every keystroke.
