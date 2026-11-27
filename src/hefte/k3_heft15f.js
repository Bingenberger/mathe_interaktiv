/* Klasse 3 · Heft 15 F · Dividieren durch 10, 100, Zehnerzahlen und Einerzahlen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft15F_Dividieren_durch_10_100_Zehnerzahlen_Einerzahlen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft15f", nr: "15 F", klasse: 3, version: 1,
  title: "Dividieren durch 10, 100, Zehnerzahlen und Einerzahlen",
  sub: "In Zehnern und Hundertern denken · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Sprich in Zehnern: 24 Zehner : 6 Zehner = 4, aber 24 Zehner : 6 = 4 Zehner.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Zehnerstangen und Hunderterplatten zählen → durch 10 → durch 100 → gemischt → durch Zehnerzahlen über die kleine Aufgabe (24 Zehner : 6 Zehner) → Probe → durch Einerzahlen (24 Zehner : 6 = 4 Zehner) → Unterscheiden → Aufgabenfamilien."],
    ["Typische Hürden", "Kinder verwechseln 240 : 60 und 240 : 6 und streichen Nullen nach Gefühl. Die sprachliche Form mit Zehnern macht den Unterschied sichtbar: Zehner durch Zehner ergibt eine Anzahl, Zehner durch eine Einerzahl ergibt Zehner."],
    ["Interaktive Umsetzung", "Zehnerstangen und Hunderterplatten werden gezeigt. Bei der Probe wird die Malaufgabe ergänzt."],
  ],
};
const DV = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} : ${p(b, "b")} = ${p(a / b, "r")}`; };
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const MAT = (n, u, ex) => ({ zeb: ZEB(n), e: [DV(n, u, ex ? "abr" : "ab")], ex, lab: `Material ${n} : ${u}` });
const DENN = (a, b, ex) => ({ e: [ex ? `${a} : ${b} = ${a / b}, denn ${a / b} · ${b} = ${a}` : `${a} : ${b} = [${a / b}], denn [${a / b}] · ${b} = ${a}`], ex, small: true });
const KL = (a, b, f, ex) => ({ e: [DV(a, b, ex ? "abr" : "ab"), DV(a * 10, b * f, ex ? "abr" : "ab")], ex, small: true });
const ZT = (a, b, f) => ({ e: [DV(a * 10, b * f), f === 10 ? `${a} Zehner : ${b} Zehner = [${a / b}]` : `${a} Zehner : ${b} = [${a / b}] Zehner`], small: true });
const PROBE = (a, b, ex) => ({ e: [ex ? `${DV(a, b, "abr")}   P: ${a / b} · ${b} = ${a}` : `${DV(a, b)}   P: [${a / b}] · ${b} = [${a}]`], ex, small: true });
const FAM = (a, b) => ({ e: [`${a} und ${b}:`, MU(a, b), MU(b, a), DV(a * b, b), DV(a * b, a)], small: true, lab: `Familie ${a} ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Durch 10 mit Material",
   tip: { l: ["50 : 10 — Wie viele Zehner sind 50?"], vis: { zeb: ZEB(50) }, eq: "50 : 10 = 5", r: ["50 sind 5 Zehner."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Zehnerstangen? Rechne.", cols: 2, items: [50, 30, 80, 60].map((n, i) => MAT(n, 10, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[20, 10], [40, 10], [70, 10], [90, 10], [10, 10], [100, 10]]) },
    { lv: 2, txt: "", cols: 3, items: L([[790, 10], [890, 10], [610, 10], [640, 10], [490, 10], [510, 10], [340, 10], [220, 10], [180, 10]]) },
   ], more: "d10" },
 /* S. 3 */
 { t: "Durch 10",
   tip: { l: ["130 : 10 = 13, denn 13 · 10 = 130"], eq: "130 : 10 = 13", r: ["Die Null hinten fällt weg."] },
   tasks: [
    { lv: 1, txt: "Rechne und schreibe die Malaufgabe.", cols: 2, items: [80, 120, 250, 160, 340, 500].map((n, i) => DENN(n, 10, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[150, 10], [270, 10], [410, 10], [680, 10], [900, 10], [730, 10]]) },
    { lv: 2, txt: "", cols: 3, items: L([[480, 10], [440, 10], [330, 10], [420, 10], [760, 10], [690, 10]]) },
   ], more: "d10" },
 /* S. 4 */
 { t: "Durch 100",
   tip: { l: ["400 : 100 — Wie viele Hunderter sind 400?"], vis: { zeb: ZEB(400) }, eq: "400 : 100 = 4", r: ["400 sind 4 Hunderter."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Hunderterplatten? Rechne.", cols: 2, items: [400, 200, 600, 300].map((n, i) => MAT(n, 100, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[500, 100], [700, 100], [900, 100], [100, 100], [800, 100], [1000, 100]]) },
    { lv: 2, txt: "Gemischt.", cols: 3, items: L([[910, 10], [600, 100], [360, 10], [300, 100], [790, 10], [800, 100]]) },
   ], more: "d100" },
 /* S. 5 */
 { t: "Durch 10 und durch 100",
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: [300, 600, 900, 200, 500, 800].map(n => ({ e: [DV(n, 10), DV(n, 100)], small: true })) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [[60, 10], [700, 100], [250, 10], [400, 100], [990, 10], [1000, 100]].map(([a, b]) => ({ e: [DV(a, b, "ar")] })) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[530, 10], [660, 10], [600, 100], [700, 100], [1000, 100], [950, 10], [310, 10], [100, 100], [930, 10]]) },
   ], more: "d100" },
 /* S. 6 */
 { t: "Durch Zehnerzahlen",
   tip: { l: ["240 : 60: Ich denke in Zehnern."], eq: "24 : 6 = 4<br>240 : 60 = 4", r: ["24 Zehner : 6 Zehner = 4"] },
   tasks: [
    { lv: 1, txt: "Erst die kleine Aufgabe.", cols: 3, items: [[24, 6], [15, 5], [12, 4], [18, 3], [20, 5], [14, 2]].map(([a, b], i) => KL(a, b, 10, i === 0)) },
    { lv: 1, txt: "In Zehnern denken.", cols: 3, items: [[28, 7], [36, 9], [42, 6]].map(([a, b]) => ZT(a, b, 10)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[120, 20], [320, 40], [150, 50], [360, 40], [200, 50], [210, 30], [480, 80], [420, 70], [270, 90]]) },
   ], more: "dz" },
 /* S. 7 */
 { t: "Durch Zehnerzahlen: Probe",
   tip: { l: ["Mit der Probe prüfe ich."], eq: "320 : 80 = 4<br>P: 4 · 80 = 320", r: ["4 · 8 Zehner = 32 Zehner"] },
   tasks: [
    { lv: 1, txt: "Rechne und mache die Probe.", cols: 2, items: [[320, 80], [150, 30], [210, 70], [480, 60], [560, 80], [270, 90]].map(([a, b], i) => PROBE(a, b, i === 0)) },
    { lv: 2, txt: "In Zehnern denken.", cols: 3, items: [[35, 5], [64, 8], [49, 7]].map(([a, b]) => ZT(a, b, 10)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[450, 50], [490, 70], [420, 70], [810, 90], [350, 70], [150, 50]]) },
   ], more: "dz" },
 /* S. 8 */
 { t: "Durch Einerzahlen",
   tip: { l: ["240 : 6: Ich denke 24 Zehner : 6."], eq: "24 : 6 = 4<br>240 : 6 = 40", r: ["24 Zehner : 6 = 4 Zehner = 40"] },
   tasks: [
    { lv: 1, txt: "Erst die kleine Aufgabe.", cols: 3, items: [[24, 6], [15, 5], [12, 4], [18, 3], [20, 5], [14, 2]].map(([a, b], i) => KL(a, b, 1, i === 0)) },
    { lv: 1, txt: "In Zehnern denken.", cols: 3, items: [[28, 7], [36, 9], [42, 6]].map(([a, b]) => ZT(a, b, 1)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[100, 5], [720, 8], [300, 6], [320, 4], [120, 6], [270, 9], [120, 6], [140, 2], [160, 8]]) },
   ], more: "de" },
 /* S. 9 */
 { t: "Durch Einerzahlen: Probe",
   tip: { l: ["Mit der Probe prüfe ich."], eq: "320 : 8 = 40<br>P: 40 · 8 = 320", r: ["Das Ergebnis ist eine Zehnerzahl."] },
   tasks: [
    { lv: 1, txt: "Rechne und mache die Probe.", cols: 2, items: [[320, 8], [150, 3], [210, 7], [480, 6], [560, 8], [270, 9]].map(([a, b], i) => PROBE(a, b, i === 0)) },
    { lv: 2, txt: "In Zehnern denken.", cols: 3, items: [[35, 5], [64, 8], [49, 7]].map(([a, b]) => ZT(a, b, 1)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[630, 7], [480, 8], [360, 9], [200, 4], [120, 6], [100, 2]]) },
   ], more: "de" },
 /* S. 10 */
 { t: "Zehnerzahlen und Einerzahlen",
   tip: { l: ["Durch 60 oder durch 6?"], eq: "240 : 60 = 4<br>240 : 6 = 40", r: ["Teile ich durch die kleinere Zahl, wird das Ergebnis größer."] },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: [[240, 60, 6], [180, 30, 3], [350, 50, 5], [420, 70, 7], [560, 80, 8], [810, 90, 9]].map(([a, b, c]) => ({ e: [DV(a, b), DV(a, c)], small: true })) },
    { lv: 2, txt: "Rechne. Welche Zahl bleibt übrig? 3 · 4 · 10 · 20 · 30 · 40 · 100", cols: 3, items: L([[300, 10], [300, 100], [300, 30], [300, 3], [200, 5], [200, 50]]) },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [20]"] }] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[450, 50], [180, 9], [280, 40], [540, 60], [720, 9], [540, 6]]) },
   ], more: "mix" },
 /* S. 11 */
 { t: "Aufgabenfamilien",
   tip: { l: ["Vier Aufgaben gehören zusammen."], eq: "6 · 40 = 240 · 40 · 6 = 240<br>240 : 40 = 6 · 240 : 6 = 40", r: ["Eine Aufgabenfamilie mit Zehnerzahlen."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabenfamilie.", cols: 2, items: [[3, 50], [4, 70], [8, 30], [6, 90]].map(([a, b]) => FAM(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[210, 3], [350, 50], [180, 9], [560, 7], [810, 90], [100, 50], [480, 60], [80, 40], [90, 3]]) },
   ], more: "mix" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[70, 10], [300, 100], [450, 10], [800, 100], [90, 10], [1000, 10]]) },
    { lv: 1, txt: "In Zehnern denken.", cols: 3, items: [ZT(18, 3, 10), ZT(40, 8, 10), ZT(18, 3, 1)] },
    { lv: 1, txt: "Probe.", cols: 2, items: [PROBE(350, 70), PROBE(420, 6)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[560, 7], [560, 70], [630, 9], [630, 90], [320, 4], [320, 40]]) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: [[80, 10], [600, 100], [360, 40]].map(([a, b]) => ({ e: [DV(a, b, "ar")] })) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich teile durch 10 und 100.", "Ich teile durch Zehnerzahlen.", "Ich teile durch Einerzahlen."] },
   ] },
];

const MORE = {
  d10: { cols: 3, gen: () => ({ e: [DV(rnd(2, 99) * 10, 10)] }) },
  d100: { cols: 3, gen: () => Math.random() < .5 ? { e: [DV(rnd(1, 10) * 100, 100)] } : { e: [DV(rnd(2, 99) * 10, 10)] } },
  dz: { cols: 3, gen: () => { const b = rnd(2, 9), q = rnd(2, 9); return { e: [DV(b * q * 10, b * 10)] }; } },
  de: { cols: 3, gen: () => { const b = rnd(2, 9), q = rnd(2, 9); return { e: [DV(b * q * 10, b)] }; } },
  mix: { cols: 3, gen: () => { const b = rnd(2, 9), q = rnd(2, 9); return { e: [DV(b * q * 10, Math.random() < .5 ? b : b * 10)] }; } },
};
