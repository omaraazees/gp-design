# Template colour variants

One official preview per accent colour, taken from the images the live Resumedone template picker (resumedone.co/resume/create) loads from `cdn-assets.greatponton.com/resume-images/templates/<id>/<colour>/en/`. Use them wherever a swatch changes the template preview: swap the image, never tint one image with overlays.

- File name: `<template>-<n>-<hex>.jpg`. `n` is the accent's position in the template's list in *Resume templates* (1 is the default), `hex` the accent colour.
- 1200 px wide JPEG (the CDN originals are about 1,600 to 1,800 px). Napoli is still 800 px: the CDN has no file for it. Photo templates use the with-photo render where the CDN has one.
- Covered, 89 images: Budapest, Lima, Cali, Vienna, Madrid, Oslo, Tokyo, Cannes, Gibraltar (6 accents each), Riga (2), Brunei (5), Rotterdam (7), Berlin (9), Boston (7), and single-palette Sydney, Prague, Chicago, Perth, Napoli.
- From the preview tool, 21 images, 1000 px wide: Geneva (4), Kiev (5), Shanghai (6), Vladivostok (6). The CDN has no per-colour image for them. Same sample person in all 21, with photo.
- Not covered: Monte Carlo and San Francisco. They have one palette; use their *Template previews* image.
- Gibraltar's lavender and pink renders are mapped to `#4a4063` and `#4a1e2c` by order; check them against the live builder before relying on them.
