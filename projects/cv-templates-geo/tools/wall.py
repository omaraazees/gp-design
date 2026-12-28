"""python3 tools/wall.py: small pictures of all 24 templates for the wall in the hero of CV Lite's page for all countries.
Run it again when a picture in assets/templates/us changes. CV Lite's own version of a template comes first."""
from pathlib import Path
from PIL import Image

US = Path(__file__).parent.parent / "assets/templates/us"
OUT = US.parent.parent / "wall"
OUT.mkdir(exist_ok=True)
for src in sorted(US.glob("*.webp")):
    own = US / "cv-lite" / src.name
    im = Image.open(own if own.exists() else src).convert("RGB")
    im.resize((400, round(im.height * 400 / im.width)), Image.LANCZOS).save(OUT / src.name, quality=78, method=6)
