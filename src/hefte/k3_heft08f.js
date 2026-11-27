/* Klasse 3 · Heft 8 F · Schriftlich subtrahieren – Abziehen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft08F_Schriftlich_subtrahieren_Abziehen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   SA([a, b], "-", { method: "ab" }) = Abziehverfahren mit Entbündeln (neue Ziffern oben) */
const HEFT = {
  id: "k3heft08f", nr: "8 F", klasse: 3, version: 1,
  title: "Schriftlich subtrahieren – Abziehen",
  sub: "Stellentafel, Einer zuerst, Wechseln · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Fang bei den Einern an. Geht es nicht, wechsle 1 Zehner in 10 Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Subtrahieren in der Stellentafel → schriftlich ohne Wechseln → stellengerecht untereinander → Wechseln bei den Einern → bei den Zehnern → zweimal wechseln → Rechnen mit Null → Überschlag → Probe mit Plus → im Kopf oder schriftlich → Übungen."],
    ["Typische Hürden", "Es wird ‚kleine minus große Ziffer‘ gerechnet (2 − 5 → 5 − 2): Mit Material zeigen, dass das nicht geht, und wechseln. · Nach dem Wechseln wird mit der alten Ziffer weitergerechnet: Ziffer deutlich durchstreichen und die neue darüberschreiben. · Bei Nullen im Minuenden: erst vom Hunderter in die Zehner, dann in die Einer wechseln."],
    ["Interaktive Umsetzung", "Beim Wechseln werden die neuen Ziffern oben in kleine Felder geschrieben; die Ziffer darunter ist durchgestrichen. Die Führung geht von rechts nach links: erst wechseln (oben), dann rechnen (unten). Die Probe wird als schriftliche Addition gerechnet."],
  ],
};
const SU = (a, b, o = {}) => SA([a, b], "-", { method: "ab", ...o });
const SW = (a, b) => ({ ...SU(a, b, { write: true }), html: `<b>${a} − ${b}</b>` });
const L = list => list.map(([a, b]) => ({ e: [E(a, "-", b)] }));
const WE = (n, ex) => ({ e: [ex ? `${n} = ${Math.floor(n / 10) - 1} Z ${n % 10 + 10} E` : `${n} = [${Math.floor(n / 10) - 1}] Z [${n % 10 + 10}] E`], ex });
const r100 = n => Math.round(n / 100) * 100;
const UE = (a, b) => ({ e: [`${a} − ${b}`, `Ü: [${r100(a)}] − [${r100(b)}] = [${r100(a) - r100(b)}]`], small: true, lab: `Überschlag ${a} − ${b}` });
const UEG = (a, b) => ({ ...SU(a, b), html: `<b>${a} − ${b}</b>`, e: [`Ü: [${r100(a)}] − [${r100(b)}] = [${r100(a) - r100(b)}]`], lab: `Überschlag und genau ${a} − ${b}` });
const PR = (a, b, r, ok) => ({ html: `<b>${a} − ${b} = ${r}</b>`, e: [`Probe: ${r} + ${b} = [${r + b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok, hint: "Kommt bei der Probe die obere Zahl heraus?" }, small: true, lab: `Probe ${a} − ${b} = ${r}` });

const PAGES = [
 /* S. 2 */
 { t: "Subtrahieren in der Stellentafel",
   tip: { l: ["Ich rechne Stelle für Stelle."], eq: "587 − 243 = 344", r: ["E − E, Z − Z, H − H"] },
   tasks: [
    { lv: 1, txt: "Rechne in der Stellentafel.", cols: 3, items: [[768, 345], [594, 132], [875, 621], [439, 216], [986, 504], [657, 423]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[749, 318], [863, 240], [575, 152]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[868, 3], [674, 60], [717, 3], [795, 80], [347, 4], [564, 200], [837, 200], [672, 30], [992, 800]]) },
   ], more: "ohne" },
 /* S. 3 */
 { t: "Schriftlich subtrahieren",
   tip: { l: ["Immer bei den Einern beginnen."], eq: "7 − 3 = 4 · 8 − 4 = 4 · 5 − 2 = 3" },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[587, 243], [768, 345], [594, 132], [875, 621], [439, 216], [986, 504], [657, 423], [749, 318]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "", cols: 4, items: [[294, 281], [638, 134], [452, 141], [623, 201]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[490, 320], [986, 473], [985, 201], [808, 208], [329, 122], [598, 371], [369, 118], [748, 447]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[767, 40], [853, 700], [236, 20], [959, 500], [533, 30], [842, 100]]) },
   ], more: "ohne" },
 /* S. 4 */
 { t: "Stellengerecht untereinander",
   tip: { l: ["Die kleinere Zahl steht unten. Einer unter Einer."], eq: "586<br>−  43<br>= 543", r: ["Die 43 hat keine Hunderter."] },
   tasks: [
    { lv: 1, txt: "Schreibe untereinander und subtrahiere.", cols: 4, items: [[586, 43], [749, 25], [968, 357], [475, 64]].map(([a, b]) => SW(a, b)) },
    { lv: 1, txt: "", cols: 4, items: [[979, 470], [437, 200], [855, 831], [894, 674]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[397, 82], [658, 47], [879, 503], [564, 31]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[377, 5], [685, 2], [714, 4], [972, 600], [669, 60], [545, 400]]) },
   ], more: "ohne" },
 /* S. 5 */
 { t: "Mit Wechseln bei den Einern",
   tip: { l: ["2 E − 5 E geht nicht. Ich wechsle 1 Zehner in 10 Einer."], eq: "442 − 215:<br>12 E − 5 E = 7 E<br>3 Z − 1 Z = 2 Z<br>4 H − 2 H = 2 H" },
   tasks: [
    { lv: 1, txt: "Wechsle 1 Zehner in 10 Einer.", cols: 3, items: [42, 63, 81, 55, 37, 94].map((n, i) => WE(n, i === 0)) },
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[442, 215], [563, 328], [681, 247], [754, 136], [372, 158], [895, 467], [643, 219], [581, 354]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[626, 591], [791, 547], [295, 289], [990, 427], [755, 446], [326, 256], [541, 228], [760, 233]].map(([a, b]) => SU(a, b)) },
   ], more: "e" },
 /* S. 6 */
 { t: "Mit Wechseln bei den Zehnern",
   tip: { l: ["2 Z − 5 Z geht nicht. Ich wechsle 1 Hunderter in 10 Zehner."], eq: "628 − 253 = 375<br>12 Z − 5 Z = 7 Z" },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[628, 253], [517, 362], [746, 381], [835, 472], [924, 543], [463, 191], [718, 245], [856, 394]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Probe: Rechne plus.", cols: 2, items: [[628, 253], [746, 381]].map(([a, b]) => ({ ...SA([a - b, b], "+"), html: `<b>${a} − ${b} = ${a - b}</b><br>Probe:`, lab: `Probe ${a} − ${b}` })) },
    { lv: 2, txt: "Subtrahiere schriftlich.", cols: 4, items: [[792, 773], [787, 319], [847, 790], [661, 522], [852, 735], [966, 859], [674, 617], [292, 229]].map(([a, b]) => SU(a, b)) },
   ], more: "z" },
 /* S. 7 */
 { t: "Zweimal wechseln",
   tip: { l: ["Hier muss ich zweimal wechseln."], eq: "423 − 267 = 156", r: ["Erst 1 Zehner in 10 Einer, dann 1 Hunderter in 10 Zehner."] },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[423, 267], [532, 246], [631, 452], [724, 368]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[815, 437], [642, 375], [913, 546], [521, 284], [924, 667], [610, 547], [918, 729], [555, 168]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[620, 60], [883, 4], [210, 70], [230, 70], [525, 6], [720, 50]]) },
   ], more: "zz" },
 /* S. 8 */
 { t: "Rechnen mit Null",
   tip: { l: ["0 Einer und 0 Zehner: Ich wechsle zuerst 1 Hunderter in 10 Zehner, dann 1 Zehner in 10 Einer."], eq: "500 − 237 = 263" },
   tasks: [
    { lv: 1, txt: "Wechsle: 1 Hunderter in 9 Zehner und 10 Einer.", cols: 3, items: [500, 300, 800].map(n => ({ e: [`${n} = [${n / 100 - 1}] H [9] Z [10] E`] })) },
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
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[751, 20], [336, 4], [689, 40], [696, 5], [870, 100], [998, 300]]) },
   ], more: "zz" },
 /* S. 12 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Rechne. Die Buchstaben ergeben ein Wort.", cols: 1, items: [{ e: ["639 − 248 = [391] S", "428 − 374 = [54] O", "672 − 194 = [478] N", "718 − 263 = [455] N", "861 − 354 = [507] E", "Das Lösungswort heißt [SONNE]."], small: true, lab: "Lösungswort" }] },
    { lv: 2, txt: "Was ist falsch? Tippe an und rechne richtig.", cols: 2, items: [[546, 273, 333, 0], [683, 439, 254, 1]].map(([a, b, w, k]) => ({ html: `<b>${a} − ${b} = ${w}</b>`, choice: { q: "", opts: ["kleine minus große Zahl", "Wechsel vergessen"], ok: k }, ...SU(a, b), lab: `Fehler ${a} − ${b}` })) },
    { lv: 2, txt: "Subtrahiere schriftlich.", cols: 4, items: [[522, 370], [890, 566], [892, 753], [727, 560]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: L([[564, 6], [807, 500], [878, 400], [779, 500], [255, 6], [932, 7]]) },
   ], more: "zz" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[785, 342], [563, 218], [746, 471], [592, 37]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "Schreibe untereinander und subtrahiere.", cols: 2, items: [SW(684, 51), SW(935, 418)] },
    { lv: 1, txt: "Probe: Rechne plus.", cols: 2, items: [[572, 238], [864, 491]].map(([a, b]) => ({ ...SA([a - b, b], "+"), html: `<b>${a} − ${b} = ${a - b}</b><br>Probe:`, lab: `Probe ${a} − ${b}` })) },
    { lv: 1, txt: "Im Kopf.", cols: 3, items: L([[700, 300], [480, 50], [369, 7]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne Stelle für Stelle.", "Ich beginne bei den Einern.", "Ich wechsle, wenn es nicht geht."] },
   ] },
];

const MORE = {
  ohne: { cols: 4, n: 4, gen: () => { const a = rnd(5, 9) * 100 + rnd(5, 9) * 10 + rnd(5, 9), b = rnd(1, 4) * 100 + rnd(0, 4) * 10 + rnd(0, 4); return SU(a, b); } },
  e: { cols: 4, n: 4, gen: () => { const a = rnd(5, 9) * 100 + rnd(5, 9) * 10 + rnd(0, 3), b = rnd(1, 4) * 100 + rnd(0, 4) * 10 + rnd(4, 9); return SU(a, b); } },
  z: { cols: 4, n: 4, gen: () => { const a = rnd(5, 9) * 100 + rnd(0, 3) * 10 + rnd(5, 9), b = rnd(1, 4) * 100 + rnd(5, 9) * 10 + rnd(0, 4); return SU(a, b); } },
  zz: { cols: 4, n: 4, gen: () => { const a = rnd(500, 999), b = rnd(100, a - 50); return SU(a, b); } },
  ue: { cols: 3, n: 3, gen: () => UE(rnd(501, 949), rnd(101, 449)) },
};
