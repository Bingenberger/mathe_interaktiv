/* Heft 6 F · Rechnen ohne Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe2_Heft06F_Rechnen_ohne_Ueberschreiten.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   multi: mehrere Geheimschrift-Kästchen (Zahl | dazu | Ergebnis) · GSX = durchstreichen · KETTE = Rechne immer weiter */
const HEFT = {
  id: "heft6f", nr: "6 F", version: 1,
  title: "Rechnen ohne Überschreiten",
  sub: "Zehner und Einer dazu und weg · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Zehner oder Einer? Lege die Aufgabe mit dem Material (Knopf unten rechts).",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zerlegen in Zehner und Einer → Zehner dazu → Zehner weg → Einer dazu → Einer weg (jeweils mit Geheimschrift, dann Päckchen mit Muster, dann ohne Hilfe) → Zehner oder Einer unterscheiden → rund um den Zehner → gemischte Übungen."],
    ["Typische Hürden", "Zehner und Einer werden vermischt (34 + 20 = 36): Seite „Zehner oder Einer?“ gezielt wiederholen, Aufgaben sprechen lassen („2 Zehner dazu“). · Bei Päckchen wird das Muster nicht erkannt: Ergebnisse vergleichen und beschreiben lassen."],
    ["Interaktive Umsetzung", "Geheimschrift „Zeichne“: im 2. Kästchen die Zahl, die dazukommt, im 3. das Ergebnis mit „＋ Strich“/„＋ Punkt“ zeichnen. „Streiche durch“: Striche oder Punkte antippen. Rechenketten: Ergebnis jeweils in das nächste Kästchen."],
  ],
};
const Zf = n => Math.floor(n / 10), Ef = n => n % 10;
const G = n => ({ gs: GS(Zf(n), Ef(n)) });
const ZZ = n => `${n} = [${n - n % 10}] + [${n % 10}]`;
const PCK = (a, o, l) => ({ e: l.map(b => E(a, o, b)), small: true });                       // Päckchen
const ZH = (a, o, b) => ({ e: [`${Zf(a)} Z ${M(o)} ${Zf(b)} Z = [${Zf(calc(a, o, b)) - (o === "+" ? 0 : 0)}] Z`, E(a, o, b)] });
const KL = (a, o, b) => ({ e: [E(Ef(a), o, b), E(a, o, b)] });                                  // kleine Aufgabe (Einer)
const ZR = (a, o, b, ex) => ({ multi: [G(a), { gs: GSL(b) }, { gs: { ...GSL(calc(a, o, b)), nocap: true } }], ops: [M(o), "="], e: [E(a, o, b)], ex, lab: `Zeichne ${a} ${M(o)} ${b}` });
const ZRE = (a, b, ex) => ({ ...ZR(a, "+", b, ex), e: [E(Ef(a), "+", b), E(a, "+", b)] });
const XS = (a, b, ex) => ({ gs: GSX(Zf(a), Ef(a), Zf(b), Ef(b)), e: b < 10 ? [E(Ef(a), "-", b), E(a, "-", b)] : [E(a, "-", b)], ex, lab: `Streiche ${a} − ${b}` });
const L = (list, o) => list.map(([a, b]) => ({ e: [E(a, o, b)] }));
const MIX = list => list.map(s => ({ e: [s] }));

