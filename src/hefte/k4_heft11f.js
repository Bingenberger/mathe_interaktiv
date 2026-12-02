/* Klasse 4 · Heft 11 F · Einmaleins und halbschriftlich multiplizieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft11F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   HS(a, b, lvl) halbschriftlich mit Teilaufgaben (wie K3 Heft 16 F) · TABM Malkreuz-Tabelle */
const HEFT = {
  id: "k4heft11f", nr: "11 F", klasse: 4, version: 1,
  title: "Einmaleins und halbschriftlich multiplizieren",
  sub: "Kernaufgaben, Zehnereinmaleins, Tauschaufgabe, Teilaufgaben, Muster · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Kernaufgaben helfen: mal 2, mal 5, mal 10. Beim halbschriftlichen Rechnen: erst die großen Teile, dann den Rest, dann addieren.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Kernaufgaben (·2, ·5, ·10) → abgeleitete Einmaleinsaufgaben → Zehnereinmaleins mit der kleinen Aufgabe → Tauschaufgabe → halbschriftlich mit vorgegebenen Teilaufgaben, zuerst ZE · E, dann HZE · E."],
    ["Typische Hürden", "Unsichere Einmaleinsaufgaben bremsen alles Weitere. Kernaufgaben täglich kurz üben. · Beim halbschriftlichen Rechnen wird oft nur der Zehner multipliziert und der Einer addiert (6 · 13 = 60 + 3)."],
    ["Interaktive Umsetzung", "Halbschriftliche Aufgaben werden in Rechenreihenfolge geführt: erst der große Teil, dann der Rest, dann die Summe, zuletzt das Ergebnis in der Aufgabe."],
  ],
};
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
const HS = (a, b, lvl = 1) => { const big = Math.max(a, b), k = Math.min(a, b), front = a > b, T = big >= 100 ? Math.floor(big / 100) * 100 : big - big % 10, U = big - T;
  const f = (x, y, s) => front ? MU(y, x, s) : MU(x, y, s), st = lvl <= 1 ? "ab" : "";
  return { e: [f(k, big, "ab").replace(`= ${k * big}`, `= [${k * big}]`), f(k, T, st), f(k, U, st), `[${k * T}] + [${k * U}] = [${k * big}]`],
    small: true, lab: `${a} · ${b} in Schritten`, gorder: [[1, `Rechne erst mit ${T >= 100 ? "den Hundertern" : "den Zehnern"}: ${front ? T + " · " + k : k + " · " + T}.`], [2, "Rechne jetzt den Rest mal."], [3, ["Schreibe das erste Teilergebnis ab.", "Schreibe das zweite Teilergebnis ab.", "Addiere beide Teilergebnisse."]], [0, "Schreibe das Ergebnis in die Aufgabe."]] }; };
const KERN = n => ({ e: [2, 5, 10].map(m => MU(n, m)), small: true, lab: `Kernaufgaben ${n}` });
const KL = (a, b) => ({ e: [MU(a, b), MU(a, b * 10)], small: true, lab: `kleine Aufgabe ${a} · ${b * 10}` });
const TAUSCH = (a, b) => ({ e: [`${a} · ${b} = ${b} · ${a} = [${a * b}]`] });
const MUST = (list, d) => ({ e: [...list.map(([a, b]) => MU(a, b)), `um [${d}]`], small: true, lab: `Muster ${list[0].join(" · ")}` });
const TABM = (ks, top) => ({ head: ["·", ...top.map(String)], ex: [], rows: ks.map(k => [String(k), ...top.map(t => `[${k * t}]`)]) });

