"""CherryTree (.ctb) fitxategi bat HTML bihurtzen du, gero PDF egiteko (Chrome headless).
Diseinu bateratua: azaleko banda iluna, "Datua / Balioa" taula, aurkibidea, paletako koloreak eta oin-oharra.
Erabilera: python3 ctb_pdf.py sarrera.ctb irteera.html [izenburua] [orriak.json]
Aurkibidearen sarrerak <irteera>.toc.json fitxategian idazten dira; orriak.json ({"n": orria}) emanez gero,
aurkibideak orri-zenbakiak erakusten ditu (dokumentuak_pdf.py-k bi pasaldi egiten ditu horretarako)."""
import base64, html, json, os, sqlite3, sys
import xml.etree.ElementTree as ET

src, out = sys.argv[1], sys.argv[2]
MODULUAK = {"SSG": "Sareak eta sistemak gotortzea", "ESJ": "Ekoizpen seguruan jartzea", "OF": "Programazioa (Python)",
            "HE": "Hacking etikoa", "AAI": "Auzitegi-analisi informatikoa", "ZAA": "Zibersegurtasunaren arloko araudia",
            "ZG-SGSI": "Zibersegurtasun-gorabeherak eta SGSI"}
folder = os.path.basename(os.path.dirname(os.path.abspath(src)))
modulua = MODULUAK.get(folder, folder)
izenburua = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] else os.path.splitext(os.path.basename(src))[0].replace("_", " ")
orriak = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
toc_json = []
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

sections, toc, n = [], [], 0
def walk(nid, lvl):
    global n
    h = min(lvl + 1, 4)  # h1 azaleko izenburuarentzat gordeta
    n += 1
    if lvl <= 2:
        toc.append('<li class="l%d"><a href="#n%d"><span class="iz">%s</span><span class="pg">%s</span></a></li>'
                   % (lvl, n, html.escape(names[nid]), orriak.get(str(n), "00")))
        toc_json.append([n, names[nid]])
    cls = ' class="top"' if lvl == 1 else ""
    sections.append('<section%s><h%d id="n%d">%s</h%d><div class="t">%s</div></section>' % (cls, h, n, html.escape(names[nid]), h, body(nid)))
    for _, k in kids.get(nid, []):
        walk(k, lvl + 1)
for _, top in kids.get(0, []):
    walk(top, 1)

BIGARREN_ATALA = {"SENSEI_analisia"}  # 2. ataleko (2.2) koadernoak
atala = "2. atala" if os.path.splitext(os.path.basename(src))[0] in BIGARREN_ATALA else "1. atala"
datuak = [("Proiektua", "Erronka 2 — Egiturak indartzen (%s)" % atala), ("Enpresa", "Zubizarreta Gailetak"),
          ("Modulua", "%s — %s" % (folder.replace("-", "/"), modulua)), ("Dokumentua", izenburua),
          ("Taldea", "Jehangir, Uday, Amaia, Ayub"), ("Iturria", "CherryTree koadernoa (%s)" % os.path.basename(src))]
azala = """<div class="banda"><p class="eyebrow">ZUBIZARRETA GAILETAK · ERRONKA 2 · %s</p><h1>%s</h1>
<p class="sub">Auzitegi-analisiaren koadernoa (CherryTree), PDF bihurtuta</p></div>
<table class="meta"><tr><th>Datua</th><th>Balioa</th></tr>%s</table>
<h2 class="aurk">Aurkibidea</h2><ol class="toc">%s</ol>""" % (
    html.escape(modulua.upper()), html.escape(izenburua),
    "".join("<tr><td><b>%s</b></td><td>%s</td></tr>" % (html.escape(k), html.escape(v)) for k, v in datuak), "".join(toc))
doc = """<!DOCTYPE html><html lang="eu"><head><meta charset="utf-8"><title>%s</title><style>
@page { size: A4; margin: 20mm 18mm 22mm;
  @bottom-center { content: "Zubizarreta Gailetak · Erronka 2 · Orria " counter(page) " / " counter(pages);
                   font: 8pt "Carlito", "Calibri", sans-serif; color: #8C7767; border-top: 0.5pt solid #E8D9C3; } }
body { font-family: "Carlito", "Calibri", "Liberation Sans", Arial, sans-serif; font-size: 10.5pt; color: #2A1C15; line-height: 1.4; margin: 0; }
.banda { background: #2A1C15; padding: 13pt 15pt; margin-bottom: 10pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.banda .eyebrow { color: #C8803E; font-weight: 700; font-size: 8.5pt; margin: 0 0 4pt; }
.banda h1 { color: #F5EFE6; font-size: 22pt; margin: 0 0 4pt; border: 0; padding: 0; }
.banda .sub { color: #E8D9C3; font-size: 11pt; margin: 0; }
table.meta { width: 100%%; border-collapse: collapse; font-size: 8.5pt; margin-bottom: 8pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
table.meta th { background: #392820; color: #F5EFE6; text-align: left; padding: 3pt 5pt; }
table.meta td { border: 0.5pt solid #E8D9C3; padding: 3pt 5pt; } table.meta td:first-child { width: 27%%; }
h2.aurk { font-size: 15pt; color: #2A1C15; margin: 16pt 0 8pt; border: 0; }
ol.toc { list-style: none; padding: 0; margin: 0; } ol.toc li { padding: 1.5pt 0; }
ol.toc li.l1 { font-weight: 700; } ol.toc li.l2 { padding-left: 15pt; color: #5A3A28; }
ol.toc a { color: inherit; text-decoration: none; display: flex; align-items: baseline; }
ol.toc .iz { flex: none; max-width: 85%%; } ol.toc .pg { flex: none; padding-left: 3pt; }
ol.toc a::after { content: ""; flex: 1; order: 1; border-bottom: 1pt dotted #8C7767; margin: 0 2pt; }
ol.toc .pg { order: 2; }
section.top { break-before: page; }
h2 { font-size: 15pt; color: #2A1C15; border-bottom: 1.5pt solid #C8803E; padding-bottom: 2pt; margin: 0 0 8pt; break-after: avoid; }
h3 { font-size: 12.5pt; color: #5A3A28; margin: 16pt 0 5pt; break-after: avoid; }
h4 { font-size: 11pt; color: #8C7767; margin: 12pt 0 4pt; break-after: avoid; }
.t { white-space: pre-wrap; }
img { display: block; max-width: 100%%; margin: 8pt 0; break-inside: avoid; border: 0.5pt solid #E8D9C3; }
</style></head><body>%s%s</body></html>""" % (html.escape(izenburua), azala, "\n".join(sections))
open(out, "w", encoding="utf-8").write(doc)
json.dump(toc_json, open(out + ".toc.json", "w", encoding="utf-8"), ensure_ascii=False)
print("HTML:", out, len(sections), "atal")
