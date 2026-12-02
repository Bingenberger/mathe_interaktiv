/* Klasse 4 · Heft 16 F · Mit mehrstelligen Zahlen multiplizieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft16F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   SM(a, k, z): a · k mit z vorgedruckten Nullen · SM2(a, b): je Teilprodukt eine Zeile (verschobene Nullen vorgegeben), Merkzeile für die Addition, Ergebnis */
const HEFT = {
  id: "k4heft16f", nr: "16 F", klasse: 4, version: 1,
  title: "Mit mehrstelligen Zahlen multiplizieren",
  sub: "Mal Zehner, Teilprodukte, zweistellig und dreistellig schriftlich, Fehler finden · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Jedes Teilprodukt bekommt eine eigene Zeile. Die Nullen am Ende nicht vergessen. Dann addieren.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Mal Zehner in zwei Schritten → kurz mit vorgedruckter Null → Teilprodukte als einzelne Aufgaben → zweistellig im Gitter ohne, dann mit Übertrag → Fehler → mal Hunderter → dreistellig → Nullen."],
    ["Typische Hürden", "Die Null am ersten Teilprodukt wird vergessen, dadurch steht es an der falschen Stelle. Die vorgedruckte Null hilft. · Beim Addieren der Teilprodukte fehlen Überträge. Lassen Sie die Kinder mit dem Rechner kontrollieren."],
    ["Interaktive Umsetzung", "Im Gitter steht jedes Teilprodukt in einer eigenen Zeile; daneben steht, welches Teilprodukt es ist. Die verschobenen Nullen sind vorgedruckt. Eine Nullzeile (mal 0) wird weggelassen. Wo beim Addieren ein Übertrag entsteht, gibt es ein Feld in der Zeile „gemerkt“. Bei „Was ist falsch?“ wird die passende Beschreibung angetippt."],
  ],
};
const PL = ["E", "Z", "H", "T", "ZT", "HT", "M"];
const G = fmtN, B = n => `[${G(n)}]`;
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? G(v) : B(v); return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
const pad = (n, C) => String(n).padStart(C, " ").split("").map(x => x.trim());
/** a · (k · 10^z): Nullen vorgedruckt, Merkzeile für die Malüberträge */
const SM = (a, k, z = 0) => { const r = a * k * 10 ** z, C = String(r).length, n = String(a).length, car = Array(C).fill(0); let c = 0;
  for (let i = 0; i < n; i++) { const col = C - 1 - z - i; car[col] = c; c = Math.floor((+String(a)[n - 1 - i] * k + c) / 10); }
  const rows = [[...pad(a, C - z), ...Array(z).fill(""), `· ${k * 10 ** z}`]];
  if (car.some(x => x)) rows.push([...car.map(x => x ? `[${x}]` : ""), "gemerkt"]);
  rows.push([...pad(r, C).map((x, i) => x === "" ? "" : i >= C - z ? "0" : `[${x}]`), "="]);
  return { head: [...PL.slice(0, C).reverse(), ""], ex: [], rows }; };
/** a · b mit Teilprodukten */
const SM2 = (a, b) => { const r = a * b, C = String(r).length, bs = String(b), parts = [];
  bs.split("").forEach((d, i) => { const p = bs.length - 1 - i; if (+d) parts.push([a * +d * 10 ** p, p, +d * 10 ** p]); });
  const rows = parts.map(([v, p, f]) => [...pad(v, C).map((x, i) => x === "" ? "" : i >= C - p ? "0" : `[${x}]`), `${a} · ${f}`]);
  const car = Array(C).fill(0); let c = 0;
  for (let i = C - 1; i >= 0; i--) { car[i] = c; const s = parts.reduce((t, [v]) => t + (+pad(v, C)[i] || 0), 0) + c; c = Math.floor(s / 10); }
  if (parts.length > 1 && car.some(x => x)) rows.push([...car.map(x => x ? `[${x}]` : ""), "gemerkt"]);
  rows.push([...pad(r, C).map(x => `[${x}]`), `= ${a} · ${b}`]);
  return { head: [...PL.slice(0, C).reverse(), ""], ex: [], rows }; };
const T = (list, f = SM2) => list.map(x => f(...x));
const ZWEI = (a, k) => ({ e: [`${a} · ${k} = [${a * k}]`, `[${a * k}] · 10 = ${B(a * k * 10)}`], small: true, lab: `${a} · ${k * 10} in zwei Schritten` });
const TP = (a, b) => { const bs = String(b), parts = bs.split("").map((d, i) => +d * 10 ** (bs.length - 1 - i)).filter(x => x);
  return { e: [`${a} · ${b} = ${B(a * b)}`, ...parts.map(f => `${a} · ${f} = ${B(a * f)}`), `${parts.map(f => B(a * f)).join(" + ")} = ${B(a * b)}`], small: true, lab: `Teilprodukte ${a} · ${b}`,
    gorder: [...parts.map((f, i) => [i + 1, i ? `Rechne jetzt ${a} · ${f}.` : `Rechne zuerst ${a} · ${f}.`]), [parts.length + 1, [...parts.map((_, i) => `Schreibe das ${i + 1}. Teilprodukt ab.`), "Addiere."]], [0, "Schreibe das Ergebnis in die Aufgabe."]] }; };
