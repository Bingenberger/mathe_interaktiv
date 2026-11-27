/* Klasse 3 · Heft 6 F · Rechnen mit Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft06F_Rechnen_mit_Ueberschreiten_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   step: true = über den Zehner, "h" = über den Hunderter, "hz" = erst die Hunderter, dann die Zehner (geführt) */
const HEFT = {
  id: "k3heft06f", nr: "6 F", klasse: 3, version: 1,
  title: "Rechnen mit Überschreiten",
  sub: "Über den Zehner und über den Hunderter · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst bis zum Zehner (oder Hunderter), dann weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Plus und minus über den Zehner mit Zerlegungstabelle → Hunderterfreunde (Analogie zu Zehnerfreunden) → Zehnerzahlen über den Hunderter in zwei Schritten → Rechenstrich mit vorgegebenen Bögen → Tauschen → große Zahlen in Schritten."],
    ["Typische Hürden", "Die Zerlegung des zweiten Summanden gelingt nicht: Zerlegungshaus aus Klasse 1/2 wiederholen. · Bei Minus wird vom Hunderter weiter subtrahiert, aber die falsche Restzahl genommen: Tabelle Spalte für Spalte ausfüllen."],
    ["Interaktive Umsetzung", "Aufgaben in zwei Schritten und am Rechenstrich führen das Kind Lücke für Lücke in Rechenreihenfolge; die Hinweise passen sich an (bis zum Zehner, bis zum Hunderter, erst die Hunderter …)."],
  ],
};
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const LP = (o, list) => list.map(([a, b]) => ({ e: [E(a, o, b)] }));
/** über den Zehner (unit 10) oder Hunderter (unit 100) in zwei Schritten; lvl 1: erster Schritt vorgegeben, 2: offen */
const UEB = (a, o, b, unit, lvl, ex) => { const f = o === "+" ? unit - a % unit : a % unit, m = calc(a, o, f), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, lvl <= 1 ? `${a} ${M(o)} ${f} = [${m}]` : `${a} ${M(o)} [${f}] = [${m}]`, `[${m}] ${M(o)} [${b - f}] = [${r}]`], step: unit === 100 ? "h" : true, small: true, ex, lab: `${a} ${M(o)} ${b} in Schritten` }; };
const BIS = (a, o, unit) => { const f = o === "+" ? unit - a % unit : a % unit; return { e: [`${a} ${M(o)} [${f}] = ${calc(a, o, f)}`] }; };
const ZTAB = (o, unit, list) => ({ head: ["Aufgabe", `${o === "+" ? "bis zum" : "zurück zum"} ${unit === 10 ? "Zehner" : "Hunderter"}`, "dann noch", "Ergebnis"], ex: [0],
  rows: list.map(([a, b]) => { const f = o === "+" ? unit - a % unit : a % unit; return [`${a} ${M(o)} ${b}`, `[${f}]`, `[${b - f}]`, `[${calc(a, o, b)}]`]; }) });
const RSU = (a, o, b, unit) => { const f = o === "+" ? unit - a % unit : a % unit; return { ...(o === "+" ? RSP(a, [f, b - f], { j: "bb" }) : RSM(a, [f, b - f], { j: "bb" })), e: [E(a, o, b)] }; };
const ERG = (a, z) => ({ e: [`${a} + [${z - a}] = ${z}`] });
const TAU = (a, b) => ({ e: [`${a} + ${b} = [${b}] + [${a}] = [${a + b}]`] });
/** erst die Hunderter, dann die Zehner */
const HZ = (a, o, b, lvl, ex) => { const T = b - b % 100, U = b % 100, m = calc(a, o, T), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, lvl <= 1 ? `${a} ${M(o)} ${T} = [${m}]` : `${a} ${M(o)} [${T}] = [${m}]`, `[${m}] ${M(o)} [${U}] = [${r}]`], step: "hz", small: true, ex, lab: `${a} ${M(o)} ${b} in Schritten` }; };

