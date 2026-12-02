/* Klasse 1 · Heft 40 F · Unser Geld – Euro bis 20 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft40F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent: EU Betrag · LEGE mit Stückzahl · BUEND bündeln · PREIS Ware bezahlen · REICHT reicht das Geld? */
const HEFT = {
  id: "k1heft40f", nr: "40 F", klasse: 1, version: 1,
  title: "Unser Geld – Euro",
  sub: "Geldbeträge bestimmen, legen und malen · bis 20 € · in kleinen Schritten",
  tool: ["geld"],
  hint: "Tipp: Mit dem Schein beginnen und weiterzählen. Bei 2 € in Zweierschritten zählen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Geldbeträge noch Stück für Stück abzählen. Es wiederholt Münzen und Scheine und erweitert den Zahlenraum behutsam bis 20 €. Rechengeld zum Anfassen bleibt wichtig."],
    ["Aufbau", "Euro-Münzen zählen (in Zweierschritten) → Scheine 5 €, 10 €, 20 € → Beträge legen bis 10 € und bis 20 € → Geld bündeln (immer 5 €, immer 10 €) → Preise bezahlen → Reicht das Geld?"],
    ["Typische Hürden", "Bei 2 € wird in Einerschritten gezählt: 2, 4, 6 laut sprechen. · Der Schein wird mitten in der Reihe gezählt: immer mit dem größten Wert beginnen. · Beim Vergleich „reicht“ wird nur die Stückzahl angesehen: Betrag und Preis vergleichen."],
    ["Interaktive Umsetzung", "Beträge eintippen. Beim Legen Münzen und Scheine aus der Leiste antippen; die Anzahl der Stücke ist vorgegeben. Beim Bündeln die Stücke nacheinander antippen. „reicht“ oder „reicht nicht“ antippen."],
  ],
};
const SUM = l => l.reduce((a, b) => a + b, 0);
const EU = l => ({ geld: GELD(l), e: [`[${SUM(l) / 100}] €`], lab: `Euro ${SUM(l) / 100}` });
const ERL = [2000, 1000, 500, 200, 100];
const LEGE = (t, n) => ({ html: `<div class="k1txt">Lege <b>${t / 100} €</b> mit <b>${n}</b> ${n === 1 ? "Stück" : "Stücken"}.</div>`, geld: GELDL(t, ERL, null, n), lab: `Lege ${t / 100} € mit ${n}` });
const BUEND = (l, g) => ({ geldb: GELDB(l, g), e: [`[${SUM(l) / g}] mal ${g / 100} €`], lab: `immer ${g / 100} €` });
const WARE = (emo, p) => `<span class="k1ware"><span class="wemo">${emo}</span><span class="ptag">${p} €</span></span>`;
const PREIS = (emo, p, n) => ({ html: `<div class="k1laden">${WARE(emo, p)}</div><div class="k1txt">Bezahle mit <b>${n}</b> ${n === 1 ? "Stück" : "Stücken"}.</div>`, geld: GELDL(p * 100, ERL, null, n), lab: `${emo} ${p} €` });
const REICHT = (hat, emo, p) => ({ html: `<div class="k1laden">${WARE(emo, p)}</div>`, geld: GELD(hat), choice: { q: "Reicht das Geld?", opts: ["reicht", "reicht nicht"], ok: SUM(hat) >= p * 100 ? 0 : 1 }, small: true, lab: `reicht ${SUM(hat) / 100} für ${p}` });

