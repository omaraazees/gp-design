# Builder share images

One Open Graph image per brand, 1200 x 630. Asked for on 28 Dec 2026, because all five sites send the same picture. Status: waiting for review.

| Brand | File | What it shows |
| --- | --- | --- |
| Resumedone | `images/resumedone/og-image.jpg` | Experience step and live preview, on the four tiles of the mark |
| Dream Resume | `images/dream-resume/og-image.jpg` | Summary step with Improve with AI, on the pinwheel |
| CV Elevator | `images/cv-elevator/og-image.jpg` | Contact, Experience and the finished CV, each one floor higher |
| Elegant CV | `images/elegant-cv/og-image.jpg` | Finish step: template, accent colour, fonts |
| CV Lite | `images/cv-lite/og-image.jpg` | Mobile builder and mobile preview |

## Putting them live

- On 28 Dec 2026 the home page and `/builder` of every site point `og:image` and `twitter:image` to `/static/img/homepageV2/og-image.jpg`, and the five files are byte for byte the same (`images/today.jpg`).
- Use a new file name, for example `og-image-<brand>.jpg`, and update both tags. Chat apps and social networks keep the old picture for an address they already know.
- Width, height and type in the tags stay as they are. `og:image:alt` is missing today, add it: "The <brand> builder with a sample resume".

## Rules

- No headline in the image: one file serves every language of a site (`/fr` uses the same one). Only the interface is in English.
- Builder parts follow the Live cards of the design system. Budapest on every brand, each in one of its own accent colours. People, companies and numbers are invented, portraits are AI pictures.
- A square crop cuts the brand name. The builder and the resume stay readable.

## Changing them

- Design: `src/og.html` and `src/og.css`, then `NODE_PATH=$(npm root -g) node projects/builder-og/tools/render.mjs [brand ...]`.
- Sample resumes: `tools/resumes.mjs`, then the render.
- Review page: `index.html`. For the Artifact, the fonts are served from `fonts/`.
