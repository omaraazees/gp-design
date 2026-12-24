# Great Ponton Projects

Design prototypes for the Great Ponton brands, in plain HTML, CSS and JavaScript. No framework and no dependencies.

| Project | Brands | Handoff |
| --- | --- | --- |
| [CV templates by country](projects/cv-templates-geo/) | Resumedone, CV Lite | [HANDOFF.md](projects/cv-templates-geo/HANDOFF.md) |

## Run

```bash
git clone https://github.com/omaraazees/great-ponton-projects.git
cd great-ponton-projects
node serve.mjs   # http://localhost:4810, plus an address to open on a phone on the same Wi-Fi
node build.mjs   # only checks and writes the static pages into dist/
```

`node artifact.mjs` writes `dist-artifact/`, the same preview for people without this repo. It is published as [Great Ponton Projects - Preview](https://claude.ai/artifact/DoZY3QBxBKoMbHrrDn129D), a copy that changes only when it is published again. This repo is the reference.

`serve.mjs` builds again when a file changes. Refresh the page to see it.

- `/` lists every page
- `/preview` shows one page per brand at 390, 768 and 1440 side by side, or at one width
- `/design-system` shows the components
- `/<project>/<brand>/<page>` is the page itself

## Structure

```text
projects/<project>/   one folder per project: HANDOFF.md, project.mjs, src/, assets/
shared/               brand logos and the font stylesheet
design-system/        tokens, brand colors, components, templates, icons and fonts, start with its README.md
preview/              the width and brand check
dist/                 built, not in git
```

**Add a project**: create `projects/<name>/project.mjs` that exports `title`, `brands`, `pages` (`{ id, route, label }`) and `render(id, brand)`. Put its files in `assets/`, served at `/<name>/assets/`. Add a row to the table above.

**Add a brand**: put `<slug>.svg` in `shared/brands/`, add a line in `index.mjs`, and add its colors to `design-system/brands.css`. Then list the slug in the project.

## Consistency

`design-system/` is the source for every project. The build serves its `tokens.css` and `brands.css` at `/shared/`, so a change there reaches every project on the next build. The components in `/design-system` are listed in `system.mjs`.

Every build checks the CSS and page source of each project. It stops on a raw color such as `#1688fe` or a token that does not exist, so a new color goes into the design system first. Logos and other artwork belong in files, and translucent `rgb()` shadows are allowed.

**Keep this repo private.** It holds Gilroy and other licensed fonts, copies of product screens and unreleased features. Copyright Great Ponton Limited. This repo is for review and implementation, and it is not open source.
