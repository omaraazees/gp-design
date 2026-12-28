# Builder share images

One Open Graph image per brand, 2400 x 1260 (1200 x 630 at 2x), each under 500 KB. Asked for on 28 Dec 2026, because all five sites send the same picture. Status: design approved on 28 Dec 2026, not live yet.

| Brand | File | What it shows |
| --- | --- | --- |
| Resumedone | `images/resumedone/og-image.jpg` | Desktop builder window: Experience step and live preview, on the four shapes of the mark |
| Dream Resume | `images/dream-resume/og-image.jpg` | Finished resume on the pinwheel, with photo, editor tools, accent colours and Improve with AI around it |
| CV Elevator | `images/cv-elevator/og-image.jpg` | Contact, Experience and the finished CV, each one floor higher in its shaft |
| Elegant CV | `images/elegant-cv/og-image.jpg` | One resume in three accent colours, with the colour choice of the Finish step |
| CV Lite | `images/cv-lite/og-image.jpg` | Tilted board of desktop builder parts, on the grid of the site |

## Putting them live

- On 28 Dec 2026 the home page and `/builder` of every site point `og:image` and `twitter:image` to `/static/img/homepageV2/og-image.jpg`, and the five files are byte for byte the same (`images/today.jpg`).
- Use a new file name, for example `og-image-<brand>.jpg`, and update both tags. Chat apps and social networks keep the old picture for an address they already know.
- Set `og:image:width` to 2400 and `og:image:height` to 1260. The type stays `image/jpeg`. `og:image:alt` is missing today, add it: "The <brand> builder with a sample resume".

## Rules

- Only the product: no logo, no brand name, no headline, no phone mockup. The brand shows in its colours and shapes, the name is in the link title next to the image. One file serves every language of a site (`/fr` uses the same one). Only the interface is in English.
- Builder parts follow the Live cards of the design system. Budapest on every brand, each in one of its own accent colours. People, companies and numbers are invented, portraits are AI pictures.
- A square crop from the centre still shows builder parts and a resume.

## Changing them

- Design: `src/og.html` and `src/og.css`, then `NODE_PATH=$(npm root -g) node projects/builder-og/tools/render.mjs [brand ...]`.
- Sample resumes: `tools/resumes.mjs`, then the render.
- Review page: `index.html`. For the Artifact, the fonts are served from `fonts/`.
