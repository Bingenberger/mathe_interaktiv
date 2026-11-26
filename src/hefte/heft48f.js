/* Heft 48 F · Geld und Einkaufen (Förderheft Sachrechnen, lila Eule)
   Quelle: Mathe2_Heft48F_Geld_und_Einkaufen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent: GELD zeigen · GELDL legen */
const HEFT = {
  id: "heft48f", nr: "48 F", version: 1,
  title: "Geld und Einkaufen",
  sub: "Münzen und Scheine, Euro und Cent zählen, Rückgeld bis 20 € und bis 50 € · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Fang beim größten Wert an und zähle weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen und bei den Größen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel. Rechengeld bleibt jederzeit erlaubt."],
    ["Aufbau", "Münzen und Scheine benennen → Euro-Beträge mit Scheinen zählen → Cent-Beträge zählen → Rückgeld bis 20 € → Rückgeld bis 50 € → Euro und Cent getrennt zählen."],
    ["Typische Hürden", "Münzen werden gezählt statt Werte (3 Münzen = 3 ct): Wert laut sagen und weiterzählen. · Cent und Euro werden vermischt: zwei Gruppen bilden. · Beim Rückgeld wird der Preis zum Geld addiert: Einkauf nachspielen, Rückgeld auflegen."],
    ["Interaktive Umsetzung", "„Male das Geld“: Münzen antippen und in das Feld legen; jede richtige Zusammenstellung zählt. Bei „€ oder ct“ wird die Einheit als Wort eingetragen."],
  ],
};
const EIN = (v, ex) => { const e = v >= 100; return { geld: GELD([v]), e: [ex ? `${e ? v / 100 : v} ${e ? "€" : "ct"}` : `[${e ? v / 100 : v}] [${e ? "€" : "ct"}]`], ex, lab: `Einheit ${v}` }; };
const EURO = (l, ex) => { const s = l.reduce((a, b) => a + b, 0); return { geld: GELD(l.map(x => x * 100)), e: [ex ? `${s} €` : `[${s}] €`], ex, lab: `Euro ${l.join("+")}` }; };
const CENTS = (l, ex) => { const s = l.reduce((a, b) => a + b, 0); return { geld: GELD(l), e: [ex ? `${s} ct` : `[${s}] ct`], ex, lab: `Cent ${l.join("+")}` }; };
const LEGC = t => ({ html: `<span style="font-size:20px">${t >= 100 ? `${Math.floor(t / 100)} € ${t % 100} ct` : `${t} ct`}</span>`, geld: GELDL(t, [200, 100, 50, 20, 10, 5, 2, 1]), lab: `Lege ${t}` });
const MEHR = (a, b) => ({ multi: [{ geld: GELD([a]) }, { geld: GELD([b]) }], choice: { q: "Was ist mehr wert?", opts: [WLAB(a), WLAB(b)], ok: a > b ? 0 : 1 }, lab: `Mehr ${a} ${b}` });
const WLAB = v => v >= 100 ? `${v / 100} €` : `${v} ct`;
const EC = (l, ex) => { const s = l.reduce((a, b) => a + b, 0), E = Math.floor(s / 100), c = s % 100; return { geld: GELD(l), e: [ex ? `${E} € ${c} ct` : `[${E}] € [${c}] ct`], ex, lab: `Euro Cent ${s}` }; };
const LADEN = { "🚗": 8, "🏀": 15, "📗": 9, "⛱️": 27, "🧸": 34 };
const LADENREGAL = `<div style="display:flex;gap:14px;flex-wrap:wrap;border:3px solid #a0763c;background:#fbf3e4;padding:8px 12px;border-radius:6px">${Object.entries(LADEN).map(([k, v]) => `<span style="text-align:center;font-size:30px">${k}<br><span class="zk" style="width:auto;padding:0 5px;font-size:14px;height:24px">${v} €</span></span>`).join("")}</div>`;
const RUECK = (name, hat, ic, ex) => { const p = LADEN[ic]; return { html: `<b>${name} hat</b>`, geld: GELD([hat * 100]), e: [`${name} kauft ${ic} für ${p} €.`, ex ? `zurück: ${hat - p} €` : `zurück: [${hat - p}] €`], ex, small: true, lab: `${name} Rückgeld` }; };
const ERG = (a, z) => ({ e: [`${a} + [${z - a}] = ${z}`] });

