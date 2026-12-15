#!/usr/bin/env python3
"""Diseinu bateratua aplikatu AURRETIK egiten diren urratsak (dokumentuak.yml workflow-ak exekutatzen du).

Erabilera:  python3 aurre_zuzenketak.py docs/dokumentuak

1) Antolatu: docs/dokumentuak/ karpetara zuzenean igotako .docx/.ctb fitxategiak dagokien irakasgaiaren
   karpetara eramaten ditu, izen garbiarekin (ANTOLAKETA taula).
2) Zuzenketak (dokumentu jakin batzuetan, behin bakarrik): aurkibidea zuzena izan dadin izenburuen mailak
   eta zenbakiak konpontzen ditu, eta Facilita RGPD dokumentuari azal bateragarria prestatzen dio.
"""
import copy, os, re, shutil, sys, zipfile
from lxml import etree

W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
def w(t): return "{%s}%s" % (W, t)

# igotako izena -> (karpeta, izen berria)
ANTOLAKETA = {
    "Delituen_prebentzio-eredua_Compliance_penala.docx": ("ZAA", "05_Delituen_prebentzio-eredua_Compliance_penala.docx"),
    "FacilitaRGPD.docx": ("ZAA", "04_FacilitaRGPD.docx"),
    "SENSEI_zaintza-katea.docx": ("AAI", "SENSEI_zaintza-katea.docx"),
    "SENSEI.ctb": ("AAI", "SENSEI_analisia.ctb"),
    "Txosten_exekutiboa_Zubizarreta_Gailetak.docx": ("AAI", "Txosten_exekutiboa_Zubizarreta_Gailetak.docx"),
    "Txosten_teknikoa_Zubizarreta_Gailetak.docx": ("AAI", "Txosten_teknikoa_Zubizarreta_Gailetak.docx"),
    "erronka2_web___Hedapen_segurua_kontenedoreak__bertsio-kontrola_eta_CI_CD_ESJ_8.docx": ("ESJ", "erronka2_web___Hedapen_segurua_ESJ_8.docx"),
    "Segurtasun-auditoria_DVBA_eta_vulnerable-django.docx": ("ESJ", "Segurtasun-auditoria_DVBA_eta_vulnerable-django.docx"),
    "MSTG_Android_Kotlin_Pentesting.docx": ("HE", "MSTG_Android_Kotlin_Pentesting.docx"),
    "Pasahitz_erasoa_eta_MITM.docx": ("HE", "Pasahitz_erasoa_eta_MITM.docx"),
}


def txt(el): return "".join(t.text or "" for t in el.iter(w("t"))).strip()
def style(p):
    ps = p.find("./" + w("pPr") + "/" + w("pStyle"))
    return ps.get(w("val")) if ps is not None else ""
def ensure_ppr(p):
    ppr = p.find(w("pPr"))
    if ppr is None:
        ppr = etree.Element(w("pPr")); p.insert(0, ppr)
    return ppr
def set_style(p, st):
    ppr = ensure_ppr(p); ps = ppr.find(w("pStyle"))
    if ps is None:
        ps = etree.Element(w("pStyle")); ppr.insert(0, ps)
    ps.set(w("val"), st)
def set_text(p, new):
    ts = list(p.iter(w("t"))); ts[0].text = new
    for t in ts[1:]: t.text = ""
def is_pb(el): return el.tag == w("p") and not txt(el) and any(b.get(w("type")) == "page" for b in el.iter(w("br")))
def heads(body): return [p for p in body.iter(w("p")) if re.match(r"Heading[1-3]$", style(p)) and txt(p)]
def para(text):
    p = etree.Element(w("p")); r = etree.SubElement(p, w("r")); t = etree.SubElement(r, w("t")); t.text = text
    return p
def page_break_before(p):
    ppr = ensure_ppr(p)
    if ppr.find(w("pageBreakBefore")) is None:
        idx = sum(1 for c in ppr if c.tag in (w("pStyle"), w("keepNext"), w("keepLines")))
        ppr.insert(idx, etree.Element(w("pageBreakBefore")))


def facilita(body):
    """AEPDren Facilita RGPD irteera: jatorrizko azala kendu, kartela orri berrian, atalen izenburuak."""
    if any(txt(p).startswith("Facilita RGPD — datu-babeseko") for p in body.iter(w("p"))):
        return False
    kids = list(body)
    cut = next(i for i, el in enumerate(kids) if is_pb(el))
    for el in kids[:cut + 1]:
        body.remove(el)
    anchor = next(el for el in body if el.findall(".//" + w("drawing")) or el.findall(".//" + w("pict")))
    page_break_before(anchor)
    ks = list(body)
    for i in range(len(ks) - 2):  # bi orri-jauzi jarraian (orri zuria) -> bakarra
        if is_pb(ks[i]) and not txt(ks[i + 1]) and is_pb(ks[i + 2]):
            body.remove(ks[i]); break
    body.insert(0, para("Facilita RGPD — datu-babeseko dokumentazioa"))
    body.insert(1, para("AEPDren Facilita RGPD tresnarekin sortua (gaztelaniaz): bideozaintza-kartela, informazio-klausulak, "
                        "tratamendu-jardueren erregistroa eta eranskina"))
    H = [("DOCUMENTACIÓN A REVISAR", 1, "Documentación a revisar"),
         ("TRATAMIENTO DE DATOS DE EMPLEADOS", 1, "Cláusula informativa: tratamiento de datos de empleados"),
         ("TRATAMIENTO DE DATOS DE PROVEEDORES", 1, "Cláusula informativa: tratamiento de datos de proveedores"),
         ("REGISTRO DE ACTIVIDADES DE TRATAMIENTO", 1, "Registro de actividades de tratamiento"),
         ("Tratamiento: Empleados", 2, "Tratamiento: empleados"),
         ("Tratamiento: Proveedores", 2, "Tratamiento: proveedores"),
         ("ANEXO", 1, "Anexo"),
         ("INFORMACIÓN DE INTERÉS GENERAL", 2, "Información de interés general"),
         ("ATENCIÓN DEL EJERCICIO DE DERECHOS", 2, "Atención del ejercicio de derechos"),
         ("MEDIDAS DE SEGURIDAD", 2, "Medidas de seguridad"),
         ("MEDIDAS ORGANIZATIVAS", 3, "Medidas organizativas"),
         ("MEDIDAS TÉCNICAS", 3, "Medidas técnicas"),
         ("CAPTACIÓN DE IMÁGENES CON CÁMARAS Y FINALIDAD DE SEGURIDAD", 2,
          "Captación de imágenes con cámaras y finalidad de seguridad (videovigilancia)")]
    done = set()
    for p in list(body.iter(w("p"))):
        for key, lvl, new in H:
            if txt(p) == key and key not in done:
                done.add(key); set_style(p, "Heading%d" % lvl); set_text(p, new)
                if key.startswith("CAPTACIÓN"):
                    nx = p.getnext()
                    if nx is not None and txt(nx) == "(VIDEOVIGILANCIA)":
                        nx.getparent().remove(nx)
    return True


