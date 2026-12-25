"""Makes the fonts for letters that the brand fonts do not have. Needs fonttools and brotli.
Usage: python3 tools/fonts.py <folder> [name ...]  (the folder has the variable fonts of github.com/google/fonts, SIL Open Font License, named NotoSansArabic.ttf, NotoSansJP.ttf, Oswald.ttf and so on)
The Japanese, Chinese and Korean files hold only the characters of the page, so run them again after a change of the text: python3 tools/fonts.py <folder> noto-japanese"""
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

def text(lang):
    return {ord(c) for f in glob.glob(f"{here}/src/*.{lang}.json") for c in open(f, encoding="utf8").read() if ord(c) > 0x10FF}

joiners = [0x200B, 0x200C, 0x200D, 0x25CC]
marks = [0x200C, 0x200D, 0x200E, 0x200F]
arabic = [*range(0x600, 0x660), *range(0x66A, 0x66E), *marks]
latin = [*range(0x20, 0x180), 0x18F, 0x259, 0x1A0, 0x1A1, 0x1AF, 0x1B0, *range(0x300, 0x304), 0x309, 0x323, *range(0x1EA0, 0x1EFA), *range(0x2010, 0x2027), 0x20AB]
cyrillic = [*range(0x400, 0x460), *range(0x490, 0x4F0)]
FONTS = {
    "noto-arabic": ("NotoSansArabic", arabic),
    "noto-persian": ("NotoSansArabic", [*arabic, 0x67E, 0x686, 0x698, 0x6A9, 0x6AF, 0x6C0, 0x6CC, *range(0x6F0, 0x6FA)]),
    "noto-hebrew": ("NotoSansHebrew", [*range(0x5D0, 0x5F5), 0x5BE, 0x20AA, 0x200E, 0x200F]),
    "noto-armenian": ("NotoSansArmenian", range(0x530, 0x590)),
    "noto-georgian": ("NotoSansGeorgian", range(0x10D0, 0x1100)),
    "noto-bengali": ("NotoSansBengali", [0x964, 0x965, *range(0x980, 0xA00), *joiners]),
    "noto-devanagari": ("NotoSansDevanagari", [*range(0x900, 0x980), *joiners]),
    "noto-khmer": ("NotoSansKhmer", [*range(0x1780, 0x1800), *joiners]),
    "noto-thai": ("NotoSansThai", [*range(0xE00, 0xE80), *joiners]),
    "noto-greek": ("NotoSans", range(0x370, 0x400)),
    "noto-cyrillic": ("NotoSans", cyrillic),
    "noto-latin": ("NotoSans", latin),
    "oswald-cyrillic": ("Oswald", cyrillic),
    "oswald-latin": ("Oswald", latin),
    "noto-japanese": ("NotoSansJP", {*range(0x3000, 0x3100), *text("ja")}),
    "noto-chinese": ("NotoSansSC", {*range(0x3000, 0x3020), *text("zh-cn")}),
    "noto-korean": ("NotoSansKR", text("ko")),
}
for name in sys.argv[2:] or FONTS:
    source, unicodes = FONTS[name]
    make(f"{sys.argv[1]}/{source}.ttf", name, unicodes)
