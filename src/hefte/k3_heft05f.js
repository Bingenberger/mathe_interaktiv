/* Klasse 3 · Heft 5 F · Rechnen ohne Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft05F_Rechnen_ohne_Ueberschreiten_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   ZEBL/ZEBX mit Hundertern (4. bzw. 4. Parameter) · Stellentafel-Rechnung als Tabelle */
const HEFT = {
  id: "k3heft05f", nr: "5 F", klasse: 3, version: 1,
  title: "Rechnen ohne Überschreiten",
  sub: "Hunderter, Zehner und Einer dazu und weg · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Schreibe die Zahl in die Stellentafel. Nur eine Stelle ändert sich.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Je eine Stelle pro Seite: Hunderter dazu/weg → Zehner dazu/weg → Einer dazu/weg. Immer zuerst mit Material (Hunderterplatten, Zehnerstangen, Einerwürfel), dann mit der Stellentafel, dann ohne Hilfe. Danach gemischte Übungen, Rechenzüge und ein Rätsel."],
    ["Typische Hürden", "Die falsche Stelle wird verändert (426 + 30 = 726): Zahl in die Stellentafel schreiben und die passende Spalte markieren. · Ergebnisse werden zusammengezählt statt eingesetzt: Material legen lassen."],
    ["Interaktive Umsetzung", "Material: „+ Hunderter“, „+ Zehner“, „+ Einer“ legt grüne Teile dazu; zum Wegnehmen werden Platten, Stangen oder Würfel angetippt und durchgestrichen. Stellentafel-Aufgaben werden Spalte für Spalte ausgefüllt."],
  ],
};
const PL = { 100: "Hunderter", 10: "Zehner", 1: "Einer" };
const unit = b => b >= 100 ? 100 : b >= 10 ? 10 : 1;
const MAT = (a, o, b, ex) => { const u = unit(b), k = b / u, z = o === "+" ? ZEBL(a, u === 10 ? k : 0, u === 1 ? k : 0, u === 100 ? k : 0) : ZEBX(a, u === 10 ? k : 0, u === 1 ? k : 0, u === 100 ? k : 0);
  return { zeb: z, e: [E(a, o, b)], ex, lab: `${o === "+" ? "Lege" : "Streiche"} ${a} ${M(o)} ${b}` }; };
const dg = n => String(n).padStart(3, "0").split("");
const STT = (a, o, b) => ({ head: ["", "H", "Z", "E"], ex: [], rows: [["", ...dg(a)], [M(o), ...dg(b)], ["=", ...dg(calc(a, o, b)).map(x => `[${x}]`)]] });
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const LP = (o, list) => list.map(([a, b]) => ({ e: [E(a, o, b)] }));
const PCK = (a, o, bs) => ({ e: bs.map(b => E(a, o, b)), small: true });

