# Resume templates

Resumedone has 25 resume templates, each documented twice:

- **Editable template**: a component card under *Resume templates* (`components/Template<Name>`). Text is real and every style is inline, so a template can be filled with any person's content or adapted to a context. 23 are the product's own HTML, captured from the internal preview tool on 17 Dec 2026 at A4 size (794 x 1123). Lima and Cali are not in that tool; they come from the Pencil library at 596 x 840.
- **Fixed preview**: the asset group *Template previews*. Use these images as-is wherever a template thumbnail is shown. All are the official preview images Resumedone uses (template picker and the live preview set), with portrait photos.

| Template | Component | Picker | Finish menu | Preview |
| --- | --- | --- | --- | --- |
| Budapest | `TemplateBudapest` | yes | yes | official |
| Vienna | `TemplateVienna` | yes | yes | official |
| Riga | `TemplateRiga` | yes | yes | official |
| Sydney | `TemplateSydney` | yes | yes | official |
| Lima | `TemplateLima` | yes | no | official |
| Tokyo | `TemplateTokyo` | yes | yes | official |
| Cali | `TemplateCali` | yes | no | official |
| Prague | `TemplatePrague` | yes | yes | official |
| Cannes | `TemplateCannes` | yes | yes | official |
| Madrid | `TemplateMadrid` | yes | yes | official |
| Oslo | `TemplateOslo` | no | yes | official |
| Chicago | `TemplateChicago` | no | yes | official |
| Perth | `TemplatePerth` | no | yes | official |
| Brunei | `TemplateBrunei` | no | yes | official |
| Rotterdam | `TemplateRotterdam` | no | yes | official |
| Kiev | `TemplateKiev` | no | yes | official |
| Monte Carlo | `TemplateMonteCarlo` | no | yes | official |
| San Francisco | `TemplateSanFrancisco` | no | yes | official |
| Vladivostok | `TemplateVladivostok` | no | yes | official |
| Shanghai | `TemplateShanghai` | no | yes | official |
| Gibraltar | `TemplateGibraltar` | no | yes | official |
| Napoli | `TemplateNapoli` | no | yes | official |
| Berlin | `TemplateBerlin` | no | no | official |
| Boston | `TemplateBoston` | no | no | official |
| Geneva | `TemplateGeneva` | no | no | preview tool |

The template picker (Create New) shows 10 templates, Budapest first ("Most Popular") and Vienna "Recommended". The Finish step menu lists 20, in this order: Riga, Monte Carlo, Sydney, Kiev, Tokyo, Oslo, Chicago, Prague, Perth, San Francisco, Budapest, Brunei, Vladivostok, Shanghai, Rotterdam, Gibraltar, Napoli, Vienna, Cannes, Madrid. Tokyo is called `atsresume` in asset paths. In the preview tool Lima and Cali open Budapest, so treat them as older names for it.

Budapest also has a violet-accent preview, `budapest-violet.jpg`, showing the accent switch. Official preview images live at `cdn-assets.greatponton.com/resume-images/templates/<name>/<colour>/en/<name>.jpg`.

## Colours and fonts

Read from the live builder (Finish step: Accent color, Title font, Body font). Each template opens with its default fonts; the user can change both fonts and pick one of the listed accent colours.

| Template | Title font | Body font | Accent colours (first is default) |
| --- | --- | --- | --- |
| Riga | Montserrat | Crimson Text | `#af9661` `#282b32` |
| Monte Carlo | Raleway | Arial | single palette (no accent picker) |
| Sydney | Raleway | Raleway | single palette (no accent picker) |
| Kiev | Arial | Arial | `#f2e1d9` `#d6d6d6` `#484848` `#b0d1d7` `#065154` |
| Tokyo | Lato | Montserrat | `#ecf3ff` `#e8e8e4` `#d8e2dc` `#fff1e6` `#e9edc9` `#ffe5ec` |
| Oslo | Raleway | Montserrat | `#222a35` `#583193` `#2b2e81` `#00695c` `#c0212b` `#880e4f` |
| Chicago | Raleway | Raleway | single palette (no accent picker) |
| Prague | Raleway | Lato | single palette (no accent picker) |
| Perth | Raleway | Raleway | single palette (no accent picker) |
| San Francisco | Roboto | Raleway | single palette (no accent picker) |
| Budapest | Bebas Neue | Lato | `#282b32` `#2c3a4b` `#583193` `#2c2e81` `#63a143` `#c0202b` |
| Brunei | Montserrat | Montserrat | `#4e6693` `#ec83aa` `#9ea1d4` `#88a5a5` `#8d99ae` |
| Vladivostok | Lato | Lato | `#1a1a19` `#d7d7d7` `#b0d2d8` `#474646` `#f2dbe0` `#021924` |
| Shanghai | Kelson Sans | Lato | `#414042` `#103e67` `#2068a2` `#2e996c` `#b9192f` `#ce5e89` |
| Rotterdam | Lato | Lato | `#434244` `#c1e2e0` `#ead6db` `#d8d9ec` `#cddfc3` `#e2bfb0` `#000000` |
| Gibraltar | IBM Plex Sans | IBM Plex Sans | `#0a0a0a` `#4338ca` `#115e59` `#881337` `#4a4063` `#4a1e2c` |
| Napoli | Playfair Display | Tinos | `#000000` |
| Vienna | Montserrat | Lato | `#2e3d4f` `#2c2018` `#1e3038` `#1e3a2a` `#4a1c28` `#2b2b2b` |
| Cannes | Montserrat | Lato | `#f5f5f5` `#ebeae7` `#f3f3f3` `#f9eef1` `#edf2f7` `#eaf4f5` |
| Madrid | Montserrat | Lato | `#2c3a4b` `#2f6e6a` `#283665` `#2e2e2e` `#245a43` `#6e2233` |
| Geneva | Lato | Open Sans | `#2b2b2b` `#1f3a5f` `#7b2c3a` `#2f5d3a` |
| Berlin | Montserrat | Lato | see *Colour variants* |
| Boston | Montserrat | Lato | see *Colour variants* |

