"""Bake the templates into self-contained component previews: /usr/bin/python3 save_ds.py [geo] [personas folder]
Writes drafts/components/Template<Name>/preview.html for UK and preview-ae.html, preview-us.html for the others
(real text, inline CSS, photo as data URI)."""
import base64, io, os, re, sys
from PIL import Image
import build
geo = sys.argv[1] if len(sys.argv) > 1 else "uk"
PH = sys.argv[2] if len(sys.argv) > 2 else os.path.join(build.HERE, "..", "..", "..", "resumedone-geo-landing", "assets", "personas")
LANG = {"uk": "en-GB", "ae": "en-AE", "us": "en-US"}
OUT = os.path.join(build.HERE, "..", "components"); build.css()
lines = [l for l in open(build.HERE + "/templates.css").read().split("\n") if l.startswith(".rt") or l.startswith(":is(")]
fonts = dict((f.split(":")[0].replace("+", " "), f) for f in re.findall(r"family=([^&\"]+)", open(build.HERE + "/render.html").read()))
html = build.chrome(build.url(geo=geo), "--dump-dom", "--window-size=2400,900")
pages = dict((re.search(r'data-t="([^"]+)"', a).group(1), a) for a in re.findall(r"<article.*?</article>", html, re.S)); assert len(pages) == 24
for t, a in pages.items():
    cls = "rt-" + t.lower().replace(" ", "-")
    css = "\n".join(l for l in lines if not re.search(r"\.rt-[a-z]", l) or re.search(re.escape("." + cls) + r"(?![a-z-])", l))
    use = [f for n, f in fonts.items() if n in css]
    a = re.sub(r' data-(?!t=|fit)[a-z]+(="[^"]*")?', "", a)  # data-fit stays: the CSS uses it to keep names on one line
    p = os.path.join(PH, geo, t.lower().replace(" ", "-") + ".png")
    if 'class="ph' in a and os.path.exists(p):
        b = io.BytesIO(); im = Image.open(p).convert("RGB"); im.thumbnail((640, 640), Image.LANCZOS); im.save(b, "WEBP", quality=82)
        a = a.replace('style="', "style=\"--ph:url('data:image/webp;base64," + base64.b64encode(b.getvalue()).decode() + "');", 1)
    d = os.path.join(OUT, "Template" + t.replace(" ", "")); os.makedirs(d, exist_ok=True)
    head = f'<!-- @dsCard group="Resume templates" height=843 width=596 subtitle="HTML, product type size - {", ".join(f.split(":")[0].replace("+", " ") for f in use)}" -->'
    link = "https://fonts.googleapis.com/css2?" + "&amp;".join("family=" + f for f in use) + "&amp;display=swap"
    open(d + ("/preview.html" if geo == "uk" else f"/preview-{geo}.html"), "w").write(f'{head}\n<!doctype html>\n<html lang="{LANG[geo]}"><head><meta charset="utf-8"><link rel="stylesheet" href="{link}"><style>body{{margin:0;background:#fff}}\n{css}</style></head>\n<body>{a}</body></html>\n')
print(len(pages), "previews saved")
