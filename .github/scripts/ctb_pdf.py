"""CherryTree (.ctb) fitxategi bat HTML bihurtzen du, gero PDF egiteko (Chrome headless).
Erabilera: python3 ctb_pdf.py sarrera.ctb irteera.html"""
import base64, html, sqlite3, sys
import xml.etree.ElementTree as ET

src, out = sys.argv[1], sys.argv[2]
db = sqlite3.connect(src)
names = {nid: name for nid, name in db.execute("SELECT node_id, name FROM node")}
kids = {}
for nid, father, seq in db.execute("SELECT node_id, father_id, sequence FROM children"):
    kids.setdefault(father, []).append((seq, nid))
for v in kids.values():
    v.sort()

def body(nid):
    (txt,) = db.execute("SELECT txt FROM node WHERE node_id=?", (nid,)).fetchone()
    imgs = sorted(db.execute("SELECT offset, png FROM image WHERE node_id=? ORDER BY offset", (nid,)).fetchall())
    root = ET.fromstring(txt.encode("utf-8"))
    parts = []
    for rt in root.iter("rich_text"):
        t = rt.text or ""
        if not t:
            continue
        style = []
        if rt.get("weight") == "heavy": style.append("font-weight:700")
        if rt.get("style") == "italic": style.append("font-style:italic")
        if rt.get("underline"): style.append("text-decoration:underline")
        if rt.get("family") == "monospace": style.append("font-family:monospace")
        if rt.get("foreground"): style.append("color:" + rt.get("foreground")[:7])
        if rt.get("background"): style.append("background:" + rt.get("background")[:7])
        sc = rt.get("scale")
        if sc in ("h1", "h2", "h3"): style.append("font-weight:700;font-size:" + {"h1": "1.4em", "h2": "1.25em", "h3": "1.1em"}[sc])
        parts.append((t, ";".join(style)))
    # Testua eta irudiak: irudi bakoitzak karaktere bateko posizioa hartzen du (CherryTree-ren offset-a)
    res, pos, ii = [], 0, 0
    def flush_imgs():
        nonlocal pos, ii
        while ii < len(imgs) and imgs[ii][0] <= pos:
            res.append('<img src="data:image/png;base64,%s">' % base64.b64encode(imgs[ii][1]).decode())
            ii += 1; pos += 1
    for t, st in parts:
        buf = []
        for ch in t:
            if ii < len(imgs) and imgs[ii][0] <= pos:
                if buf: res.append('<span style="%s">%s</span>' % (st, html.escape("".join(buf)))); buf = []
                flush_imgs()
            buf.append(ch); pos += 1
        if buf: res.append('<span style="%s">%s</span>' % (st, html.escape("".join(buf))))
    flush_imgs()
    while ii < len(imgs):
        res.append('<img src="data:image/png;base64,%s">' % base64.b64encode(imgs[ii][1]).decode()); ii += 1
    return "".join(res).strip()

sections = []
def walk(nid, lvl):
    h = min(lvl, 4)
    sections.append('<section><h%d>%s</h%d><div class="t">%s</div></section>' % (h, html.escape(names[nid]), h, body(nid)))
    for _, k in kids.get(nid, []):
        walk(k, lvl + 1)
for _, top in kids.get(0, []):
    walk(top, 1)

title = names[kids[0][0][1]] if kids.get(0) else "CherryTree"
doc = """<!DOCTYPE html><html lang="eu"><head><meta charset="utf-8"><title>%s</title><style>
@page { size: A4; margin: 20mm 18mm; }
body { font-family: "Carlito", "Calibri", "Liberation Sans", Arial, sans-serif; font-size: 11pt; color: #222; line-height: 1.45; }
h1 { font-size: 20pt; color: #4a2a12; border-bottom: 2px solid #c8a26a; padding-bottom: 4pt; margin: 0 0 10pt; }
h2 { font-size: 15pt; color: #4a2a12; margin: 18pt 0 6pt; page-break-after: avoid; }
h3, h4 { font-size: 12.5pt; color: #4a2a12; margin: 14pt 0 5pt; page-break-after: avoid; }
.t { white-space: pre-wrap; }
img { display: block; max-width: 100%%; margin: 8pt 0; page-break-inside: avoid; border: 1px solid #ddd; }
</style></head><body>%s</body></html>""" % (html.escape(title), "\n".join(sections))
open(out, "w", encoding="utf-8").write(doc)
print("HTML:", out, len(sections), "atal")
