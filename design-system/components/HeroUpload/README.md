# HeroUpload

Upload dropzone that starts the CV Elevator landing V2 (variant B of an A/B test against the live page). From the [CV Elevator Landing - A/B Test](https://claude.ai/artifact/9D1ZjeDuWHfUXcGNFH9Cbe) project, artboards `HeroUpload` and `HeroUploadStates`.

Mirrors the two real funnels: **Improve my CV** (upload, keep or enhance with AI, optional target role) and **Build new CV** (template, photo prompt, then create, upload or LinkedIn import). No field asks for data the builder does not use.

## Anatomy

- Zone: max 720px, min-height 268, padding 32 40, radius 12, gap 13, content centred. Folder icon 56px `#F17634`.
- Primary "Upload your CV": 56px tall, min-width 270, radius 6, `#F17634` fill and 2px border, 18/24 semibold white. It is a `<label>` around a hidden file input, so the whole button opens the picker and keyboard focus shows the ring.
- "Drag & drop your file here" 15px semibold `#33334F`; formats line 13px `#7171A6`. Accepted: doc, docx, pdf, odt, html, rtf, txt, jpg, png, heic.
- Under the zone: an "or" divider (`#D5DCE6` rules, 270px) and "Create a new CV" as the same 56px button in outline (white fill, `#F17634` text). Hidden while a file is uploading.

## States

| State | Zone | Content |
| --- | --- | --- |
| Default | white, 2px dashed `#F17634` | folder, Upload your CV, drag line, formats |
| Dragging | `#FFF3EA`, 2px solid `#F17634` | "Drop your CV to upload" in `#A64712` |
| Uploading | white, 2px solid `#E3E8F0` | file row (name truncated in the middle, % in tabular figures), 6px progress bar in `#F17634`, Cancel link |
| Uploaded | same | bar turns `#19CCA3`, "Done" in `#0B7A62`, spinner plus "Taking you to the next step…", moves on after about 1s |
| Unsupported file | white, 2px dashed `#F04438` | red circle icon, "We couldn’t read this file", file name in `#B42318`, Try another file |
| Upload failed | same | "Upload failed", Check your connection, Try again |

## Behaviour

- Hover (fine pointer only): zone fill `#FFF8F3`, soft orange shadow, folder rises 4px and scales 1.04. Primary hover `#E0652A`, pressed `#CB642C` at scale 0.97.
- State changes fade up 4px in 200ms `cubic-bezier(0.32, 0.72, 0, 1)`. Reduced motion keeps the fade only and stops the spinner.
- Focus ring: 2px `#1D2C43`, offset 2px. Progress is a `role="progressbar"` with `aria-valuenow`; the error text is `role="alert"`.
- Below 980px the landing shows no upload at all (dev rule for Great Ponton landings, two exceptions in the system README under Upload on landings): the hero keeps only Create a new CV, plus a sticky bottom CTA once the hero CTA scrolls out.
- Translated into the 54 live languages; Arabic, Persian and Hebrew switch to right-to-left.

## Contrast

White on `#F17634` is 2.85:1, under the 3:1 needed even for 18px bold. `#C2531B` (4.6:1 on white) passes for text and links. Flag it to the team rather than changing the brand colour quietly.
