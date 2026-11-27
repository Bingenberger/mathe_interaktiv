/* Klasse 3 · Heft 11 F · Einmaleins wiederholen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft11F_Einmaleins_wiederholen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   MU(a, b, show) = Malaufgabe · ARR(r, c) Punktefeld */
const HEFT = {
  id: "k3heft11f", nr: "11 F", klasse: 3, version: 1,
  title: "Einmaleins wiederholen",
  sub: "Blitzaufgaben, Nachbaraufgaben, Tauschaufgaben · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Fang bei einer Blitzaufgabe an (mal 1, 2, 5, 10) und rechne eine Reihe mehr oder weniger.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Das Heft beginnt mit den Kernaufgaben (mal 1, 2, 5, 10) im Punktefeld. Daraus werden Nachbaraufgaben (1 mehr, 1 weniger) abgeleitet. Erst danach folgen ganze Reihen, Tauschaufgaben, Rechentabellen und das Wort Produkt."],
    ["Typische Hürden", "Kinder zählen die Reihen oft einzeln auf, statt von Blitzaufgaben aus zu rechnen. Ermutigen Sie zum Ableiten: Von 5 · 7 kommt man schnell zu 6 · 7. Verwechslungen bei Nachbaraufgaben (7 mehr oder 6 mehr?) klären Sie am Punktefeld: Eine Reihe kommt dazu."],
    ["Interaktive Umsetzung", "Punktefelder werden gezeigt; die Malaufgabe wird eingetragen. „Verbinde“-Aufgaben werden als Ergebnisse geschrieben, die übrig bleibende Zahl wird eingetragen."],
  ],
};
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
const REIHE = (k, from = 1, to = 10) => ({ e: Array.from({ length: to - from + 1 }, (_, i) => MU(from + i, k, i < 2 && from === 1 ? "abr" : "ab")), small: true, lab: `${k}er-Reihe` });
const PFM = (r, c, ex) => ({ arr: ARR(r, c), e: [ex ? MU(r, c, "abr") : MU(r, c, "")], ex, lab: `Punktefeld ${r} · ${c}` });
const NACH = (k, a, d) => ({ e: [`⚡ ${MU(a, k)}`, `${d > 0 ? k + " mehr" : k + " weniger"}: ${MU(a + d, k)}`], small: true, lab: `Nachbar ${a + d} · ${k}` });
const ZW = (k, s, n = 10) => ({ e: [Array.from({ length: n }, (_, i) => i < 2 ? String(k * (i + 1)) : `[${k * (i + 1)}]`).join(", ")] });
const TAU = (a, b) => ({ arr: ARR(a, b), e: [MU(a, b, ""), MU(b, a, "")], small: true, lab: `Tausch ${a} · ${b}` });
const TAB = (k, top) => ({ head: ["·", ...top.map(String)], ex: [], rows: [[String(k), ...top.map(t => `[${k * t}]`)]] });
const PROD = (a, b) => ({ e: [`Multipliziere ${a} und ${b}.`, `Das Produkt ist [${a * b}].`], small: true, lab: `Produkt ${a} ${b}` });
const FEHLT = (p, k) => ({ e: [`${p} = [${p / k}] · ${k}`] });

