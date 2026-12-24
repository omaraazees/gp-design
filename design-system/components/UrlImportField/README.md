# UrlImportField

Hero field that imports a LinkedIn profile from its URL. From the [Resumedone LinkedIn to Resume - Redesign](https://claude.ai/artifact/3cDMh3AoqpLfJb6aUSU38S) project (14 Dec 2026, in progress, asked for by Ruben to match the Macaly LinkedIn-to-website page while keeping Resumedone's type, colour and icons).

## Anatomy

- Shell: max 640px, padding 4, radius 16, white, 2px `#1D2C43` border, shadow `0 8px 24px rgba(29,44,67,.10)`. On focus the border turns `#1688FE` with a 4px `rgba(22,136,254,.16)` halo.
- Input row: 56px, LinkedIn "in" badge 22px `#0A66C2`, input 16px semibold `#33334F`, placeholder `linkedin.com/in/your-name` in `#8A8AB0`. `inputmode="url"`, `autocomplete="url"`, `spellcheck="false"`, visually hidden label "LinkedIn profile URL".
- Button "Convert to resume": 56px, radius 12, `#1688FE`, 17px semibold white, arrow icon. Hover `#0F6FD6`, pressed scale 0.97.
- Mobile: the shell stacks (padding 8, gap 8) and the button goes full width at 52px.
- Under the field: "No LinkedIn?" with Start from scratch and Upload a resume as underlined links. Upload is hidden below 980px (landing rule).

## States

| State | What shows |
| --- | --- |
| Empty submit | "Paste your LinkedIn profile link first." |
| Invalid | "That doesn't look like a profile link. It should contain linkedin.com/in/" in `#C42B2B`, `role="alert"` |
| Importing | button reads "Importing" with a spinner; a white status card reads "Reading your profile: experience, education, skills and About" |
| Found | status card in `#0B7A62`: "Profile found: 3 roles, 2 schools, 8 skills", plus a "Choose a template" link |

State cards fade up 4px in 200ms; reduced motion removes the movement and the spinner.

## Open points from the project

- On mobile a sticky "Import my LinkedIn" bar appears once the hero field scrolls out.
- The FAQ links to a pricing section that the live page does not have; a link target is still needed.