Geneva, Berlin and Boston were read from the preview tool, not from the Finish step.

Lima and Cali are not in the Finish-step menu, so their options were not read. Their accent lists in the landing pages follow Budapest's: `#282b32` `#2c3a4b` `#583193` `#2c2e81` `#63a143` `#c0202b`.

## Colour variants

The asset group *Template colour variants* holds one official preview per accent for 19 templates (89 images), taken from the live picker's CDN: Budapest, Lima, Cali, Vienna, Madrid, Oslo, Tokyo, Cannes, Gibraltar, Riga, Brunei, Rotterdam (all 7, `#000000` included), Berlin (9 accents), Boston (7 accents), and single-palette Sydney, Prague, Chicago, Perth, Napoli. Use them wherever an accent swatch changes the preview, as in the **TemplateColours** card: swap the image, never tint one image. Geneva (4), Kiev (5), Shanghai (6) and Vladivostok (6) have no per-colour image on the CDN; theirs are rendered from the preview tool, 21 images. Monte Carlo and San Francisco have one palette and keep their *Template previews* image.

Accent lists from the live picker config: Cannes `#f5f5f5` `#ebeae7` `#f3f3f3` `#f9eef1` `#edf2f7` `#eaf4f5`; Berlin `#283665` `#2c5e3b` `#ffe5ec` `#2e2e2e` `#0e6e7d` `#2e4e9e` `#6e655a` `#464c54` `#34506b`; Boston `#2d2d2e` `#1e3a5f` `#14532d` `#7f1d1d` `#3b0764` `#831843` `#c9a86a`.

## Languages

The 23 templates from the product and the 7 cover letters change language. Every text carries `data-t="{key}"`; `fillTemplate()` in `components/TemplateLanguages/fill.js` fills them from `content/<lang>.json` (54 languages), hides empty rows and turns the page for Arabic, Persian and Hebrew. **TemplateLanguages** shows every template in every language.

Use it for mockups and landing pages in another language: never leave an English template on a translated page. Check long names: in narrow sidebars (Boston, Cannes, Vladivostok) a long surname breaks over two lines, as in the product.

## Spanish previews

The asset group *Template previews ES* holds the official Spanish preview of 15 templates: Budapest, Vienna, Riga, Sydney, Lima, Tokyo, Cali, Prague, Cannes, Madrid, Oslo, Chicago, Perth, Brunei, Rotterdam. Same file names as *Template previews*. The CDN keeps every language under `<id>/<colour>/<lang>/`, so other languages follow the same path with another code.

## Photo and icons

Two options change how a template looks. **TemplateStates** shows every combination, and *Template states* holds the images (88).

### Photo

Every template except Sydney and Prague has a photo slot. With the photo off the slot is removed, never left empty, and the layout closes the gap:

| Template | Photo shape | Without a photo |
| --- | --- | --- |
| Berlin | circle | The slot goes and the header text moves left. |
| Boston | circle | The sidebar moves up. |
| Brunei | rectangle | The rectangle over the header goes, the name moves left and the sidebar moves up. |
| Budapest | circle | The sidebar moves up. |
| Cannes | circle | The sidebar moves up. |
| Chicago | square | A round monogram with the person's initials takes the photo's place. |
| Geneva | circle | The header is centred. |
| Gibraltar | circle | The slot goes and the header text moves over. |
| Kiev | circle | The sidebar moves up. |
| Madrid | circle | The slot goes and the header text moves over. |
| Monte Carlo | square | The name is centred and the vertical country tag beside the photo goes. |
| Napoli | circle | The small photo above the name goes and the page moves up. |
| Oslo | rounded square | The slot goes and the header gets shorter, so more of the work history fits. |
| Perth | circle | The slot goes and the header text moves over. |
| Prague | none | Never shows a photo. |
| Riga | circle | The slot goes and the sidebar moves up. |
| Rotterdam | circle | The sidebar moves up. |
| San Francisco | circle | The grey sidebar starts right under the header. |
| Shanghai | circle | The sidebar moves up. |
| Sydney | none | Never shows a photo. |
| Tokyo | circle | The header is centred. |
| Vienna | circle | The sidebar moves up. |
| Vladivostok | full-width sidebar photo, own crop | The sidebar moves up. |

Three to watch in a mockup: Chicago shows a monogram, and Geneva, Tokyo and Monte Carlo centre the header. A photo version with the photo erased is wrong for all four.

### Link icons

- Icons sit next to the entries in the Links section (LinkedIn, Instagram, Behance and so on). They show only when the section has "Show icons" on and the link has an icon chosen.
- Off, or no icon chosen: only the label and the URL stay. Tokyo is the exception and falls back to a plain link icon.
- Contact icons (phone, email, address) belong to the template. They do not follow this switch.
- Available icons: airbnb, behance, bitbucket, clubhouse, codepen, dribbble, facebook, gmail, instagram, linkedin, messenger, notion, patreon, pinterest, reddit, shopify, stack overflow, telegram, threads, tiktok, tripadvisor, tumblr, twitter, twitter bird, unsplash, upwork, viber, webflow, whatsapp, wordpress.

### Budapest accent

For a female sender on the default colour, Budapest opens in Midnight `#2c3a4b` instead of Charcoal `#282b32`. No other template reads the gender setting.