const PAGES = [
 /* S. 2 */
 { t: "Plus über den Zehner",
   tip: { l: ["Erst bis zum Zehner, dann weiter."], rs: RSP(126, [4, 4], { p: "ggg" }), eq: "126 + 8 = 134<br>126 + 4 = 130<br>130 + 4 = 134" },
   tasks: [
    { lv: 1, txt: "Erst bis zum Zehner.", cols: 3, items: [237, 148, 356, 219, 475, 563].map(a => ({ e: [`${a} + ${10 - a % 10} = [${a + 10 - a % 10}]`] })) },
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [ZTAB("+", 10, [[237, 5], [148, 6], [356, 7], [219, 4]])] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [UEB(475, "+", 8, 10, 1), UEB(563, "+", 9, 10, 1), UEB(684, "+", 7, 10, 1)] },
    { lv: 2, txt: "Am Rechenstrich.", cols: 2, items: [RSU(238, "+", 5, 10), RSU(749, "+", 6, 10)] },
   ], more: "pz" },
 /* S. 3 */
 { t: "Minus über den Zehner",
   tip: { l: ["Erst zurück zum Zehner, dann weiter."], rs: RSM(134, [4, 2], { p: "ggg" }), eq: "134 − 6 = 128<br>134 − 4 = 130<br>130 − 2 = 128" },
   tasks: [
    { lv: 1, txt: "Erst zurück zum Zehner.", cols: 3, items: [243, 352, 461, 572, 683, 724].map(a => ({ e: [`${a} − ${a % 10} = [${a - a % 10}]`] })) },
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [ZTAB("-", 10, [[243, 5], [352, 4], [461, 8], [572, 7]])] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [UEB(683, "-", 5, 10, 1), UEB(724, "-", 9, 10, 1), UEB(815, "-", 7, 10, 1)] },
    { lv: 2, txt: "Am Rechenstrich.", cols: 2, items: [RSU(426, "-", 8, 10), RSU(931, "-", 4, 10)] },
   ], more: "mz" },
 /* S. 4 */
 { t: "Hunderterfreunde",
   tip: { l: ["Hunderterfreunde: 30 + 70 = 100"], eq: "230 + 70 = 300", r: ["Wie Zehnerfreunde: 3 + 7 = 10"] },
   tasks: [
    { lv: 1, txt: "Hunderterfreunde.", cols: 3, items: [30, 60, 10, 80, 40, 90].map(a => ERG(a, 100)) },
    { lv: 1, txt: "Bis zum nächsten Hunderter.", cols: 3, items: [230, 460, 710, 380, 520, 690].map(a => BIS(a, "+", 100)) },
    { lv: 1, txt: "Zurück zum Hunderter.", cols: 3, items: [230, 460, 710, 380, 520, 690].map(a => BIS(a, "-", 100)) },
    { lv: 2, txt: "Bis zum nächsten Hunderter.", cols: 3, items: [196, 295, 498, 893, 397, 799].map(a => BIS(a, "+", 100)) },
    { lv: 2, txt: "Hunderterfreunde mit Einern.", cols: 3, items: [35, 62, 18, 77, 51, 94, 23, 46, 89].map(a => ERG(a, 100)) },
    { lv: 3, txt: "Zurück zum Hunderter.", cols: 3, items: [347, 512, 968].map(a => BIS(a, "-", 100)) },
   ], more: "hf" },
 /* S. 5 */
 { t: "Plus über den Hunderter",
   tip: { l: ["Erst bis zum Hunderter, dann weiter."], rs: RSP(160, [40, 30], { p: "ggg" }), eq: "160 + 70 = 230<br>160 + 40 = 200<br>200 + 30 = 230" },
   tasks: [
    { lv: 1, txt: "Erst bis zum Hunderter.", cols: 3, items: [270, 380, 490, 550, 640, 730].map(a => ({ e: [`${a} + ${100 - a % 100} = [${a + 100 - a % 100}]`] })) },
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [ZTAB("+", 100, [[270, 50], [380, 60], [490, 40], [550, 80]])] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [UEB(640, "+", 70, 100, 1), UEB(730, "+", 90, 100, 1), UEB(850, "+", 60, 100, 1)] },
    { lv: 2, txt: "Am Rechenstrich.", cols: 2, items: [RSU(160, "+", 50, 100), RSU(370, "+", 80, 100)] },
   ], more: "ph" },
 /* S. 6 */
 { t: "Minus über den Hunderter",
   tip: { l: ["Erst zurück zum Hunderter, dann weiter."], rs: RSM(320, [20, 30], { p: "ggg" }), eq: "320 − 50 = 270<br>320 − 20 = 300<br>300 − 30 = 270" },
   tasks: [
    { lv: 1, txt: "Erst zurück zum Hunderter.", cols: 3, items: [230, 410, 540, 620, 750, 830].map(a => ({ e: [`${a} − ${a % 100} = [${a - a % 100}]`] })) },
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [ZTAB("-", 100, [[230, 60], [410, 30], [540, 70], [620, 40]])] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [UEB(750, "-", 80, 100, 1), UEB(830, "-", 60, 100, 1), UEB(910, "-", 50, 100, 1)] },
    { lv: 2, txt: "Am Rechenstrich.", cols: 2, items: [RSU(440, "-", 70, 100), RSU(610, "-", 90, 100)] },
   ], more: "mh" },
 /* S. 7 */
 { t: "Tauschen",
   tip: { l: ["Tauschen macht es leichter."], eq: "50 + 490 = 490 + 50", r: ["Ich rechne mit der großen Zahl zuerst."] },
   tasks: [
    { lv: 1, txt: "Tausche und rechne.", cols: 2, items: [[50, 490], [30, 780], [60, 690], [40, 590], [70, 280], [80, 330]].map(([a, b]) => TAU(a, b)) },
    { lv: 1, txt: "Zwei Einer mehr, zwei mehr im Ergebnis.", cols: 3, items: [[140, 80, 82], [260, 50, 55], [370, 40, 43]].map(([a, b, c]) => ({ e: [E(a, "+", b), E(a, "+", c)], small: true })) },
    { lv: 2, txt: "Rechne.", cols: 3, items: LP("+", [[330, 90], [350, 80], [240, 90], [560, 60], [470, 40], [470, 50], [840, 90], [390, 30], [360, 60], [390, 80], [780, 40], [750, 90]]) },
    { lv: 2, txt: "Tausche, wenn es leichter ist.", cols: 3, items: LP("+", [[40, 380], [90, 520], [20, 790], [60, 270], [50, 860], [30, 490]]) },
   ], more: "ph" },
 /* S. 8 */
 { t: "Große Zahlen addieren",
   tip: { l: ["Erst die Hunderter, dann die Zehner."], eq: "460 + 390 = 850<br>460 + 300 = 760<br>760 + 90 = 850" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [HZ(230, "+", 140, 1, true), HZ(410, "+", 250, 1), HZ(520, "+", 360, 1), HZ(370, "+", 120, 1), HZ(240, "+", 380, 1), HZ(660, "+", 190, 1)] },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 3, items: [HZ(380, "+", 230, 2), HZ(450, "+", 230, 2), HZ(190, "+", 640, 2)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LP("+", [[520, 360], [320, 130], [220, 590], [210, 450], [320, 290], [350, 270], [370, 310], [310, 230], [580, 120], [640, 290], [540, 420], [410, 460]]) },
   ], more: "gp" },
 /* S. 9 */
 { t: "Große Zahlen subtrahieren",
   tip: { l: ["Erst die Hunderter weg, dann die Zehner."], eq: "530 − 290 = 240<br>530 − 200 = 330<br>330 − 90 = 240" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [HZ(570, "-", 230, 1, true), HZ(860, "-", 420, 1), HZ(740, "-", 310, 1), HZ(980, "-", 360, 1), HZ(620, "-", 280, 1), HZ(910, "-", 470, 1)] },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 3, items: [HZ(830, "-", 740, 2), HZ(420, "-", 150, 2), HZ(670, "-", 530, 2)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LP("-", [[880, 280], [930, 220], [510, 280], [770, 220], [960, 330], [710, 320], [960, 460], [830, 450], [730, 410], [520, 150], [730, 370], [870, 470]]) },
   ], more: "gm" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[238, "+", 5], [452, "-", 6], [360, "+", 50], [430, "-", 60]]) },
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [ZTAB("+", 10, [[347, 6], [583, 9]])] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 2, items: [UEB(270, "+", 50, 100, 2), UEB(520, "-", 40, 100, 2)] },
    { lv: 1, txt: "Ergänze.", cols: 2, items: [ERG(40, 100), ERG(370, 400), { e: ["600 − [20] = 580"] }, ERG(285, 300)] },
    { lv: 1, txt: "Am Rechenstrich.", cols: 2, items: [RSU(476, "+", 9, 10), RSU(630, "-", 70, 100)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne über den Zehner.", "Ich kenne die Hunderterfreunde.", "Ich rechne über den Hunderter."] },
   ] },
];

