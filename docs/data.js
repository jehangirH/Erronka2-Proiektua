// Erronka 2 · Planifikazioaren datuak
// Orria eguneratzeko, fitxategi hau bakarrik aldatu behar da.
// egoera: "eginda" | "egiten" | "egiteke"   ·   datak: "UUUU-HH-EE"
// hk: kide bakoitzaren orduak atazan. Erronkako egunak bakarrik (proiektuaren egutegia: urr. 23 proposamena, urr. 26 - aza. 13 eta abe. 3-16; ez asteburuak, ez azaroak 2, ez abenduak 7-8);
//     egun bakoitzean kidearen orduak, 30 min-ko atsedena kenduta (Amaia eta Ayub 8:00-14:30 = 6 h; Jehangir eta Uday 8:00-13:30 = 5 h), egun horretako atazen artean banatzen dira. h = hk-ren batura.
// Iturria: Zubizarreta_Erronka2_Planifikazioa_v2.xlsx + Errubrika_Ziber_E2_26-27_T4.xlsx
window.PLAN = {
 "proiektua": "Erronka 2 — Egiturak indartzen",
 "enpresa": "Zubizarreta gailetak",
 "ikastaroa": "Zibersegurtasuneko espezializazio-ikastaroa · UNI Eibar-Ermua",
 "eguneratua": "2026-12-14",
 "iturria": "Zubizarreta_Erronka2_Planifikazioa_v2.xlsx + Errubrika_Ziber_E2_26-27_T4.xlsx",
 "taldea": ["Jehangir", "Uday", "Amaia", "Ayub"],
 "moduluak": {
  "PLAN": "Plangintza eta antolaketa",
  "SSG": "Sareak eta sistemak gotortzea",
  "ESJ": "Ekoizpen seguruan jartzea",
  "OF": "Programazioa (Python)",
  "HE": "Hacking etikoa",
  "AAI": "Auzitegi-analisi informatikoa",
  "ZAA": "Zibersegurtasunaren arloko araudia",
  "ZG/SGSI": "Zibersegurtasun-gorabeherak eta SGSI",
  "AURK": "Entrega eta aurkezpena"
 },
 "atalak": [
  {
   "id": "2.1",
   "izena": "1. atala",
   "azpititulua": "Gotortzea, auditoria eta araudia",
   "helburua": "Enpresaren sarea eta sistemak gotortu, segurtasuna auditatu (hacking etikoa eta auzitegi-analisia), araudia aztertu eta SGSIa eta gorabeheren erantzun-plana antolatu.",
   "hasiera": "2026-10-23",
   "amaiera": "2026-11-13",
   "blokeak": [
    {
     "kodea": "PLAN",
     "izenburua": "Plangintza eta antolaketa",
     "atazak": [
      {"izena": "Proposamena prestatu eta aurkeztu", "hasi": "2026-10-23", "buka": "2026-10-23", "h": 22, "kideak": ["Jehangir", "Uday", "Amaia", "Ayub"], "hk": {"Jehangir": 5, "Uday": 5, "Amaia": 6, "Ayub": 6}, "egoera": "eginda", "azalpena": "Enpresaren egoera aztertu eta segurtasun-proposamena prestatu eta aurkeztu."},
      {"izena": "1. atalaren plangintza zehaztu eta lan-ildoak banatu", "hasi": "2026-10-26", "buka": "2026-10-26", "h": 16.5, "kideak": ["Jehangir", "Uday", "Amaia", "Ayub"], "hk": {"Jehangir": 2.5, "Uday": 5, "Amaia": 3, "Ayub": 6}, "egoera": "eginda", "azalpena": "Atazak, epeak eta arduradunak finkatu, eta lan-ildoak kideen artean banatu."}
     ]
    },
    {
     "kodea": "SSG",
     "izenburua": "Sareak eta sistemak gotortzea",
     "atazak": [
      {"izena": "Sare-eskema diseinatu: VLANak, azpisareak (VLSM), DMZ eta helbideratzea", "hasi": "2026-10-27", "buka": "2026-10-28", "h": 6.5, "kideak": ["Uday"], "hk": {"Uday": 6.5}, "egoera": "eginda", "azalpena": "Sarearen topologia logikoa definitu: VLANak, VLSM bidezko azpisareak, DMZ eremua eta IP helbideratze-plana."},
      {"izena": "Suebaki perimetrala (pfSense) instalatu eta iragazki-arauak (default deny) konfiguratu", "hasi": "2026-10-28", "buka": "2026-10-30", "h": 11.5, "kideak": ["Uday", "Ayub"], "hk": {"Uday": 4.5, "Ayub": 7}, "egoera": "eginda", "azalpena": "pfSense perimetroko suebaki gisa jarri: dena ukatzen duen politika lehenetsia eta beharrezko trafikoa soilik baimentzen duten arauak."},
      {"izena": "VLANak, ACLak eta port-security switch-etan konfiguratu", "hasi": "2026-10-30", "buka": "2026-11-03", "h": 3, "kideak": ["Uday"], "hk": {"Uday": 3}, "egoera": "eginda", "azalpena": "Switch-etan VLANak sortu, ACLak aplikatu eta port-security bidez baimendu gabeko gailuak blokeatu."},
      {"izena": "Active Directory domeinua, GPOak eta 802.1X/RADIUS + MFA ezarri", "hasi": "2026-11-03", "buka": "2026-11-05", "h": 6, "kideak": ["Uday"], "hk": {"Uday": 6}, "egoera": "eginda", "azalpena": "Domeinua muntatu, segurtasun-politikak GPO bidez zabaldu eta sarbidea 802.1X/RADIUS eta MFA bidez babestu."},
      {"izena": "Egoitza nagusia eta U1 arteko VPN-a konfiguratu", "hasi": "2026-11-05", "buka": "2026-11-06", "h": 4, "kideak": ["Uday"], "hk": {"Uday": 4}, "egoera": "eginda", "azalpena": "Bi kokapenen artean site-to-site tunel zifratua konfiguratu."},
      {"izena": "3-2-1 babeskopiak eta zerbitzari zaharra babeskopia-biltegi gisa gotortu", "hasi": "2026-11-06", "buka": "2026-11-07", "h": 2.5, "kideak": ["Uday"], "hk": {"Uday": 2.5}, "egoera": "eginda", "azalpena": "3-2-1 estrategia ezarri (3 kopia, 2 euskarri, 1 kanpoan) eta zerbitzari zaharra babeskopia-biltegi gotortu gisa berrerabili."},
      {"izena": "Gailuetara FQDN bidezko sarbide ziurtatua (SSH eta WebGUI)", "hasi": "2026-11-10", "buka": "2026-11-11", "h": 8.5, "kideak": ["Uday", "Jehangir"], "hk": {"Uday": 3.5, "Jehangir": 5}, "egoera": "eginda", "azalpena": "EN-pfSense, EN-Mikrotik eta U1 Palo Alto IT/OT web-interfazeak eta EN-CertServ, U1-DMZIT-XAMPP eta U1-DMZOT-Ubuntu SSH zerbitzuak ziurtatu, FQDN bidez. SSG 5 · %8."}
     ]
    },
    {
     "kodea": "ESJ",
     "izenburua": "Webgunearen zuzenketa eta dokumentazioa",
     "atazak": [
      {"izena": "Webgunean erroreak bilatu, konpondu eta dokumentatu", "hasi": "2026-10-24", "buka": "2026-10-30", "h": 31, "kideak": ["Jehangir", "Amaia"], "hk": {"Jehangir": 15, "Amaia": 16}, "egoera": "eginda", "azalpena": "Enpresaren webgunea berrikusi, akatsak eta segurtasun-arazoak zuzendu, eta aldaketak dokumentatu."}
     ]
    },
    {
     "kodea": "OF",
     "izenburua": "Programazioa — Python automatizazioa",
     "atazak": [
      {"izena": "Python script-a: irudirik gabeko erabiltzaileak bilatu datu-basean (SELECT)", "hasi": "2026-11-04", "buka": "2026-11-05", "h": 6.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 6.5}, "egoera": "eginda", "azalpena": "Datu-basera konektatu eta profil-irudirik ez duten erabiltzaileak SELECT kontsulta bidez identifikatu."},
      {"izena": "Emaila bidaltzeko automatizazioa (smtplib + STARTTLS) eta bidalketen erregistroa", "hasi": "2026-11-05", "buka": "2026-11-06", "h": 3.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 3.5}, "egoera": "eginda", "azalpena": "Erabiltzaile horiei abisua modu seguruan (STARTTLS) bidali eta bidalketa bakoitza erregistroan gorde."},
      {"izena": "Errore-kudeaketa (try/except) eta logging gehitu", "hasi": "2026-11-06", "buka": "2026-11-06", "h": 1.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 1.5}, "egoera": "eginda", "azalpena": "Salbuespenak kudeatu script-a eten ez dadin, eta exekuzioaren gertaerak log fitxategian jaso."}
     ]
    },
    {
     "kodea": "HE",
     "izenburua": "Hacking etikoa",
     "atazak": [
      {"izena": "Auditoria-plana eta idatzizko baimena prestatu", "hasi": "2026-11-05", "buka": "2026-11-05", "h": 3, "kideak": ["Jehangir", "Amaia"], "hk": {"Jehangir": 1.5, "Amaia": 1.5}, "egoera": "eginda", "azalpena": "Auditoriaren irismena, mugak eta metodologia definitu, eta bezeroaren idatzizko baimena prestatu."},
      {"izena": "Zerbitzuen azterketa (Nmap, WhatWeb eta Gobuster)", "hasi": "2026-11-06", "buka": "2026-11-06", "h": 2, "kideak": ["Amaia"], "hk": {"Amaia": 2}, "egoera": "eginda", "azalpena": "Ataka eta zerbitzu irekiak Nmap bidez identifikatu, web-teknologiak WhatWeb-ekin detektatu eta direktorio ezkutuak Gobuster-ekin bilatu."},
      {"izena": "Web zerbitzariaren eta aplikazioaren konfigurazioaren azterketa (HTTP, HTTPS, segurtasun-goiburuak eta cookieak)", "hasi": "2026-11-06", "buka": "2026-11-07", "h": 1.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 1.5}, "egoera": "eginda", "azalpena": "HTTP/HTTPS konfigurazioa, segurtasun-goiburuak eta cookieen atributuak (Secure, HttpOnly, SameSite) egiaztatu."},
      {"izena": "Web aplikazioaren segurtasun-probak egitea (SQL Injection, XSS, autentifikazioa eta saioen kudeaketa)", "hasi": "2026-11-09", "buka": "2026-11-10", "h": 7.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 7.5}, "egoera": "eginda", "azalpena": "SQL injekzioa, XSS, autentifikazioa eta saioen kudeaketa probatu proba-ingurunean."},
      {"izena": "Emaitzak aztertzea eta dokumentatzea", "hasi": "2026-11-11", "buka": "2026-11-12", "h": 20, "kideak": ["Jehangir", "Uday", "Amaia"], "hk": {"Jehangir": 7.5, "Uday": 6.5, "Amaia": 6}, "egoera": "eginda", "azalpena": "Aurkikuntzak larritasunaren arabera sailkatu eta zuzenketa-neurriekin batera txostenean dokumentatu."}
     ]
    },
    {
     "kodea": "AAI",
     "izenburua": "Auzitegi-analisi informatikoa",
     "atazak": [
      {"izena": "Zaintza-katea (Chain of Custody): txantiloia definitu", "hasi": "2026-11-05", "buka": "2026-11-06", "h": 9.5, "kideak": ["Amaia", "Ayub"], "hk": {"Amaia": 3.5, "Ayub": 6}, "egoera": "eginda", "azalpena": "Ebidentzien zaintza-katearen txantiloia definitu: nork, noiz eta nola maneiatzen dituen."},
      {"izena": "Ebidentziak bildu modu seguruan (RAM, SHA-256 hash-ak)", "hasi": "2026-11-09", "buka": "2026-11-10", "h": 6.5, "kideak": ["Uday"], "hk": {"Uday": 6.5}, "egoera": "eginda", "azalpena": "RAM memoriaren irudia eskuratu eta osotasuna SHA-256 hash-ekin bermatu."},
      {"izena": "Analisia egin (Volatility) eta sare-kaptura (Wireshark)", "hasi": "2026-11-10", "buka": "2026-11-11", "h": 3.5, "kideak": ["Uday"], "hk": {"Uday": 3.5}, "egoera": "eginda", "azalpena": "Memoria-irudia Volatility-rekin aztertu eta sare-trafikoa Wireshark-ekin ikertu."},
      {"izena": "Ikerketaren dokumentazioa (CherryTree)", "hasi": "2026-11-11", "buka": "2026-11-12", "h": 6, "kideak": ["Amaia"], "hk": {"Amaia": 6}, "egoera": "eginda", "azalpena": "Ikerketa forentsearen oharrak eta aurkikuntzak CherryTree-n antolatu eta dokumentatu."}
     ]
    },
    {
     "kodea": "ZAA",
     "izenburua": "Zibersegurtasunaren arloko araudia",
     "atazak": [
      {"izena": "Araudi aplikagarriak aztertu (RGPD, LOPDGDD, ISO 27001, IEC 62443)", "hasi": "2026-10-28", "buka": "2026-10-30", "h": 26, "kideak": ["Jehangir", "Uday", "Amaia", "Ayub"], "hk": {"Jehangir": 7.5, "Uday": 4.5, "Amaia": 7, "Ayub": 7}, "egoera": "eginda", "azalpena": "Enpresari aplikatzen zaion araudia aztertu: datuen babesa, ISO/IEC 27001 eta industria-sistemetarako IEC 62443."},
      {"izena": "Datuak babesteko neurriak eta DPO rola zehaztu", "hasi": "2026-11-03", "buka": "2026-11-04", "h": 6, "kideak": ["Amaia"], "hk": {"Amaia": 6}, "egoera": "eginda", "azalpena": "Neurri tekniko eta antolakuntzakoak eta Datuak Babesteko Ordezkariaren (DPO) eginkizunak zehaztu."}
     ]
    },
    {
     "kodea": "ZG/SGSI",
     "izenburua": "Zibersegurtasun-gorabeherak eta SGSI",
     "atazak": [
      {"izena": "Arrisku-kudeaketa: aktiboak, mehatxuak eta arriskuen balorazioa (probabilitatea x eragina)", "hasi": "2026-10-29", "buka": "2026-10-31", "h": 11, "kideak": ["Uday", "Amaia", "Ayub"], "hk": {"Uday": 3, "Amaia": 4, "Ayub": 4}, "egoera": "eginda", "azalpena": "Aktiboak identifikatu, mehatxuak aztertu eta arriskua probabilitatea × eragina erabiliz baloratu."},
      {"izena": "SGSI eta gorabeheren erantzun-plana (NIST zikloa) antolatu", "hasi": "2026-11-03", "buka": "2026-11-05", "h": 13.5, "kideak": ["Uday", "Amaia"], "hk": {"Uday": 6, "Amaia": 7.5}, "egoera": "eginda", "azalpena": "SGSIa antolatu eta gorabeherei erantzuteko plana NIST zikloan oinarritu."},
      {"izena": "Komunikazio-plana osatu (barne/kanpo, AEPD 72 ordu)", "hasi": "2026-11-05", "buka": "2026-11-06", "h": 9.5, "kideak": ["Amaia", "Ayub"], "hk": {"Amaia": 3.5, "Ayub": 6}, "egoera": "eginda", "azalpena": "Barne- eta kanpo-komunikazioa definitu, AEPDri 72 orduko epean jakinarazteko prozedura barne."}
     ]
    },
    {
     "kodea": "AURK",
     "izenburua": "Entrega eta aurkezpena",
     "atazak": [
      {"izena": "1. atalaren entrega eta aurkezpena", "hasi": "2026-11-13", "buka": "2026-11-13", "h": 22, "kideak": ["Jehangir", "Uday", "Amaia", "Ayub"], "hk": {"Jehangir": 5, "Uday": 5, "Amaia": 6, "Ayub": 6}, "egoera": "eginda", "azalpena": "1. ataleko emaitza guztiak bildu, entregatu eta taldean aurkeztu.", "mugarria": true}
     ]
    }
   ]
  },
  {
   "id": "2.2",
   "izena": "2. atala",
   "azpititulua": "IT/OT, web segurua eta monitorizazioa",
   "helburua": "Monitorizazioa (Wazuh SIEM, gutxienez 5 iturri) gehitu, konektibitate-probak eta konfigurazioen kopiak bertsionatu, ingurune industriala (PLC + HMI) segmentatu eta modu seguruan atzitu, PHP salerosketa-webgune segurua eta mugikor-aplikazioa garatu eta hedatu, auditoria (pasahitzak, eskalada, mugikorra) eta auzitegi-analisia (diskoa, mugikorra, cloud-a) osatu, eta compliance eredua eta SIEM bidezko gorabeheren detekzioa eta alertak landu.",
   "hasiera": "2026-12-03",
   "amaiera": "2026-12-16",
   "blokeak": [
    {
     "kodea": "SSG",
     "izenburua": "Sareak eta sistemak gotortzea — SIEM, probak eta segurtasun-kopiak",
     "atazak": [
      {"izena": "Wazuh SIEM instalatu eta gutxienez 5 iturritako informazioa jaso", "hasi": "2026-12-03", "buka": "2026-12-04", "h": 9, "kideak": ["Uday", "Ayub"], "hk": {"Uday": 4, "Ayub": 5}, "egoera": "egiteke", "azalpena": "Wazuh ondo hedatu eta gutxienez 5 iturri lotu (adib. pfSense, Mikrotik, Active Directory, web-zerbitzaria eta Proxmox), agente edo syslog bidez, eta datuak iristen direla egiaztatu. SSG 7 · %10,5."},
      {"izena": "Konektibitate probak definitu eta pasatu", "hasi": "2026-12-09", "buka": "2026-12-11", "h": 7, "kideak": ["Uday", "Jehangir", "Amaia"], "hk": {"Uday": 2, "Jehangir": 2.5, "Amaia": 2.5}, "egoera": "egiteke", "azalpena": "Espero diren arau guztiak jasotzen dituen konektibitate-proba definitu (baimendutako eta debekatutako bideak), pasatu eta emaitzak dokumentatu, faltan kasurik utzi gabe. SSG 8 · %3."},
      {"izena": "Gailuen konfigurazioen segurtasun-kopiak bertsio-kontrolarekin", "hasi": "2026-12-09", "buka": "2026-12-10", "h": 3, "kideak": ["Uday", "Jehangir"], "hk": {"Uday": 1.5, "Jehangir": 1.5}, "egoera": "egiteke", "azalpena": "Gailu guztien konfigurazioen kopiak bertsio-kontrol batekin gorde (adib. Git), prozedura dokumentatu eta hobekuntzak proposatu. SSG 9 · %6."}
     ]
    },
    {
     "kodea": "SSG",
     "izenburua": "IT/OT integrazioa eta segurtasun industriala",
     "atazak": [
      {"izena": "IDMZ diseinatu eta IT/OT segmentazioa (Purdue eredua) ezarri", "hasi": "2026-12-03", "buka": "2026-12-04", "h": 8.5, "kideak": ["Uday", "Ayub"], "hk": {"Uday": 3.5, "Ayub": 5}, "egoera": "egiteke", "azalpena": "IT eta OT sareen artean IDMZ eremua diseinatu eta segmentazioa Purdue ereduaren mailen arabera ezarri, OT gailuetarako sarbide segururako oinarria."},
      {"izena": "PLCa konfiguratu eta programatu, HMI-ra Modbus bidez komunikatuta", "hasi": "2026-12-09", "buka": "2026-12-11", "h": 8, "kideak": ["Uday", "Amaia", "Ayub"], "hk": {"Uday": 2, "Amaia": 2.5, "Ayub": 3.5}, "egoera": "egiteke", "azalpena": "PLCa (OpenPLC) instalatu, eskatutako funtzionalitatea programatu, faktorian behar diren aldaketak simulatu eta HMI-rako (FUXA SCADA) komunikazioa Modbus bidez bermatu. SSG 10 · %3."},
      {"izena": "PLC gailuetara kanpotik modu seguruan konektatu (Node-RED)", "hasi": "2026-12-09", "buka": "2026-12-11", "h": 8, "kideak": ["Uday", "Jehangir", "Ayub"], "hk": {"Uday": 2, "Jehangir": 2.5, "Ayub": 3.5}, "egoera": "egiteke", "azalpena": "Node-RED instalatu eta konfiguratu, kanpotik PLCrako konexioa lortu eta suhesian arau egokiak sortu, konexioa modu seguruan egin dadin. SSG 10 · %3."},
      {"izena": "OT aldeari erasoak simulatu eta dokumentatu", "hasi": "2026-12-11", "buka": "2026-12-14", "h": 4, "kideak": ["Uday", "Amaia"], "hk": {"Uday": 2, "Amaia": 2}, "egoera": "egiteke", "azalpena": "OT aldearen aurkako erasoak simulatu, arrakasta lortu eta dokumentatu, eta erasoak ekiditeko OT aldean egin beharreko aldaketak proposatu. SSG 10 · %3."},
       {"izena": "OT honeypot-a (Conpot) eta Modbus arauak IPS-an konfiguratu", "hasi": "2026-12-09", "buka": "2026-12-10", "h": 4, "kideak": ["Uday", "Ayub"], "hk": {"Uday": 1.5, "Ayub": 2.5}, "egoera": "egiteke", "azalpena": "OT sarean Conpot honeypot-a hedatu eta IPS-an Modbus trafikorako arauak konfiguratu, OT aldearen aurkako erasoak detektatzeko."}
     ]
    },
     {
      "kodea": "SSG",
      "izenburua": "Sareak eta sistemak gotortzea — sarbide segurua, pasahitzak eta VPN",
      "atazak": [
       {"izena": "Pasahitz-kudeatzailea ezarri eta pasahitz-politika idatzi", "hasi": "2026-12-04", "buka": "2026-12-04", "h": 1, "kideak": ["Uday"], "hk": {"Uday": 1}, "egoera": "egiteke", "azalpena": "Taldekide guztiek beren ekipotik erabil dezaketen pasahitz-kudeatzaile segurua ezarri, eta pasahitz-politika osoa idatzi (konplexutasuna, aldatzeko epea...). SSG 4 · %5."},
       {"izena": "P2B VPN-a (OpenVPN), politikak eta Zero Trust egiaztatu", "hasi": "2026-12-10", "buka": "2026-12-11", "h": 3.5, "kideak": ["Uday", "Ayub"], "hk": {"Uday": 1, "Ayub": 2.5}, "egoera": "egiteke", "azalpena": "OpenVPN bidezko bezero-egoitza VPN-a funtzionatzen utzi, eskatutako politikak konfiguratu eta irekita egon behar ez den atakarik edo biderik ez dagoela egiaztatu. SSG 6 · %3,75."},
       {"izena": "Honeynet / honeypot-a (T-Pot) jarri eta probatu", "hasi": "2026-12-11", "buka": "2026-12-11", "h": 0.5, "kideak": ["Uday"], "hk": {"Uday": 0.5}, "egoera": "egiteke", "azalpena": "T-Pot honeynet-a hedatu, erasoak erakartzen dituela probatu eta jasotako datuak aztertu."}
      ]
     },
    {
     "kodea": "ESJ",
     "izenburua": "Ekoizpen seguruan jartzea — PHP salerosketa-webgunea",
     "atazak": [
      {"izena": "Datu-basearen egitura diseinatu (erabiltzaileak, produktuak, kategoriak, eskaerak, ordainketak)", "hasi": "2026-12-03", "buka": "2026-12-04", "h": 7.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 7.5}, "egoera": "egiteke", "azalpena": "Datu-basearen eredua diseinatu: erabiltzaileak, produktuak, kategoriak, eskaerak eta ordainketak."},
       {"izena": "Bertsio-kontrola: GitHub errepositorioa, branch-ak (main, develop, feature) eta pull request-ak", "hasi": "2026-12-09", "buka": "2026-12-09", "h": 0.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 0.5}, "egoera": "eginda", "azalpena": "Webgunearen aldaketak Git eta GitHub bidez kudeatu: main, develop eta feature/ci-cd branch-ak, feature-tik develop-era eta main-era --no-ff merge-ak, #1 pull request-a eta sekretuak (.env, ziurtagiriak) .gitignore bidez kanpoan. ESJ 8 · %1,25."},
      {"izena": "PHP + MariaDB salerosketa-webgunea garatu (katalogoa, saskia, eskaerak)", "hasi": "2026-12-04", "buka": "2026-12-15", "h": 17, "kideak": ["Jehangir", "Uday"], "hk": {"Jehangir": 7, "Uday": 10}, "egoera": "egiteke", "azalpena": "Salerosketa-webgunea garatu: produktu-katalogoa, erosketa-saskia eta eskaeren kudeaketa."},
      {"izena": "Rolak eta baimenak garatu (bezeroa, banatzailea, admin)", "hasi": "2026-12-09", "buka": "2026-12-10", "h": 1.5, "kideak": ["Uday"], "hk": {"Uday": 1.5}, "egoera": "egiteke", "azalpena": "Erabiltzaile-rolak (bezeroa, banatzailea, admin) eta bakoitzaren baimenak inplementatu."},
      {"izena": "Segurtasun-kontrolak ezarri: PDO prepared statements, Argon2id, CSRF, XSS babesa eta saioen kudeaketa", "hasi": "2026-12-11", "buka": "2026-12-11", "h": 1, "kideak": ["Jehangir"], "hk": {"Jehangir": 1}, "egoera": "egiteke", "azalpena": "Kontsulta prestatuak (PDO), pasahitzen hash-a Argon2id-ekin eta CSRF eta XSS erasoen aurkako babesa ezarri. Saioak kasu guztietan babestu (cookie seguruak, saio-IDa berritu, iraungitzea). ESJ 6 · %10."},
      {"izena": "CI/CD pipeline-a GitHub Actions-ekin sortu (PHPStan, PHPUnit, kontenedoreen probak eta paketea)", "hasi": "2026-12-09", "buka": "2026-12-09", "h": 0.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 0.5}, "egoera": "eginda", "azalpena": "GitHub Actions-en hiru job katean: kalitatea eta 23 proba unitario (PHP 8.3 eta 8.4, composer audit, PHPStan, PHPUnit), kontenedoreak eraiki eta 45 integrazio-proba, eta main-en hedatzeko paketea. ESJ 8 · %1,25."},
       {"izena": "Mugikor-aplikazioa: baimenak eta datuen biltegiratze segurua", "hasi": "2026-12-09", "buka": "2026-12-15", "h": 10.5, "kideak": ["Jehangir", "Amaia"], "hk": {"Jehangir": 4.5, "Amaia": 6}, "egoera": "egiteke", "azalpena": "Android aplikazioak behar dituen baimenak aztertu, erabaki eta inplementatu, eta datuak modu seguruan biltegiratzen direla bermatu (Keystore, datu enkriptatuak), probekin. ESJ 7 · %30."},
       {"izena": "Eraso-bektoreak, arriskuak eta ahulezien zerrenda dokumentatu", "hasi": "2026-12-09", "buka": "2026-12-10", "h": 2, "kideak": ["Amaia"], "hk": {"Amaia": 2}, "egoera": "egiteke", "azalpena": "Aplikazioen segurtasun-maila zehaztu, eraso-bektore ohikoenak eta haien arriskuak identifikatu, eta ahulezien zerrenda osoa eta azaldua egin. ESJ 4 · ESJ 5."},
       {"izena": "Webgunea eta zerbitzuak Docker kontenedoreetan hedatu", "hasi": "2026-12-09", "buka": "2026-12-09", "h": 0.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 0.5}, "egoera": "eginda", "azalpena": "Webgunea eta zerbitzuak hiru kontenedoretan hedatu Docker Compose bidez (nginx, PHP + Apache eta MariaDB): healthcheck-ak eta abiarazte-ordena, TLS ziurtagiria automatikoki eta db eta web sare barnean isolatuta. ESJ 8 · %1,25."}
     ]
    },
     {
      "kodea": "OF",
      "izenburua": "Programazioa — Python automatizazioa",
      "atazak": [
       {"izena": "Script-aren exekuzio automatikoa (cron) eta maiztasuna arrazoitu", "hasi": "2026-12-09", "buka": "2026-12-09", "h": 1, "kideak": ["Ayub"], "hk": {"Ayub": 1}, "egoera": "egiteke", "azalpena": "1. ataleko Python script-a automatikoki exekutatzeko programatu, eta noiz eta zenbatero exekutatzen den arrazoitu. OF 4 · %2."}
      ]
     },
     {
      "kodea": "HE",
      "izenburua": "Hacking etikoa — pasahitzak, eskalada eta mugikorra",
      "atazak": [
       {"izena": "Baimendutako proba-ingurunean pasahitz bidezko erasoa egin eta dokumentatu", "hasi": "2026-12-10", "buka": "2026-12-11", "h": 2.5, "kideak": ["Ayub"], "hk": {"Ayub": 2.5}, "egoera": "egiteke", "azalpena": "Hiztegi egoki batekin (Hydra / John the Ripper) pasahitz-eraso bat egin, eta baliabideak eta pausoak zehatz dokumentatu. HE 4 · %7,5."},
       {"izena": "Proba-ingurunean pribilegioen eskalada egin eta dokumentatu", "hasi": "2026-12-11", "buka": "2026-12-14", "h": 2, "kideak": ["Uday"], "hk": {"Uday": 2}, "egoera": "egiteke", "azalpena": "Ahultasun egoki bat erabiliz pribilegioen eskalada lortu, eta erasoa errepikatzeko adina informazioz dokumentatu. HE 5 · %4,5."},
       {"izena": "Webguneko baimenik gabeko datuetarako sarbidea aztertu eta dokumentatu", "hasi": "2026-12-11", "buka": "2026-12-14", "h": 2, "kideak": ["Jehangir"], "hk": {"Jehangir": 2}, "egoera": "egiteke", "azalpena": "Baimendu gabeko datuetara sarbidea ematen duen ahultasuna aurkitu eta erabili, eta erasoa errepikatzeko adina informazioz dokumentatu. HE 5 · %4,5."},
       {"izena": "Mugikorreko aplikazioaren ahultasunak ADB eta Drozer bidez aztertu", "hasi": "2026-12-14", "buka": "2026-12-15", "h": 3, "kideak": ["Amaia"], "hk": {"Amaia": 3}, "egoera": "egiteke", "azalpena": "Bezero aldeko aplikazioa adb eta drozer bidez aztertu eta osagai motaren arabera dokumentatu, konpontzeko gomendioekin. HE 6 · %12."},
       {"izena": "Aurkitutako ahultasunak dokumentatu eta konponbideak proposatu", "hasi": "2026-12-15", "buka": "2026-12-15", "h": 1.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 1.5}, "egoera": "egiteke", "azalpena": "2. ataleko proba guztietan aurkitutako ahultasunak larritasunaren arabera sailkatu, ondorioak azaldu eta epe motz, ertain eta luzerako konponbideak proposatu. HE 3 · %9."}
      ]
     },
     {
      "kodea": "AAI",
      "izenburua": "Auzitegi-analisi informatikoa — diskoa, mugikorra eta cloud-a",
      "atazak": [
       {"izena": "Disko-analisia (Autopsy) eta sare-kaptura NetworkMiner-ekin", "hasi": "2026-12-04", "buka": "2026-12-09", "h": 3.5, "kideak": ["Ayub"], "hk": {"Ayub": 3.5}, "egoera": "egiteke", "azalpena": "Diskoa aztertu: erregistroa, cookieak, prefetch, ezabatutakoak, erabiltzailearen karpetak eta luzapen okerrak; sare-kaptura NetworkMiner-ekin osatu. AAI 2 · %15,75."},
       {"izena": "Gailu mugikorraren auzitegi-analisia, zaintza-katearekin", "hasi": "2026-12-09", "buka": "2026-12-10", "h": 2, "kideak": ["Amaia"], "hk": {"Amaia": 2}, "egoera": "egiteke", "azalpena": "Gailu mugikorraren datuak zaintza-katea gordez eskuratu eta aztertu, metodologia jarraituz, eta diskoa bezala ere aztertu. AAI 3 · %10."},
       {"izena": "Cloud-eko auzitegi-analisia, zaintza-katearekin", "hasi": "2026-12-10", "buka": "2026-12-11", "h": 3, "kideak": ["Jehangir", "Amaia"], "hk": {"Jehangir": 1.5, "Amaia": 1.5}, "egoera": "egiteke", "azalpena": "Cloud-eko PC baten analisia egin faseak beteta eta zaintza-katea dokumentatuta, diskoaren analisiaren pausoak ere jarraituz. AAI 4 · %20."},
       {"izena": "Peritu-txostena: tekniko eta exekutiboa, eranskinekin", "hasi": "2026-12-14", "buka": "2026-12-15", "h": 2.5, "kideak": ["Jehangir"], "hk": {"Jehangir": 2.5}, "egoera": "egiteke", "azalpena": "Txosten tekniko eta exekutiboa idatzi: helburua eta justifikazioa, aplikazio-eremua, ondorio arrazoituak eta eskuratze/gordetze faseetako eranskinak. AAI 6 · %7."}
      ]
     },
    {
     "kodea": "ZAA",
     "izenburua": "Zibersegurtasunaren arloko araudia",
     "atazak": [
      {"izena": "Erantzukizun penaleko eredua definitu (UNE 19601 / ISO 37001)", "hasi": "2026-12-09", "buka": "2026-12-10", "h": 2, "kideak": ["Amaia"], "hk": {"Amaia": 2}, "egoera": "egiteke", "azalpena": "Erantzukizun penala prebenitzeko eredua (compliance) definitu, UNE 19601 eta ISO 37001 arauetan oinarrituta."},
       {"izena": "Erakundeari aplikagarriak diren legeak, arauak eta estandarrak identifikatu", "hasi": "2026-12-10", "buka": "2026-12-11", "h": 1.5, "kideak": ["Amaia"], "hk": {"Amaia": 1.5}, "egoera": "egiteke", "azalpena": "Erantzukizun penalari eta compliance-ari dagozkion lege, arau eta estandar aplikagarriak modu zehatzean identifikatu. ZAA 3 · %5."},
       {"izena": "Legeak eta arauak betetzeko segurtasun-plana garatu", "hasi": "2026-12-11", "buka": "2026-12-14", "h": 2, "kideak": ["Amaia"], "hk": {"Amaia": 2}, "egoera": "egiteke", "azalpena": "Lege eta arauen betetzea bermatzen duen segurtasun-plan zehatza eta garatua idatzi. ZAA 3 · %5."},
       {"izena": "Araudia betetzeko prozedurak definitu eta dokumentatu", "hasi": "2026-12-14", "buka": "2026-12-15", "h": 3, "kideak": ["Amaia"], "hk": {"Amaia": 3}, "egoera": "egiteke", "azalpena": "Lege eta arauak betetzeko prozedura multzoa modu zehatzean definitu eta dokumentatu. ZAA 3 · %5."}
     ]
    },
    {
     "kodea": "ZG/SGSI",
     "izenburua": "Zibersegurtasun-gorabeherak eta SGSI",
     "atazak": [
      {"izena": "Wazuh-en alerta automatikoak sortu eta gertakariak sailkatu", "hasi": "2026-12-11", "buka": "2026-12-11", "h": 1.5, "kideak": ["Uday", "Ayub"], "hk": {"Uday": 0.5, "Ayub": 1}, "egoera": "egiteke", "azalpena": "Iturri ezberdinetako gertakariak Wazuh-en sailkatu eta grafikoki erakutsi, eta alerta automatiko bat baino gehiago sortu, pentestingeko emaitzekin eta gerta daitezkeen erasoekin lotuta. ZG 2 · ZG 3."}
     ]
    },
    {
     "kodea": "AURK",
     "izenburua": "Entrega eta aurkezpena",
     "atazak": [
      {"izena": "2. atalaren entrega eta aurkezpena", "hasi": "2026-12-16", "buka": "2026-12-16", "h": 22, "kideak": ["Jehangir", "Uday", "Amaia", "Ayub"], "hk": {"Jehangir": 5, "Uday": 5, "Amaia": 6, "Ayub": 6}, "egoera": "egiteke", "azalpena": "2. ataleko emaitza guztiak bildu, entregatu eta taldean aurkeztu.", "mugarria": true}
     ]
    }
   ]
  }
 ]
};