const PAGES = [
 /* S. 2 */
 { t: "Münzen und Scheine", foot: "Rechengeld sortieren: Cent-Münzen, Euro-Münzen, Scheine. 100 ct = 1 €.",
   tip: { l: ["Das sind Münzen."], vis: { geld: GELD([200, 100, 50, 20, 10, 5, 2, 1]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viel ist es? Schreibe € oder ct dazu.", cols: 3, items: [20, 200, 1000, 5, 5000, 100].map((v, i) => EIN(v, i === 0)) },
    { lv: 1, txt: "Wie viel ist es? Schreibe € oder ct dazu.", cols: 3, items: [50, 2000, 1, 200, 10, 500].map(v => EIN(v)) },
   ], more: "einheit" },
 /* S. 3 */
 { t: "Euro zählen", foot: "Immer mit dem größten Schein anfangen und weiterzählen.",
   tip: { l: ["Ich zähle: 20, 30, 35."], vis: { geld: GELD([2000, 1000, 500]) }, eq: "35 €" },
   tasks: [
    { lv: 1, txt: "Wie viel Euro sind es?", cols: 2, items: [[20, 10, 5], [10, 10, 5], [20, 20, 10], [50, 10, 5], [20, 5, 5], [50, 20]].map((l, i) => EURO(l, i === 0)) },
    { lv: 2, txt: "Wie viel Euro sind es?", cols: 2, items: [[10, 10, 10], [20, 20, 5]].map(l => EURO(l)) },
   ], more: "euro" },
 /* S. 4 */
 { t: "Cent zählen", foot: "Rechengeld benutzen und mit dem Finger beim Zählen antippen.",
   tip: { l: ["Ich zähle: 50, 70, 80."], vis: { geld: GELD([50, 20, 10]) }, eq: "80 ct" },
   tasks: [
    { lv: 1, txt: "Wie viel Cent sind es?", cols: 2, items: [[50, 20, 10], [20, 20, 10], [50, 10, 10], [50, 20, 20], [20, 10, 5, 2], [50, 20, 5, 1]].map((l, i) => CENTS(l, i === 0)) },
    { lv: 1, txt: "Lege das Geld.", cols: 2, items: [30, 60].map(LEGC) },
    { lv: 2, txt: "Was ist mehr wert? Tippe an.", cols: 1, items: [MEHR(50, 100), MEHR(200, 20), MEHR(1000, 500)] },
   ], more: "cent" },
 /* S. 5 */
 { t: "Einkaufen mit 20 €", foot: "Einkauf nachspielen. Das Rückgeld mit Rechengeld vom Preis bis 20 € auflegen.",
   tip: { l: ["Ich rechne vom Preis bis zum Geld: 8 € + 12 € = 20 €."], eq: LADENREGAL },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viel Geld bekommt das Kind zurück?", cols: 1, items: [RUECK("Ira", 20, "🚗", true), RUECK("Ben", 20, "📗"), RUECK("Pia", 20, "🏀")] },
    { lv: 1, txt: "Ergänze bis 20.", cols: 4, items: [8, 15, 9, 12].map(a => ERG(a, 20)) },
   ], more: "rueck" },
 /* S. 6 */
 { t: "Einkaufen mit 50 €", foot: "Zuerst bis zum nächsten Zehner ergänzen, dann bis 50 €: 27 € + 3 € = 30 €, 30 € + 20 € = 50 €.",
   tip: { l: ["Erst bis zum Zehner, dann bis 50."], eq: LADENREGAL },
   tasks: [
    { lv: 2, txt: "Wie viel Geld bekommt das Kind zurück?", cols: 1, items: [RUECK("Mo", 50, "⛱️"), RUECK("Ada", 50, "🧸"), RUECK("Tom", 50, "🏀"), RUECK("Kai", 50, "📗")] },
    { lv: 2, txt: "Ergänze bis 50.", cols: 4, items: [27, 34, 15, 42].map(a => ERG(a, 50)) },
   ], more: "rueck" },
 /* S. 7 */
 { t: "Euro und Cent", foot: "Euro-Münzen und Cent-Münzen zuerst in zwei Gruppen legen.",
   tip: { l: ["Erst die Euro, dann die Cent."], vis: { geld: GELD([100, 100, 20, 10]) }, eq: "2 € 30 ct" },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [[100, 100, 20, 10], [200, 50], [100, 20, 20], [200, 100, 10, 5]].map((l, i) => EC(l, i === 0)) },
    { lv: 2, txt: "Lege das Geld.", cols: 2, items: [150, 220].map(LEGC) },
    { lv: 2, txt: "Wie viel Geld ist es?", cols: 2, items: [[200, 20, 10], [100, 100, 50, 5]].map(l => EC(l)) },
   ], more: "ec" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel ist es?", cols: 2, items: [EURO([10, 5]), CENTS([20, 20, 10])] },
    { lv: 1, txt: "Wie viel Geld bekommt Lea zurück?", cols: 1, items: [RUECK("Lea", 20, "📗")] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 1, items: [EC([100, 50, 20])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Münzen und Scheine.", "Ich zähle Geld.", "Ich rechne das Rückgeld aus."] },
   ] },
];

const MORE = {
  einheit: { cols: 3, n: 3, gen: () => EIN(pick([1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000])) },
  euro: { cols: 2, n: 2, gen: () => EURO([pick([50, 20]), pick([20, 10]), pick([10, 5])]) },
  cent: { cols: 2, n: 2, gen: () => Math.random() < .5 ? CENTS([pick([50, 20]), pick([20, 10]), pick([5, 2, 1])]) : LEGC(rnd(11, 95)) },
  rueck: { cols: 4, gen: () => { const z = pick([20, 50]); return ERG(rnd(1, z - 1), z); } },
  ec: { cols: 2, n: 2, gen: () => EC([pick([100, 200]), pick([50, 20, 10]), pick([5, 2, 1])]) },
};
