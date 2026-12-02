/* Klasse 1 · Heft 27 F · Tabellen, Tafeln, Ungleichungen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft27F_Rechentabellen_und_Einspluseins.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   TAB(op, Zeilen, Spalten, leer(r, c)) Rechentabelle: Zeilenzahl op Spaltenzahl */
const HEFT = {
  id: "k1heft27f", nr: "27 F", klasse: 1, version: 1,
  title: "Tabellen, Tafeln, Ungleichungen",
  sub: "Rechentabellen, Einspluseins, Einsminuseins, Ungleichungen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Links steht die erste Zahl, oben die zweite. Nach rechts wird es immer 1 mehr.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Rechentabellen noch nicht lesen können und Ergebnisse einzeln ausrechnen. Tabellen und Tafeln zeigen Muster: nach rechts 1 mehr (bei Minus 1 weniger), nach unten 1 mehr. Wer das Muster sieht, muss nicht jede Aufgabe neu rechnen."],
    ["Aufbau", "Plustabellen mit 2 Spalten → mit Zehner → Minustabellen → kleine und große Aufgabe → kleine Einspluseins- und Einsminuseins-Tafel → große Tafeln bis 20 mit Lücken → Ungleichungen: erst rechnen, dann vergleichen."],
    ["Typische Hürden", "Zeile und Spalte werden vertauscht (bei Minus wichtig): Links steht die erste Zahl. · In der Tafel wird jede Lücke neu gerechnet: Nachbarfelder nutzen. · Bei Ungleichungen wird die Aufgabe mit der Zahl verglichen, ohne zu rechnen: erst das Ergebnis aufschreiben."],
    ["Interaktive Umsetzung", "Zahlen in die leeren Felder eintippen. Vergleichszeichen: das Kästchen antippen, bis das passende Zeichen erscheint. Die großen Tafeln haben weniger Lücken als die kleinen."],
  ],
};
const TAB = (op, rows, cols, leer = () => true) => ({ tab: [[op, ...cols.map(String)], ...rows.map((r, ri) => [String(r), ...cols.map((c, ci) => { const v = op === "+" ? r + c : r - c; return leer(ri, ci) ? `[${v}]` : String(v); })])], lab: `Tabelle ${op} ${cols.join(", ")}` });
const UNG = (a, o, b, c) => { const r = o === "+" ? a + b : a - b; return { e: [`${a} ${o} ${b} = [${r}] [${r < c ? "<" : r > c ? ">" : "="}] ${c}`] }; };
const R = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const PAGES = [
 /* S. 2 */
 { t: "Tabellen", foot: "Zeilenzahl plus Spaltenzahl. Dann mit dem Zehner.",
   tip: { l: ["Links steht 5, oben steht 2."], eq: "5 + 2 = 7" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Rechne.", cols: 2, items: [TAB("+", [3, 5, 6], [1, 2]), TAB("+", [2, 4, 5], [3, 4])] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [TAB("+", [2, 5, 8, 9], [10]), TAB("+", [10, 12, 14], [2, 3])] },
   ], more: "tp" },
 /* S. 3 */
 { t: "Tabellen", foot: "Zeilenzahl minus Spaltenzahl. Im zweiten Zehner. Kleine und große Aufgabe.",
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [TAB("−", [5, 7, 9], [1, 2]), TAB("−", [8, 9, 10], [3, 4])] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [TAB("−", [15, 17, 19], [2, 3]), TAB("−", [15, 18, 20], [5, 10])] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [TAB("+", [3, 13], [4, 6]), TAB("−", [10, 16], [4, 6])] },
   ], more: "tm" },
 /* S. 4 */
 { t: "Kleine Tafeln", foot: "Muster nutzen: in jeder Zeile wird es 1 mehr bzw. 1 weniger.",
   tip: { l: ["Nach rechts: immer 1 mehr.", "Nach unten: immer 1 mehr."] },
   tasks: [
    { lv: 1, txt: "Die kleine Einspluseins-Tafel: Fülle die leeren Felder.", cols: 1, items: [TAB("+", R(0, 5), R(0, 5), (r, c) => (r + c) % 2 === 1)] },
    { lv: 1, txt: "Die kleine Einsminuseins-Tafel: Fülle die leeren Felder.", cols: 1, items: [TAB("−", R(5, 10), R(0, 5), (r, c) => (r + c) % 2 === 0 && c > 0)] },
   ], more: "tp" },
 /* S. 5 */
 { t: "Die Einspluseins-Tafel", foot: "Muster nutzen: nach rechts 1 mehr, nach unten 1 mehr.",
   tasks: [
    { lv: 1, txt: "Die Einspluseins-Tafel: Fülle die leeren Felder.", cols: 1, items: [TAB("+", R(0, 10), R(0, 10), (r, c) => (r + 2 * c) % 5 === 2)] },
   ], more: "tp" },
 /* S. 6 */
 { t: "Die Einsminuseins-Tafel", foot: "Nach rechts 1 kleiner, nach unten 1 größer.",
   tasks: [
    { lv: 1, txt: "Die Einsminuseins-Tafel: Fülle die leeren Felder.", cols: 1, items: [TAB("−", R(10, 20), R(0, 10), (r, c) => (2 * r + c) % 5 === 3)] },
   ], more: "tm" },
 /* S. 7 */
 { t: "Ungleichungen", foot: "Das Ergebnis wird zuerst aufgeschrieben, dann wird verglichen.",
   tip: { l: ["Erst rechnen, dann vergleichen."], eq: "4 + 3 = 7, und 7 < 9" },
   tasks: [
    { lv: 1, txt: "Rechne. Dann <, > oder = ?", cols: 2, items: [[4, "+", 3, 9], [5, "+", 5, 8], [9, "−", 4, 5], [7, "+", 2, 10], [8, "−", 6, 1], [6, "+", 6, 12]].map(a => UNG(...a)) },
    { lv: 1, txt: "Rechne. Dann <, > oder = ?", cols: 2, items: [[9, "+", 4, 12], [15, "−", 7, 9], [8, "+", 8, 16], [13, "−", 6, 6], [7, "+", 6, 14], [12, "−", 3, 8]].map(a => UNG(...a)) },
    { lv: 2, txt: "Rechne. Dann <, > oder = ?", cols: 2, items: [[5, "+", 8, 13], [16, "−", 9, 6]].map(a => UNG(...a)) },
   ], more: "ung" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [TAB("+", [4, 12], [3, 5]), TAB("−", [9, 16], [2, 4])] },
    { lv: 1, txt: "Rechne. Vergleiche.", cols: 2, items: [[6, "+", 5, 10], [14, "−", 6, 9], [9, "+", 9, 18], [11, "−", 4, 6]].map(a => UNG(...a)) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Rechentabellen ausfüllen.", "Ich finde Muster in der Tafel.", "Ich kann vergleichen."] },
   ] },
];
const MORE = {
  tp: { cols: 2, n: 2, gen: () => { const a = rnd(1, 12); return TAB("+", [a, a + 2, a + 4], [rnd(1, 3), rnd(4, 6)]); } },
  tm: { cols: 2, n: 2, gen: () => { const a = rnd(8, 14); return TAB("−", [a, a + 2, a + 4], [rnd(1, 3), rnd(4, 7)]); } },
  ung: { cols: 2, n: 2, gen: () => { const o = rnd(0, 1) ? "+" : "−", a = o === "+" ? rnd(2, 10) : rnd(8, 18), b = o === "+" ? rnd(1, 20 - a) : rnd(1, a - 1), r = o === "+" ? a + b : a - b; return UNG(a, o, b, r + rnd(-2, 2)); } },
};
