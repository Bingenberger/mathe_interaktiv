/* Klasse 1 · Heft 20 F · Plus im zweiten Zehner (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft20F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft20f", nr: "20 F", klasse: 1, version: 1,
  title: "Plus im zweiten Zehner",
  sub: "Addieren bis 20, Aufgabenmuster, Tauschaufgaben · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: 3 + 2 = 5 kennst du. Mit einem Zehner davor: 13 + 2 = 15.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Plusaufgaben im zweiten Zehner noch zählend lösen. Die „kleine Aufgabe“ (3 + 2) wird mit einem Zehner davor zur großen Aufgabe (13 + 2). So wird bekanntes Wissen übertragen."],
    ["Aufbau", "Kleine und große Aufgabe mit Plättchen am Zwanzigerfeld → kleine Aufgabe als Hilfe ohne Material → große Aufgaben allein → Aufgabenmuster → Tauschaufgabe (mit der großen Zahl beginnen) → Rechenmauern."],
    ["Typische Hürden", "Der Zehner wird beim Rechnen vergessen (13 + 2 = 5): Die 1 vorne bleibt. · Bei 2 + 15 wird von 2 aus weitergezählt: mit der großen Zahl beginnen. · In der dreistöckigen Mauer wird oben falsch addiert: Schritt für Schritt von unten nach oben."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Lege und rechne“: Plättchen im Zwanzigerfeld antippen. Rechenmauern: fehlende Steine eintippen."],
  ],
};
const KG = (a, b, lege) => ({ ...(lege ? { f: FADD(10 + a, b, 2) } : {}), e: [`${a} + ${b} = [${a + b}]`, `${10 + a} + ${b} = [${10 + a + b}]`], small: true, lab: `${a} + ${b} und ${10 + a} + ${b}` });
const GR = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`] });
const MU = list => ({ e: list.map(([a, b]) => `${a} + ${b} = [${a + b}]`), small: true, lab: "Muster" });
const TA = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`, `[${b}] + [${a}] = [${a + b}]`], small: true, lab: `${a} + ${b} und Tauschaufgabe` });
const M2 = (a, b, mask = ["b", "gg"]) => MAUER([a, b], mask);

const PAGES = [
 /* S. 2 */
 { t: "Addieren im zweiten Zehner", foot: "Erst die kleine Aufgabe legen, dann einen Zehner davorlegen.",
   tip: { l: ["3 + 2 = 5 kenne ich.", "Jetzt ist ein Zehner davor:"], eq: "13 + 2 = 15" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Lege und rechne.", cols: 2, items: [[3, 2], [4, 1], [2, 3], [5, 2], [6, 1]].map(([a, b]) => KG(a, b, true)) },
   ], more: "kg" },
 /* S. 3 */
 { t: "Addieren im zweiten Zehner", foot: "Plättchen legen. Dann ohne Material, die kleine Aufgabe zuerst.",
   tasks: [
    { lv: 1, txt: "Lege und rechne.", cols: 2, items: [[6, 3], [4, 4], [7, 2], [1, 5]].map(([a, b]) => KG(a, b, true)) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[2, 4], [5, 3], [3, 6], [1, 7], [4, 2], [8, 1]].map(([a, b]) => KG(a, b)) },
   ], more: "kg" },
 /* S. 4 */
 { t: "Addieren im zweiten Zehner", foot: "Kleine und große Aufgabe untereinander. Bei Bedarf die kleine Aufgabe dazudenken.",
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[1, 2], [2, 2], [3, 5], [4, 3], [5, 4], [6, 2]].map(([a, b]) => KG(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: [[12, 3], [13, 2], [11, 1], [11, 6], [16, 1], [12, 5], [14, 4], [15, 3], [17, 2]].map(([a, b]) => GR(a, b)) },
   ], more: "gr" },
 /* S. 5 */
 { t: "Addieren – Aufgabenmuster", foot: "Zweite Zahl + 1, Ergebnis + 1. Erste Zahl + 1, Ergebnis + 1.",
   tip: { l: ["Die zweite Zahl wird immer 1 größer.", "Das Ergebnis wird auch 1 größer."], eq: "12 + 1 = 13<br>12 + 2 = 14<br>12 + 3 = 15" },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [MU([[12, 1], [12, 2], [12, 3], [12, 4]]), MU([[14, 1], [14, 2], [14, 3], [14, 4]]), MU([[11, 2], [11, 3], [11, 4], [11, 5]])] },
    { lv: 1, txt: "Die erste Zahl wird größer.", cols: 2, items: [MU([[10, 1], [11, 1], [12, 1], [13, 1]]), MU([[15, 2], [16, 2], [17, 2], [18, 2]])] },
   ], more: "mu" },
 /* S. 6 */
 { t: "Aufgabe und Tauschaufgabe", foot: "Mit der großen Zahl beginnen und weiterzählen.",
   tip: { l: ["2 + 15: Ich fange mit der großen Zahl an."], eq: "15 + 2 = 17" },
   tasks: [
    { lv: 1, txt: "Aufgabe und Tauschaufgabe", cols: 2, items: [[2, 15], [3, 14], [1, 16], [4, 12], [5, 13]].map(([a, b]) => TA(a, b)) },
   ], more: "ta" },
 /* S. 7 */
 { t: "Rechenmauern", foot: "Untere Steine addieren. Dreistöckig: Schritt für Schritt nach oben.",
   tip: { l: ["Zwei Steine unten ergeben den Stein oben."], eq: "12 + 3 = 15" },
   tasks: [
    { lv: 1, txt: "Rechne die Mauern.", cols: 3, items: [M2(11, 4), M2(13, 2), M2(15, 3)] },
    { lv: 2, txt: "Rechne die Mauern.", cols: 3, items: [M2(2, 16, ["g", "gb"]), M2(14, 5, ["g", "bg"]), M2(3, 12, ["g", "gb"])] },
    { lv: 2, txt: "Rechne die Mauern.", cols: 2, items: [MAUER([1, 11, 3], ["b", "bb", "ggg"]), MAUER([2, 12, 4], ["b", "bb", "ggg"])] },
   ], more: "mauer" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 1, items: [KG(4, 3)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[12, 5], [15, 1], [2, 16], [13, 6], [15, 2], [3, 11]].map(([a, b]) => GR(a, b)) },
    { lv: 1, txt: "Rechenmauern", cols: 2, items: [M2(13, 4), M2(3, 15)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne Plusaufgaben bis 20.", "Ich nutze die kleine Aufgabe.", "Ich beginne mit der großen Zahl."] },
   ] },
];
const AB = () => { const a = rnd(1, 8); return [a, rnd(1, 9 - a)]; };
const MORE = {
  kg: { cols: 2, n: 2, gen: () => KG(...AB()) },
  gr: { cols: 3, n: 3, gen: () => { const [a, b] = AB(); return GR(10 + a, b); } },
  mu: { cols: 2, n: 1, gen: () => { const a = rnd(11, 15); return MU([[a, 1], [a, 2], [a, 3], [a, 4]]); } },
  ta: { cols: 2, n: 2, gen: () => { const [a, b] = AB(); return TA(Math.min(a, b), 10 + Math.max(a, b)); } },
  mauer: { cols: 2, n: 2, gen: () => { const [a, b] = AB(); return M2(10 + a, b); } },
};
