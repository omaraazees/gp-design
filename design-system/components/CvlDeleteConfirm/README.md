# CvlDeleteConfirm

Confirmation before deleting a resume (or any document) from the dashboard.

- Modal 480px, radius 16, padding 32, scrim `bg-overlay` at 50%; on phones a bottom sheet with full-width buttons stacked, Delete on top.
- Icon tile 48px radius 12 `bg-error-subtle` with a trash icon in `text-error-primary`.
- Title Bold 22 names the action; text repeats the resume title in quotes and says it cannot be undone.
- Buttons 48px radius 4: Cancel outlined (#BFC5D6 border, the FEF rule for Cancel in a modal), Delete filled #DC2626 with white (4.8:1).
- After delete, a toast "Resume deleted" for 2.6s in `aria-live`.
