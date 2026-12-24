# Great Ponton Projects

Design prototypes for the Great Ponton brands, in plain HTML, CSS and JavaScript. No framework and no dependencies.

| Project | Brands | Handoff |
| --- | --- | --- |
| [CV templates by country](projects/cv-templates-geo/) | Resumedone, CV Lite | [HANDOFF.md](projects/cv-templates-geo/HANDOFF.md) |

## Run

```bash
git clone --recurse-submodules https://github.com/omaraazees/great-ponton-projects.git
node serve.mjs   # http://localhost:4810, plus an address to open on a phone on the same Wi-Fi
node build.mjs   # only checks and writes the static pages into dist/
```

`design-system-full/` and `shared/fonts/gilroy/` are linked private repos. Ask the design team for access. Without it they stay empty and everything else still runs, with a fallback font.

`serve.mjs` builds again when a file changes. Refresh the page to see it.

- `/` lists every page
- `/preview` shows one page at 390, 768 and 1440 side by side, for each brand
- `/design-system` shows the components
- `/<project>/<brand>/<page>` is the page itself

## Structure

```text
projects/<project>/   one folder per project: HANDOFF.md, project.mjs, src/, assets/
shared/               tokens, brands and fonts used by every project
design-system/        general components and icons, copied from the Great Ponton design system
design-system-full/   the full design system, private repo
shared/fonts/gilroy/  the Gilroy font files, private repo
preview/              the width and brand check
dist/                 built, not in git
```

**Add a project**: create `projects/<name>/project.mjs` that exports `title`, `brands`, `pages` (`{ id, route, label }`) and `render(id, brand)`. Put its files in `assets/`, served at `/<name>/assets/`. Add a row to the table above.

**Add a brand**: put `<slug>.svg` in `shared/brands/`, add a line in `index.mjs`, and add its colors to `brands.css` in the design system. Then list the slug in the project.

## Consistency

`shared/tokens.css`, `shared/brands.css` and `design-system/` are copies from the Great Ponton design system. Do not edit them here: change `design-system-full/`, commit it there, then run `node sync.mjs`.

Every build checks the CSS and page source of each project. It stops on a raw color such as `#1688fe` or a token that does not exist, so a new color goes into the design system first. Logos and other artwork belong in files, and translucent `rgb()` shadows are allowed.

**Add Gilroy before you judge the layout.** It is a licensed font and comes from the private repo. Without it line breaks and heights differ, and the build and `/preview` say so. See [shared/fonts](shared/fonts/README.md). Copyright Great Ponton Limited. This repo is for review and implementation, and it is not open source.
