/* Klasse 1 · Heft 8 F · Addieren üben (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft08F_Addieren_ueben.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft08f", nr: "8 F", klasse: 1, version: 1,
  title: "Addieren üben",
  sub: "Päckchen, fehlende Zahlen, Tauschaufgabe, Aufgabenmuster · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Lege die Aufgabe mit Plättchen. Mit der größeren Zahl beginnen ist oft leichter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Plusaufgaben bis 6 noch zählend lösen. Material (Wendeplättchen, Rechenstreifen) bleibt erlaubt. Ziel ist, Beziehungen zwischen Aufgaben zu nutzen: Tauschaufgabe und Aufgabenmuster."],
    ["Aufbau", "Päckchen bis 6 → fehlende Zahlen (weiterzählen) → Aufgabe und Tauschaufgabe am Plättchenbild → Tauschaufgabe als Rechenhilfe → Aufgabenmuster (eine Zahl wird größer) → alle Aufgaben mit gleichem Ergebnis."],
    ["Typische Hürden", "Bei 1 + 4 wird von 1 aus viermal weitergezählt: Tauschaufgabe 4 + 1 nutzen. · Bei fehlenden Zahlen wird das Ergebnis eingetragen: vom ersten Summanden bis zum Ergebnis weiterzählen. · Bei Mustern wird jede Aufgabe neu gerechnet: auf die Veränderung von Aufgabe zu Aufgabe achten."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Welche Aufgaben haben das Ergebnis 4?“: alle passenden Karten antippen. Die Frage „Ist 1 + 4 leichter als 4 + 1?“ hat ein freies Antwortfeld mit Beispielantwort zum Aufdecken; sie wird nicht bewertet."],
  ],
};
const RE = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`] });
const PAK = list => list.map(([a, b]) => RE(a, b));
const FE = (a, s) => ({ e: [`${a} + [${s - a}] = ${s}`] });
const BRH = (a, b) => `<span class="rbs" role="img" aria-label="${a} blau, ${b} rot">${Array.from({ length: 10 }, (_, i) => `<i class="${i < a ? "b" : i < a + b ? "r" : ""}"></i>`).join("")}</span>`;
const TA = (a, b, pic, given) => ({ html: pic ? BRH(a, b) : "", e: [given ? `${a} + ${b} = [${a + b}]` : `[${a}] + [${b}] = [${a + b}]`, `[${b}] + [${a}] = [${a + b}]`], lab: `${a} + ${b} und Tauschaufgabe` });
const KARTE = (list, s) => ({ html: `<div class="k1num">${s}</div>`, bw: BW(list.map(([a, b]) => ({ html: `<span class="zk">${a} + ${b}</span>` })), list.map(([a, b], i) => a + b === s ? i : -1).filter(i => i >= 0)), lab: `Ergebnis ${s}` });
const MU = list => ({ e: list.map(([a, b]) => `${a} + ${b} = [${a + b}]`), small: true, lab: "Muster" });

const PAGES = [
 /* S. 2 */
 { t: "Addieren – Übungen", foot: "Wendeplättchen und Rechenstreifen nutzen. Ergebnisse erst ausrechnen, dann ankreuzen.",
   tip: { l: ["Ich rechne 4 + 2.", "Ich lege 4 und 2 dazu.", "Das sind 6."], vis: { html: BRH(4, 2) } },
   tasks: [
    { lv: 1, mat: "zf", txt: "Rechne.", cols: 2, items: PAK([[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]]) },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[4, 1], [1, 4], [0, 3], [3, 3], [2, 3], [5, 0]]) },
    { lv: 1, txt: "Welche Aufgaben haben das Ergebnis 4? Tippe an.", cols: 1, items: [KARTE([[2, 2], [3, 2], [1, 3], [4, 0]], 4)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[0, 1], [0, 0], [2, 2], [2, 4], [2, 4], [3, 1]]) },
   ], more: "re" },
 /* S. 3 */
 { t: "Addieren – Übungen", foot: "Mit Plättchen kontrollieren. Bei fehlenden Zahlen vom ersten Summanden bis zum Ergebnis weiterzählen.",
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[5, 1], [6, 0], [4, 2], [2, 4], [3, 3], [1, 5]]) },
    { lv: 1, txt: "Was fehlt?", cols: 2, items: [[3, 5], [2, 5], [4, 5], [1, 5]].map(([a, s]) => FE(a, s)) },
    { lv: 2, txt: "Finde Aufgaben mit dem Ergebnis 5.", cols: 2, items: [FE(2, 5), FE(3, 5)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[5, 1], [2, 2], [1, 1], [0, 1], [0, 4], [0, 4]]) },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[5, 0], [0, 3], [2, 2], [4, 1], [4, 0], [3, 3]]) },
   ], more: "fe" },
 /* S. 4 */
 { t: "Aufgabe und Tauschaufgabe", foot: "Das Plättchenbild von beiden Seiten lesen: von links und von rechts.",
   tip: { l: ["3 blaue und 2 rote.", "2 rote und 3 blaue."], vis: { html: BRH(3, 2) }, eq: "3 + 2 = 5<br>2 + 3 = 5" },
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabe und die Tauschaufgabe.", cols: 2, items: [[2, 1], [3, 1], [1, 4], [2, 3]].map(([a, b]) => TA(a, b, true)) },
    { lv: 1, txt: "Schreibe die Aufgabe und die Tauschaufgabe.", cols: 3, items: [[2, 1], [3, 1], [2, 1]].map(([a, b]) => TA(a, b, true, true)) },
   ], more: "ta" },
 /* S. 5 */
 { t: "Aufgabe und Tauschaufgabe", foot: "Beide Aufgaben haben dasselbe Ergebnis. Mit der größeren Zahl beginnen ist oft leichter.",
   tasks: [
    { lv: 1, txt: "Rechne. Schreibe die Tauschaufgabe.", cols: 2, items: [[1, 3], [2, 3], [1, 4], [1, 5]].map(([a, b]) => TA(a, b, false, true)) },
    { lv: 1, txt: "Die Tauschaufgabe hilft.", cols: 2, items: [{ e: ["1 + 4 = 5", "[4] + [1] = [5]"], small: true }, { e: ["2 + 3 = 5", "[3] + [2] = [5]"], small: true }] },
    { lv: 2, txt: "Ist 1 + 4 leichter als 4 + 1? Warum?", cols: 1, items: [{ e: ["1 + 4 = [5]", "4 + 1 = [5]"], note: { ph: "Ich finde … leichter, weil …", los: "4 + 1 ist leichter: Ich beginne bei 4 und zähle nur 1 weiter. Bei 1 + 4 muss ich 4 weiterzählen. Das Ergebnis ist gleich." } }] },
    { lv: 1, txt: "Schreibe die Aufgabe und die Tauschaufgabe.", cols: 3, items: [[1, 2], [4, 1], [2, 2]].map(([a, b]) => TA(a, b, false, true)) },
    { lv: 1, txt: "Schreibe die Aufgabe und die Tauschaufgabe.", cols: 3, items: [[5, 1], [2, 3], [2, 2]].map(([a, b]) => TA(a, b, false, true)) },
   ], more: "ta" },
 /* S. 6 */
 { t: "Addieren – Aufgabenmuster", foot: "Auf die Veränderung von Aufgabe zu Aufgabe achten.",
   tip: { l: ["Erste Zahl immer gleich,", "zweite Zahl immer 1 größer:", "Das Ergebnis wird immer 1 größer."], eq: "5 + 1 = 6<br>5 + 2 = 7<br>5 + 3 = 8" },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [MU([[2, 1], [2, 2], [2, 3]]), MU([[1, 1], [2, 1], [3, 1]]), MU([[1, 3], [2, 3], [3, 3]])] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 2, items: [{ e: ["3 + 1 = [4]", "3 + 2 = [5]", "[3] + [3] = [6]"], small: true }, { e: ["1 + 2 = [3]", "2 + 2 = [4]", "[3] + [2] = [5]"], small: true }] },
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 2, items: [MU([[1, 1], [2, 1], [3, 1]]), MU([[2, 1], [3, 1], [4, 1]])] },
   ], more: "mu" },
 /* S. 7 */
 { t: "Addieren – Aufgabenmuster", foot: "Zerlegungen der 5 der Reihe nach. Das Zahlenhaus hilft.",
   tip: { l: ["Alle Aufgaben haben", "das Ergebnis 5."], eq: "4 + 1 = 5<br>3 + 2 = 5<br>2 + 3 = 5" },
   tasks: [
    { lv: 1, txt: "Finde alle Plusaufgaben mit dem Ergebnis 5.", cols: 2, items: [4, 1, 3, 2].map(a => ({ e: [`5 = ${a} + [${5 - a}]`] })) },
    { lv: 2, txt: "Finde Aufgaben mit dem Ergebnis 4.", cols: 2, items: [FE(1, 4), FE(3, 4)] },
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 2, items: [MU([[1, 2], [2, 2], [3, 2]]), MU([[2, 1], [3, 1], [4, 1]])] },
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 2, items: [MU([[1, 1], [1, 2], [1, 3]]), MU([[1, 1], [2, 1], [3, 1]])] },
   ], more: "mu" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[2, 1], [1, 4], [3, 2], [2, 2]]) },
    { lv: 1, txt: "Aufgabe und Tauschaufgabe.", cols: 2, items: [TA(3, 1, false, true), TA(1, 4, false, true)] },
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 1, items: [MU([[2, 1], [2, 2], [2, 3]])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Plusaufgaben rechnen.", "Ich kenne die Tauschaufgabe.", "Ich erkenne Aufgabenmuster."] },
   ] },
];
const AB = (max = 6) => { const a = rnd(0, max); return [a, rnd(0, max - a)]; };
const MORE = {
  re: { cols: 2, n: 4, gen: () => RE(...AB()) },
  fe: { cols: 2, n: 4, gen: () => { const s = rnd(2, 6); return FE(rnd(0, s), s); } },
  ta: { cols: 2, n: 2, gen: () => { const a = rnd(1, 4); return TA(a, rnd(1, 6 - a), false, true); } },
  mu: { cols: 2, n: 2, gen: () => { const a = rnd(1, 3), b = rnd(0, 1); return MU(b ? [[a, 1], [a, 2], [a, 3]] : [[1, a], [2, a], [3, a]]); } },
};
