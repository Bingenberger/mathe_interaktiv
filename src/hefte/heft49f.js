/* Heft 49 F · Euro und Cent bündeln (Förderheft Sachrechnen, lila Eule)
   Quelle: Mathe2_Heft49F_Euro_und_Cent_buendeln.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent: GELD zeigen · GELDL legen · GELDB bündeln */
const HEFT = {
  id: "heft49f", nr: "49 F", version: 1,
  title: "Euro und Cent bündeln",
  sub: "1 € bündeln und legen, Euro aus 50-Cent-Münzen, Euro und Cent bestimmen, vergleichen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Schiebe immer so viele Münzen zusammen, bis es 1 € ist.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen und bei den Größen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Rechengeld bleibt jederzeit erlaubt."],
    ["Aufbau", "1 € aus wenigen Münzen bündeln → 1 € mit gleichen Münzen legen → Euro aus 50-Cent-Münzen bestimmen → Euro und Cent mit höchstens 3–5 Münzen → Paare vergleichen."],
    ["Typische Hürden", "Das Kind zählt Münzen statt Werte. · 1 € 20 ct wird als 120 € geschrieben: Euro und Cent getrennt sprechen. · Beim Vergleichen zählt die Anzahl der Münzen: Beträge erst ausrechnen, dann vergleichen."],
    ["Interaktive Umsetzung", "Bündeln: Münzen antippen, bis die Gruppe 1 € ergibt; dann beginnt eine neue Gruppe. „Mit welchen Münzen kannst du 1 € legen?“: Jede Zusammenstellung mit 50-, 20- und 10-Cent-Münzen, die 1 € ergibt, ist richtig."],
  ],
};
const EC = (l, ex) => { const s = l.reduce((a, b) => a + b, 0), E = Math.floor(s / 100), c = s % 100; return { geld: GELD(l), e: [ex ? `${E} € ${c} ct` : `[${E}] € [${c}] ct`], ex, lab: `Euro Cent ${s}` }; };
const EU = (l, ex) => { const s = l.reduce((a, b) => a + b, 0) / 100; return { geld: GELD(l), e: [ex ? `${s} €` : `[${s}] €`], ex, lab: `Euro ${s}` }; };
const LEGEN = (t, allowed, exact) => ({ html: `<span style="font-size:20px">${t >= 100 ? `${Math.floor(t / 100)} €${t % 100 ? ` ${t % 100} ct` : ""}` : `${t} ct`}</span>`, geld: GELDL(t, allowed || [200, 100, 50, 20, 10, 5, 2, 1], null, exact), lab: `Lege ${t}` });
const WER = (n1, l1, n2, l2, q = "Das meiste Geld hat") => { const a = l1.reduce((x, y) => x + y, 0), b = l2.reduce((x, y) => x + y, 0), f = v => `[${Math.floor(v / 100)}] € [${v % 100}] ct`;
  return { multi: [{ geld: GELD(l1) }, { geld: GELD(l2) }], e: [`${n1} hat ${f(a)}.`, `${n2} hat ${f(b)}.`], choice: { q, opts: [n1, n2], ok: a > b ? 0 : 1, hint: "Erst beide Beträge ausrechnen." }, small: true, lab: `${n1} und ${n2}` }; };
const CMPEC = (a, b) => { const f = v => `${Math.floor(v / 100)} €${v % 100 ? ` ${v % 100} ct` : ""}`; return { e: [`${f(a)} [${a < b ? "<" : ">"}] ${f(b)}`] }; };

