/* Browser-Test für ein gebautes Heft (heftunabhängig).
   Aufruf: node tests/test_heft.js dist/heft3f_interaktiv.html [screenshot-ordner]
   Umgebung: PW_PATH = Pfad zum playwright-Modul, CHROME_PATH = Chromium (optional), QUIET=1 nur Fehler */
const path = require("path");
const { chromium } = require(process.env.PW_PATH || "playwright");

const file = path.resolve(process.argv[2]);
const shots = process.argv[3];
const url = "file://" + file;
let fails = 0;
const quiet = !!process.env.QUIET;
const ok = (cond, msg) => { if (!cond || !quiet) console.log((cond ? "  ✔ " : "  ✘ ") + msg); if (!cond) fails++; };

/* SCORM-1.2-Attrappe: speichert in localStorage („__lms“), damit ein Neuladen wie ein neuer Moodle-Start wirkt */
/* LearningView-Attrappe: Gastseite unter https://learningview.org, das Heft läuft im iframe.
   Prüft die Regeln der Embed-API: data ist ein String, Speichern nie überlappend, Abstand ≥ 2 s, nur im Modus student. */
const LVHOST = `<!DOCTYPE html><html><body><script>
window.__lvMode = new URLSearchParams(location.search).get("mode") || "student";
const K = "__lvData", O = "https://learningview.org"; window.__lv = { saves: 0, bad: [], score: null, asks: [], lastSave: 0, open: false };
addEventListener("message", e => { const f = document.querySelector("iframe"); if (!f || e.source !== f.contentWindow) return; const d = e.data, L = window.__lv;
  if (d && d.result) { L.score = d.result.score; return; }
  const type = (d && (d.type || d.action)) || d; L.asks.push(type);
  if (type === "getAnswerData") f.contentWindow.postMessage({ type: "sendAnswerData", data: (window.name.startsWith(K) ? window.name.slice(K.length) : "") }, O);
  else if (type === "saveAnswerData") {
    if (typeof d.data !== "string") L.bad.push("data kein String"); if (L.open) L.bad.push("Speichern überlappt");
    if (L.lastSave && Date.now() - L.lastSave < 1900) L.bad.push("Abstand " + (Date.now() - L.lastSave) + " ms");
    if (window.__lvMode !== "student") L.bad.push("Speichern im Modus " + window.__lvMode);
    if (new TextEncoder().encode(d.data).length > 1048576) L.bad.push("zu groß");
    L.open = true; L.lastSave = Date.now(); L.saves++; window.name = K + d.data;
    setTimeout(() => { L.open = false; f.contentWindow.postMessage("SAVED", O); }, 150); }
  else if (type === "getSelectedStudent") f.contentWindow.postMessage({ type: "sendSelectedStudent", data: { studentId: "7", name: "Mia", surname: "M." } }, O);
});
<\/script><iframe src="/heft.html" style="width:1050px;height:850px;border:0"></iframe></body></html>`;
const scormMock = () => {
  // window.name übersteht ein Neuladen sofort (localStorage wird von Chromium unter Last evtl. erst später festgeschrieben)
  const K = "__lms", d = JSON.parse((window.name.startsWith("__lms:") ? window.name.slice(6) : "") || localStorage.getItem(K) || "{}");
  const data = Object.assign({ "cmi.core.student_name": "Muster, Mia", "cmi.core.student_id": "42", "cmi.core.lesson_status": "not attempted", "cmi.interactions._count": "0" }, d);
  const persist = () => { const j = JSON.stringify(data); localStorage.setItem(K, j); window.name = "__lms:" + j; };
  window.__lmsLog = [];
  window.API = {
    LMSInitialize: () => "true", LMSFinish: () => { persist(); return "true"; }, LMSCommit: () => { persist(); return "true"; },
    LMSGetValue: k => data[k] ?? "", LMSGetLastError: () => "0", LMSGetErrorString: () => "", LMSGetDiagnostic: () => "",
    LMSSetValue: (k, v) => {
      if (k === "cmi.suspend_data" && v.length > 4096) { window.__lmsLog.push("TOO LONG " + v.length); return "false"; }
      if (k.endsWith(".id") && !/^[A-Za-z0-9_\-]{1,255}$/.test(v)) window.__lmsLog.push("BAD ID " + v);
      const m = k.match(/^cmi\.interactions\.(\d+)\./); if (m) data["cmi.interactions._count"] = String(Math.max(+data["cmi.interactions._count"], +m[1] + 1));
      data[k] = String(v); return "true";
    },
  };
};

