/* Klasse 3 · Heft 3 F · Hundertertafel, Zahlenstrahl, Vergleichen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft03F_Hundertertafel_Zahlenstrahl_Vergleichen_kleine_Schritte.pdf (+ Lösung).
   Seite i = Papierseite i+2. HTX/HTR/HTA = Ausschnitte der Tafel · ZS = Zahlenstrahl mit Fähnchen/Kästchen · STH = Stellentafel */
const HEFT = {
  id: "k3heft03f", nr: "3 F", klasse: 3, version: 1,
  title: "Hundertertafel, Zahlenstrahl, Vergleichen",
  sub: "Nachbarn in der Tafel, Zählen, Zahlenstrahl, Vergleichen · in kleinen Schritten",
  tool: "ht", toolLabel: "💯<br>Tafel",
  hint: "Tipp: Nach rechts 1 mehr, nach unten 10 mehr. Beim Vergleichen zuerst die Hunderter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Nachbarn in der Tafel (±1, ±10) → Zählen in Einer-, Zehner-, Hunderterschritten → Zahlenstrahl-Ausschnitte mit Einerteilung → Hunderter am Zahlenstrahl → Vergleichen über die Stellentafel → Schritte auf der Tafel → Zahlen eintragen → Mitte finden."],
    ["Typische Hürden", "Beim Zählen über den Zehner/Hunderter (199, 200): Zahlen laut sprechen und mit Material zeigen. · Am Zahlenstrahl werden die Striche falsch gezählt: Mit dem Finger von Langstrich zu Langstrich zählen. · Beim Vergleichen wird nur die Einerstelle betrachtet: Immer zuerst die Hunderter vergleichen."],
    ["Interaktive Umsetzung", "Am Zahlenstrahl kann das Kind einen Strich antippen: Die Schritte ab der letzten Zehnerzahl werden mitgezählt. „Trage die Zahlen ein“: Die Fähnchen stehen schon an der richtigen Stelle, das Kind schreibt die Zahl hinein. Vergleichszeichen werden angetippt. Das Werkzeug „Tafel“ zeigt eine Hundertertafel."],
  ],
};
const NB = (n, ex) => ({ e: [ex ? `${n - 1} | ${n} | ${n + 1}` : `[${n - 1}] | ${n} | [${n + 1}]`], ex });
const REIHE = (start, step, given, n = 6) => ({ e: [Array.from({ length: n }, (_, i) => i < given ? String(start + i * step) : `[${start + i * step}]`).join(", ")] });
const Z10 = n => n - n % 10;
/** Zahlenstrahl-Ausschnitt mit Einerteilung (3 Zehner), Fähnchen als Lücken */
const ZSE = (s0, fl, txt) => ({ ...ZS(s0, s0 + 30, fl, { lab: [s0, s0 + 10, s0 + 20, s0 + 30] }), ...(txt ? { html: `<span>${txt}</span>` } : {}) });
const ZSE2 = (s0, fl, txt) => ({ ...ZS(s0, s0 + 20, fl, { lab: [s0, s0 + 10, s0 + 20] }), ...(txt ? { html: `<span>${txt}</span>` } : {}) });
const ZSH = (fl, step = 100, labs) => ZS(0, 1000, fl, { step, lab: labs || [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000] });
const CMP = (a, b) => ({ e: [`${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`] });
const ORD = l => { const s = [...l].sort((a, b) => a - b); return { e: [`${l.join(", ")}:`, s.map(x => `[${x}]`).join(" < ")], small: true }; };
const MITTE = (a, b, step) => ({ ...ZS(a, b, [], { under: [`=${a}`, (a + b) / 2, `=${b}`], lab: [], step: step || (b - a) / 2 }) });
const SCHR = (txt, n) => ({ e: [`${txt}: [${n}]`] });

