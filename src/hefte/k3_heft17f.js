/* Klasse 3 · Heft 17 F · Halbschriftlich dividieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft17F_Halbschriftlich_dividieren_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   HD(a, b, lvl) = geführte Rechnung: Zehnerzahl abspalten, Rest teilen, addieren */
const HEFT = {
  id: "k3heft17f", nr: "17 F", klasse: 3, version: 1,
  title: "Halbschriftlich dividieren",
  sub: "Zehnerzahl abspalten, Rest teilen, addieren · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Spalte eine gute Zehnerzahl ab (bei der 4 die 40), teile dann den Rest.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Zehnerzahlen teilen (6 Zehner : 3) → einfache Zerlegung in Zehner und Einer → geschickte Zerlegung (40 bei der 4) → Notizzettel mit der Einmaleinsreihe → Schritte selbst notieren → dreistellige Zahlen → Probe."],
    ["Typische Hürden", "Die Zerlegung wird nach Zehnern und Einern gemacht, obwohl sie sich nicht teilen lässt (52 : 4 → 50 : 4?). Zeigen Sie die gute Zahl: 40 bei der 4, 60 bei der 6. · Teilergebnisse werden vergessen: alle Schritte notieren und zum Schluss addieren."],
    ["Interaktive Umsetzung", "Die Rechnung in Schritten wird geführt: erst die gute Zehnerzahl teilen, dann den Rest teilen, dann addieren, zuletzt das Ergebnis in die Aufgabe. Der Notizzettel mit der Reihe wird angezeigt."],
  ],
};
const DV = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} : ${p(b, "b")} = ${p(a / b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const KL = (a, b, ex) => ({ e: [DV(a, b, ex ? "abr" : "ab"), DV(a * 10, b, ex ? "abr" : "ab")], ex, small: true });
const HD = (a, b, lvl = 1, ex) => {
  let parts;
  if (a >= 100) { const H = Math.floor(a / 100) * 100; let rest = a - H; const Z = rest >= 10 * b ? Math.floor(rest / (10 * b)) * 10 * b : 0; parts = Z ? [H, Z, rest - Z] : [H, rest]; }
  else { const T = Math.floor(a / (10 * b)) * 10 * b; parts = [T, a - T]; }
  parts = parts.filter(x => x > 0);
  const show = lvl <= 1 ? "ab" : "", lines = [`${a} : ${b} = [${a / b}]`, ...parts.map(x => DV(x, b, show)), parts.map(x => `[${x / b}]`).join(" + ") + ` = [${a / b}]`];
  const go = [...parts.map((x, i) => [i + 1, i ? "Teile jetzt den Rest." : (lvl <= 1 ? `Teile die gute Zahl: ${x} : ${b}.` : `Spalte eine gute Zahl ab, die sich durch ${b} teilen lässt.`)]), [parts.length + 1, [...parts.map((_, i) => `Schreibe das ${i + 1}. Teilergebnis ab.`), "Addiere die Teilergebnisse."]], [0, "Schreibe das Ergebnis in die Aufgabe."]];
  return { e: ex ? lines.map(x => x.replace(/\[([^\]]+)\]/g, "$1")) : lines, ex, small: true, gorder: ex ? null : go, lab: `${a} : ${b} in Schritten` };
};
const ZETTEL = k => `<div class="zettel">${Array.from({ length: 10 }, (_, i) => `<span>${k * (i + 1)}</span>`).join("")}</div>`;
const PROBE = (a, b, ex) => ({ e: [ex ? `${DV(a, b, "abr")}   P: ${a / b} · ${b} = ${a}` : `${DV(a, b)}   P: [${a / b}] · ${b} = [${a}]`], ex, small: true });
const KLECKS = (a, b) => { const T = Math.floor(a / (10 * b)) * 10 * b; return { e: [`${a} : ${b} = [${a / b}]`, `${T} : ${b} = ${T / b}`, `[${a - T}] : ${b} = [${(a - T) / b}]`], small: true, lab: `Klecks ${a} : ${b}` }; };
const TXT = t => `<div class="sbox">${t}</div>`;

const PAGES = [
 /* S. 2 */
 { t: "Zehnerzahlen teilen",
   tip: { l: ["60 : 3: 6 Zehner : 3 = 2 Zehner"], eq: "6 : 3 = 2<br>60 : 3 = 20", r: ["Das hilft beim halbschriftlichen Teilen."] },
   tasks: [
    { lv: 1, txt: "Erst die kleine Aufgabe.", cols: 3, items: [[6, 3], [8, 4], [9, 3], [8, 2], [10, 5], [12, 4]].map(([a, b], i) => KL(a, b, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[40, 2], [90, 3], [50, 5], [60, 2], [80, 4], [70, 7]]) },
    { lv: 2, txt: "", cols: 3, items: L([[540, 6], [350, 7], [270, 9], [240, 4], [640, 8], [480, 8], [320, 8], [360, 9], [320, 4]]) },
   ], more: "zz" },
 /* S. 3 */
 { t: "Zerlegen",
   tip: { l: ["36 : 3: Ich zerlege 36 in 30 und 6."], eq: "36 : 3 = 12<br>30 : 3 = 10<br>6 : 3 = 2<br>10 + 2 = 12" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[36, 3], [48, 4], [26, 2], [55, 5], [69, 3], [88, 4]].map(([a, b], i) => HD(a, b, 1, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: [[28, 2], [39, 3], [84, 4], [66, 6], [77, 7], [46, 2]].map(([a, b]) => HD(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[28, 2], [88, 2], [54, 2], [99, 9], [66, 3], [96, 2]]) },
   ], more: "hd1" },
 /* S. 4 */
 { t: "Geschickt zerlegen",
   tip: { l: ["52 : 4: 40 ist eine gute Zahl für die 4."], eq: "52 : 4 = 13<br>40 : 4 = 10<br>12 : 4 = 3<br>10 + 3 = 13" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[52, 4], [42, 3], [56, 4], [34, 2], [75, 5], [72, 6]].map(([a, b], i) => HD(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[45, 3], [64, 4], [38, 2], [65, 5], [84, 6], [91, 7]].map(([a, b]) => HD(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[99, 9], [87, 3], [44, 2], [55, 5], [94, 2], [72, 3]]) },
   ], more: "hd1" },
 /* S. 5 */
 { t: "Mit dem Notizzettel",
   tip: { l: ["Auf dem Notizzettel steht die Reihe."], eq: ZETTEL(6) + "<div>84 : 6<br>60 : 6 = 10<br>24 : 6 = 4<br>84 : 6 = 14</div>", r: ["Ich suche 24 auf dem Zettel: 4 · 6."] },
   tasks: [
    { lv: 1, txt: "Der Notizzettel hilft dir. Rechne.", cols: 2, items: [[84, 7], [96, 8], [91, 7], [88, 8], [98, 7], [104, 8]].map(([a, b]) => ({ html: ZETTEL(b), ...HD(a, b) })) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[85, 5], [64, 2], [66, 3], [78, 2], [32, 2], [39, 3]]) },
   ], more: "hd2" },
 /* S. 6 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Schreibe die Schritte selbst.", cols: 3, items: [[57, 3], [76, 4], [85, 5], [78, 6], [96, 8], [99, 9]].map(([a, b]) => HD(a, b, 2)) },
    { lv: 2, txt: "Welche Zahl bleibt übrig? 12 · 15 · 16 · 17 · 18 · 18 · 19", cols: 3, items: [[54, 3], [68, 4], [95, 5], [90, 6], [84, 7], [72, 4]].map(([a, b]) => HD(a, b, 2)) },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [16]"] }] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[84, 7], [33, 3], [96, 6], [52, 4], [86, 2], [92, 4]]) },
   ], more: "hd2" },
 /* S. 7 */
 { t: "Dreistellige Zahlen",
   tip: { l: ["369 : 3: Erst 300 : 3, dann 69 : 3."], eq: "300 : 3 = 100<br>60 : 3 = 20<br>9 : 3 = 3<br>369 : 3 = 123", r: ["Ich teile Stelle für Stelle."] },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[369, 3], [248, 2], [484, 4], [555, 5], [639, 3], [488, 4]].map(([a, b], i) => HD(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 2, items: [[426, 2], [936, 3], [848, 4], [366, 3]].map(([a, b]) => HD(a, b, 2)) },
    { lv: 3, txt: "Rechne.", cols: 3, items: L([[85, 5], [98, 2], [556, 4], [432, 3], [33, 3], [846, 6]]) },
   ], more: "hd3" },
 /* S. 8 */
 { t: "Probe",
   tip: { l: ["Stimmt mein Ergebnis?"], eq: "84 : 6 = 14<br>P: 14 · 6 = 84", r: ["Ich rechne zur Probe mal."] },
   tasks: [
    { lv: 1, txt: "Rechne und mache die Probe.", cols: 2, items: [[84, 6], [52, 4], [75, 5], [96, 8], [91, 7], [78, 3], [72, 4], [90, 6]].map(([a, b], i) => PROBE(a, b, i === 0)) },
    { lv: 2, txt: "Klecksaufgaben.", cols: 3, items: [[56, 4], [78, 6], [95, 5]].map(([a, b]) => KLECKS(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[90, 5], [84, 2], [39, 3], [91, 7], [65, 5], [66, 2]]) },
   ], more: "hd2" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[80, 4], [60, 2], [90, 3]]) },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[48, 4], [65, 5], [72, 3]].map(([a, b]) => HD(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[84, 6], [98, 7], [484, 4]].map(([a, b]) => HD(a, b, 2)) },
    { lv: 1, txt: "Probe.", cols: 2, items: [PROBE(76, 4), PROBE(87, 3)] },
    { lv: 1, txt: "Klecksaufgaben.", cols: 3, items: [[64, 4], [84, 7], [90, 5]].map(([a, b]) => KLECKS(a, b)) },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [{ html: TXT("96 Hefte werden gerecht auf 8 Tische verteilt."), e: ["Frage: Wie viele Hefte liegen auf jedem Tisch?", "Lösung: 96 : 8 = [12]", "Antwort: Auf jedem Tisch liegen [12] Hefte."], small: true }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zerlege geschickt.", "Ich dividiere in Schritten.", "Ich mache die Probe."] },
   ] },
];

const MORE = {
  zz: { cols: 3, gen: () => { const b = rnd(2, 9), q = rnd(2, 9); return { e: [DV(b * q * 10, b)] }; } },
  hd1: { cols: 3, n: 3, gen: () => { const b = rnd(2, 5), q = rnd(11, Math.floor(99 / b)); return HD(b * q, b); } },
  hd2: { cols: 3, n: 3, gen: () => { const b = rnd(3, 9), q = rnd(11, Math.max(11, Math.floor(99 / b))); return HD(b * q, b, 2); } },
  hd3: { cols: 3, n: 3, gen: () => { const b = rnd(2, 4), q = rnd(101, Math.floor(999 / b)); return HD(b * q, b, 2); } },
};
