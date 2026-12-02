/* Klasse 1 · Heft 13 F · Zahlen zerlegen und ergänzen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft13F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft13f", nr: "13 F", klasse: 1, version: 1,
  title: "Zahlen zerlegen und ergänzen",
  sub: "Zahlenhäuser und Zehnerfreunde bis 10 · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Im Zahlenhaus zählt links immer 1 weiter hoch, rechts 1 weiter runter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Zerlegungen noch nicht sicher abrufen. Jede Zerlegung wird mit roten und blauen Plättchen gelegt und benannt („4 ist 1 und 3“). Die Zehnerfreunde sind die wichtigste Grundlage für das Rechnen über die 10."],
    ["Aufbau", "Zerlegungen bis 5 ablesen und legen → Zahlenhäuser bis 5 (geordnet) → Zerlegungen und Zahlenhäuser bis 7 und bis 9 → die 10 zerlegen → Ergänzen zur 10 am Streifen → Zehnerfreunde ohne Streifen."],
    ["Typische Hürden", "Die Zerlegung mit 0 wird vergessen: „alle sind rot“ zeigen. · Zahlenhäuser werden ungeordnet gefüllt: links 0, 1, 2 … weiterzählen. · Beim Ergänzen wird die vorhandene Zahl eingetragen: Wie viele fehlen bis 10? Die leeren Felder zählen."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Male rot“: die fehlenden Felder am Streifen antippen, bis 10 voll sind. Die offenen Zerlegungen aus dem Papierheft sind hier mit der Lösung aus dem Lösungsheft vorgegeben. „Zehnerfreunde gleich anmalen“ wird als „Finde den Zehnerfreund“ umgesetzt."],
  ],
};
const RB = (a, b) => `<span class="rbs" role="img" aria-label="${a} rot, ${b} blau">${Array.from({ length: 10 }, (_, i) => `<i class="${i < a ? "r" : i < a + b ? "b" : ""}"></i>`).join("")}</span>`;
const RBL = (a, b) => ({ html: RB(a, b), e: [`[${a}] und [${b}]`], lab: `${a} rot, ${b} blau` });
const ZL = (a, b) => ({ f: FADD(a, b, 1), e: [`${a + b} ist ${a} und [${b}]`], lab: `${a + b} ist ${a} und ?` });
const ZRB = (a, b) => ({ html: RB(a, b), e: [`${a + b} ist [${a}] und [${b}]`], lab: `${a + b} zerlegt` });
const ZH = (n, given) => ({ haus: { top: String(n), cls: "k1h", rows: Array.from({ length: n + 1 }, (_, i) => i < given ? `${i}  ${n - i}` : `[${i}] [${n - i}]`) }, lab: `Zahlenhaus ${n}` });
const BLH = n => `<span class="rbs" role="img" aria-label="${n} blau">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? "b" : ""}"></i>`).join("")}</span>`;
const ERG = n => ({ f: FADD(n, 10 - n, 1), e: [`${n} und [${10 - n}] sind 10`], lab: `${n} bis 10` });
const ZF = a => ({ e: [`${a} und [${10 - a}]`], small: true, lab: `Zehnerfreund von ${a}` });

const PAGES = [
 /* S. 2 */
 { t: "Zahlen bis 5 zerlegen", foot: "Plättchen legen und beschreiben: „Ich sehe … rote und … blaue Plättchen.“",
   tip: { l: ["Ich sehe 1 rotes und 3 blaue Plättchen.", "4 ist 1 und 3."], vis: { html: RB(1, 3) } },
   tasks: [
    { lv: 1, txt: "Wie viele sind rot? Wie viele sind blau?", cols: 2, items: [[1, 2], [2, 1], [2, 2], [1, 3], [3, 1], [4, 1], [2, 3], [3, 2]].map(([a, b]) => RBL(a, b)) },
    { lv: 1, mat: "zf", txt: "Male dazu. Sage die Zerlegung.", cols: 2, items: [ZL(2, 3), ZL(4, 1)] },
   ], more: "rb" },
 /* S. 3 */
 { t: "Zahlenhäuser bis 5", foot: "Jede Zeile mit Plättchen legen. Links zählt immer 1 weiter hoch, rechts 1 weiter runter.",
   tip: { l: ["Im Zahlenhaus wohnen alle Zerlegungen.", "Oben 0, dann immer 1 mehr."], vis: { html: `<div class="haus k1h"><div class="roof">3</div>${[0, 1, 2, 3].map(i => `<div class="rw"><div class="line"><span>${i}</span><span>${3 - i}</span></div></div>`).join("")}</div>` } },
   tasks: [
    { lv: 1, txt: "Lege und schreibe.", cols: 4, items: [ZH(2, 1), ZH(3, 1), ZH(4, 1), ZH(5, 1)] },
    { lv: 1, txt: "Male dazu. Schreibe.", cols: 2, items: [ZL(1, 4), ZL(3, 2)] },
   ], more: "zh5" },
 /* S. 4 */
 { t: "Zahlen bis 7 zerlegen", foot: "Jede Zerlegung ist richtig. Zerlegungen legen und geordnet eintragen.",
   tasks: [
    { lv: 1, txt: "Wie viele sind rot? Wie viele sind blau?", cols: 2, items: [ZRB(2, 4), ZRB(4, 2), ZRB(3, 4), ZRB(5, 2)] },
    { lv: 1, txt: "Lege und schreibe.", cols: 2, items: [ZH(6, 1), ZH(7, 1)] },
   ], more: "zh7" },
 /* S. 5 */
 { t: "Zahlen bis 9 zerlegen", foot: "Jede Zerlegung ist richtig. Zerlegungen geordnet eintragen.",
   tasks: [
    { lv: 1, txt: "Wie viele sind rot? Wie viele sind blau?", cols: 2, items: [ZRB(3, 5), ZRB(6, 2), ZRB(4, 5), ZRB(2, 7)] },
    { lv: 1, txt: "Lege und schreibe.", cols: 2, items: [ZH(8, 2), ZH(9, 2)] },
   ], more: "zh9" },
 /* S. 6 */
 { t: "Die 10 zerlegen", foot: "Zuerst mit Plättchen legen, dann ins Zahlenhaus schreiben.",
   tasks: [
    { lv: 1, txt: "Die 10 zerlegen.", cols: 1, items: [ZH(10, 3)] },
    { lv: 1, txt: "Wie viele sind rot? Wie viele sind blau?", cols: 1, items: [ZRB(3, 7), ZRB(6, 4), ZRB(8, 2)] },
   ], more: "z10" },
 /* S. 7 */
 { t: "Ergänzen zur 10", foot: "Fehlende Felder rot anmalen und zählen. Immer 1 weniger da, also 1 mehr dazu.",
   tip: { l: ["7 sind da. Bis 10 fehlen 3.", "7 und 3 sind 10."], vis: { html: BLH(7) } },
   tasks: [
    { lv: 1, txt: "Wie viele fehlen bis 10? Male rot.", cols: 2, items: [9, 8, 7, 6, 5, 4, 3, 2].map(ERG) },
    { lv: 1, txt: "Schreibe die Zehnerfreunde.", cols: 3, items: [9, 8, 7].map(ZF) },
   ], more: "erg" },
 /* S. 8 */
 { t: "Zehnerfreunde", foot: "Zehnerfreunde der Reihe nach. Gemeinsam laut sprechen, bis sie sicher sitzen.",
   tasks: [
    { lv: 1, txt: "Immer 10! Die Zehnerfreunde.", cols: 3, items: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(ZF) },
    { lv: 1, txt: "Lies laut: „1 und 9 sind 10. 2 und 8 sind 10 …“ Wie viele fehlen bis 10?", cols: 2, items: [ERG(6), ERG(2)] },
   ], more: "zf" },
 /* S. 9 */
 { t: "Zehnerfreunde", foot: "Erst mit Hilfe des Streifens, dann ohne Streifen.",
   tasks: [
    { lv: 1, txt: "Wie viele fehlen bis 10?", cols: 1, items: [ERG(4), ERG(7), ERG(1)] },
    { lv: 1, txt: "Immer 10!", cols: 3, items: [6, 3, 8, 5, 1, 9].map(ZF) },
    { lv: 2, txt: "Finde die Zehnerfreunde.", cols: 3, items: [9, 3, 0, 2, 4].map(ZF) },
   ], more: "zf" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Zerlege.", cols: 2, items: [ZH(5, 1), { html: RB(2, 3) + "<br>" + RB(4, 2), e: ["[2] und [3]", "[4] und [2]"], small: true }] },
    { lv: 1, txt: "Immer 10!", cols: 3, items: [8, 5, 2].map(ZF) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Zahlen zerlegen.", "Ich kann ein Zahlenhaus ausfüllen.", "Ich kenne die Zehnerfreunde."] },
   ] },
];
const ZERL = (lo, hi) => { const n = rnd(lo, hi), a = rnd(1, n - 1); return [a, n - a]; };
const MORE = {
  rb: { cols: 2, n: 4, gen: () => RBL(...ZERL(2, 5)) },
  zh5: { cols: 2, n: 1, gen: () => ZH(rnd(3, 5), 1) },
  zh7: { cols: 2, n: 2, gen: () => ZRB(...ZERL(6, 7)) },
  zh9: { cols: 2, n: 2, gen: () => ZRB(...ZERL(8, 9)) },
  z10: { cols: 1, n: 2, gen: () => ZRB(...ZERL(10, 10)) },
  erg: { cols: 2, n: 2, gen: () => ERG(rnd(1, 9)) },
  zf: { cols: 3, n: 3, gen: () => ZF(rnd(0, 10)) },
};
