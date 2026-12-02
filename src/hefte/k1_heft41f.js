/* Klasse 1 · Heft 41 F · Cent und Einkaufen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft41F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent: CTB Betrag · BUEND bündeln · LEGE mit Stückzahl · ZUR Rückgeld · RE Rechnen mit Euro */
const HEFT = {
  id: "k1heft41f", nr: "41 F", klasse: 1, version: 1,
  title: "Cent und Einkaufen",
  sub: "Geldbeträge in Cent, Einkaufen mit Rückgeld · in kleinen Schritten",
  tool: ["geld"],
  hint: "Tipp: Mit der größten Münze beginnen. Rückgeld: bezahlter Betrag minus Preis.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Cent-Beträge noch nicht sicher bestimmen und beim Einkaufen das Rückgeld nicht berechnen können. Es führt die großen Cent-Münzen (20 ct, 50 ct) ein und übt das Rückgeld bis 20 €."],
    ["Aufbau", "Kleine Cent-Münzen bis 15 ct → große Münzen 20 ct und 50 ct → immer 10 ct bündeln → Cent-Beträge legen, auch auf zwei Arten → Rückgeld bis 10 € und bis 20 € → Rechnen mit Euro."],
    ["Typische Hürden", "20 ct und 2 ct werden verwechselt: auf die Größe und die Zahl achten. · Beim Zählen wird nicht mit der größten Münze begonnen: Münzen erst ordnen. · Beim Rückgeld wird addiert: Was habe ich? Was kostet es? Was bleibt?"],
    ["Interaktive Umsetzung", "Beträge eintippen. Beim Bündeln Münzen nacheinander antippen. Beim Legen Münzen aus der Leiste antippen; die Anzahl ist vorgegeben. Einkaufen mit Rechengeld nachspielen."],
  ],
};
const SUM = l => l.reduce((a, b) => a + b, 0);
const CTB = l => ({ geld: GELD(l), e: [`[${SUM(l)}] ct`], lab: `Cent ${SUM(l)}` });
const BUEND = (l, g) => ({ geldb: GELDB(l, g), e: [`[${SUM(l) / g}] mal ${g} ct`], lab: `immer ${g} ct` });
const CTS = [50, 20, 10, 5, 2, 1];
const LEGE = (t, n) => ({ html: `<div class="k1txt">Lege <b>${t} ct</b> mit <b>${n}</b> ${n === 1 ? "Münze" : "Münzen"}.</div>`, geld: GELDL(t, CTS, null, n), lab: `Lege ${t} ct mit ${n}` });
const WARE = (emo, p) => `<span class="k1ware"><span class="wemo">${emo}</span><span class="ptag">${p} €</span></span>`;
const ZUR = (hat, emo, p) => { const s = SUM(hat) / 100; return { html: `<div class="k1txt">Du hast das Geld unten. Du kaufst:</div><div class="k1laden">${WARE(emo, p)}</div>`, geld: GELD(hat), e: [`${s} € − ${p} € = [${s - p}] €`, `Du bekommst [${s - p}] € zurück.`], lab: `Rückgeld ${s} − ${p}` }; };
const RE = (a, op, b) => ({ e: [`${a} € ${op} ${b} € = [${op === "+" ? a + b : a - b}] €`], lab: `${a} ${op} ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Geldbeträge bestimmen – Cent", foot: "Cent-Beträge bis 15 ct.",
   tip: { l: ["Kleine Münzen:", "1 ct, 2 ct, 5 ct, 10 ct."], vis: { geld: GELD([1, 2, 5, 10]) } },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([1, 1]), CTB([2, 1]), CTB([2, 2, 1]), CTB([5, 1]), CTB([5, 2]), CTB([5, 2, 2]), CTB([10, 1]), CTB([10, 5])] },
   ], more: "klein" },
 /* S. 3 */
 { t: "Geldbeträge bestimmen – Cent", foot: "Mit der größten Münze beginnen. Andere Bündelungen sind möglich.",
   tip: { l: ["Große Münzen:", "20 ct und 50 ct."], vis: { geld: GELD([20, 50]) } },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([10, 10]), CTB([20, 5]), CTB([20, 2, 1]), CTB([10, 5, 2]), CTB([50, 5]), CTB([20, 10])] },
    { lv: 2, mat: true, txt: "Immer 10 ct: Tippe die Münzen an.", cols: 1, items: [BUEND([5, 2, 2, 1, 5, 5, 2, 2, 2, 2, 1, 2], 10)] },
   ], more: "gross" },
 /* S. 4 */
 { t: "Geldbeträge legen – Cent", foot: "Andere richtige Lösungen gelten auch.",
   tasks: [
    { lv: 1, mat: true, txt: "Lege das Geld: Tippe die Münzen unten an.", cols: 2, items: [LEGE(7, 2), LEGE(8, 3), LEGE(12, 2), LEGE(15, 2), LEGE(20, 1), LEGE(30, 2), LEGE(11, 2), LEGE(25, 2)] },
    { lv: 2, mat: true, txt: "Lege 15 ct auf zwei Arten.", cols: 2, items: [LEGE(15, 2), LEGE(15, 3)] },
   ], more: "lege" },
 /* S. 5 */
 { t: "Einkaufen – Rechnen mit Geld", foot: "Mit Rechengeld nachspielen: bezahlen, Rückgeld zählen.",
   tip: { l: ["Ich habe 5 €. Der Stift kostet 2 €.", "5 € − 2 € = 3 € zurück."], vis: { html: `<div class="k1laden">${WARE("✏️", 2)}</div>` } },
   tasks: [
    { lv: 1, txt: "Wie viel bekommst du zurück?", cols: 1, items: [ZUR([500], "✏️", 2), ZUR([500], "🍎", 1), ZUR([1000], "📘", 5)] },
    { lv: 1, txt: "Wie viel bekommst du zurück?", cols: 1, items: [ZUR([1000], "🧸", 7), ZUR([1000], "🎒", 9)] },
   ], more: "zur" },
 /* S. 6 */
 { t: "Einkaufen – Rechnen mit Geld", foot: "Rückgeld berechnen. Rechnen mit Euro.",
   tasks: [
    { lv: 1, txt: "Wie viel bekommst du zurück?", cols: 1, items: [ZUR([1000], "⚽", 6), ZUR([2000], "🚂", 10), ZUR([1000, 500], "🎮", 12)] },
    { lv: 1, txt: "Rechne mit Geld.", cols: 2, items: [RE(2, "+", 3), RE(5, "+", 4), RE(10, "−", 4), RE(10, "−", 8)] },
   ], more: "zur" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([5, 2, 1]), CTB([10, 10, 5])] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(9, 3), LEGE(20, 1)] },
    { lv: 1, txt: "Wie viel bekommst du zurück?", cols: 1, items: [ZUR([1000], "📘", 4)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Cent-Münzen.", "Ich kann Cent-Beträge bestimmen.", "Ich kann das Rückgeld berechnen."] },
   ] },
];
const RL = (max, w) => { for (;;) { const l = Array.from({ length: rnd(2, 4) }, () => w[rnd(0, w.length - 1)]).sort((a, b) => b - a); if (SUM(l) <= max) return l; } };
const WAREN = ["🍎", "⚽", "📘", "🧸", "🎈", "🎒", "🧃", "✏️"];
const MORE = {
  klein: { cols: 2, n: 4, gen: () => CTB(RL(15, [10, 5, 2, 1])) },
  gross: { cols: 2, n: 4, gen: () => CTB(RL(70, [50, 20, 10, 5, 2, 1])) },
  lege: { cols: 2, n: 2, gen: () => { const l = RL(60, [50, 20, 10, 5, 2, 1]); return LEGE(SUM(l), l.length); } },
  zur: { cols: 1, n: 1, gen: () => { const h = [[500], [1000], [2000], [1000, 500]][rnd(0, 3)], s = SUM(h) / 100; return ZUR(h, WAREN[rnd(0, 7)], rnd(1, s - 1)); } },
};