/** Löst die aktuelle Seite vollständig: Lücken, Auswahl, Material, Selbsteinschätzung */
async function solvePage(page, smile = 0) {
  const pno = await page.evaluate(() => CUR + 1);
  // gesperrte Felder (Zwischenschritte) werden erst nach den Schritten davor frei: in Runden füllen
  const seen = new Set();
  for (let round = 0; round < 12; round++) {
  const keys = (await page.$$eval("#main input.bl:not([readonly]):not([type=hidden]):not(:disabled)", els => els.map(e => e.dataset.k))).filter(k => !seen.has(k));
  if (!keys.length) break;
  for (const k of keys) { seen.add(k);
    let ans = await page.evaluate(k => (ALLB.find(b => b.key === k) || {}).ans, k);
    if (ans == null) continue;
    if (/^~any/.test(ans)) { const [g, l] = ans.split("="); const used = await page.$$eval("#main input.bl", (els, g) => els.filter(e => e.dataset.grp === g).map(e => e.value.trim()), g); ans = l.split("/").find(x => !used.includes(x)); }
    else if (ans[0] === "~") { const m = ans.match(/~(gt|lt|in)(\d+)(?:_(\d+))?/); ans = String(m[1] === "lt" ? +m[2] - 1 : +m[2] + 1); }
    const loc = page.locator(`#main input.bl[data-k="${k}"]`);
    await loc.fill(""); await loc.type(ans); await loc.press("Enter");
  } }
  for (const c of await page.locator("#main .task .cmp:not(.ex)").all()) {
    const ans = await c.evaluate(e => ALLB.find(b => b.key === e.querySelector("input").dataset.k).ans);
    await c.locator(".cc", { hasText: ans }).click();
  }
  for (const ch of await page.locator("#main .task .choice[data-k]").all()) {
    const ans = await ch.evaluate(e => ALLB.find(b => b.key === e.dataset.k).ans);
    await ch.locator(".opt").nth(+ans).click();
  }
  const specs = await page.evaluate(() => VKEYS.filter(k => k.startsWith(CUR + ".")).map(k => { const s = VSPEC[k]; return { t: s._t, g: s.g, mode: s.mode, target: s.target, n: s.n, from: s.from, to: s.to, xz: s.xz, xe: s.xe }; }));
  const boxes = page.locator("#main .task .vis.need");
  const cnt = await boxes.count();
  ok(cnt === specs.length, `Seite ${pno}: ${cnt} Material-Aufgaben (erwartet ${specs.length})`);
  for (let i = 0; i < cnt; i++) {
    const box = boxes.nth(i), sp = specs[i];
    if (sp.t === "str" && sp.mode === "add") for (let j = 0; j < sp.target; j++) await box.locator(".strip.s-e").first().click();
    if (sp.t === "str" && sp.mode === "strike") for (let j = 0; j < sp.target; j++) await box.locator(".strip.s-g").last().click();
    if (sp.t === "f" && sp.mode === "mirror") for (let j = 0; j < sp.target; j++) await box.locator(".cell").nth(10 + j).click();
    if (sp.t === "f" && sp.mode === "add") for (let j = 0; j < sp.target; j++) await box.locator(".cell.tap:not(.r)").first().click();
    if (sp.t === "f" && sp.mode === "strike") for (let j = 0; j < sp.target; j++) await box.locator(".cell.tap.g").last().click();
    if (sp.t === "bnd") for (let j = 0; j < Math.floor(sp.n / (sp.g || 10)) * (sp.g || 10); j++) await box.locator("g.ball").filter({ has: page.locator('circle[opacity="0.55"]') }).first().click();
    if (sp.t === "st") { for (let j = 0; j < Math.floor(sp.n / 10); j++) await box.locator("td.tap").nth(0).click({ position: { x: 6, y: 6 } }); for (let j = 0; j < sp.n % 10; j++) await box.locator("td.tap").nth(1).click({ position: { x: 6, y: 6 } }); }
    if (sp.t === "gs" && sp.mode === "strike") { for (let j = 0; j < sp.xz; j++) await box.locator(".ln.tap:not(.x)").last().click(); for (let j = 0; j < sp.xe; j++) await box.locator(".dt button:not(.x)").last().click(); }
    if (sp.t === "gs" && sp.mode === "lay") { for (let j = 0; j < Math.floor(sp.n / 10); j++) await box.locator("text=＋ Strich").click(); for (let j = 0; j < sp.n % 10; j++) await box.locator("text=＋ Punkt").click(); }
    if (sp.t === "weg") { const d = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return s.to - s.from; }, i); const tens = Math.trunc(d / 10), ones = d - 10 * tens;
      for (let j = 0; j < Math.abs(tens); j++) await box.locator(`button[aria-label="${tens > 0 ? "10 weiter" : "10 zurück"}"]`).click();
      for (let j = 0; j < Math.abs(ones); j++) await box.locator(`button[aria-label="${ones > 0 ? "1 weiter" : "1 zurück"}"]`).click(); }
    if (sp.t === "rr") { const t = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return rrStruct(s.target, s.rows); }, i);
      for (let r = 0; r < t.length; r++) { const cur = await box.evaluate((b, r) => S.fld[VKEYS.filter(k => k.startsWith(CUR + "."))[[...document.querySelectorAll("#main .task .vis.need")].indexOf(b)]], r); const now = cur ? (cur[r] === "a" ? 10 : +cur[r]) : null;
        const st = now ?? (await page.evaluate(i => rrStruct(VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].start || 0, VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].rows), i))[r];
        if (st !== t[r]) await box.locator("g.rb").nth(r * 10 + (t[r] > st ? t[r] - 1 : t[r])).click(); } }
    if (sp.t === "pk") { const okl = await page.evaluate(i => VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].ok, i); for (const o of okl) await box.locator(".pko", { hasText: new RegExp("^" + String(o).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$") }).click(); }
    if (sp.t === "perl") { await box.locator("circle.pb.tap").last().click(); }
    if (sp.t === "grp") { const g = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return [s.target, s.start]; }, i);
      for (let j = 0; j < g[0].length; j++) for (let k = g[1][j]; k < g[0][j]; k++) await box.locator(".gcol").nth(j).locator('button[aria-label="eins dazu"]').click(); }
    if (sp.t === "arr") { const g = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return [s.r, s.c, s.C]; }, i);
      for (let r = 0; r < g[0]; r++) for (let c = 0; c < g[1]; c++) await box.locator(".ad").nth(r * g[2] + c).click(); }
    if (sp.t === "seq" || sp.t === "gmu" || sp.t === "dots") {
      const plan = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]];
        if (s._t === "seq") { if (s.mode === "find") return { clicks: [s.wrong] }; const bl = s.mode === "fill" ? range(s.given, s.tokens.length - 1) : s.missing; return { cyc: bl.map((b, j) => [j, s.palette.indexOf(s.tokens[b]) + 1]) }; }
        if (s._t === "gmu") { const t = gmuTarget(s); return { gm: [...t].flatMap((x, k) => Array(+x).fill(k)) }; }
        return { dots: s.order }; }, i);
      if (plan.clicks) for (const c of plan.clicks) await box.locator(".sc").nth(c).click();
      if (plan.cyc) for (const [j, n] of plan.cyc) for (let r = 0; r < n; r++) await box.locator(".sc.blank").nth(j).click();
      if (plan.gm) for (const k of plan.gm) await box.locator("button.gm").nth(k).click();
      if (plan.dots) for (const d of plan.dots) await box.locator("g.dp").nth(d).dispatchEvent("click");
    }
    if (["tisch", "feld4", "regal", "gweg"].includes(sp.t)) {
      const plan = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]];
        if (s._t === "tisch") return { tz: s.pos === "ueber" ? "über" : s.pos };
        if (s._t === "feld4") return { f4: ["ol", "or", "ul", "ur"].indexOf(s.ok[0]) };
        if (s._t === "regal") return { f4: ["ol", "om", "or", "ml", "mm", "mr", "ul", "um", "ur"].indexOf(s.ok[0]) };
        const p = []; let [r, c] = s.start; while (c !== s.ziel[1]) { c += Math.sign(s.ziel[1] - c); p.push(r * s.cols + c); } while (r !== s.ziel[0]) { r += Math.sign(s.ziel[0] - r); p.push(r * s.cols + c); } return { gw: p }; }, i);
      if (plan.tz) await box.locator(`g.tz[aria-label="${plan.tz}"]`).dispatchEvent("click");
      if (plan.f4 != null) await box.locator(".f4c").nth(plan.f4).click();
      if (plan.gw) for (const k of plan.gw) await box.locator(".gwc").nth(k).click();
    }
    if (["bw", "turm", "ecken"].includes(sp.t)) {
      const plan = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return s._t === "bw" ? { bw: s.ok } : s._t === "turm" ? { turm: s.h } : { ecken: 8 }; }, i);
      if (plan.bw) for (const k of plan.bw) await box.locator(".bwi").nth(k).click();
      if (plan.turm) for (let c = 0; c < plan.turm.length; c++) for (let k = 0; k < plan.turm[c]; k++) await box.locator(".tcol").nth(c).locator("button").first().click();
      if (plan.ecken) for (let k = 0; k < 8; k++) await box.locator("g.ek").nth(k).dispatchEvent("click");
    }
    if (sp.t === "wfl") { const f = await page.evaluate(n => WFACE[n][0], sp.n); for (let j = 0; j < 9; j++) if (f[j] === "1") await box.locator(".wfp").nth(j).click(); }
    if (sp.t === "ei") for (let j = 0; j < sp.target; j++) await box.locator(".eic.tap:not(.r)").first().click();
    if (sp.t === "ord") { const o = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return s.words.slice(s.given); }, i); for (const w of o) await box.locator(".ordpool button.ordw", { hasText: w }).first().click(); }
    if (sp.t === "mal") { const sp2 = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return { tg: s.target, g: s.given, keys: typeof s.color === "object" ? Object.keys(s.color) : ["1"] }; }, i); for (let j = 0; j < sp2.tg.length; j++) { if (typeof sp2.g === "string" ? sp2.g[j] === "1" : j < sp2.g) continue; const c = sp2.keys.indexOf(sp2.tg[j]) + 1; for (let q = 0; q < c; q++) await box.locator(".mlc").nth(j).click(); } }
    if (sp.t === "xs") { const k = await page.evaluate(i => VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].k, i); for (let j = 0; j < k; j++) await box.locator("button.xsb:not(.x):not(.o)").last().click(); }
    if (sp.t === "krs") { const k = await box.locator("button.krb").count(); for (let j = 0; j < k; j++) await box.locator("button.krb:not(.on)").first().click(); }
    if (sp.t === "spur") { const T = await page.evaluate(i => spurStrokes(VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].d), i);
      const cv = box.locator("canvas.spc"); await cv.scrollIntoViewIfNeeded(); const sw = await page.evaluate(i => spurW(VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].d), i), bb = await cv.boundingBox(), sx = bb.width / sw, sy = bb.height / 140;
      for (const st of T) { await page.mouse.move(bb.x + st[0][0] * sx, bb.y + st[0][1] * sy); await page.mouse.down();
        for (let k = 2; k < st.length; k += 2) await page.mouse.move(bb.x + st[k][0] * sx, bb.y + st[k][1] * sy);
        await page.mouse.move(bb.x + st[st.length - 1][0] * sx, bb.y + st[st.length - 1][1] * sy); await page.mouse.up(); } }
    if (sp.t === "farbe") { const t = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return s.shapes.map(x => s.palette.indexOf(x[5]) + 1); }, i);
      for (let j = 0; j < t.length; j++) for (let r = 0; r < t[j]; r++) await box.locator("g.fs").nth(j).dispatchEvent("click"); }
    if (sp.t === "geo") { const v = await page.evaluate(i => VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].v, i);
      for (const [r, c] of [...v, v[0]]) await box.locator(`g.gn[aria-label="Nagel Zeile ${r + 1}, Spalte ${c + 1}"]`).dispatchEvent("click"); }
    if (sp.t === "netz") { const k = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return s.ok[0]; }, i); const [r, c] = k.split(",").map(Number);
      await box.locator(`button.gm[aria-label="Zeile ${r + 1}, Spalte ${c + 1}"]`).click(); }
    if (sp.t === "geld") { const g = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; if (s.exact) { const A = [...s.allowed].sort((a, b) => b - a); const dfs = (t, k, st, acc) => { if (k === 0) return t === 0 ? acc : null; for (let j = st; j < A.length; j++) if (A[j] <= t) { const r = dfs(t - A[j], k - 1, j, [...acc, A[j]]); if (r) return r; } return null; }; return dfs(s.target, s.exact, 0, []); }
        let t = s.target; const out = []; for (const v of [...s.allowed].sort((a, b) => b - a)) while (t >= v) { out.push(v); t -= v; } return out; }, i);
      for (const v of g) await box.locator(`.gpal button[aria-label="${v >= 100 ? v / 100 + " €" : v + " ct"} dazulegen"]`).click(); }
    if (sp.t === "geldb") { const order = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; const idx = s.vals.map((v, j) => j), used = new Set(), out = [];
        const find = (t, start, acc) => { if (t === 0) return acc; for (let j = start; j < idx.length; j++) if (!used.has(j) && s.vals[j] <= t) { used.add(j); const r = find(t - s.vals[j], j + 1, [...acc, j]); if (r) return r; used.delete(j); } return null; };
        for (let k = 0; k < Math.floor(s.vals.reduce((a, b) => a + b, 0) / s.g); k++) out.push(...find(s.g, 0, [])); return out; }, i);
      for (const j of order) await box.locator(".gbx").nth(j).click(); }
    if (sp.t === "uhr") { const u = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return [s.h, s.m, s.which]; }, i);
      const num = n => box.locator("g.cn").nth(((n + 11) % 12));
      if (u[2] === "beide") { await box.locator("text=kleiner Zeiger").click(); await num(u[0]).dispatchEvent("click"); await box.locator("text=großer Zeiger").click(); await num(u[1] / 5 || 12).dispatchEvent("click"); }
      else if (u[2] === "klein") await num(u[0]).dispatchEvent("click"); else await num(u[1] / 5 || 12).dispatchEvent("click"); }
    if (sp.t === "strl") { const cm = await page.evaluate(i => VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].cm, i); await box.locator(`rect.stap[data-cm="${cm}"]`).dispatchEvent("click"); }
    if (sp.t === "strich") { const n = await page.evaluate(i => VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].n, i); for (let k = 0; k < n; k++) await box.locator(".sadd").click(); }
    if (sp.t === "kombi") { const [T, B] = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return [s.top.length, s.bot.length]; }, i);
      let k = 0; for (let a = 0; a < T; a++) for (let b = 0; b < B; b++) { for (let x = 0; x <= a; x++) await box.locator(`button[aria-label="Möglichkeit ${k + 1} oben"]`).click(); for (let x = 0; x <= b; x++) await box.locator(`button[aria-label="Möglichkeit ${k + 1} unten"]`).click(); k++; } }
    if (sp.t === "rad") { const n = await page.evaluate(i => VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]].n, i); for (let k = 0; k < n; k++) { await box.locator(`path.rseg[data-i="${k}"]`).dispatchEvent("click"); if (k === n - 1) await box.locator(`path.rseg[data-i="${k}"]`).dispatchEvent("click"); } }
    if (sp.t === "zeb") { const z = await page.evaluate(i => VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]], i);
      if (z.mode === "add") { for (let k = 0; k < (z.ah || 0); k++) await box.locator("button", { hasText: "+ Hunderter" }).click(); for (let k = 0; k < z.az; k++) await box.locator("button", { hasText: "+ Zehner" }).click(); for (let k = 0; k < z.ae; k++) await box.locator("button", { hasText: "+ Einer" }).click(); }
      else { for (let k = 0; k < (z.xh || 0); k++) await box.locator('g.zbi[data-t="h"]').nth(0).dispatchEvent("click"); for (let k = 0; k < z.xz; k++) await box.locator('g.zbi[data-t="z"]').nth(0).dispatchEvent("click"); for (let k = 0; k < z.xe; k++) await box.locator('g.zbi[data-t="e"]').nth(0).dispatchEvent("click"); } }
    if (sp.t === "sth" || sp.t === "skz") { const d = await page.evaluate(i => { const s = VSPEC[VKEYS.filter(k => k.startsWith(CUR + "."))[i]]; return digitsOf(s.n, s._t === "skz" ? "HZE" : s.cols); }, i);
      if (sp.t === "sth") { for (let c = 0; c < d.length; c++) for (let k = 0; k < d[c]; k++) await box.locator("button.sthC").nth(c).click(); }
      else { const L = ["+ □", "+ |", "+ •"]; for (let c = 0; c < 3; c++) for (let k = 0; k < d[c]; k++) await box.locator("button", { hasText: L[c] }).click(); } }
    if (TESTHOOKS[sp.t]) await TESTHOOKS[sp.t](page, box, sp);
    ok(await box.evaluate(b => b.classList.contains("ok")), `  Material ${i + 1} (${sp.t}/${sp.mode || "bündeln"}) richtig erkannt`);
  }
  for (const bz of await page.locator("#main .blitz").all()) {
    for (let r = 0; r < 12; r++) {
      const btn = bz.locator("button.big"); if ((await btn.textContent()).includes("Nochmal")) break;
      await btn.click();
      const n = await bz.evaluate(b => b.querySelectorAll('circle[r="8"][stroke="#333"]').length || b.querySelectorAll(".cell.g").length);
      const inp = bz.locator("input.bl"); await inp.waitFor({ state: "visible" }); await page.waitForFunction(i => !i.disabled, await inp.elementHandle());
      await inp.fill(String(n)); await inp.press("Enter");
    }
  }
  const sm = page.locator("#main .smile");
  for (let i = 0; i < await sm.count(); i++) await sm.nth(i).locator("button").nth(smile).click();
}
/* Lösungswege für weitere Material-Typen späterer Hefte */
const TESTHOOKS = {};
module.exports = { TESTHOOKS };

