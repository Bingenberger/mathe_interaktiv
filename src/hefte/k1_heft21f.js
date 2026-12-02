/* Klasse 1 · Heft 21 F · Minus im zweiten Zehner (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft21F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft21f", nr: "21 F", klasse: 1, version: 1,
  title: "Minus im zweiten Zehner",
  sub: "Subtrahieren bis 20, Aufgabenmuster, Übungen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: 5 − 2 = 3 kennst du. Mit dem Zehner davor: 15 − 2 = 13. Der Zehner bleibt liegen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Minusaufgaben im zweiten Zehner noch zählend lösen. Wie beim Addieren hilft die kleine Aufgabe: Der Zehner bleibt liegen, nur bei den Einern wird weggenommen."],
    ["Aufbau", "Kleine und große Minusaufgabe mit Plättchen → kleine Aufgabe als Hilfe ohne Material → Aufgabenmuster (mehr wegnehmen, erste Zahl ändert sich) → Zahlenhäuser mit Dachzahl → Plus und Minus mit denselben Zahlen → Aufgabenfamilien."],
    ["Typische Hürden", "Der Zehner wird mit weggenommen (15 − 2 = 3): Der Zehner bleibt liegen. · Bei 13 − 3 fehlt die Einsicht „genau 10“: alle Einer sind weg. · In Familien wird 15 − 12 nicht erkannt: Die Umkehraufgabe 12 + 3 = 15 hilft."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Lege, nimm weg“: im Zwanzigerfeld die weggenommenen Plättchen antippen, sie werden durchgestrichen."],
  ],
};
const KG = (a, b, lege) => ({ ...(lege ? { f: FSTR(10 + a, b, 2) } : {}), e: [`${a} − ${b} = [${a - b}]`, `${10 + a} − ${b} = [${10 + a - b}]`], small: true, lab: `${a} − ${b} und ${10 + a} − ${b}` });
const GR = (a, b) => ({ e: [`${a} − ${b} = [${a - b}]`] });
const MU = list => ({ e: list.map(([a, b]) => `${a} − ${b} = [${a - b}]`), small: true, lab: "Muster" });
const DACH = (top, from) => ({ haus: { top: String(top), cls: "k1h", rows: Array.from({ length: top - 10 - (from - 10) + 1 }, (_, i) => `${from + i} + [${top - from - i}]`) }, lab: `Dachzahl ${top}` });
const PM = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`, `${a + b} − ${b} = [${a}]`], small: true, lab: `${a} + ${b} und zurück` });
const ZKH = l => `<div class="k1fam" role="img" aria-label="Zahlenkarten ${l.join(", ")}">${l.map(n => `<span class="zk">${n}</span>`).join("")}</div>`;
const FAM = (a, b, given) => { const c = a + b, L = [[a, "+", b, c], [b, "+", a, c], [c, "−", b, a], [c, "−", a, b]];
  return { html: ZKH([a, b, c]), e: L.map(([p, o, q, r], i) => i < given ? `${p} ${o} ${q} = ${r}` : `[${p}] ${o} [${q}] = [${r}]`), small: true, lab: `Familie ${a}, ${b}, ${c}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Subtrahieren im zweiten Zehner", foot: "Erst die kleine Aufgabe, dann mit dem Zehner davor. Der Zehner bleibt liegen.",
   tip: { l: ["5 − 2 = 3 kenne ich.", "Mit dem Zehner davor:"], eq: "15 − 2 = 13" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Lege, nimm weg und rechne.", cols: 2, items: [[5, 2], [4, 1], [6, 3], [7, 2], [3, 3]].map(([a, b]) => KG(a, b, true)) },
   ], more: "kg" },
 /* S. 3 */
 { t: "Subtrahieren im zweiten Zehner", foot: "Mit Plättchen. Dann ohne Material, kleine Aufgabe zuerst.",
   tasks: [
    { lv: 1, txt: "Lege, nimm weg und rechne.", cols: 2, items: [[8, 4], [9, 5], [6, 1], [7, 6]].map(([a, b]) => KG(a, b, true)) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[4, 2], [6, 4], [5, 5], [8, 3], [9, 1], [7, 3]].map(([a, b]) => KG(a, b)) },
   ], more: "kg" },
 /* S. 4 */
 { t: "Subtrahieren – Aufgabenmuster", foot: "Mehr wegnehmen: Ergebnis kleiner. Erste Zahl größer: Ergebnis größer.",
   tip: { l: ["Die zweite Zahl wird 1 größer.", "Das Ergebnis wird 1 kleiner."], eq: "17 − 1 = 16<br>17 − 2 = 15<br>17 − 3 = 14" },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [MU([[17, 1], [17, 2], [17, 3], [17, 4]]), MU([[19, 2], [19, 3], [19, 4], [19, 5]]), MU([[15, 1], [15, 2], [15, 3], [15, 4]])] },
    { lv: 1, txt: "Die erste Zahl ändert sich.", cols: 2, items: [MU([[14, 2], [15, 2], [16, 2], [17, 2]]), MU([[18, 5], [17, 5], [16, 5], [15, 5]])] },
   ], more: "mu" },
 /* S. 5 */
 { t: "Übungen", foot: "Zerlegungen der Dachzahl: die erste Zahl wird immer 1 größer. Minus macht Plus rückgängig.",
   tasks: [
    { lv: 1, txt: "Immer die Zahl auf dem Dach.", cols: 3, items: [DACH(15, 10), DACH(17, 10), DACH(16, 11)] },
    { lv: 1, txt: "Plus und Minus", cols: 3, items: [[12, 4], [13, 5], [11, 7]].map(([a, b]) => PM(a, b)) },
   ], more: "pm" },
 /* S. 6 */
 { t: "Übungen", foot: "Erst zwei Aufgaben vorgegeben, dann eine. Plus und Minus mit denselben Zahlen.",
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgaben.", cols: 3, items: [FAM(12, 3, 2), FAM(14, 4, 2), FAM(11, 5, 2)] },
    { lv: 2, txt: "Schreibe die Aufgaben.", cols: 3, items: [FAM(13, 2, 1), FAM(15, 4, 1), FAM(16, 3, 1)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[14, 3], [12, 6], [15, 4]].map(([a, b]) => PM(a, b)) },
   ], more: "fam" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 1, items: [KG(7, 3)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[16, 4], [18, 1], [15, 3], [19, 5], [18, 2], [14, 4]].map(([a, b]) => GR(a, b)) },
    { lv: 1, txt: "Schreibe die Aufgaben.", cols: 1, items: [FAM(13, 4, 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne Minusaufgaben bis 20.", "Ich nutze die kleine Aufgabe.", "Ich erkenne Aufgabenmuster."] },
   ] },
];
const NK = () => { const a = rnd(2, 9); return [a, rnd(1, a)]; };
const MORE = {
  kg: { cols: 2, n: 2, gen: () => KG(...NK()) },
  mu: { cols: 2, n: 1, gen: () => { const a = rnd(15, 19); return MU([[a, 1], [a, 2], [a, 3], [a, 4]]); } },
  pm: { cols: 3, n: 3, gen: () => { const a = rnd(11, 16); return PM(a, rnd(1, 19 - a)); } },
  fam: { cols: 2, n: 2, gen: () => { const a = rnd(11, 16); return FAM(a, rnd(1, 19 - a), 1); } },
};
