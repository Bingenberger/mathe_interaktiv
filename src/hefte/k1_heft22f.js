/* Klasse 1 · Heft 22 F · Ergänzen, Verdoppeln, Nachbaraufgaben (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft22F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft22f", nr: "22 F", klasse: 1, version: 1,
  title: "Ergänzen, Verdoppeln, Nachbaraufgaben",
  sub: "Rechenstrategien bis 20 · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Verdoppeln kennst du? Dann ist die Nachbaraufgabe nur 1 mehr oder 1 weniger.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bis 20 noch alles abzählen. Es baut Rechenstrategien auf: ergänzen bis zur Zielzahl, wegnehmen bis zur Zielzahl, Verdopplungen auswendig wissen und daraus Nachbaraufgaben ableiten, Aufgaben zur 10."],
    ["Aufbau", "Ergänzen bis 10 und im zweiten Zehner (Plättchen rot malen) → Vermindern (durchstreichen bis zur Zielzahl) → Verdoppeln bis 5 und bis 10 → Nachbaraufgaben um eine Verdopplung → Aufgaben zur 10 und Leuchttürme."],
    ["Typische Hürden", "Beim Ergänzen wird die Zielzahl eingetragen: nur die roten (fehlenden) Plättchen zählen. · Beim Vermindern wird das Ergebnis eingetragen: Wie viele wurden weggenommen? · Bei Nachbaraufgaben wird neu gerechnet: von der Verdopplung 1 dazu oder 1 weg."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Male rot“: fehlende Plättchen antippen. „Streiche durch“: Plättchen antippen, bis die Zielzahl übrig ist."],
  ],
};
const ERG = (a, s) => ({ f: FADD(a, s - a, s > 10 ? 2 : 1), e: [`${a} + [${s - a}] = ${s}`], lab: `${a} bis ${s}` });
const VERM = (n, r) => ({ f: FSTR(n, n - r, n > 10 ? 2 : 1), e: [`${n} − [${n - r}] = ${r}`], lab: `${n} bis ${r}` });
const KG = (a, s) => ({ e: [`${a} + [${s - a}] = ${s}`, `${10 + a} + [${s - a}] = ${10 + s}`], small: true, lab: `${a} bis ${s} und ${10 + a} bis ${10 + s}` });
const ROW = n => `<span class="rbs">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? "b" : ""}"></i>`).join("")}</span>`;
const DOPH = n => `<span class="k1s20" role="img" aria-label="oben ${n}, unten ${n}">${ROW(n)}${ROW(n)}</span>`;
const DOP = n => ({ html: DOPH(n), e: [`${n} + ${n} = [${2 * n}]`], lab: `${n} + ${n}` });
const DOPT = l => ({ e: l.map(n => `Das Doppelte von ${n} ist [${2 * n}].`), small: true, lab: "Das Doppelte" });
const RD = n => ({ e: [`${n} + ${n} = [${2 * n}]`] });
const NACH = n => ({ html: `<div class="k1num" style="font-size:22px">${n} + ${n} = ${2 * n}</div>`, e: [`${n} + ${n - 1} = [${2 * n - 1}]`, `${n - 1} + ${n} = [${2 * n - 1}]`, `${n} + ${n + 1} = [${2 * n + 1}]`, `${n + 1} + ${n} = [${2 * n + 1}]`], small: true, lab: `Nachbaraufgaben von ${n} + ${n}` });
const Z10 = a => ({ f: FADD(a, 10 - a, 1), e: [`${a} + [${10 - a}] = 10`], lab: `${a} bis 10` });
const TURM10 = from => ({ haus: { top: "10", cls: "k1h", rows: Array.from({ length: 6 }, (_, i) => { const a = from > 5 ? from - i : from + i; return i < 2 ? `${a} + ${10 - a}` : `${a} + [${10 - a}]`; }) }, lab: `Leuchtturm ab ${from}` });

const PAGES = [
 /* S. 2 */
 { t: "Ergänzen", foot: "Fehlende Plättchen bis zur Zielzahl rot malen und zählen.",
   tip: { l: ["6 Plättchen liegen.", "Bis 9 fehlen noch 3."], eq: "6 + 3 = 9" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Wie viele fehlen? Male rot.", cols: 2, items: [[6, 9], [4, 7], [5, 8], [7, 10], [3, 9], [2, 6], [8, 10], [1, 5]].map(([a, s]) => ERG(a, s)) },
   ], more: "erg" },
 /* S. 3 */
 { t: "Ergänzen", foot: "Im zweiten Zehner: Der Zehner bleibt, nur die Einer ergänzen. Kleine Aufgabe zuerst.",
   tasks: [
    { lv: 1, txt: "Wie viele fehlen? Male rot.", cols: 2, items: [[12, 15], [11, 14], [13, 17], [15, 19], [16, 18], [14, 20], [17, 20], [10, 16]].map(([a, s]) => ERG(a, s)) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[4, 7], [5, 7], [1, 7]].map(([a, s]) => KG(a, s)) },
   ], more: "erg" },
 /* S. 4 */
 { t: "Vermindern", foot: "So viele durchstreichen, bis die Zielzahl übrig ist. Durchgestrichene zählen.",
   tip: { l: ["9 Plättchen liegen.", "Ich nehme weg, bis 6 übrig sind."], eq: "9 − 3 = 6" },
   tasks: [
    { lv: 1, txt: "Wie viele weg? Streiche durch.", cols: 2, items: [[9, 6], [8, 5], [7, 3], [17, 14], [16, 12], [19, 15], [15, 11], [18, 13]].map(([n, r]) => VERM(n, r)) },
   ], more: "verm" },
 /* S. 5 */
 { t: "Verdoppeln", foot: "Oben und unten gleich viele Plättchen legen. Verdopplungen bis 5.",
   tip: { l: ["Oben 3, unten 3.", "6 ist das Doppelte von 3."], vis: { html: DOPH(3) }, eq: "3 + 3 = 6" },
   tasks: [
    { lv: 1, txt: "Verdopple.", cols: 2, items: [1, 2, 3, 4, 5, 0].map(DOP) },
    { lv: 1, txt: "Schreibe das Doppelte.", cols: 1, items: [DOPT([1, 2, 3, 4, 5])] },
   ], more: "dop5" },
 /* S. 6 */
 { t: "Verdoppeln", foot: "Verdoppeln über die 10. Verdopplungen 6 bis 10 auswendig lernen.",
   tasks: [
    { lv: 1, txt: "Verdopple.", cols: 2, items: [6, 7, 8, 9, 10, 5].map(DOP) },
    { lv: 1, txt: "Schreibe das Doppelte.", cols: 1, items: [DOPT([6, 7, 8, 9, 10])] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [6, 8, 10, 7, 9, 5].map(RD) },
   ], more: "dop10" },
 /* S. 7 */
 { t: "Nachbaraufgaben", foot: "Die Verdopplung in der Mitte ist vorgegeben. Nachbaraufgaben: 1 weniger oder 1 mehr.",
   tip: { l: ["Die Mitte kenne ich: 5 + 5 = 10.", "Links 1 weniger, rechts 1 mehr."] },
   tasks: [
    { lv: 1, txt: "Die Mitte hilft.", cols: 2, items: [5, 3, 4, 6].map(NACH) },
   ], more: "nach" },
 /* S. 8 */
 { t: "Nachbaraufgaben", foot: "Die Verdopplung in der Mitte ist vorgegeben.",
   tasks: [
    { lv: 1, txt: "Die Mitte hilft.", cols: 2, items: [7, 8, 9].map(NACH) },
   ], more: "nach" },
 /* S. 9 */
 { t: "Aufgaben zur 10", foot: "Fehlende Plättchen bis 10 rot malen. Zerlegungen der 10 fortsetzen.",
   tip: { l: ["Bis 10 fehlen noch 3."], eq: "7 + 3 = 10" },
   tasks: [
    { lv: 1, txt: "Immer 10!", cols: 2, items: [7, 4, 8, 2, 6, 9].map(Z10) },
    { lv: 1, txt: "Leuchttürme", cols: 2, items: [TURM10(9), TURM10(0)] },
   ], more: "z10" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Ergänze. Vermindere.", cols: 2, items: [ERG(13, 16), VERM(17, 14)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [{ e: ["4 + 4 = [8]"] }, { e: ["4 + 5 = [9]"] }, { e: ["3 + [7] = 10"] }, { e: ["6 + 6 = [12]"] }, { e: ["6 + 7 = [13]"] }, { e: ["8 + [2] = 10"] }] },
    { lv: 1, txt: "Die Mitte hilft.", cols: 1, items: [NACH(7)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann ergänzen und vermindern.", "Ich kenne die Verdopplungs\u00ADaufgaben.", "Ich nutze Nachbaraufgaben."] },
   ] },
];
const MORE = {
  erg: { cols: 2, n: 2, gen: () => { const s = rnd(5, 20), a = rnd(s > 10 ? 10 : 1, s - 1); return ERG(a, s); } },
  verm: { cols: 2, n: 2, gen: () => { const n = rnd(5, 19), r = rnd(n > 10 ? 10 : 1, n - 1); return VERM(n, r); } },
  dop5: { cols: 2, n: 2, gen: () => DOP(rnd(1, 5)) },
  dop10: { cols: 3, n: 3, gen: () => RD(rnd(5, 10)) },
  nach: { cols: 2, n: 1, gen: () => NACH(rnd(3, 9)) },
  z10: { cols: 2, n: 2, gen: () => Z10(rnd(1, 9)) },
};