const PAGES = [
 /* S. 2 */
 { t: "1 € bündeln", foot: "Mit Rechengeld legen und zusammenschieben, bevor eingekreist wird.",
   tip: { l: ["50 ct und 50 ct sind 1 €."], vis: { geld: GELD([50, 50]) }, eq: "= 1 €" },
   tasks: [
    { lv: 1, mat: true, txt: "Kreise immer 1 € ein: Tippe die Münzen an.", cols: 1, items: [{ geldb: GELDB([50, 50, 50, 20, 10, 20, 100, 100, 50, 50, 20, 20, 20, 20, 20], 100), e: ["Das sind [6] €."], lab: "Bündeln 1 €" }] },
    { lv: 1, txt: "Ergänze zu 1 €.", cols: 2, items: [50, 80, 70, 90].map(a => ({ e: [`${a} ct + [${100 - a}] ct = 1 €`] })) },
    { lv: 2, txt: "Kreise immer 1 € ein.", cols: 1, items: [{ geldb: GELDB([50, 50, 100, 20, 20, 20, 20, 20], 100), e: ["Das sind [3] €."], lab: "Bündeln 1 € (2)" }] },
   ], more: "buendel" },
 /* S. 3 */
 { t: "1 € legen", foot: "Es gibt noch mehr Möglichkeiten, zum Beispiel 10 × 10 ct.",
   tip: { l: ["Ich lege 1 € mit 50 ct und 50 ct."], vis: { geld: GELD([50, 50]) } },
   tasks: [
    { lv: 1, txt: "Lege 1 €. Wie viele Münzen brauchst du?", cols: 1, items: [{ geld: GELD([50]), e: ["1 € = [2] × 50 ct"], row: true }, { geld: GELD([20]), e: ["1 € = [5] × 20 ct"], row: true }, { geld: GELD([10]), e: ["1 € = [10] × 10 ct"], row: true }] },
    { lv: 2, txt: "Mit welchen Münzen kannst du 1 € legen? Lege mit 50 ct, 20 ct und 10 ct.", cols: 2, items: [LEGEN(100, [50, 20, 10]), LEGEN(100, [50, 20, 10])] },
    { lv: 2, txt: "Lege 1 € mit genau vier Münzen.", cols: 1, items: [LEGEN(100, [50, 20, 10], 4)] },
   ], more: "legen" },
 /* S. 4 */
 { t: "Euro bestimmen", foot: "Immer zwei 50-Cent-Münzen zusammenschieben.",
   tip: { l: ["Zwei 50-Cent-Münzen sind 1 €."], vis: { geld: GELD([50, 50, 50, 50]) }, eq: "2 €" },
   tasks: [
    { lv: 1, txt: "Wie viel Euro sind es?", cols: 2, items: [[50, 50, 50, 50], [50, 50], [50, 50, 50, 50, 50, 50], [50, 50, 50, 20, 20, 10]].map((l, i) => EU(l, i === 0)) },
    { lv: 1, txt: "Ergänze.", cols: 3, items: [2, 4, 6].map(n => ({ e: [`${n} × 50 ct = [${n / 2}] €`] })) },
    { lv: 2, txt: "Wie viel Euro sind es?", cols: 2, items: [[50, 50, 50, 50, 50, 50, 50, 50], [50, 50, 50, 20, 20, 10]].map(l => EU(l)) },
    { lv: 2, txt: "Ergänze.", cols: 3, items: [2, 3, 5].map(n => ({ e: [`${n} € = [${n * 2}] × 50 ct`] })) },
   ], more: "euro" },
 /* S. 5 */
 { t: "Euro und Cent bestimmen", foot: "Zuerst 1 € bündeln, dann die übrigen Cent zählen.",
   tip: { l: ["50 ct und 50 ct sind 1 €. Dazu 20 ct."], vis: { geld: GELD([50, 50, 20]) }, eq: "1 € 20 ct" },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [[50, 50, 20], [50, 50, 10], [100, 50], [100, 20, 5], [200, 10, 10], [50, 50, 50]].map((l, i) => EC(l, i === 0)) },
    { lv: 2, txt: "Lege das Geld.", cols: 2, items: [LEGEN(130), LEGEN(205)] },
   ], more: "ec" },
 /* S. 6 */
 { t: "Wer hat mehr?",
   tip: { l: ["Ich zähle beide Beträge. Dann vergleiche ich."], vis: { geld: GELD([100, 50]) }, eq: "1 € 50 ct" },
   tasks: [
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [WER("Ali", [500, 100], "Eva", [500, 200]), WER("Tim", [1000, 500], "Uma", [1000, 200, 100]), WER("Kai", [100, 50], "Lia", [100, 20, 20])] },
    { lv: 2, txt: "Tippe an: < oder >", cols: 3, items: [[120, 150], [300, 250], [175, 157]].map(([a, b]) => CMPEC(a, b)) },
   ], more: "vgl" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Kreise immer 1 € ein.", cols: 1, items: [{ geldb: GELDB([20, 50, 20, 10, 50, 50, 100], 100), e: ["Das sind [3] €."], lab: "Test bündeln" }] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EC([100, 50, 20]), EC([200, 50, 5])] },
    { lv: 1, txt: "Wer hat mehr?", cols: 1, items: [WER("Ole", [200, 20], "Ina", [100, 100, 50], "Mehr Geld hat")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich bündele 1 €.", "Ich bestimme Euro und Cent.", "Ich vergleiche Geld."] },
   ] },
];

const MORE = {
  buendel: { cols: 2, gen: () => { const a = 10 * rnd(1, 9); return { e: [`${a} ct + [${100 - a}] ct = 1 €`] }; } },
  legen: { cols: 2, n: 2, gen: () => LEGEN(100 * rnd(1, 2), [50, 20, 10]) },
  euro: { cols: 3, gen: () => { const n = 2 * rnd(1, 6); return { e: [`${n} × 50 ct = [${n / 2}] €`] }; } },
  ec: { cols: 2, n: 2, gen: () => EC([pick([100, 200]), pick([50, 20, 10]), pick([5, 2, 1])]) },
  vgl: { cols: 3, gen: () => { const a = 5 * rnd(20, 60); let b; do b = 5 * rnd(20, 60); while (b === a); return CMPEC(a, b); } },
};