// ---------- Dokumentuak ----------
// kodea: moduluaren kodea · atala: zein ataletan entregatu zen (2.1 edo 2.2) · fitxategia: docs/ karpetarekiko bidea · aurkibidea: dokumentuaren atal nagusiak
window.PLAN.dokumentuak = [
 {"kodea": "SSG", "atala": "2.1", "izenburua": "Sistemak eta sareak — instalazioaren eta konfigurazioaren memoria", "azalpena": "Sarearen eta sistemen instalazio-memoria osoa: Proxmox VE, VLANak, pfSense, Active Directory eta GPOak, DNS/DHCP, Wi-Fia, PKIa, VPNak, Wazuh eta segurtasun-kopiak.", "fitxategia": "dokumentuak/SSG/Zubizarreta_Gailetak_sarea_dokumentazioa.pdf", "kb": 1800, "aurkibidea": ["Instalatutakoaren laburpena", "1. Sistemen eta sareen instalazioa", "2. Sarearen eta zerbitzuen antolaketa", "3. Arkitektura orokorra eta konfiantza-eremuak", "4. Aktiboen inbentarioa eta IP helbideratzea", "5. Proxmox VE eta sare birtuala", "6. Switching-a, LACP eta VLANak", "7. pfSense: interfazeak, iragazketa eta NAT", "8. Active Directory: identitatea eta baimenak", "9. GPOak: banakako konfigurazioa", "10. DNS eta DHCP: sare bakoitzeko konfigurazioa", "11. UniFi Wi-Fia eta NPS autentifikazioa", "12. SMB bidez partekatutako baliabideak", "13. PKIa eta ziurtagiri digitalak", "14. CRLren argitalpena eta errebokazioa", "15. IPsec eta OpenVPN VPNak", "16. Enpresako aplikazioak eta Cloud Web", "17. Wazuh eta gertaera-erregistroak", "18. Gogortzea eta administrazio-segurtasuna", "19. Segurtasun-kopiak eta berreskuratzea", "20. Instalazioaren laburpena", "21. Erreferentzia-taulak", "A eranskina. Baimendutako komunikazioak", "B eranskina. DHCP esparruak", "C eranskina. Siglak eta osagaiak", "D eranskina. Iragazketa-, NAT- eta VPN-arau xehatuak"]},
{"kodea": "SSG", "atala": "2.2", "izenburua": "Sistemak eta sareak — instalazioaren memoria (TI/OT edizio eguneratua, v2)", "azalpena": "2026-12-16ko memoria eguneratua: aurreko TI instalazioa gehi TI/OT hedapena (Purdue eredua eta IDMZ, pfSense TI/OT, Guacamole bastioia LDAPS/MFArekin, MQTT eta syslog segurua, Wazuh, Splunk, Snort eta Nagios, DNS/NTP/HTTPS) eta itxierako egoera.", "fitxategia": "dokumentuak/SSG/Zubizarreta_Gailetak_sarea_dokumentazioa_2026-12-16_v2.pdf", "kb": 3367, "aurkibidea": ["Instalatutakoaren laburpena", "1. Sistemen eta sareen instalazioa", "2. Sarearen eta zerbitzuen antolaketa", "3. Arkitektura eta konfiantza-eremuak", "4. Aktiboen inbentarioa eta IPak", "5. Proxmox VE eta sare birtuala", "6. Switching-a, LACP eta VLANak", "7. pfSense: interfazeak, iragazketa, NAT", "8. Active Directory eta baimenak", "9. GPOak: konfigurazioa", "10. DNS eta DHCP", "11. UniFi Wi-Fia eta NPS", "12. SMB baliabideak", "13. PKIa eta ziurtagiriak", "14. CRLa eta errebokazioa", "15. IPsec eta OpenVPN", "16. Aplikazioak eta Cloud Web", "17. Wazuh eta erregistroak", "18. Gogortzea eta administrazioa", "19. Kopiak eta berreskuratzea", "20. Instalazioaren laburpena", "21. Erreferentzia-taulak", "22. Abenduko eguneraketa", "23. TI/OT arkitektura eta Purdue", "24. Aktibo berriak eta pfSense OT", "25. Suebakien politika eta komunikazioak", "26. IDMZ: bastioia eta identitatea", "27. MQTT, Node-RED eta syslog", "28. DNS, NTP eta ibilbideak", "29. Wazuh, Splunk eta Nagios", "30. Snort IDS TI/OT", "31. Nagios eta RAM neurketa", "32. HTTPS eta ziurtagiriak", "33. CookieFactory, kopiak eta Git", "34. Itxiera, ebidentziak eta geroratzeak", "A eranskina. Baimendutako komunikazioak", "B eranskina. DHCP esparruak", "C eranskina. Siglak eta osagaiak", "D eranskina. Iragazketa, NAT eta VPN"]},
{"kodea": "SSG", "atala": "2.2", "izenburua": "Zubizarreta Planta: OT zibersegurtasun-proba (OT-INC-02)", "azalpena": "HMI/SCADA telemetriaren osotasuna eta prozesu termikoaren desbideratzea L02 linean: A/B saiakuntza sintetikoa (602 lagin, SHA256), B konfigurazioan detekzioa 22 s-an, F01–F08 neurri zuzentzaileak, berreskuratzea eta itxiera-akta.", "fitxategia": "dokumentuak/SSG/Zubizarreta_Planta_OT_INC_02.pdf", "kb": 748, "aurkibidea": ["35.1. Helburua eta gertakariaren jatorria", "35.2. Irismena eta onarpen-irizpideak", "35.3. Azpiegitura eta prestaketa", "35.4. A/B saiakuntzaren exekuzioa", "35.5. A proba: akatsaren behaketa", "35.6. Akatsak eta neurri zuzentzaileak", "35.7. Detekzioa, berreskuratzea eta itxiera"]},
 {"kodea": "ESJ", "atala": "2.1", "izenburua": "Webgunearen segurtasun-auditoria eta zuzenketak (laburpena)", "azalpena": "Webgunean aurkitutako ahuleziak, haien arriskuak eta egindako zuzenketa nagusiak, laburtuta.", "fitxategia": "dokumentuak/ESJ/erronka2_web___Akatsen_txostena_laburtua.pdf", "kb": 272, "aurkibidea": ["1. Sarrera", "2. Laburpena", "3. Segurtasun-maila, eraso-bektoreak eta arriskuak (ESJ 4)", "4. Ahulezien zerrenda (ESJ 5)", "5. Zuzenketa nagusiak (ESJ 6)", "6. Web-zerbitzariaren konfigurazioa", "7. Ondorioa"]},
 {"kodea": "ESJ", "atala": "2.2", "izenburua": "Hedapen segurua: kontenedoreak, bertsio-kontrola eta CI/CD (ESJ 8)", "azalpena": "erronka2_web Docker Compose bidez hedatzea (nginx, PHP eta MariaDB, TLSarekin), Git bidezko bertsio-kontrola eta GitHub Actions-eko CI/CD pipeline-a (PHPUnit, PHPStan eta ShellCheck).", "fitxategia": "dokumentuak/ESJ/erronka2_web___Hedapen_segurua_ESJ_8.pdf", "kb": 494, "aurkibidea": ["1. Sarrera", "2. Hasierako egoera", "3. Kontenedoreen bidezko hedapena", "4. Bertsio-kontrola", "5. CI/CD pipeline-a (H-06)", "6. Instalazio- eta erabilera-gida", "7. Ebaluazio-irizpideen betetzea", "8. Ondorioak", "A eranskina. Sortutako eta aldatutako fitxategiak"]},
 {"kodea": "ESJ", "atala": "2.2", "izenburua": "DVBA eta vulnerable-django: segurtasun-auditoria eta zuzenketak", "azalpena": "Damn Vulnerable Bank (Android + Node.js) eta vulnerable-django aplikazioen auditoria: 36 aurkikuntza (6 kritiko), zuzenketak eta haien egiaztapena.", "fitxategia": "dokumentuak/ESJ/Segurtasun-auditoria_DVBA_eta_vulnerable-django.pdf", "kb": 841, "aurkibidea": ["1. Laburpen exekutiboa", "2. Esparrua eta metodologia", "3. Bi aplikazioen arteko patroi komunak", "4. Damn Vulnerable Bank: aurkikuntzak", "5. Damn Vulnerable Bank: zuzenketen egiaztapena", "6. vulnerable-django: aurkikuntzak", "7. vulnerable-django: HTTPS ezarpenak eta cookieak", "8. vulnerable-django: ebidentziak", "9. Kontrol-zerrenda eta hurrengo urratsak"]},
 {"kodea": "OF", "atala": "2.1", "izenburua": "Python automatizazioa — dokumentazioa", "azalpena": "Profileko irudirik ez duten erabiltzaileak datu-basean bilatu eta haiei emaila bidaltzen dien programaren azalpena.", "fitxategia": "dokumentuak/OF/Python_automatizazioa___Dokumentazioa.pdf", "kb": 271, "aurkibidea": ["1. Zer egiten du programak?", "2. Osagaiak eta nola lotzen diren", "3. Kodea lerroz lerro", "4. Datu-basea eta irizpidea", "5. Nola exekutatu", "6. Erabaki teknikoak eta zergatik", "7. Mugak eta hobekuntzak", "8. Irakaslearen galdera posibleak eta erantzunak", "9. Arazoak konpontzen"]},
 {"kodea": "HE", "atala": "2.1", "izenburua": "Auditoria-plana eta idatzizko baimena", "azalpena": "Auditoriaren irismena, mugak, faseak, tresnak eta bezeroaren idatzizko baimena.", "fitxategia": "dokumentuak/HE/Auditoria_plana_eta_idatzizko_baimena_Zubizarreta_Gailetak.pdf", "kb": 90, "aurkibidea": ["1. Dokumentuaren helburua", "2. Irismena eta mugak", "3. Auditoria-faseak eta lan-plangintza", "4. Erabiliko diren tresnak", "5. Lan-prozedura eta segurtasun-neurriak", "6. Aurreikusitako entregagaiak", "7. Idatzizko baimena"]},
 {"kodea": "HE", "atala": "2.1", "izenburua": "Pentesting txostena", "azalpena": "Web-aplikazioaren aurkako proba ez-suntsitzaileak: enumerazioa, goiburuak, SQLi eta XSS, eta hobekuntza-proposamenak.", "fitxategia": "dokumentuak/HE/Pentesting_txostena_Zubizarreta_Gailetak.pdf", "kb": 636, "aurkibidea": ["1. Laburpena", "2. Irismena eta metodologia", "3. Ingurunearen ezagutza eta enumerazioa", "4. HTTP, HTTPS eta segurtasun-goiburuak", "5. SQL Injection (SQLi)", "6. Cross-Site Scripting (XSS)", "7. Aurkikuntzen laburpena", "8. Hobekuntza-proposamenak", "9. Ondorioa"]},
 {"kodea": "HE", "atala": "2.2", "izenburua": "MSTG-Android-Kotlin: pentesting txosten teknikoa", "azalpena": "Android aplikazioaren ebaluazioa ADB eta Drozer-ekin: Activities, Broadcast Receivers, Content Providers, SharedPreferences, WebView eta root detekzioa.", "fitxategia": "dokumentuak/HE/MSTG_Android_Kotlin_Pentesting.pdf", "kb": 420, "aurkibidea": ["1. Laburpen exekutiboa", "2. Irismena, tresnak eta metodologia", "3. Activities — kanpoko sarbidea", "4. Broadcast Receivers — mezuen harrera", "5. Content Providers — datuen sarbidea", "6. SharedPreferences — biltegiratze lokala", "7. WebView — JavaScript exekuzioa", "8. Root Detection — gailuaren osotasuna", "9. Aurkikuntzen laburpena eta lehentasunak", "10. Ondorioak", "11. Ebidentziak eta azterketaren mugak"]},
 {"kodea": "HE", "atala": "2.2", "izenburua": "Pasahitz erasoa eta MITM erasoa", "azalpena": "WiFi sarearen pasahitzaren sendotasuna (WPA2 handshake-a eta hiztegi-erasoa) eta ARP spoofing bidezko MITM erasoa, Wireshark-eko analisiarekin.", "fitxategia": "dokumentuak/HE/Pasahitz_erasoa_eta_MITM.pdf", "kb": 1491, "aurkibidea": ["1. Pasahitz erasoa", "2. MITM erasoa", "3. Wireshark bidezko trafikoaren analisia", "4. Web zerbitzariaren identifikazioa", "5. Ondorioak eta segurtasun-neurriak"]},
 {"kodea": "AAI", "atala": "2.1", "izenburua": "Sareko analisi forentsearen txostena", "azalpena": "Web-zerbitzariaren aurkako trafikoaren azterketa: enumerazioa, autentifikazio-saiakerak eta aurkikuntzak.", "fitxategia": "dokumentuak/AAI/Sareko_analisi_forentsearen_txostena.pdf", "kb": 213, "aurkibidea": ["1. Laburpena", "2. Metodologia", "3. Analisiaren topologia", "4. Froga-inbentarioa", "5. WAN eta LAN trafikoaren azterketa", "6. HTTP ezagutza eta enumerazioa", "7. Autentifikazio-saiakerak", "8. Ataken azterketak eta suebakia", "9. Aurkikuntzak", "10. Ondorioa"]},
 {"kodea": "AAI", "atala": "2.1", "izenburua": "Froga digitalen zaintza-katea", "azalpena": "Kasuko ebidentzien zaintza-katea beteta: deskribapena, aldaketak, ekintzak eta hash-ak.", "fitxategia": "dokumentuak/AAI/Froga_digitalen_zaintza-katea.pdf", "kb": 102, "aurkibidea": ["1. Kasuaren datuak", "2. Frogaren deskribapena", "3. Zaintza-aldaketak (pertsona batetik bestera igarotzea)", "4. Ekintzen erregistroa (ebidentziaren manipulazioak)", "5. Osotasun-egiaztapena (hash-ak)", "6. Oharrak eta behaketak", "7. Itxiera"]},
 {"kodea": "AAI", "atala": "2.1", "izenburua": "Froga digitalen zaintza-katea (txantiloia)", "azalpena": "Zaintza-katea betetzeko txantiloi hutsa.", "fitxategia": "dokumentuak/AAI/Froga_digitalen_zaintza-katea_txantiloia.pdf", "kb": 85, "aurkibidea": ["1. Kasuaren datuak", "2. Frogaren deskribapena", "3. Zaintza-aldaketak (pertsona batetik bestera igarotzea)", "4. Ekintzen erregistroa (ebidentziaren manipulazioak)", "5. Osotasun-egiaztapena (hash-ak)", "6. Oharrak eta behaketak", "7. Itxiera"]},
 {"kodea": "AAI", "atala": "2.1", "izenburua": "ZGLO001 ordenagailuaren analisia (CherryTree)", "azalpena": "Erabiltzaileen ZGLO001 ordenagailuaren memoria-analisia Volatility 3-rekin: zaintza-katea, memoria eskuratzea, osotasuna eta DeviceAgent.exe prozesu susmagarria.", "fitxategia": "dokumentuak/AAI/ZGLO001_analisia.pdf", "kb": 1176, "aurkibidea": ["Erabiltzaileen ZGLO001 ordenagailuaren analisia", "Katearen zaintza", "Memoria eskuratzea", "Analisi ingurunea", "Osotasunaren egiaztapena", "Sistemaren identifikazioa", "Prozesuen analisia", "Prozesu susmagarria", "Analisiaren emaitza", "Ondorioak", "Volatility komandoak"]},
 {"kodea": "AAI", "atala": "2.2", "izenburua": "Auzitegi-analisiaren txosten teknikoa", "azalpena": "ZGLO001 (RAM memoria), sareko trafikoa eta SENSEI (diskoa eta Cloud) kasuen analisi forentsea: metodologia, ebidentziak, denbora-lerroak eta irizpen teknikoa.", "fitxategia": "dokumentuak/AAI/Txosten_teknikoa_Zubizarreta_Gailetak.pdf", "kb": 1347, "aurkibidea": ["1. Identifikazio-informazioa", "2. Adierazpenak", "3. Informazio deskribatzailea eta gertakarien aurrekariak", "4. Helburua, justifikazioa eta aplikazio-eremua", "5. Datuen bilketa eta ebidentzien deskribapena", "6. Arauak, metodologia eta terminologia", "7. Analisiaren lan-ingurunea, mugak eta zaintza-katea", "8. Ebidentzien analisia", "9. Emaitzak, denbora-lerroak, ondorioak eta gomendioak", "10. Eranskinak"]},
 {"kodea": "AAI", "atala": "2.2", "izenburua": "Txosten exekutiboa", "azalpena": "Zuzendaritzarako laburpena: aurkikuntza nagusiak, enpresarentzako arriskuak eta gomendioak lehentasunaren arabera.", "fitxategia": "dokumentuak/AAI/Txosten_exekutiboa_Zubizarreta_Gailetak.pdf", "kb": 57, "aurkibidea": ["1. Helburua eta justifikazioa", "2. Aplikazio-eremua", "3. Aurkikuntza nagusiak", "4. Enpresarentzako arriskuak", "5. Gomendioak eta lehentasunak", "6. Ondorioak eta justifikazioa", "7. Dokumentazio osagarria"]},
 {"kodea": "AAI", "atala": "2.2", "izenburua": "SENSEI — froga digitalen zaintza-katea", "azalpena": "SENSEI ordenagailuaren disko-irudiaren (DFIR-2026-02) zaintza-katea: aldaketak, ekintzen erregistroa eta SHA-256 / SHA-512 hash-ak.", "fitxategia": "dokumentuak/AAI/SENSEI_zaintza-katea.pdf", "kb": 113, "aurkibidea": ["1. Kasuaren datuak", "2. Frogaren deskribapena", "3. Zaintza-aldaketak (pertsona batetik bestera igarotzea)", "4. Ekintzen erregistroa (ebidentziaren manipulazioak)", "5. Osotasun-egiaztapena (hash-ak)", "6. Oharrak eta behaketak", "7. Itxiera"]},
 {"kodea": "AAI", "atala": "2.2", "izenburua": "SENSEI ordenagailuaren analisia (CherryTree)", "azalpena": "SENSEI Windows 8.1 ordenagailuaren disko-analisia Autopsy, WRR64 eta Event Viewer-ekin: erregistroa, artefaktuak, Security.evtx, denbora-lerroa eta IoC-ak.", "fitxategia": "dokumentuak/AAI/SENSEI_analisia.pdf", "kb": 3226, "aurkibidea": ["Kokatu", "Oinarrizko komandoak(Autopsy)", "Aztertzekoak", "Kasua ikertzen", "Timeline", "Konklusioak", "IoC"]},
 {"kodea": "ZAA", "atala": "2.1", "izenburua": "Compliance-plana", "azalpena": "ISO 37301en oinarritutako compliance-plana: arauak, arriskuak, neurriak eta erantzukizunak.", "fitxategia": "dokumentuak/ZAA/01_Compliance-plana.pdf", "kb": 171, "aurkibidea": ["1. Zer da compliance plana?", "2. Aplikatzen diren arauak", "3. Compliance arriskuak", "4. Neurriak", "5. Delituen eta zergen prebentzioa", "6. Datu-babesa eta zibersegurtasuna compliance-ean", "7. Funtzioak eta erantzukizunak", "8. Kontrola eta hobekuntza", "9. Ondorioa"]},
 {"kodea": "ZAA", "atala": "2.1", "izenburua": "Datu pertsonalen babesa", "azalpena": "RGPD eta LOPDGDD betetzeko printzipioak, tratamenduen erregistroa eta prozedurak.", "fitxategia": "dokumentuak/ZAA/03_Datu_pertsonalen_babesa.pdf", "kb": 135, "aurkibidea": ["1. Helburua eta oinarria", "2. RGPDren printzipioak Zubizarretan", "3. Datu-tratamenduen erregistroa", "4. Prozedurak", "5. Zehapenak", "6. Ondorioa"]},
 {"kodea": "ZAA", "atala": "2.2", "izenburua": "Delituen prebentzio-eredua (compliance penala)", "azalpena": "Kode Penalaren 31 bis artikuluan eta UNE 19601ean oinarritutako eredua: 11 delitu-arrisku, compliance organoa, jokabide-kodea eta 8 prozedura.", "fitxategia": "dokumentuak/ZAA/05_Delituen_prebentzio-eredua_Compliance_penala.pdf", "kb": 256, "aurkibidea": ["1. Helburua", "2. Lege-oinarria", "3. Delitu-arriskuen mapa", "4. Compliance organoa eta jokabide-kodea", "5. Prozedurak", "6. Lotura-taula: Kode Penala ↔ Zubizarretaren eredua", "7. Jurisprudentzia", "8. Ondorioa"]},
 {"kodea": "ZAA", "atala": "2.2", "izenburua": "Facilita RGPD — datu-babeseko dokumentazioa", "azalpena": "AEPDren Facilita RGPD tresnarekin sortutako dokumentazioa (gaztelaniaz): bideozaintza-kartela, informazio-klausulak, tratamendu-jardueren erregistroa eta segurtasun-neurriak.", "fitxategia": "dokumentuak/ZAA/04_FacilitaRGPD.pdf", "kb": 353, "aurkibidea": ["Documentación a revisar", "Cláusula informativa: tratamiento de datos de empleados", "Cláusula informativa: tratamiento de datos de proveedores", "Registro de actividades de tratamiento", "Anexo"]},
 {"kodea": "ZG/SGSI", "atala": "2.1", "izenburua": "SGSIa eta gorabeheren erantzun-plana", "azalpena": "ISO/IEC 27001 eta ISA/IEC 62443 oinarri hartuta: arriskuak, erantzun-plana eta komunikazio-plana.", "fitxategia": "dokumentuak/ZG-SGSI/02_SGSI.pdf", "kb": 271, "aurkibidea": ["1. SGSIa Zubizarretan", "2. Ekoizpen-sarea babesteko: ISA/IEC 62443", "3. Arriskuak eta mehatxuak", "4. Gorabeheren erantzun-plana", "5. Komunikazio-plana", "6. Neurketa, probak eta hobekuntza", "7. Ondorioa"]}
];

