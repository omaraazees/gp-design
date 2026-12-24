# LinkPreviewImage

Open Graph image for shared CV links and .cv websites, 1200 x 630. From the [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) project (`OG-2`, `OG-Fallback`, `Link-Previews`, `SEO-Spec`).

- Ground `#E5E4EA`. The owner's real resume, rendered at 620px wide, rotated -3deg at x 520 / y 64, radius 10, shadow `0 24px 56px -12px rgba(29,44,67,0.28)`, cropped by the bottom edge. The card here uses a placeholder sheet; the real image renders the resume.
- Logo mark 72px at x 196 / y 279 on the left half. No headline in the image: the title and domain come from `og:title` and the site name, so nothing in the image needs translating.
- Crops: WhatsApp often cuts to the centre square. The logo falls out of that crop but the sheet stays, so it still reads as a resume.
- Title pattern: "<Name> - <Job title> | Resume". Description: "<Job title> in <City>. View <First name>'s full resume, experience and skills."
- Without a resume to render, use the `OG-Fallback` artboard in the project.
