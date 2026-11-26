/* Heft 13 F · Addieren mit Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe2_Heft13F_Addieren_mit_Ueberschreiten.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft13f", nr: "13 F", version: 1,
  title: "Addieren mit Überschreiten",
  sub: "Erst die Zehner, dann bis zum Zehner, dann den Rest · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst die Zehner dazu. Dann bis zum Zehner. Dann den Rest.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zehnerzahlen (kleine Aufgabe hilft) → nur Zehner dazu → über den Zehner (ZE + E) → zweite Zahl zerlegen → Zahlenstrahl mit vorgegebenen Sprüngen → Sprungzahlen selbst finden → schrittweise mit Hilfe → drei Schritte, dann zwei Schritte → Rechenstrich (Sprünge vorgegeben, erster Sprung vorgegeben, selbst zeichnen) → Päckchen → gemischte Übungen."],
    ["Typische Hürden", "Zehner und Einer werden vermischt, z. B. 28 + 24 = 42: mit Zehnerstreifen und Plättchen legen und die Zerlegung der zweiten Zahl wiederholen. · Nach dem Zehnersprung werden die Einer vergessen: Die Kinder haken jeden Teilschritt ab. · Beim zweiten Schritt wird der Zehnerübergang nicht beachtet (38 + 6 = 34): Seite „Über den Zehner“ wiederholen. · Drei Schritte sind erlaubt, solange sie nötig sind."],
  ],
};
const T0 = n => n - n % 10;
const L = list => list.map(([a, b]) => ({ e: [E(a, "+", b)] }));
const KZ2 = (a, b) => ({ e: [E(a, "+", b), E(10 * a, "+", 10 * b)] });
const ZZ = n => `${n} = [${T0(n)}] + [${n % 10}]`;
const parts3 = (a, b) => { const z = T0(b), m = a + z, f = 10 - m % 10, r = b % 10 - f; return [z, f, r]; };
/** drei Schritte: Zehner, bis zum Zehner, Rest */
const D3 = (a, b, ex) => { const [z, f, r] = parts3(a, b), m = a + z; return { e: [E(a, "+", b), `${a} + [${z}] = [${m}]`, `[${m}] + [${f}] = [${m + f}]`, `[${m + f}] + [${r}] = [${a + b}]`], small: true, ex }; };
/** zwei Schritte (Profis): Zehner, dann Einer über den Zehner */
const D2 = (a, b, ex) => { const z = T0(b); return { e: [E(a, "+", b), `${a} + [${z}] = [${a + z}]`, `[${a + z}] + [${b % 10}] = [${a + b}]`], small: true, ex }; };
const rng = (a, r) => { const lo = T0(a), hi = Math.max(lo + 30, T0(r) + 10); return [lo, Math.min(100, hi)]; };
const ZJ1 = (a, b, ex) => { const [lo, hi] = rng(a, a + b); return { ...ZS(lo, hi, [], { jumps: [[a, a + b, `=${b}`]] }), e: [E(a, "+", b)], ex }; };
const ZJ3 = (a, b, given, ex) => { const [z, f, r] = parts3(a, b), m = a + z, [lo, hi] = rng(a, a + b), g = v => given ? `=${v}` : v;
  return { ...ZS(lo, hi, [], { jumps: [[a, m, g(z)], [m, m + f, g(f)], [m + f, a + b, g(r)]], draw: !given }), ...D3(a, b, ex) }; };
