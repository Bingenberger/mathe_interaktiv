/* Heft 43 F · Cent (Förderheft Größen, lila Eule)
   Quelle: Mathe2_Heft43F_Cent.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent · GELD zeigen · GELDL legen · GELDB bündeln */
const HEFT = {
  id: "heft43f", nr: "43 F", version: 1,
  title: "Cent",
  sub: "Cent-Münzen zählen, bündeln, legen, 100 ct = 1 € und vergleichen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Fang mit der größten Münze an und zähle weiter.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die beim Sachrechnen und bei Größen viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu; oft gibt es nur zwei Antworten zur Wahl. Rechengeld bleibt jederzeit erlaubt."],
    ["Aufbau", "Münzen kennen → gleiche Münzen zählen → weiterzählen → bündeln zu 10 ct, dann 50 ct → legen → 100 ct = 1 € und gemischte Schreibweise → vergleichen."],
    ["Typische Hürden", "Die Anzahl der Münzen wird mit dem Wert verwechselt: Seite „vergleichen“ mit Rechengeld nachlegen. · Bei 1 € 5 ct wird „1,5“ gedacht: Euro und Cent immer getrennt sprechen."],
    ["Interaktive Umsetzung", "Bündeln: Münzen nacheinander antippen, bis eine Gruppe 10 ct (bzw. 50 ct) ergibt; dann beginnt automatisch eine neue Gruppe. Andere Bündelungen als in der Lösung sind auch richtig."],
  ],
};
const CT = [50, 20, 10, 5, 2, 1];
const WERT = v => ({ geld: GELD([v]), e: [`[${v}] ct`], lab: `Münze ${v}` });
const MEHRM = (a, b) => ({ multi: [{ geld: GELD([a]) }, { geld: GELD([b]) }], choice: { q: "Was ist mehr wert?", opts: [`${a} ct`, `${b} ct`], ok: a > b ? 0 : 1 }, lab: `Mehr ${a} ${b}` });
const RECH = (a, b) => ({ e: [`${a} ct + ${b} ct = [${a + b}] ct`] });
const ZAEHL = (l, ex) => ({ geld: GELD(l), e: [ex ? `${l.join(" + ")} = ${l.reduce((a, b) => a + b, 0)} ct` : `${l.join(" + ")} = [${l.reduce((a, b) => a + b, 0)}] ct`], ex, lab: `Münzen ${l.join("+")}` });
const LEG = t => ({ html: `<span style="font-size:20px">Lege ${t} ct.</span>`, geld: GELDL(t, CT), lab: `Lege ${t} ct` });
const EC = l => { const s = l.reduce((a, b) => a + b, 0); return { geld: GELD(l), e: [`[${Math.floor(s / 100)}] € [${s % 100}] ct`], lab: `Euro und Cent ${s}` }; };
const WER = (n1, l1, n2, l2) => { const a = l1.reduce((x, y) => x + y, 0), b = l2.reduce((x, y) => x + y, 0);
  return { multi: [{ geld: GELD(l1) }, { geld: GELD(l2) }], e: [`${n1} hat [${a}] ct. ${n2} hat [${b}] ct.`], choice: { q: "Mehr Geld hat", opts: [n1, n2], ok: a > b ? 0 : 1, hint: "Zähle erst beide Beträge." }, small: true, lab: `${n1} und ${n2}` }; };
const CMPC = (a, b) => ({ e: [`${a} ct [${a < b ? "<" : a > b ? ">" : "="}] ${b} ct`] });

