# CvlActionMenu

Actions for one resume, opened from the card or row kebab.

- Desktop: 248px popover under the kebab, right-aligned (left in RTL), white, 1px `menu-border`, radius 10, shadow `shadow-menu`; grows from its top corner (scale .96 and 4px, 180ms `ease-out`).
- Phones: bottom sheet with the resume title as header, radius 20 on top, slides up 300ms `ease-drawer`.
- Items 44px, icon 18, Medium 15. Order: Edit, Rename, Duplicate, Download Word (Pro pill for free users), Share link, divider, Delete in #C81E1E (6:1).
- Delete never acts at once: it opens **CvlDeleteConfirm**.
- Escape and the backdrop close it; focus returns to the kebab.
