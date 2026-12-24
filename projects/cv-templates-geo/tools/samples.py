"""Draws every sample CV of the project from the design system templates.
  /usr/bin/python3 tools/samples.py <photos> [uk ae us au] [og]      og draws only the pictures of the share images. <photos> is a folder with ae/<template>.png portraits
Writes assets/templates/<geo>/<template>.webp          the shared sample
       assets/templates/<geo>/<brand>/<template>.webp  the same template with a person of that brand (src/samples.json)
       assets/templates/<geo>/cv-lite/<template>-<color>.webp and og/templates/lite-<geo>-<n>.webp  colors of CV Lite (src/colors.json)
       og/templates/<geo>.webp and og/templates/<brand>-<geo>-<n>.webp  the large pictures for og/og.html
       src/tokyo.json  where the name starts and ends on the Tokyo sample, for the typing scene
Country rules (photo, skill bars, paper size, visa line) live in templates.js, function local().
Needs Chrome and Pillow."""
import json, os, re, shutil, subprocess, sys, tempfile, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); PROJECT = os.path.dirname(HERE)
SOURCE = os.path.abspath(os.path.join(PROJECT, "../../design-system/drafts/resume-templates"))
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
read = lambda f: json.load(open(f"{PROJECT}/src/{f}.json"))
COLORS, SAMPLES, CONTENT = read("colors")["templates"], read("samples"), read("content")["templates"]
OG = {"uk": ("Budapest", ["63a143", "2c2e81", "282b32"]), "ae": ("Vienna", ["1e3a2a", "4a1c28", "2e3d4f"]), "us": ("Oslo", ["00695c", "2b2e81", "c0212b"]), "au": ("Budapest", ["c0202b", "2c3a4b", "583193"])}
OG_MAIN = {"uk": "Tokyo", "ae": "Budapest", "us": "Chicago", "au": "Prague"}  # Resumedone
HEIGHT = {"us": 771}  # US Letter, the others are A4 (843)
slug = lambda t: t.lower().replace(" ", "-")

def css(t, c):
    if not c: return ""
    c, k = "#" + c, f".c{c}.rt-{slug(t)}"
    return {
        "Budapest": f"{k}{{--dk:{c};--ac:{c};--tt:{c}}}{k} :is(.l b,.r>b){{color:{c}}}",
        "Vienna": f"{k} .top{{background:{c}}}",
        "Tokyo": f"{k} :is(h3,.chips span){{background:{c}}}",
        "Oslo": f"{k}{{--ac:{c}}}{k} :is(.top,h3){{background:{c}}}{k} .top :is(h1,.g){{color:#fff}}{k} .en .g{{color:{c}}}{k} .top p span+span::before,{k} .top::after{{background:#fff}}",
        "Gibraltar": f"{k} :is(h1,h3){{color:{c}}}{k} header{{border-color:{c}}}",
    }[t]

def shoot(geo, photos, items, scale):
    """items: [template, person or "", portrait, color or ""]"""
    folder = "file://" + urllib.parse.quote(os.path.abspath(photos)); h = HEIGHT.get(geo, 843)
    head = open(SOURCE + "/render.html").read().split('<div id="g">')[0].replace("<title>", f'<base href="file://{urllib.parse.quote(SOURCE)}/"><title>')
    js = """(async()=>{const g=document.getElementById("g"),geo=%s;g.style.setProperty("--n",%d);for(const [t,who,pic,c] of %s){const [f,...l]=who.split(" "),el=RT.render(geo,t,{name:who&&[f,l.join(" ")],photo:RT.NOPHOTO.includes(t)?"":%s+pic+".png"});if(c)el.classList.add("c"+c);g.append(el)}
    await Promise.all([...document.fonts].map(f=>f.load().catch(()=>0)));await document.fonts.ready;g.querySelectorAll(".rt").forEach(RT.fit);
    const out=[...g.children].map((el,i)=>{const h=el.querySelector("h1"),r=document.createRange();r.selectNodeContents(h);const b=r.getBoundingClientRect();return [h.textContent,Math.round((b.left-596*i)*720/596),Math.round((b.right-596*i)*720/596),el.dataset.bad!=="0"||el.dataset.out!=="0"]});const s=document.createElement("script");s.type="x";s.id="rep";s.textContent=JSON.stringify(out);document.body.append(s)})()""" % (json.dumps(geo), len(items), json.dumps(items), json.dumps(f"{folder}/{geo}/"))
    tmp = tempfile.mkdtemp()
    try:
        open(tmp + "/p.html", "w").write(head + "<style>" + "".join(css(i[0], i[3]) for i in items) + "</style><div id=g></div>" + "".join(f'<script src="{x}.js"></script>' for x in ("icons", "people", "long", "data", "templates")) + f"<script>{js}</script>")
        dom = subprocess.run([CHROME, "--headless=new", "--allow-file-access-from-files", "--hide-scrollbars", "--virtual-time-budget=20000", f"--user-data-dir={tmp}/c", f"--window-size={596 * len(items)},{h}", f"--force-device-scale-factor={scale}", f"--screenshot={tmp}/o.png", "--dump-dom", f"file://{tmp}/p.html"], capture_output=True, text=True, timeout=90).stdout
        im = Image.open(tmp + "/o.png").convert("RGB")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    report = json.loads(re.search(r'id="rep">(.*?)</script>', dom, re.S).group(1))
    return [im.crop((596 * scale * i, 0, 596 * scale * (i + 1), h * scale)) for i in range(len(items))], report

