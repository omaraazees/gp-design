# TemplateCard

One resume template in the landing-page grid: preview, colour dots, file formats, name, optional badge and a one-line description.

- Preview panel: `#F5F8FC`, radius 12px, padding 32 32 20. Image ratio 376:530, top-aligned, radius 4px, shadow `0 8px 24px rgba(29,44,67,.12)`. The image links to the builder with that template.
- Colour dots: 16px circles, gap 8px. The selected one shrinks to 14px inside a 22px ring of its own colour (light colours get a `#AEBACC` ring and a `#E3E3E4` edge). Clicking a dot swaps the preview to that colour; set `aria-pressed`.
- Format tags (PDF, WORD): white, 1px `#E3E3E4`, radius 12px, 12px bold `#7E8592`.
- Name 22px bold `#1D2C43`. Badge (optional, e.g. "Most popular"): `rgba(255,111,91,.12)` pill, 12px bold `#C8412C`.
- Description 15/1.5 medium `#7171A6`.
- The consumer provides: template name, colour list, one preview image per colour, formats, badge, description. This preview carries the six Budapest colours only; the landing artifact holds the image sets of the other templates.
- Source: Resume Template Landing Page, `TemplateCard.dc.html`.
