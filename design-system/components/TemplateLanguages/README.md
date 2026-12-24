# TemplateLanguages

Every resume and cover letter template in all 54 product languages. Pick a template and a language to see the page.

- **No scripts:** where scripts do not run, the card shows Vienna in six languages, filled in advance. The live page needs `components/bundle.js` to run previews, so keep that file.
- **How it works:** each text in a template carries `data-t="{key}"`. `fillTemplate(root, content, lang)` from `fill.js` puts the values in, hides a row that has no value or falls below the page, and sets `lang` and, for Arabic, Persian and Hebrew, `dir="rtl"` on the page.
- **Content:** `content/<lang>.json` holds one file per language: `resume` and `letter`. Labels are the product's translations; the sample person, jobs, schools and letter are the product's sample for that language. Email addresses were changed to example.com.
- **Own content:** pass an object with the same keys to show another person. A key with a `^`, such as `{^h.work}`, shows the value in capitals.
- **Back to the sample:** `fillTemplate(root)` without content.
- **Right to left:** each template has its own rules, measured in the product. Most sidebars change side; the Budapest letter keeps its sidebar on the left, as in the product.
- **Fonts per language:** the same replacements as the product. Russian, Ukrainian, Bulgarian, Kazakh and Mongolian use Oswald for titles and Lato for text; Thai uses Noto Sans Thai and Sarabun; Arabic uses Tajawal; Persian keeps the system font, because Tajawal has no Persian letters; Chinese uses Noto Sans SC.
- **Not covered:** Lima and Cali, which the product's preview tool does not have. Their cards stay in English.

```html
<script src="fill.js"></script>
<script>
  fetch('content/de.json').then(r => r.json()).then(c => fillTemplate(document.body, c.resume, 'de'))
</script>
```
