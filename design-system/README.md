# Great Ponton design system (public part)

General components, icons and tokens shared by the Great Ponton brands. Run `node serve.mjs` in the repo root and open `/design-system` to see them.

- `components/<Name>/README.md`: sizes, states and rules
- `components/<Name>/preview.html`: the markup
- `components.css`: the `fef-` classes used by the builder components. Landing components carry their styles in the markup.
- `icons/`: builder icons, plus Phosphor (MIT) and Lucide (ISC) as SVG sprites
- Tokens are in `../shared/tokens.css`, brand colors in `../shared/brands.css`

Everything here except this file is copied by `node sync.mjs`. Change the design system, not these files.

Gilroy is a licensed font and is not included, see [shared/fonts](../shared/fonts/README.md). Product screens and unreleased features are not included either.