const PAGES = [
 /* S. 2 */
 { t: "Euro-Münzen", foot: "Bei 2 € in Zweierschritten zählen: 2, 4, 6 …",
   tip: { l: ["Das sind Euro-Münzen:", "1 € und 2 €."], vis: { geld: GELD([100, 200]) } },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([100, 100]), EU([200, 100]), EU([200, 200]), EU([100, 100, 100]), EU([200, 200, 100]), EU([200, 100, 100]), EU([200, 200, 200]), EU([200, 200, 200, 100])] },
   ], more: "mz" },
 /* S. 3 */
 { t: "Euro-Scheine", foot: "Mit dem Schein beginnen und weiterzählen.",
   tip: { l: ["Das sind Euro-Scheine:", "5 €, 10 €, 20 €."], vis: { geld: GELD([500, 1000, 2000]) } },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([500, 100]), EU([500, 200]), EU([1000, 100]), EU([1000, 200]), EU([1000, 500]), EU([500, 500]), EU([1000, 200, 100]), EU([2000])] },
   ], more: "sch" },
 /* S. 4 */
 { t: "Geldbeträge legen", foot: "Bis 10 €, dann bis 20 €. Andere richtige Lösungen gelten auch.",
   tasks: [
    { lv: 1, mat: true, txt: "Lege das Geld: Tippe unten an.", cols: 2, items: [LEGE(300, 2), LEGE(400, 2), LEGE(600, 2), LEGE(700, 2), LEGE(900, 3), LEGE(1000, 1)] },
    { lv: 2, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(1200, 2), LEGE(1500, 2)] },
   ], more: "lege" },
 /* S. 5 */
 { t: "Geldbeträge bündeln", foot: "Andere Bündelungen sind möglich.",
   tip: { l: ["Ich kreise Geld ein,", "bis es genau 5 € sind."] },
   tasks: [
    { lv: 1, mat: true, txt: "Immer 5 €: Tippe die Münzen an.", cols: 1, items: [BUEND([200, 200, 100, 100, 200, 200, 100, 100, 100, 100, 100], 500)] },
    { lv: 2, mat: true, txt: "Immer 10 €.", cols: 1, items: [BUEND([500, 200, 200, 100, 200, 200, 200, 200, 200], 1000)] },
   ], more: "bu" },
 /* S. 6 */
 { t: "Geldbeträge legen", foot: "Passendes Geld legen. 3 € reichen für 3 €; 5 € reichen nicht für 8 €.",
   tasks: [
    { lv: 1, mat: true, txt: "Was kostet das? Lege das Geld.", cols: 2, items: [PREIS("🧃", 3, 2), PREIS("🧸", 6, 2), PREIS("🍎", 2, 1), PREIS("🎒", 8, 3)] },
    { lv: 1, txt: "Reicht das Geld? Tippe an.", cols: 2, items: [REICHT([200, 100], "🧃", 3), REICHT([500], "🎒", 8)] },
   ], more: "reicht" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([200, 200, 100]), EU([1000, 200])] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(700, 2), LEGE(1100, 2)] },
    { lv: 1, mat: true, txt: "Immer 5 €.", cols: 1, items: [BUEND([200, 200, 100, 200, 200, 100], 500)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Münzen und Scheine.", "Ich kann Geldbeträge bestimmen.", "Ich kann Geldbeträge legen."] },
   ] },
];
const RL = (max, w) => { for (;;) { const l = Array.from({ length: rnd(2, 4) }, () => w[rnd(0, w.length - 1)]).sort((a, b) => b - a); if (SUM(l) <= max) return l; } };
const WAREN = ["🍎", "⚽", "📘", "🧸", "🎈", "🎒", "🧃"];
const MORE = {
  mz: { cols: 2, n: 4, gen: () => EU(RL(1000, [100, 200])) },
  sch: { cols: 2, n: 4, gen: () => EU(RL(2000, [1000, 500, 200, 100])) },
  lege: { cols: 2, n: 2, gen: () => { const l = RL(2000, [1000, 500, 200, 100]); return LEGE(SUM(l), l.length); } },
  bu: { cols: 1, n: 1, gen: () => { const P = [[200, 200, 100], [500], [200, 100, 100, 100]]; return BUEND([...P[rnd(0, 2)], ...P[rnd(0, 2)]], 500); } },
  reicht: { cols: 2, n: 2, gen: () => REICHT(RL(1000, [500, 200, 100]), WAREN[rnd(0, 6)], rnd(2, 9)) },
};