def teknikoa(body):
    """Auzitegi-analisiaren txosten teknikoa: "N.M" azpiatalak 2. mailara, haien azpikoak 3.era; 9. kapitulua gehitu."""
    if any(txt(p).startswith("9. Emaitzak, denbora-lerroak") and style(p) == "Heading1" for p in body.iter(w("p"))):
        return False
    dp = next((p for p in body if p.tag == w("p") and txt(p) == "2026ko abenduaren 10a."), None)
    if dp is not None:  # azaleko data bikoiztua (datu-taulan dago)
        body.remove(dp)
    hs = heads(body)
    p91 = next(p for p in hs if txt(p).startswith("9.1 "))
    h9 = copy.deepcopy(p91); set_text(h9, "9. Emaitzak, denbora-lerroak, ondorioak eta gomendioak"); set_style(h9, "Heading1")
    for b in list(h9.iter(w("bookmarkStart"))) + list(h9.iter(w("bookmarkEnd"))):
        b.getparent().remove(b)
    p91.addprevious(h9)
    inside, cur = False, None
    for p in heads(body):
        t, st = txt(p), style(p)
        m = re.match(r"^(\d+\.\d+)\s", t)
        if re.match(r"^\d+\.\d+\.\d+\s", t):
            set_style(p, "Heading3")
        elif m and (st == "Heading1" or not inside or m.group(1) != cur):
            set_style(p, "Heading2"); inside, cur = True, m.group(1)
        elif re.match(r"^\d+\.\s", t) and st == "Heading1":
            inside = False
        elif inside and st in ("Heading1", "Heading2"):
            set_style(p, "Heading3")
    return True


def pentesting(body):
    p = next((p for p in heads(body) if txt(p) == ".4. OPTIONS metodoa"), None)
    if p is None:
        return False
    set_text(p, "4.4. OPTIONS metodoa"); return True


def sareko(body):
    """9. atala falta da: "10." -> "9.", "11." -> "10." """
    h1 = [p for p in heads(body) if style(p) == "Heading1"]
    if any(txt(p).startswith("9. ") for p in h1) or not any(txt(p).startswith("10. ") for p in h1):
        return False
    for p in h1:
        m = re.match(r"^(1[01])\.\s(.*)$", txt(p))
        if m:
            set_text(p, "%d. %s" % (int(m.group(1)) - 1, m.group(2)))
    return True


ZUZENKETAK = {"04_FacilitaRGPD.docx": facilita, "Txosten_teknikoa_Zubizarreta_Gailetak.docx": teknikoa,
              "Pentesting_txostena_Zubizarreta_Gailetak.docx": pentesting, "Sareko_analisi_forentsearen_txostena.docx": sareko}


def apply(path, fn):
    with zipfile.ZipFile(path) as z:
        root = etree.fromstring(z.read("word/document.xml"))
    if not fn(root.find(w("body"))):
        return
    data = etree.tostring(root, xml_declaration=True, encoding="UTF-8", standalone=True)
    tmp = path + ".tmp"
    with zipfile.ZipFile(path) as zi, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zo:
        for it in zi.infolist():
            zo.writestr(it.filename, data if it.filename == "word/document.xml" else zi.read(it.filename))
    os.replace(tmp, path)
    print("ZUZENDUTA ", os.path.relpath(path))


def main():
    base = sys.argv[1] if len(sys.argv) > 1 else "docs/dokumentuak"
    for f in sorted(os.listdir(base)):
        p = os.path.join(base, f)
        if not os.path.isfile(p) or not f.lower().endswith((".docx", ".ctb")):
            continue
        key = f.replace(" ", "_")  # GitHub-en web bidez igotakoek zuriuneak izan ditzakete
        if key in ANTOLAKETA:
            d, new = ANTOLAKETA[key]
            os.makedirs(os.path.join(base, d), exist_ok=True)
            shutil.move(p, os.path.join(base, d, new)); print("ANTOLATUTA", f, "->", d + "/" + new)
        else:
            print("OHARRA: ez dakit zein karpetatara doan:", f)
    for d in sorted(os.listdir(base)):
        for f, fn in ZUZENKETAK.items():
            p = os.path.join(base, d, f)
            if os.path.isfile(p):
                apply(p, fn)


if __name__ == "__main__":
    main()
