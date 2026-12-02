/* Klasse 4 · Heft 12 F · Dividieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft12F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   HD(a, b, first, lvl) halbschriftlich mit vorgegebener Zerlegung (first = gut teilbarer Teil), Rest möglich */
const HEFT = {
  id: "k4heft12f", nr: "12 F", klasse: 4, version: 1,
  title: "Dividieren",
  sub: "Umkehraufgabe, Zehnereinmaleins teilen, Aufgabenfamilien, halbschriftlich, Rest · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Die Malaufgabe hilft beim Teilen: 24 : 3 = 8, denn 8 · 3 = 24. Zerlege so, dass du gut teilen kannst.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Teilen als Umkehrung des Malnehmens → Einmaleins-Divisionen → durch 10 → kleine Aufgabe → Aufgabenfamilien → halbschriftlich mit vorgegebenen Teilaufgaben → Quotient → Rest → Rechner."],
    ["Typische Hürden", "Kinder zerlegen ungünstig (78 : 6 → 70 : 6). Ein Notizzettel mit dem Zehnereinmaleins der Zahl (60, 120, 180 …) hilft. · Beim Rest wird oft ein zu großer Rest notiert (17 : 5 = 2 R 7)."],
    ["Interaktive Umsetzung", "Halbschriftliche Aufgaben werden in Rechenreihenfolge geführt. Statt Beschreibungen unter Päckchen zu schreiben, wird die passende Beschreibung angetippt. Falsche Quotienten werden angetippt."],
  ],
};
const DV = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} : ${p(b, "b")} = ${p(a / b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const q = (a, b) => Math.floor(a / b), rr = (a, b) => a % b;
const DR = (a, b) => ({ e: [`${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`] });
const DENN = (a, b) => ({ e: [`${a} : ${b} = [${a / b}], denn [${a / b}] · ${b} = ${a}`] });
const KL = (a, b) => ({ e: [DV(a, b), DV(a * 10, b * 10)], small: true, lab: `kleine Aufgabe ${a * 10} : ${b * 10}` });
const PROBE = (a, b) => ({ e: [`${DV(a, b)}   P: [${a / b}] · ${b} = [${a}]`] });
const FAM = (a, b) => { const p = a * b; return { html: `<b style="font-size:19px">${a} · ${b} · ${p}</b>`, e: [`${a} · ${b} = [${p}]`, `${b} · ${a} = [${p}]`, `${p} : ${a} = [${b}]`, `${p} : ${b} = [${a}]`], small: true, lab: `Familie ${a} ${b} ${p}` }; };
/** halbschriftlich: a = first + Rest; Rest darf beim Teilen einen Rest lassen */
const HD = (a, b, first, lvl = 1) => { const r2 = a - first, Q = q(a, b), R = rr(a, b), sh = lvl <= 1;
  const tail = R ? ` R [${R}]` : "";
  return { e: [`${a} : ${b} = [${Q}]${tail}`, sh ? `${first} : ${b} = [${first / b}]` : `[${first}] : ${b} = [${first / b}]`, `[${r2}] : ${b} = [${q(r2, b)}]${R ? ` R [${R}]` : ""}`, `[${first / b}] + [${q(r2, b)}] = [${Q}]`],
    small: true, lab: `${a} : ${b} in Schritten`, gorder: [[1, sh ? `Teile die gute Zahl: ${first} : ${b}.` : `Spalte eine gute Zahl ab, die sich durch ${b} teilen lässt.`], [2, "Teile jetzt den Rest."], [3, ["Schreibe das 1. Teilergebnis ab.", "Schreibe das 2. Teilergebnis ab.", "Addiere die Teilergebnisse."]], [0, "Schreibe das Ergebnis in die Aufgabe."]] }; };
const QU = (a, b) => ({ e: [`${a} : ${b} → Quotient [${a / b}]`] });
const BESCHR = ["Der Quotient wird immer um 10 größer.", "Der Quotient bleibt gleich.", "Der Quotient wird immer um 10 kleiner."];
const PAK = (list, ok) => ({ e: list.map(([a, b]) => DV(a, b)), choice: { q: "", opts: BESCHR, ok }, small: true, lab: `Päckchen ${list[0].join(" : ")}` });
const TABD = (rows, top) => ({ head: [":", ...top.map(String)], ex: [], rows: rows.map(a => [String(a), ...top.map(t => `[${a / t}]`)]) });

const PAGES = [
 /* S. 2 */
 { t: "Teilen und malnehmen",
   tip: { l: ["Die Malaufgabe hilft beim Teilen."], eq: "24 : 3 = 8, denn 8 · 3 = 24" },
   tasks: [
    { lv: 1, txt: "Teile. Schreibe die Malaufgabe dazu.", cols: 2, items: [[36, 6], [45, 5], [18, 6], [4, 2], [72, 9], [64, 8], [48, 6], [24, 3], [18, 3], [10, 5], [54, 9], [16, 4]].map(([a, b]) => DENN(a, b)) },
    { lv: 2, txt: "Teile.", cols: 3, items: L([[28, 4], [56, 7], [16, 2], [14, 2], [72, 8], [10, 2], [24, 4], [16, 8], [18, 3], [18, 6], [54, 6], [12, 3]]) },
    { lv: 2, txt: "", cols: 3, items: L([[36, 4], [18, 2], [48, 6], [27, 3], [21, 7], [35, 5], [9, 3], [64, 8], [24, 8]]) },
   ], more: "ee" },
 /* S. 3 */
 { t: "Einmaleins teilen",
   tip: { l: ["Ich denke an die Malaufgabe."], eq: "12 : 4 = 3, denn 3 · 4 = 12" },
   tasks: [
    { lv: 1, txt: "Dividiere.", cols: 3, items: L([[4, 2], [12, 4], [10, 5], [12, 2], [48, 8], [20, 5], [16, 8], [45, 9], [6, 2], [63, 7], [28, 7], [20, 4]]) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [[24, 4], [28, 7], [18, 3], [14, 7], [18, 2], [36, 6], [40, 5], [42, 6], [12, 4]].map(([a, b]) => ({ e: [DV(a, b, "ar")] })) },
    { lv: 2, txt: "Was fällt dir auf?", cols: 3, items: [[[8, 2], [12, 2], [16, 2]], [[20, 5], [30, 5], [40, 5]], [[40, 10], [60, 10], [80, 10]]].map(l => ({ e: l.map(([a, b]) => DV(a, b)), small: true, lab: `Päckchen ${l[0].join(" : ")}` })) },
    { lv: 2, txt: "", cols: 3, items: L([[24, 3], [10, 5], [35, 5], [28, 7], [40, 8], [32, 4], [48, 6], [45, 9], [72, 8]]) },
   ], more: "ee" },
 /* S. 4 */
 { t: "Durch 10 teilen",
   tip: { l: ["Jede Ziffer rückt eine Stelle nach rechts."], eq: "500 : 10 = 50, denn 50 · 10 = 500" },
   tasks: [
    { lv: 1, txt: "Teile durch 10.", cols: 2, items: [300, 800, 600, 900, 400, 700].map(a => DENN(a, 10)) },
    { lv: 1, txt: "", cols: 3, items: L([[30, 10], [70, 10], [50, 10], [120, 10], [250, 10], [340, 10], [480, 10], [610, 10], [990, 10]]) },
    { lv: 2, txt: "", cols: 3, items: L([[710, 10], [200, 10], [460, 10], [380, 10], [130, 10], [230, 10], [950, 10], [630, 10], [570, 10]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[300, 50], [350, 70], [81, 9], [720, 90], [36, 4], [100, 20]]) },
   ], more: "z10" },
 /* S. 5 */
 { t: "Zehnereinmaleins teilen",
   tip: { l: ["Ich denke mir die Nullen weg."], eq: "24 : 3 = 8<br>240 : 30 = 8" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[45, 5], [4, 2], [28, 4], [28, 7], [16, 2], [27, 3], [15, 5], [18, 2], [30, 6]].map(([a, b]) => KL(a, b)) },
    { lv: 2, txt: "Dividiere. Rechne die Probe.", cols: 2, items: [[60, 20], [240, 80], [160, 40], [240, 40]].map(([a, b]) => PROBE(a, b)) },
    { lv: 2, txt: "", cols: 3, items: L([[80, 40], [160, 20], [320, 40], [450, 50], [360, 40], [400, 80], [480, 60], [160, 80], [180, 60]]) },
   ], more: "zee" },
 /* S. 6 */
 { t: "Aufgabenfamilien",
   tip: { l: ["Zu einer Malaufgabe gehören vier Aufgaben."], eq: "3 · 60 = 180 · 60 · 3 = 180<br>180 : 3 = 60 · 180 : 60 = 3" },
   tasks: [
    { lv: 1, txt: "Löse die Aufgaben der Familie.", cols: 2, items: [[7, 90], [8, 70], [6, 50], [9, 40]].map(([a, b]) => FAM(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[4, 70], [5, 80], [2, 90], [3, 70]].map(([a, b]) => FAM(a, b)) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[80, 20], [140, 20], [21, 3], [120, 30], [32, 8], [150, 50]]) },
   ], more: "fam" },
 /* S. 7 */
 { t: "Halbschriftlich: Zehner und Einer",
   tip: { l: ["Ich zerlege die Zahl so, dass ich gut teilen kann.", "Dann addiere ich die Teilergebnisse."], eq: "78 : 6 = 13<br>60 : 6 = 10<br>18 : 6 = 3" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[84, 6, 60], [65, 5, 50], [96, 8, 80], [72, 4, 40], [91, 7, 70]].map(([a, b, f]) => HD(a, b, f, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[57, 3, 30], [85, 5, 50], [84, 7, 70], [54, 3, 30], [39, 3, 30], [72, 6, 60]].map(([a, b, f]) => HD(a, b, f, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[64, 4, 40], [48, 3, 30], [72, 4, 40]].map(([a, b, f]) => HD(a, b, f, 2)) },
   ], more: "hd1" },
 /* S. 8 */
 { t: "Halbschriftlich: Hunderter",
   tip: { l: ["Ich zerlege die Zahl so, dass ich gut teilen kann.", "Dann addiere ich die Teilergebnisse."], eq: "432 : 6 = 72<br>420 : 6 = 70<br>12 : 6 = 2" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[282, 6, 240], [165, 5, 150], [252, 7, 210], [368, 8, 320], [312, 3, 300]].map(([a, b, f]) => HD(a, b, f, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[414, 6, 360], [222, 3, 210], [602, 7, 560], [468, 9, 450], [462, 6, 420], [384, 6, 360]].map(([a, b, f]) => HD(a, b, f, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[396, 4, 360], [600, 8, 560], [504, 7, 490]].map(([a, b, f]) => HD(a, b, f, 2)) },
   ], more: "hd2" },
 /* S. 9 */
 { t: "Der Quotient",
   tip: { l: ["Das Ergebnis heißt Quotient."], eq: "420 : 6 = 70 ← Quotient" },
   tasks: [
    { lv: 1, txt: "Wie heißt der Quotient?", cols: 3, items: [[540, 60], [720, 80], [140, 70], [60, 30], [280, 40], [360, 60], [480, 60], [140, 20], [210, 30]].map(([a, b]) => QU(a, b)) },
    { lv: 2, txt: "Rechne. Welche Beschreibung passt? Tippe sie an.", cols: 1, items: [PAK([[20, 2], [40, 2], [60, 2]], 0), PAK([[40, 4], [50, 5], [60, 6]], 1), PAK([[90, 3], [60, 3], [30, 3]], 2)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[400, 50], [80, 20], [640, 80], [300, 50], [300, 60], [140, 70], [320, 40], [350, 50], [100, 50]]) },
   ], more: "zee" },
 /* S. 10 */
 { t: "Teilen mit Rest",
   tip: { l: ["17 : 5 = 3 R 2, denn 3 · 5 = 15. Es bleiben 2 übrig.", "Der Rest ist immer kleiner als die Zahl, durch die ich teile."], eq: "17 : 5 = 3 R 2" },
   tasks: [
    { lv: 1, txt: "Teile mit Rest.", cols: 3, items: [[56, 6], [44, 5], [23, 4], [13, 6], [5, 2], [19, 5], [28, 9], [34, 6], [16, 7], [75, 9], [18, 8], [80, 9]].map(([a, b]) => DR(a, b)) },
    { lv: 2, txt: "Was fällt dir auf?", cols: 3, items: [4, 5, 3].map((b, i) => ({ e: [0, 1, 2, 3].map(k => `${[20, 30, 12][i] + k} : ${b} = [${q([20, 30, 12][i] + k, b)}] R [${rr([20, 30, 12][i] + k, b)}]`), small: true, lab: `Päckchen durch ${b}` })) },
    { lv: 2, txt: "", cols: 3, items: [[35, 4], [51, 9], [25, 4], [12, 5], [10, 4], [50, 6], [17, 7], [38, 5], [34, 8]].map(([a, b]) => DR(a, b)) },
   ], more: "rest" },
 /* S. 11 */
 { t: "Halbschriftlich mit Rest",
   tip: { l: ["25 : 2: Erst 20 : 2 = 10,", "dann 5 : 2 = 2 R 1."], eq: "25 : 2 = 12 R 1" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[37, 2, 20], [49, 2, 40], [78, 7, 70], [98, 8, 80], [79, 6, 60]].map(([a, b, f]) => HD(a, b, f, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[97, 5, 50], [63, 2, 60], [99, 2, 80], [55, 3, 30], [81, 7, 70], [80, 6, 60]].map(([a, b, f]) => HD(a, b, f, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[89, 3, 60], [34, 3, 30]].map(([a, b, f]) => HD(a, b, f, 2)) },
   ], more: "hdr" },
 /* S. 12 */
 { t: "Der Rechner",
   tip: { l: ["÷ heißt dividieren."], eq: "84 : 7 = &nbsp;→ Tippe: 8 4 ÷ 7 =" },
   tasks: [
    { lv: 1, txt: "Rechne mit dem Rechner.", cols: 3, items: L([[84, 7], [96, 8], [135, 5], [224, 4], [342, 6], [459, 9]]) },
    { lv: 1, txt: "Eine Zahl bleibt übrig: 12, 12, 27, 33, 51, 56, 57.", cols: 1, items: [{ e: ["Übrig bleibt: [33]"], lab: "übrig" }] },
    { lv: 2, txt: "Prüfe mit dem Rechner. Tippe die falschen Quotienten an.", cols: 1, items: [{ bw: BW([{ txt: "126 : 7 = 18" }, { txt: "234 : 9 = 27" }, { txt: "860 : 20 = 43" }, { txt: "258 : 3 = 86" }], [1]), lab: "falsche Quotienten" }] },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[10, 2], [100, 50], [400, 80], [540, 90], [120, 60], [280, 40], [160, 40], [240, 60], [150, 30]]) },
   ] },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Dividiere.", cols: 2, items: L([[56, 7], [560, 70], [400, 10], [360, 40]]) },
    { lv: 2, txt: "Rechne mit Teilaufgaben.", cols: 3, items: [HD(84, 6, 60, 2), HD(372, 6, 360, 2), HD(47, 3, 30, 2)] },
    { lv: 1, txt: "Teile mit Rest.", cols: 2, items: [DR(23, 4), DR(38, 5)] },
    { lv: 2, txt: "Löse die Aufgabenfamilie.", cols: 2, items: [FAM(4, 80)] },
    { lv: 2, txt: "Fülle die Tabellen aus.", tables: [TABD([40, 60], [2, 5, 10]), TABD([180, 240], [3, 6])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich teile mit der Umkehraufgabe.", "Ich dividiere halbschriftlich mit Hilfen.", "Ich weiß, was ein Rest ist."] },
   ] },
];

const MORE = {
  ee: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9), r = rnd(2, 9); return { e: [DV(b * r, b)] }; } },
  z10: { cols: 3, n: 3, gen: () => { const a = rnd(10, 99) * 10; return { e: [DV(a, 10)] }; } },
  zee: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9), r = rnd(2, 9); return KL(b * r, b); } },
  fam: { cols: 2, n: 2, gen: () => FAM(rnd(2, 9), rnd(2, 9) * 10) },
  hd1: { cols: 3, n: 3, gen: () => { const b = rnd(3, 9), r = rnd(11, Math.floor(99 / b)); return HD(b * r, b, 10 * b, 2); } },
  hd2: { cols: 3, n: 3, gen: () => { const b = rnd(3, 9), t = rnd(3, 9), u = rnd(1, 9); return HD(b * (10 * t + u), b, 10 * t * b, 2); } },
  rest: { cols: 3, n: 3, gen: () => { const b = rnd(3, 9); return DR(b * rnd(2, 9) + rnd(1, b - 1), b); } },
  hdr: { cols: 3, n: 3, gen: () => { const b = rnd(2, 7), a = 10 * b + rnd(b + 1, 9 * b) ; return HD(a, b, 10 * b, 2); } },
};
