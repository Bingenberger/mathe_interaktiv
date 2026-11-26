/* Heft 11 F · Addieren ohne Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe2_Heft11F_Addieren_ohne_Ueberschreiten.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft11f", nr: "11 F", version: 1,
  title: "Addieren ohne Überschreiten",
  sub: "Erst die Zehner dazu, dann die Einer · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Zerlege die zweite Zahl. Erst die Zehner dazu, dann die Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zehnerzahlen (kleine Aufgabe hilft) → nur Zehner dazu → nur Einer dazu → zweite Zahl zerlegen → Zahlenstrahl mit vorgegebenen Sprüngen → Sprungzahlen selbst finden → schrittweise mit Hilfe → ohne Hilfe → Rechenstrich (Sprünge vorgegeben, erster Sprung vorgegeben, selbst zeichnen) → Päckchen → gemischte Übungen."],
    ["Typische Hürden", "Zehner und Einer werden vermischt, z. B. 34 + 23 = 64: mit Zehnerstreifen und Plättchen legen und die Zerlegung der zweiten Zahl wiederholen. · Nach dem Zehnersprung werden die Einer vergessen: Die Kinder haken jeden Teilschritt ab. · Die Kinder zählen in Einerschritten: den Zehnersprung am Zahlenstrahl zeigen lassen."],
  ],
};
const T0 = n => n - n % 10;
const L = list => list.map(([a, b]) => ({ e: [E(a, "+", b)] }));
const KZ2 = (a, b) => ({ e: [E(a, "+", b), E(10 * a, "+", 10 * b)] });
const ZZ = n => `${n} = [${T0(n)}] + [${n % 10}]`;
/** schrittweise: 34 + 23 = [57] · 34 + [20] = [54] · [54] + [3] = [57] */
const ZST = (a, b, ex) => { const z = T0(b), e = b % 10; return { e: [E(a, "+", b), `${a} + [${z}] = [${a + z}]`, `[${a + z}] + [${e}] = [${a + b}]`], small: true, ex }; };
const rng = (a, r) => { const lo = T0(a), hi = Math.max(lo + 30, T0(r) + 10); return [lo, hi]; };
const ZJ1 = (a, b, ex) => { const [lo, hi] = rng(a, a + b); return { ...ZS(lo, hi, [], { jumps: [[a, a + b, `=${b}`]] }), e: [E(a, "+", b)], ex }; };
const ZJ2 = (a, b, given, ex) => { const z = T0(b), e = b % 10, [lo, hi] = rng(a, a + b); return { ...ZS(lo, hi, [], { jumps: [[a, a + z, given ? `=${z}` : z], [a + z, a + b, given ? `=${e}` : e]], draw: !given }), ...ZST(a, b, ex) }; };
const split = b => b % 10 ? [T0(b), b % 10] : [b];
const RP = (a, b, o) => ({ ...RSP(a, split(b), o), e: [E(a, "+", b)] });
const DRAW = { j: "bb", draw: true };
const wie = (q, ok) => ({ choice: { q, opts: ["gleich", "um 10 größer", "um 1 größer"], ok, hint: "Vergleiche die Zahlen untereinander." } });
const PCK = (rows, nBlank) => ({ e: rows.map(([a, b], i) => i < rows.length - nBlank ? E(a, "+", b) : `[${a}] + [${b}] = [${a + b}]`), small: true });
const DET = (a, b, c) => ({ e: [`${a} + ${b} = ${c}`, `richtig ist: [${a + b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok: a + b === c ? 0 : 1, hint: "Rechne die Aufgabe selbst nach." } });

const PAGES = [
 /* S. 2 */
 { t: "Zehnerzahlen plus", foot: "Ein Zehnerstreifen ist ein Zehner. Mit Material legen lassen.",
   tip: { l: ["3 Zehner plus 2 Zehner"], vis: { str: STR(5, "ggguu") }, eq: "<div style='text-align:center'>3 + 2 = 5<br>30 + 20 = 50</div>", r: ["Das sind 5 Zehner."] },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[3, 2], [4, 3], [2, 5], [6, 2], [1, 7], [5, 4]].map(([a, b]) => KZ2(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[20, 30], [50, 30], [70, 20], [40, 40], [60, 30], [80, 10]]) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[2, 1], [4, 5], [6, 4], [4, 2], [4, 1], [1, 5]].map(([a, b]) => KZ2(a, b)) },
    { lv: 2, txt: "Welche Zehnerzahl fehlt?", cols: 3, items: [[40, 40], [50, 20], [50, 10], [20, 40], [60, 10], [20, 30]].map(([a, b]) => ({ e: [E(a, "+", b, "ar")] })) },
   ], more: "zz" },
 /* S. 3 */
 { t: "Zehner dazu",
   tip: { l: ["Nur die Zehner ändern sich."], wide: true, zs: ZS(30, 60, [], { jumps: [[34, 54, "=20"]] }), eq: "34 + 20 = 54", r: ["Die Einer bleiben gleich."] },
   tasks: [
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[34, 20], [52, 30], [17, 40], [63, 20]].map(([a, b], i) => ZJ1(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[37, 40], [46, 30], [19, 60], [54, 20], [28, 50], [71, 20]]) },
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[25, 10], [12, 30]].map(([a, b]) => ZJ1(a, b)) },
   ], more: "zdazu" },
 /* S. 4 */
 { t: "Einer dazu",
   tip: { l: ["Jetzt ändern sich nur die Einer."], wide: true, zs: ZS(50, 80, [], { jumps: [[54, 57, "=3"]] }), eq: "54 + 3 = 57" },
   tasks: [
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[54, 3], [31, 6], [72, 5], [43, 4]].map(([a, b], i) => ZJ1(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[23, 4], [61, 7], [45, 3], [82, 6], [34, 5], [71, 2]]) },
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[72, 7], [27, 2]].map(([a, b]) => ZJ1(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[45, 2], [42, 2], [45, 4], [46, 2], [25, 2], [56, 2]]) },
   ], more: "edazu" },
 /* S. 5 */
 { t: "Zahlen zerlegen", foot: "Die zweite Zahl wird zerlegt. So entstehen die beiden Teilschritte.",
   tip: { l: ["Ich zerlege die 23:", "20 und 3."], eq: "23 = 20 + 3" },
   tasks: [
    { lv: 1, txt: "Zerlege in Zehner und Einer.", tables: [{ head: ["Zahl", "Zehner", "Einer"], ex: [0], rows: [23, 31, 45, 17, 52, 26, 38, 64, 13].map(n => [String(n), `[${T0(n)}]`, `[${n % 10}]`]) }] },
    { lv: 2, txt: "", cols: 3, items: [27, 43, 58, 36, 71, 19].map(n => ({ e: [ZZ(n)] })) },
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 3, items: L([[30, 7], [20, 8], [70, 5], [50, 8], [40, 5], [30, 9]]) },
   ], more: "zerl" },
 /* S. 6 */
 { t: "Am Zahlenstrahl",
   tip: { l: ["Erst die Zehner,", "dann die Einer."], wide: true, zs: ZS(30, 60, [], { jumps: [[34, 54, "=20"], [54, 57, "=3"]] }), eq: "34 + 23 = 57" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Rechne.", cols: 2, items: [[34, 23], [13, 14], [33, 24], [42, 15]].map(([a, b], i) => ZJ2(a, b, true, i === 0)) },
    { lv: 2, txt: "", cols: 2, items: [[42, 23], [44, 22]].map(([a, b]) => ZJ2(a, b, true)) },
   ], more: "schritt" },
 /* S. 7 */
 { t: "Am Zahlenstrahl",
   tasks: [
    { lv: 1, txt: "Schreibe die Sprünge auf und rechne.", cols: 2, items: [[24, 23], [13, 15], [65, 22], [35, 13], [53, 22], [33, 25]].map(([a, b]) => ZJ2(a, b, false)) },
    { lv: 1, txt: "", cols: 3, items: L([[45, 34], [37, 32], [64, 34]]) },
   ], more: "schritt" },
 /* S. 8 */
 { t: "Schrittweise rechnen",
   merk: "Erst die Zehner dazu, dann die Einer.",
   tasks: [
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[34, 23], [22, 35], [32, 25], [53, 36], [74, 15], [43, 15], [36, 13], [52, 25], [35, 14]].map(([a, b], i) => ZST(a, b, i === 0)) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[52, 16], [65, 23], [62, 35]].map(([a, b]) => ZST(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[54, 34], [22, 22], [35, 34]].map(([a, b]) => ZST(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[73, 16], [72, 14], [32, 22]]) },
   ], more: "schritt" },
 /* S. 9 */
 { t: "Schrittweise rechnen",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[22, 24], [24, 14], [23, 36], [16, 22], [74, 24], [43, 36]].map(([a, b]) => ZST(a, b)) },
    { lv: 2, txt: "Jetzt ohne Hilfe. Schreibe beide Schritte auf.", cols: 3, items: [[55, 44], [32, 33], [34, 22]].map(([a, b]) => ({ e: [E(a, "+", b), `[${a}] + [${T0(b)}] = [${a + T0(b)}]`, `[${a + T0(b)}] + [${b % 10}] = [${a + b}]`], small: true })) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[42, 14], [33, 23], [22, 23]].map(([a, b]) => ZST(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[52, 24], [15, 13], [34, 15]].map(([a, b]) => ZST(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[45, 24], [32, 27], [64, 35]]) },
   ], more: "schritt" },
 /* S. 10 */
 { t: "Am Rechenstrich",
   tip: { l: ["Am Rechenstrich zeichne ich nur die Zahlen, die ich brauche."], rs: RSP(34, [20, 3], { p: "ggg" }), eq: "34 + 23 = 57" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[55, 22], [32, 17], [65, 34], [63, 13], [34, 34], [56, 22]].map(([a, b]) => RP(a, b)) },
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[24, 34], [53, 32]].map(([a, b]) => RP(a, b)) },
   ], more: "rs" },
 /* S. 11 */
 { t: "Am Rechenstrich",
   tasks: [
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[55, 13], [63, 14], [44, 23], [23, 23]].map(([a, b]) => RP(a, b, { j: "gb" })) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [[27, 32], [62, 14]].map(([a, b]) => RP(a, b, DRAW)) },
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[43, 16], [52, 26]].map(([a, b]) => RP(a, b, { j: "gb" })) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [[34, 33], [62, 13]].map(([a, b]) => RP(a, b, DRAW)) },
   ], more: "rs" },
 /* S. 12 */
 { t: "Päckchen", foot: "Nur die zweite Zahl ändert sich um 10, darum ändert sich auch das Ergebnis um 10.",
   tip: { l: ["Schau genau:", "Was ändert sich?"], eq: "<div style='text-align:center'>23 + 14 = 37<br>23 + 24 = 47</div>" },
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 2, items: [PCK([[23, 14], [23, 24], [23, 34], [23, 44], [23, 54]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 0), wie("die zweite Zahl wird immer …", 1), wie("das Ergebnis wird immer …", 1)] },
    { lv: 2, txt: "Rechne und setze fort. Was ändert sich?", cols: 2, items: [PCK([[33, 21], [43, 21], [53, 21], [63, 21], [73, 21]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 1), { choice: { q: "die zweite Zahl bleibt …", opts: ["gleich", "um 10 größer"], ok: 0 } }, wie("das Ergebnis wird immer …", 1)] },
    { lv: 1, txt: "", cols: 3, items: L([[23, 35], [36, 22], [25, 14]]) },
   ], more: "pck" },
 /* S. 13 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[45, 33], [33, 44], [24, 43], [44, 42], [53, 25], [53, 23], [83, 15], [22, 13], [13, 13]]) },
    { lv: 1, txt: "Plustabelle", tables: [{ head: ["+", "12", "24", "35"], ex: [], rows: [[31, ["43", "[55]", "[66]"]], [42, ["[54]", "[66]", "[77]"]]].map(([a, r]) => [String(a), ...r]) }] },
    { lv: 1, txt: "Wie heißt das Kind? Rechne und schreibe den Buchstaben dazu.", cols: 1, items: [{ html: [[37, "N"], [58, "K"], [59, "E"], [67, "A"], [87, "L"], [97, "S"]].map(([n, b]) => `<span class="zk" style="width:auto;padding:0 6px;flex-direction:column;height:auto;font-size:15px">${n}<br>${b}</span>`).join(""), e: [[64, 23, "L"], [37, 22, "E"], [14, 23, "N"], [42, 25, "A"]].map(([a, b, c]) => `${a} + ${b} = [${a + b}] → [${c}]`), small: true, lab: "Wie heißt das Kind" }] },
    { lv: 1, txt: "Rechendetektiv: Ist das richtig? Tippe an. Verbessere die falschen Aufgaben.", cols: 2, items: [DET(52, 33, 95), DET(27, 22, 49), DET(15, 23, 38), DET(74, 14, 87)] },
    { lv: 1, txt: "", cols: 3, items: L([[32, 14], [62, 32], [45, 13], [26, 33], [56, 23], [43, 34]]) },
   ], more: "mix" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[20, 20], [70, 20], [50, 10]]) },
    { lv: 1, txt: "", cols: 3, items: L([[25, 20], [74, 20], [55, 10]]) },
    { lv: 2, txt: "", cols: 3, items: [[22, 25], [52, 36], [66, 23]].map(([a, b]) => ZST(a, b)) },
    { lv: 2, txt: "Zeichne deinen Rechenweg.", cols: 2, items: [RP(13, 34, DRAW)] },
    { lv: 1, txt: "", cols: 3, items: L([[46, 32], [65, 33], [62, 24]]) },
    { lv: 1, txt: "", cols: 3, items: L([[42, 24], [42, 36], [14, 25]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mit Zehnerzahlen plus.", "Ich zerlege eine Zahl in Zehner und Einer.", "Ich rechne erst die Zehner, dann die Einer.", "Ich rechne am Rechenstrich."] },
   ] },
];

const PZE = () => { for (;;) { const a = rnd(11, 78), b = rnd(11, 88); if (a % 10 + b % 10 < 10 && a + b <= 99 && b % 10) return [a, b]; } };
const MORE = {
  zz: { cols: 3, gen: () => { const a = rnd(1, 8), b = rnd(1, 9 - a); return Math.random() < .5 ? KZ2(a, b) : { e: [E(10 * a, "+", 10 * b, "ar")] }; } },
  zdazu: { cols: 3, gen: () => { const a = rnd(11, 69), b = 10 * rnd(1, 9 - Math.floor(a / 10)); return [E(a, "+", b)]; } },
  edazu: { cols: 3, gen: () => { for (;;) { const a = rnd(11, 98), b = rnd(1, 8); if (a % 10 + b < 10) return [E(a, "+", b)]; } } },
  zerl: { cols: 3, gen: () => { const n = rnd(11, 99); return { e: [ZZ(n)] }; } },
  schritt: { cols: 3, gen: () => { const [a, b] = PZE(); return ZST(a, b); } },
  rs: { cols: 2, n: 4, gen: () => { const [a, b] = PZE(); return RP(a, b, DRAW); } },
  pck: { cols: 2, n: 2, gen: () => { const a = rnd(11, 40), b = rnd(11, 25); return PCK([0, 1, 2, 3].map(k => [a, b + 10 * k]), 1); } },
  mix: { cols: 3, gen: () => { const [a, b] = PZE(); return [E(a, "+", b)]; } },
};