const PAGES = [
 /* S. 2 */
 { t: "Zehner und Einer", foot: "Wer Zahlen sicher zerlegt, kann die Zehner und die Einer getrennt betrachten.",
   tip: { l: ["3 Striche sind 3 Zehner: 30.", "4 Punkte sind 4 Einer."], vis: G(34), eq: "34 = 30 + 4" },
   tasks: [
    { lv: 1, txt: "Zerlege in Zehner und Einer.", cols: 3, items: [34, 52, 27, 63, 45, 71].map((n, i) => ({ ...G(n), e: [ZZ(n)], ex: i === 0, lab: `Geheimschrift ${n}` })) },
    { lv: 1, txt: "", cols: 3, items: [48, 86, 19, 92, 57, 36].map(n => ({ e: [ZZ(n)] })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [99, 95, 28, 22, 42, 72].map(n => ({ e: [`${Zf(n)} Z + ${Ef(n)} E = [${n}]`] })) },
    { lv: 1, txt: "Zerlege.", cols: 3, items: [62, 96, 32, 79, 93, 31].map(n => ({ e: [ZZ(n)] })) },
   ], more: "zerl" },
 /* S. 3 */
 { t: "Zehner dazu",
   tip: { l: ["Es kommen nur Zehner dazu."], multi: [G(23), G(30), G(53)], ops: ["+", "="], eq: "23 + 30 = 53", r: ["Die Einer bleiben gleich!"] },
   tasks: [
    { lv: 1, txt: "Zeichne und rechne: Zeichne im 2. Kästchen, was dazukommt, und im 3. Kästchen das Ergebnis.", cols: 1, items: [[23, 30], [41, 20], [15, 40], [32, 50], [26, 10], [54, 30]].map(([a, b], i) => ZR(a, "+", b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[12, 30], [35, 20], [61, 10], [44, 50], [27, 60], [53, 40]], "+") },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[60, 10], [44, 40], [18, 80], [67, 10], [61, 10], [54, 40]], "+") },
   ], more: "zplus" },
 /* S. 4 */
 { t: "Zehner dazu",
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [23, 15, 41].map(a => PCK(a, "+", [10, 20, 30, 40])) },
    { lv: 1, txt: "Die Zehner helfen.", cols: 3, items: [[34, 20], [51, 30], [28, 40], [16, 50], [62, 30], [45, 40]].map(([a, b]) => ZH(a, "+", b)) },
    { lv: 2, txt: "", cols: 3, items: L([[37, 20], [24, 60], [53, 40], [19, 70], [66, 30], [42, 50]], "+") },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[49, 10], [27, 20], [52, 10], [24, 30], [75, 20], [42, 30]], "+") },
    { lv: 2, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [17, 31, 22].map(a => PCK(a, "+", [10, 20, 30, 40])) },
   ], more: "zplus" },
 /* S. 5 */
 { t: "Zehner weg",
   tip: { l: ["Ich streiche nur Zehner durch."], vis: { gs: GSX(7, 5, 3, 0) }, eq: "75 − 30 = 45", r: ["Die Einer bleiben gleich!"] },
   tasks: [
    { lv: 1, txt: "Streiche durch und rechne: Tippe die Striche an, die weggehen.", cols: 3, items: [[75, 30], [64, 20], [58, 40], [86, 50], [47, 10], [93, 60]].map(([a, b], i) => XS(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[46, 20], [78, 50], [35, 30], [91, 40], [69, 10], [84, 70]], "-") },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[51, 40], [75, 40], [60, 10], [74, 50], [44, 10], [90, 70]], "-") },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[48, 1], [21, 10], [83, 10]], "-") },
   ], more: "zminus" },
 /* S. 6 */
 { t: "Zehner weg",
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [68, 85, 97].map(a => PCK(a, "-", [10, 20, 30, 40])) },
    { lv: 1, txt: "Die Zehner helfen.", cols: 3, items: [[74, 20], [59, 30], [86, 40], [93, 50], [67, 30], [48, 20]].map(([a, b]) => ZH(a, "-", b)) },
    { lv: 2, txt: "", cols: 3, items: L([[76, 30], [82, 60], [55, 20], [99, 40], [63, 10], [71, 50]], "-") },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[27, 10], [90, 80], [96, 70], [82, 20], [52, 10], [70, 30]], "-") },
    { lv: 2, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [74, 82, 66].map(a => PCK(a, "-", [10, 20, 30, 40])) },
   ], more: "zminus" },
 /* S. 7 */
 { t: "Einer dazu",
   tip: { l: ["Die kleine Aufgabe: 2 + 4 = 6."], multi: [G(32), G(4), G(36)], ops: ["+", "="], eq: "32 + 4 = 36", r: ["Die Zehner bleiben gleich!"] },
   tasks: [
    { lv: 1, txt: "Zeichne und rechne.", cols: 1, items: [[32, 4], [51, 3], [24, 5], [63, 6], [45, 2], [71, 7]].map(([a, b], i) => ZRE(a, b, i === 0)) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[67, 2], [72, 3], [25, 2]].map(([a, b]) => KL(a, "+", b)) },
   ], more: "eplus" },
 /* S. 8 */
 { t: "Einer dazu",
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [34, 52, 75].map(a => PCK(a, "+", [1, 2, 3, 4])) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[43, 5], [21, 6], [64, 3], [82, 7], [16, 2], [55, 4]].map(([a, b]) => KL(a, "+", b)) },
    { lv: 2, txt: "", cols: 3, items: L([[26, 3], [41, 8], [73, 5], [92, 6], [35, 4], [67, 2]], "+") },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[65, 1], [47, 1], [43, 5]].map(([a, b]) => KL(a, "+", b)) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[41, 4], [74, 1], [33, 3], [77, 2], [74, 4], [52, 3]], "+") },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: MIX([E(47, "+", 2), E(42, "-", 20), E(39, "+", 30)]) },
   ], more: "eplus" },
 /* S. 9 */
 { t: "Einer weg",
   tip: { l: ["Die kleine Aufgabe: 8 − 3 = 5."], vis: { gs: GSX(4, 8, 0, 3) }, eq: "48 − 3 = 45", r: ["Die Zehner bleiben gleich!"] },
   tasks: [
    { lv: 1, txt: "Streiche durch und rechne: Tippe die Punkte an, die weggehen.", cols: 3, items: [[48, 3], [67, 4], [39, 6], [56, 2], [78, 5], [95, 4]].map(([a, b], i) => XS(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[29, 4], [58, 7], [76, 3], [44, 2], [87, 6], [63, 1]], "-") },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[82, 2], [14, 1], [25, 4]].map(([a, b]) => KL(a, "-", b)) },
   ], more: "eminus" },
 /* S. 10 */
 { t: "Einer weg",
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [47, 69, 88].map(a => PCK(a, "-", [1, 2, 3, 4])) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[57, 4], [29, 6], [86, 3], [48, 7], [75, 2], [99, 5]].map(([a, b]) => KL(a, "-", b)) },
    { lv: 2, txt: "", cols: 3, items: L([[38, 5], [64, 3], [97, 6], [25, 4], [79, 7], [56, 6]], "-") },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[76, 2], [96, 4], [67, 1]].map(([a, b]) => KL(a, "-", b)) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[86, 4], [54, 1], [18, 8], [46, 1], [85, 1], [28, 6]], "-") },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: MIX([E(18, "+", 80), E(71, "+", 10), E(63, "+", 6)]) },
   ], more: "eminus" },
 /* S. 11 */
 { t: "Zehner oder Einer?",
   tip: { l: ["34 + 2: Es kommen 2 Einer dazu.", "34 + 20: Es kommen 2 Zehner dazu."], multi: [G(34), G(2), G(36)], ops: ["+", "="], eq: "34 + 2 = 36 &nbsp;·&nbsp; 34 + 20 = 54" },
   merk: "Schau genau: Ist es eine Zehnerzahl (20, 30 …) oder ein Einer (2, 3 …)?",
   tasks: [
    { lv: 2, txt: "", cols: 3, items: [[34, 2, 20], [51, 3, 30], [26, 4, 40], [72, 5, 10], [43, 6, 50], [65, 3, 30]].map(([a, x, y]) => ({ e: [E(a, "+", x), E(a, "+", y)] })) },
    { lv: 2, txt: "", cols: 3, items: [[58, 3, 30], [76, 4, 40], [89, 5, 20]].map(([a, x, y]) => ({ e: [E(a, "-", x), E(a, "-", y)] })) },
    { lv: 1, txt: "Schau genau.", cols: 3, items: MIX([E(46, "+", 50), E(25, "+", 60), E(28, "+", 70), E(75, "-", 1), E(23, "-", 10), E(63, "+", 1)]) },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [{ e: [KETTE(48, ["+30", "+1", "−4"])], lab: "Rechenkette ab 48" }] },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: MIX([E(46, "+", 30), E(39, "-", 10), E(64, "+", 30)]) },
   ], more: "mix" },
 /* S. 12 */
 { t: "Rund um den Zehner", foot: "Aufgabe 3: 50 − 3 ist der Rückweg von 47 + 3 = 50.",
   tip: { l: ["Bis zum nächsten Zehner: 7 + 3 = 10."], eq: "<div style='text-align:center'>37 + 3 = 40<br>40 − 3 = 37</div>", r: ["Und wieder zurück."] },
   tasks: [
    { lv: 1, txt: "Die Zehnerfreunde helfen.", cols: 3, items: [[37, 3], [52, 8], [64, 6], [21, 9], [86, 4], [45, 5]].map(([a, b]) => KL(a, "+", b)) },
    { lv: 2, txt: "", cols: 3, items: [46, 72, 18, 93, 51, 35].map(a => ({ e: [E(a, "-", Ef(a), "ar")] })) },
    { lv: 2, txt: "", cols: 3, items: L([[50, 3], [80, 6], [30, 1], [70, 4], [90, 8], [60, 5]], "-") },
    { lv: 1, txt: "Zehnerfreunde", cols: 3, items: [5, 8, 9, 4, 1, 3].map(a => ({ e: [E(a, "+", 10 - a, "ar")] })) },
    { lv: 1, txt: "Ergänze bis zum nächsten Zehner.", cols: 3, items: [47, 71, 17, 35, 91, 42].map(a => ({ e: [E(a, "+", 10 - Ef(a), "ar")] })) },
   ], more: "rund" },
 /* S. 13 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 2, txt: "Schau genau: Zehner oder Einer? Plus oder minus?", cols: 2, items: MIX([E(43, "+", 20), E(43, "+", 2), E(68, "-", 30), E(68, "-", 3), E(25, "+", 40), E(25, "+", 4), E(97, "-", 50), E(97, "-", 5), E(16, "+", 70), E(54, "-", 4)]) },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [{ e: [KETTE(23, ["+30", "+4", "−10"])], lab: "Rechenkette ab 23" }, { e: [KETTE(78, ["−3", "−40", "+2"])], lab: "Rechenkette ab 78" }] },
    { lv: 1, txt: "Schau genau.", cols: 3, items: MIX([E(79, "-", 40), E(27, "-", 2), E(23, "+", 2), E(97, "-", 3), E(39, "-", 6), E(27, "-", 4)]) },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [{ e: [KETTE(41, ["+20", "+6", "−1"])], lab: "Rechenkette ab 41" }] },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: MIX([E(84, "-", 1), E(17, "+", 40), E(54, "-", 40), E(85, "-", 4), E(75, "+", 2), E(67, "+", 20)]) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: MIX([E(46, "+", 2), E(59, "+", 40), E(24, "-", 10)]) },
   ], more: "mix" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: MIX([E(36, "+", 40), E(58, "-", 30), E(72, "+", 5), E(89, "-", 6)]) },
    { lv: 1, txt: "", cols: 2, items: [{ e: [E(45, "+", 3), E(45, "+", 30)] }, { e: [E(77, "-", 2), E(77, "-", 20)] }] },
    { lv: 1, txt: "", cols: 2, items: MIX([E(64, "+", 6, "ar"), E(83, "-", 3, "ar")]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zerlege Zahlen in Zehner und Einer.", "Ich rechne Zehner dazu und weg.", "Ich rechne Einer dazu und weg. Die kleine Aufgabe hilft.", "Ich unterscheide: Zehner oder Einer?"] },
   ] },
];

/* Zufallsaufgaben ohne Überschreiten */
const ZP = () => { const a = rnd(11, 89), b = 10 * rnd(1, 9 - Zf(a)); return [a, b]; };
const EP = () => { const a = rnd(11, 98); if (Ef(a) === 9) return [a - 1, 1]; return [a, rnd(1, 9 - Ef(a))]; };
const EMI = () => { let a; do a = rnd(12, 99); while (!Ef(a)); return [a, rnd(1, Ef(a))]; };
const MORE = {
  zerl: { cols: 3, gen: () => { const n = rnd(11, 99); return Math.random() < .5 ? { e: [ZZ(n)] } : { ...G(n), e: [ZZ(n)] }; } },
  zplus: { cols: 3, gen: () => { const [a, b] = ZP(); return [E(a, "+", b)]; } },
  zminus: { cols: 3, gen: () => { const [a, b] = ZP(); return [E(a + b, "-", b)]; } },
  eplus: { cols: 3, gen: () => { const [a, b] = EP(); return Math.random() < .5 ? [E(Ef(a), "+", b), E(a, "+", b)] : [E(a, "+", b)]; } },
  eminus: { cols: 3, gen: () => { const [a, b] = EMI(); return Math.random() < .5 ? [E(Ef(a), "-", b), E(a, "-", b)] : [E(a, "-", b)]; } },
  mix: { cols: 3, gen: () => { const k = rnd(0, 3); if (k === 0) { const [a, b] = ZP(); return [E(a, "+", b)]; } if (k === 1) { const [a, b] = ZP(); return [E(a + b, "-", b)]; } if (k === 2) { const [a, b] = EP(); return [E(a, "+", b)]; } const [a, b] = EMI(); return [E(a, "-", b)]; } },
  rund: { cols: 3, gen: () => { let a; do a = rnd(11, 99); while (!Ef(a)); return Math.random() < .5 ? [E(a, "+", 10 - Ef(a), "ar")] : [E(a - Ef(a) + 10, "-", 10 - Ef(a))]; } },
};
