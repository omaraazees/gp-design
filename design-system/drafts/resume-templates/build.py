"""Build the resume templates.
  /usr/bin/python3 build.py css                      templates.src.css -> templates.css
  /usr/bin/python3 build.py shots <geo> <photos> <out>   one PNG per template at 3x
Uses headless Chrome. <photos> is a folder with <geo>/<template>.png portraits."""
import json, os, re, sys, subprocess, urllib.parse, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); CH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
ORDER = ["Budapest","Vienna","Riga","Sydney","Lima","Tokyo","Cali","Prague","Cannes","Madrid","Kiev","Monte Carlo","Oslo","Chicago","Perth","San Francisco","Brunei","Vladivostok","Shanghai","Rotterdam","Gibraltar","Napoli","Berlin","Boston"]
def css():
    s = open(HERE + "/templates.src.css").read().split("*/", 1)[1]
    s = re.sub(r"(?<![\w#.-])(\d*\.?\d+)u\b", r"calc(\1px*var(--k))", s)
    # sizes.json: px sizes measured from the official previews (see calibrate.py)
    f = HERE + "/sizes.json"; z = json.load(open(f)) if os.path.exists(f) else {}
    s = s.replace("/*SIZES*/", "\n".join(".rt-" + t.lower().replace(" ", "-") + "{" + ";".join(f"--{k}:{v}px" for k, v in d.items()) + "}" for t, d in z.items()))
    open(HERE + "/templates.css", "w").write("/* Generated from templates.src.css by build.py */" + s)
def url(**q): return "file://" + urllib.parse.quote(HERE + "/render.html") + "?" + urllib.parse.urlencode(q)
def chrome(u, *a): return subprocess.run([CH, "--headless=new", "--allow-file-access-from-files", "--hide-scrollbars", "--virtual-time-budget=20000", *a, u], capture_output=True, text=True, timeout=180).stdout
def shots(geo, photos, out, scale=3, names=ORDER):
    from PIL import Image
    os.makedirs(out, exist_ok=True)
    for i in range(0, len(names), 4):
        b = names[i:i+4]; tmp = tempfile.mktemp(suffix=".png")
        chrome(url(geo=geo, t=",".join(b), photos="file://" + urllib.parse.quote(photos)), f"--window-size={596*4},843", f"--force-device-scale-factor={scale}", "--screenshot=" + tmp)
        im = Image.open(tmp).convert("RGB")
        for j, n in enumerate(b): im.crop((596*scale*j, 0, 596*scale*(j+1), 843*scale)).save(f"{out}/{n.lower().replace(' ','-')}.png")
        os.remove(tmp)
def report(geo):
    h = chrome(url(geo=geo), "--dump-dom", "--window-size=2400,900"); m = re.search(r'id="rep">(.*?)</script>', h, re.S); return m.group(1) if m else "NO REPORT"
if __name__ == "__main__":
    css()
    if sys.argv[1:2] == ["shots"]: shots(*sys.argv[2:5])
    if sys.argv[1:2] == ["report"]: [print("==", g + "\n" + report(g)) for g in (sys.argv[2:] or ["uk", "ae", "us"])]
