/* Heft 7 F · Rechenstrich (Förderheft, lila Eule)
   Quelle: Mathe2_Heft07F_Rechenstrich.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   RSP(start, [Sprünge], {p, j, draw}) / RSM(start, [Sprünge in Rechenreihenfolge], …)
   p/j: Masken links → rechts, "g" = vorgegeben, "b" = Lücke; draw = Rechenweg selbst „zeichnen“ (Bögen gestrichelt) */
const HEFT = {
  id: "heft7f", nr: "7 F", version: 1,
  title: "Rechenstrich",
  sub: "Sprünge lesen, zeichnen und damit rechnen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst die Zehner springen, dann die Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Ein Sprung lesen → ein Zehnersprung → Aufgaben ablesen → einen Sprung selbst zeichnen → zwei Sprünge bis 20 → Zehnerzahl plus ZE → ZE plus ZE → ZE minus ZE → Zehnerzahl minus ZE. Erst sind Bögen und Sprungzahlen vorgegeben, dann nur die Bögen, dann zeichnen die Kinder selbst."],
    ["Typische Hürden", "Der Rechenstrich ist nicht maßstäblich. Das kann Kinder irritieren, die den Zahlenstrahl gewohnt sind. Erklären: „Wir zeichnen nur die Zahlen, die wir brauchen.“ · Bei Minus wird links begonnen: Startzahl immer zuerst einzeichnen lassen. · Zerlegen der zweiten Zahl in Zehner und Einer vorher mündlich üben."],
    ["Interaktive Umsetzung", "Bei „Zeichne deinen Rechenweg“ sind die Bögen gestrichelt vorgezeichnet; das Kind trägt Sprungzahlen und Stellen ein. Erwartet wird der Weg „erst die Zehner, dann die Einer“. Beim Ablesen wird das Rechenzeichen (+ oder −) angetippt."],
  ],
};
const sum = l => l.reduce((a, b) => a + b, 0);
const T = (a, o, b, rs, ex) => ({ ...rs, e: [E(a, o, b)], ex });                         // Aufgabe + Rechenstrich
const P1 = (a, b, ex) => T(a, "+", b, RSP(a, [b]), ex);                                    // ein Sprung, Ziel gesucht
const M1 = (a, b, ex) => T(a, "-", b, RSM(a, [b]), ex);
const D1 = (a, o, b, ex) => T(a, o, b, o === "+" ? RSP(a, [b], { j: "b", draw: true }) : RSM(a, [b], { j: "b", draw: true }), ex);
const P2 = (a, js, o = {}, ex) => T(a, "+", sum(js), RSP(a, js, o), ex);                   // zwei Sprünge
const M2 = (a, js, o = {}, ex) => T(a, "-", sum(js), RSM(a, js, o), ex);
const AB = (rs, a, op, b, c, ex) => ({ ...rs, e: [`[${a}] [${op}] [${b}] = [${c}]`], ex, after: true });  // Aufgabe ablesen
const ABP = (a, js, ex) => AB(RSP(a, js, { p: "g".repeat(js.length + 1) }), a, "+", sum(js), a + sum(js), ex);
const ABM = (a, js, ex) => AB(RSM(a, js, { p: "g".repeat(js.length + 1) }), a, "−", sum(js), a - sum(js), ex);
const L = (list) => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const split = b => b >= 10 && b % 10 ? [b - b % 10, b % 10] : [b];
const DP = (a, b) => T(a, "+", b, RSP(a, split(b), { j: "b".repeat(split(b).length), draw: true }));   // selbst zeichnen
const DM = (a, b) => T(a, "-", b, RSM(a, split(b), { j: "b".repeat(split(b).length), draw: true }));
const toTen = (a, b) => [10 - a, b - 10 + a];                                                // 8 + 7: 2 und 5
const backTen = (a, b) => [a - 10, b - a + 10];                                             // 13 − 7: 3 und 4

