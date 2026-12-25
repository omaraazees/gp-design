# SiteHeader

Top bar of the public landing pages of Resumedone, the same as on resumedone.co: Resumedone logo on the left, language switch, Login and Get started on the right.

- 80px min height. The content is capped at `landing-container` (1200px), so the logo and the button line up with the sections. Side padding is the one of the page.
- Logo 164x27, links to home with `aria-label="Resumedone home"`.
- Language: globe icon (Phosphor `globe`, 20px) + label, gap 8, 14px medium `text-primary_alt`.
- Login: text link, 15px semibold `#4F5E75`, `landing-header-button-fg`. 44px of space before it, 32px after it.
- Get started: 40px, padding 0 20, `radius-lg` (12px), `button-primary-bg` with `button-primary-fg` text, 15px semibold, no shadow. Hover `button-primary-bg_hover`, press scale 0.97. Decided 25 Dec 2026: it has the look of the blue CTA. The live site still has a white button with radius 4px.
- Up to 980px, like live: Login becomes an icon (Phosphor `user`, 24px in a 44px target) and Get started leaves, because the hero has the buttons. The bar stays on one line.
- White on `button-primary-bg` is 3.5:1, see Accessibility notes in the long README.
- The consumer provides the hrefs and the language list.
- Source: resumedone.co, checked 25 Dec 2026. In code: `projects/proofread-landing` (`.pr-header`).
