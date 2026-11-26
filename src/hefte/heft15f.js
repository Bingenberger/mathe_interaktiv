/* Heft 15 F · Ergänzen und Unterschied (Förderheft, lila Eule)
   Quelle: Mathe2_Heft15F_Ergaenzen_und_Unterschied.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   PERL(oben, unten) = Perlenketten, Unterschied einkreisen · haus = Zahlenhaus „Immer bis zur Zahl oben“ */
const HEFT = {
  id: "heft15f", nr: "15 F", version: 1,
  title: "Ergänzen und Unterschied",
  sub: "Wie viel fehlt? Wie groß ist der Unterschied? · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Wie viel fehlt? Springe am Rechenstrich und zähle die Sprünge zusammen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Ergänzen bis zum Zehner → in Zehnerschritten → Zehner und Einer getrennt (Tabelle) → Rechenstrich mit vorgegebenen Bögen → mit Überschreiten über den Zehner (bis zum Zehner, Zehnersprung, Rest) → Vermindern in derselben Folge → Unterschied mit Perlen (erst bis 20, dann bis 50) → gemischte Übungen."],
    ["Typische Hürden", "Ergebnis statt Sprung wird notiert (23 + 56 statt 23 + 33): Frage „Wie viel fehlt?“ betonen und die Sprünge am Ende zusammenzählen. · Plus und minus werden verwechselt: Pfeilrichtung am Rechenstrich zeigen lassen. · Beim Unterschied wird eine der beiden Zahlen genannt: Perlen, die mehr sind, einkreisen und zählen. · Mit Überschreiten zuerst den Weg über den Zehner anbieten."],
    ["Interaktive Umsetzung", "Perlen einkreisen: eine Perle auf der längeren Kette antippen, dann sind alle Perlen bis dorthin eingekreist (ab dem Ende der kürzeren Kette)."],
  ],
};
const T0 = n => n - n % 10;
const EA = (a, o, b) => ({ e: [E(a, o, b, "ar")] });
const L = (list, o) => list.map(([a, b]) => ({ e: [E(a, o, b)] }));
const RP1 = (a, b, ex) => ({ ...RSP(a, [b], { p: "gg", j: ex ? "g" : "b" }), e: [E(a, "+", b, "ar")], ex });
const RM1 = (a, b, ex) => ({ ...RSM(a, [b], { p: "gg", j: ex ? "g" : "b" }), e: [E(a, "-", b, "ar")], ex });
const RP2 = (a, b, ex) => ({ ...RSP(a, [T0(b), b % 10], { p: ex ? "ggg" : "gbg", j: ex ? "gg" : "bb" }), e: [E(a, "+", b, "ar")], ex });
const RM2 = (a, b, ex) => ({ ...RSM(a, [T0(b), b % 10], { p: ex ? "ggg" : "gbg", j: ex ? "gg" : "bb" }), e: [E(a, "-", b, "ar")], ex });
const p3p = (a, b) => { const f = 10 - a % 10, r = b - f; return [f, T0(r), r % 10]; };
const p3m = (a, b) => { const f = a % 10, r = b - f; return [f, T0(r), r % 10]; };
const RP3 = (a, b, ex) => ({ ...RSP(a, p3p(a, b), { p: ex ? "gggg" : "gbbg", j: ex ? "ggg" : "bbb" }), e: [E(a, "+", b, "ar")], ex });
const RM3 = (a, b, ex) => ({ ...RSM(a, p3m(a, b), { p: ex ? "gggg" : "gbbg", j: ex ? "ggg" : "bbb" }), e: [E(a, "-", b, "ar")], ex });
const TAB = (rows, o) => ({ head: ["Aufgabe", "Zehner", "Einer", "zusammen"], ex: [0], rows: rows.map(([a, c]) => { const d = Math.abs(c - a); return [`${a} ${o === "+" ? "+" : "−"} ___ = ${c}`, `[${T0(d)}]`, `[${d % 10}]`, `[${d}]`]; }) });
const UNT = (a, b, ex) => ({ perl: PERL(a, b), e: [`Unterschied: [${Math.abs(a - b)}]`], ex, lab: `Perlen ${a} und ${b}` });
const UNTM = (a, b, ex) => ({ perl: PERL(a, b), e: [`[${Math.max(a, b)}] − [${Math.min(a, b)}] = [${Math.abs(a - b)}]`, `Unterschied: [${Math.abs(a - b)}]`], ex, small: true, lab: `Perlen ${a} und ${b}` });
const KART = (a, b, ex) => ({ html: `<span class="zk">${a}</span><span class="zk">${b}</span>`, e: [`[${Math.max(a, b)}] − [${Math.min(a, b)}] = [${Math.abs(a - b)}]`, `Unterschied: [${Math.abs(a - b)}]`], ex, small: true });
const HAUS = (top, rows) => ({ haus: { top: String(top), rows: rows.map(([a, o]) => `${a} ${o === "+" ? "+" : "−"} [${Math.abs(top - a)}]`) } });

