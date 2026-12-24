# Cover letters

Resumedone has 7 cover letter templates: Budapest, Chicago, Kiev, Monte Carlo, Perth, Riga and Tokyo. Each shares its name and look with a resume template, so a person can send a matching pair. The other 18 resume templates have no cover letter version: never show one for Vienna, Madrid or Oslo, for example.

- **Editable template**: the `Letter<Name>` cards, real HTML at A4 size (794 x 1123).
- **Fixed preview**: the asset group *Cover letter previews*. Use these as-is wherever a cover letter thumbnail is shown.
- **States and colours**: *Cover letter states* and *Cover letter colour variants*, shown in **TemplateStates** and **LetterColours**.

Captured from the internal preview tool on 17 Dec 2026. The sender and the recipient are sample people.

## Templates

| Template | Component | Title font | Body font | Accent colours (first is default) |
| --- | --- | --- | --- | --- |
| Budapest | `LetterBudapest` | Bebas Neue | Lato | `#282b32` `#2c3a4b` `#583193` `#2c2e81` `#63a143` `#c0202b` |
| Chicago | `LetterChicago` | Raleway | Raleway | single palette |
| Kiev | `LetterKiev` | Arial | Arial | `#f2e1d9` `#d6d6d6` `#484848` `#b0d1d7` `#065154` |
| Monte Carlo | `LetterMonteCarlo` | Raleway | Arial | single palette |
| Perth | `LetterPerth` | Raleway | Raleway | single palette |
| Riga | `LetterRiga` | Montserrat | Crimson Text | `#af9661` `#282b32` |
| Tokyo | `LetterTokyo` | Rubik | Geist | `#ecf3ff` `#e8e8e4` `#d8e2dc` `#fff1e6` `#e9edc9` `#ffe5ec` |

The signature is Alex Brush in every template.

## Photo

| Template | Photo shape | Without a photo |
| --- | --- | --- |
| Budapest | circle | The sidebar moves up. |
| Chicago | square | The photo at the top right goes. No monogram, unlike the resume. |
| Kiev | circle | The sidebar moves up. |
| Monte Carlo | circle | The photo and name row becomes a left-aligned name with a rule above it. |
| Perth | circle | The photo at the top right goes. |
| Riga | circle | The sidebar moves up. |
| Tokyo | circle | The photo at the top right goes. |

The resume and the letter of one template can differ: the Chicago resume swaps the photo for a monogram, the Chicago letter does not.

## Profile summary

- Hidden by default. When shown, it adds a "Profile summary" heading above the summary and a "Cover letter" heading above the letter.
- A letter is always one page. With the summary on, three full paragraphs no longer fit in Monte Carlo and Riga, so use two.
- Riga with a summary and a full letter runs down to the page edge, with the name at the very bottom. Keep the letter shorter.

## Link icons

There is no icon switch in a cover letter. Monte Carlo always shows globe icons and Tokyo link icons; the others show the label and the URL.

## Languages

The 7 letters change language the same way as the resumes: `fillTemplate(root, content.letter, 'de')`, with `content/<lang>.json` from **TemplateLanguages**. Labels (To, Contact, Follow me, Kind regards and so on) and the sample letter are the product's own in 54 languages. The Mongolian sample has no recipient name, title or address, so those rows are hidden.
