# GP Design

Design prototypes for the Great Ponton brands, in plain HTML, CSS and JavaScript. No framework and no dependencies.

| Project | Brands | Handoff | Artifact |
| --- | --- | --- | --- |
| [CV templates by country](projects/cv-templates-geo/) | Resumedone, CV Lite, CV Elevator, Elegant CV | [HANDOFF.md](projects/cv-templates-geo/HANDOFF.md) | [CV templates working preview](https://claude.ai/artifact/U4FQSPRX36R7hDhLdbYPqf) |
| [Resume proofreader](projects/proofread-landing/) | Resumedone, Dream Resume, CV Lite, CV Elevator, Elegant CV | [HANDOFF.md](projects/proofread-landing/HANDOFF.md) | [Resume proofreader landing](https://claude.ai/artifact/2cJ9SDfezvWM5cwf7WMNNU) |
| [Resume samples](projects/resume-samples/) | Resumedone | [HANDOFF.md](projects/resume-samples/HANDOFF.md) | |

## Run

```bash
git clone https://github.com/omaraazees/gp-design.git
cd gp-design
node serve.mjs   # http://localhost:4810, plus an address to open on a phone on the same Wi-Fi
node build.mjs   # only checks and writes the static pages into dist/
```

`node artifact.mjs <project>` writes `dist-artifact/`, the preview of that project for people without this repo. Each project has its own Artifact, a copy that changes only when it is published again. This repo is the reference. The Artifact of CV templates by country is not made with this command, see its HANDOFF.md.

`serve.mjs` builds again when a file changes. Refresh the page to see it.

- `/` lists every page
- `/preview/<project>` is the dashboard of one project. It shows one page per brand at 390, 768 and 1440 side by side, or at one width. "Share image" shows the picture that appears when the page is shared
- `/design-system` shows the components
- `/<project>/<brand>/<page>` is the page itself

## Clone one project

Each project's HANDOFF.md starts with its own clone command. It leaves out the other projects and keeps `shared/`, `design-system/` and `preview/`, which every project needs:

```bash
git clone --filter=blob:none --sparse https://github.com/omaraazees/gp-design.git <name>
cd <name>
git sparse-checkout set projects/<project> shared design-system preview
```

`git sparse-checkout add projects/<other-project>` brings in another project later, `git sparse-checkout disable` brings in everything.

## Structure

```text
projects/<project>/   one folder per project: HANDOFF.md, project.mjs, src/, assets/
shared/               brand logos and the font stylesheet
design-system/        tokens, brand colors, components, templates, icons and fonts, start with its README.md
preview/              the width and brand check
dist/                 built, not in git
```

**Add a project**: create `projects/<name>/project.mjs` that exports `title`, `brands`, `pages` (`{ id, route, label }`) and `render(id, brand)`. Put its files in `assets/`, served at `/<name>/assets/`. Add a row to the table above, and start its HANDOFF.md with the clone command.

**Add a brand**: put `<slug>.svg` in `shared/brands/`, add a line in `index.mjs`, and add its colors to `design-system/brands.css`. Then list the slug in the project.

## Consistency

`design-system/` is the source for every project. The build serves its `tokens.css` and `brands.css` at `/shared/`, so a change there reaches every project on the next build. The components in `/design-system` are listed in `system.mjs`.

Every build checks the CSS and page source of each project. It stops on a raw color such as `#1688fe` or a token that does not exist, so a new color goes into the design system first. Logos and other artwork belong in files, and translucent `rgb()` shadows are allowed.

Copyright Great Ponton Limited. This repo is for review and implementation, and it is not open source.