const PAGES = [
 /* S. 2 */
 { t: "Mal 2 und mal 10",
   tip: { l: ["2 Reihen mit je 6 Punkten."], vis: { arr: ARR(2, 6) }, eq: "2 · 6 = 12", r: ["Mal 2 ist das Doppelte."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 4, items: [[2, 4], [2, 7], [2, 3], [2, 9]].map(([r, c], i) => PFM(r, c, i === 0)) },
    { lv: 1, txt: "Die 2er- und die 10er-Reihe.", cols: 2, items: [REIHE(2), REIHE(10)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(2), ZW(10)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[3, 2], [8, 2], [5, 2], [10, 2], [4, 2], [7, 2], [5, 1], [7, 10], [9, 1], [1, 1], [7, 1], [1, 7]]) },
   ], more: "blitz" },
 /* S. 3 */
 { t: "Mal 5 und mal 1",
   tip: { l: ["5 · 4 ist die Hälfte von 10 · 4."], eq: "10 · 4 = 40<br>5 · 4 = 20", r: ["Mal 1 bleibt die Zahl gleich."] },
   tasks: [
    { lv: 1, txt: "Erst mal 10, dann die Hälfte.", cols: 3, items: [4, 6, 8, 3, 7, 9].map((b, i) => ({ e: [MU(10, b, i ? "ab" : "abr"), MU(5, b, i ? "ab" : "abr")], ex: i === 0, small: true })) },
    { lv: 1, txt: "Die 5er- und die 1er-Reihe.", cols: 2, items: [REIHE(5), { e: [1, 3, 5, 7, 9].map((a, i) => MU(a, 1, i ? "ab" : "abr")), small: true }] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(5)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[5, 6], [1, 8], [5, 9], [7, 1], [5, 2], [10, 1], [5, 5], [9, 1], [3, 1]]) },
   ], more: "blitz" },
 /* S. 4 */
 { t: "Blitzaufgaben üben",
   tip: { l: ["Blitzaufgaben sind: mal 1, mal 2, mal 5, mal 10."], eq: "⚡ 2 · 7 = 14", r: ["Die weiß ich auswendig."] },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[2, 6], [5, 6], [10, 6], [2, 8], [5, 8], [10, 8], [1, 9], [2, 9], [5, 9]]) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [FEHLT(14, 2), FEHLT(20, 5), FEHLT(30, 10), FEHLT(8, 1), FEHLT(18, 2), FEHLT(35, 5)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[5, 8], [1, 4], [10, 3], [1, 3], [1, 1], [10, 2], [5, 4], [5, 1], [2, 4], [3, 5], [2, 3], [6, 10]]) },
   ], more: "blitz" },
 /* S. 5 */
 { t: "Nachbaraufgaben: 1 mehr",
   tip: { l: ["Eine Reihe mehr: 7 mehr."], vis: { arr: ARR(3, 7) }, eq: "⚡ 2 · 7 = 14<br>14 + 7 = 21<br>3 · 7 = 21" },
   tasks: [
    { lv: 1, txt: "Erst die Blitzaufgabe, dann 1 Reihe mehr.", cols: 2, items: [[7, 2], [6, 2], [8, 2], [4, 2]].map(([k, a]) => NACH(k, a, 1)) },
    { lv: 1, txt: "", cols: 2, items: [[6, 5], [7, 5], [8, 5], [9, 5]].map(([k, a]) => NACH(k, a, 1)) },
    { lv: 2, txt: "", cols: 2, items: [[3, 1], [9, 2], [4, 5], [6, 1]].map(([k, a]) => NACH(k, a, 1)) },
   ], more: "nach" },
 /* S. 6 */
 { t: "Nachbaraufgaben: 1 weniger",
   tip: { l: ["Eine Reihe weniger: 4 weniger."], eq: "⚡ 10 · 4 = 40<br>40 − 4 = 36<br>9 · 4 = 36" },
   tasks: [
    { lv: 1, txt: "Erst die Blitzaufgabe, dann 1 Reihe weniger.", cols: 2, items: [[4, 10], [6, 10], [7, 10], [8, 10]].map(([k, a]) => NACH(k, a, -1)) },
    { lv: 1, txt: "", cols: 2, items: [[3, 5], [6, 5], [7, 5], [9, 5]].map(([k, a]) => NACH(k, a, -1)) },
    { lv: 2, txt: "", cols: 2, items: [[9, 10], [8, 5], [7, 2], [3, 10]].map(([k, a]) => NACH(k, a, -1)) },
   ], more: "nach" },
 /* S. 7 */
 { t: "Die 3er- und 4er-Reihe",
   tip: { l: ["Zuerst die Blitzaufgabe. Dann weiter."], eq: "⚡ 2 · 3 = 6<br>3 · 3 = 9<br>4 · 3 = 12", r: ["Immer 3 mehr."] },
   tasks: [
    { lv: 1, txt: "Rechne weiter.", cols: 3, items: [{ e: [MU(2, 3, "abr"), MU(3, 3), MU(4, 3)], small: true, ex: true }, { e: [MU(2, 4), MU(3, 4), MU(4, 4)], small: true }, { e: [MU(5, 3), MU(6, 3), MU(7, 3)], small: true }, { e: [MU(5, 4), MU(6, 4), MU(7, 4)], small: true }, { e: [MU(10, 3), MU(9, 3), MU(8, 3)], small: true }, { e: [MU(10, 4), MU(9, 4), MU(8, 4)], small: true }] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(3), ZW(4)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[7, 7], [4, 7], [8, 8], [3, 8], [10, 4], [6, 6], [8, 3], [7, 2], [3, 9]]) },
   ], more: "reihe" },
 /* S. 8 */
 { t: "Die 6er- bis 9er-Reihe",
   tasks: [
    { lv: 1, txt: "Die Blitzaufgaben helfen dir.", tables: [6, 7, 8, 9].map(k => ({ head: [`${k}er`, ""], ex: [], rows: [1, 2, k === 6 || k === 7 ? 3 : 5, k === 6 || k === 7 ? 5 : 9, 10].map(a => [`${[1, 2, 5, 10].includes(a) ? "⚡ " : ""}${a} · ${k}`, `[${a * k}]`]) })) },
    { lv: 1, txt: "Von der Blitzaufgabe aus.", cols: 4, items: [[[5, 6], [6, 6], [4, 6]], [[2, 7], [3, 7], [1, 7]], [[10, 8], [9, 8], [8, 8]], [[5, 9], [4, 9], [6, 9]]].map(l => ({ e: l.map(([a, b]) => MU(a, b)), small: true })) },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(6), ZW(9)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[3, 6], [6, 8], [5, 3], [7, 7], [5, 6], [3, 4], [4, 8], [2, 9], [7, 9]]) },
   ], more: "reihe" },
 /* S. 9 */
 { t: "Tauschaufgaben",
   tip: { l: ["Ich drehe das Punktefeld."], multi: [{ arr: ARR(3, 5) }, { arr: ARR(5, 3) }], ops: ["↻"], r: ["Das Ergebnis bleibt gleich."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabe und die Tauschaufgabe.", cols: 2, items: [[2, 4], [3, 6], [2, 7], [4, 5]].map(([a, b]) => TAU(a, b)) },
    { lv: 1, txt: "Rechne die Tauschaufgabe.", cols: 4, items: [[2, 8], [5, 7], [10, 6], [3, 9], [4, 7], [6, 8], [9, 2], [3, 7]].map(([a, b]) => ({ e: [MU(a, b), MU(b, a)], small: true })) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[8, 10], [7, 4], [6, 5], [4, 5], [8, 3], [6, 3], [8, 7], [9, 7], [4, 6]]) },
   ], more: "reihe" },
 /* S. 10 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Rechne. Welche Zahl bleibt übrig? 8 · 9 · 14 · 15 · 16 · 20 · 35 · 36 · 40 · 70", cols: 3, items: L([[2, 4], [5, 4], [10, 4], [2, 7], [5, 7], [10, 7], [3, 3], [4, 4], [6, 6]]) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [15]"] }] },
    { lv: 2, txt: "Rechne. Welche Zahl bleibt übrig? 12 · 16 · 18 · 20 · 21 · 22 · 27 · 28 · 30 · 32", cols: 3, items: L([[3, 4], [4, 5], [6, 3], [7, 3], [8, 2], [9, 3], [6, 5], [4, 8], [7, 4]]) },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [22]"] }] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[5, 9], [10, 5], [4, 4], [7, 9], [6, 9], [4, 3]]) },
   ], more: "reihe" },
 /* S. 11 */
 { t: "Rechentabellen",
   tip: { l: ["Ich rechne jede Zahl oben mal 2."], eq: "2 · 3 = 6<br>2 · 5 = 10" },
   tasks: [
    { lv: 1, txt: "Fülle die Tabellen aus.", tables: [TAB(2, [4, 6, 8, 10]), TAB(10, [2, 4, 6, 8]), TAB(5, [2, 4, 6, 8]), TAB(1, [3, 5, 7, 9])] },
    { lv: 2, txt: "", tables: [TAB(3, [2, 4, 5, 10]), TAB(4, [1, 2, 5, 10])] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[9, 5], [2, 4], [4, 2], [7, 9], [6, 2], [7, 5], [3, 6], [4, 9], [3, 9]]) },
   ], more: "reihe" },
 /* S. 12 */
 { t: "Das Produkt",
   tip: { l: ["Das Ergebnis einer Malaufgabe heißt Produkt."], eq: "4 · 3 = 12<br>↑ Produkt", r: ["Das Produkt von 4 und 3 ist 12."] },
   tasks: [
    { lv: 1, txt: "Multipliziere.", cols: 4, items: [[2, 5], [5, 3], [10, 4], [2, 9], [3, 3], [5, 5], [4, 2], [10, 7]].map(([a, b]) => ({ e: [`${a} und ${b}:`, MU(a, b)], small: true })) },
    { lv: 1, txt: "", cols: 3, items: [PROD(2, 6), PROD(5, 8), PROD(10, 3)] },
    { lv: 3, txt: "Finde Malaufgaben mit dem Produkt 12.", cols: 1, items: [{ e: ["2 · [6] = 12", "3 · [4] = 12", "[6] · 2 = 12", "[4] · 3 = 12"], small: true, lab: "Produkt 12" }] },
    { lv: 2, txt: "", cols: 3, items: [PROD(3, 6), PROD(4, 7), PROD(9, 9)] },
   ], more: "reihe" },
 /* S. 13 */
 { t: "Hier fällt etwas auf",
   tip: { l: ["Die zweite Zahl verdoppelt sich."], eq: "3 · 2 = 6<br>3 · 4 = 12", r: ["Das Produkt verdoppelt sich auch."] },
   tasks: [
    { lv: 1, txt: "Rechne. Tippe an.", cols: 1, items: [{ e: [MU(2, 2), MU(2, 4), MU(3, 5), MU(3, 10), MU(4, 3), MU(4, 6)], choice: { q: "", opts: ["Das Produkt ist gleich.", "Das Produkt verdoppelt sich."], ok: 1 }, small: true, lab: "Verdoppeln" }, { e: [MU(2, 6), MU(4, 3), MU(2, 10), MU(4, 5), MU(2, 8), MU(4, 4)], choice: { q: "", opts: ["Das Produkt ist gleich.", "Das Produkt verdoppelt sich."], ok: 0 }, small: true, lab: "Gleich" }] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[5, 2], [5, 4], [3, 4], [6, 2], [1, 8], [2, 8]]) },
    { lv: 2, txt: "", cols: 3, items: L([[3, 8], [9, 3], [3, 10], [9, 10], [7, 2], [10, 8]]) },
   ], more: "reihe" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[2, 7], [5, 6], [10, 8], [3, 4], [6, 5], [9, 2]]) },
    { lv: 1, txt: "Nachbaraufgaben.", cols: 2, items: [NACH(6, 2, 1), NACH(7, 10, -1)] },
    { lv: 1, txt: "Tauschaufgabe.", cols: 1, items: [TAU(3, 4)] },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [FEHLT(16, 2), FEHLT(25, 5), FEHLT(24, 4)] },
    { lv: 1, txt: "Das Produkt.", cols: 1, items: [PROD(4, 6)] },
    { lv: 1, txt: "Rechentabelle.", tables: [TAB(5, [2, 4, 6, 8])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann die Blitzaufgaben.", "Ich nutze Nachbaraufgaben.", "Ich kenne Tauschaufgaben."] },
   ] },
];

const MORE = {
  blitz: { cols: 3, gen: () => ({ e: [MU(pick([1, 2, 5, 10]), rnd(1, 10))] }) },
  nach: { cols: 2, n: 2, gen: () => { const k = rnd(3, 9), a = pick([2, 5, 10]), d = a === 10 ? -1 : pick([1, -1]); return NACH(k, a, d); } },
  reihe: { cols: 3, gen: () => ({ e: [MU(rnd(2, 10), rnd(2, 10))] }) },
};
