# Dashboard

The "My resumes" dashboard: sidebar with Upgrade to Pro and the eight tools, the Create New button and one card per resume. Matches the live dashboard (**LiveSideNav**, **LiveResumeCard**, Dec 2026) in content; spacing and states are the cleaned-up system version.

- Page background `dashboard-bg`. Layout `.fef-dash` (flex, gap 24, padding 20) with `.fef-dash__main` beside the sidebar; under 768px the sidebar hides, the main column takes the full width, Create New stretches and the thumbnail shrinks to 120px.
- Sidebar `.fef-sidebar`: 270px white, `shadow-md`, radius 8.
- **Upgrade to Pro** `.fef-upgrade`: 48px, radius 4, three-stop gradient `upgrade-from` 1.29% → `upgrade-to` 50.75% → `upgrade-end` 97.43%, white 16px semibold, Phosphor `crown-simple`.
- Tools `.fef-sidenav`: Resume, Cover Letter, Resignation Letter, Recommendation Letter, Photo Library, Application Kit, Interview Practice, LinkedIn Optimization, each a `.fef-navitem` with a 20px Phosphor regular icon. The current page carries `aria-current="page"` (brand text on `bg-brand-subtle`); the rest are `text-body-strong`, brand on hover.
- **Create New** `.fef-create`: 48px, radius 8, brand fill, 32px side padding. Under the list, `.fef-create--outline` (2px brand border, radius 4) repeats the action.
- **Resume card** `.fef-rcard`: white, radius 8, `shadow-md`; thumbnail, title 16px medium `card-title` with a rename button, "Updated …" 12px `meta-text`, **Download PDF** (Phosphor `download-simple`, brand blue), then icon buttons Edit, Duplicate and Delete (`.fef-rcard__tool`, 40px hit area, `card-title`, brand on hover). Icon-only buttons need an `aria-label`.
- The consumer provides the resume thumbnails, titles, dates and the account's tool list.
