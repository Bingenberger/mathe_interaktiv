/* Klasse 1 · Heft 25 F · Minus mit Zehnerübergang (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft25F_Minus_mit_Zehneruebergang.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft25f", nr: "25 F", klasse: 1, version: 1,
  title: "Minus mit Zehnerübergang",
  sub: "Subtrahieren mit Überschreiten, Rechenmauern · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Erst bis 10 zurück – so viele weg, wie Einer da sind. Dann weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Subtrahieren über die 10 noch rückwärts zählen. Die Strategie „erst bis 10 zurück, dann weiter“ wird nach Ausgangszahlen gestuft geübt: von 11 und 12, dann 13 und 14, dann 15 bis 17."],
    ["Aufbau", "Bis 10 zurück (Wiederholung) → erster Zehnerübergang mit kleinen Zahlen → Minus von 11 und 12 → von 13 und 14 → von 15, 16 und 17 → Schritte mit vorgegebenem erstem Schritt → fehlende Steine in Rechenmauern."],
    ["Typische Hürden", "Der Rest wird nicht richtig bestimmt: Wie viel muss nach dem ersten Schritt noch weg? · Im zweiten Schritt wird von 10 aus vorwärts gezählt: 10 − 2 heißt zurück. · Bei Mauern mit fehlendem Stein unten wird addiert: oben minus der bekannte Stein."],
    ["Interaktive Umsetzung", "Zahlen eintippen. Am Zwanzigerfeld werden die weggenommenen Plättchen angetippt und so durchgestrichen. Rechenmauern: fehlende Steine eintippen."],
  ],
};
const B10 = n => ({ e: [`${n} − [${n - 10}] = 10`] });
const SCH = (n, k, given) => { const e1 = n - 10, r = n - k; return { e: [`${n} − ${k} = [${r}]`, given ? `${n} − ${e1} = 10` : `${n} − [${e1}] = 10`, `10 − [${k - e1}] = [${r}]`], small: true, lab: `${n} − ${k} in Schritten` }; };
const SCHF = (n, k) => ({ ...SCH(n, k), f: FSTR(n, k, 2) });
const MF = (a, b, links) => MAUER([a, b], ["g", links ? "bg" : "gb"]);

const PAGES = [
 /* S. 2 */
 { t: "Bis 10 zurück", foot: "Wiederholung. Dann erster Zehnerübergang mit kleinen Zahlen.",
   tip: { l: ["Bis 10 zurück:", "so viele weg, wie Einer da sind."], eq: "13 − 3 = 10" },
   tasks: [
    { lv: 1, txt: "Bis 10 zurück.", cols: 2, items: [13, 15, 16, 11, 12, 17, 18, 14].map(B10) },
    { lv: 1, mat: "zf", txt: "Erst bis 10, dann weiter.", cols: 3, items: [[11, 2], [11, 3], [12, 3]].map(([n, k]) => SCH(n, k)) },
   ], more: "b10" },
 /* S. 3 */
 { t: "Minus von 11 und 12", foot: "Bei 12 zuerst 2 weg, bei 11 zuerst 1 weg.",
   tasks: [
    { lv: 1, txt: "Erst bis 10, dann weiter.", cols: 2, items: [[12, 4], [12, 5], [11, 4], [12, 6], [11, 5], [12, 7]].map(([n, k]) => SCHF(n, k)) },
   ], more: "s1112" },
 /* S. 4 */
 { t: "Minus von 13 und 14", foot: "Bei 13 zuerst 3 weg, bei 14 zuerst 4 weg.",
   tasks: [
    { lv: 1, txt: "Erst bis 10, dann weiter.", cols: 2, items: [[13, 4], [13, 5], [14, 5], [13, 7], [14, 6], [14, 8]].map(([n, k]) => SCHF(n, k)) },
   ], more: "s1314" },
 /* S. 5 */
 { t: "Minus von 15, 16 und 17", foot: "Die Einer der ersten Zahl zeigen, wie viele zuerst weggenommen werden.",
   tasks: [
    { lv: 1, txt: "Erst bis 10, dann weiter.", cols: 2, items: [[15, 6], [15, 8], [16, 7], [16, 9], [17, 8], [17, 9]].map(([n, k]) => SCHF(n, k)) },
   ], more: "s1517" },
 /* S. 6 */
 { t: "Subtrahieren mit Überschreiten", foot: "Der erste Schritt (bis 10) ist vorgegeben.",
   tasks: [
    { lv: 1, txt: "Rechne in Schritten. Der erste Schritt steht schon da.", cols: 3, items: [[13, 5], [12, 4], [14, 7], [11, 3], [15, 8], [16, 9], [13, 6], [12, 8], [17, 9], [14, 5], [11, 6], [15, 7]].map(([n, k]) => SCH(n, k, true)) },
   ], more: "sch" },
 /* S. 7 */
 { t: "Rechenmauern", foot: "Fehlenden Stein mit Minus oder Ergänzen finden. Dann Schritt für Schritt.",
   tip: { l: ["Oben 13, unten links 8.", "Was fehlt?"], eq: "13 − 8 = 5" },
   tasks: [
    { lv: 1, txt: "Was fehlt?", cols: 3, items: [MF(9, 3), MF(8, 4), MF(7, 5)] },
    { lv: 1, txt: "Was fehlt?", cols: 3, items: [MF(6, 6), MF(5, 9, true), MF(4, 8, true)] },
    { lv: 2, txt: "Was fehlt?", cols: 2, items: [MAUER([3, 5, 4], ["g", "bb", "ggb"]), MAUER([2, 6, 5], ["g", "bb", "ggb"])] },
   ], more: "mauer" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Erst bis 10.", cols: 2, items: [SCH(13, 5), SCH(15, 7)] },
    { lv: 1, txt: "Rechne in Schritten.", cols: 2, items: [SCH(14, 6, true), SCH(12, 5, true)] },
    { lv: 1, txt: "Was fehlt?", cols: 2, items: [MF(9, 6), MF(7, 7)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne erst bis zur 10.", "Ich rechne Minusaufgaben über die 10.", "Ich finde fehlende Steine."] },
   ] },
];
const UEB = (lo, hi) => { const n = rnd(lo, hi); return [n, rnd(n - 9, 9)]; };
const MORE = {
  b10: { cols: 2, n: 2, gen: () => B10(rnd(11, 19)) },
  s1112: { cols: 2, n: 2, gen: () => SCH(...UEB(11, 12)) },
  s1314: { cols: 2, n: 2, gen: () => SCH(...UEB(13, 14)) },
  s1517: { cols: 2, n: 2, gen: () => SCH(...UEB(15, 17)) },
  sch: { cols: 3, n: 3, gen: () => SCH(...UEB(11, 17), true) },
  mauer: { cols: 3, n: 3, gen: () => { const a = rnd(3, 9); return MF(a, rnd(11 - a, 9), rnd(0, 1)); } },
};
