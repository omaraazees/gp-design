#!/usr/bin/env python3
"""Local preview server. Serves the snapshot untouched.
/card/<Name>  redirects to the component's own preview.html, with tokens.css and bundle.css linked the way the artifact host does
/_blob/<id>   images the previews point at, resolved through blob-map.json
"""
import json, re, sys
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

ROOT = DS = Path(__file__).resolve().parent.parent
BLOBS = json.loads((ROOT / "kitchen-sink/blob-map.json").read_text())["images"]
HEAD = ('<meta name="viewport" content="width=device-width"><link rel="stylesheet" href="/design-system/tokens.css">'
        '<link rel="stylesheet" href="/design-system/components/bundle.css">')

def draft(rel):
    """drafts/ mirrors the system; a file there wins, so the snapshot stays untouched."""
    p = ROOT / "drafts" / rel
    return p if p.is_file() else None

def cards():
    out = []
    found = {p.parent.name: p for r in (DS, ROOT / "drafts") for p in (r / "components").glob("*/preview.html")}  # drafts win
    for _, p in sorted(found.items()):
        m = re.match(r"<!--\s*@dsCard(.*?)-->", p.read_text())
        a = dict(re.findall(r'(\w+)="?([^"]*?)"?(?=\s+\w+=|\s*$)', m.group(1).strip())) if m else {}
        out.append({"name": p.parent.name, "group": a.get("group", "Ungrouped"), "subtitle": a.get("subtitle", ""),
                    "width": int(a.get("width") or 0), "height": int(a.get("height") or 200)})
    return out

class H(SimpleHTTPRequestHandler):
    def send(self, body, ctype):
        self.send_response(200); self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store"); super().end_headers()
    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/":
            self.send_response(302); self.send_header("Location", "/kitchen-sink/"); self.end_headers(); return
        if path == "/api/cards.json": return self.send(json.dumps(cards()).encode(), "application/json")
        if path == "/api/icons.json":
            return self.send(json.dumps(sorted(p.name for p in (DS / "icons").glob("*.svg"))).encode(), "application/json")
        m = re.fullmatch(r"/_blob/([0-9a-f]{32})", path)
        if m:
            b = BLOBS.get(m.group(1))
            return self.send((ROOT / b["path"].removeprefix("design-system/")).read_bytes(), b["type"]) if b else self.send_error(404)
        m = re.fullmatch(r"/card/(\w+)", path)
        if m:  # real path, so the previews' relative urls resolve
            self.send_response(302); self.send_header("Location", f"/design-system/components/{m.group(1)}/preview.html"); self.end_headers(); return
        m = re.fullmatch(r"/design-system/components/(\w+)/preview.html", path)
        if m:
            p = draft(f"components/{m.group(1)}/preview.html") or DS / "components" / m.group(1) / "preview.html"
            if not p.exists(): return self.send_error(404)
            html = p.read_text()
            html = re.sub(r"<head>", lambda _: "<head>" + HEAD, html, count=1) if "<head>" in html else HEAD + html
            html = re.sub(r"^\s*<!--.*?-->\s*", "", html, count=1, flags=re.S)
            return self.send(html.encode(), "text/html; charset=utf-8")
        if path.startswith("/design-system/") and ".." not in path and draft(path[15:]):
            self.path = "/drafts/" + path[15:]
        elif path.startswith("/design-system/"):
            self.path = self.path[14:]
        super().do_GET()
    def log_message(self, *a): pass

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4705
    print(f"http://localhost:{port}/kitchen-sink/")
    ThreadingHTTPServer.request_queue_size = 256  # the default of 5 drops images when many load at once
    ThreadingHTTPServer(("127.0.0.1", port), partial(H, directory=str(ROOT))).serve_forever()
