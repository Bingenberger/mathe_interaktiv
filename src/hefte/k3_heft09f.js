/* Klasse 3 · Heft 9 F · Schriftlich subtrahieren – Ergänzen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft09F_Schriftlich_subtrahieren_Ergaenzen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   SA([a, b], "-", { method: "erg" }) = Ergänzungsverfahren mit Übertrag (klein unter der nächsten Stelle) */
const HEFT = {
  id: "k3heft09f", nr: "9 F", klasse: 3, version: 1,
  title: "Schriftlich subtrahieren – Ergänzen",
  sub: "Stellentafel, Einer zuerst, Übertrag · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Ergänze von unten nach oben. Geht es nicht, ergänze bis zur Zahl mit 1 Zehner davor und übertrage 1.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Subtrahieren in der Stellentafel → schriftlich ohne Übertrag (ergänzend sprechen) → stellengerecht untereinander → Übertrag bei den Einern → bei den Zehnern → zweimal übertragen → Rechnen mit Null → Überschlag → Probe → im Kopf oder schriftlich."],
    ["Typische Hürden", "Es wird von oben nach unten ergänzt: Sprechweise „3 plus wie viel gleich 7“ üben. · Der Übertrag wird vergessen: Übertrag farbig schreiben und beim nächsten Schritt laut mitsprechen. · Ergänzen bis zur nächsten Zahl mit 1 Zehner davor (5 + 7 = 12) vorher mündlich üben."],
    ["Interaktive Umsetzung", "Die schriftliche Rechnung steht in Kästchen. Das Kind wird von rechts nach links geführt: erst ergänzen, dann (falls nötig) den Übertrag klein unter die nächste Stelle schreiben. Übertragsfelder erscheinen nur dort, wo ein Übertrag entsteht."],
  ],
};
const SU = (a, b, o = {}) => SA([a, b], "-", { method: "erg", ...o });
const SW = (a, b) => ({ ...SU(a, b, { write: true }), html: `<b>${a} − ${b}</b>` });
const L = list => list.map(([a, b]) => ({ e: [E(a, "-", b)] }));
const r100 = n => Math.round(n / 100) * 100;
const UE = (a, b) => ({ e: [`${a} − ${b}`, `Ü: [${r100(a)}] − [${r100(b)}] = [${r100(a) - r100(b)}]`], small: true, lab: `Überschlag ${a} − ${b}` });
const UEG = (a, b) => ({ ...SU(a, b), html: `<b>${a} − ${b}</b>`, e: [`Ü: [${r100(a)}] − [${r100(b)}] = [${r100(a) - r100(b)}]`], lab: `Überschlag und genau ${a} − ${b}` });
const PR = (a, b, r, ok) => ({ html: `<b>${a} − ${b} = ${r}</b>`, e: [`Probe: ${r} + ${b} = [${r + b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok, hint: "Kommt bei der Probe die obere Zahl heraus?" }, small: true, lab: `Probe ${a} − ${b} = ${r}` });
const PROBE = (a, b) => ({ ...SA([a - b, b], "+"), html: `<b>${a} − ${b} = ${a - b}</b><br>Probe:`, lab: `Probe ${a} − ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Subtrahieren in der Stellentafel",
   tip: { l: ["Ich rechne Stelle für Stelle."], eq: "587 − 243 = 344", r: ["Ich ergänze: 3 + 4 = 7, 4 + 4 = 8, 2 + 3 = 5"] },
   tasks: [
    { lv: 1, txt: "Rechne in der Stellentafel.", cols: 3, items: [[768, 345], [594, 132], [875, 621], [439, 216], [986, 504], [657, 423]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[749, 318], [863, 240], [575, 152]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[289, 4], [678, 200], [386, 30], [643, 30], [973, 800], [398, 8], [642, 500], [888, 60], [144, 2]]) },
   ], more: "ohne" },
 /* S. 3 */
 { t: "Schriftlich subtrahieren",
   tip: { l: ["Immer bei den Einern beginnen."], eq: "3 + 4 = 7 · 4 + 4 = 8 · 2 + 3 = 5" },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[587, 243], [768, 345], [594, 132], [875, 621], [439, 216], [986, 504], [657, 423], [749, 318]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "", cols: 4, items: [[669, 500], [997, 606], [585, 320], [488, 352]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[774, 524], [959, 658], [944, 142], [239, 202], [297, 117], [641, 301], [689, 211], [288, 114]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[629, 10], [288, 50], [821, 20], [166, 10], [876, 300], [544, 10]]) },
   ], more: "ohne" },
 /* S. 4 */
 { t: "Stellengerecht untereinander",
   tip: { l: ["Die kleinere Zahl steht unten. Einer unter Einer."], eq: "586<br>−  43<br>= 543", r: ["Die 43 hat keine Hunderter."] },
   tasks: [
    { lv: 1, txt: "Schreibe untereinander und subtrahiere.", cols: 4, items: [[586, 43], [749, 25], [968, 357], [475, 64]].map(([a, b]) => SW(a, b)) },
    { lv: 1, txt: "", cols: 4, items: [[887, 800], [797, 796], [985, 253], [354, 212]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[397, 82], [658, 47], [879, 503], [564, 31], [703, 301], [447, 403], [795, 230], [489, 428]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[689, 60], [814, 600], [781, 50], [690, 300], [196, 1], [857, 7]]) },
   ], more: "ohne" },
 /* S. 5 */
 { t: "Mit Übertrag bei den Einern",
   tip: { l: ["5 E + __ = 2 E geht nicht. Ich rechne 5 E + 7 E = 12 E."], eq: "442 − 215 = 227", r: ["Ich übertrage 1 Zehner: 1 Z + 1 Z + 2 Z = 4 Z"] },
   tasks: [
    { lv: 1, txt: "Ergänze bis zur Zahl mit 1 Zehner davor.", cols: 3, items: [[5, 12], [7, 13], [9, 14], [6, 11], [8, 15], [4, 10]].map(([a, z]) => ({ e: [`${a} + [${z - a}] = ${z}`] })) },
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[442, 215], [563, 328], [681, 247], [754, 136], [372, 158], [895, 467], [643, 219], [581, 354]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[650, 329], [755, 446], [862, 729], [659, 471], [730, 209], [892, 626], [850, 842], [717, 521]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[731, 5], [686, 8], [982, 4], [293, 8], [652, 4], [637, 8]]) },
   ], more: "e" },
 /* S. 6 */
 { t: "Mit Übertrag bei den Zehnern",
   tip: { l: ["5 Z + __ = 2 Z geht nicht. Ich rechne 5 Z + 7 Z = 12 Z."], eq: "628 − 253 = 375", r: ["Ich übertrage 1 Hunderter."] },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[628, 253], [517, 362], [746, 381], [835, 472], [924, 543], [463, 191], [718, 245], [856, 394]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Probe: Rechne plus.", cols: 2, items: [PROBE(628, 253), PROBE(746, 381)] },
    { lv: 2, txt: "Subtrahiere schriftlich.", cols: 4, items: [[746, 507], [877, 848], [996, 428], [814, 594], [953, 491], [914, 621], [490, 259], [821, 113]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[670, 90], [360, 90], [750, 70]]) },
   ], more: "z" },
 /* S. 7 */
 { t: "Zweimal übertragen",
   tip: { l: ["Hier gibt es zwei Überträge."], eq: "423 − 267 = 156", r: ["Bei den Einern und bei den Zehnern übertrage ich."] },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[423, 267], [532, 246], [631, 452], [724, 368]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[815, 437], [642, 375], [913, 546], [521, 284], [425, 236], [624, 225], [637, 179], [743, 656]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[861, 492], [424, 137], [612, 113], [691, 594]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[730, 90], [640, 60], [130, 40], [824, 8], [361, 3], [616, 8]]) },
   ], more: "zz" },
 /* S. 8 */
 { t: "Rechnen mit Null",
   tip: { l: ["Bei Nullen ergänze ich bis 10."], eq: "500 − 237 = 263", r: ["7 + 3 = 10. Ich übertrage 1 Zehner."] },
   tasks: [
    { lv: 1, txt: "Ergänze bis 10.", cols: 3, items: [7, 4, 8, 1, 5, 6].map(a => ({ e: [`${a} + [${10 - a}] = 10`] })) },
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[500, 237], [300, 124], [800, 452], [600, 318]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[700, 365], [400, 172], [900, 548], [200, 86]].map(([a, b]) => SU(a, b)) },
    { lv: 3, txt: "Mit Tausender.", cols: 3, items: [[1000, 400], [1000, 250], [1000, 375]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[1000, 1], [1000, 10], [1000, 100], [500, 1], [500, 10], [800, 50]]) },
   ], more: "zz" },
 /* S. 9 */
 { t: "Überschlagen",
   tip: { l: ["Beim Überschlag nehme ich den nächsten Hunderter."], eq: "683 − 209<br>Ü: 700 − 200 = 500", r: ["Der Überschlag ist leicht im Kopf zu rechnen."] },
   tasks: [
    { lv: 1, txt: "Welcher Hunderter liegt näher?", cols: 3, items: [683, 209, 595, 312, 878, 141].map(n => ({ e: [`${n} → [${r100(n)}]`] })) },
    { lv: 1, txt: "Rechne den Überschlag.", cols: 3, items: [[683, 209], [595, 208], [812, 397], [504, 296], [711, 389], [938, 122]].map(([a, b]) => UE(a, b)) },
    { lv: 2, txt: "Überschlage zuerst, rechne dann genau.", cols: 2, items: [[793, 281], [652, 127], [488, 203], [906, 512]].map(([a, b]) => UEG(a, b)) },
    { lv: 2, txt: "Welcher Hunderter liegt näher?", cols: 3, items: [449, 751, 302, 99, 660, 512, 888, 150, 247].map(n => ({ e: [`${n} → [${r100(n)}]`] })) },
   ], more: "ue" },
 /* S. 10 */
 { t: "Probe",
   tip: { l: ["Stimmt das Ergebnis? Zur Probe rechne ich plus."], eq: "746 − 213 = 533<br>Probe: 533 + 213 = 746" },
   tasks: [
    { lv: 1, txt: "Mache die Probe. Tippe an.", cols: 2, items: [PR(583, 412, 171, 0), PR(645, 179, 456, 1), PR(781, 589, 192, 0), PR(447, 278, 169, 0)] },
    { lv: 2, txt: "Subtrahiere. Mache dann die Probe.", cols: 2, items: [[678, 453], [849, 637], [762, 148], [957, 814], [583, 266], [430, 215]].map(([a, b]) => ({ ...SU(a, b), html: `<b>${a} − ${b}</b>`, e: [`Probe: [${a - b}] + ${b} = [${a}]`], lab: `Subtrahiere ${a} − ${b}` })) },
   ], more: "z" },
 /* S. 11 */
 { t: "Im Kopf oder schriftlich",
   tip: { l: ["Glatte Zahlen rechne ich im Kopf: 940 − 90."], eq: "🧠 940 − 90 · ✏️ 539 − 174", r: ["Schwierige Zahlen rechne ich schriftlich."] },
   tasks: [
    { lv: 1, txt: "Tippe an, was du im Kopf rechnest.", cols: 1, items: [{ pk: PK(["800 − 300", "352 − 136", "470 − 50", "704 − 308", "609 − 9", "523 − 247"], ["800 − 300", "470 − 50", "609 − 9"]), lab: "Im Kopf" }] },
    { lv: 1, txt: "Rechne die Kopfaufgaben.", cols: 3, items: L([[800, 300], [470, 50], [609, 9]]) },
    { lv: 1, txt: "Rechne die anderen Aufgaben schriftlich.", cols: 3, items: [[352, 136], [704, 308], [523, 247]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Rechne schriftlich.", cols: 2, items: [[615, 287], [742, 459]].map(([a, b]) => SU(a, b)) },
   ], more: "zz" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[785, 342], [563, 218], [746, 471], [592, 37]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "Schreibe untereinander und subtrahiere.", cols: 2, items: [SW(684, 51), SW(935, 418)] },
    { lv: 1, txt: "Probe: Rechne plus.", cols: 2, items: [PROBE(572, 238), PROBE(864, 491)] },
    { lv: 1, txt: "Im Kopf.", cols: 3, items: L([[700, 300], [480, 50], [369, 7]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne Stelle für Stelle.", "Ich ergänze von unten nach oben.", "Ich denke an den Übertrag."] },
   ] },
];

const MORE = {
  ohne: { cols: 4, n: 4, gen: () => SU(rnd(5, 9) * 100 + rnd(5, 9) * 10 + rnd(5, 9), rnd(1, 4) * 100 + rnd(0, 4) * 10 + rnd(0, 4)) },
  e: { cols: 4, n: 4, gen: () => SU(rnd(5, 9) * 100 + rnd(5, 9) * 10 + rnd(0, 3), rnd(1, 4) * 100 + rnd(0, 4) * 10 + rnd(4, 9)) },
  z: { cols: 4, n: 4, gen: () => SU(rnd(5, 9) * 100 + rnd(0, 3) * 10 + rnd(5, 9), rnd(1, 4) * 100 + rnd(5, 9) * 10 + rnd(0, 4)) },
  zz: { cols: 4, n: 4, gen: () => { const a = rnd(500, 999); return SU(a, rnd(100, a - 50)); } },
  ue: { cols: 3, n: 3, gen: () => UE(rnd(501, 949), rnd(101, 449)) },
};