const PAGES = [
 /* S. 2 */
 { t: "Geldbeträge bestimmen – Cent", foot: "Münzen fühlen und sortieren: kupferfarben (1, 2, 5 ct) und goldfarben (10, 20, 50 ct).",
   tip: { l: ["Das sind Cent-Münzen."], vis: { geld: GELD(CT) }, r: ["ct heißt Cent."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viel Cent? Schreibe.", cols: 3, items: [1, 2, 5, 10, 20, 50].map(WERT) },
    { lv: 1, txt: "Was ist mehr wert? Tippe an.", cols: 1, items: [MEHRM(5, 10), MEHRM(50, 20), MEHRM(2, 1)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[10, 10], [5, 5], [20, 20], [2, 2], [50, 50], [1, 1]].map(([a, b]) => RECH(a, b)) },
   ], more: "zaehl" },
 /* S. 3 */
 { t: "Geldbeträge bestimmen – Cent", foot: "Mit der größten Münze anfangen und weiterzählen.",
   tip: { l: ["10 ct und 10 ct und 10 ct"], vis: { geld: GELD([10, 10, 10]) }, r: ["10, 20, 30 ct"] },
   tasks: [
    { lv: 1, txt: "Wie viel Cent? Rechne.", cols: 2, items: [[10, 10, 10], [20, 20], [5, 5, 5], [50, 10], [20, 10, 5], [50, 20, 2]].map((l, i) => ZAEHL(l, i === 0)) },
    { lv: 1, txt: "Wie viel Cent? Rechne.", cols: 2, items: [[20, 5, 2], [50, 20, 10]].map(l => ZAEHL(l)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[20, 5], [50, 10], [10, 2]].map(([a, b]) => RECH(a, b)) },
   ], more: "zaehl" },
 /* S. 4 */
 { t: "Geldbeträge bündeln – Cent", foot: "Andere Bündelungen als in der Lösung sind auch richtig.",
   tip: { l: ["5 ct und 5 ct sind 10 ct."], vis: { geld: GELD([5, 5]) }, r: ["Das kreise ich ein."] },
   tasks: [
    { lv: 1, txt: "Kreise immer 10 Cent ein: Tippe die Münzen an.", cols: 1, items: [{ geldb: GELDB([5, 2, 2, 10, 1, 5, 2, 5, 2, 1, 2, 5, 1, 2, 5, 1, 2, 5, 2, 5], 10), lab: "Bündeln 10 ct" }] },
    { lv: 2, txt: "Kreise immer 50 Cent ein.", cols: 1, items: [{ geldb: GELDB([10, 50, 20, 20, 10, 10, 10, 20], 50), lab: "Bündeln 50 ct" }] },
    { lv: 1, txt: "Wie viel fehlt bis 10 ct?", cols: 2, items: [5, 8, 7, 9].map(a => ({ e: [`${a} ct + [${10 - a}] ct = 10 ct`] })) },
    { lv: 2, txt: "Wie viel fehlt bis 50 ct?", cols: 2, items: [40, 30].map(a => ({ e: [`${a} ct + [${50 - a}] ct = 50 ct`] })) },
   ], more: "zaehl" },
 /* S. 5 */
 { t: "Geldbeträge legen – Cent", foot: "Erst mit Rechengeld legen.",
   tip: { l: ["Ich lege 30 ct."], vis: { geld: GELD([20, 10]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Rechengeld.", cols: 2, items: [15, 40, 60, 25, 70, 12].map(LEG) },
    { lv: 2, txt: "Lege mit Rechengeld.", cols: 2, items: [35, 70, 22, 15].map(LEG) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[20, 10], [50, 5], [10, 2]].map(([a, b]) => RECH(a, b)) },
   ], more: "legen" },
 /* S. 6 */
 { t: "Euro und Cent", foot: "Euro-Münzen und Cent-Münzen zuerst trennen.",
   tip: { l: ["1 Euro und 20 Cent"], vis: { geld: GELD([100, 20]) }, eq: "1 € 20 ct" },
   merk: "100 Cent sind 1 Euro. 100 ct = 1 €",
   tasks: [
    { lv: 1, txt: "Wie viel Geld? Schreibe Euro und Cent.", cols: 2, items: [[100, 50], [100, 10], [200, 20], [100, 50, 20], [200, 10, 5], [200, 100, 50]].map(EC) },
    { lv: 1, txt: "Ergänze.", cols: 3, items: [{ e: ["1 € = [100] ct"] }, { e: ["2 € = [200] ct"] }, { e: ["100 ct = [1] €"] }] },
    { lv: 2, txt: "Wie viel Geld? Schreibe Euro und Cent.", cols: 2, items: [[100, 20, 5], [200, 50, 10]].map(EC) },
   ], more: "ec" },
 /* S. 7 */
 { t: "Geldbeträge vergleichen", foot: "Erst beide Beträge bestimmen, dann vergleichen. Mehr Münzen heißt nicht mehr Geld!",
   tasks: [
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [WER("Paula", [20, 20], "Loni", [50]), WER("Tara", [10, 10, 5], "Nick", [20, 2]), WER("Max", [50, 20, 5], "Mia", [50, 10, 10, 10])] },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [[20, 50], [10, 10], [5, 2], [30, 40], [60, 50], [100, 100]].map(([a, b]) => CMPC(a, b)) },
   ], more: "vgl" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel Cent?", cols: 2, items: [ZAEHL([20, 10, 5]), ZAEHL([50, 20, 2])] },
    { lv: 1, txt: "Lege mit Rechengeld.", cols: 2, items: [LEG(30), LEG(55)] },
    { lv: 1, txt: "Wie viel Geld?", cols: 2, items: [EC([100, 50]), EC([200, 20])] },
    { lv: 1, txt: "Was ist mehr wert?", cols: 1, items: [MEHRM(20, 50)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Cent-Münzen.", "Ich zähle Cent.", "Ich weiß: 100 ct = 1 €.", "Ich vergleiche Geld."] },
   ] },
];

const MORE = {
  zaehl: { cols: 2, n: 2, gen: () => ZAEHL([pick([50, 20, 10]), pick([10, 5]), pick([2, 1])]) },
  legen: { cols: 2, n: 2, gen: () => LEG(rnd(5, 95)) },
  ec: { cols: 2, n: 2, gen: () => EC([pick([100, 200]), pick([50, 20, 10]), pick([5, 2, 1])]) },
  vgl: { cols: 3, gen: () => { const a = 5 * rnd(1, 20), b = 5 * rnd(1, 20); return CMPC(a, b); } },
};
