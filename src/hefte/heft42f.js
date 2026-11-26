/* Heft 42 F · Euro (Förderheft Größen, lila Eule)
   Quelle: Mathe2_Heft42F_Euro.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   GELD([Cent …]) zeigen · GELDL(Ziel in Cent, erlaubte Werte) legen */
const HEFT = {
  id: "heft42f", nr: "42 F", version: 1,
  title: "Euro",
  sub: "Scheine und Münzen, Geld zählen und legen, bezahlen und Rückgeld · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Fang beim größten Schein an und zähle weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die mehr Zeit und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Echtes Rechengeld sollte immer bereitliegen."],
    ["Aufbau", "Scheine und Münzen kennen → gleiche Scheine addieren → Scheine vom größten aus weiterzählen → Scheine und Münzen → Legen → Bezahlen (Preise unter 20 €) → Rückgeld durch Ergänzen bis 10 € bzw. 20 €."],
    ["Typische Hürden", "Das Kind zählt Scheine statt Werte (drei Scheine = 3 €): Werte laut lesen lassen. · Durcheinander beim Weiterzählen: Geld erst sortieren, größter Schein zuerst. · Rückgeld: Mit Rechengeld vom Preis aus Münzen dazulegen, bis der bezahlte Betrag erreicht ist."],
    ["Interaktive Umsetzung", "Geld legen: Scheine und Münzen unten antippen; antippen im Feld nimmt sie wieder weg. Jede Zusammenstellung mit dem richtigen Betrag gilt als richtig."],
  ],
};
const CENT = v => v * 100;
const EUR = l => l.map(x => `${x} €`).join(" + ");
const WIEVIEL = (l, ex) => ({ geld: GELD(l.map(CENT)), e: [ex ? `${EUR(l)} = ${l.reduce((a, b) => a + b, 0)} €` : `${EUR(l)} = [${l.reduce((a, b) => a + b, 0)}] €`], ex, lab: `Geld ${l.join("+")}` });
const EINS = v => ({ geld: GELD([CENT(v)]), e: [`[${v}] €`], lab: `Wert ${v}` });
const MEHRG = (a, b) => ({ multi: [{ geld: GELD([CENT(a)]) }, { geld: GELD([CENT(b)]) }], choice: { q: "Was ist mehr wert?", opts: [`${a} €`, `${b} €`], ok: a > b ? 0 : 1 }, lab: `Mehr ${a} ${b}` });
const LEG = (t, allowed) => ({ html: `<span style="font-size:20px">Lege ${t} €.</span>`, geld: GELDL(CENT(t), allowed && allowed.map(CENT)), lab: `Lege ${t} €` });
const KAUF = (name, items, ex) => { const s = items.reduce((a, [, p]) => a + p, 0); return { html: `<b>${name} kauft</b> ` + items.map(([ic, p]) => `<span style="font-size:26px">${ic}</span> <span class="zk" style="width:auto;padding:0 5px;font-size:15px;height:28px">${p} €</span>`).join(" "), e: [items.map(([, p]) => `${p} €`).join(" + ") + ` = [${s}] €`, `${name} bezahlt [${s}] €.`], ex, small: true, lab: `${name} kauft` }; };
const L = l => l.map(([a, o, b]) => ({ e: [`${a} € ${o} ${b} € = [${o === "+" ? a + b : a - b}] €`] }));
const ERG = (a, z) => ({ e: [`${a} € + [${z - a}] € = ${z} €`] });

