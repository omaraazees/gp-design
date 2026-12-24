# Resume templates in HTML

All 24 Resumedone resume templates as flowing HTML with real text, including Berlin and Boston, which had no HTML version before.

- **Matches the product:** each layout follows the official preview in `assets/Template previews` (sections and their order, titles, columns, fonts, colours, bars, dots, icons). Open `audit.html` to see both side by side.
- **Type sizes of the product:** `calibrate.py` measures the same text in the official preview and in the HTML, and stores the sizes in `sizes.json`. Type never grows to fill a page; `fit()` only drops the least important lines if a column is full.
- **Country rules:** `local()` in `templates.js`. Photos in every country where the template has a slot (`nophoto` draws a sample without one), US Letter for the US, referees in Australia, visa status and "Available from" in the UAE.
- **Content:** `data.js` holds one person per template for UK, UAE, US and Australia. People and employers are fictional, universities are real. No placeholder text.

| File | What it does |
| --- | --- |
| `data.js`, `long.js`, `people.js` | content per role and country, job descriptions and extra lines, persona names |
| `sizes.json` | type sizes per template in px, written by `calibrate.py write` |
| `templates.js` | 24 layouts and the fit step |
| `templates.src.css` | styles. `templates.css` is generated from it |
| `render.html?geo=uk&t=Tokyo` | opens the templates in a browser |
| `build.py report` | checks every page for text that does not fit |
| `save_ds.py uk` | writes `drafts/components/Template<Name>/preview.html` |

Landing images: run `tools/samples.py` in `projects/cv-templates-geo`.

## How to edit

| To change | Edit | Where |
| --- | --- | --- |
| Text, jobs, skills, dates | `data.js` | `ROLE` (one block per template), `ORG`, `UNI`, `CITY` per country |
| Job descriptions, extra summary and education lines | `long.js` | the block with the template's name |
| Names | `people.js` | one name per template and country |
| Type size | `sizes.json` | `h1` name, `h2` role, `h3` section title, `fs` sidebar text, `fm` main text, `ft` job title |
| Colour, font | `templates.src.css` | the block with the template's name |
| Column width, photo size, line height, spacing | `templates.src.css` | "Product measures" at the end of the file, one block per template |
| Sections and their order | `templates.js` | the entry with the template's name, one `S("Title", ...)` per section |

Then run, from this folder:

```bash
/usr/bin/python3 build.py report                      # no line may end in BAD or OUT
for g in uk ae us au; do /usr/bin/python3 save_ds.py $g; done
/usr/bin/python3 ../../../projects/cv-templates-geo/tools/samples.py <folder with portraits>
```

## Differences from the official previews

- Job texts are shorter than the sample text in some previews, so a few pages end higher. Skills show up to 8 items, not 10.
- Content is local and fictional. Tokyo shows three link chips, not five. Links sections show up to three links.
- Monte Carlo: the small "1989 - 2018 / From United States" badge next to the photo is left out, because it shows a birth year. The live HTML version has no badge either.
- Madrid and Rotterdam: birth date and marital status are replaced by work details (available from, driving licence).
- Shanghai uses Rajdhani and Rotterdam uses Playfair Display, because the licensed Kelson Sans and Butler are not in the design system.
- Skill, hobby and contact icons come from Phosphor, close to the originals but not identical.