const PAGES = [
 /* S. 2 */
 { t: "Hunderter dazu",
   tip: { l: ["2 Hunderter dazu."], vis: { zeb: { n: 215, az: 0, ae: 0, ah: 2, mode: "show" } }, eq: "215 + 200 = 415", r: ["Nur die Hunderterstelle ändert sich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Material und rechne.", cols: 2, items: [MAT(132, "+", 300, true), MAT(241, "+", 100), MAT(123, "+", 200), MAT(312, "+", 400)] },
    { lv: 1, txt: "Nur eine Stelle ändert sich.", tables: [STT(243, "+", 300), STT(521, "+", 200), STT(134, "+", 500)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: LP("+", [[235, 100], [303, 200], [383, 100], [148, 400]]) },
    { lv: 2, txt: "", cols: 3, items: LP("+", [[115, 300], [164, 500], [464, 300], [467, 200], [194, 300], [203, 300], [470, 300], [431, 300], [744, 100], [411, 500], [481, 400], [350, 600]]) },
   ], more: "h" },
 /* S. 3 */
 { t: "Hunderter weg",
   tip: { l: ["2 Hunderter weg."], vis: { zeb: { n: 345, xz: 0, xe: 0, xh: 2, mode: "strike" } }, eq: "345 − 200 = 145", r: ["Nur die Hunderterstelle ändert sich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Streiche weg und rechne.", cols: 2, items: [MAT(432, "-", 100, true), MAT(524, "-", 300), MAT(613, "-", 200), MAT(751, "-", 400)] },
    { lv: 1, txt: "Nur eine Stelle ändert sich.", tables: [STT(468, "-", 200), STT(897, "-", 500), STT(635, "-", 300)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: LP("-", [[440, 100], [490, 300], [207, 100], [588, 400]]) },
    { lv: 2, txt: "", cols: 3, items: LP("-", [[669, 500], [530, 300], [303, 100], [582, 300], [885, 300], [846, 100], [726, 400], [993, 600], [675, 300], [930, 500], [202, 100], [833, 700]]) },
   ], more: "h" },
 /* S. 4 */
 { t: "Zehner dazu",
   tip: { l: ["2 Zehner dazu."], vis: { zeb: ZEB(215, 2, 0) }, eq: "215 + 20 = 235", r: ["Nur die Zehnerstelle ändert sich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Material und rechne.", cols: 2, items: [MAT(132, "+", 30, true), MAT(241, "+", 40), MAT(123, "+", 50), MAT(312, "+", 20)] },
    { lv: 1, txt: "Nur eine Stelle ändert sich.", tables: [STT(243, "+", 30), STT(521, "+", 40), STT(134, "+", 50)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: LP("+", [[227, 10], [313, 60], [177, 20], [271, 10]]) },
    { lv: 2, txt: "", cols: 3, items: LP("+", [[534, 10], [105, 40], [734, 40], [113, 50], [464, 30], [128, 30], [164, 10], [538, 50], [442, 10], [808, 60], [337, 60], [113, 30]]) },
   ], more: "z" },
 /* S. 5 */
 { t: "Zehner weg",
   tip: { l: ["2 Zehner weg."], vis: { zeb: ZEBX(345, 2, 0) }, eq: "345 − 20 = 325", r: ["Nur die Zehnerstelle ändert sich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Streiche weg und rechne.", cols: 2, items: [MAT(262, "-", 30, true), MAT(354, "-", 40), MAT(173, "-", 50), MAT(286, "-", 30)] },
    { lv: 1, txt: "Nur eine Stelle ändert sich.", tables: [STT(468, "-", 20), STT(897, "-", 50), STT(635, "-", 30)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: LP("-", [[261, 50], [242, 40], [357, 10], [181, 50]]) },
    { lv: 2, txt: "", cols: 3, items: LP("-", [[979, 70], [831, 10], [885, 10], [444, 30], [399, 40], [944, 20], [289, 40], [383, 20], [326, 10], [392, 10], [223, 10], [481, 80]]) },
   ], more: "z" },
 /* S. 6 */
 { t: "Einer dazu und weg",
   tip: { l: ["4 Einer dazu."], vis: { zeb: ZEB(213, 0, 4) }, eq: "213 + 4 = 217", r: ["Nur die Einerstelle ändert sich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Material und rechne.", cols: 2, items: [MAT(132, "+", 5, true), MAT(241, "+", 3), MAT(123, "+", 6), MAT(312, "+", 7)] },
    { lv: 1, txt: "Nur eine Stelle ändert sich.", tables: [STT(243, "+", 5), STT(521, "+", 8), STT(134, "+", 2)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: LP("+", [[242, 3], [330, 5], [245, 1], [216, 1]]) },
    { lv: 2, txt: "", cols: 3, items: LP("+", [[883, 6], [561, 2], [564, 1], [432, 7], [352, 1], [992, 6], [320, 2], [132, 6], [120, 4]]) },
    { lv: 2, txt: "Jetzt minus.", cols: 3, items: LP("-", [[489, 5], [767, 3], [358, 6]]) },
   ], more: "e" },
 /* S. 7 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 1, txt: "Welche Stelle ändert sich? Rechne.", cols: 3, items: [PCK(426, "+", [300, 30, 3]), PCK(758, "-", [400, 40, 4])] },
    { lv: 1, txt: "", cols: 3, items: [PCK(312, "+", [100, 10, 1]), PCK(645, "-", [200, 20, 2]), PCK(531, "+", [400, 40, 4])] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[205, "+", 300], [490, "-", 60], [317, "+", 2], [864, "-", 3], [150, "+", 40], [999, "-", 900]]) },
    { lv: 2, txt: "", cols: 3, items: [PCK(214, "+", [300, 30, 3]), PCK(978, "-", [600, 60, 6]), PCK(352, "+", [200, 20, 2])] },
    { lv: 2, txt: "Gemischt.", cols: 3, items: L([[845, "-", 600], [182, "+", 500], [153, "-", 10], [884, "-", 600], [752, "+", 3], [815, "-", 700], [787, "-", 40], [883, "+", 3], [855, "-", 100]]) },
    { lv: 3, txt: "Noch mehr gemischt.", cols: 3, items: L([[802, "+", 10], [485, "+", 100], [118, "-", 7], [848, "+", 50], [833, "+", 10], [476, "+", 500]]) },
   ], more: "mix" },
 /* S. 8 */
 { t: "Rechenzüge",
   tip: { l: ["Die Lok startet mit der Zahl. Jeder Wagen rechnet weiter."], eq: "🚂 200 → +100 → 300 → +10 → 310" },
   tasks: [
    { lv: 1, txt: "Rechne weiter.", cols: 1, items: [KETTE(100, ["+200", "+20", "+2"]), KETTE(500, ["+300", "−100", "+40"]), KETTE(345, ["+1", "+10", "+100"]), KETTE(876, ["−1", "−10", "−100"])].map(s => ({ e: [s] })) },
    { lv: 2, txt: "", cols: 1, items: [KETTE(123, ["+100", "+100", "+100", "+100"]), KETTE(980, ["−20", "−200", "−2"])].map(s => ({ e: [s] })) },
    { lv: 3, txt: "", cols: 1, items: [{ e: [KETTE(456, ["+3", "+30", "+300", "−111"])] }] },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[512, "+", 3], [422, "+", 10], [925, "+", 4], [464, "+", 200], [565, "+", 400], [399, "+", 500], [513, "+", 80], [371, "+", 200], [948, "+", 40]]) },
   ], more: "zug" },
 /* S. 9 */
 { t: "Rätsel",
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[300, "+", 200], [450, "+", 30], [672, "-", 2], [999, "-", 900], [120, "+", 3], [800, "-", 400], [561, "+", 20], [705, "-", 5]]) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[294, "-", 70], [148, "-", 1], [951, "-", 20], [430, "-", 100], [349, "-", 3], [835, "-", 4], [824, "-", 2], [671, "-", 500], [354, "-", 20], [445, "-", 40], [854, "-", 100], [928, "-", 600]]) },
    { lv: 3, txt: "Rechne immer + 111.", cols: 1, items: [{ e: [KETTE(111, ["+111", "+111", "+111", "+111"])] }] },
   ], more: "mix" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[234, "+", 300], [567, "-", 200], [318, "+", 40], [476, "-", 50], [722, "+", 6], [859, "-", 4]]) },
    { lv: 1, txt: "Lege mit Material und rechne.", cols: 1, items: [MAT(214, "+", 30)] },
    { lv: 1, txt: "Welche Stelle ändert sich?", cols: 1, items: [PCK(523, "+", [200, 20, 2])] },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [{ e: ["412 + [300] = 712"] }, { e: ["685 − [40] = 645"] }, { e: ["231 + [5] = 236"] }] },
    { lv: 1, txt: "Stellentafel.", tables: [STT(342, "+", 120), STT(786, "-", 352)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mit Hundertern.", "Ich rechne mit Zehnern.", "Ich rechne mit Einern.", "Ich weiß, welche Stelle sich ändert."] },
   ] },
];

const MORE = {
  h: { cols: 3, gen: () => { const a = rnd(1, 5) * 100 + rnd(0, 99), b = rnd(1, 9 - Math.floor(a / 100)) * 100; return Math.random() < .5 ? { e: [E(a, "+", b)] } : { e: [E(a + b, "-", b)] }; } },
  z: { cols: 3, gen: () => { const h = rnd(1, 9), z = rnd(0, 8), e = rnd(0, 9), a = h * 100 + z * 10 + e, b = rnd(1, 9 - z) * 10; return Math.random() < .5 ? { e: [E(a, "+", b)] } : { e: [E(a + b, "-", b)] }; } },
  e: { cols: 3, gen: () => { const a = rnd(10, 99) * 10 + rnd(0, 4), b = rnd(1, 5); return Math.random() < .5 ? { e: [E(a, "+", b)] } : { e: [E(a + b, "-", b)] }; } },
  mix: { cols: 3, n: 3, gen: () => { const a = rnd(111, 888); return PCK(a, "+", [100, 10, 1]); } },
  zug: { cols: 1, n: 1, gen: () => ({ e: [KETTE(rnd(1, 5) * 100 + rnd(11, 55), ["+100", "+10", "+1", "−100"])] }) },
};