const PAGES = [
 /* S. 2 */
 { t: "Ein Sprung",
   tip: { l: ["Am Rechenstrich zeichne ich nur die Zahlen, die ich brauche.", "Der Bogen zeigt den Sprung."], rs: RSP(34, [3], { p: "gg" }), eq: "34 + 3 = 37" },
   tasks: [
    { lv: 1, txt: "Wo kommst du an?", cols: 2, items: [[34, 3], [52, 5], [21, 6], [63, 4], [45, 2], [71, 8]].map(([a, b], i) => P1(a, b, i === 0)) },
    { lv: 1, txt: "Rückwärts: Der Bogen zeigt nach links.", cols: 2, items: [[48, 3], [76, 5], [39, 7], [95, 4]].map(([a, b]) => M1(a, b)) },
   ], more: "eins" },
 /* S. 3 */
 { t: "Ein Zehnersprung",
   tip: { l: ["Ein großer Sprung: 3 Zehner auf einmal."], rs: RSP(24, [30], { p: "gg" }), eq: "24 + 30 = 54", r: ["Die Einer bleiben gleich."] },
   tasks: [
    { lv: 1, txt: "Wo kommst du an?", cols: 2, items: [[24, 30], [41, 20], [15, 50], [36, 40]].map(([a, b]) => P1(a, b)) },
    { lv: 1, txt: "", cols: 2, items: [[87, 30], [65, 20], [93, 60], [58, 40]].map(([a, b]) => M1(a, b)) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[70, "-", 20], [46, "-", 20], [57, "-", 6], [31, "+", 7], [44, "-", 30], [15, "-", 5]]) },
   ], more: "zehn" },
 /* S. 4 */
 { t: "Aufgaben ablesen",
   tasks: [
    { lv: 1, txt: "Welche Aufgabe ist es? Schreibe sie auf. Tippe das Rechenzeichen an.", cols: 2, items: [ABP(43, [5], true), ABP(26, [30]), ABM(68, [4]), ABM(75, [20]), ABP(12, [7]), ABM(91, [50]), ABP(57, [2]), ABM(84, [3])] },
    { lv: 2, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [D1(69, "-", 50), D1(55, "+", 10)] },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[70, "-", 40], [74, "-", 1], [33, "+", 2], [50, "+", 10], [56, "+", 30], [26, "+", 60]]) },
   ], more: "ablesen" },
 /* S. 5 */
 { t: "Einen Sprung zeichnen",
   tip: { l: ["Bei Plus starte ich links.", "Bei Minus starte ich rechts."], rs: RSP(30, [40], { p: "gg" }), eq: "30 + 40 = 70" },
   tasks: [
    { lv: 1, txt: "Zeichne den Sprung und rechne.", cols: 2, items: [[30, 40], [52, 6], [17, 20], [64, 30]].map(([a, b], i) => D1(a, "+", b, i === 0)) },
    { lv: 1, txt: "", cols: 2, items: [[80, 30], [47, 5], [96, 40], [58, 6]].map(([a, b]) => D1(a, "-", b)) },
   ], more: "eins" },
 /* S. 6 */
 { t: "Zwei Sprünge bis 20",
   tip: { l: ["Erst bis zur 10, dann weiter."], rs: RSP(8, [2, 5], { p: "ggg" }), eq: "8 + 7 = 15" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[8, 7], [9, 4], [7, 7], [6, 6]].map(([a, b], i) => P2(a, toTen(a, b), {}, i === 0)) },
    { lv: 2, txt: "Trage auch die Sprünge ein.", cols: 2, items: [[9, 7], [7, 5]].map(([a, b]) => P2(a, toTen(a, b), { j: "bb" })) },
    { lv: 1, txt: "Rechne. Denke an die zwei Sprünge.", cols: 3, items: L([[8, "+", 6], [9, "+", 5], [7, "+", 6], [6, "+", 8], [9, "+", 8], [5, "+", 7]]) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[74, "+", 10], [81, "-", 20], [70, "+", 10]]) },
   ], more: "zw20p" },
 /* S. 7 */
 { t: "Zwei Sprünge bis 20",
   tip: { l: ["Erst zurück bis zur 10, dann weiter."], rs: RSM(13, [3, 4], { p: "ggg" }), eq: "13 − 7 = 6" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[13, 7], [12, 5], [15, 6], [14, 9]].map(([a, b], i) => M2(a, backTen(a, b), {}, i === 0)) },
    { lv: 2, txt: "Trage auch die Sprünge ein.", cols: 2, items: [[16, 9], [11, 7]].map(([a, b]) => M2(a, backTen(a, b), { j: "bb" })) },
    { lv: 1, txt: "Rechne. Denke an die zwei Sprünge.", cols: 3, items: L([[13, "-", 6], [12, "-", 5], [15, "-", 8], [11, "-", 4], [16, "-", 7], [14, "-", 9]]) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[86, "+", 2], [49, "+", 10], [40, "+", 50]]) },
   ], more: "zw20m" },
 /* S. 8 */
 { t: "Erst die Zehner, dann die Einer",
   tip: { l: ["20 + 35: Erst die Zehner: + 30.", "Dann die Einer: + 5."], rs: RSP(20, [30, 5], { p: "ggg" }), eq: "20 + 35 = 55" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[20, 35], [40, 27], [10, 63], [30, 42]].map(([a, b], i) => P2(a, split(b), {}, i === 0)) },
    { lv: 2, txt: "Trage auch die Sprünge ein.", cols: 2, items: [[50, 36], [20, 54]].map(([a, b]) => P2(a, split(b), { j: "bb" })) },
    { lv: 2, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DP(31, 52), DP(34, 50)] },
   ], more: "plus" },
 /* S. 9 */
 { t: "Plus am Rechenstrich",
   tip: { l: ["34 + 25: Erst + 20, dann + 5."], rs: RSP(34, [20, 5], { p: "ggg" }), eq: "34 + 25 = 59", r: ["Ich zerlege die 25 in 20 und 5."] },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[34, 25], [41, 36], [23, 54], [62, 17]].map(([a, b], i) => P2(a, split(b), {}, i === 0)) },
    { lv: 1, txt: "Trage auch die Sprünge ein.", cols: 2, items: [[15, 43], [56, 32]].map(([a, b]) => P2(a, split(b), { j: "bb" })) },
    { lv: 1, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DP(58, 30), DP(60, 23)] },
   ], more: "plus" },
 /* S. 10 */
 { t: "Plus am Rechenstrich", foot: "Erst die Zehner, dann die Einer springen.",
   tasks: [
    { lv: 2, txt: "Zeichne deinen Rechenweg selbst.", cols: 2, items: [[27, 61], [44, 44], [52, 36], [31, 25], [16, 72], [63, 24]].map(([a, b]) => DP(a, b)) },
    { lv: 2, txt: "Rechne. Stell dir den Rechenstrich vor.", cols: 3, items: L([[32, "+", 45], [24, "+", 53], [61, "+", 27], [46, "+", 32], [18, "+", 41], [55, "+", 33]]) },
    { lv: 1, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DP(60, 29), DP(37, 21)] },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[66, "+", 1], [68, "-", 1], [43, "-", 10]]) },
   ], more: "plus" },
 /* S. 11 */
 { t: "Minus am Rechenstrich",
   tip: { l: ["68 − 25: Erst − 20, dann − 5."], rs: RSM(68, [20, 5], { p: "ggg" }), eq: "68 − 25 = 43" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[68, 25], [97, 43], [75, 32], [86, 54]].map(([a, b], i) => M2(a, split(b), {}, i === 0)) },
    { lv: 2, txt: "Trage auch die Sprünge ein.", cols: 2, items: [[59, 17], [49, 26]].map(([a, b]) => M2(a, split(b), { j: "bb" })) },
    { lv: 1, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DM(41, 31), DM(72, 12)] },
   ], more: "minus" },
 /* S. 12 */
 { t: "Minus am Rechenstrich", foot: "Bei Minus rechts starten. Erst die Zehner, dann die Einer.",
   tasks: [
    { lv: 2, txt: "Zeichne deinen Rechenweg selbst.", cols: 2, items: [[88, 61], [77, 35], [94, 23], [66, 42], [58, 14], [79, 56]].map(([a, b]) => DM(a, b)) },
    { lv: 2, txt: "Rechne. Stell dir den Rechenstrich vor.", cols: 3, items: L([[76, "-", 34], [89, "-", 52], [67, "-", 25], [98, "-", 43], [57, "-", 21], [84, "-", 62]]) },
    { lv: 1, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DM(61, 50), DM(67, 40)] },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[57, "+", 2], [37, "+", 2], [83, "-", 1]]) },
   ], more: "minus" },
 /* S. 13 */
 { t: "Minus am Rechenstrich",
   tip: { l: ["70 − 36: Erst − 30, dann − 6."], rs: RSM(70, [30, 6], { p: "ggg" }), eq: "70 − 36 = 34" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[70, 36], [90, 45], [60, 23], [80, 57]].map(([a, b], i) => M2(a, split(b), {}, i === 0)) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [DM(100, 44), DM(50, 28)] },
    { lv: 1, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DM(57, 35), DM(79, 69)] },
   ], more: "minus" },
 /* S. 14 */
 { t: "Aufgaben ablesen",
   tasks: [
    { lv: 2, txt: "Welche Aufgabe ist es? Schreibe sie auf.", cols: 2, items: [ABP(40, [20, 4], true), ABP(35, [30, 2]), ABM(86, [40, 5]), ABM(70, [20, 7]), ABP(8, [2, 6]), ABM(14, [4, 3])] },
    { lv: 2, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DP(67, 21), DP(60, 18)] },
    { lv: 2, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [DM(69, 35), DM(84, 51)] },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[93, "-", 30], [16, "-", 5], [29, "-", 10]]) },
   ], more: "ablesen" },
 /* S. 15 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [P1(36, 5), M1(57, 30)] },
    { lv: 1, txt: "Zeichne deinen Rechenweg.", cols: 2, items: [DP(42, 35), DM(89, 46)] },
    { lv: 2, txt: "Welche Aufgabe ist es?", cols: 2, items: [ABP(50, [20, 3])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese Sprünge am Rechenstrich.", "Ich zeichne einen Sprung selbst.", "Ich rechne Plus am Rechenstrich: erst die Zehner, dann die Einer.", "Ich rechne Minus am Rechenstrich."] },
   ] },
];

/* Zufallsaufgaben ohne Überschreiten (ZE ± ZE) */
const PZE = () => { for (;;) { const a = rnd(11, 78), b = rnd(11, 88); if (a % 10 + b % 10 < 10 && a + b <= 99 && b % 10) return [a, b]; } };
const MORE = {
  eins: { cols: 2, n: 4, gen: () => { if (Math.random() < .5) { const a = rnd(11, 88), b = rnd(1, 9 - a % 10 || 1); return a % 10 + b < 10 ? P1(a, b) : P1(a - a % 10, b); } const a = rnd(12, 99), b = rnd(1, Math.max(1, a % 10)); return M1(a, b); } },
  zehn: { cols: 2, n: 4, gen: () => { const a = rnd(11, 69), b = 10 * rnd(1, 9 - Math.floor(a / 10)); return Math.random() < .5 ? P1(a, b) : M1(a + b, b); } },
  ablesen: { cols: 2, n: 4, gen: () => { const [a, b] = PZE(); return Math.random() < .5 ? ABP(a, split(b)) : ABM(a + b, split(b)); } },
  zw20p: { cols: 2, n: 4, gen: () => { const a = rnd(5, 9), b = rnd(11 - a, 9); return P2(a, toTen(a, b), { j: "bb" }); } },
  zw20m: { cols: 2, n: 4, gen: () => { const a = rnd(11, 17), b = rnd(a - 9 > a % 10 ? a - 9 : a % 10 + 1, 9); return M2(a, backTen(a, b), { j: "bb" }); } },
  plus: { cols: 2, n: 4, gen: () => { const [a, b] = PZE(); return DP(a, b); } },
  minus: { cols: 2, n: 4, gen: () => { const [a, b] = PZE(); return DM(a + b, b); } },
};