const RP3 = (a, b, o) => ({ ...RSP(a, parts3(a, b), o), e: [E(a, "+", b)] });
const RP2 = (a, b, o) => ({ ...RSP(a, [T0(b), b % 10], o), e: [E(a, "+", b)] });
const wie = (q, ok) => ({ choice: { q, opts: ["gleich", "um 10 größer", "um 1 größer"], ok, hint: "Vergleiche die Zahlen untereinander." } });
const PCK = (rows, nBlank) => ({ e: rows.map(([a, b], i) => i < rows.length - nBlank ? E(a, "+", b) : `[${a}] + [${b}] = [${a + b}]`), small: true });
const DET = (a, b, c) => ({ e: [`${a} + ${b} = ${c}`, `richtig ist: [${a + b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok: a + b === c ? 0 : 1, hint: "Rechne die Aufgabe selbst nach." } });
const card = l => l.map(([n, b]) => `<span class="zk" style="width:auto;padding:0 6px;flex-direction:column;height:auto;font-size:15px">${n}<br>${b}</span>`).join("");

const PAGES = [
 /* S. 2 */
 { t: "Zehnerzahlen plus", foot: "Ein Zehnerstreifen ist ein Zehner. Mit Material legen lassen.",
   tip: { l: ["3 Zehner plus 2 Zehner"], vis: { str: STR(5, "ggguu") }, eq: "<div style='text-align:center'>3 + 2 = 5<br>30 + 20 = 50</div>", r: ["Das sind 5 Zehner."] },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[3, 2], [4, 3], [2, 5], [6, 2], [1, 7], [5, 4]].map(([a, b]) => KZ2(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[20, 30], [50, 30], [70, 20], [40, 40], [60, 30], [80, 10]]) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[2, 6], [7, 1], [1, 9], [4, 4], [4, 1], [5, 2]].map(([a, b]) => KZ2(a, b)) },
    { lv: 2, txt: "Welche Zehnerzahl fehlt?", cols: 3, items: [[10, 70], [10, 90], [60, 40], [40, 50], [10, 30], [20, 10]].map(([a, b]) => ({ e: [E(a, "+", b, "ar")] })) },
   ], more: "zz" },
 /* S. 3 */
 { t: "Zehner dazu",
   tip: { l: ["Nur die Zehner ändern sich."], wide: true, zs: ZS(20, 50, [], { jumps: [[28, 48, "=20"]] }), eq: "28 + 20 = 48", r: ["Die Einer bleiben gleich."] },
   tasks: [
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[28, 20], [47, 30], [16, 40], [59, 20]].map(([a, b], i) => ZJ1(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[37, 40], [46, 30], [19, 60], [54, 20], [28, 50], [71, 20]]) },
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[23, 10], [39, 10]].map(([a, b]) => ZJ1(a, b)) },
   ], more: "zdazu" },
 /* S. 4 */
 { t: "Über den Zehner", foot: "Wiederholung aus Heft 8 F. Erst wenn das sicher ist, mit zweistelligen Zahlen weiterarbeiten.",
   tip: { l: ["Erst bis zum Zehner,", "dann weiter."], wide: true, zs: ZS(20, 50, [], { jumps: [[28, 30, "=2"], [30, 32, "=2"]] }), eq: "28 + 4 = 32" },
   tasks: [
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [[28, 4], [47, 6], [36, 8], [59, 3], [65, 7], [18, 5]].map(([a, b], i) => ({ e: STEP(a, "+", b, 1), small: true, ex: i === 0 })) },
    { lv: 1, txt: "", tables: [{ head: ["Aufgabe", "bis zum Zehner", "dann noch"], ex: [], rows: [[47, 6], [36, 8], [59, 3], [65, 7]].map(([a, b]) => [`${a} + ${b}`, `[${10 - a % 10}]`, `[${b - 10 + a % 10}]`]) }] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [[28, 3], [79, 3], [29, 7]].map(([a, b]) => ({ e: STEP(a, "+", b, 1), small: true })) },
   ], more: "ueber" },
 /* S. 5 */
 { t: "Zahlen zerlegen", foot: "Die zweite Zahl wird zerlegt. So entstehen die beiden Teilschritte.",
   tip: { l: ["Ich zerlege die 24:", "20 und 4."], eq: "24 = 20 + 4" },
   tasks: [
    { lv: 1, txt: "Zerlege in Zehner und Einer.", tables: [{ head: ["Zahl", "Zehner", "Einer"], ex: [0], rows: [24, 31, 45, 17, 52, 26, 38, 64, 13].map(n => [String(n), `[${T0(n)}]`, `[${n % 10}]`]) }] },
    { lv: 2, txt: "", cols: 3, items: [27, 43, 58, 36, 71, 19].map(n => ({ e: [ZZ(n)] })) },
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 3, items: L([[30, 3], [40, 8], [20, 5], [50, 7], [90, 3], [30, 5]]) },
   ], more: "zerl" },
 /* S. 6 */
 { t: "Am Zahlenstrahl",
   tip: { l: ["Erst die Zehner,", "dann bis zum Zehner,", "dann den Rest."], wide: true, zs: ZS(20, 60, [], { jumps: [[28, 48, "=20"], [48, 50, "=2"], [50, 52, "=2"]] }), eq: "28 + 24 = 52" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Rechne in drei Schritten.", cols: 2, items: [[28, 24], [69, 17], [47, 25], [37, 24]].map(([a, b], i) => ZJ3(a, b, true, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[75, 18], [67, 18], [27, 24]]) },
   ], more: "drei" },
 /* S. 7 */
 { t: "Am Zahlenstrahl",
   tasks: [
    { lv: 1, txt: "Schreibe die Sprünge auf und rechne.", cols: 2, items: [[39, 14], [58, 23], [26, 18], [69, 29], [69, 13], [44, 29]].map(([a, b]) => ZJ3(a, b, false)) },
   ], more: "drei" },
 /* S. 8 */
 { t: "Schrittweise rechnen",
   merk: "Erst die Zehner dazu. Dann bis zum Zehner. Dann den Rest.",
   tasks: [
    { lv: 1, txt: "Rechne in drei Schritten.", cols: 3, items: [[28, 24], [69, 27], [45, 19], [37, 29], [64, 28], [29, 32]].map(([a, b], i) => D3(a, b, i === 0)) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[18, 19], [18, 28], [57, 34]].map(([a, b]) => D3(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[18, 25], [65, 26], [46, 17]].map(([a, b]) => D3(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[27, 15], [39, 37], [35, 29]]) },
   ], more: "drei" },
 /* S. 9 */
 { t: "Schrittweise rechnen",
   tip: { l: ["Profis rechnen in zwei Schritten.", "Beim zweiten Schritt geht es über den Zehner."], eq: "<div style='text-align:center'>28 + 20 = 48<br>48 + 4 = 52</div>" },
   tasks: [
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: [[17, 16], [43, 28], [36, 26], [25, 48], [66, 18], [29, 24]].map(([a, b]) => D2(a, b)) },
    { lv: 1, txt: "Du darfst auch in drei Schritten rechnen.", cols: 3, items: [[59, 25], [66, 26], [34, 39]].map(([a, b]) => D3(a, b)) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[37, 18], [42, 39], [14, 19]].map(([a, b]) => D3(a, b)) },
   ], more: "zwei" },
 /* S. 10 */
 { t: "Am Rechenstrich",
   tip: { l: ["Am Rechenstrich zeichne ich nur die Zahlen, die ich brauche."], rs: RSP(28, [20, 2, 2], { p: "gggg" }), eq: "28 + 24 = 52" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[19, 25], [56, 37], [47, 34], [69, 28], [36, 15], [58, 37]].map(([a, b]) => RP3(a, b)) },
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[26, 25], [15, 36]].map(([a, b]) => RP3(a, b)) },
   ], more: "rs" },
 /* S. 11 */
 { t: "Am Rechenstrich",
   tasks: [
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[53, 38], [37, 34], [15, 38], [39, 29]].map(([a, b]) => RP3(a, b, { j: "gbb" })) },
    { lv: 2, txt: "Zeichne selbst. Profis springen in zwei Schritten.", cols: 2, items: [[29, 18], [57, 15]].map(([a, b]) => RP2(a, b, { j: "bb", draw: true })) },
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[28, 49], [28, 17]].map(([a, b]) => RP3(a, b, { j: "gbb" })) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [[37, 25], [34, 37]].map(([a, b]) => RP2(a, b, { j: "bb", draw: true })) },
   ], more: "rs" },
 /* S. 12 */
 { t: "Päckchen", foot: "Nur die zweite Zahl ändert sich um 10, darum ändert sich auch das Ergebnis um 10.",
   tip: { l: ["Schau genau:", "Was ändert sich?"], eq: "<div style='text-align:center'>26 + 15 = 41<br>26 + 25 = 51</div>" },
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 2, items: [PCK([[26, 15], [26, 25], [26, 35], [26, 45], [26, 55]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 0), wie("die zweite Zahl wird immer …", 1), wie("das Ergebnis wird immer …", 1)] },
    { lv: 2, txt: "Rechne und setze fort. Was ändert sich?", cols: 2, items: [PCK([[36, 18], [46, 18], [56, 18], [66, 18], [76, 18]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 1), { choice: { q: "die zweite Zahl bleibt …", opts: ["gleich", "um 10 größer"], ok: 0 } }, wie("das Ergebnis wird immer …", 1)] },
    { lv: 1, txt: "", cols: 3, items: L([[35, 26], [36, 18], [48, 36]]) },
   ], more: "pck" },
 /* S. 13 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[45, 18], [73, 19], [39, 35], [39, 28], [23, 48], [15, 37], [35, 46], [57, 27], [58, 16]]) },
    { lv: 1, txt: "Plustabelle", tables: [{ head: ["+", "14", "25", "36"], ex: [], rows: [[27, ["41", "[52]", "[63]"]], [38, ["[52]", "[63]", "[74]"]]].map(([a, r]) => [String(a), ...r]) }] },
    { lv: 1, txt: "Wie heißt das Kind? Rechne und schreibe den Buchstaben dazu.", cols: 1, items: [{ html: card([[52, "M"], [53, "I"], [62, "S"], [73, "K"], [74, "A"], [96, "X"]]), e: [[25, 27, "M"], [59, 15, "A"], [67, 29, "X"], [28, 25, "I"]].map(([a, b, c]) => `${a} + ${b} = [${a + b}] → [${c}]`), small: true, lab: "Wie heißt das Kind" }] },
    { lv: 1, txt: "Rechendetektiv: Ist das richtig? Tippe an. Schreibe das richtige Ergebnis auf.", cols: 2, items: [DET(27, 16, 53), DET(39, 24, 63), DET(27, 19, 46), DET(29, 25, 53)] },
    { lv: 1, txt: "", cols: 3, items: L([[38, 25], [48, 16], [19, 13], [48, 26], [18, 26], [48, 39]]) },
   ], more: "mix" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[20, 10], [20, 20], [10, 10]]) },
    { lv: 1, txt: "", cols: 3, items: L([[29, 10], [28, 20], [17, 10]]) },
    { lv: 2, txt: "", cols: 3, items: [[44, 28], [44, 39], [66, 27]].map(([a, b]) => D3(a, b)) },
    { lv: 2, txt: "Zeichne deinen Rechenweg.", cols: 2, items: [RP2(24, 27, { j: "bb", draw: true })] },
    { lv: 1, txt: "", cols: 3, items: L([[77, 16], [69, 26], [23, 18]]) },
    { lv: 1, txt: "", cols: 3, items: L([[68, 26], [29, 36], [18, 13]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mit Zehnerzahlen plus.", "Ich zerlege eine Zahl in Zehner und Einer.", "Ich rechne erst die Zehner, dann die Einer.", "Ich rechne am Rechenstrich."] },
   ] },
];

const PU = () => { for (;;) { const a = rnd(11, 78), b = rnd(12, 79); if (a % 10 + b % 10 > 10 && a + b <= 99 && a % 10 && b % 10) return [a, b]; } };
const MORE = {
  zz: { cols: 3, gen: () => { const a = rnd(1, 8), b = rnd(1, 9 - a); return KZ2(a, b); } },
  zdazu: { cols: 3, gen: () => { const a = rnd(11, 69), b = 10 * rnd(1, 9 - Math.floor(a / 10)); return [E(a, "+", b)]; } },
  ueber: { cols: 3, gen: () => { for (;;) { const a = rnd(12, 88), b = rnd(3, 9); if (a % 10 + b > 10 && a % 10) return { e: STEP(a, "+", b, 2), small: true }; } } },
  zerl: { cols: 3, gen: () => { const n = rnd(11, 99); return { e: [ZZ(n)] }; } },
  drei: { cols: 3, gen: () => { const [a, b] = PU(); return D3(a, b); } },
  zwei: { cols: 3, gen: () => { const [a, b] = PU(); return D2(a, b); } },
  rs: { cols: 2, n: 4, gen: () => { const [a, b] = PU(); return RP2(a, b, { j: "bb", draw: true }); } },
  pck: { cols: 2, n: 2, gen: () => { const a = rnd(16, 39), b = rnd(15, 19); return PCK([0, 1, 2, 3].map(k => [a, b + 10 * k]).filter(([x, y]) => x + y <= 99), 1); } },
  mix: { cols: 3, gen: () => { const [a, b] = PU(); return [E(a, "+", b)]; } },
};
