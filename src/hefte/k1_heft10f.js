/* Klasse 1 · Heft 10 F · Subtrahieren üben (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft10F_Subtrahieren_ueben.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft10f", nr: "10 F", klasse: 1, version: 1,
  title: "Subtrahieren üben",
  sub: "Päckchen, fehlende Zahlen, Aufgabenmuster · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Lege die Plättchen und streiche von hinten durch. Bei − 0 ändert sich nichts.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Minusaufgaben bis 6 noch zählend lösen. Rechenstreifen und Plättchen bleiben erlaubt. Ziel ist, Sonderfälle (− 0, gleiche Zahlen) und Muster zu erkennen."],
    ["Aufbau", "Päckchen bis 6 mit Sonderfällen → Aufgaben nach Ergebnis sortieren → fehlende Zahlen → Aufgabenmuster: zweite Zahl wird größer, erste Zahl wird größer, beide werden kleiner."],
    ["Typische Hürden", "Bei 5 − 0 wird 0 oder 4 geschrieben: Es wird nichts weggenommen. · Bei 4 − 4 fehlt die 0: Alles ist weg. · Bei fehlenden Zahlen wird das Ergebnis eingetragen: von der ersten Zahl rückwärts bis zum Ergebnis zählen."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Welche Aufgaben haben das Ergebnis …?“: alle passenden Karten antippen. „Finde eigene Aufgaben“: Die erste Zahl ist vorgegeben, die zweite wird gesucht."],
  ],
};
const RM = (n, k) => ({ e: [`${n} − ${k} = [${n - k}]`] });
const PAK = list => list.map(([n, k]) => RM(n, k));
const FM = (n, r) => ({ e: [`${n} − [${n - r}] = ${r}`] });
const KARTE = (list, s) => ({ html: `<div class="k1num">${s}</div>`, bw: BW(list.map(([a, b]) => ({ html: `<span class="zk">${a} − ${b}</span>` })), list.map(([a, b], i) => a - b === s ? i : -1).filter(i => i >= 0)), lab: `Ergebnis ${s}` });
const MU = list => ({ e: list.map(([a, b]) => `${a} − ${b} = [${a - b}]`), small: true, lab: "Muster" });
const XRSH = (n, k) => `<span class="rbs" role="img" aria-label="${n} Plättchen, ${k} durchgestrichen">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n - k ? "b" : i < n ? "x" : ""}"></i>`).join("")}</span>`;

const PAGES = [
 /* S. 2 */
 { t: "Subtrahieren – Übungen", foot: "Rechenstreifen und Plättchen nutzen. Erst ausrechnen, dann ankreuzen.",
   tip: { l: ["Ich rechne 6 − 2.", "6 Plättchen, 2 streiche ich durch.", "Es bleiben 4."], vis: { html: XRSH(6, 2) } },
   tasks: [
    { lv: 1, mat: "zf", txt: "Rechne.", cols: 2, items: PAK([[3, 1], [4, 2], [4, 1], [5, 2], [5, 1], [6, 2]]) },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[5, 4], [6, 5], [6, 3], [4, 4], [3, 3], [5, 0]]) },
    { lv: 1, txt: "Welche Aufgaben haben das Ergebnis 2? Tippe an.", cols: 1, items: [KARTE([[3, 1], [4, 2], [5, 2], [6, 4]], 2)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[6, 0], [6, 6], [4, 4], [6, 0], [5, 3], [4, 1]]) },
   ], more: "rm" },
 /* S. 3 */
 { t: "Subtrahieren – Übungen", foot: "Bei − 0 ändert sich nichts. Von der Zahl bis zum Ergebnis rückwärts zählen.",
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[6, 1], [6, 4], [5, 0], [5, 5], [4, 3], [6, 3]]) },
    { lv: 1, txt: "Was fehlt?", cols: 2, items: [[5, 4], [6, 3], [4, 2], [5, 2]].map(([n, r]) => FM(n, r)) },
    { lv: 2, txt: "Finde eigene Aufgaben.", cols: 2, items: [FM(5, 2), FM(4, 1)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[4, 3], [4, 2], [5, 5], [6, 5], [1, 0], [5, 1]]) },
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[3, 3], [5, 1], [6, 5], [5, 4], [3, 1], [4, 3]]) },
   ], more: "fm" },
 /* S. 4 */
 { t: "Subtrahieren – Aufgabenmuster", foot: "Die zweite Zahl wird größer, das Ergebnis kleiner.",
   tip: { l: ["Erste Zahl immer gleich,", "zweite Zahl immer 1 größer:", "Das Ergebnis wird immer 1 kleiner."], eq: "7 − 1 = 6<br>7 − 2 = 5<br>7 − 3 = 4" },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [MU([[4, 1], [4, 2], [4, 3]]), MU([[5, 1], [5, 2], [5, 3]]), MU([[6, 1], [6, 2], [6, 3]])] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 2, items: [{ e: ["5 − 1 = [4]", "5 − 2 = [3]", "[5] − [3] = [2]"], small: true }, { e: ["3 − 0 = [3]", "3 − 1 = [2]", "[3] − [2] = [1]"], small: true }] },
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 2, items: [MU([[4, 1], [4, 2], [4, 3]]), MU([[2, 2], [3, 2], [4, 2]])] },
   ], more: "mu" },
 /* S. 5 */
 { t: "Subtrahieren – Aufgabenmuster", foot: "Beide Zahlen beachten. Werden beide Zahlen kleiner, bleibt das Ergebnis gleich.",
   tip: { l: ["Erste Zahl immer 1 größer,", "zweite Zahl immer gleich:", "Das Ergebnis wird immer 1 größer."], eq: "5 − 1 = 4<br>6 − 1 = 5<br>7 − 1 = 6" },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [MU([[2, 1], [3, 1], [4, 1]]), MU([[3, 2], [4, 2], [5, 2]]), MU([[2, 2], [3, 2], [4, 2]])] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 2, items: [{ e: ["3 − 3 = [0]", "4 − 3 = [1]", "[5] − [3] = [2]"], small: true }, { e: ["4 − 3 = [1]", "3 − 2 = [1]", "[2] − [1] = [1]"], small: true }] },
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 2, items: [MU([[6, 1], [6, 2], [6, 3]]), MU([[2, 2], [3, 2], [4, 2]])] },
   ], more: "mu" },
 /* S. 6 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: PAK([[4, 2], [6, 1], [5, 3], [3, 3]]) },
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 1, items: [MU([[5, 1], [5, 2], [5, 3]])] },
    { lv: 1, txt: "Was fehlt?", cols: 2, items: [FM(5, 3), FM(4, 1)] },
    { lv: 1, txt: "Welche Aufgaben haben das Ergebnis 3? Tippe an.", cols: 1, items: [KARTE([[5, 2], [4, 1], [6, 4], [3, 0]], 3)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Minusaufgaben rechnen.", "Ich finde fehlende Zahlen.", "Ich erkenne Aufgabenmuster."] },
   ] },
];
const NK = () => { const n = rnd(1, 6); return [n, rnd(0, n)]; };
const MORE = {
  rm: { cols: 2, n: 4, gen: () => RM(...NK()) },
  fm: { cols: 2, n: 4, gen: () => { const n = rnd(1, 6); return FM(n, rnd(0, n)); } },
  mu: { cols: 2, n: 2, gen: () => { const a = rnd(4, 6), b = rnd(0, 1); return MU(b ? [[a, 1], [a, 2], [a, 3]] : [[a - 2, 1], [a - 1, 1], [a, 1]]); } },
};