const MORE = {
  pz: { cols: 3, n: 3, gen: () => { const a = rnd(10, 98) * 10 + rnd(3, 9); return UEB(a, "+", rnd(10 - a % 10 + 1, 9), 10, 2); } },
  mz: { cols: 3, n: 3, gen: () => { const a = rnd(11, 99) * 10 + rnd(1, 6); return UEB(a, "-", rnd(a % 10 + 1, 9), 10, 2); } },
  hf: { cols: 3, gen: () => { const a = rnd(11, 89); return ERG(a, 100); } },
  ph: { cols: 3, n: 3, gen: () => { const a = rnd(1, 8) * 100 + rnd(3, 9) * 10; return UEB(a, "+", rnd(10 - (a % 100) / 10 + 1, 9) * 10, 100, 2); } },
  mh: { cols: 3, n: 3, gen: () => { const a = rnd(2, 9) * 100 + rnd(1, 6) * 10; return UEB(a, "-", rnd((a % 100) / 10 + 1, 9) * 10, 100, 2); } },
  gp: { cols: 3, n: 3, gen: () => { const a = rnd(1, 5) * 100 + rnd(1, 9) * 10, b = rnd(1, 3) * 100 + rnd(1, 9) * 10; return HZ(a, "+", b, 2); } },
  gm: { cols: 3, n: 3, gen: () => { const a = rnd(6, 9) * 100 + rnd(1, 9) * 10, b = rnd(1, 4) * 100 + rnd(1, 9) * 10; return HZ(a, "-", b, 2); } },
};
