# TemplateColours

Template card with a live accent switch: clicking a swatch swaps the preview to that colour's image from *Template colour variants*.

- One image per accent; the swatch row follows the template's accent list in *Resume templates*, first colour selected by default.
- Swatch: 22px hit circle, 12px dot, 14px dot with a 2px ring in the accent colour when selected (light accents ring in `#AEBACC` and get a 1px `#E3E3E4` edge). Real `<button>` with `aria-pressed`.
- Swap the whole image; never fake an accent with a colour overlay or blend mode.
- Templates with one palette (listed in the *Template colour variants* README) keep their *Template previews* image and show static dots.
- Source: the official per-colour previews the live Resumedone picker loads. Geneva, Kiev, Shanghai and Vladivostok come from the internal preview tool instead (see the *Template colour variants* README).