const PAGES = [
 /* S. 2 */
 { t: "Ergänzen bis zum Zehner",
   tip: { l: ["Wie viel fehlt bis 40?"], rs: RSP(36, [4], { p: "gg" }), eq: "36 + 4 = 40", r: ["Es fehlen 4."] },
   tasks: [
    { lv: 1, txt: "Zehnerfreunde helfen.", cols: 3, items: [6, 3, 8, 2, 7, 5].map(a => EA(a, "+", 10 - a)) },
    { lv: 1, txt: "", cols: 3, items: [36, 53, 78, 22, 47, 61].map(a => EA(a, "+", 10 - a % 10)) },
    { lv: 1, txt: "", cols: 2, items: [[24, 6], [67, 3], [81, 9], [39, 1]].map(([a, b]) => RP1(a, b)) },
    { lv: 1, txt: "", cols: 2, items: [[52, 8], [18, 2]].map(([a, b]) => RP1(a, b)) },
   ], more: "zehner" },
 /* S. 3 */
 { t: "Ergänzen in Zehnerschritten",
   tip: { l: ["Von 34 bis 74: Die Einer bleiben gleich."], rs: RSP(34, [40], { p: "gg" }), eq: "34 + 40 = 74", r: ["4 Zehner mehr."] },
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[30, 40], [20, 30], [40, 50], [10, 50], [50, 30], [60, 10]].map(([a, b]) => EA(a, "+", b)) },
    { lv: 1, txt: "", cols: 2, items: [[34, 40], [52, 30], [17, 30], [26, 60]].map(([a, b], i) => RP1(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: [[13, 50], [45, 30], [28, 70], [61, 20], [37, 20], [54, 40]].map(([a, b]) => EA(a, "+", b)) },
    { lv: 1, txt: "", cols: 2, items: [[23, 40], [45, 50]].map(([a, b]) => RP1(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[18, 30], [36, 50], [52, 20], [27, 70], [64, 20], [41, 30]].map(([a, b]) => EA(a, "+", b)) },
   ], more: "zs" },
 /* S. 4 */
 { t: "Ergänzen mit Zehnern und Einern", foot: "Die Kinder vergleichen getrennt die Zehner und die Einer von Start und Ziel.",
   tip: { l: ["Von 23 bis 56: erst 3 Zehner, dann 3 Einer."], rs: RSP(23, [30, 3], { p: "ggg" }), eq: "23 + 33 = 56", r: ["Zusammen: 33"] },
   tasks: [
    { lv: 1, txt: "Wie viele Zehner? Wie viele Einer?", tables: [TAB([[23, 56], [41, 65], [12, 47], [34, 78], [51, 93], [26, 59]], "+")] },
    { lv: 1, txt: "", cols: 3, items: [[32, 37], [14, 43], [63, 25], [21, 53], [45, 52], [33, 33]].map(([a, b]) => EA(a, "+", b)) },
    { lv: 1, txt: "Wie viele Zehner? Wie viele Einer?", tables: [{ ...TAB([[22, 58], [35, 79], [14, 66], [43, 87]], "+"), ex: [] }] },
   ], more: "ze" },
 /* S. 5 */
 { t: "Ergänzen am Rechenstrich",
   tasks: [
    { lv: 1, txt: "Die Bögen sind da. Schreibe die Sprünge und Zahlen.", cols: 2, items: [[23, 33], [31, 44], [12, 36], [44, 23], [52, 37], [26, 33]].map(([a, b], i) => RP2(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 2, items: [[14, 44], [37, 32]].map(([a, b]) => RP2(a, b)) },
    { lv: 1, txt: "", cols: 2, items: [[21, 65], [53, 22]].map(([a, b]) => RP2(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[25, 43], [43, 36], [16, 41]].map(([a, b]) => EA(a, "+", b)) },
   ], more: "ze" },
 /* S. 6 */
 { t: "Ergänzen mit Überschreiten", foot: "Die Sprünge werden am Ende zusammengezählt: 1 + 50 + 2.",
   tip: { l: ["Erst bis zum Zehner,", "dann Zehnersprünge,", "dann der Rest."], rs: RSP(19, [1, 50, 2], { p: "gggg" }), eq: "19 + 53 = 72", r: ["1 + 50 + 2 = 53"] },
   tasks: [
    { lv: 1, txt: "Die Bögen sind da. Schreibe die Sprünge und Zahlen.", cols: 2, items: [[19, 53], [28, 26], [37, 26], [46, 35], [18, 27], [57, 35]].map(([a, b], i) => RP3(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 2, items: [[38, 36], [26, 26]].map(([a, b]) => RP3(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[47, 36], [19, 27], [58, 33]].map(([a, b]) => EA(a, "+", b)) },
   ], more: "ueber" },
 /* S. 7 */
 { t: "Vermindern",
   tip: { l: ["Von 46 zurück bis 40:"], rs: RSM(46, [6], { p: "gg" }), eq: "46 − 6 = 40", r: ["6 weniger."] },
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [46, 73, 58, 92, 31, 67].map(a => EA(a, "-", a % 10)) },
    { lv: 1, txt: "", cols: 3, items: [[70, 40], [90, 50], [60, 10], [76, 40], [88, 60], [53, 40]].map(([a, b]) => EA(a, "-", b)) },
    { lv: 1, txt: "", cols: 2, items: [[85, 40], [67, 40], [94, 30], [58, 40]].map(([a, b]) => RM1(a, b)) },
    { lv: 1, txt: "", cols: 2, items: [[73, 40], [96, 50]].map(([a, b]) => RM1(a, b)) },
   ], more: "verm" },
 /* S. 8 */
 { t: "Vermindern mit Zehnern und Einern",
   tip: { l: ["Von 66 bis 21: 4 Zehner und 5 Einer weniger."], rs: RSM(66, [40, 5], { p: "ggg" }), eq: "66 − 45 = 21", r: ["Zusammen: 45"] },
   tasks: [
    { lv: 1, txt: "Wie viele Zehner? Wie viele Einer?", tables: [TAB([[66, 21], [78, 35], [59, 14], [87, 42], [95, 63], [48, 26]], "-")] },
    { lv: 1, txt: "", cols: 2, items: [[78, 43], [59, 45], [87, 45], [68, 45]].map(([a, b]) => RM2(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[57, 34], [86, 45], [69, 34]].map(([a, b]) => EA(a, "-", b)) },
   ], more: "verm" },
 /* S. 9 */
 { t: "Vermindern mit Überschreiten",
   tip: { l: ["Erst zurück zum Zehner,", "dann Zehnersprünge,", "dann der Rest."], rs: RSM(53, [3, 30, 1], { p: "gggg" }), eq: "53 − 34 = 19", r: ["3 + 30 + 1 = 34"] },
   tasks: [
    { lv: 1, txt: "Die Bögen sind da. Schreibe die Sprünge und Zahlen.", cols: 2, items: [[53, 34], [64, 26], [72, 27], [41, 24], [83, 27], [92, 24]].map(([a, b], i) => RM3(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 2, items: [[71, 23], [65, 38]].map(([a, b]) => RM3(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[62, 24], [84, 35], [53, 27]].map(([a, b]) => EA(a, "-", b)) },
   ], more: "verm" },
 /* S. 10 */
 { t: "Unterschied", foot: "Die Perlen, die mehr sind, werden eingekreist. Das ist der Unterschied.",
   tip: { l: ["Die obere Kette hat 4 Perlen mehr.", "Der Unterschied ist 4."], vis: { perl: PERL(12, 8, "show") }, eq: "12 − 8 = 4" },
   tasks: [
    { lv: 1, txt: "Kreise die Perlen ein, die mehr sind: Tippe die letzte Perle an. Wie groß ist der Unterschied?", cols: 2, items: [[12, 8], [7, 13], [15, 9], [11, 18], [16, 10], [6, 14]].map(([a, b], i) => UNT(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 2, items: [[13, 9], [8, 17], [19, 12], [10, 15]].map(([a, b]) => UNT(a, b)) },
    { lv: 1, txt: "Rechne minus: große Zahl − kleine Zahl.", cols: 3, items: L([[14, 9], [16, 7], [20, 12], [19, 11], [18, 13], [15, 6]], "-") },
   ], more: "unt" },
 /* S. 11 */
 { t: "Unterschied",
   tasks: [
    { lv: 1, txt: "Wie groß ist der Unterschied? Kreise ein und rechne minus.", cols: 1, items: [[34, 26], [21, 38], [45, 30], [27, 42]].map(([a, b]) => UNTM(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[43, 38], [52, 47], [61, 75]].map(([a, b], i) => KART(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 1, items: [[31, 44], [48, 39]].map(([a, b]) => UNTM(a, b)) },
   ], more: "unt" },
 /* S. 12 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 1, txt: "Plus oder minus? Schau genau.", cols: 2, items: [[36, 4], [25, 30], [34, 34], [19, 33]].flatMap(([a, b]) => [EA(a, "+", b), EA(a + b, "-", b)]) },
    { lv: 1, txt: "Immer bis zur Zahl oben.", cols: 3, items: [HAUS(50, [[46, "+"], [30, "+"], [20, "+"], [43, "+"]]), HAUS(60, [[65, "-"], [70, "-"], [90, "-"], [68, "-"]]), HAUS(48, [[28, "+"], [18, "+"], [38, "+"], [45, "+"]])] },
    { lv: 1, txt: "Plus oder minus? Schau genau.", cols: 2, items: [[24, 6], [45, 30], [33, 34]].flatMap(([a, b]) => [EA(a, "+", b), EA(a + b, "-", b)]) },
    { lv: 1, txt: "Immer bis zur Zahl oben.", cols: 3, items: [HAUS(80, [[76, "+"], [50, "+"], [40, "+"], [72, "+"]]), HAUS(30, [[34, "-"], [50, "-"], [60, "-"], [37, "-"]])] },
   ], more: "mix" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [EA(47, "+", 3), EA(32, "+", 40), EA(24, "+", 33), EA(63, "-", 3), EA(85, "-", 40), EA(79, "-", 45)] },
    { lv: 1, txt: "", cols: 2, items: [RP3(28, 35), RM3(62, 25)] },
    { lv: 1, txt: "", cols: 1, items: [UNT(25, 18)] },
    { lv: 1, txt: "", cols: 3, items: [EA(56, "+", 4), EA(41, "+", 40), EA(93, "-", 40)] },
    { lv: 1, txt: "", cols: 2, items: [KART(38, 45)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich ergänze bis zum Zehner.", "Ich ergänze und vermindere in Zehnersprüngen.", "Ich rechne Ergänzen mit Zehnern und Einern.", "Ich finde den Unterschied."] },
   ] },
];

const MORE = {
  zehner: { cols: 3, gen: () => { let a; do a = rnd(11, 99); while (!(a % 10)); return EA(a, "+", 10 - a % 10); } },
  zs: { cols: 3, gen: () => { const a = rnd(11, 69), b = 10 * rnd(1, 9 - Math.floor(a / 10)); return EA(a, "+", b); } },
  ze: { cols: 3, gen: () => { for (;;) { const a = rnd(11, 70), b = rnd(11, 80); if (a % 10 + b % 10 < 10 && a + b < 100) return EA(a, "+", b); } } },
  ueber: { cols: 3, gen: () => { for (;;) { const a = rnd(11, 70), b = rnd(12, 70); if (a % 10 + b % 10 > 10 && a + b < 100 && a % 10) return EA(a, "+", b); } } },
  verm: { cols: 3, gen: () => { for (;;) { const a = rnd(30, 99), b = rnd(11, a - 5); if (a % 10) return EA(a, "-", b); } } },
  unt: { cols: 2, n: 4, gen: () => { const a = rnd(5, 20); let b; do b = rnd(5, 20); while (b === a); return UNT(a, b); } },
  mix: { cols: 2, gen: () => { const a = rnd(11, 60), b = rnd(5, 39); return Math.random() < .5 ? EA(a, "+", b) : EA(a + b, "-", b); } },
};
