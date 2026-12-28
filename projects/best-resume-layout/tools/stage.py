"""python3 tools/stage.py <empty folder>: copies the prototype for the review Artifact, with every path inside one folder."""
import pathlib, re, shutil, sys
here = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1]); (out / "fonts").mkdir(parents=True, exist_ok=True)
for name in ["index.html", "app.css", "app.js", "resume.css", "resume.js"]:
    text = (here / name).read_text()
    for ref in set(re.findall(r"\.\./\.\./design-system/[\w./-]+\.(?:otf|woff2|webp|css)", text)):
        file = (here / ref).resolve()
        rel = "tokens.css" if file.suffix == ".css" else f"fonts/{file.name}"
        shutil.copy(file, out / rel); text = text.replace(ref, rel)
    (out / name).write_text(text)
print(*sorted(str(p.relative_to(out)) for p in out.rglob("*") if p.is_file()), sep="\n")
