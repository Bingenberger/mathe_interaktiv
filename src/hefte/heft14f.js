/* Heft 14 F · Subtrahieren mit Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe2_Heft14F_Subtrahieren_mit_Ueberschreiten.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft14f", nr: "14 F", version: 1,
  title: "Subtrahieren mit Überschreiten",
  sub: "Erst die Zehner weg, dann zurück zum Zehner, dann den Rest · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst die Zehner weg. Dann zurück zum Zehner. Dann den Rest.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zehnerzahlen (kleine Aufgabe hilft) → nur Zehner weg → über den Zehner (ZE − E) → zweite Zahl zerlegen → Zahlenstrahl mit vorgegebenen Sprüngen → Sprungzahlen selbst finden → schrittweise mit Hilfe → drei Schritte, dann zwei Schritte → Rechenstrich (Sprünge vorgegeben, erster Sprung vorgegeben, selbst zeichnen) → Päckchen → gemischte Übungen."],
    ["Typische Hürden", "Zehner und Einer werden vermischt, z. B. 52 − 16 = 44: mit Zehnerstreifen und Plättchen legen und die Zerlegung der zweiten Zahl wiederholen. · Nach dem Zehnersprung werden die Einer vergessen: Die Kinder haken jeden Teilschritt ab. · Beim zweiten Schritt wird der Zehnerübergang nicht beachtet (42 − 6 = 44): Seite „Über den Zehner“ wiederholen. · Drei Schritte sind erlaubt, solange sie nötig sind."],
  ],
};
const T0 = n => n - n % 10;
const L = list => list.map(([a, b]) => ({ e: [E(a, "-", b)] }));
const KZ2 = (a, b) => ({ e: [E(a, "-", b), E(10 * a, "-", 10 * b)] });
const ZZ = n => `${n} = [${T0(n)}] + [${n % 10}]`;
const parts3 = (a, b) => { const z = T0(b), m = a - z, f = m % 10, r = b % 10 - f; return [z, f, r]; };
const D3 = (a, b, ex) => { const [z, f, r] = parts3(a, b), m = a - z; return { e: [E(a, "-", b), `${a} − [${z}] = [${m}]`, `[${m}] − [${f}] = [${m - f}]`, `[${m - f}] − [${r}] = [${a - b}]`], small: true, ex }; };
const D2 = (a, b, ex) => { const z = T0(b); return { e: [E(a, "-", b), `${a} − [${z}] = [${a - z}]`, `[${a - z}] − [${b % 10}] = [${a - b}]`], small: true, ex }; };
const rng = (a, r) => { const hi = T0(a) + 10, lo = Math.min(hi - 30, T0(r)); return [Math.max(0, lo), hi]; };
const ZJ1 = (a, b, ex) => { const [lo, hi] = rng(a, a - b); return { ...ZS(lo, hi, [], { jumps: [[a, a - b, `=${b}`]] }), e: [E(a, "-", b)], ex }; };
const ZJ3 = (a, b, given, ex) => { const [z, f, r] = parts3(a, b), m = a - z, [lo, hi] = rng(a, a - b), g = v => given ? `=${v}` : v;
  return { ...ZS(lo, hi, [], { jumps: [[a, m, g(z)], [m, m - f, g(f)], [m - f, a - b, g(r)]], draw: !given }), ...D3(a, b, ex) }; };
const RM3 = (a, b, o) => ({ ...RSM(a, parts3(a, b), o), e: [E(a, "-", b)] });
const RM2 = (a, b, o) => ({ ...RSM(a, [T0(b), b % 10], o), e: [E(a, "-", b)] });
const wie = (q, ok) => ({ choice: { q, opts: ["gleich", "um 10 größer", "um 10 kleiner"], ok, hint: "Vergleiche die Zahlen untereinander." } });
const PCK = (rows, nBlank) => ({ e: rows.map(([a, b], i) => i < rows.length - nBlank ? E(a, "-", b) : `[${a}] − [${b}] = [${a - b}]`), small: true });
const DET = (a, b, c) => ({ e: [`${a} − ${b} = ${c}`, `richtig ist: [${a - b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok: a - b === c ? 0 : 1, hint: "Rechne die Aufgabe selbst nach." } });
const card = l => l.map(([n, b]) => `<span class="zk" style="width:auto;padding:0 6px;flex-direction:column;height:auto;font-size:15px">${n}<br>${b}</span>`).join("");

const PAGES = [
 /* S. 2 */
 { t: "Zehnerzahlen minus", foot: "Ein Zehnerstreifen ist ein Zehner. Mit Material legen lassen.",
   tip: { l: ["5 Zehner minus 2 Zehner"], vis: { str: STR(5, "gggxx") }, eq: "<div style='text-align:center'>5 − 2 = 3<br>50 − 20 = 30</div>", r: ["Das sind 3 Zehner."] },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[5, 2], [7, 3], [9, 4], [6, 5], [8, 6], [4, 1]].map(([a, b]) => KZ2(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[90, 30], [70, 50], [60, 40], [80, 20], [50, 50], [90, 70]]) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[6, 4], [9, 6], [7, 3], [6, 3], [9, 4], [9, 2]].map(([a, b]) => KZ2(a, b)) },
    { lv: 2, txt: "Welche Zehnerzahl fehlt?", cols: 3, items: [[70, 10], [90, 30], [30, 10], [50, 30], [90, 60], [30, 20]].map(([a, b]) => ({ e: [E(a, "-", b, "ar")] })) },
   ], more: "zz" },
 /* S. 3 */
 { t: "Zehner weg",
   tip: { l: ["Nur die Zehner ändern sich."], wide: true, zs: ZS(40, 70, [], { jumps: [[52, 42, "=10"]] }), eq: "52 − 10 = 42", r: ["Die Einer bleiben gleich."] },
   tasks: [
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[52, 10], [73, 30], [94, 40], [61, 20]].map(([a, b], i) => ZJ1(a, b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[87, 40], [66, 30], [79, 60], [54, 20], [98, 50], [71, 20]]) },
    { lv: 1, txt: "Springe und rechne.", cols: 2, items: [[48, 10], [81, 50]].map(([a, b]) => ZJ1(a, b)) },
   ], more: "zweg" },
 /* S. 4 */
 { t: "Über den Zehner", foot: "Wiederholung aus Heft 8 F. Erst wenn das sicher ist, mit zweistelligen Zahlen weiterarbeiten.",
   tip: { l: ["Erst zurück zum Zehner,", "dann weiter."], wide: true, zs: ZS(40, 70, [], { jumps: [[52, 50, "=2"], [50, 46, "=4"]] }), eq: "52 − 6 = 46" },
   tasks: [
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [[52, 6], [73, 5], [41, 7], [64, 8], [35, 9], [82, 4]].map(([a, b], i) => ({ e: STEP(a, "-", b, 1), small: true, ex: i === 0 })) },
    { lv: 1, txt: "", tables: [{ head: ["Aufgabe", "zurück zum Zehner", "dann noch"], ex: [], rows: [[73, 5], [41, 7], [64, 8], [35, 9]].map(([a, b]) => [`${a} − ${b}`, `[${a % 10}]`, `[${b - a % 10}]`]) }] },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [[35, 7], [73, 5], [25, 6]].map(([a, b]) => ({ e: STEP(a, "-", b, 1), small: true })) },
   ], more: "ueber" },
 /* S. 5 */
 { t: "Zahlen zerlegen", foot: "Die zweite Zahl wird zerlegt. So entstehen die beiden Teilschritte.",
   tip: { l: ["Ich zerlege die 16:", "10 und 6."], eq: "16 = 10 + 6" },
   tasks: [
    { lv: 1, txt: "Zerlege in Zehner und Einer.", tables: [{ head: ["Zahl", "Zehner", "Einer"], ex: [0], rows: [16, 32, 41, 23, 54, 18, 35, 62, 14].map(n => [String(n), `[${T0(n)}]`, `[${n % 10}]`]) }] },
    { lv: 2, txt: "", cols: 3, items: [27, 43, 58, 36, 71, 19].map(n => ({ e: [ZZ(n)] })) },
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 3, items: [[30, 5], [70, 1], [90, 7], [50, 2], [70, 9], [40, 2]].map(([a, b]) => ({ e: [E(a, "+", b)] })) },
   ], more: "zerl" },
 /* S. 6 */
 { t: "Am Zahlenstrahl",
   tip: { l: ["Erst die Zehner,", "dann zurück zum Zehner,", "dann den Rest."], wide: true, zs: ZS(30, 60, [], { jumps: [[52, 42, "=10"], [42, 40, "=2"], [40, 36, "=4"]] }), eq: "52 − 16 = 36" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Rechne in drei Schritten.", cols: 2, items: [[52, 16], [63, 14], [64, 25], [43, 26]].map(([a, b], i) => ZJ3(a, b, true, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[72, 34], [41, 28], [67, 19]]) },
   ], more: "drei" },
 /* S. 7 */
 { t: "Am Zahlenstrahl",
   tasks: [
    { lv: 1, txt: "Schreibe die Sprünge auf und rechne.", cols: 2, items: [[33, 14], [43, 16], [61, 25], [35, 19], [62, 19], [56, 29]].map(([a, b]) => ZJ3(a, b, false)) },
   ], more: "drei" },
 /* S. 8 */
 { t: "Schrittweise rechnen",
   merk: "Erst die Zehner weg. Dann zurück zum Zehner. Dann den Rest.",
   tasks: [
    { lv: 1, txt: "Rechne in drei Schritten.", cols: 3, items: [[52, 16], [75, 18], [67, 18], [75, 29], [71, 39], [32, 14]].map(([a, b], i) => D3(a, b, i === 0)) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[63, 19], [56, 37], [41, 22]].map(([a, b]) => D3(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[61, 28], [55, 39], [55, 16]].map(([a, b]) => D3(a, b)) },
    { lv: 1, txt: "", cols: 3, items: L([[48, 29], [71, 38], [61, 39]]) },
   ], more: "drei" },
 /* S. 9 */
 { t: "Schrittweise rechnen",
   tip: { l: ["Profis rechnen in zwei Schritten.", "Beim zweiten Schritt geht es über den Zehner."], eq: "<div style='text-align:center'>52 − 10 = 42<br>42 − 6 = 36</div>" },
   tasks: [
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: [[86, 47], [43, 14], [73, 15], [82, 16], [65, 49], [81, 14]].map(([a, b]) => D2(a, b)) },
    { lv: 1, txt: "Du darfst auch in drei Schritten rechnen.", cols: 3, items: [[56, 27], [74, 27], [51, 14]].map(([a, b]) => D3(a, b)) },
    { lv: 1, txt: "Rechne schrittweise.", cols: 3, items: [[57, 39], [74, 35], [52, 36]].map(([a, b]) => D3(a, b)) },
   ], more: "zwei" },
 /* S. 10 */
 { t: "Am Rechenstrich",
   tip: { l: ["Am Rechenstrich zeichne ich nur die Zahlen, die ich brauche."], rs: RSM(52, [10, 2, 4], { p: "gggg" }), eq: "52 − 16 = 36" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[53, 37], [51, 27], [51, 29], [78, 19], [53, 35], [73, 36]].map(([a, b]) => RM3(a, b)) },
    { lv: 1, txt: "Die Sprünge sind da. Schreibe die Zahlen an den Strich.", cols: 2, items: [[41, 23], [71, 34]].map(([a, b]) => RM3(a, b)) },
   ], more: "rs" },
 /* S. 11 */
 { t: "Am Rechenstrich",
   tasks: [
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[72, 28], [81, 34], [55, 17], [81, 15]].map(([a, b]) => RM3(a, b, { j: "bbg" })) },
    { lv: 2, txt: "Zeichne selbst. Profis springen in zwei Schritten.", cols: 2, items: [[41, 26], [53, 16]].map(([a, b]) => RM2(a, b, { j: "bb", draw: true })) },
    { lv: 1, txt: "Der erste Sprung ist da.", cols: 2, items: [[72, 45], [63, 25]].map(([a, b]) => RM3(a, b, { j: "bbg" })) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [[81, 16], [67, 39]].map(([a, b]) => RM2(a, b, { j: "bb", draw: true })) },
   ], more: "rs" },
 /* S. 12 */
 { t: "Päckchen", foot: "Nur die zweite Zahl ändert sich um 10, darum ändert sich auch das Ergebnis um 10.",
   tip: { l: ["Schau genau:", "Was ändert sich?"], eq: "<div style='text-align:center'>93 − 15 = 78<br>93 − 25 = 68</div>" },
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 2, items: [PCK([[93, 15], [93, 25], [93, 35], [93, 45], [93, 55]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 0), wie("die zweite Zahl wird immer …", 1), wie("das Ergebnis wird immer …", 2)] },
    { lv: 2, txt: "Rechne und setze fort. Was ändert sich?", cols: 2, items: [PCK([[53, 36], [63, 36], [73, 36], [83, 36], [93, 36]], 2), { e: [] }, wie("Die erste Zahl wird immer …", 1), { choice: { q: "die zweite Zahl bleibt …", opts: ["gleich", "um 10 größer"], ok: 0 } }, wie("das Ergebnis wird immer …", 1)] },
    { lv: 1, txt: "", cols: 3, items: L([[55, 18], [65, 18], [62, 34]]) },
   ], more: "pck" },
 /* S. 13 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[44, 17], [58, 19], [37, 18], [52, 24], [73, 16], [52, 28], [51, 26], [82, 34], [71, 14]]) },
    { lv: 1, txt: "Minustabelle", tables: [{ head: ["−", "15", "26", "34"], ex: [], rows: [[62, ["47", "[36]", "[28]"]], [73, ["[58]", "[47]", "[39]"]]].map(([a, r]) => [String(a), ...r]) }] },
    { lv: 1, txt: "Wie heißt das Kind? Rechne und schreibe den Buchstaben dazu.", cols: 1, items: [{ html: card([[24, "R"], [25, "A"], [26, "O"], [28, "K"], [34, "E"], [39, "S"]]), e: [[41, 17, "R"], [55, 29, "O"], [53, 14, "S"], [44, 19, "A"]].map(([a, b, c]) => `${a} − ${b} = [${a - b}] → [${c}]`), small: true, lab: "Wie heißt das Kind" }] },
    { lv: 1, txt: "Rechendetektiv: Ist das richtig? Tippe an. Schreibe das richtige Ergebnis auf.", cols: 2, items: [DET(56, 28, 38), DET(54, 35, 19), DET(53, 36, 17), DET(61, 34, 26)] },
    { lv: 1, txt: "", cols: 3, items: L([[36, 18], [41, 29], [33, 17], [52, 17], [62, 18], [51, 36]]) },
   ], more: "mix" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[40, 10], [70, 20], [50, 10]]) },
    { lv: 1, txt: "", cols: 3, items: L([[41, 10], [76, 20], [53, 10]]) },
    { lv: 2, txt: "", cols: 3, items: [[65, 27], [51, 39], [73, 24]].map(([a, b]) => D3(a, b)) },
    { lv: 2, txt: "Zeichne deinen Rechenweg.", cols: 2, items: [RM2(66, 17, { j: "bb", draw: true })] },
    { lv: 1, txt: "", cols: 3, items: L([[33, 16], [43, 24], [54, 17]]) },
    { lv: 1, txt: "", cols: 3, items: L([[47, 28], [67, 28], [53, 24]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mit Zehnerzahlen minus.", "Ich zerlege eine Zahl in Zehner und Einer.", "Ich rechne erst die Zehner, dann die Einer.", "Ich rechne am Rechenstrich."] },
   ] },
];

const MU = () => { for (;;) { const a = rnd(21, 98), b = rnd(12, 79); if (a % 10 < b % 10 && a - b >= 1 && a % 10 && b % 10 && T0(b) < T0(a)) return [a, b]; } };
const MORE = {
  zz: { cols: 3, gen: () => { const a = rnd(2, 9), b = rnd(1, a); return KZ2(a, b); } },
  zweg: { cols: 3, gen: () => { const a = rnd(21, 99), b = 10 * rnd(1, Math.floor(a / 10) - 1); return [E(a, "-", b)]; } },
  ueber: { cols: 3, gen: () => { for (;;) { const a = rnd(21, 98), b = rnd(3, 9); if (a % 10 < b && a % 10) return { e: STEP(a, "-", b, 2), small: true }; } } },
  zerl: { cols: 3, gen: () => { const n = rnd(11, 99); return { e: [ZZ(n)] }; } },
  drei: { cols: 3, gen: () => { const [a, b] = MU(); return D3(a, b); } },
  zwei: { cols: 3, gen: () => { const [a, b] = MU(); return D2(a, b); } },
  rs: { cols: 2, n: 4, gen: () => { const [a, b] = MU(); return RM2(a, b, { j: "bb", draw: true }); } },
  pck: { cols: 2, n: 2, gen: () => { const a = rnd(71, 99), b = rnd(15, 19); return PCK([0, 1, 2, 3].map(k => [a, b + 10 * k]).filter(([x, y]) => y < x), 1); } },
  mix: { cols: 3, gen: () => { const [a, b] = MU(); return [E(a, "-", b)]; } },
};