const PAGES = [
 /* S. 2 */
 { t: "Nachbarn in der Hundertertafel",
   tip: { l: ["Nach rechts: 1 mehr. Nach unten: 10 mehr."], eq: "135<br>144 · 145 · 146<br>155", r: ["Nach links: 1 weniger. Nach oben: 10 weniger."] },
   tasks: [
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 4, items: [HTX(126), HTX(153), HTX(172), HTX(188)] },
    { lv: 1, txt: "", cols: 3, items: [HTR(231, 1, 3, [231]), HTR(365, 1, 3, [365]), HTR(412, 1, 3, [412])] },
    { lv: 1, txt: "", cols: 3, items: [HTR(204, 3, 1, [204]), HTR(517, 3, 1, [517]), HTR(846, 3, 1, [846])] },
    { lv: 2, txt: "", cols: 3, items: [HTX(617), HTX(734), HTX(958)] },
    { lv: 2, txt: "Ergänze die Nachbarn.", cols: 3, items: [245, 378, 513, 620, 799, 401].map(n => NB(n)) },
   ], more: "nach" },
 /* S. 3 */
 { t: "Zählen in Schritten",
   tasks: [
    { lv: 1, txt: "Zähle in Einerschritten.", cols: 1, items: [REIHE(121, 1, 3), REIHE(345, 1, 3), REIHE(596, 1, 3), REIHE(897, 1, 3)] },
    { lv: 1, txt: "Zähle in Zehnerschritten.", cols: 1, items: [REIHE(110, 10, 3), REIHE(340, 10, 3), REIHE(560, 10, 3), REIHE(750, 10, 3)] },
    { lv: 1, txt: "Zähle in Hunderterschritten.", cols: 1, items: [REIHE(100, 100, 3), REIHE(300, 100, 3), REIHE(50, 100, 3)] },
    { lv: 2, txt: "Zähle rückwärts.", cols: 1, items: [REIHE(205, -1, 3), REIHE(480, -10, 3), REIHE(900, -100, 3)] },
    { lv: 3, txt: "Setze fort.", cols: 1, items: [REIHE(196, 1, 2), REIHE(270, 10, 2), REIHE(600, 100, 2)] },
   ], more: "zaehl" },
 /* S. 4 */
 { t: "Am Zahlenstrahl", foot: "Mit dem Finger von Langstrich zu Langstrich zählen. Einen Strich antippen zählt mit.",
   tip: { l: ["Zwischen zwei langen Strichen sind 10 Schritte."], zs: ZS(100, 120, ["=105"], { lab: [100, 110, 120] }), r: ["Das Fähnchen steht bei 105."] },
   tasks: [
    { lv: 1, txt: "Bei welchen Zahlen stehen die Fähnchen?", cols: 1, items: [ZSE(100, [103, 112, 125]), ZSE(240, [242, 255, 268]), ZSE(500, [507, 519, 521])] },
    { lv: 1, txt: "Hunderter am Zahlenstrahl.", cols: 1, items: [{ ...ZSH([200, 500, 700], 100, [0, 1000]) }] },
    { lv: 2, txt: "", cols: 1, items: [ZSE(800, [804, 816, 829]), { ...ZSH([100, 400, 900], 100, [0, 1000]) }] },
   ], more: "zs" },
 /* S. 5 */
 { t: "Vergleichen",
   tip: { l: ["Ich vergleiche zuerst die Hunderter."], multi: [{ sth: STH(452) }, { sth: STH(425) }], ops: [">"], r: ["Sind sie gleich, vergleiche ich die Zehner."] },
   tasks: [
    { lv: 1, txt: "Wer hat mehr Hunderter? Tippe an: < oder >", cols: 3, items: [[312, 512], [745, 245], [608, 806], [199, 201], [430, 340], [902, 290]].map(([a, b]) => CMP(a, b)) },
    { lv: 1, txt: "Gleiche Hunderter: Vergleiche die Zehner.", cols: 3, items: [[345, 365], [781, 718], [526, 562], [903, 930], [470, 407], [654, 645]].map(([a, b]) => CMP(a, b)) },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORD([300, 100, 200]), ORD([415, 145, 451])] },
    { lv: 2, txt: "Tippe an: <, > oder =", cols: 3, items: [[256, 265], [800, 799], [333, 333], [614, 641], [108, 180], [990, 909]].map(([a, b]) => CMP(a, b)) },
    { lv: 2, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 1, items: [ORD([620, 260, 602]), ORD([999, 909, 990]), ORD([138, 183, 318])] },
   ], more: "vgl" },
 /* S. 6 */
 { t: "Schritte auf der Hundertertafel",
   tip: { l: ["Nach rechts: 1 mehr. Nach unten: 10 mehr."], r: ["Nach links: 1 weniger. Nach oben: 10 weniger."], eq: "345 → 346<br>345 ↓ 355" },
   tasks: [
    { lv: 1, txt: "Starte immer bei 345. Wo kommst du an?", cols: 2, items: [["1 Schritt nach rechts →", 346], ["1 Schritt nach links ←", 344], ["1 Schritt nach unten ↓", 355], ["1 Schritt nach oben ↑", 335], ["2 Schritte nach rechts →", 347], ["2 Schritte nach unten ↓", 365]].map(([t, n]) => SCHR(t, n)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: [SCHR("10 mehr als 512", 522), SCHR("10 weniger als 512", 502), SCHR("1 mehr als 799", 800), SCHR("1 weniger als 700", 699)] },
    { lv: 2, txt: "", cols: 2, items: [SCHR("10 mehr als 390", 400), SCHR("10 weniger als 605", 595), SCHR("100 mehr als 456", 556), SCHR("100 weniger als 456", 356)] },
    { lv: 2, txt: "Welche Zahlen fehlen?", cols: 3, items: [HTX(356), HTX(482), HTX(719)] },
   ], more: "nach" },
 /* S. 7 */
 { t: "Zahlen eintragen",
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein: 302, 306, 310, 315", cols: 1, items: [ZSE2(300, [302, 306, 310, 315])] },
    { lv: 1, txt: "Trage ein: 641, 645, 650, 658", cols: 1, items: [ZSE2(640, [641, 645, 650, 658])] },
    { lv: 2, txt: "Trage ein: 100, 300, 600, 900", cols: 1, items: [ZSH([100, 300, 600, 900], 100, [0, 500, 1000])] },
    { lv: 2, txt: "Trage ein: 891, 897, 903, 909", cols: 1, items: [ZSE2(890, [891, 897, 903, 909])] },
    { lv: 2, txt: "Bei welchen Zahlen stehen die Fähnchen?", cols: 1, items: [ZSE2(120, [123, 129, 134, 138]), ZSE2(470, [472, 477, 481, 486])] },
   ], more: "zs" },
 /* S. 8 */
 { t: "Die Mitte finden",
   tip: { l: ["Genau in der Mitte zwischen 0 und 10 liegt 5."], zs: ZS(0, 10, [], { under: ["=0", "=5", "=10"], lab: [], step: 5 }), r: ["Gleich weit nach links und nach rechts."] },
   tasks: [
    { lv: 1, txt: "Welche Zahl liegt genau in der Mitte?", cols: 3, items: [[0, 10], [0, 20], [10, 20], [0, 100], [0, 200], [100, 200]].map(([a, b]) => MITTE(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[300, 400], [0, 1000], [500, 600]].map(([a, b]) => MITTE(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[200, 400], [600, 800], [700, 800]].map(([a, b]) => MITTE(a, b)) },
    { lv: 2, txt: "Welche Zahl liegt in der Mitte?", cols: 2, items: [[0, 40], [100, 300], [20, 40], [400, 600], [0, 600], [900, 1000]].map(([a, b]) => ({ e: [`Zwischen ${a} und ${b} liegt [${(a + b) / 2}].`] })) },
    { lv: 3, txt: "", cols: 3, items: [[120, 140], [250, 350], [980, 1000], [0, 50], [300, 500], [800, 1000]].map(([a, b]) => MITTE(a, b)) },
   ], more: "mitte" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 2, items: [HTX(234), HTX(518)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [REIHE(398, 1, 2, 5), REIHE(260, 10, 2, 5)] },
    { lv: 1, txt: "Bei welchen Zahlen stehen die Fähnchen?", cols: 1, items: [ZSE(300, [304, 317, 326])] },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [[523, 532], [710, 701], [299, 300]].map(([a, b]) => CMP(a, b)) },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 1, items: [ORD([540, 450, 405])] },
    { lv: 1, txt: "Zähle rückwärts.", cols: 1, items: [REIHE(503, -1, 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde die Nachbarn in der Hundertertafel.", "Ich zähle in Schritten.", "Ich lese Zahlen am Zahlenstrahl ab.", "Ich vergleiche Zahlen."] },
   ] },
];

const R3 = () => rnd(101, 989);
const MORE = {
  nach: { cols: 3, n: 3, gen: () => { const n = rnd(11, 98) * 10 + rnd(1, 8); return HTX(n); } },
  zaehl: { cols: 1, n: 2, gen: () => { const st = pick([1, 10, 100]), s = st === 100 ? rnd(1, 4) * 100 + pick([0, 50]) : rnd(10, 85) * 10 + (st === 1 ? rnd(5, 9) : 0); return REIHE(s, Math.random() < .3 ? -st : st, 3); } },
  zs: { cols: 1, n: 1, gen: () => { const s0 = rnd(1, 96) * 10; return ZSE(s0, [s0 + rnd(1, 9), s0 + 10 + rnd(1, 9), s0 + 20 + rnd(1, 9)]); } },
  vgl: { cols: 3, n: 3, gen: () => { const a = R3(); const b = pick([a + 9, a - 9, a + 90, a - 90, Number(String(a).split("").reverse().join(""))]); return CMP(a, Math.min(999, Math.max(100, b))); } },
  mitte: { cols: 3, n: 3, gen: () => { const a = rnd(0, 8) * 100, d = pick([20, 100, 200]); return MITTE(a, a + d); } },
};
