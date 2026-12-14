"""docs/dokumentuak/ karpetako .docx eta .ctb fitxategiak PDF bihurtzen ditu eta jatorrizkoak kentzen ditu,
webgunean PDFak bakarrik deskargatu ahal izateko. docs/data.js-ko estekak eta tamainak (kb) ere eguneratzen ditu.
Behar dira: soffice (LibreOffice), google-chrome eta .github/scripts/ctb_pdf.py.
Erabilera: python3 dokumentuak_pdf.py docs/dokumentuak docs/data.js"""
import glob, os, re, subprocess, sys, tempfile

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

for ctb in sorted(glob.glob(os.path.join(base, "**", "*.ctb"), recursive=True)):
    pdf = os.path.splitext(ctb)[0] + ".pdf"
    with tempfile.TemporaryDirectory() as tmp:
        htmlf = os.path.join(tmp, "ctb.html")
        subprocess.run([sys.executable, os.path.join(here, "ctb_pdf.py"), ctb, htmlf], check=True)
        subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                        "--print-to-pdf=" + os.path.abspath(pdf), "file://" + htmlf],
                       check=True, capture_output=True, timeout=300)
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
