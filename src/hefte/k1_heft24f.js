/* Klasse 1 · Heft 24 F · Halbieren und Minus zur 10 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft24F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft24f", nr: "24 F", klasse: 1, version: 1,
  title: "Halbieren und Minus zur 10",
  sub: "Halbieren, Nachbaraufgaben, Minusaufgaben zur 10 · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Einer für dich, einer für mich – so verteilst du gerecht.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Minusaufgaben bis 20 noch zählend lösen. Halbierungsaufgaben (8 − 4) werden als Anker gelernt; Nachbaraufgaben werden davon abgeleitet. Beim Zehnerübergang gilt: erst bis 10 zurück, dann weiter."],
    ["Aufbau", "Gerecht auf zwei Teller verteilen (Hälfte) bis 20 → Tabelle der Hälften → Nachbaraufgaben um eine Halbierungsaufgabe → bis 10 zurück (so viele weg, wie Einer da sind) → in zwei Schritten über die 10 zurück (14 − 4 − 2)."],
    ["Typische Hürden", "Beim Verteilen bekommt ein Teller mehr: abwechselnd verteilen und am Ende vergleichen. · Bei Nachbaraufgaben wird die Richtung verwechselt: Wird mehr weggenommen, wird das Ergebnis kleiner. · Beim Zerlegen wird die falsche Zahl zuerst abgezogen: Die zweite Karte zeigt, wie viele es bis zur 10 sind."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Streiche durch“: Plättchen antippen, bis 10 übrig sind."],
  ],
};
const TELLER = n => `<span class="xp" role="img" aria-label="${n} Kekse">${"🍪".repeat(n)}</span> <span class="k1teller" aria-hidden="true">🍽️ 🍽️</span>`;
const HALB = n => ({ html: TELLER(n), e: [`Die Hälfte von ${n} ist [${n / 2}].`], lab: `Hälfte von ${n}` });
const HT = l => ({ e: l.map(n => `Die Hälfte von ${n} ist [${n / 2}].`), small: true, lab: "Hälften" });
const NACH = n => { const h = n / 2; return { html: `<div class="k1num" style="font-size:22px">${n} − ${h} = ${h}</div>`, e: [`${n - 1} − ${h} = [${h - 1}]`, `${n} − ${h + 1} = [${h - 1}]`, `${n + 1} − ${h} = [${h + 1}]`, `${n} − ${h - 1} = [${h + 1}]`], small: true, lab: `Nachbaraufgaben von ${n} − ${h}` }; };
const BIS10 = n => ({ f: FSTR(n, n - 10, 2), e: [`${n} − [${n - 10}] = 10`], lab: `${n} bis 10 zurück` });
const ZKH = l => `<div class="k1fam" role="img" aria-label="Zahlenkarten ${l.join(", ")}">${l.map(n => `<span class="zk">${n}</span>`).join("")}</div>`;
const DREI = (n, c) => ({ html: ZKH([n, n - 10, c]), e: [`${n} − [${n - 10}] − [${c}] = [${10 - c}]`], lab: `${n} − ${n - 10} − ${c}` });

const PAGES = [
 /* S. 2 */
 { t: "Halbieren", foot: "Mit Plättchen abwechselnd auf zwei Teller verteilen: einer für dich, einer für mich.",
   tip: { l: ["4 Kekse, 2 Teller.", "Jeder bekommt 2.", "Die Hälfte von 4 ist 2."], vis: { html: TELLER(4) } },
   tasks: [
    { lv: 1, mat: "zf", txt: "Verteile gerecht.", cols: 2, items: [4, 2, 6, 8, 10, 12].map(HALB) },
   ], more: "halb" },
 /* S. 3 */
 { t: "Halbieren", foot: "Halbieren großer Zahlen. Hälften sind die Umkehrung der Verdopplung.",
   tasks: [
    { lv: 1, txt: "Verteile gerecht.", cols: 2, items: [14, 16, 18, 20].map(HALB) },
    { lv: 1, txt: "Schreibe die Hälfte.", cols: 2, items: [HT([2, 4, 6, 8, 10]), HT([12, 14, 16, 18, 20])] },
   ], more: "halb" },
 /* S. 4 */
 { t: "Nachbaraufgaben", foot: "Die Halbierungsaufgabe in der Mitte ist vorgegeben.",
   tip: { l: ["Die Mitte kenne ich: 8 − 4 = 4.", "Links und rechts ändert sich 1."] },
   tasks: [
    { lv: 1, txt: "Die Mitte hilft.", cols: 2, items: [8, 6, 10].map(NACH) },
   ], more: "nach" },
 /* S. 5 */
 { t: "Nachbaraufgaben", foot: "Die Halbierungsaufgabe in der Mitte ist vorgegeben.",
   tasks: [
    { lv: 1, txt: "Die Mitte hilft.", cols: 2, items: [12, 14, 16].map(NACH) },
   ], more: "nach" },
 /* S. 6 */
 { t: "Aufgaben zur 10", foot: "Immer so viele wegnehmen, wie Einer da sind.",
   tip: { l: ["13 Plättchen. Ich nehme 3 weg.", "Dann sind es 10."], eq: "13 − 3 = 10" },
   tasks: [
    { lv: 1, txt: "Bis 10 zurück. Streiche durch.", cols: 2, items: [13, 15, 12, 17, 11, 16, 19, 14].map(BIS10) },
   ], more: "bis10" },
 /* S. 7 */
 { t: "Aufgaben zur 10", foot: "Die zweite Karte zeigt, wie viele bis zur 10 weggenommen werden.",
   tip: { l: ["14 − 6: Erst 4 weg bis 10,", "dann noch 2 weg."], vis: { html: ZKH([14, 4, 2]) }, eq: "14 − 4 − 2 = 8" },
   tasks: [
    { lv: 1, txt: "Erst bis 10. Schreibe die Aufgabe.", cols: 2, items: [[12, 1], [13, 2], [14, 1], [11, 3], [15, 2], [16, 1], [13, 4], [12, 5]].map(([n, c]) => DREI(n, c)) },
   ], more: "drei" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Die Hälfte", cols: 2, items: [HALB(8), HALB(16)] },
    { lv: 1, txt: "Die Mitte hilft.", cols: 1, items: [NACH(10)] },
    { lv: 1, txt: "Erst bis 10.", cols: 2, items: [DREI(14, 3), DREI(12, 4)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann halbieren.", "Ich nutze Halbierungs­aufgaben.", "Ich rechne erst bis zur 10."] },
   ] },
];
const MORE = {
  halb: { cols: 2, n: 2, gen: () => HALB(2 * rnd(1, 10)) },
  nach: { cols: 2, n: 1, gen: () => NACH(2 * rnd(3, 9)) },
  bis10: { cols: 2, n: 2, gen: () => BIS10(rnd(11, 19)) },
  drei: { cols: 2, n: 2, gen: () => { const n = rnd(11, 17); return DREI(n, rnd(1, 9)); } },
};
