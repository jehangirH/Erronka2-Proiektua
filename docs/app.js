(function () {
  "use strict";
  const P = window.PLAN;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  // ---------- Datak (denbora errealean) ----------
  const DAY = 864e5;
  const d = s => { const [y, m, x] = s.split("-").map(Number); return Date.UTC(y, m - 1, x); };
  const todayUTC = () => { const n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); };
  const dayFrac = () => { const n = new Date(); return (n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds()) / 86400; };
  let TODAY = todayUTC();
  const MS = ["urt.", "ots.", "mar.", "api.", "mai.", "eka.", "uzt.", "abu.", "ira.", "urr.", "aza.", "abe."];
  const ML = ["urtarrilaren", "otsailaren", "martxoaren", "apirilaren", "maiatzaren", "ekainaren", "uztailaren", "abuztuaren", "irailaren", "urriaren", "azaroaren", "abenduaren"];
  const MN = ["Urtarrila", "Otsaila", "Martxoa", "Apirila", "Maiatza", "Ekaina", "Uztaila", "Abuztua", "Iraila", "Urria", "Azaroa", "Abendua"];
  const WD = ["ig", "al", "ar", "az", "og", "or", "lr"];
  const WDL = ["igandea", "astelehena", "asteartea", "asteazkena", "osteguna", "ostirala", "larunbata"];
  const fS = t => { const x = new Date(t); return `${MS[x.getUTCMonth()]} ${x.getUTCDate()}`; };
  const fL = t => { const x = new Date(t); return `${ML[x.getUTCMonth()]} ${x.getUTCDate()}`; };
  const hhmm = (n, sec) => [n.getHours(), n.getMinutes(), ...(sec ? [n.getSeconds()] : [])].map(v => String(v).padStart(2, "0")).join(":");
  const range = (a, b) => a === b ? fS(a) : `${fS(a)} – ${fS(b)}`;
  const nDays = (a, b) => Math.round((b - a) / DAY) + 1;
  const isWeekend = t => [0, 6].includes(new Date(t).getUTCDay());

  const STATES = { eginda: "Eginda", egiten: "Egiten", egiteke: "Egiteke" };
  const ORDER = ["eginda", "egiten", "egiteke"];
  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const fH = x => String(Math.round(x * 10) / 10).replace(".", ",") + " h";
  const badge = st => `<span class="badge ${st}">${STATES[st]}</span>`;
  const codeLabel = k => k === "AURK" ? "Entrega" : k;

  // ---------- Aurrerapena (nabigatzailean gordeta) ----------
  // Ataza bakoitzak 0-100 arteko aurrerapena du. Egoera aurrerapenetik ateratzen da:
  // 0 = egiteke, 1-99 = egiten, 100 = eginda. data.js-ko "ap" eremuak (aukerakoa) oinarria ematen du.
  const LS = "erronka2-aurrerapena-v1";
  const STEPS = [0, 25, 50, 75, 100];
  const BASE_AP = { eginda: 100, egiten: 50, egiteke: 0 };
  const apToSt = ap => ap >= 100 ? "eginda" : ap > 0 ? "egiten" : "egiteke";
  const lvl = ap => ap >= 100 ? "p100" : ap >= 75 ? "p75" : ap >= 50 ? "p50" : ap > 0 ? "p25" : "p0";
  const loadStore = () => { try { const x = JSON.parse(localStorage.getItem(LS)); if (x && x.v) return x; } catch (e) { } return { v: {}, t: 0 }; };
  let store = loadStore();
  let storageOk = true;
  const saveStore = () => { store.t = Date.now(); try { localStorage.setItem(LS, JSON.stringify(store)); storageOk = true; } catch (e) { storageOk = false; } };
  const lastAp = {};

  // ---------- Kideak ----------
  const TEAM = P.taldea;
  const pc = n => "p" + (TEAM.indexOf(n) + 1);
  const who = ks => ks.length === TEAM.length
    ? `<span class="who"><span class="pp all">Talde osoa</span></span>`
    : `<span class="who">${ks.map(k => `<span class="pp ${pc(k)}"><i></i>${esc(k)}</span>`).join("")}</span>`;

  // ---------- Datuak prestatu ----------
  const A = P.atalak.map((a, ai) => {
    let n = 0;
    const blokeak = a.blokeak.map(b => ({
      ...b,
      atazak: b.atazak.map(t => ({
        ...t, zk: `${ai + 1}.${String(++n).padStart(2, "0")}`, s: d(t.hasi), e: d(t.buka), kodea: b.kodea, ai,
        key: `${a.id}|${t.izena}`,
        base: typeof t.ap === "number" ? Math.max(0, Math.min(100, t.ap)) : (BASE_AP[t.egoera] ?? 0)
      }))
    }));
    const tasks = blokeak.flatMap(b => b.atazak);
    return { ...a, ai, blokeak, tasks, s: d(a.hasiera), e: d(a.amaiera), h: sum(tasks, t => t.h) };
  });
  const ALL = A.flatMap(a => a.tasks);
  const BY_KEY = new Map(ALL.map(t => [t.key, t]));
  function applyProgress() {
    ALL.forEach(t => {
      const o = store.v[t.key];
      t.ap = typeof o === "number" ? o : t.base;
      t.egoera = apToSt(t.ap);
    });
  }
  applyProgress();
  const isLate = t => t.egoera !== "eginda" && t.e < TODAY;
  const doneH = ts => sum(ts, t => t.h * t.ap / 100);
  const nChanged = () => Object.keys(store.v).filter(k => BY_KEY.has(k)).length;

  function setAP(key, ap) {
    const t = BY_KEY.get(key); if (!t) return;
    ap = Math.max(0, Math.min(100, Math.round(ap)));
    if (ap === t.base) delete store.v[key]; else store.v[key] = ap;
    saveStore();
    applyProgress();
    renderAll();
    flashSaved();
  }

  // ---------- Hasiera ----------
  $("#i-ikastaroa").textContent = P.ikastaroa;
  $("#iturria").textContent = P.iturria;
  const T0 = A[0].s, T1 = A[A.length - 1].e + DAY;
  const X = t => Math.max(0, Math.min(100, (t - T0) / (T1 - T0) * 100));

  function drawFacts() {
    const local = nChanged() && store.t ? new Date(store.t) : null;
    $("#facts").innerHTML = [
      ["Enpresa", esc(P.enpresa)],
      ["Taldea", TEAM.map(esc).join(", ")],
      ["Epea", `${range(T0, T1 - DAY)}, ${P.eguneratua.slice(0, 4)}`],
      ["Azken eguneratzea", local
        ? `${fL(Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()))}, ${hhmm(local)} <small>(nabigatzaile honetan)</small>`
        : `${P.eguneratua.slice(0, 4)}ko ${fL(d(P.eguneratua))}`]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  }

  // Proiektuaren lerroa: atalak denboran, eginda dagoen zatia, aurkezpenak eta oraingo unea.
  function drawLine() {
    const line = $("#line");
    let html = `<div class="ln-track">`;
    for (let t = T0; t < T1; t += DAY) {
      if (new Date(t).getUTCDay() === 1) html += `<i class="ln-tick" style="left:${X(t)}%"><span>${fS(t)}</span></i>`;
    }
    A.forEach(a => {
      const p = pct(doneH(a.tasks), a.h);
      html += `<div class="ln-seg" style="left:${X(a.s)}%;width:${X(a.e + DAY) - X(a.s)}%" title="${esc(a.izena)}: % ${p} eginda"><b style="width:${p}%"></b></div>`;
    });
    ALL.filter(t => t.mugarria).forEach(t => {
      html += `<i class="ln-ms ${t.egoera}" style="left:${X(t.s + DAY / 2)}%" title="${esc(t.izena)}, ${fS(t.s)}"></i>`;
    });
    if (TODAY >= T0 && TODAY < T1) html += `<div class="ln-now" style="left:${X(TODAY + dayFrac() * DAY)}%"><span>Gaur, ${fS(TODAY)}</span></div>`;
    html += `</div><div class="ln-labels">`;
    A.forEach(a => {
      const p = pct(doneH(a.tasks), a.h);
      html += `<div class="ln-lab" style="left:${X(a.s)}%;width:${X(a.e + DAY) - X(a.s)}%"><b>${esc(a.izena)}</b><span>${range(a.s, a.e)}</span><span>% ${p} eginda</span></div>`;
    });
    line.innerHTML = html + `</div>`;
    line.setAttribute("aria-label", A.map(a => `${a.izena}, ${range(a.s, a.e)}: % ${pct(doneH(a.tasks), a.h)} eginda`).join(". "));
  }

  // ---------- Atalak ----------
  function drawPhases() {
    const box = $("#phases");
    box.innerHTML = "";
    A.forEach(a => {
      const by = st => a.tasks.filter(t => t.egoera === st);
      const p = pct(doneH(a.tasks), a.h);
      const state = TODAY > a.e ? ["past", "Amaituta"] : TODAY >= a.s ? ["now", "Martxan"] : ["next", "Hasteko"];
      const ms = a.tasks.find(t => t.mugarria);
      const codes = [...new Set(a.tasks.map(t => t.kodea))].filter(k => k !== "AURK");
      const c = el("article", "panel phase is-" + state[0]);
      c.innerHTML = `
        <header class="ph-h">
          <div><p class="ph-id">${esc(a.izena)} (${esc(a.id)})</p><h3>${esc(a.azpititulua)}</h3></div>
          <span class="pill ${state[0]}">${state[1]}</span>
        </header>
        <p class="ph-goal">${esc(a.helburua)}</p>
        <div class="ph-prog">
          <p class="ph-pct"><b>% ${p}</b> eginda</p>
          <div class="bar" aria-hidden="true">${ORDER.map(st => { const h = sum(by(st), t => t.h); return h ? `<i class="${st}" style="width:${h / a.h * 100}%" title="${STATES[st]}: ${fH(h)}"></i>` : ""; }).join("")}</div>
          <p class="ph-n">${ORDER.map(st => `<span><i class="dot ${st}"></i>${by(st).length} ${STATES[st].toLowerCase()}</span>`).join("")}</p>
        </div>
        <dl class="ph-facts">
          <div><dt>Datak</dt><dd>${range(a.s, a.e)}</dd></div>
          <div><dt>Aurkezpena</dt><dd>${ms ? fS(ms.s) : "—"}</dd></div>
          <div><dt>Atazak</dt><dd>${a.tasks.length}</dd></div>
          <div><dt>Orduak</dt><dd>${fH(a.h)}</dd></div>
        </dl>
        <ul class="ph-mods" aria-label="Irakasgaiak">${codes.map(k => {
          const ts = a.tasks.filter(t => t.kodea === k), dn = ts.filter(t => t.egoera === "eginda").length;
          return `<li title="${esc(P.moduluak[k] || k)}"><span class="code">${esc(k)}</span><span class="mini"><i style="width:${pct(doneH(ts), sum(ts, t => t.h))}%"></i></span><small>${dn}/${ts.length}</small></li>`;
        }).join("")}</ul>`;
      box.append(c);
    });
  }

  // ---------- Orain ----------
  const NOW_LIMIT = 5;
  function drawNow() {
    const open = ALL.filter(t => t.egoera !== "eginda");
    const cols = [
      { k: "late", h: "Epez kanpo", empty: "Ez dago epez kanpoko atazarik.", ts: open.filter(t => t.e < TODAY).sort((x, y) => x.e - y.e),
        note: t => { const n = Math.round((TODAY - t.e) / DAY); return `${n} egun berandu`; } },
      { k: "now", h: "Martxan gaur", empty: "Gaur ez dago martxan dagoen atazarik.", ts: open.filter(t => t.s <= TODAY && t.e >= TODAY).sort((x, y) => x.e - y.e),
        note: t => { const n = Math.round((t.e - TODAY) / DAY); return n === 0 ? "Gaur bukatzen da" : n === 1 ? "Bihar bukatzen da" : `${n} egun falta`; } },
      { k: "next", h: "Hurrengo 7 egunetan", empty: "Datozen egunetan ez da atazarik hasten.", ts: open.filter(t => t.s > TODAY && t.s <= TODAY + 7 * DAY).sort((x, y) => x.s - y.s),
        note: t => `${fS(t.s)} hasten da` }
    ];
    $("#orain-lead").textContent = `Gaur ${fL(TODAY)} da (${WDL[new Date(TODAY).getUTCDay()]}). Bukatu gabe eta epez kanpo dauden atazak, gaur martxan daudenak eta datozen zazpi egunetan hasten direnak.`;
    $("#now").innerHTML = cols.map(c => `
      <div class="now-col ${c.k}">
        <h3>${c.h} <span>${c.ts.length}</span></h3>
        ${c.ts.length ? `<ul>${c.ts.map((t, i) => `
          <li${i >= NOW_LIMIT ? " hidden" : ""}>
            <p class="it-top"><span class="zk">${t.zk}</span><span class="code">${esc(codeLabel(t.kodea))}</span><span class="it-note">${c.note(t)}</span></p>
            <p class="it-n">${esc(t.izena)}</p>
            <p class="it-b">${who(t.kideak)}<span class="it-d">${range(t.s, t.e)}, ${fH(t.h)}${t.ap ? ` · <b class="ap-t ${lvl(t.ap)}">% ${t.ap}</b>` : ""}</span></p>
          </li>`).join("")}</ul>${c.ts.length > NOW_LIMIT ? `<button type="button" class="more" aria-expanded="false">Erakutsi beste ${c.ts.length - NOW_LIMIT}</button>` : ""}` : `<p class="empty">${c.empty}</p>`}
      </div>`).join("");
  }
  $("#now").addEventListener("click", e => {
    const b = e.target.closest(".more"); if (!b) return;
    const open = b.getAttribute("aria-expanded") !== "true";
    b.parentElement.querySelectorAll("li").forEach((li, i) => { if (i >= NOW_LIMIT) li.hidden = !open; });
    b.setAttribute("aria-expanded", open);
    b.textContent = open ? "Gutxiago erakutsi" : `Erakutsi beste ${b.parentElement.querySelectorAll("li").length - NOW_LIMIT}`;
  });

  // ---------- Kronograma ----------
  $("#legend").innerHTML =
    STEPS.map(s => `<li><i class="sw ${lvl(s)}"></i>% ${s}</li>`).join("") +
    `<li><i class="sw late"></i>Epez kanpo</li><li><i class="dot ms"></i>Aurkezpena</li>`;
  const tabs = $("#g-tabs");
  let gai = 0;
  A.forEach(a => {
    const b = el("button", "tab", `${esc(a.izena)} <span>${range(a.s, a.e)}</span>`);
    b.type = "button"; b.setAttribute("role", "tab");
    b.addEventListener("click", () => { gai = a.ai; closePop(); drawGantt(true); });
    tabs.append(b);
  });

  function drawGantt(scrollToday) {
    const a = A[gai];
    [...tabs.children].forEach((b, i) => { b.classList.toggle("on", i === gai); b.setAttribute("aria-selected", i === gai); });
    const N = nDays(a.s, a.e);
    const g = $("#gantt");
    const wrap = g.parentElement;
    const keepScroll = wrap.scrollLeft;
    g.innerHTML = "";
    g.style.setProperty("--n", N);
    const put = (node, r, c1, c2) => { node.style.gridRow = r; node.style.gridColumn = `${c1} / ${c2}`; g.append(node); return node; };
    const dayCls = k => (isWeekend(a.s + k * DAY) ? " we" : "") + (a.s + k * DAY === TODAY ? " today" : "") + (a.s + k * DAY < TODAY ? " past" : "");

    put(el("div", "g-corner", "Ataza"), "1 / span 2", 1, 2);
    let k0 = 0;
    while (k0 < N) {
      const m = new Date(a.s + k0 * DAY).getUTCMonth();
      let k1 = k0; while (k1 + 1 < N && new Date(a.s + (k1 + 1) * DAY).getUTCMonth() === m) k1++;
      put(el("div", "g-month", MN[m]), 1, k0 + 2, k1 + 3);
      k0 = k1 + 1;
    }
    for (let k = 0; k < N; k++) {
      const x = new Date(a.s + k * DAY);
      put(el("div", "g-day" + dayCls(k), `<b>${x.getUTCDate()}</b><span>${WD[x.getUTCDay()]}</span>`), 2, k + 2, k + 3);
    }
    let row = 3;
    a.blokeak.forEach(b => {
      if (b.kodea !== "AURK") put(el("div", "g-group", `<span class="g-gt"><span class="code">${esc(b.kodea)}</span>${esc(b.izenburua)}</span>`), row++, 1, N + 2);
      b.atazak.forEach(t => {
        put(el("div", "g-label" + (t.mugarria ? " ms" : ""), `<span class="zk ${lvl(t.ap)}">${t.zk}</span><span class="nm" title="${esc(t.izena)}">${esc(t.izena)}</span>`), row, 1, 2);
        for (let k = 0; k < N; k++) put(el("div", "g-cell" + dayCls(k)), row, k + 2, k + 3);
        const c1 = Math.round((t.s - a.s) / DAY) + 2, c2 = Math.round((t.e - a.s) / DAY) + 3;
        const txt = t.mugarria ? "◆" : t.ap >= 100 ? "✓" : t.ap > 0 ? `${t.ap}%` : `${t.h}h`;
        const bar = el("button", `g-bar ${lvl(t.ap)}` + (t.mugarria ? " ms" : "") + (isLate(t) ? " late" : ""),
          `${t.mugarria ? "" : `<b style="width:${t.ap}%"></b>`}<span>${txt}</span>`);
        bar.type = "button";
        bar.dataset.key = t.key;
        bar.title = `${t.zk} ${t.izena}\n${range(t.s, t.e)}, ${fH(t.h)}\n${t.kideak.map(k => t.hk && typeof t.hk[k] === "number" ? `${k} (${fH(t.hk[k])})` : k).join(", ")}\nAurrerapena: % ${t.ap} (${STATES[t.egoera]})${isLate(t) ? " · epez kanpo" : ""}\nEgin klik aurrerapena aldatzeko`;
        bar.setAttribute("aria-label", `${t.zk} ${t.izena}: % ${t.ap}. Aurrerapena aldatu`);
        put(bar, row, c1, c2);
        row++;
      });
    });
    // Oraingo unearen lerroa (gaurko zutabean, orduaren arabera)
    const tcol = Math.round((TODAY - a.s) / DAY);
    if (tcol >= 0 && tcol < N) {
      const now = el("div", "g-now", `<i style="left:${dayFrac() * 100}%"><span></span></i>`);
      now.setAttribute("aria-hidden", "true");
      put(now, `2 / ${row}`, tcol + 2, tcol + 3);
    }
    if (scrollToday) {
      const cell = g.querySelector(".g-day.today");
      if (cell && wrap.scrollWidth > wrap.clientWidth) wrap.scrollLeft = Math.max(0, cell.offsetLeft - wrap.clientWidth / 2);
    } else wrap.scrollLeft = keepScroll;
    updateClock();
  }
  const cur = A.findIndex(a => TODAY <= a.e);
  gai = cur < 0 ? A.length - 1 : cur;

  // Aurrerapena aldatzeko leihoa (kronogramako barra batean klik eginda)
  const pop = el("div", "pop");
  pop.hidden = true;
  pop.setAttribute("role", "dialog");
  document.body.append(pop);
  let popAnchorKey = null;
  function fillPop(t) {
    pop.innerHTML = `
      <p class="pop-zk"><span class="zk">${t.zk}</span>${range(t.s, t.e)} · ${fH(t.h)}</p>
      <p class="pop-n">${esc(t.izena)}</p>
      <p class="pop-l">Aurrerapena</p>
      <div class="steps">${STEPS.map(s => `<button type="button" class="step ${lvl(s)}" data-ap="${s}" aria-pressed="${t.ap === s}">${s}%</button>`).join("")}</div>
      <p class="pop-st">${badge(t.egoera)}${isLate(t) ? `<span class="late-tag">Epez kanpo</span>` : ""}<button type="button" class="pop-x">Itxi</button></p>`;
    pop.setAttribute("aria-label", `${t.zk} ${t.izena}: aurrerapena`);
  }
  function openPop(t, anchor) {
    popAnchorKey = t.key;
    fillPop(t);
    pop.hidden = false;
    const r = anchor.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight;
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(10, Math.min(left, document.documentElement.clientWidth - w - 10));
    let top = r.bottom + 8;
    if (top + h > window.innerHeight - 10) top = r.top - h - 8;
    pop.style.left = left + window.scrollX + "px";
    pop.style.top = top + window.scrollY + "px";
    (pop.querySelector('.step[aria-pressed="true"]') || pop.querySelector(".step")).focus();
  }
  function closePop(refocus) {
    if (pop.hidden) return;
    pop.hidden = true;
    if (refocus && popAnchorKey) { const b = $(`#gantt .g-bar[data-key="${CSS.escape(popAnchorKey)}"]`); if (b) b.focus(); }
    popAnchorKey = null;
  }
  $("#gantt").addEventListener("click", e => {
    const b = e.target.closest(".g-bar"); if (!b) return;
    e.stopPropagation();
    if (!pop.hidden && popAnchorKey === b.dataset.key) { closePop(); return; }
    openPop(BY_KEY.get(b.dataset.key), b);
  });
  pop.addEventListener("click", e => {
    e.stopPropagation();
    if (e.target.closest(".pop-x")) { closePop(true); return; }
    const s = e.target.closest(".step"); if (!s || !popAnchorKey) return;
    const key = popAnchorKey;
    setAP(key, Number(s.dataset.ap));
    fillPop(BY_KEY.get(key));
    const again = pop.querySelector(`.step[data-ap="${s.dataset.ap}"]`); if (again) again.focus();
  });
  document.addEventListener("click", () => closePop());
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(true); });
  $("#gantt").parentElement.addEventListener("scroll", () => closePop(), { passive: true });
  window.addEventListener("resize", () => closePop());

  // ---------- Atazak ----------
  const fQ = $("#f-q"), fE = $("#f-egoera"), fC = $("#f-kodea"), fK = $("#f-kidea");
  let kidea = "";
  fK.innerHTML = [["", "Guztiak"], ...TEAM.map(n => [n, n])].map(([v, l]) =>
    `<button type="button" class="chip ${v ? pc(v) : ""}" data-v="${esc(v)}" aria-pressed="${v === ""}">${v ? "<i></i>" : ""}${esc(l)}</button>`).join("");
  ORDER.forEach(st => fE.append(new Option(STATES[st], st)));
  fE.append(new Option("Epez kanpo", "late"));
  [...new Set(ALL.map(t => t.kodea))].forEach(k => fC.append(new Option(k === "AURK" ? "Entrega" : `${k} — ${P.moduluak[k] || k}`, k)));

  const progCell = t => `
    <div class="prog ${lvl(t.ap)}">
      <p class="prog-top">${badge(t.egoera)}<output>% ${t.ap}</output></p>
      <div class="prog-row">
        <label class="ck" title="Eginda markatu"><input type="checkbox" data-k="${esc(t.key)}" ${t.ap >= 100 ? "checked" : ""}><span class="sr">Eginda: ${esc(t.izena)}</span></label>
        <input type="range" class="rng" min="0" max="100" step="25" value="${t.ap}" data-k="${esc(t.key)}" aria-label="Aurrerapena: ${esc(t.izena)}" aria-valuetext="% ${t.ap}">
      </div>
    </div>`;

  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  function drawTables() {
    const q = norm(fQ.value.trim());
    const ok = t => (!kidea || t.kideak.includes(kidea))
      && (!fE.value || (fE.value === "late" ? isLate(t) : t.egoera === fE.value))
      && (!fC.value || t.kodea === fC.value)
      && (!q || norm(`${t.zk} ${t.izena} ${t.azalpena} ${t.kodea}`).includes(q));
    const box = $("#tables");
    box.innerHTML = "";
    let n = 0, h = 0;
    A.forEach(a => {
      const blocks = a.blokeak.map(b => ({ ...b, atazak: b.atazak.filter(ok) })).filter(b => b.atazak.length);
      if (!blocks.length) return;
      const wrap = el("div", "atala");
      wrap.append(el("h3", "atala-h", `${esc(a.izena)} <span>${range(a.s, a.e)} · % ${pct(doneH(a.tasks), a.h)} eginda</span>`));
      let html = `<table class="tasks"><thead><tr><th class="c-zk">Zk.</th><th>Ataza</th><th class="c-d">Datak</th><th class="c-h">Orduak</th><th class="c-w">Nork</th><th class="c-s">Aurrerapena</th></tr></thead>`;
      blocks.forEach(b => {
        html += `<tbody><tr class="grp"><th colspan="6" scope="colgroup"><span class="code">${esc(codeLabel(b.kodea))}</span>${esc(b.izenburua)}</th></tr>`;
        b.atazak.forEach(t => {
          n++; h += t.h;
          html += `<tr class="${t.mugarria ? "ms " : ""}${isLate(t) ? "late " : ""}${t.ap >= 100 ? "done" : ""}">
            <td class="c-zk"><span class="zk ${lvl(t.ap)}">${t.zk}</span></td>
            <td class="c-n"><p class="t-n">${esc(t.izena)}</p><p class="t-d">${esc(t.azalpena)}</p></td>
            <td class="c-d">${range(t.s, t.e)}${isLate(t) ? `<span class="late-tag">Epez kanpo</span>` : ""}</td>
            <td class="c-h">${fH(t.h)}</td>
            <td class="c-w">${who(t.kideak)}</td>
            <td class="c-s">${progCell(t)}</td></tr>`;
        });
        html += `</tbody>`;
      });
      const card = el("div", "panel table-wrap");
      card.innerHTML = html + "</table>";
      wrap.append(card);
      box.append(wrap);
    });
    if (!n) box.innerHTML = `<p class="empty big">Ez dago iragazkiekin bat datorren atazarik. Aldatu bilaketa edo hautatu «Guztiak».</p>`;
    $("#f-count").textContent = `${n} ataza, ${fH(h)}`;
  }
  fK.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    kidea = b.dataset.v;
    [...fK.children].forEach(c => c.setAttribute("aria-pressed", c === b));
    drawTables();
  });
  [fE, fC].forEach(s => s.addEventListener("change", drawTables));
  fQ.addEventListener("input", drawTables);

  // Aurrerapena markatu: kontrol-laukia (eginda / ez) edo graduatzailea (% 0-100, 25eko jauziekin)
  const tablesBox = $("#tables");
  tablesBox.addEventListener("input", e => {
    const r = e.target.closest(".rng"); if (!r) return;
    const v = Number(r.value), box = r.closest(".prog");
    box.className = "prog " + lvl(v);
    box.querySelector("output").textContent = "% " + v;
    r.setAttribute("aria-valuetext", "% " + v);
  });
  tablesBox.addEventListener("change", e => {
    const r = e.target.closest(".rng"), c = e.target.closest('input[type="checkbox"]');
    if (r) { commitFrom(r, Number(r.value)); return; }
    if (c) {
      const t = BY_KEY.get(c.dataset.k); if (!t) return;
      if (c.checked) { lastAp[t.key] = t.ap; commitFrom(c, 100); }
      else commitFrom(c, lastAp[t.key] != null && lastAp[t.key] < 100 ? lastAp[t.key] : (t.base < 100 ? t.base : 0));
    }
  });
  function commitFrom(input, ap) {
    const key = input.dataset.k, kind = input.type;
    setAP(key, ap);
    const again = tablesBox.querySelector(`input[type="${kind}"][data-k="${CSS.escape(key)}"]`);
    if (again) again.focus({ preventScroll: true });
  }

  // Gordetzea, esportatzea eta berrezartzea
  const saveBox = $("#save");
  function drawSave() {
    if (!saveBox) return;
    const n = nChanged();
    const tot = sum(ALL, t => t.h), p = pct(doneH(ALL), tot);
    saveBox.querySelector(".sv-txt").innerHTML = !storageOk
      ? `<b class="warn">Nabigatzaile honek ez du gordetzen uzten.</b> Aldaketak orria itxi arte bakarrik mantentzen dira.`
      : n
        ? `<b>${n} ataza</b> aldatuta, nabigatzaile honetan gordeta${store.t ? ` (${hhmm(new Date(store.t))})` : ""}. Proiektu osoa: <b>% ${p}</b> eginda.`
        : `Aurrerapena automatikoki gordetzen da nabigatzaile honetan. Proiektu osoa: <b>% ${p}</b> eginda.`;
    saveBox.querySelector("#sv-reset").disabled = !n;
  }
  let flashT;
  function flashSaved() {
    if (!saveBox) return;
    const f = saveBox.querySelector(".sv-flash");
    f.textContent = storageOk ? "Gordeta ✓" : "Ez da gorde";
    f.classList.add("on");
    clearTimeout(flashT);
    flashT = setTimeout(() => f.classList.remove("on"), 1600);
  }
  function exportData() {
    const today = new Date(TODAY).toISOString().slice(0, 10);
    const out = JSON.parse(JSON.stringify(P));
    out.eguneratua = today;
    out.atalak.forEach(a => a.blokeak.forEach(b => b.atazak.forEach(t => {
      const cur = BY_KEY.get(`${a.id}|${t.izena}`); if (!cur) return;
      t.egoera = cur.egoera;
      if (cur.ap > 0 && cur.ap < 100) t.ap = cur.ap; else delete t.ap;
    })));
    const j = v => JSON.stringify(v);
    const task = t => {
      const { izena, hasi, buka, h, kideak, egoera, ap, azalpena, ...rest } = t;
      const o = { izena, hasi, buka, h, kideak, egoera };
      if (ap != null) o.ap = ap;
      Object.assign(o, rest);
      o.azalpena = azalpena;
      return "{" + Object.entries(o).map(([k, v]) => `${j(k)}: ${j(v)}`).join(", ") + "}";
    };
    const atala = a => {
      const { blokeak, ...head } = a;
      return "  {\n" + Object.entries(head).map(([k, v]) => `   ${j(k)}: ${j(v)},`).join("\n") +
        `\n   "blokeak": [\n` + blokeak.map(b => {
          const { atazak, ...bh } = b;
          return "    {\n" + Object.entries(bh).map(([k, v]) => `     ${j(k)}: ${j(v)},`).join("\n") +
            `\n     "atazak": [\n` + atazak.map(t => "      " + task(t)).join(",\n") + "\n     ]\n    }";
        }).join(",\n") + "\n   ]\n  }";
    };
    const body = Object.entries(out).map(([k, v]) => k === "atalak"
      ? ` "atalak": [\n${v.map(atala).join(",\n")}\n ]`
      : ` ${j(k)}: ${JSON.stringify(v, null, 1).replace(/\n/g, "\n ")}`).join(",\n");
    const txt = `// Erronka 2 · Planifikazioaren datuak
// Orria eguneratzeko, fitxategi hau bakarrik aldatu behar da.
// egoera: "eginda" | "egiten" | "egiteke"   ·   ap (aukerakoa): aurrerapena % 1-99 "egiten" dauden atazetan   ·   datak: "UUUU-HH-EE"
// hk: kide bakoitzaren orduak atazan (erronkako egunak; 30 min-ko atsedena kenduta, Amaia eta Ayub 6 h/egun, Jehangir eta Uday 5 h/egun). h = hk-ren batura.
// Iturria: ${P.iturria}
window.PLAN = {
${body}
};
`;
    const blob = new Blob([txt], { type: "text/javascript" });
    const a = el("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.js";
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  if (saveBox) {
    saveBox.querySelector("#sv-export").addEventListener("click", exportData);
    saveBox.querySelector("#sv-reset").addEventListener("click", () => {
      if (!confirm("Nabigatzaile honetan markatutako aurrerapena ezabatu eta data.js-ko egoerak berreskuratu?")) return;
      store = { v: {}, t: 0 };
      try { localStorage.removeItem(LS); } catch (e) { }
      applyProgress(); renderAll();
    });
  }

  // ---------- Errubrika ----------
  function drawRubric() {
    const RB = P.errubrika;
    const box = $("#rubric");
    if (!RB || !box) { const sec = $("#errubrika"); if (sec) sec.hidden = true; return; }
    const byName = new Map(ALL.map(t => [t.izena, t]));
    const fP = x => "% " + String(Math.round(x * 100) / 100).replace(".", ",");
    const st = ts => ts.length && ts.every(t => t.egoera === "eginda") ? "eginda" : ts.some(t => t.egoera !== "egiteke") ? "egiten" : "egiteke";
    const LBL = { eginda: "Landuta", egiten: "Lantzen", egiteke: "Planifikatuta" };
    const kodeak = Object.keys(RB.pisuak);
    let nCrit = 0, nLinked = 0, nDone = 0;
    box.innerHTML = kodeak.map(k => {
      const rs = RB.irizpideak.filter(r => r.kodea === k);
      const tot = sum(rs, r => r.pisua);
      let done = 0;
      const rows = rs.map(r => {
        const ts = r.atazak.map(n => byName.get(n)).filter(Boolean);
        const s = st(ts);
        nCrit++; if (ts.length) nLinked++; if (s === "eginda") { nDone++; done += r.pisua; }
        return `<li>
          <p class="rb-n">${esc(r.irizpidea)}</p><p class="rb-p">${fP(r.pisua)}</p>
          <p class="rb-t">${ts.map(t => `<span class="tk ${t.egoera}" title="${esc(t.izena)} (% ${t.ap})">${t.zk}</span>`).join("")}<span class="rb-st">${LBL[s]}</span></p>
        </li>`;
      }).join("");
      return `<article class="panel rb">
        <header class="rb-h"><span class="code">${esc(k)}</span><div><h3>${esc(P.moduluak[k] || k)}</h3><p>${rs.length} irizpide</p></div>
          <p class="rb-w"><b>${fP(RB.pisuak[k])}</b>ikasgaiko notan</p></header>
        <div class="rb-prog" title="Landutako pisua: ${fP(done)} / ${fP(tot)}"><i style="width:${tot ? done / tot * 100 : 0}%"></i></div>
        <ul>${rows}</ul>
      </article>`;
    }).join("");
    $("#rb-sum").innerHTML = `<p><b>${nCrit}</b>irizpide</p><p><b>${nLinked}</b>ataza bati edo gehiagori lotuta</p><p><b>${nDone}</b>landuta</p>`;
  }

  // ---------- Taldea ----------
  // Biribiltzea hondar handienaren metodoarekin: zatien batura beti totalaren berdina (% 100, 214 h...).
  const fit = (xs, total, step) => {
    const k = 1 / step, T = Math.round(total * k), raw = xs.map(x => x * k), fl = raw.map(Math.floor);
    let rest = T - fl.reduce((a, b) => a + b, 0);
    raw.map((x, i) => [x - fl[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).forEach(([, i]) => { if (rest > 0) { fl[i]++; rest--; } else if (rest < 0 && fl[i] > 0) { fl[i]--; rest++; } });
    return fl.map(v => v / k);
  };
  function drawTeam() {
    // Kide bakoitzaren orduak: data.js-ko hk (egutegiko egun lektiboetan oinarrituta); bestela berdin banatuta
    const share = (t, nm) => t.hk && typeof t.hk[nm] === "number" ? t.hk[nm] : (t.kideak.length ? t.h / t.kideak.length : 0);
    const grand = sum(ALL, t => t.h);
    const rows = TEAM.map(nm => {
      const mine = ALL.filter(t => t.kideak.includes(nm));
      const byA = A.map(a => sum(a.tasks.filter(t => t.kideak.includes(nm)), t => share(t, nm)));
      const byCode = {};
      mine.filter(t => !["PLAN", "AURK"].includes(t.kodea)).forEach(t => byCode[t.kodea] = (byCode[t.kodea] || 0) + share(t, nm));
      return { nm, mine, hh: sum(mine, t => share(t, nm)), byA, done: mine.filter(t => t.egoera === "eginda").length, codes: Object.entries(byCode).sort((x, y) => y[1] - x[1]) };
    });
    // Erakusteko balioak: kideen orduak = guztira; atal bakoitzeko zutabea = atalaren orduak; ehunekoak = % 100
    const hhR = fit(rows.map(r => r.hh), grand, 0.1);
    const pctR = fit(rows.map(r => r.hh / grand * 100), 100, 1);
    const colR = A.map((a, i) => i < A.length - 1 ? fit(rows.map(r => r.byA[i]), a.h, 0.1) : null);
    rows.forEach((r, j) => {
      r.hhR = hhR[j]; r.pctR = pctR[j];
      r.byAR = A.map((a, i) => colR[i] ? colR[i][j] : 0);
      if (A.length) r.byAR[A.length - 1] = Math.round((r.hhR - sum(r.byAR.slice(0, -1), x => x)) * 10) / 10;
      const cv = fit(r.codes.map(c => c[1]), sum(r.codes, c => c[1]), 0.1);
      r.codesR = r.codes.map((c, i) => [c[0], cv[i]]);
    });
    const max = Math.max(...rows.map(r => r.hh));
    $("#team").innerHTML = `
      <ul class="legend t-leg">${A.map((a, i) => `<li><i class="dot a${i}"></i>${esc(a.izena)}</li>`).join("")}</ul>
      ${rows.map(r => `
      <article class="mate">
        <div class="mate-id"><span class="av ${pc(r.nm)}" aria-hidden="true">${esc(r.nm.slice(0, 2))}</span><div><h3>${esc(r.nm)}</h3><p>${r.mine.length} ataza, ${r.done} eginda</p></div></div>
        <div class="mate-load">
          <p class="mate-h"><b>${fH(r.hhR)}</b><span>% ${r.pctR}</span></p>
          <div class="mate-bar" style="width:${r.hh / max * 100}%">${r.byA.map((x, i) => x ? `<i class="a${i}" style="flex:${x}" title="${esc(A[i].izena)}: ${fH(r.byAR[i])}"></i>` : "").join("")}</div>
          <p class="mate-a">${r.byAR.map((x, i) => `${esc(A[i].izena)}: ${fH(x)}`).join("<span> / </span>")}</p>
        </div>
        <ul class="mate-tags" aria-label="Irakasgai nagusiak">${r.codesR.map(([k, v]) => `<li title="${esc(P.moduluak[k] || k)}"><span class="code">${esc(k)}</span>${fH(v)}</li>`).join("")}</ul>
      </article>`).join("")}
      <p class="team-foot">Guztira ${fH(grand)} (${A.map(a => `${esc(a.izena)}: ${fH(a.h)}`).join(", ")}). Batez beste ${fH(grand / TEAM.length)} kide bakoitzeko (% ${Math.round(100 / TEAM.length)}).</p>`;
  }

  // ---------- Erloju bizia ----------
  const live = $("#live");
  function updateClock() {
    const n = new Date(), f = dayFrac();
    if (live) live.innerHTML = `<i class="pulse" aria-hidden="true"></i><b>Orain</b> ${WDL[n.getDay()]}, ${fL(TODAY)} · <time>${hhmm(n, true)}</time>`;
    const gl = $("#gantt .g-now i"); if (gl) { gl.style.left = f * 100 + "%"; gl.firstChild.textContent = hhmm(n); }
    const ln = $("#line .ln-now"); if (ln) ln.style.left = X(TODAY + f * DAY) + "%";
  }
  function tick() {
    const t = todayUTC();
    if (t !== TODAY) {          // eguna aldatu da (gauerdia): dena berriro kalkulatu
      TODAY = t;
      const c = A.findIndex(a => TODAY <= a.e);
      if (c >= 0 && TODAY >= A[c].s) gai = c;
      renderAll(true);
    } else updateClock();
  }
  setInterval(tick, 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });

  // Beste fitxa batean aldatzen bada, hemen ere eguneratu
  window.addEventListener("storage", e => {
    if (e.key !== LS) return;
    store = loadStore(); applyProgress(); renderAll();
  });

  // ---------- Dena marraztu ----------
  function renderAll(scrollToday) {
    drawFacts(); drawLine(); drawPhases(); drawNow(); drawGantt(!!scrollToday);
    drawTables(); drawRubric(); drawTeam(); drawSave();
  }
  renderAll(true);

  // ---------- Kodeak ----------
  $("#codes").innerHTML = Object.entries(P.moduluak).filter(([k]) => k !== "AURK")
    .map(([k, v]) => `<div><dt><span class="code">${esc(k)}</span></dt><dd>${esc(v)}</dd></div>`).join("");

  // ---------- Dokumentuak ----------
  // Irakasgaika taldekatuta. Irakasgai bakoitzak bere esteka du (#dok-esj, #dok-he...):
  // esteka horrekin irekita, irakasgai horren dokumentuak bakarrik erakusten dira.
  const DOCS = P.dokumentuak || [];
  const docBox = $("#docs");
  if (docBox) {
    const kodeak = Object.keys(P.moduluak).filter(k => DOCS.some(x => x.kodea === k));
    const slug = k => "dok-" + k.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const base = () => location.href.split("#")[0];

    const nav = el("nav", "tabs doc-tabs");
    nav.setAttribute("aria-label", "Irakasgaiak");
    nav.innerHTML = `<a class="tab" href="#dokumentuak" data-k="">Guztiak <span>${DOCS.length}</span></a>` +
      kodeak.map(k => `<a class="tab" href="#${slug(k)}" data-k="${esc(k)}" title="${esc(P.moduluak[k])}">${esc(k)} <span>${DOCS.filter(x => x.kodea === k).length}</span></a>`).join("");
    docBox.append(nav);

    // Atalaren araberako iragazkia (2.1 / 2.2): dokumentu bakoitza zein ataletan entregatu zen
    const atalak = [...new Set(DOCS.map(x => x.atala).filter(Boolean))].sort();
    let atalaSel = "", curK = "";
    const pill = a => a ? `<span class="doc-atala" title="Erronka ${esc(a)}">${esc(a)}</span>` : "";
    const anav = el("div", "doc-atalak");
    if (atalak.length > 1) {
      anav.innerHTML = `<span class="lbl">Atala</span>` + ["", ...atalak].map(a =>
        `<button type="button" data-a="${esc(a)}">${a ? "Erronka " + esc(a) : "Guztiak"} <span>${a ? DOCS.filter(x => x.atala === a).length : DOCS.length}</span></button>`).join("");
      docBox.append(anav);
    }

    const layout = el("div", "doc-layout");
    let n = 0;
    const idx = el("nav", "doc-index");
    idx.setAttribute("aria-label", "Dokumentuen aurkibidea");
    idx.innerHTML = `<h3>Aurkibidea</h3><ol>${kodeak.map(k => {
      const ds = DOCS.filter(x => x.kodea === k);
      return `<li><a href="#${slug(k)}"><span class="code">${esc(k)}</span>${esc(P.moduluak[k])}</a>
        <ol>${ds.map(x => `<li data-atala="${esc(x.atala || "")}"><a href="#dok-${++n}">${pill(x.atala)}${esc(x.izenburua)}</a></li>`).join("")}</ol></li>`;
    }).join("")}</ol>`;
    layout.append(idx);

    const main = el("div", "doc-main");
    n = 0;
    const groups = {};
    kodeak.forEach(k => {
      const g = el("div", "doc-group");
      g.id = slug(k);
      const h = el("h3", "doc-gh", `<span class="code">${esc(k)}</span>${esc(P.moduluak[k])}`);
      const cp = el("button", "doc-link", "Esteka kopiatu");
      cp.type = "button";
      cp.title = "Irakasgai honen dokumentuen esteka kopiatu";
      cp.addEventListener("click", async () => {
        const url = base() + "#" + slug(k);
        try { await navigator.clipboard.writeText(url); cp.textContent = "Esteka kopiatuta"; }
        catch (e) { cp.textContent = url; }
        setTimeout(() => { cp.textContent = "Esteka kopiatu"; }, 2500);
      });
      h.append(cp);
      g.append(h);
      const list = el("div", "doc-list");
      DOCS.filter(x => x.kodea === k).forEach(x => {
        const c = el("article", "doc");
        c.id = `dok-${++n}`;
        c.dataset.k = k;
        c.dataset.atala = x.atala || "";
        const izena = x.fitxategia.split("/").pop();
        const ext = izena.split(".").pop().toUpperCase();
        c.innerHTML = `
          <div class="doc-top">
            <span class="doc-ico ${ext === "DOCX" ? "w" : "o"}" aria-hidden="true">${esc(ext)}</span>
            <div class="doc-txt"><h4>${pill(x.atala)}${esc(x.izenburua)}</h4><p>${esc(x.azalpena)}</p>
              <p class="doc-file">${esc(izena)}, ${x.kb} KB</p></div>
          </div>
          <div class="doc-act">
            <a class="btn" href="${encodeURI(x.fitxategia)}" download>Deskargatu</a>
            ${x.aurkibidea && x.aurkibidea.length ? `<details class="doc-toc"><summary>Aurkibidea (${x.aurkibidea.length} atal)</summary><ul>${x.aurkibidea.map(t => `<li>${esc(t)}</li>`).join("")}</ul></details>` : ""}
          </div>`;
        list.append(c);
      });
      g.append(list);
      main.append(g);
      groups[slug(k)] = { k, g };
    });
    layout.append(main);
    docBox.append(layout);
    if (!DOCS.length) docBox.innerHTML = `<p class="empty big">Oraindik ez dago dokumenturik.</p>`;

    const show = k => {
      curK = k || "";
      const ok = el => !atalaSel || el.dataset.atala === atalaSel;
      main.querySelectorAll(".doc").forEach(c => { c.hidden = !ok(c); });
      idx.querySelectorAll("li[data-atala]").forEach(li => { li.hidden = !ok(li); });
      kodeak.forEach(kk => {
        const g = groups[slug(kk)].g;
        g.hidden = (!!k && kk !== k) || ![...g.querySelectorAll(".doc")].some(ok);
        const ix = idx.querySelector(`a[href="#${slug(kk)}"]`);
        if (ix) ix.parentElement.hidden = ![...g.querySelectorAll(".doc")].some(ok);
      });
      [...anav.querySelectorAll("button")].forEach(b => b.classList.toggle("on", b.dataset.a === atalaSel));
      layout.classList.toggle("one", !!k);
      [...nav.children].forEach(a => a.classList.toggle("on", a.dataset.k === (k || "")));
    };
    const route = scroll => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (groups[h]) {
        show(groups[h].k);
        if (scroll) $("#dokumentuak").scrollIntoView();
      } else {
        show("");
        const card = h && /^dok-\d+$/.test(h) ? document.getElementById(h) : null;
        if (card && scroll) card.scrollIntoView();
      }
    };
    anav.addEventListener("click", e => {
      const b = e.target.closest("button[data-a]");
      if (!b) return;
      atalaSel = b.dataset.a; show(curK);
    });
    window.addEventListener("hashchange", () => route(true));
    route(true);
  }

  // ---------- Nabigazioa ----------
  const links = [...document.querySelectorAll("#nav a")];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => {
      const on = l.getAttribute("href") === "#" + e.target.id;
      l.classList.toggle("on", on);
      if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
    });
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
})();
