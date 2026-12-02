/* Klasse 1 · Heft 23 F · Plus mit Zehnerübergang (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft23F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft23f", nr: "23 F", klasse: 1, version: 1,
  title: "Plus mit Zehnerübergang",
  sub: "Addieren mit Überschreiten, Rechenmauern · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: 9 + 4: 9 braucht 1 bis 10. Dann noch 3 dazu.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Zehnerübergang noch zählen. Die Strategie „erst bis 10, dann weiter“ wird in kleinen Schritten aufgebaut: Zehnerfreunde wiederholen, dann Plus mit 9, mit 8, mit 7, 6, 5."],
    ["Aufbau", "Bis 10 auffüllen (Zehnerfreunde) → Plus mit 9 am Zwanzigerfeld in zwei Schritten → Plus mit 8 → Plus mit 7, 6, 5 → Aufgaben zur 10 mit drei Zahlenkarten (9 + 1 + 4) → Schritte schreiben, der erste ist vorgegeben → Rechenmauern."],
    ["Typische Hürden", "Der zweite Summand wird nicht richtig zerlegt: Wie viel ist schon verbraucht, wie viel bleibt übrig? · Der Zehnerfreund ist nicht sicher: Zehnerfreunde vorher wiederholen. · In Mauern wird von oben gerechnet: immer zwei Steine unten addieren."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Fülle bis 10 auf“: fehlende Plättchen antippen. Am Zwanzigerfeld sind die Plättchen der Aufgabe gezeigt; die Schritte werden darunter geschrieben."],
  ],
};
const AUF = a => ({ f: FADD(a, 10 - a, 1), e: [`${a} + [${10 - a}] = 10`], lab: `${a} bis 10` });
const ROW = (n, m) => `<span class="rbs">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? "b" : i < n + m ? "r" : ""}"></i>`).join("")}</span>`;
const F20 = (a, b) => `<span class="k1s20" role="img" aria-label="${a} blau und ${b} rot">${ROW(a, 10 - a)}${ROW(0, a + b - 10)}</span>`;
const SCH = (a, b, given) => { const f = 10 - a, s = a + b; return { html: given ? "" : F20(a, b), e: [`${a} + ${b} = [${s}]`, given ? `${a} + ${f} = 10` : `${a} + [${f}] = 10`, `10 + [${s - 10}] = [${s}]`], small: true, lab: `${a} + ${b} in Schritten` }; };
const ZKH = l => `<div class="k1fam" role="img" aria-label="Zahlenkarten ${l.join(", ")}">${l.map(n => `<span class="zk">${n}</span>`).join("")}</div>`;
const DREI = (a, c) => ({ html: ZKH([a, 10 - a, c]), e: [`${a} + [${10 - a}] + [${c}] = [${10 + c}]`], lab: `${a} + ${10 - a} + ${c}` });
const M2 = (a, b, mask = ["b", "gg"]) => MAUER([a, b], mask);

const PAGES = [
 /* S. 2 */
 { t: "Bis 10 auffüllen", foot: "Wiederholung der Zehnerfreunde: Sie sind der erste Schritt beim Zehnerübergang.",
   tip: { l: ["Die Zehnerfreunde helfen."], eq: "8 + 2 = 10" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Fülle bis 10 auf.", cols: 2, items: [8, 9, 7, 6, 5, 4, 3, 2].map(AUF) },
   ], more: "auf" },
 /* S. 3 */
 { t: "Plus mit 9", foot: "Bei 9 fehlt immer 1 bis zur 10.",
   tip: { l: ["9 + 4: 9 braucht 1 bis 10.", "Dann noch 3 dazu."], vis: { html: F20(9, 4) }, eq: "9 + 1 = 10<br>10 + 3 = 13" },
   tasks: [
    { lv: 1, txt: "Erst bis 10, dann weiter.", cols: 2, items: [3, 2, 5, 4, 6].map(b => SCH(9, b)) },
   ], more: "p9" },
 /* S. 4 */
 { t: "Plus mit 8", foot: "Bei 8 fehlen immer 2 bis zur 10.",
   tasks: [
    { lv: 1, txt: "Erst bis 10, dann weiter.", cols: 2, items: [3, 4, 5, 6, 7, 9].map(b => SCH(8, b)) },
   ], more: "p8" },
 /* S. 5 */
 { t: "Plus mit 7, 6 und 5", foot: "Zuerst überlegen: Wie viele fehlen bis 10?",
   tasks: [
    { lv: 1, txt: "Erst bis 10, dann weiter.", cols: 2, items: [[7, 4], [7, 5], [7, 6], [6, 5], [6, 7], [5, 8]].map(([a, b]) => SCH(a, b)) },
   ], more: "p765" },
 /* S. 6 */
 { t: "Aufgaben zur 10", foot: "Die zweite Karte ist immer der Zehnerfreund der ersten Zahl.",
   tip: { l: ["9 + 5: Ich zerlege die 5 in 1 und 4."], vis: { html: ZKH([9, 1, 4]) }, eq: "9 + 1 + 4 = 14" },
   tasks: [
    { lv: 1, txt: "Erst bis 10. Schreibe die Aufgabe.", cols: 2, items: [[9, 3], [9, 6], [8, 1], [8, 4], [7, 2], [7, 4], [6, 1], [6, 3]].map(([a, c]) => DREI(a, c)) },
   ], more: "drei" },
 /* S. 7 */
 { t: "Addieren mit Überschreiten", foot: "Der erste Schritt (bis 10) ist vorgegeben.",
   tasks: [
    { lv: 1, txt: "Rechne in Schritten. Der Zehnerfreund steht schon da.", cols: 3, items: [[9, 4], [9, 7], [8, 5], [8, 3], [7, 6], [7, 4], [6, 6], [5, 7], [9, 9], [8, 8], [6, 8], [7, 7]].map(([a, b]) => SCH(a, b, true)) },
   ], more: "sch" },
 /* S. 8 */
 { t: "Rechenmauern", foot: "Untere Steine addieren. Dann dreistöckige Mauern.",
   tip: { l: ["Zwei Steine unten ergeben den Stein oben."], eq: "8 + 5 = 13" },
   tasks: [
    { lv: 1, txt: "Rechne die Mauern.", cols: 3, items: [M2(9, 3), M2(8, 4), M2(7, 5)] },
    { lv: 1, txt: "Rechne die Mauern.", cols: 3, items: [M2(6, 6), M2(9, 7), M2(5, 8)] },
    { lv: 2, txt: "Rechne die Mauern.", cols: 2, items: [MAUER([2, 5, 3], ["b", "bb", "ggg"]), MAUER([4, 4, 5], ["b", "bb", "ggg"])] },
   ], more: "mauer" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Erst bis 10.", cols: 2, items: [SCH(9, 5, true), SCH(8, 6, true)] },
    { lv: 1, txt: "Schreibe die Aufgabe.", cols: 2, items: [DREI(7, 2), DREI(9, 5)] },
    { lv: 1, txt: "Rechenmauern", cols: 2, items: [M2(8, 7), MAUER([3, 4, 6], ["b", "bb", "ggg"])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich fülle bis 10 auf.", "Ich rechne Plusaufgaben über die 10.", "Ich kann Rechenmauern lösen."] },
   ] },
];
const UEB = (lo = 5) => { const a = rnd(lo, 9); return [a, rnd(11 - a, 9)]; };
const MORE = {
  auf: { cols: 2, n: 2, gen: () => AUF(rnd(1, 9)) },
  p9: { cols: 2, n: 2, gen: () => SCH(9, rnd(2, 9)) },
  p8: { cols: 2, n: 2, gen: () => SCH(8, rnd(3, 9)) },
  p765: { cols: 2, n: 2, gen: () => SCH(...UEB(5)) },
  drei: { cols: 2, n: 2, gen: () => DREI(rnd(5, 9), rnd(1, 8)) },
  sch: { cols: 3, n: 3, gen: () => SCH(...UEB(), true) },
  mauer: { cols: 3, n: 3, gen: () => M2(...UEB()) },
};