const FEHLER = ["Übertrag bei der Addition fehlt.", "1. Produkt an der falschen Stelle.", "Falsch multipliziert."];
const FALSCH = (a, b, z1, z2, z, ok) => ({ html: `<div class="sbox" style="font-family:monospace;font-size:18px;line-height:1.35;text-align:right;display:inline-block">${a} · ${b}<br>${z1}<br>${z2}<br><span style="border-top:2px solid #333">${z}</span></div>`, choice: { q: "", opts: FEHLER, ok }, lab: `Fehler ${a} · ${b}` });
const TAB = `<table class="tabw"><tr><th>Freizeitpark</th><th>Erwachsene</th><th>Kinder</th></tr><tr><th>Ganzer Tag</th><td>38 €</td><td>24 €</td></tr><tr><th>Halber Tag</th><td>26 €</td><td>16 €</td></tr></table>`;
const SACH = (t, n, p, ant) => ({ html: `<div class="sbox">${t}</div>`, e: [`Rechnung: ${n} · ${p} € = [${n * p}] €`, `Antwort: ${ant.replace("#", `[${n * p}]`)}`], small: true, lab: t.replace(/<[^>]+>/g, "") });

const PAGES = [
 /* S. 2 */
 { t: "Mal Zehner in zwei Schritten",
   tip: { l: ["428 · 20: Erst mal 2, dann mal 10."], eq: "428 · 2 = 856<br>856 · 10 = 8560" },
   tasks: [
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [[213, 3], [142, 4], [321, 2], [124, 3], [231, 4]].map(([a, k]) => ZWEI(a, k)) },
    { lv: 2, txt: "", cols: 3, items: [[207, 4], [136, 3], [298, 3], [279, 4], [308, 3], [342, 4]].map(([a, k]) => ZWEI(a, k)) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[89, 6], [76, 4], [88, 6], [43, 4], [30, 60], [78, 40]]) },
   ], more: "zwei" },
 /* S. 3 */
 { t: "Mal Zehner kurz",
   tip: { l: ["Kürzer: Die Null schreibe ich zuerst.", "Dann rechne ich mal 2."], eq: "428 · 20 = 8560" },
   tasks: [
    { lv: 1, txt: "Die Null ist schon da.", tables: T([[428, 2, 1], [213, 3, 1], [142, 4, 1], [321, 2, 1]], SM) },
    { lv: 2, txt: "", tables: T([[113, 3, 1], [264, 2, 1], [151, 3, 1], [295, 2, 1], [249, 4, 1], [178, 2, 1]], SM) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[78, 4], [38, 7], [29, 5], [97, 40], [24, 50], [98, 90]]) },
   ], more: "zwei" },
 /* S. 4 */
 { t: "Teilprodukte",
   tip: { l: ["58 · 26: Ich rechne 58 · 20 und 58 · 6.", "Dann addiere ich."], eq: "58 · 20 = 1160<br>58 · 6 = 348<br>1160 + 348 = 1508" },
   tasks: [
    { lv: 1, txt: "Rechne die Teilprodukte.", cols: 3, items: [[34, 12], [23, 15], [41, 23], [32, 24], [26, 13]].map(([a, b]) => TP(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[21, 23], [22, 12], [32, 15], [29, 24], [27, 21], [39, 14]].map(([a, b]) => TP(a, b)) },
   ], more: "tp" },
 /* S. 5 */
 { t: "Zweistellig ohne Übertrag",
   tip: { l: ["Erst das Produkt mit dem Zehner (die 0 ist da),", "dann mit dem Einer. Dann addieren."], eq: "34 · 12: 340 + 68 = 408" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[34, 12], [23, 13], [41, 12], [32, 21]]) },
    { lv: 2, txt: "", tables: T([[22, 14], [31, 23], [11, 15], [34, 21], [44, 21], [32, 11]]) },
   ], more: "sm2" },
 /* S. 6 */
 { t: "Zweistellig mit Übertrag",
   tip: { l: ["Hier gibt es Überträge.", "Beim Addieren schreibe ich den Übertrag klein."], eq: "58 · 26: 1160 + 348 = 1508" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[58, 26], [41, 29], [38, 22], [25, 23]]) },
    { lv: 2, txt: "", tables: T([[42, 19], [39, 29], [39, 13], [37, 17], [34, 28], [41, 26]]) },
   ], more: "sm2u" },
 /* S. 7 */
 { t: "Fehler finden",
   tip: { l: ["Typische Fehler: Die 0 fehlt beim 1. Produkt.", "Der Übertrag beim Addieren fehlt."] },
   tasks: [
    { lv: 1, txt: "Was ist falsch? Tippe an.", cols: 1, items: [FALSCH(37, 28, "740", "296", "936", 0), FALSCH(56, 13, "56", "168", "224", 1), FALSCH(26, 47, "1040", "182", "1122", 0)] },
    { lv: 1, txt: "Rechne richtig.", tables: T([[37, 28], [56, 13], [26, 47]]) },
    { lv: 2, txt: "", tables: T([[37, 13], [31, 28], [39, 19], [25, 16]]) },
   ], more: "sm2u" },
 /* S. 8 */
 { t: "Sachaufgaben",
   tip: { l: ["Freizeitpark Sonnental: Eintrittspreise"], eq: TAB },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [SACH(`${TAB}15 Erwachsene kaufen Karten für den ganzen Tag.<br><b>Wie viel kostet das?</b>`, 15, 38, "Das kostet # €.")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("27 Kinder kaufen Karten für den halben Tag.<br><b>Wie viel kostet das?</b>", 27, 16, "Das kostet # €."), SACH("56 Kinder kaufen Karten für den ganzen Tag.<br><b>Wie viel kostet das?</b>", 56, 24, "Das kostet # €.")] },
   ] },
 /* S. 9 */
 { t: "Mal Hunderter",
   tip: { l: ["428 · 200: Die zwei Nullen sind schon da.", "Dann rechne ich mal 2."], eq: "428 · 200 = 85 600" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[428, 2, 2], [213, 3, 2], [142, 2, 2], [321, 3, 2]], SM) },
    { lv: 2, txt: "", tables: T([[165, 2, 2], [128, 3, 2], [369, 4, 2], [388, 4, 2], [433, 2, 2], [264, 3, 2]], SM) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[56, 2], [31, 3], [56, 9], [75, 90], [56, 70], [63, 70]]) },
   ], more: "zwei" },
 /* S. 10 */
 { t: "Teilprodukte mit drei Stellen",
   tip: { l: ["127 · 243: Erst mal 200, dann mal 40, dann mal 3.", "Dann addieren."], eq: "25 400 + 5080 + 381 = 30 861" },
   tasks: [
    { lv: 1, txt: "Rechne die Teilprodukte.", cols: 2, items: [[212, 132], [143, 121], [231, 213]].map(([a, b]) => TP(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[296, 293], [127, 155], [214, 223], [162, 126]].map(([a, b]) => TP(a, b)) },
   ], more: "tp3" },
 /* S. 11 */
 { t: "Dreistellig multiplizieren",
   tip: { l: ["Drei Teilprodukte, dann addieren."], eq: "127 · 243 = 30 861" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich. Kontrolliere mit dem Rechner.", tables: T([[127, 243], [212, 132], [143, 121], [231, 213]]) },
    { lv: 2, txt: "", tables: T([[187, 191], [137, 275], [152, 286], [274, 158]]) },
   ], more: "sm3" },
 /* S. 12 */
 { t: "Nullen",
   tip: { l: ["Mal 0 ergibt immer 0.", "Die Nullzeile darf ich weglassen."], eq: "122 · 304 = 36 600 + 488 = 37 088" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[122, 304], [114, 201], [231, 102], [213, 302]]) },
    { lv: 2, txt: "", tables: T([[178, 201], [455, 304], [146, 401], [408, 307]]) },
   ], more: "sm3" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: [SM(213, 3, 1), SM2(34, 12), SM2(58, 26)] },
    { lv: 2, txt: "Rechne die Teilprodukte.", cols: 2, items: [TP(212, 132), TP(47, 23)] },
    { lv: 2, txt: "", tables: [SM(213, 3, 2), SM2(122, 203), SM2(43, 27)] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 2, items: [ZWEI(214, 3), ZWEI(132, 4)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich multipliziere mit Zehnern und Hundertern.", "Ich rechne Teilprodukte und addiere sie.", "Ich multipliziere schriftlich mit zweistelligen Zahlen."] },
   ] },
];

const MORE = {
  zwei: { cols: 3, n: 3, gen: () => ZWEI(rnd(101, 349), rnd(2, 4)) },
  tp: { cols: 3, n: 3, gen: () => TP(rnd(12, 49), rnd(11, 29)) },
  tp3: { cols: 2, n: 2, gen: () => TP(rnd(111, 299), rnd(111, 299)) },
  sm2: { cols: 3, n: 3, gen: () => TP(rnd(11, 44), rnd(11, 22)) },
  sm2u: { cols: 3, n: 3, gen: () => TP(rnd(25, 89), rnd(13, 29)) },
  sm3: { cols: 2, n: 2, gen: () => TP(rnd(111, 299), rnd(101, 299)) },
};
