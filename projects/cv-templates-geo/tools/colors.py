"""Draws the CV Lite template colors from the design system templates.
  /usr/bin/python3 tools/colors.py <photos>      <photos> is a folder with <geo>/<template>.png portraits
Writes assets/templates/<geo>/colors/<template>-<color>.webp and og/templates/lite-<geo>-<n>.webp. The first color of a template is the picture the gallery already uses.
Needs Chrome and Pillow."""
import json, os, shutil, subprocess, sys, tempfile, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); PROJECT = os.path.dirname(HERE)
SOURCE = os.path.abspath(os.path.join(PROJECT, "../../design-system/drafts/resume-templates"))
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
COLORS = json.load(open(PROJECT + "/src/colors.json"))["templates"]
HERO = {"uk": ["Budapest", "Vienna", "Tokyo"], "ae": ["Budapest", "Vienna", "Tokyo"], "us": ["Budapest", "Vienna", "Tokyo", "Oslo", "Gibraltar"]}
OG = {"uk": ("Budapest", ["63a143", "2c2e81", "282b32"]), "ae": ("Vienna", ["1e3a2a", "4a1c28", "2e3d4f"]), "us": ("Oslo", ["00695c", "2b2e81", "c0212b"])}

def css(t, c):
    c, k = "#" + c, f".c{c}.rt-{t.lower()}"
    return {
        "Budapest": f"{k}{{--dk:{c};--ac:{c};--tt:{c}}}{k} :is(.l b,.r>b){{color:{c}}}",
        "Vienna": f"{k} .top{{background:{c}}}",
        "Tokyo": f"{k} :is(h3,.chips span){{background:{c}}}",
        "Oslo": f"{k}{{--ac:{c}}}{k} :is(.top,h3){{background:{c}}}{k} .top :is(h1,.g){{color:#fff}}{k} .en .g{{color:{c}}}{k} .top p span+span::before,{k} .top::after{{background:#fff}}",
        "Gibraltar": f"{k} :is(h1,h3){{color:{c}}}{k} header{{border-color:{c}}}",
    }[t]

def shoot(geo, photos, pages, scale):
    folder = "file://" + urllib.parse.quote(os.path.abspath(photos))
    head = open(SOURCE + "/render.html").read().split('<div id="g">')[0].replace("<title>", f'<base href="file://{urllib.parse.quote(SOURCE)}/"><title>')
    js = """(async()=>{const g=document.getElementById("g");g.style.setProperty("--n",%d);for(const [t,c] of %s){const el=RT.render(%s,t,{photo:RT.NOPHOTO.includes(t)?"":%s+t.toLowerCase()+".png"});el.classList.add("c"+c);g.append(el)}
    await Promise.all([...document.fonts].map(f=>f.load().catch(()=>0)));await document.fonts.ready;g.querySelectorAll(".rt").forEach(RT.fit)})()""" % (len(pages), json.dumps(pages), json.dumps(geo), json.dumps(f"{folder}/{geo}/"))
    tmp = tempfile.mkdtemp()
    try:
        open(tmp + "/p.html", "w").write(head + "<style>" + "".join(css(*p) for p in pages) + "</style><div id=g></div>" + "".join(f'<script src="{x}.js"></script>' for x in ("icons", "people", "long", "data", "templates")) + f"<script>{js}</script>")
        subprocess.run([CHROME, "--headless=new", "--allow-file-access-from-files", "--hide-scrollbars", "--virtual-time-budget=20000", f"--user-data-dir={tmp}/c", f"--window-size={596 * len(pages)},843", f"--force-device-scale-factor={scale}", f"--screenshot={tmp}/o.png", f"file://{tmp}/p.html"], capture_output=True, timeout=90)
        im = Image.open(tmp + "/o.png").convert("RGB")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    return [im.crop((596 * scale * i, 0, 596 * scale * (i + 1), 843 * scale)) for i in range(len(pages))]

def job(args):
    geo, photos, pages, scale, size, names = args
    for im, name in zip(shoot(geo, photos, pages, scale), names):
        os.makedirs(os.path.dirname(name), exist_ok=True); im.resize(size, Image.LANCZOS).save(name, quality=86, method=6)

if __name__ == "__main__":
    photos, jobs = sys.argv[1], []
    for geo, names in HERO.items():
        pages = [[t, c] for t in names for c, _ in COLORS[t][1:]]
        for i in range(0, len(pages), 4):
            b = pages[i:i + 4]; jobs.append((geo, photos, b, 3, (720, 1018), [f"{PROJECT}/assets/templates/{geo}/colors/{t.lower()}-{c}.webp" for t, c in b]))
        t, cs = OG[geo]; jobs.append((geo, photos, [[t, c] for c in cs], 4, (2160, 3054), [f"{PROJECT}/og/templates/lite-{geo}-{i}.webp" for i in range(3)]))
    with ThreadPoolExecutor(3) as pool: list(pool.map(job, jobs))