const PAGES = [
 /* S. 2 */
 { t: "Kernaufgaben",
   tip: { l: ["Kernaufgaben helfen: mal 2, mal 5, mal 10.", "Die Hälfte von mal 10 ist mal 5."], eq: "6 · 10 = 60<br>6 · 5 = 30<br>6 · 2 = 12" },
   tasks: [
    { lv: 1, txt: "Kernaufgaben.", cols: 3, items: [3, 4, 6, 7, 8, 9].map(KERN) },
    { lv: 2, txt: "Einmaleins.", cols: 3, items: L([[8, 2], [7, 4], [6, 7], [5, 5], [7, 2], [6, 9], [7, 9], [2, 7], [9, 7], [6, 3], [8, 8], [9, 8]]) },
    { lv: 2, txt: "", cols: 3, items: L([[4, 6], [8, 7], [9, 3], [7, 8], [9, 4], [7, 7], [3, 4], [6, 5], [9, 9]]) },
   ], more: "ee" },
 /* S. 3 */
 { t: "Einmaleins üben",
   tip: { l: ["Aus Kernaufgaben finde ich andere:", "6 · 9 = 60 − 6 = 54"], eq: "6 · 4 = 6 · 2 + 6 · 2 = 24" },
   tasks: [
    { lv: 1, txt: "Einmaleins.", cols: 3, items: L([[8, 2], [7, 3], [8, 9], [8, 3], [6, 5], [8, 8], [5, 9], [3, 3], [5, 3], [9, 3], [9, 4], [7, 7]]) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [[2, 9], [9, 8], [9, 9], [5, 2], [7, 2], [8, 8], [2, 7], [3, 8], [5, 5]].map(([a, b]) => ({ e: [MU(a, b, "ar")] })) },
    { lv: 2, txt: "", cols: 3, items: L([[2, 8], [6, 9], [5, 5], [9, 9], [7, 5], [4, 6], [6, 7], [3, 7], [6, 3], [6, 6], [4, 9], [9, 6]]) },
   ], more: "ee" },
 /* S. 4 */
 { t: "Zehnereinmaleins",
   tip: { l: ["Ich rechne mit Zehnern wie mit Einern."], eq: "4 · 7 = 28<br>4 · 70 = 280" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[7, 7], [4, 8], [8, 8], [7, 6], [9, 6], [7, 4], [5, 7], [6, 6], [9, 4]].map(([a, b]) => KL(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[9, 4], [5, 2], [8, 9], [9, 9], [4, 6], [3, 9]].map(([a, b]) => KL(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[3, 30], [3, 40], [7, 90], [4, 60], [6, 20], [8, 90], [2, 60], [4, 90], [9, 40], [7, 30], [8, 50], [7, 80]]) },
   ], more: "zee" },
 /* S. 5 */
 { t: "Die Tauschaufgabe",
   tip: { l: ["40 · 2 ist so viel wie 2 · 40.", "Das ist die Tauschaufgabe."], eq: "40 · 2 = 2 · 40 = 80" },
   tasks: [
    { lv: 1, txt: "Rechne mit der Tauschaufgabe.", cols: 3, items: [[90, 2], [20, 4], [30, 3], [50, 4], [40, 2], [50, 8], [60, 7], [30, 5], [20, 3]].map(([a, b]) => TAUSCH(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[50, 8], [70, 5], [50, 9], [50, 7], [20, 8], [90, 7], [50, 3], [60, 3], [60, 4], [40, 7], [80, 3], [80, 9]]) },
    { lv: 2, txt: "", cols: 3, items: [[70, 2], [40, 7], [60, 8], [90, 8], [80, 8], [20, 7]].map(([a, b]) => TAUSCH(a, b)) },
   ], more: "tausch" },
 /* S. 6 */
 { t: "Halbschriftlich: Zehner und Einer",
   tip: { l: ["Erst die Zehner, dann die Einer.", "Dann addiere ich."], eq: "6 · 13 = 78<br>6 · 10 = 60<br>6 · 3 = 18<br>60 + 18 = 78" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[6, 15], [5, 14], [4, 17], [3, 26], [7, 12]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[7, 33], [5, 41], [2, 17], [7, 38], [9, 19], [5, 34]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[7, 17], [5, 42]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs1" },
 /* S. 7 */
 { t: "Halbschriftlich: Zehner vorne",
   tip: { l: ["Erst die Zehner, dann die Einer.", "Dann addiere ich."], eq: "24 · 4 = 96<br>20 · 4 = 80<br>4 · 4 = 16<br>80 + 16 = 96" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[39, 2], [23, 7], [36, 6], [24, 9], [67, 3]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[17, 2], [26, 8], [41, 3], [28, 4], [43, 7], [49, 8]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[23, 2], [21, 7], [22, 7]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs2" },
 /* S. 8 */
 { t: "Muster bei Produkten",
   tip: { l: ["Ich schaue: Um wie viel wird das Produkt größer?"], eq: "3 · 10 = 30<br>3 · 20 = 60<br>Immer um 30." },
   tasks: [
    { lv: 1, txt: "Rechne. Um wie viel wird das Produkt größer?", cols: 3, items: [MUST([[3, 10], [3, 20], [3, 30]], 30), MUST([[2, 11], [2, 12], [2, 13]], 2), MUST([[5, 20], [5, 21], [5, 22]], 5)] },
    { lv: 1, txt: "", cols: 3, items: [MUST([[17, 10], [18, 10], [19, 10]], 10), MUST([[4, 10], [4, 15], [4, 20]], 20), MUST([[2, 23], [2, 33], [2, 43]], 20)] },
    { lv: 2, txt: "Setze fort.", cols: 3, items: [[[6, 10], [6, 11], [6, 12]], [[3, 15], [3, 25], [3, 35]], [[10, 9], [20, 9], [30, 9]]].map(l => ({ e: [MU(...l[0]), MU(...l[1]), MU(...l[2], "")], small: true, lab: `fortsetzen ${l[0].join(" · ")}` })) },
    { lv: 2, txt: "Um wie viel wird das Produkt größer?", cols: 3, items: [MUST([[4, 10], [4, 11], [4, 12]], 4), MUST([[5, 12], [5, 22], [5, 32]], 50), MUST([[2, 30], [2, 35], [2, 40]], 10)] },
   ] },
 /* S. 9 */
 { t: "Halbschriftlich: Hunderter und Einer",
   tip: { l: ["Ich zerlege die große Zahl in Hunderter und den Rest."], eq: "2 · 408 = 816<br>2 · 400 = 800<br>2 · 8 = 16<br>800 + 16 = 816" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[3, 302], [4, 201], [2, 309], [3, 207], [5, 106]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[8, 107], [2, 402], [2, 404], [7, 104], [6, 406], [9, 202]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[2, 207], [9, 102]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs3" },
 /* S. 10 */
 { t: "Halbschriftlich: Hunderter und Zehner",
   tip: { l: ["Ich zerlege die große Zahl in Hunderter und den Rest."], eq: "4 · 230 = 920<br>4 · 200 = 800<br>4 · 30 = 120<br>800 + 120 = 920" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[3, 320], [2, 340], [4, 120], [6, 110], [5, 140]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[8, 140], [8, 490], [9, 340], [6, 180], [9, 360], [5, 370]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[4, 290], [2, 160], [2, 440]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs4" },
 /* S. 11 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Fülle die Tabellen aus.", tables: [TABM([3, 30], [2, 5, 10]), TABM([6, 60], [2, 4, 8])] },
    { lv: 2, txt: "", tables: [TABM([3], [13, 21, 32]), TABM([4], [102, 120, 201])] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[5, 7], [7, 70], [7, 4], [4, 60], [6, 40], [2, 4], [3, 20], [6, 3], [5, 30], [7, 20], [3, 30], [6, 50]]) },
    { lv: 2, txt: "", tables: [TABM([3], [12, 23, 31]), TABM([4], [110, 203, 120])] },
   ], more: "ee" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[6, 8], [6, 80], [9, 5], [90, 5]]) },
    { lv: 2, txt: "Rechne mit Teilaufgaben.", cols: 3, items: [[4, 17], [3, 208], [2, 340]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 1, txt: "Fülle die Tabellen aus.", tables: [TABM([7, 70], [2, 5, 10]), TABM([3], [11, 21, 31])] },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [{ e: [MU(6, 7, "ar")] }, { e: [MU(8, 40, "ab")] }, { e: [MU(5, 9, "ar")] }] },
    { lv: 2, txt: "", cols: 2, items: [HS(5, 16, 2), HS(32, 3, 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Kernaufgaben.", "Ich nutze die kleine Aufgabe.", "Ich multipliziere halbschriftlich mit Hilfen."] },
   ] },
];

const MORE = {
  ee: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(2, 9), rnd(2, 9))] }) },
  zee: { cols: 3, n: 3, gen: () => KL(rnd(2, 9), rnd(2, 9)) },
  tausch: { cols: 3, n: 3, gen: () => TAUSCH(rnd(2, 9) * 10, rnd(2, 9)) },
  hs1: { cols: 3, n: 3, gen: () => HS(rnd(2, 9), rnd(11, 49), 2) },
  hs2: { cols: 3, n: 3, gen: () => HS(rnd(11, 49), rnd(2, 9), 2) },
  hs3: { cols: 3, n: 3, gen: () => HS(rnd(2, 9), rnd(1, 4) * 100 + rnd(1, 9), 2) },
  hs4: { cols: 3, n: 3, gen: () => HS(rnd(2, 9), rnd(1, 4) * 100 + rnd(1, 9) * 10, 2) },
};
