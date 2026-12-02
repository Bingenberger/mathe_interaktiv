/* Klasse 4 · Heft 2 F · Wiederholung: Schriftlich rechnen bis 1000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft02F_Wiederholung_Schriftlich_rechnen_bis_1000.pdf (+ Lösung). Seite i = Papierseite i+2.
   SA([a, b], "+") schriftlich addieren · SA([a, b], "-", { method: "ab" }) Abziehen mit Wechseln (neue Ziffern oben) · write: true = selbst untereinander schreiben */
const HEFT = {
  id: "k4heft02f", nr: "2 F", klasse: 4, version: 1,
  title: "Wiederholung: Schriftlich rechnen bis 1000",
  sub: "Stelle für Stelle, Überträge, Überschlag, Probe, Rechner · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Fang immer bei den Einern an. Sprich jede Stelle laut: „8 plus 5 gleich 13, schreibe 3, übertrage 1.“",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Der Weg führt vom Material über das Bild und die Vorstellung zum Rechnen ohne Hilfe. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Stellentafel (Stelle für Stelle) → schriftlich ohne Übertrag → Übertrag bei den Einern (Bündeln) → Übertrag bei den Zehnern → Runden und Überschlag → Subtraktion ohne Wechseln → einmal wechseln → zweimal wechseln und Nullen → Probe → Kopf oder schriftlich → Rechner."],
    ["Typische Hürden", "Überträge werden vergessen oder an die falsche Stelle geschrieben: jede Stelle laut sprechen lassen. · Beim Subtrahieren wird oft die kleinere von der größeren Ziffer abgezogen (2 − 5 → 3): das Wechseln mit Material (Stellentafel, Plättchen) zeigen."],
    ["Interaktive Umsetzung", "Schriftliche Rechnungen werden Kästchen für Kästchen von rechts nach links geführt; Überträge kommen in die kleinen Felder. Beim Wechseln stehen die neuen Ziffern oben, die alte Ziffer ist durchgestrichen. Die Probe wird als schriftliche Addition gerechnet. Den Rechner gibt es im Material-Knopf nicht – die Kinder nutzen einen echten Taschenrechner."],
  ],
};
const A = (a, b, o = {}) => SA([a, b], "+", o);
const AW = (a, b) => ({ ...A(a, b, { write: true }), html: `<b>${a} + ${b}</b>` });
const SU = (a, b, o = {}) => SA([a, b], "-", { method: "ab", ...o });
const SW = (a, b) => ({ ...SU(a, b, { write: true }), html: `<b>${a} − ${b}</b>` });
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const r100 = n => Math.round(n / 100) * 100;
const BU = (n, u) => ({ e: [u === "E" ? `${n} E = [1] Z [${n - 10}] E` : `${n} Z = [1] H [${n - 10}] Z`] });
const WE = n => ({ e: [`${Math.floor(n / 10)} Z ${n % 10} E = [${Math.floor(n / 10) - 1}] Z [${n % 10 + 10}] E`] });
const RU = n => ({ e: [`${n} ≈ [${r100(n)}]`] });
const UE = (a, o, b) => ({ e: [`${a} ${o === "+" ? "+" : "−"} ${b}`, `Ü: [${r100(a)}] ${o === "+" ? "+" : "−"} [${r100(b)}] = [${o === "+" ? r100(a) + r100(b) : r100(a) - r100(b)}]`], small: true, lab: `Überschlag ${a} ${o} ${b}` });
const UEG = (a, b) => ({ ...A(a, b), html: `<b>${a} + ${b}</b>`, e: [`Ü: [${r100(a)}] + [${r100(b)}] = [${r100(a) + r100(b)}]`], lab: `Überschlag und genau ${a} + ${b}` });
const PR = (a, b, r) => ({ html: `<b>${a} − ${b} = ${r}</b>`, e: [`Probe: ${r} + ${b} = [${r + b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok: r + b === a ? 0 : 1, hint: "Kommt bei der Probe die obere Zahl heraus?" }, small: true, lab: `Probe ${a} − ${b} = ${r}` });
const PROBE = (a, b) => [{ ...SU(a, b), html: `<b>${a} − ${b}</b>`, lab: `${a} − ${b}` }, { ...SA([a - b, b], "+"), html: "<b>Probe:</b>", lab: `Probe ${a} − ${b}` }];
const KOPF = (a, o, b, kopf) => ({ e: [E(a, o, b)], choice: { q: "", opts: ["im Kopf", "schriftlich"], ok: kopf ? 0 : 1 }, small: true, lab: `${a} ${o} ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Rechnen in der Stellentafel",
   tip: { l: ["Ich rechne Stelle für Stelle:", "E + E, Z + Z, H + H."], eq: "234 + 152 = 386" },
   tasks: [
    { lv: 1, txt: "Rechne in der Stellentafel.", cols: 3, items: [[144, 524], [300, 385], [707, 131], [335, 314], [203, 702], [133, 155]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Auch minus geht so.", cols: 3, items: [[689, 247], [408, 104], [557, 442]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[310, 471], [310, 609], [324, 511]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Im Kopf: Stelle für Stelle.", cols: 3, items: L([[408, "+", 390], [750, "+", 126], [511, "+", 406]]) },
   ], more: "ohne" },
 /* S. 3 */
 { t: "Schriftlich addieren",
   tip: { l: ["Erst die Einer, dann die Zehner,", "dann die Hunderter."], eq: "4 + 2 = 6 · 3 + 5 = 8 · 2 + 1 = 3" },
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[222, 123], [300, 576], [249, 550], [764, 224], [232, 667], [240, 628], [134, 230], [237, 560]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Schreibe stellengerecht untereinander und addiere.", cols: 4, items: [[243, 35], [512, 46], [61, 714], [402, 305]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[513, 256], [623, 132], [260, 502], [802, 123], [606, 171], [501, 328], [111, 526], [551, 443]].map(([a, b]) => A(a, b)) },
   ], more: "ohne" },
 /* S. 4 */
 { t: "Übertrag bei den Einern",
   tip: { l: ["8 E + 5 E = 13 E. Das sind 1 Z und 3 E.", "Die 1 schreibe ich klein unter die Zehner."], eq: "248 + 135 = 383" },
   tasks: [
    { lv: 1, txt: "Bündle die Einer.", cols: 3, items: [13, 15, 11, 17, 12, 16].map(n => BU(n, "E")) },
    { lv: 1, txt: "Addiere schriftlich. Denke an den Übertrag.", cols: 4, items: [[161, 529], [538, 442], [133, 807], [206, 756], [146, 835], [339, 626], [339, 615], [424, 167]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[317, 239], [505, 286], [219, 249], [428, 357], [887, 104], [544, 238], [309, 535], [704, 129]].map(([a, b]) => A(a, b)) },
   ], more: "ue" },
 /* S. 5 */
 { t: "Übertrag bei den Zehnern",
   tip: { l: ["7 Z + 5 Z = 12 Z. Das sind 1 H und 2 Z.", "Die 1 schreibe ich klein unter die Hunderter."], eq: "372 + 251 = 623" },
   tasks: [
    { lv: 1, txt: "Übertrag bei den Zehnern.", cols: 4, items: [[285, 150], [353, 265], [293, 251], [136, 372]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Zwei Überträge.", cols: 4, items: [[692, 229], [191, 399], [177, 454], [602, 199]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Schreibe untereinander und addiere.", cols: 4, items: [[422, 409], [219, 364], [360, 358], [204, 379]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[193, 697], [136, 788], [194, 288], [599, 356], [357, 555], [198, 499], [257, 487], [266, 496]].map(([a, b]) => A(a, b)) },
   ], more: "ue2" },
 /* S. 6 */
 { t: "Überschlagen",
   tip: { l: ["Ich runde auf Hunderter."], eq: "483 ≈ 500 · 157 ≈ 200<br>Ü: 500 + 200 = 700" },
   tasks: [
    { lv: 1, txt: "Runde auf Hunderter.", cols: 3, items: [483, 157, 614, 278, 359, 292, 187, 643, 751].map(RU) },
    { lv: 1, txt: "Rechne den Überschlag.", cols: 3, items: [[483, 157], [614, 278], [359, 292], [187, 643], [305, 412], [528, 261]].map(([a, b]) => UE(a, "+", b)) },
    { lv: 2, txt: "Überschlage zuerst. Rechne dann genau.", cols: 3, items: [[594, 154], [375, 233], [570, 144], [430, 485], [603, 269], [268, 671]].map(([a, b]) => UEG(a, b)) },
   ], more: "ueb" },
 /* S. 7 */
 { t: "Schriftlich subtrahieren",
   tip: { l: ["Erst die Einer, dann die Zehner,", "dann die Hunderter."], eq: "786 − 352 = 434", r: ["6 − 2 = 4 · 8 − 5 = 3 · 7 − 3 = 4"] },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[577, 347], [585, 302], [533, 423], [953, 553], [827, 726], [788, 452], [722, 420], [488, 368]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "Schreibe stellengerecht untereinander und subtrahiere.", cols: 4, items: [[587, 43], [968, 325], [479, 56], [735, 214]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[998, 412], [575, 423], [885, 543], [851, 520], [892, 282], [259, 132], [542, 321], [758, 346]].map(([a, b]) => SU(a, b)) },
   ], more: "subo" },
 /* S. 8 */
 { t: "Subtrahieren mit Wechseln",
   tip: { l: ["2 − 5 geht nicht. Ich wechsle 1 Z in 10 E:", "12 − 5 = 7. Bei den Zehnern sind jetzt nur noch 3 Z."], eq: "742 − 315 = 427" },
   tasks: [
    { lv: 1, txt: "Wechsle 1 Zehner in 10 Einer.", cols: 3, items: [42, 75, 31, 80, 53, 64].map(WE) },
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[950, 123], [670, 112], [982, 223], [546, 228], [975, 427], [796, 569], [993, 429], [367, 148]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Jetzt fehlen Zehner. Wechsle 1 H in 10 Z.", cols: 4, items: [[715, 682], [745, 571], [841, 250], [647, 475], [418, 386], [879, 188], [984, 693], [624, 230]].map(([a, b]) => SU(a, b)) },
   ], more: "sub1" },
 /* S. 9 */
 { t: "Zweimal wechseln",
   tip: { l: ["Hier wechsle ich zweimal.", "Bei einer Null wechsle ich erst 1 H in 10 Z."], eq: "728 − 457 = 271" },
   tasks: [
    { lv: 1, txt: "Zweimal wechseln.", cols: 4, items: [[546, 179], [983, 384], [732, 134], [936, 137]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Achtung, Null!", cols: 4, items: [[604, 237], [503, 168], [900, 452], [705, 319]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Schreibe untereinander und subtrahiere.", cols: 4, items: [[641, 119], [229, 176], [842, 492], [871, 605]].map(([a, b]) => SW(a, b)) },
    { lv: 3, txt: "", cols: 4, items: [[425, 147], [841, 185], [600, 519], [675, 476]].map(([a, b]) => SU(a, b)) },
   ], more: "sub2" },
 /* S. 10 */
 { t: "Die Probe",
   tip: { l: ["Zur Probe rechne ich plus.", "Kommt die obere Zahl heraus, stimmt es."], eq: "693 − 236 = 457<br>457 + 236 = 693" },
   tasks: [
    { lv: 1, txt: "Rechne die Probe. Ist das Ergebnis richtig oder falsch?", cols: 2, items: [[586, 243, 343], [794, 352, 452], [671, 438, 233], [925, 614, 311]].map(([a, b, r]) => PR(a, b, r)) },
    { lv: 2, txt: "Subtrahiere schriftlich. Rechne dann die Probe.", cols: 2, items: [...PROBE(574, 231), ...PROBE(836, 418)] },
    { lv: 2, txt: "", cols: 2, items: [...PROBE(426, 264), ...PROBE(983, 769)] },
   ], more: "probe" },
 /* S. 11 */
 { t: "Im Kopf oder schriftlich",
   tip: { l: ["Leichte Zahlen rechne ich im Kopf: 620 − 70.", "Schwere Zahlen rechne ich schriftlich: 506 − 279."] },
   tasks: [
    { lv: 1, txt: "Wie rechnest du? Tippe an und rechne.", cols: 2, items: [KOPF(500, "+", 300, 1), KOPF(453, "+", 286, 0), KOPF(640, "-", 40, 1), KOPF(712, "-", 358, 0), KOPF(250, "+", 250, 1), KOPF(369, "+", 478, 0)] },
    { lv: 2, txt: "", cols: 2, items: [KOPF(800, "-", 200, 1), KOPF(936, "-", 487, 0), KOPF(390, "+", 10, 1), KOPF(247, "+", 568, 0)] },
    { lv: 2, txt: "Rechne.", cols: 2, items: [{ e: ["Addiere 400 und 350: [750]"], small: true }, { e: ["Subtrahiere 258 von 734: [476]"], small: true }] },
    { lv: 1, txt: "Rechne im Kopf.", cols: 3, items: L([[600, "+", 300], [450, "+", 50], [900, "-", 400], [780, "-", 80], [320, "+", 200], [1000, "-", 250]]) },
   ] },
 /* S. 12 */
 { t: "Der Rechner",
   tip: { l: ["Ich tippe: 3 5 6 + 2 1 8 =", "Mit C lösche ich."] },
   tasks: [
    { lv: 1, txt: "Wofür stehen die Tasten?", cols: 4, items: [["+", 0], ["−", 1], ["=", 2], ["C", 3]].map(([k, ok]) => ({ html: `<span style="display:inline-block;min-width:38px;text-align:center;font-weight:700;font-size:24px;line-height:38px;border:2px solid #555;border-radius:8px">${k}</span>`, choice: { q: "", opts: ["plus", "minus", "ist gleich", "löschen"], ok }, small: true, lab: `Taste ${k}` })) },
    { lv: 1, txt: "Rechne mit dem Rechner.", cols: 2, items: L([[356, "+", 218], [427, "+", 365], [184, "+", 609], [538, "+", 247], [719, "-", 284], [902, "-", 457], [645, "-", 318], [813, "-", 529]]) },
    { lv: 2, txt: "Prüfe mit dem Rechner. Tippe die falschen Ergebnisse an.", cols: 1, items: [{ bw: BW([{ txt: "437 + 256 = 693" }, { txt: "812 − 375 = 447" }, { txt: "264 + 519 = 783" }, { txt: "705 − 288 = 427" }], [1, 3]), lab: "falsche Ergebnisse" }] },
    { lv: 3, txt: "Rechne mit dem Rechner. Eine Zahl bleibt übrig: 326, 466, 552, 681, 725.", cols: 2, items: [...L([[263, "+", 418], [705, "-", 239], [348, "+", 377], [912, "-", 586]]), { e: ["Übrig bleibt: [552]"], small: true, lab: "übrig" }] },
   ] },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 3, items: [[325, 142], [438, 247], [276, 158]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 3, items: [[768, 345], [652, 318], [804, 263]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Überschlage.", cols: 2, items: [UE(386, "+", 214), UE(712, "-", 289)] },
    { lv: 2, txt: "Rechne die Probe.", cols: 2, items: [PR(743, 418, 325), PR(615, 287, 338)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich addiere schriftlich mit Übertrag.", "Ich subtrahiere schriftlich und wechsle.", "Ich mache die Probe."] },
   ] },
];

const MORE = {
  ohne: { cols: 4, n: 4, gen: () => { const d = () => rnd(0, 4); return A(rnd(1, 4) * 100 + d() * 10 + d(), rnd(1, 4) * 100 + d() * 10 + d()); } },
  ue: { cols: 4, n: 4, gen: () => A(rnd(1, 4) * 100 + rnd(1, 4) * 10 + rnd(5, 9), rnd(1, 4) * 100 + rnd(1, 4) * 10 + rnd(5, 9)) },
  ue2: { cols: 4, n: 4, gen: () => A(rnd(100, 499), rnd(100, 499)) },
  ueb: { cols: 3, n: 3, gen: () => UE(rnd(101, 449), "+", rnd(101, 449)) },
  subo: { cols: 4, n: 4, gen: () => { const b = rnd(1, 4) * 100 + rnd(0, 4) * 10 + rnd(0, 4); return SU(b + rnd(1, 4) * 100 + rnd(0, 5) * 10 + rnd(0, 5), b); } },
  sub1: { cols: 4, n: 4, gen: () => { const a = rnd(5, 9) * 100 + rnd(3, 9) * 10 + rnd(0, 3); return SU(a, rnd(1, 3) * 100 + rnd(0, 2) * 10 + rnd(5, 9)); } },
  sub2: { cols: 4, n: 4, gen: () => { const a = rnd(500, 999); return SU(a, rnd(100, a - 50)); } },
  probe: { cols: 2, n: 2, gen: () => { const a = rnd(400, 999), b = rnd(100, a - 50); return PR(a, b, a - b + (rnd(0, 2) ? 0 : 10)); } },
};
