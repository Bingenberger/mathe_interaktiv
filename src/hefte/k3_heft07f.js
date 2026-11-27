/* Klasse 3 · Heft 7 F · Schriftlich addieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft07F_Schriftlich_addieren_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   SA([Zahlen], "+", {write, mask, res, carry}) = schriftliche Rechnung mit Kästchen, geführt von rechts nach links */
const HEFT = {
  id: "k3heft07f", nr: "7 F", klasse: 3, version: 1,
  title: "Schriftlich addieren",
  sub: "Stellentafel, Einer zuerst, Übertrag · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Fang bei den Einern an. Denke an den Übertrag.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Rechnen in der Stellentafel (Stelle für Stelle) → schriftlich ohne Übertrag → stellengerecht untereinander schreiben → Übertrag bei den Einern (Bündeln wiederholen) → Übertrag bei den Zehnern → zwei Überträge → drei Summanden → Überschlag → im Kopf oder schriftlich → Fehler finden."],
    ["Typische Hürden", "Die Zahlen werden linksbündig geschrieben: Kästchen mit H, Z, E beschriften lassen. · Der Übertrag wird vergessen: Den Übertrag farbig schreiben. · Es wird links begonnen: Pfeil von rechts nach links an die Rechnung malen."],
    ["Interaktive Umsetzung", "Die schriftliche Rechnung steht in Kästchen. Das Kind wird von rechts nach links geführt: erst die Einer, dann (falls nötig) der Übertrag klein unter die nächste Stelle, dann die Zehner … Übertragsfelder erscheinen nur dort, wo ein Übertrag entsteht. Bei „Schreibe untereinander“ werden zuerst die Zahlen stellengerecht eingetragen."],
  ],
};
const A = (a, b, o = {}) => SA([a, b], "+", o);
const AW = (a, b) => ({ ...SA([a, b], "+", { write: true }), html: `<b>${a} + ${b}</b>` });
const BU = (n, u) => ({ e: [u === "E" ? `${n} E = [1] Z [${n - 10}] E` : `${n} Z = [1] H [${n - 10}] Z`] });
const L = list => list.map(([a, b]) => ({ e: [E(a, "+", b)] }));
const rnd100 = n => Math.round(n / 100) * 100;
const UE = (a, b) => ({ e: [`${a} + ${b}`, `Ü: [${rnd100(a)}] + [${rnd100(b)}] = [${rnd100(a) + rnd100(b)}]`], small: true, lab: `Überschlag ${a} + ${b}` });
const UEG = (a, b) => ({ ...SA([a, b], "+"), e: [`Ü: [${rnd100(a)}] + [${rnd100(b)}] = [${rnd100(a) + rnd100(b)}]`], html: `<b>${a} + ${b}</b>`, lab: `Überschlag und genau ${a} + ${b}` });
const FALSCH = (a, b, w, ok) => { const g = n => String(n).split("").map(d => `<span>${d}</span>`).join("");
  return { html: `<div class="fz"><div>${g(a)}</div><div>+${g(b)}</div><div class="fzr">${g(w)}</div></div>`, choice: { q: "", opts: ["Übertrag fehlt", "falsch addiert"], ok, hint: "Rechne Stelle für Stelle nach." }, lab: `Fehler ${a} + ${b} = ${w}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Addieren in der Stellentafel",
   tip: { l: ["Ich rechne Stelle für Stelle."], eq: "E + E, Z + Z, H + H" },
   tasks: [
    { lv: 1, txt: "Rechne in der Stellentafel.", cols: 3, items: [[312, 145], [421, 235], [153, 624], [507, 281], [230, 416], [644, 153]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[111, 222], [350, 420], [605, 103]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Im Kopf oder in der Stellentafel.", cols: 3, items: L([[256, 533], [113, 302], [306, 423], [113, 523], [772, 103], [110, 818], [312, 677], [402, 124], [207, 760]]) },
   ], more: "ohne" },
 /* S. 3 */
 { t: "Schriftlich addieren",
   tip: { l: ["Erst die Einer, dann die Zehner, dann die Hunderter."], eq: "4 + 2 = 6 · 3 + 5 = 8 · 2 + 1 = 3" },
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[234, 152], [312, 145], [421, 235], [153, 624], [507, 281], [230, 416], [644, 153], [125, 312]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "", cols: 4, items: [[401, 353], [242, 300], [222, 776], [345, 622]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[622, 137], [201, 510], [255, 422], [246, 232], [421, 472], [141, 847], [505, 292], [113, 326]].map(([a, b]) => A(a, b)) },
   ], more: "ohne" },
 /* S. 4 */
 { t: "Stellengerecht untereinander",
   tip: { l: ["Einer unter Einer schreiben."], eq: "243<br>+ 35<br>= 278", r: ["Die 35 hat keine Hunderter."] },
   tasks: [
    { lv: 1, txt: "Schreibe untereinander und addiere.", cols: 4, items: [[243, 35], [512, 46], [321, 157], [604, 72]].map(([a, b]) => AW(a, b)) },
    { lv: 1, txt: "", cols: 4, items: [[130, 425], [61, 714], [402, 305], [25, 352]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[630, 245], [114, 151], [201, 215], [482, 411]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[53, 214], [432, 6], [710, 88], [342, 51]].map(([a, b]) => AW(a, b)) },
   ], more: "ohne" },
 /* S. 5 */
 { t: "Übertrag bei den Einern",
   tip: { l: ["8 E + 5 E = 13 E. Das sind 1 Z und 3 E."], eq: "248 + 135 = 383", r: ["Die 1 schreibe ich klein unter die Zehner."] },
   tasks: [
    { lv: 1, txt: "Bündle die Einer.", cols: 3, items: [13, 15, 11, 17, 12, 16].map(n => BU(n, "E")) },
    { lv: 1, txt: "Addiere schriftlich. Denke an den Übertrag.", cols: 4, items: [[248, 135], [316, 258], [427, 145], [509, 286], [134, 427], [658, 236], [219, 347], [475, 118]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[743, 29], [229, 563], [169, 215], [593, 221]].map(([a, b]) => A(a, b)) },
   ], more: "ue" },
 /* S. 6 */
 { t: "Übertrag bei den Zehnern",
   tip: { l: ["7 Z + 5 Z = 12 Z. Das sind 1 H und 2 Z."], eq: "372 + 251 = 623", r: ["Die 1 schreibe ich klein unter die Hunderter."] },
   tasks: [
    { lv: 1, txt: "Bündle die Zehner.", cols: 3, items: [12, 14, 10, 18, 13, 11].map(n => BU(n, "Z")) },
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[372, 251], [461, 382], [153, 274], [290, 160], [582, 135], [391, 427], [264, 171], [443, 384]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Welche Ziffern fehlen?", cols: 4, items: [A(234, 152, { mask: ["gbg", "bgg"], res: "ggg" }), A(413, 265, { mask: ["ggg", "ggb"], res: "gbg" }), A(502, 341, { mask: ["bgg", "ggb"], res: "ggg" }), A(126, 732, { mask: ["ggb", "ggg"], res: "bgg" })] },
    { lv: 2, txt: "Addiere schriftlich.", cols: 4, items: [[376, 317], [770, 99], [273, 232], [226, 628]].map(([a, b]) => A(a, b)) },
   ], more: "ue" },
 /* S. 7 */
 { t: "Zwei Überträge",
   tip: { l: ["Hier gibt es zwei Überträge."], eq: "568 + 245 = 813", r: ["8 + 5 = 13: 1 Übertrag. 1 + 6 + 4 = 11: 1 Übertrag."] },
   tasks: [
    { lv: 1, txt: "Wie viel ist das? Bündle.", cols: 3, items: [[13, "E"], [11, "E"], [15, "E"], [12, "Z"], [11, "Z"], [14, "Z"]].map(([n, u]) => BU(n, u)) },
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[568, 245], [346, 275], [279, 174], [157, 368]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[235, 285], [186, 437], [458, 377], [129, 593], [483, 419], [276, 549], [383, 537], [338, 395]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[649, 8], [740, 80], [370, 40], [790, 70], [542, 9], [135, 6], [470, 40], [670, 40], [908, 4]]) },
   ], more: "ue2" },
 /* S. 8 */
 { t: "Drei Summanden",
   tip: { l: ["Drei Zahlen untereinander."], eq: "213 + 142 + 121 = 476" },
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[213, 142, 121], [131, 222, 314], [402, 120, 233], [111, 111, 111]].map(l => SA(l, "+")) },
    { lv: 2, txt: "Jetzt mit Übertrag.", cols: 4, items: [[214, 135, 123], [326, 142, 218], [105, 247, 336], [234, 125, 219]].map(l => SA(l, "+")) },
    { lv: 2, txt: "Im Kopf: Suche zuerst zwei Zahlen, die gut zusammenpassen.", cols: 2, items: [[200, 300, 100], [150, 50, 300], [400, 80, 20], [250, 250, 100]].map(([a, b, c]) => ({ e: [`${a} + ${b} + ${c} = [${a + b + c}]`] })) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[451, 20], [136, 400], [482, 10], [741, 40], [418, 80], [317, 500]]) },
   ], more: "ue2" },
 /* S. 9 */
 { t: "Überschlagen",
   tip: { l: ["Beim Überschlag nehme ich den nächsten Hunderter."], eq: "412 liegt näher an 400.<br>Ü: 412 + 193 → 400 + 200 = 600" },
   tasks: [
    { lv: 1, txt: "Welcher Hunderter liegt näher?", cols: 3, items: [412, 193, 287, 509, 351, 649, 98, 760, 832].map(n => ({ e: [`${n} → [${rnd100(n)}]`] })) },
    { lv: 1, txt: "Rechne den Überschlag.", cols: 3, items: [[412, 193], [287, 411], [198, 305], [512, 289], [396, 403], [104, 688]].map(([a, b]) => UE(a, b)) },
    { lv: 2, txt: "Welcher Hunderter liegt näher?", cols: 3, items: [205, 790, 449, 612, 377, 951].map(n => ({ e: [`${n} → [${rnd100(n)}]`] })) },
    { lv: 2, txt: "Rechne den Überschlag.", cols: 3, items: [[291, 506], [702, 189], [348, 251], [99, 401], [615, 288], [450, 149]].map(([a, b]) => UE(a, b)) },
   ], more: "ueb" },
 /* S. 10 */
 { t: "Überschlag und genau rechnen",
   tip: { l: ["Erst den Überschlag, dann genau rechnen."], eq: "407 + 388<br>Ü: 400 + 400 = 800<br>genau: 795", r: ["Das Ergebnis ist nah am Überschlag. Gut!"] },
   tasks: [
    { lv: 1, txt: "Überschlage zuerst, rechne dann genau.", cols: 2, items: [[407, 388], [214, 297], [305, 198], [512, 389]].map(([a, b]) => UEG(a, b)) },
    { lv: 2, txt: "Was stimmt? Überschlage und tippe an.", cols: 1, items: [{ choice: { q: "", opts: ["Jan hat 300 Sticker. Ben hat 210 Sticker. Zusammen haben sie mehr als 500.", "Mara hat 190 Sticker. Leo hat 110 Sticker. Zusammen haben sie fast 500."], ok: 0, hint: "Überschlage: 300 + 200 und 200 + 100." } }] },
    { lv: 2, txt: "Überschlage zuerst, rechne dann genau.", cols: 2, items: [[318, 475], [602, 197], [129, 498], [453, 244]].map(([a, b]) => UEG(a, b)) },
   ], more: "ueb" },
 /* S. 11 */
 { t: "Im Kopf oder schriftlich",
   tip: { l: ["Glatte Zahlen rechne ich im Kopf: 360 + 70."], eq: "🧠 360 + 70 · ✏️ 476 + 348", r: ["Schwierige Zahlen rechne ich schriftlich: 476 + 348."] },
   tasks: [
    { lv: 1, txt: "Tippe an, was du im Kopf rechnest.", cols: 1, items: [{ pk: PK(["500 + 300", "325 + 286", "420 + 50", "148 + 439", "600 + 7", "257 + 368"], ["500 + 300", "420 + 50", "600 + 7"]), lab: "Im Kopf" }] },
    { lv: 1, txt: "Rechne die Kopfaufgaben.", cols: 3, items: L([[500, 300], [420, 50], [600, 7]]) },
    { lv: 1, txt: "Rechne die anderen Aufgaben schriftlich.", cols: 3, items: [[325, 286], [148, 439], [257, 368]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[528, 300], [568, 400], [352, 10], [541, 100], [305, 400], [113, 10], [218, 500], [233, 40], [231, 50]]) },
   ], more: "ue2" },
 /* S. 12 */
 { t: "Fehler finden",
   tip: { l: ["Flo hat Fehler gemacht."], eq: "346 + 275 = 511 ✗<br>346 + 275 = 621 ✓", r: ["Rechne nach: Stimmt jede Stelle? Gibt es einen Übertrag?"] },
   tasks: [
    { lv: 1, txt: "Was ist falsch? Tippe an.", cols: 4, items: [FALSCH(346, 275, 511, 0), FALSCH(234, 152, 396, 1), FALSCH(258, 137, 385, 0), FALSCH(413, 245, 668, 1)] },
    { lv: 1, txt: "Rechne richtig.", cols: 4, items: [[346, 275], [234, 152], [258, 137], [413, 245]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Welche Ziffern fehlen?", cols: 4, items: [A(346, 132, { mask: ["gbg", "bgg"], res: "ggg" }), A(257, 316, { mask: ["ggg", "ggb"], res: "gbg" }), A(180, 405, { mask: ["gbg", "ggg"], res: "bgg" }), A(624, 238, { mask: ["ggb", "gbg"], res: "ggg" })] },
    { lv: 2, txt: "Addiere schriftlich.", cols: 4, items: [[302, 378], [494, 65], [432, 338], [170, 149], [484, 271], [316, 678], [774, 191], [660, 194]].map(([a, b]) => A(a, b)) },
   ], more: "ue2" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[324, 512], [148, 237], [263, 154], [406, 279]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Schreibe untereinander und addiere.", cols: 2, items: [AW(315, 62), AW(247, 136)] },
    { lv: 1, txt: "Bündle.", cols: 2, items: [BU(16, "E"), BU(14, "Z")] },
    { lv: 1, txt: "Welche Ziffern fehlen?", cols: 2, items: [A(315, 242, { mask: ["gbg", "ggb"], res: "ggg" }), A(426, 153, { mask: ["ggg", "bgg"], res: "ggb" })] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne Stelle für Stelle.", "Ich schreibe die Zahlen richtig untereinander.", "Ich denke an den Übertrag."] },
   ] },
];

const MORE = {
  ohne: { cols: 4, n: 4, gen: () => { const d = () => rnd(0, 4); const a = rnd(1, 4) * 100 + d() * 10 + d(), b = rnd(1, 4) * 100 + d() * 10 + d(); return A(a, b); } },
  ue: { cols: 4, n: 4, gen: () => { const a = rnd(1, 4) * 100 + rnd(1, 4) * 10 + rnd(5, 9), b = rnd(1, 4) * 100 + rnd(1, 4) * 10 + rnd(5, 9); return A(a, b); } },
  ue2: { cols: 4, n: 4, gen: () => { const a = rnd(100, 499), b = rnd(100, 499); return A(a, b); } },
  ueb: { cols: 3, n: 3, gen: () => UE(rnd(101, 449), rnd(101, 449)) },
};
