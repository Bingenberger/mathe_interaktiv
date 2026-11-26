/* Heft 12 F · Subtrahieren ohne Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe2_Heft12F_Subtrahieren_ohne_Ueberschreiten.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft12f", nr: "12 F", version: 1,
  title: "Subtrahieren ohne Überschreiten",
  sub: "Erst die Zehner weg, dann die Einer · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Zerlege die zweite Zahl. Erst die Zehner weg, dann die Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zehnerzahlen (kleine Aufgabe hilft) → nur Zehner weg → nur Einer weg → zweite Zahl zerlegen → Zahlenstrahl mit vorgegebenen Sprüngen → Sprungzahlen selbst finden → schrittweise mit Hilfe → ohne Hilfe → Rechenstrich (Sprünge vorgegeben, erster Sprung vorgegeben, selbst zeichnen) → Päckchen → gemischte Übungen."],
    ["Typische Hürden", "Zehner und Einer werden vermischt, z. B. 58 − 25 = 8: mit Zehnerstreifen und Plättchen legen und die Zerlegung der zweiten Zahl wiederholen. · Nach dem Zehnersprung werden die Einer vergessen: Die Kinder haken jeden Teilschritt ab. · Minus: Die Einer werden vertauscht gerechnet (5 − 8 statt 8 − 5). Am Zahlenstrahl klären, von welcher Zahl aus gesprungen wird."],
  ],
};
const T0 = n => n - n % 10;
const L = list => list.map(([a, b]) => ({ e: [E(a, "-", b)] }));
const KZ2 = (a, b) => ({ e: [E(a, "-", b), E(10 * a, "-", 10 * b)] });
const ZZ = n => `${n} = [${T0(n)}] + [${n % 10}]`;
const ZST = (a, b, ex) => { const z = T0(b), e = b % 10; return { e: [E(a, "-", b), `${a} − [${z}] = [${a - z}]`, `[${a - z}] − [${e}] = [${a - b}]`], small: true, ex }; };
const rng = (a, r) => { const hi = T0(a) + 10, lo = Math.min(hi - 30, T0(r)); return [Math.max(0, lo), hi]; };
const ZJ1 = (a, b, ex) => { const [lo, hi] = rng(a, a - b); return { ...ZS(lo, hi, [], { jumps: [[a, a - b, `=${b}`]] }), e: [E(a, "-", b)], ex }; };
const ZJ2 = (a, b, given, ex) => { const z = T0(b), e = b % 10, [lo, hi] = rng(a, a - b); return { ...ZS(lo, hi, [], { jumps: [[a, a - z, given ? `=${z}` : z], [a - z, a - b, given ? `=${e}` : e]], draw: !given }), ...ZST(a, b, ex) }; };
const split = b => b % 10 ? [T0(b), b % 10] : [b];
const RM = (a, b, o) => ({ ...RSM(a, split(b), o), e: [E(a, "-", b)] });
const DRAW = { j: "bb", draw: true };
const wie = (q, ok) => ({ choice: { q, opts: ["gleich", "um 10 größer", "um 10 kleiner"], ok, hint: "Vergleiche die Zahlen untereinander." } });
const PCK = (rows, nBlank) => ({ e: rows.map(([a, b], i) => i < rows.length - nBlank ? E(a, "-", b) : `[${a}] − [${b}] = [${a - b}]`), small: true });
const DET = (a, b, c) => ({ e: [`${a} − ${b} = ${c}`, `richtig ist: [${a - b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok: a - b === c ? 0 : 1, hint: "Rechne die Aufgabe selbst nach." } });

const PAGES = [
 /* S. 2 */
 { t: "Zehnerzahlen minus", foot: "Ein Zehnerstreifen ist ein Zehner. Mit Material legen lassen.",
   tip: { l: ["5 Zehner minus 2 Zehner"], vis: { str: STR(5, "gggxx") }, eq: "<div style='text-align:center'>5 − 2 = 3<br>50 − 20 = 30</div>", r: ["Das sind 3 Zehner."] },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[5, 2], [7, 3], [9, 4], [6, 5], [8, 6], [4, 1]].map(([a, b]) => KZ2(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[90, 30], [70, 50], [60, 40], [80, 20], [50, 50], [90, 70]]) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[8, 1], [2, 1], [6, 1], [5, 1], [6, 4], [4, 3]].map(([a, b]) => KZ2(a, b)) },
    { lv: 2, txt: "Welche Zehnerzahl fehlt?", cols: 3, items: [[60, 50], [50, 40], [60, 30], [80, 70], [50, 30], [60, 40]].map(([a, b]) => ({ e: [E(a, "-", b, "ar")] })) },
   ], more: "zz" },
 /* S. 3 */
 { t: "Zehner weg",
   tip: { l: ["Nur die Zehner ändern sich."], wide: true, zs: ZS(30, 60, [], { jumps: [[58, 38, "=20"]] }), eq: "58 − 20 = 38", r: ["Die Einer bleiben gleich."] },
   tasks: [
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[58, 20], [76, 30], [94, 40], [67, 20]].map(([a, b], i) => ZJ1(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[87, 40], [66, 30], [79, 60], [54, 20], [98, 50], [71, 20]]) },
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[83, 40], [83, 30]].map(([a, b]) => ZJ1(a, b)) },
   ], more: "zweg" },
 /* S. 4 */
 { t: "Einer weg",
   tip: { l: ["Jetzt ändern sich nur die Einer."], wide: true, zs: ZS(50, 80, [], { jumps: [[58, 53, "=5"]] }), eq: "58 − 5 = 53" },
   tasks: [
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[58, 5], [37, 4], [79, 6], [46, 3]].map(([a, b], i) => ZJ1(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[27, 4], [68, 7], [45, 3], [89, 6], [36, 5], [74, 2]]) },
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[38, 8], [47, 6]].map(([a, b]) => ZJ1(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[18, 6], [73, 2], [49, 3], [67, 3], [87, 4], [44, 4]]) },
   ], more: "eweg" },
 /* S. 5 */
 { t: "Zahlen zerlegen", foot: "Die zweite Zahl wird zerlegt. So entstehen die beiden Teilschritte.",
   tip: { l: ["Ich zerlege die 25:", "20 und 5."], eq: "25 = 20 + 5" },
   tasks: [
    { lv: 1, txt: "Zerlege in Zehner und Einer.", tables: [{ head: ["Zahl", "Zehner", "Einer"], ex: [0], rows: [25, 32, 41, 23, 54, 16, 35, 62, 14].map(n => [String(n), `[${T0(n)}]`, `[${n % 10}]`]) }] },
    { lv: 2, txt: "", cols: 3, items: [27, 43, 58, 36, 71, 19].map(n => ({ e: [ZZ(n)] })) },
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 3, items: [[10, 7], [80, 5], [20, 8], [80, 4], [30, 9], [60, 7]].map(([a, b]) => ({ e: [E(a, "+", b)] })) },
   ], more: "zerl" },
 /* S. 6 */
 { t: "Am Zahlenstrahl",
   tip: { l: ["Erst die Zehner,", "dann die Einer."], wide: true, zs: ZS(30, 60, [], { jumps: [[58, 38, "=20"], [38, 33, "=5"]] }), eq: "58 − 25 = 33" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Rechne.", cols: 2, items: [[58, 25], [37, 13], [37, 24], [58, 17]].map(([a, b], i) => ZJ2(a, b, true, i === 0)) },
    { lv: 2, txt: "", cols: 2, items: [[45, 14], [56, 25]].map(([a, b]) => ZJ2(a, b, true)) },
   ], more: "schritt" },
 /* S. 7 */
 { t: "Am Zahlenstrahl",
   tasks: [
    { lv: 1, txt: "Schreibe die Sprünge auf und rechne.", cols: 2, items: [[67, 22], [38, 13], [38, 23], [66, 13], [66, 25], [37, 23]].map(([a, b]) => ZJ2(a, b, false)) },
    { lv: 1, txt: "", cols: 3, items: L([[59, 13], [35, 23], [43, 32]]) },
   ], more: "schritt" },
 /* S. 8 */
 { t: "Schrittweise rechnen",
   merk: "Erst die Zehner weg, dann die Einer.",
   tasks: [
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[58, 25], [78, 13], [79, 24], [57, 32], [36, 25], [48, 32], [68, 34], [58, 34], [27, 15]].map(([a, b], i) => ZST(a, b, i === 0)) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[39, 26], [38, 15], [79, 35]].map(([a, b]) => ZST(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[68, 15], [47, 15], [28, 16]].map(([a, b]) => ZST(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[79, 34], [79, 22], [44, 32]]) },
   ], more: "schritt" },
 /* S. 9 */
 { t: "Schrittweise rechnen",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[77, 13], [77, 45], [88, 15], [68, 44], [78, 42], [38, 24]].map(([a, b]) => ZST(a, b)) },
    { lv: 2, txt: "Jetzt ohne Hilfe. Schreibe beide Schritte auf.", cols: 3, items: [[88, 26], [59, 44], [57, 26]].map(([a, b]) => ({ e: [E(a, "-", b), `[${a}] − [${T0(b)}] = [${a - T0(b)}]`, `[${a - T0(b)}] − [${b % 10}] = [${a - b}]`], small: true })) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[46, 34], [56, 23], [67, 13]].map(([a, b]) => ZST(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[35, 24], [35, 14], [76, 35]].map(([a, b]) => ZST(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[56, 32], [59, 28], [43, 22]]) },
   ], more: "schritt" },
 /* S. 10 */
 { t: "Am Rechenstrich",
   tip: { l: ["Am Rechenstrich zeichne ich nur die Zahlen, die ich brauche."], rs: RSM(58, [20, 5], { p: "ggg" }), eq: "58 − 25 = 33" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[77, 26], [44, 23], [49, 24], [46, 33], [79, 13], [38, 25]].map(([a, b]) => RM(a, b)) },
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[69, 35], [53, 32]].map(([a, b]) => RM(a, b)) },
   ], more: "rs" },
 /* S. 11 */
 { t: "Am Rechenstrich",
   tasks: [
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[77, 33], [47, 34], [69, 23], [49, 28]].map(([a, b]) => RM(a, b, { j: "bg" })) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [[79, 16], [63, 32]].map(([a, b]) => RM(a, b, DRAW)) },
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[85, 23], [58, 33]].map(([a, b]) => RM(a, b, { j: "bg" })) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [[24, 13], [29, 14]].map(([a, b]) => RM(a, b, DRAW)) },
   ], more: "rs" },
 /* S. 12 */
 { t: "Päckchen", foot: "Nur die zweite Zahl ändert sich um 10, darum ändert sich auch das Ergebnis um 10.",
   tip: { l: ["Schau genau:", "Was ändert sich?"], eq: "<div style='text-align:center'>89 − 14 = 75<br>89 − 24 = 65</div>" },
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 2, items: [PCK([[89, 14], [89, 24], [89, 34], [89, 44], [89, 54]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 0), wie("die zweite Zahl wird immer …", 1), wie("das Ergebnis wird immer …", 2)] },
    { lv: 2, txt: "Rechne und setze fort. Was ändert sich?", cols: 2, items: [PCK([[48, 16], [58, 16], [68, 16], [78, 16], [88, 16]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 1), { choice: { q: "die zweite Zahl bleibt …", opts: ["gleich", "um 10 größer"], ok: 0 } }, wie("das Ergebnis wird immer …", 1)] },
    { lv: 1, txt: "", cols: 3, items: L([[45, 34], [39, 24], [38, 26]]) },
   ], more: "pck" },
 /* S. 13 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[36, 23], [49, 18], [29, 17], [86, 15], [58, 16], [79, 45], [87, 46], [76, 13], [69, 26]]) },
    { lv: 1, txt: "Minustabelle", tables: [{ head: ["−", "12", "25", "34"], ex: [], rows: [[68, ["56", "[43]", "[34]"]], [79, ["[67]", "[54]", "[45]"]]].map(([a, r]) => [String(a), ...r]) }] },
    { lv: 1, txt: "Wie heißt das Kind? Rechne und schreibe den Buchstaben dazu.", cols: 1, items: [{ html: [[11, "T"], [41, "O"], [51, "O"], [52, "K"], [53, "T"], [61, "S"]].map(([n, b]) => `<span class="zk" style="width:auto;padding:0 6px;flex-direction:column;height:auto;font-size:15px">${n}<br>${b}</span>`).join(""), e: [[68, 17, "O"], [67, 14, "T"], [33, 22, "T"], [56, 15, "O"]].map(([a, b, c]) => `${a} − ${b} = [${a - b}] → [${c}]`), small: true, lab: "Wie heißt das Kind" }] },
    { lv: 1, txt: "Rechendetektiv: Ist das richtig? Tippe an. Schreibe das richtige Ergebnis auf.", cols: 2, items: [DET(38, 17, 31), DET(47, 13, 34), DET(59, 15, 44), DET(39, 25, 13)] },
    { lv: 1, txt: "", cols: 3, items: L([[48, 14], [68, 22], [78, 36], [46, 22], [55, 22], [39, 27]]) },
   ], more: "mix" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[60, 20], [40, 10], [50, 10]]) },
    { lv: 1, txt: "", cols: 3, items: L([[66, 20], [49, 10], [57, 10]]) },
    { lv: 2, txt: "", cols: 3, items: [[75, 22], [57, 22], [77, 35]].map(([a, b]) => ZST(a, b)) },
    { lv: 2, txt: "Zeichne deinen Rechenweg.", cols: 2, items: [RM(56, 22, DRAW)] },
    { lv: 1, txt: "", cols: 3, items: L([[59, 24], [59, 32], [57, 36]]) },
    { lv: 1, txt: "", cols: 3, items: L([[29, 13], [64, 33], [77, 22]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mit Zehnerzahlen minus.", "Ich zerlege eine Zahl in Zehner und Einer.", "Ich rechne erst die Zehner, dann die Einer.", "Ich rechne am Rechenstrich."] },
   ] },
];

const MZE = () => { for (;;) { const a = rnd(22, 99), b = rnd(11, 88); if (b % 10 <= a % 10 && b < a && b % 10 && a % 10) return [a, b]; } };
const MORE = {
  zz: { cols: 3, gen: () => { const a = rnd(2, 9), b = rnd(1, a); return Math.random() < .5 ? KZ2(a, b) : { e: [E(10 * a, "-", 10 * b, "ar")] }; } },
  zweg: { cols: 3, gen: () => { const a = rnd(21, 99), b = 10 * rnd(1, Math.floor(a / 10) - 1); return [E(a, "-", b)]; } },
  eweg: { cols: 3, gen: () => { let a; do a = rnd(12, 99); while (!(a % 10)); return [E(a, "-", rnd(1, a % 10))]; } },
  zerl: { cols: 3, gen: () => { const n = rnd(11, 99); return { e: [ZZ(n)] }; } },
  schritt: { cols: 3, gen: () => { const [a, b] = MZE(); return ZST(a, b); } },
  rs: { cols: 2, n: 4, gen: () => { const [a, b] = MZE(); return RM(a, b, DRAW); } },
  pck: { cols: 2, n: 2, gen: () => { const a = rnd(60, 99), b = rnd(11, 19); return PCK([0, 1, 2, 3].map(k => [a, b + 10 * k]).filter(([x, y]) => y < x), 1); } },
  mix: { cols: 3, gen: () => { const [a, b] = MZE(); return [E(a, "-", b)]; } },
};