(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("dialog", d => d.accept());

  await page.goto(url);
  const hid = await page.evaluate(() => HEFT_ID);
  console.log(`== ${hid}: 1) Offline-Start, alle Seiten richtig lösen`);
  await page.fill(".start input", "Testkind");
  await page.click("text=Los geht's");
  /* Material: jedes Werkzeug öffnen, einige Bedienelemente antippen, wieder schließen */
  const tools = await page.evaluate(() => TLIST.map(t => t.n));
  await page.click("#toolBtn");
  for (let i = 0; i < tools.length; i++) {
    await page.evaluate(i => { TCUR = i; drawTool(); }, i);
    for (let k = 0; k < 6; k++) {
      const els = await page.$$("#tool .tbody button:not([disabled]), #tool .tbody svg .tap");
      if (!els.length) break;
      const el = els[(k * 5 + 2) % els.length];
      if (/schließen|weglegen/.test(await el.evaluate(e => e.textContent || ""))) continue;
      await el.click({ timeout: 2000, force: true }).catch(() => {});
    }
    ok(await page.$eval("#tool .tbody", e => e.children.length > 0 && !/\bnull\b|undefined|NaN/.test(e.textContent)), `Material ${tools[i]}: wird angezeigt`);
  }
  await page.evaluate(() => { closeTool(); rulerOff(); });
  const nPages = await page.evaluate(() => PAGES.length);
  console.log(`   ${nPages} Seiten, ${await page.evaluate(() => TOTAL)} Wertungen (Lücken + Legeaufgaben), ${await page.evaluate(() => VKEYS.length)} Material-Aufgaben`);
  for (let p = 0; p < nPages; p++) {
    await page.evaluate(p => renderPage(p), p);
    await solvePage(page);
    const st = await page.evaluate(() => pageStats(CUR));
    ok(st.ok === st.total, `Seite ${p + 1}: ${st.ok}/${st.total} richtig`);
    const open = await page.$$eval("#main .task .item:not(.ex):not(.done):not(.free)", els => els.map(e => e.textContent.slice(0, 40)));
    ok(open.length === 0, `Seite ${p + 1}: alle Aufgaben grün ${open.length ? JSON.stringify(open) : ""}`);
    await page.waitForTimeout(150);
    if (shots) await page.screenshot({ path: `${shots}/${hid}_s${String(p + 1).padStart(2, "0")}.png`, fullPage: true });
  }
  const tot = await page.evaluate(() => totals());
  ok(tot.ok === tot.total, `Gesamt ${tot.ok}/${tot.total}`);

  console.log("2) Fehleingaben werden protokolliert");
  const k = await page.evaluate(() => { for (const b of ALLB) { if (!/^\d+$/.test(b.ans) || b.key.includes(".f") || b.key.endsWith(".c")) continue; renderPage(+b.key.split(".")[0]); const el = document.querySelector(`#main input.bl[data-k="${b.key}"]`); if (el && !el.disabled && !el.readOnly) return b.key; } return null; });
  if (k) {
  const inp = page.locator(`#main input.bl[data-k="${k}"]`);
  const right = await inp.evaluate(e => ALLB.find(b => b.key === e.dataset.k).ans);
  const wrong = right === "1" ? "2" : "1".repeat(right.length) === right ? "2".repeat(right.length) : "1".repeat(right.length);
  await inp.fill(""); await inp.type(wrong); await inp.press("Enter");
  ok(await inp.evaluate(e => e.classList.contains("bad")), `falsche Eingabe ${wrong} wird orange`);
  await inp.fill(""); await inp.type(right); await inp.press("Enter");
  const err = await page.evaluate(() => report().pages.flatMap(p => p.errors).find(e => e.given.length));
  ok(!!err, `Auswertung: ${JSON.stringify(err)}`);
  }

  console.log("3) Mehr üben auf jeder Seite");
  for (let p = 0; p < nPages; p++) {
    await page.evaluate(p => renderPage(p), p);
    const b = page.locator(".more button.big");
    if (!await b.count()) continue;
    await b.click(); await b.click();
    const n = await page.locator(".more .item").count();
    ok(n > 0, `Seite ${p + 1}: ${n} Zusatzaufgaben`);
    if (shots && p === nPages - 2) await page.screenshot({ path: `${shots}/${hid}_mehr.png`, fullPage: true });
  }

  console.log("4) Neu laden: Stand bleibt");
  const before = await page.evaluate(() => JSON.stringify({ st: S.st, fok: S.fok, selbst: S.selbst }));
  await page.waitForTimeout(400);
  await page.reload();
  await page.click(".prof button");
  ok(await page.evaluate(() => JSON.stringify({ st: S.st, fok: S.fok, selbst: S.selbst })) === before, "Zustand nach Neuladen identisch");
  for (let p = 0; p < nPages; p++) {
    await page.evaluate(p => renderPage(p), p);
    const need = await page.locator("#main .task .vis.need").count(), okc = await page.locator("#main .task .vis.need.ok").count();
    if (need) ok(need === okc, `Seite ${p + 1}: Material nach Neuladen wieder richtig (${okc}/${need})`);
  }
  await page.evaluate(() => teacher());
  if (shots) await page.screenshot({ path: `${shots}/${hid}_lehrkraft.png`, fullPage: true });
  const csv = await page.evaluate(() => { let out; const o = window.download; window.download = (n, t) => { out = t; }; exportCSV(); window.download = o; return out; });
  ok(csv && csv.split("\n").length === nPages + 1, "CSV-Export mit einer Zeile pro Seite");

  console.log("5) SCORM (Moodle-Attrappe)");
  const ctx2 = await browser.newContext({ viewport: { width: 1100, height: 900 } });
  await ctx2.addInitScript(scormMock);
  const p2 = await ctx2.newPage();
  p2.on("pageerror", e => errors.push("SCORM: " + e));
  p2.on("dialog", d => d.accept());
  await p2.goto(url);
  ok(await p2.locator("#ltiBadge").textContent() === "mit Moodle verbunden", "erkennt Moodle, keine Namenseingabe");
  for (let p = 0; p < nPages; p++) { await p2.evaluate(p => renderPage(p), p); await solvePage(p2, 1); }
  await p2.evaluate(() => sendResults());
  await p2.waitForTimeout(400);
  const lms = await p2.evaluate(() => JSON.parse(localStorage.getItem("__lms")));
  const sd = lms["cmi.suspend_data"] || "";
  ok(sd.length > 0 && sd.length <= 4096, `suspend_data ${sd.length} Zeichen (Grenze 4096)`);
  ok(lms["cmi.core.score.raw"] === "100", `Punktzahl ${lms["cmi.core.score.raw"]} %`);
  ok(lms["cmi.core.lesson_status"] === "completed", `Status ${lms["cmi.core.lesson_status"]}`);
  ok(+lms["cmi.interactions._count"] > 10, `${lms["cmi.interactions._count"]} Interaktionen, z. B. ${lms["cmi.interactions.0.id"]}`);
  const log = await p2.evaluate(() => window.__lmsLog);
  ok(log.length === 0, `Moodle-Schnittstelle ohne Beanstandung ${log.slice(0, 3).join(" | ")}`);
  const snap = () => p2.evaluate(() => JSON.stringify({ st: S.st, fok: S.fok, selbst: S.selbst, fld: S.fld, v: Object.fromEntries(Object.entries(S.v).filter(([k, v]) => v && !k.startsWith("m."))) }));
  const sBefore = await snap();
  await p2.evaluate(() => scormFinish());
  await p2.evaluate(() => localStorage.removeItem(`${HEFT_ID}:v${VERSION}:scorm:42`));   // nur die Moodle-Daten nutzen
  await p2.reload();
  const sAfter = await snap();
  const diff = []; { const A = JSON.parse(sBefore), B = JSON.parse(sAfter); for (const g in A) for (const k of new Set([...Object.keys(A[g]), ...Object.keys(B[g])])) if (JSON.stringify(A[g][k]) !== JSON.stringify(B[g][k])) diff.push(`${g}.${k}: ${JSON.stringify(A[g][k])} → ${JSON.stringify(B[g][k])}`); }
  const dbg = diff.length ? await p2.evaluate(() => ({ scorm: SCORM.on, api: !!SCORM.api, lv: LV.on, name: S && S.name, uid: S && S.uid, sd: (SCORM.api && SCORM.api.LMSGetValue("cmi.suspend_data") || "").length, page: S && S.page, badge: document.querySelector("#ltiBadge").textContent, main: document.querySelector("#main").textContent.slice(0, 60) })) : null;
  ok(diff.length === 0, `aus Moodle vollständig wiederhergestellt (Eingaben, Material, Selbsteinschätzung) ${diff.slice(0, 3).join(" | ")} ${dbg ? JSON.stringify(dbg) : ""}`);
  ok(await p2.evaluate(() => S.name) === "Mia", "Name aus Moodle übernommen");

  console.log("6) Schmales Gerät");
  const p3 = await ctx.newPage(); await p3.setViewportSize({ width: 390, height: 844 });
  p3.on("pageerror", e => errors.push("mobil: " + e));
  await p3.goto(url); await p3.click(".prof button");
  const wide = [];
  for (let p = 0; p < nPages; p++) {
    await p3.evaluate(p => renderPage(p), p);
    const over = await p3.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 2) wide.push(`S${p + 1}:${over}px ` + await p3.evaluate(() => { const w = innerWidth; const el = [...document.querySelectorAll("#main *")].find(e => e.getBoundingClientRect().right > w + 2 && !e.closest(".tabs")); return el ? el.className || el.tagName : "?"; }));
  }
  ok(wide.length === 0, `kein seitliches Scrollen ${wide.join(" ")}`);

  console.log("7) LearningView (Attrappe)");
  {
  const heftHtml = require("fs").readFileSync(file);
  const ctx4 = await browser.newContext({ viewport: { width: 1100, height: 900 } });
  await ctx4.addInitScript(() => { if (window.top !== window) window.learningView = { mode: window.top.__lvMode || "student", appTemplate: "" }; });
  await ctx4.route("https://learningview.org/**", r => new URL(r.request().url()).pathname === "/heft.html" ? r.fulfill({ contentType: "text/html; charset=utf-8", body: heftHtml }) : r.fulfill({ contentType: "text/html; charset=utf-8", body: LVHOST }));
  const p4 = await ctx4.newPage(); p4.on("pageerror", e => errors.push("LearningView: " + e)); p4.on("dialog", d => d.accept());
  const open = async mode => { await p4.goto("https://learningview.org/aufgabe?mode=" + mode);
    await p4.waitForFunction(() => { const f = document.querySelector("iframe"); try { return !!f.contentWindow.document.querySelector("#main .card h1.pt"); } catch (e) { return false; } });
    return p4.frames().find(f => f.url().endsWith("/heft.html")); };
  let fr = await open("student");
  ok(await fr.locator("#ltiBadge").textContent() === "mit LearningView verbunden", "erkennt LearningView (Kind), keine Namenseingabe");
  for (let p = 0; p < Math.min(2, nPages); p++) { await fr.evaluate(p => renderPage(p), p);
    for (let round = 0; round < 12; round++) { const ks = await fr.$$eval("#main input.bl:not([readonly]):not(:disabled):not(.ok)", els => els.map(e => e.dataset.k)); let n = 0;
      for (const k of ks) { const a = await fr.evaluate(k => (ALLB.find(b => b.key === k) || {}).ans, k); if (!a || !/^[\d ]+$/.test(a)) continue; const loc = fr.locator(`#main input.bl[data-k="${k}"]`); await loc.fill(""); await loc.type(a); await loc.press("Enter"); n++; }
      if (!n) break; } }
  const wrongK = await fr.evaluate(() => { const el = [...document.querySelectorAll("#main input.bl:not([readonly]):not(:disabled):not(.ok)")].find(e => /^\d+$/.test((ALLB.find(b => b.key === e.dataset.k) || {}).ans || "")); return el ? el.dataset.k : null; });
  if (wrongK) { const loc = fr.locator(`#main input.bl[data-k="${wrongK}"]`); await loc.fill("1234567"); await loc.press("Enter"); }
  { const want = await fr.evaluate(() => totals().ok); for (let i = 0; i < 40; i++) { await p4.waitForTimeout(500); const l = await p4.evaluate(() => window.__lv); if (l.saves && !l.open && l.score && l.score.raw === want && Date.now() - l.lastSave > 300) break; } }
  await p4.waitForTimeout(2600); // letzte, evtl. noch ausstehende Speicherung abwarten
  const L = await p4.evaluate(() => window.__lv), T = await fr.evaluate(() => totals());
  ok(L.saves > 0 && L.bad.length === 0, `Arbeitsstand an LearningView gesendet (${L.saves}×) ${L.bad.slice(0, 3).join(" | ")}`);
  ok(L.score && L.score.raw === T.ok && L.score.max === T.total, `Punktzahl gemeldet: ${L.score ? L.score.raw + "/" + L.score.max : "–"} (erwartet ${T.ok}/${T.total})`);
  const snapF = f => f.evaluate(() => JSON.stringify({ st: S.st, wrong: S.wrong, v: Object.fromEntries(Object.entries(S.v).filter(([k, v]) => v && !k.startsWith("m."))) }));
  const before = await snapF(fr);
  fr = await open("student");
  ok(await snapF(fr) === before, "aus LearningView vollständig wiederhergestellt");
  const n0 = (await p4.evaluate(() => window.__lv)).saves;
  fr = await open("studentReview");
  ok(await fr.locator("#ltiBadge").textContent() === "Ansicht der Lehrkraft (nur lesen)", "Lehrkraft-Ansicht erkannt");
  ok(await snapF(fr) === before && await fr.evaluate(() => S.name) === "Mia M.", "Lehrkraft sieht die Eingaben des Kindes (Mia M.)");
  ok(await fr.evaluate(() => [...document.querySelectorAll("#main .task")].every(t => t.inert)), "Lehrkraft-Ansicht ist gesperrt");
  await fr.evaluate(() => renderPage(Math.min(1, PAGES.length - 1))); await p4.waitForTimeout(2600);
  const L2 = await p4.evaluate(() => window.__lv);
  ok(L2.saves === 0 && L2.bad.length === 0, `Lehrkraft-Ansicht speichert nichts ${L2.bad.join(" | ")}`);
  fr = await open("preview");
  const L3 = await p4.evaluate(() => window.__lv);
  ok(await fr.locator("#ltiBadge").textContent() === "Vorschau – wird nicht gespeichert" && !L3.asks.includes("getAnswerData"), "Vorschau lädt und speichert nichts");
  await ctx4.close();
  }

  ok(errors.length === 0, `keine JavaScript-Fehler ${errors.length ? JSON.stringify(errors.slice(0, 5)) : ""}`);
  await browser.close();
  console.log(fails ? `${hid}: ${fails} FEHLER` : `${hid}: alle Prüfungen bestanden.`);
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
