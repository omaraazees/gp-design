# PreviewPane

Right half of the builder: the live A4 resume on a grey backdrop, with a close button and a thin scrollbar.

- 720px wide, height set by the screen (default 900), `#e5e4ea`.
- Resume page 596x840 at left 62px, top 30px (both adjustable). It holds one of the Template components, or a static image of it.
- Close: 40px round hit area at top right (left 660, top 20), 16px `#4C4C55` cross, `aria-label="Close preview"`.
- Scrollbar: 8x120, radius 2, `rgba(20,20,31,.12)`, 4px from the right edge. Hide it when the page fits.
- Props: `height`, `img`, `imgH`, `top`, `scrollbar`.
- This preview shows a picture of Budapest; in the design the pane embeds the live ResumeBudapest component.
- Source: ATS Score - Resumedone, `PreviewPane.dc.html`.