const PAGES = [
 /* S. 2 */
 { t: "Unser Geld – Euro", foot: "Echtes Rechengeld in die Hand geben. Scheine nach Größe und Farbe sortieren lassen.",
   tip: { l: ["Das sind Scheine."], vis: { geld: GELD([2000, 1000, 500]) }, r: ["Auf jedem Schein steht, wie viel er wert ist."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viel Euro? Schreibe.", cols: 5, items: [5, 10, 20, 50, 100].map(EINS) },
    { lv: 1, txt: "Das sind Münzen. Wie viel Euro?", cols: 2, items: [1, 2].map(EINS) },
    { lv: 1, txt: "Was ist mehr wert? Tippe an.", cols: 1, items: [MEHRG(5, 10), MEHRG(20, 10), MEHRG(1, 2)] },
   ], more: "zaehl" },
 /* S. 3 */
 { t: "Geldbeträge bestimmen – Euro", foot: "Gleiche Scheine: das Verdoppeln hilft.",
   tip: { l: ["10 € und 10 €"], vis: { geld: GELD([1000, 1000]) }, r: ["Das sind 20 €."] },
   tasks: [
    { lv: 1, txt: "Wie viel Euro? Rechne.", cols: 2, items: [[10, 10], [5, 5], [20, 20], [50, 50], [2, 2], [1, 1, 1]].map((l, i) => WIEVIEL(l, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[20, "+", 20], [5, "+", 5], [50, "+", 50], [2, "+", 2], [10, "+", 10], [1, "+", 1]]) },
    { lv: 1, txt: "Zähle weiter.", cols: 2, items: [{ e: ["10 €, 20 €, 30 €, [40] €"] }, { e: ["5 €, 10 €, 15 €, [20] €"] }] },
   ], more: "zaehl" },
 /* S. 4 */
 { t: "Geldbeträge bestimmen – Euro", foot: "Weiterzählen vom größten Schein aus. Die Scheine mit dem Finger antippen.",
   tip: { l: ["Ich fange beim größten Schein an."], vis: { geld: GELD([2000, 1000, 500]) }, r: ["20, 30, 35"] },
   tasks: [
    { lv: 1, txt: "Wie viel Euro? Rechne.", cols: 2, items: [[20, 10, 5], [10, 10, 5], [50, 10], [20, 20, 10], [50, 20], [10, 5, 5]].map((l, i) => WIEVIEL(l, i === 0)) },
    { lv: 2, txt: "Wie viel Euro? Rechne.", cols: 2, items: [[50, 20, 10], [20, 5, 5]].map(l => WIEVIEL(l)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[20, "+", 10], [50, "+", 20], [10, "+", 5]]) },
   ], more: "zaehl" },
 /* S. 5 */
 { t: "Scheine und Münzen", foot: "Münzen einzeln dazuzählen.",
   tip: { l: ["Erst die Scheine, dann die Münzen."], vis: { geld: GELD([1000, 200, 100]) }, r: ["10, 12, 13"] },
   tasks: [
    { lv: 1, txt: "Wie viel Euro? Rechne.", cols: 2, items: [[10, 2, 1], [20, 2], [10, 5, 1], [20, 10, 2, 2], [50, 1, 1], [20, 5, 2, 1]].map((l, i) => WIEVIEL(l, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [{ e: ["10 € + 2 € = [12] €"] }, { e: ["20 € + 1 € = [21] €"] }, { e: ["10 € + 2 € + 1 € = [13] €"] }] },
   ], more: "zaehl" },
 /* S. 6 */
 { t: "Geldbeträge legen", foot: "Immer erst mit Rechengeld legen.",
   tip: { l: ["Ich lege 30 €."], vis: { geld: GELD([2000, 1000]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Scheinen.", cols: 2, items: [20, 15, 40, 60, 25, 70].map(t => LEG(t, [50, 20, 10, 5])) },
    { lv: 2, txt: "Lege mit Scheinen und Münzen.", cols: 2, items: [12, 23, 16, 34].map(t => LEG(t)) },
   ], more: "legen" },
 /* S. 7 */
 { t: "Einkaufen – Bezahlen", foot: "Einkaufen nachspielen. Preise unter 20 €.",
   tasks: [
    { lv: 1, txt: "Was bezahlen die Kinder?", cols: 2, items: [KAUF("Lara", [["🏸", 6], ["🧢", 8]]), KAUF("Robin", [["🔒", 7], ["🪢", 9]]), KAUF("Miro", [["🏸", 6], ["🪢", 9]]), KAUF("Eva", [["👜", 15], ["🏸", 6]])] },
    { lv: 1, txt: "Was bezahlen die Kinder?", cols: 2, items: [KAUF("Nele", [["🪢", 9], ["🧢", 8]]), KAUF("Can", [["🔒", 7], ["🏸", 6]])] },
    { lv: 1, txt: "Was ist teurer? Tippe an.", cols: 1, items: [[["🏀", 24], ["👜", 15]], [["🪢", 9], ["⛑️", 30]], [["🧢", 8], ["🏸", 6]]].map(([a, b]) => ({ choice: { q: "", opts: [`${a[0]} ${a[1]} €`, `${b[0]} ${b[1]} €`], ok: a[1] > b[1] ? 0 : 1 } })) },
   ], more: "kauf" },
 /* S. 8 */
 { t: "Einkaufen – Rechnen mit Geld", foot: "Rückgeld durch Ergänzen: vom Preis bis zum bezahlten Betrag.",
   tip: { l: ["Ich habe 10 €. Das Schloss kostet 7 €."], eq: "7 € + 3 € = 10 €", r: ["Ich bekomme 3 € zurück."] },
   tasks: [
    { lv: 1, txt: "Wie viel fehlt bis 10 € oder 20 €?", cols: 2, items: [[7, 10], [6, 10], [8, 10], [15, 20], [13, 20], [9, 10]].map(([a, z]) => ERG(a, z)) },
    { lv: 1, txt: "Wie viel fehlt bis 20 €?", cols: 3, items: [15, 12, 18].map(a => ERG(a, 20)) },
    { lv: 2, txt: "Du hast 10 €. Was kannst du kaufen? Tippe an.", cols: 1, items: [{ pk: PK(["Kappe 8 €", "Helm 30 €", "Seil 9 €", "Tasche 15 €"], ["Kappe 8 €", "Seil 9 €"]), lab: "Was kann ich kaufen" }] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[10, "−", 7], [10, "−", 4], [20, "−", 5]]) },
   ], more: "rueck" },
 /* S. 9 */
 { t: "Einkaufen – Rückgeld",
   tasks: [
    { lv: 1, txt: "Was kostet es? Wie viel Geld bekommen die Kinder zurück?", tables: [{ head: ["hat", "kauft", "zurück"], ex: [0], rows: [[10, "🔒 7 €", 7], [10, "🏸 6 €", 6], [20, "👕 13 €", 13], [20, "👜 15 €", 15]].map(([h0, k, p]) => [`${h0} €`, k, `[${h0 - p}] €`]) }] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[20, "−", 15], [10, "−", 6], [20, "−", 13], [10, "−", 8], [20, "−", 6], [20, "−", 11]]) },
   ], more: "rueck" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel Euro?", cols: 2, items: [WIEVIEL([20, 10, 5]), WIEVIEL([10, 2, 1])] },
    { lv: 1, txt: "Lege mit Rechengeld.", cols: 2, items: [LEG(25, [20, 10, 5]), LEG(12)] },
    { lv: 1, txt: "Was bezahlt Ali?", cols: 1, items: [KAUF("Ali", [["🧢", 8], ["🏸", 6]])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Scheine und Münzen.", "Ich zähle Geld.", "Ich lege Geld.", "Ich bezahle beim Einkaufen."] },
   ] },
];

const MORE = {
  zaehl: { cols: 2, n: 2, gen: () => WIEVIEL([pick([50, 20, 10]), pick([10, 5]), pick([2, 1])]) },
  legen: { cols: 2, n: 2, gen: () => LEG(rnd(11, 79)) },
  kauf: { cols: 2, n: 2, gen: () => KAUF(pick(["Tim", "Ida", "Ben"]), [["🧢", rnd(3, 9)], ["🏸", rnd(3, 9)]]) },
  rueck: { cols: 3, gen: () => { const z = pick([10, 20]); return ERG(rnd(1, z - 1), z); } },
};
