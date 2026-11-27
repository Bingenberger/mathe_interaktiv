/* Klasse 3 · Heft 14 F · Multiplizieren mit 10, 100 und Zehnerzahlen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft14F_Multiplizieren_mit_10_100_und_Zehnerzahlen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft14f", nr: "14 F", klasse: 3, version: 1,
  title: "Multiplizieren mit 10, 100 und Zehnerzahlen",
  sub: "Zehner, Hunderter, Zehnerzahlen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Sprich in Zehnern: 5 · 4 Zehner = 20 Zehner = 200.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Zehnerstangen legen → mal 10 (Stellenverschiebung) → Hunderterplatten → Tauschaufgaben → Zehnerzahlen über die kleine Aufgabe (3 · 2 Zehner) → Rechentabellen → Kisten zählen."],
    ["Typische Hürden", "Die Regel ‚Null anhängen‘ wird oft ohne Verständnis genutzt und führt später zu Fehlern (5 · 40 = 20?). Lassen Sie die Kinder immer in Zehnern sprechen: 5 · 4 Zehner = 20 Zehner = 200."],
    ["Interaktive Umsetzung", "Zehnerstangen und Hunderterplatten werden gezeigt; das Werkzeug „Material“ erlaubt eigenes Legen."],
  ],
};
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
const MAT = (a, u, ex) => ({ zeb: ZEB(a * u), e: [MU(a, u, ex ? "abr" : "ab")], ex, lab: `Material ${a} · ${u}` });
const KL = (a, b, ex) => ({ e: [MU(a, b, ex ? "abr" : "ab"), MU(a, b * 10, ex ? "abr" : "ab"), ex ? `${a} · ${b} Zehner = ${a * b} Zehner` : `${a} · ${b} Zehner = [${a * b}] Zehner`], ex, small: true });
const PAAR = (a, b, f) => ({ e: [MU(a, b), MU(a, b * f)], small: true });
const TAB = (k, top) => ({ head: ["·", ...top.map(String)], ex: [], rows: [[String(k), ...top.map(t => `[${k * t}]`)]] });
const FEHLT = (p, f) => ({ e: [`${p} = [${p / f}] · ${f}`] });
const KISTE = (n, ding, k, ex) => ({ grp: GRP("schachtel", "📦", Array(n).fill(1)), html: `<span>In jeder Kiste sind ${k} ${ding}.</span>`, e: [ex ? `${n} Kisten: ${n} · ${k} = ${n * k} ${ding}` : `${n} Kisten: ${n} · ${k} = [${n * k}] ${ding}`], ex, small: true, lab: `Kisten ${n} · ${k}` });

const PAGES = [
 /* S. 2 */
 { t: "Mal 10 mit Material",
   tip: { l: ["4 Zehnerstangen."], vis: { zeb: ZEB(40) }, eq: "4 · 10 = 40", r: ["4 Zehner sind 40."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Zehnerstangen. Rechne.", cols: 2, items: [[3, 10], [5, 10], [2, 10], [7, 10]].map(([a, u], i) => MAT(a, u, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[1, 10], [6, 10], [8, 10], [9, 10], [4, 10], [10, 10]]) },
    { lv: 2, txt: "", cols: 3, items: L([[7, 10], [14, 10], [10, 26], [15, 10], [10, 27], [26, 10], [10, 6], [10, 23], [10, 13]]) },
   ], more: "z" },
 /* S. 3 */
 { t: "Mal 10",
   tip: { l: ["Mal 10: Die Zahl rückt eine Stelle nach links."], eq: "6 · 10 = 60<br>12 · 10 = 120", r: ["Hinten kommt eine Null dazu."] },
   tasks: [
    { lv: 1, txt: "Erst mal 1, dann mal 10.", cols: 3, items: [6, 8, 3, 5, 9, 7].map((a, i) => ({ e: [MU(a, 1, i ? "ab" : "abr"), MU(a, 10, i ? "ab" : "abr")], ex: i === 0, small: true })) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[12, 10], [15, 10], [20, 10], [24, 10], [31, 10], [46, 10]]) },
    { lv: 2, txt: "", cols: 3, items: L([[10, 10], [10, 4], [21, 10], [10, 24], [11, 10], [10, 3], [18, 10], [23, 10], [10, 28]]) },
   ], more: "z" },
 /* S. 4 */
 { t: "Mal 100",
   tip: { l: ["3 Hunderterplatten."], vis: { zeb: ZEB(300) }, eq: "3 · 100 = 300", r: ["3 Hunderter sind 300."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Hunderterplatten. Rechne.", cols: 2, items: [[2, 100], [4, 100], [5, 100], [6, 100]].map(([a, u], i) => MAT(a, u, i === 0)) },
    { lv: 1, txt: "Erst mal 10, dann mal 100.", cols: 3, items: [2, 5, 7, 9, 3, 8].map(a => PAAR(a, 10, 10)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[10, 100], [15, 10], [5, 10], [6, 100], [2, 100], [4, 100], [9, 100], [8, 100], [18, 10]]) },
   ], more: "h" },
 /* S. 5 */
 { t: "Tauschaufgaben mit 10 und 100",
   tip: { l: ["10 · 7 oder 7 · 10?"], eq: "10 · 7 = 70<br>7 · 10 = 70", r: ["Das Ergebnis ist gleich. Ich rechne die leichtere."] },
   tasks: [
    { lv: 1, txt: "Rechne die Aufgabe und die Tauschaufgabe.", cols: 3, items: [[10, 4], [10, 9], [100, 3], [100, 6], [10, 25], [100, 8]].map(([a, b]) => ({ e: [MU(a, b), MU(b, a)], small: true })) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [FEHLT(50, 10), FEHLT(400, 100), FEHLT(90, 10), FEHLT(700, 100), FEHLT(130, 10), FEHLT(1000, 100)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[15, 10], [16, 10], [7, 100], [12, 10], [14, 10], [2, 100], [19, 10], [8, 100], [10, 100]]) },
   ], more: "h" },
 /* S. 6 */
 { t: "Zehnerzahlen: kleine Aufgabe",
   tip: { l: ["3 · 20: Ich denke 3 · 2 Zehner."], eq: "3 · 2 = 6<br>3 · 20 = 60", r: ["6 Zehner sind 60."] },
   tasks: [
    { lv: 1, txt: "Erst die kleine Aufgabe, dann die große.", cols: 3, items: [[3, 2], [2, 4], [4, 2], [5, 3], [2, 3], [3, 3]].map(([a, b], i) => KL(a, b, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[4, 3], [5, 5], [6, 2], [2, 9], [3, 7], [8, 4]].map(([a, b]) => PAAR(a, b, 10)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[40, 9], [70, 5], [8, 70], [80, 3], [40, 4], [9, 70]]) },
   ], more: "zz" },
 /* S. 7 */
 { t: "Multiplizieren mit Zehnerzahlen",
   tip: { l: ["7 · 80: 7 · 8 = 56"], eq: "7 · 8 = 56<br>7 · 80 = 560", r: ["56 Zehner sind 560."] },
   tasks: [
    { lv: 1, txt: "Erst die kleine Aufgabe.", cols: 3, items: [[7, 8], [6, 6], [9, 4], [8, 7], [5, 9], [6, 8]].map(([a, b]) => PAAR(a, b, 10)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[4, 60], [70, 3], [9, 50], [80, 5], [6, 70], [90, 9], [60, 6], [8, 70], [9, 60]]) },
    { lv: 2, txt: "", cols: 3, items: L([[3, 50], [6, 40], [70, 8], [50, 6], [8, 20], [6, 60]]) },
   ], more: "zz" },
 /* S. 8 */
 { t: "Rechentabellen",
   tasks: [
    { lv: 1, txt: "Fülle die Tabellen aus.", tables: [TAB(10, [3, 6, 9, 12]), TAB(100, [2, 4, 7, 10])] },
    { lv: 2, txt: "", tables: [TAB(20, [2, 3, 4, 5]), TAB(30, [2, 3, 5, 9]), TAB(50, [2, 4, 6, 8]), TAB(40, [3, 5, 7, 9])] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[50, 5], [4, 50], [80, 3], [80, 8], [2, 80], [60, 4]]) },
   ], more: "zz" },
 /* S. 9 */
 { t: "Kisten zählen",
   tip: { l: ["In jeder Kiste sind 10 Flaschen."], eq: "3 Kisten: 3 · 10 = 30 Flaschen" },
   tasks: [
    { lv: 1, txt: "Wie viele sind es?", cols: 2, items: [KISTE(5, "Flaschen", 10, true), KISTE(3, "Äpfel", 20), KISTE(2, "Eier", 30), KISTE(4, "Nägel", 50)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[9, 30], [8, 90], [90, 8], [5, 70], [3, 90], [3, 40], [40, 6], [60, 5], [20, 9]]) },
   ], more: "zz" },
 /* S. 10 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Rechne. Welche Zahl bleibt übrig? 40 · 60 · 70 · 80 · 100 · 150 · 180 · 400 · 600 · 800", cols: 3, items: L([[4, 10], [4, 100], [40, 2], [6, 10], [60, 3], [6, 100], [20, 5], [5, 30], [8, 100]]) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [70]"] }] },
    { lv: 2, txt: "Rechne. Welche Zahl bleibt übrig? 140 · 180 · 270 · 350 · 360 · 400 · 480", cols: 3, items: L([[7, 20], [30, 6], [9, 40], [50, 7], [8, 60], [90, 3]]) },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [400]"] }] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[8, 50], [30, 4], [70, 8], [50, 6], [5, 70], [90, 3]]) },
   ], more: "zz" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[5, 10], [7, 100], [10, 9], [100, 4], [23, 10], [10, 10]]) },
    { lv: 1, txt: "Erst die kleine Aufgabe.", cols: 3, items: [KL(4, 3), KL(6, 5), KL(7, 7)] },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [FEHLT(80, 10), FEHLT(600, 100), FEHLT(240, 30)] },
    { lv: 1, txt: "Kisten.", cols: 1, items: [KISTE(4, "Becher", 20)] },
    { lv: 1, txt: "Rechentabellen.", tables: [TAB(20, [3, 4, 6, 9]), TAB(100, [3, 5, 8, 9])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mal 10 und mal 100.", "Ich rechne mit Zehnerzahlen."] },
   ] },
];

const MORE = {
  z: { cols: 3, gen: () => ({ e: [Math.random() < .5 ? MU(rnd(2, 49), 10) : MU(10, rnd(2, 49))] }) },
  h: { cols: 3, gen: () => ({ e: [MU(rnd(1, 10), 100)] }) },
  zz: { cols: 3, gen: () => { const a = rnd(2, 9), b = rnd(2, 9) * 10; return { e: [Math.random() < .5 ? MU(a, b) : MU(b, a)] }; } },
};