def job(args):
    geo, photos, items, scale, width, names = args
    images, report = shoot(geo, photos, items, scale); found = []
    for im, name, item, r in zip(images, names, items, report):
        os.makedirs(os.path.dirname(name), exist_ok=True); im.resize((width, round(width * im.height / im.width)), Image.LANCZOS).save(name, quality=84, method=6)
        if r[3]: print("text does not fit:", geo, item)
        if item[0] == "Tokyo" and not item[3] and width == 720: found.append((os.path.basename(os.path.dirname(name)), geo, r[:3]))
    return found

if __name__ == "__main__":
    photos, only_og, jobs = sys.argv[1], "og" in sys.argv, []
    geos = [a for a in sys.argv[2:] if a != "og"] or ["uk", "ae", "us", "au"]
    for geo in geos:
        out = f"{PROJECT}/assets/templates/{geo}"; todo = [([t["name"], "", slug(t["name"]), ""], f"{out}/{t['slug']}.webp") for t in CONTENT]
        for brand, all_people in SAMPLES["people"].items():
            for t, who in all_people[geo].items():
                item = [t, who, SAMPLES["portraits"][brand].get(t, slug(t)), ""]
                todo.append((item, f"{out}/{brand}/{slug(t)}.webp"))
                if brand == "cv-lite" and t in SAMPLES["hero"]:
                    todo += [(item[:3] + [c], f"{out}/{brand}/{slug(t)}-{c}.webp") for c, _ in COLORS[t][1:]]
        for i in range(0, 0 if only_og else len(todo), 6): b = todo[i:i + 6]; jobs.append((geo, photos, [x[0] for x in b], 2, 720, [x[1] for x in b]))
        t, cs = OG[geo]; who = SAMPLES["people"]["cv-lite"][geo].get(t, ""); pic = SAMPLES["portraits"]["cv-lite"].get(t, slug(t))
        jobs.append((geo, photos, [[t, who, pic, "" if c == COLORS[t][0][0] else c] for c in cs], 4, 2160, [f"{PROJECT}/og/templates/lite-{geo}-{i}.webp" for i in range(3)]))
        jobs.append((geo, photos, [[OG_MAIN[geo], "", slug(OG_MAIN[geo]), ""]], 4, 2160, [f"{PROJECT}/og/templates/{geo}.webp"]))
        for brand in ("cv-elevator", "elegant-cv"):
            three = SAMPLES["hero"][:3]
            jobs.append((geo, photos, [[t, SAMPLES["people"][brand][geo].get(t, ""), SAMPLES["portraits"][brand].get(t, slug(t)), ""] for t in three], 3, 1440, [f"{PROJECT}/og/templates/{brand}-{geo}-{i}.webp" for i in range(3)]))
    file = f"{PROJECT}/src/tokyo.json"; tokyo = json.load(open(file)) if os.path.exists(file) else {}
    with ThreadPoolExecutor(4) as pool:
        for found in pool.map(job, jobs):
            for folder, geo, r in found: tokyo.setdefault(folder if folder in SAMPLES["people"] else "resumedone", {})[geo] = r
    json.dump(tokyo, open(file, "w"), indent=1)
