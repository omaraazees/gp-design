"""Makes the fonts for letters that Gilroy and Lato do not have. Needs fonttools and brotli.
Usage: python3 tools/fonts.py NotoSansArabic.ttf NotoSansJP.ttf  (the variable fonts of github.com/google/fonts, SIL Open Font License)
The Japanese file holds only the characters of the page, so run this again after a change of src/*.ja.json."""
import glob, io, os, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(f"{here}/assets/fonts", exist_ok=True)

def make(source, name, unicodes):
    font = TTFont(source)
    limits = {"wght": (400, 700), "wdth": 100}
    font = instancer.instantiateVariableFont(font, {k: v for k, v in limits.items() if k in {a.axisTag for a in font["fvar"].axes}})
    whole = io.BytesIO()
    font.save(whole)
    font = TTFont(whole)
    options = subset.Options(flavor="woff2", layout_features=["*"], notdef_outline=True)
    s = subset.Subsetter(options)
    s.populate(unicodes=unicodes)
    s.subset(font)
    path = f"{here}/assets/fonts/{name}.woff2"
    subset.save_font(font, path, options)
    print(path, os.path.getsize(path) // 1024, "KB")

arabic = [*range(0x600, 0x660), *range(0x66A, 0x66E), 0x200C, 0x200D, 0x200E, 0x200F]
kana = range(0x3000, 0x3100)
text = "".join(open(f, encoding="utf8").read() for f in glob.glob(f"{here}/src/*.ja.json"))
make(sys.argv[1], "noto-arabic", arabic)
make(sys.argv[2], "noto-japanese", {*kana, *(ord(c) for c in text if ord(c) > 0x2E7F)})