// Errubrika: irizpide bakoitzaren pisua (ikasgaiko notaren %) eta hura lantzen duten atazak (izenez).
window.PLAN.errubrika = {
 "pisuak": {"SSG": 49.5, "ESJ": 47.05, "OF": 12, "HE": 48.5, "AAI": 68.5, "ZAA": 28.75, "ZG/SGSI": 60},
 "irizpideak": [
  {"kodea": "SSG", "irizpidea": "IP helbideratzea, bideratzea eta NAT (SSG 1)", "pisua": 1.5, "atazak": ["Sare-eskema diseinatu: VLANak, azpisareak (VLSM), DMZ eta helbideratzea", "Suebaki perimetrala (pfSense) instalatu eta iragazki-arauak (default deny) konfiguratu"]},
  {"kodea": "SSG", "irizpidea": "VLANak eta trunk lotura (SSG 2)", "pisua": 1.5, "atazak": ["VLANak, ACLak eta port-security switch-etan konfiguratu"]},
  {"kodea": "SSG", "irizpidea": "Pasahitzen kudeaketa eta politika (SSG 4)", "pisua": 5, "atazak": ["Pasahitz-kudeatzailea ezarri eta pasahitz-politika idatzi"]},
  {"kodea": "SSG", "irizpidea": "Gailuetara FQDN bidezko sarbide ziurtatua (SSG 5)", "pisua": 8, "atazak": ["Gailuetara FQDN bidezko sarbide ziurtatua (SSH eta WebGUI)"]},
  {"kodea": "SSG", "irizpidea": "Egoitzen arteko VPNa, P2B VPNa, politikak eta Zero Trust (SSG 6)", "pisua": 5, "atazak": ["Egoitza nagusia eta U1 arteko VPN-a konfiguratu", "P2B VPN-a (OpenVPN), politikak eta Zero Trust egiaztatu"]},
  {"kodea": "SSG", "irizpidea": "SIEM sistema: Wazuh, gutxienez 5 iturri (SSG 7)", "pisua": 10.5, "atazak": ["Wazuh SIEM instalatu eta gutxienez 5 iturritako informazioa jaso"]},
  {"kodea": "SSG", "irizpidea": "Konektibitate-probak definitu eta pasatu (SSG 8)", "pisua": 3, "atazak": ["Konektibitate probak definitu eta pasatu"]},
  {"kodea": "SSG", "irizpidea": "Konfigurazioen segurtasun-kopiak bertsio-kontrolarekin (SSG 9)", "pisua": 6, "atazak": ["Gailuen konfigurazioen segurtasun-kopiak bertsio-kontrolarekin"]},
  {"kodea": "SSG", "irizpidea": "PLCa konfiguratu eta HMI-rekin komunikatu (SSG 10)", "pisua": 3, "atazak": ["IDMZ diseinatu eta IT/OT segmentazioa (Purdue eredua) ezarri", "PLCa konfiguratu eta programatu, HMI-ra Modbus bidez komunikatuta"]},
  {"kodea": "SSG", "irizpidea": "PLCetara kanpotik modu seguruan konektatu (SSG 10)", "pisua": 3, "atazak": ["PLC gailuetara kanpotik modu seguruan konektatu (Node-RED)"]},
  {"kodea": "SSG", "irizpidea": "OT aldeari erasoak simulatu eta dokumentatu (SSG 10)", "pisua": 3, "atazak": ["OT aldeari erasoak simulatu eta dokumentatu", "OT honeypot-a (Conpot) eta Modbus arauak IPS-an konfiguratu"]},
  {"kodea": "ESJ", "irizpidea": "Eraso-bektoreak eta arriskuak (ESJ 4)", "pisua": 3, "atazak": ["Webgunean erroreak bilatu, konpondu eta dokumentatu", "Eraso-bektoreak, arriskuak eta ahulezien zerrenda dokumentatu"]},
  {"kodea": "ESJ", "irizpidea": "Ahulezien zerrenda (ESJ 5)", "pisua": 0.3, "atazak": ["Eraso-bektoreak, arriskuak eta ahulezien zerrenda dokumentatu"]},
  {"kodea": "ESJ", "irizpidea": "XSS, SQLi, pasahitzak eta saioak (ESJ 6)", "pisua": 10, "atazak": ["Webgunean erroreak bilatu, konpondu eta dokumentatu", "Segurtasun-kontrolak ezarri: PDO prepared statements, Argon2id, CSRF, XSS babesa eta saioen kudeaketa"]},
  {"kodea": "ESJ", "irizpidea": "Mugikor-aplikazioa: baimenak eta datuen biltegiratze segurua (ESJ 7)", "pisua": 30, "atazak": ["Mugikor-aplikazioa: baimenak eta datuen biltegiratze segurua"]},
  {"kodea": "ESJ", "irizpidea": "Kontenedoreak: webgunea eta beste zerbitzuak hedatu (ESJ 8)", "pisua": 1.25, "atazak": ["Webgunea eta zerbitzuak Docker kontenedoreetan hedatu"]},
  {"kodea": "ESJ", "irizpidea": "Bertsio-kontrola: web-aldaketak eta talde-lana (ESJ 8)", "pisua": 1.25, "atazak": ["Bertsio-kontrola: GitHub errepositorioa, branch-ak (main, develop, feature) eta pull request-ak"]},
  {"kodea": "ESJ", "irizpidea": "CI/CD pipeline-a (ESJ 8)", "pisua": 1.25, "atazak": ["CI/CD pipeline-a GitHub Actions-ekin sortu (PHPStan, PHPUnit, kontenedoreen probak eta paketea)"]},
  {"kodea": "OF", "irizpidea": "Datu-basera konexioa (OF 4)", "pisua": 5, "atazak": ["Python script-a: irudirik gabeko erabiltzaileak bilatu datu-basean (SELECT)"]},
  {"kodea": "OF", "irizpidea": "Emailak bidaltzea (OF 4)", "pisua": 5, "atazak": ["Emaila bidaltzeko automatizazioa (smtplib + STARTTLS) eta bidalketen erregistroa", "Errore-kudeaketa (try/except) eta logging gehitu"]},
  {"kodea": "OF", "irizpidea": "Atazaren exekuzio automatikoa (OF 4)", "pisua": 2, "atazak": ["Script-aren exekuzio automatikoa (cron) eta maiztasuna arrazoitu"]},
  {"kodea": "HE", "irizpidea": "Auditoriaren planifikazioa (HE 1)", "pisua": 2.5, "atazak": ["Auditoria-plana eta idatzizko baimena prestatu"]},
  {"kodea": "HE", "irizpidea": "Ahulezia eta eraso motak (HE 1)", "pisua": 5, "atazak": ["Zerbitzuen azterketa (Nmap, WhatWeb eta Gobuster)", "Web aplikazioaren segurtasun-probak egitea (SQL Injection, XSS, autentifikazioa eta saioen kudeaketa)"]},
  {"kodea": "HE", "irizpidea": "Zerbitzuak, ahuleziak, txostena eta gomendioak (HE 3)", "pisua": 12.5, "atazak": ["Web zerbitzariaren eta aplikazioaren konfigurazioaren azterketa (HTTP, HTTPS, segurtasun-goiburuak eta cookieak)", "Emaitzak aztertzea eta dokumentatzea", "Aurkitutako ahultasunak dokumentatu eta konponbideak proposatu"]},
  {"kodea": "HE", "irizpidea": "Pasahitz-erasoa (HE 4)", "pisua": 7.5, "atazak": ["Baimendutako proba-ingurunean pasahitz bidezko erasoa egin eta dokumentatu"]},
  {"kodea": "HE", "irizpidea": "Pribilegioen eskalada (HE 5)", "pisua": 4.5, "atazak": ["Proba-ingurunean pribilegioen eskalada egin eta dokumentatu"]},
  {"kodea": "HE", "irizpidea": "Baimendu gabeko datuetarako sarbidea (HE 5)", "pisua": 4.5, "atazak": ["Webguneko baimenik gabeko datuetarako sarbidea aztertu eta dokumentatu"]},
  {"kodea": "HE", "irizpidea": "Mugikor-aplikazioaren analisia: adb eta drozer (HE 6)", "pisua": 12, "atazak": ["Mugikorreko aplikazioaren ahultasunak ADB eta Drozer bidez aztertu"]},
  {"kodea": "AAI", "irizpidea": "Memoriaren eta sare-paketeen analisia (AAI 2)", "pisua": 15.75, "atazak": ["Ebidentziak bildu modu seguruan (RAM, SHA-256 hash-ak)", "Analisia egin (Volatility) eta sare-kaptura (Wireshark)", "Disko-analisia (Autopsy) eta sare-kaptura NetworkMiner-ekin"]},
  {"kodea": "AAI", "irizpidea": "Diskoen analisia (AAI 2)", "pisua": 15.75, "atazak": ["Disko-analisia (Autopsy) eta sare-kaptura NetworkMiner-ekin"]},
  {"kodea": "AAI", "irizpidea": "Gailu mugikorren auzitegi-analisia (AAI 3)", "pisua": 10, "atazak": ["Gailu mugikorraren auzitegi-analisia, zaintza-katearekin"]},
  {"kodea": "AAI", "irizpidea": "Cloud-eko auzitegi-analisia (AAI 4)", "pisua": 20, "atazak": ["Cloud-eko auzitegi-analisia, zaintza-katearekin"]},
  {"kodea": "AAI", "irizpidea": "Peritu-txostena eta dokumentazioa (AAI 6)", "pisua": 7, "atazak": ["Zaintza-katea (Chain of Custody): txantiloia definitu", "Ikerketaren dokumentazioa (CherryTree)", "Peritu-txostena: tekniko eta exekutiboa, eranskinekin"]},
  {"kodea": "ZAA", "irizpidea": "Legeak, arauak eta segurtasun-plana (ZAA 1)", "pisua": 3.75, "atazak": ["Araudi aplikagarriak aztertu (RGPD, LOPDGDD, ISO 27001, IEC 62443)"]},
  {"kodea": "ZAA", "irizpidea": "Erantzukizun penala: legeak eta arauak (ZAA 3)", "pisua": 5, "atazak": ["Erakundeari aplikagarriak diren legeak, arauak eta estandarrak identifikatu"]},
  {"kodea": "ZAA", "irizpidea": "Erantzukizun penala: segurtasun-plana (ZAA 3)", "pisua": 5, "atazak": ["Erantzukizun penaleko eredua definitu (UNE 19601 / ISO 37001)", "Legeak eta arauak betetzeko segurtasun-plana garatu"]},
  {"kodea": "ZAA", "irizpidea": "Erantzukizun penala: prozedurak (ZAA 3)", "pisua": 5, "atazak": ["Araudia betetzeko prozedurak definitu eta dokumentatu"]},
  {"kodea": "ZAA", "irizpidea": "Datu pertsonalen babesa: legeria, aplikazioa eta prozedura (ZAA 4)", "pisua": 10, "atazak": ["Datuak babesteko neurriak eta DPO rola zehaztu"]},
  {"kodea": "ZG/SGSI", "irizpidea": "SGSIa: arriskuak, erantzun-plana eta komunikazio-plana (ZG 2)", "pisua": 15, "atazak": ["Arrisku-kudeaketa: aktiboak, mehatxuak eta arriskuen balorazioa (probabilitatea x eragina)", "SGSI eta gorabeheren erantzun-plana (NIST zikloa) antolatu", "Komunikazio-plana osatu (barne/kanpo, AEPD 72 ordu)"]},
  {"kodea": "ZG/SGSI", "irizpidea": "Gertakarien detekzioa automatizatzea (ZG 2)", "pisua": 15, "atazak": ["Wazuh SIEM instalatu eta gutxienez 5 iturritako informazioa jaso", "Wazuh-en alerta automatikoak sortu eta gertakariak sailkatu"]},
  {"kodea": "ZG/SGSI", "irizpidea": "Alerta automatikoak sortzea (ZG 3)", "pisua": 30, "atazak": ["Wazuh-en alerta automatikoak sortu eta gertakariak sailkatu"]}
 ]
};
