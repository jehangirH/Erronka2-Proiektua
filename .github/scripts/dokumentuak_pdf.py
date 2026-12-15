"""docs/dokumentuak/ karpetako .docx eta .ctb fitxategiak PDF bihurtzen ditu eta jatorrizkoak kentzen ditu,
webgunean PDFak bakarrik deskargatu ahal izateko. docs/data.js-ko estekak eta tamainak (kb) ere eguneratzen ditu.
Behar dira: soffice (LibreOffice), google-chrome eta .github/scripts/ctb_pdf.py.
Erabilera: python3 dokumentuak_pdf.py docs/dokumentuak docs/data.js"""
import glob, json, os, re, subprocess, sys, tempfile

base = sys.argv[1] if len(sys.argv) > 1 else "docs/dokumentuak"
data = sys.argv[2] if len(sys.argv) > 2 else "docs/data.js"
here = os.path.dirname(os.path.abspath(__file__))
done = []

for docx in sorted(glob.glob(os.path.join(base, "**", "*.docx"), recursive=True)):
    outdir = os.path.dirname(docx)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", outdir, docx],
                   check=True, capture_output=True, timeout=300)
    pdf = os.path.splitext(docx)[0] + ".pdf"
    if not os.path.isfile(pdf) or os.path.getsize(pdf) == 0:
        sys.exit("PDFa ez da sortu: " + docx)
    os.remove(docx); done.append(pdf); print("PDF ", pdf)

def izenburua(path):
    """data.js-en fitxategi honen sarrerako izenburua (badago)."""
    if not os.path.isfile(data):
        return None
    stem = os.path.splitext(os.path.basename(path))[0]
    for line in open(data, encoding="utf-8"):
        m = re.search(r'"izenburua": "([^"]+)".*"fitxategia": "[^"]*/%s\.(?:docx|ctb|pdf)"' % re.escape(stem), line)
        if m:
            return m.group(1)
    return None

def norm(t):
    return re.sub(r"[^0-9a-z]+", "", t.casefold())

def chrome_pdf(htmlf, pdf):
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                    "--print-to-pdf=" + os.path.abspath(pdf), "file://" + htmlf], check=True, capture_output=True, timeout=300)

for ctb in sorted(glob.glob(os.path.join(base, "**", "*.ctb"), recursive=True)):
    pdf = os.path.splitext(ctb)[0] + ".pdf"
    izb = izenburua(ctb) or ""
    with tempfile.TemporaryDirectory() as tmp:
        htmlf = os.path.join(tmp, "ctb.html")
        conv = [sys.executable, os.path.join(here, "ctb_pdf.py"), ctb, htmlf, izb]
        # 1. pasaldia: orri-zenbakirik gabe; gero izenburu bakoitzaren orria bilatu
        subprocess.run(conv, check=True); chrome_pdf(htmlf, pdf)
        toc = json.load(open(htmlf + ".toc.json", encoding="utf-8"))
        txt = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True).stdout.split("\f")
        lines = [[norm(l) for l in pg.splitlines() if l.strip()] for pg in txt]
        orriak, cur = {}, 1
        for n, name in toc:
            k = norm(name)
            for pi in range(cur, len(lines)):
                if any(l == k or (len(k) > 12 and l.startswith(k)) or (len(l) > 12 and k.startswith(l)) for l in lines[pi]):
                    orriak[str(n)] = pi + 1; cur = pi; break
        jf = os.path.join(tmp, "orriak.json"); json.dump(orriak, open(jf, "w"))
        # 2. pasaldia: aurkibidea orri-zenbakiekin
        subprocess.run(conv + [jf], check=True); chrome_pdf(htmlf, pdf)
        if len(orriak) < len(toc):
            print("  oharra: %d/%d izenburu aurkitu dira" % (len(orriak), len(toc)))
    if not os.path.isfile(pdf) or os.path.getsize(pdf) == 0:
        sys.exit("PDFa ez da sortu: " + ctb)
    os.remove(ctb); done.append(pdf); print("PDF ", pdf)

# data.js: .docx/.ctb estekak .pdf-ra, eta kb PDFaren tamainarekin
if os.path.isfile(data):
    site = os.path.dirname(data)
    txt = open(data, encoding="utf-8").read()
    def fix(m):
        rel = m.group(1) + ".pdf"
        p = os.path.join(site, rel)
        if not os.path.isfile(p):
            return m.group(0)
        return '"fitxategia": "%s", "kb": %d' % (rel, max(1, round(os.path.getsize(p) / 1024)))
    new = re.sub(r'"fitxategia": "([^"]+)\.(?:docx|ctb|pdf)", "kb": \d+', fix, txt)
    new = new.replace(" CherryTree-rekin irekitzen da.", "")
    if new != txt:
        open(data, "w", encoding="utf-8").write(new); print("data.js eguneratuta")
print(len(done), "PDF")
