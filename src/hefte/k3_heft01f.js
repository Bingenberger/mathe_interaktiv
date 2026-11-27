/* Klasse 3 · Heft 1 F · Wiederholung: Rechnen bis 100 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft01F_Wiederholung_Rechnen_bis_100_kleine_Schritte.pdf (+ Lösung).
   Seite i = Papierseite i+2. ZEB/ZEBL/ZEBX = Zehnerstangen und Einerwürfel; step: true = geführte Zwei-Schritt-Aufgabe */
const HEFT = {
  id: "k3heft01f", nr: "1 F", klasse: 3, version: 1,
  title: "Wiederholung: Rechnen bis 100",
  sub: "Einer, Zehner, über den Zehner, Rechenstrich · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst die Zehner, dann die Einer. Lege mit Zehnerstangen und Einerwürfeln.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Der Weg führt immer vom Material über das Bild und die Vorstellung zum Rechnen ohne Hilfe. Material bleibt jederzeit erlaubt. Lassen Sie die Kinder ihre Rechenwege laut beschreiben."],
    ["Aufbau", "Einer dazu/weg mit Material → Zehnerfreunde → plus und minus über den Zehner in zwei Schritten → Zehner dazu/weg → ZE ± ZE erst Zehner, dann Einer → Rechenstrich mit vorgegebenen Bögen → Ergänzen → Zahlenmauern."],
    ["Typische Hürden", "Beim Zehnerübergang wird gezählt statt zerlegt: Zehnerfreunde täglich wiederholen. · Zehner und Einer werden vermischt (45 + 30 = 48): mit Zehnerstangen und Einerwürfeln legen lassen. · Bei Minus wird in die falsche Richtung gesprungen: Pfeilrichtung am Rechenstrich zeigen lassen."],
    ["Interaktive Umsetzung", "Zehnerstangen und Einerwürfel: „+ Zehner“ / „+ Einer“ legt grüne Teile dazu; beim Wegnehmen werden Teile angetippt und durchgestrichen. Aufgaben in zwei Schritten und am Rechenstrich führen das Kind Lücke für Lücke in Rechenreihenfolge. Das Werkzeug „Material“ (Zehner und Einer legen) ist jederzeit verfügbar."],
  ],
};
const Tz = n => n - n % 10;
const L = (list, o, show) => list.map(([a, b]) => ({ e: [E(a, o, b, show)] }));
const LM = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const DAZU = (a, b, ex) => ({ zeb: b < 10 ? ZEBL(a, 0, b) : ZEBL(a, b / 10, 0), e: [E(a, "+", b)], ex, lab: `Lege ${a} + ${b}` });
const WEGN = (a, b, ex) => ({ zeb: b < 10 ? ZEBX(a, 0, b) : ZEBX(a, b / 10, 0), e: [E(a, "-", b)], ex, lab: `Streiche ${a} − ${b}` });
/** Zehnerübergang in zwei Schritten (STEP aus der Engine), geführt */
const UEB = (a, o, b, lvl, ex) => ({ e: STEP(a, o, b, lvl), step: true, small: true, ex, lab: `${a} ${M(o)} ${b} in Schritten` });
/** erst die Zehner, dann die Einer: lvl 1 = Zehnerzahl vorgegeben, 2 = alles offen */
const ZES = (a, o, b, lvl, ex) => { const T = Tz(b), U = b % 10, m = calc(a, o, T), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, lvl <= 1 ? `${a} ${M(o)} ${T} = [${m}]` : `${a} ${M(o)} [${T}] = [${m}]`, `[${m}] ${M(o)} [${U}] = [${r}]`], step: "ze", small: true, ex, lab: `${a} ${M(o)} ${b} in Schritten` }; };
/** Rechenstrich: erst Zehner, dann Einer; j = Maske der Sprünge links → rechts */
const RP = (a, b, j, ex) => ({ ...RSP(a, [Tz(b), b % 10], { j: j || "gg" }), e: [E(a, "+", b)], ex });
const RM = (a, b, j, ex) => ({ ...RSM(a, [Tz(b), b % 10], { j: j || "gg" }), e: [E(a, "-", b)], ex });
const ANW = (verb, x, y, w) => ({ e: [`${verb} ${x} ${verb === "Addiere" ? "und" : "von"} ${y}.`, `Die ${w} ist [${verb === "Addiere" ? x + y : y - x}].`], small: true, lab: `${verb} ${x} ${y}` });
const TAB = (o, top, left) => ({ head: [M(o), ...top.map(String)], ex: [], rows: left.map(l => [String(l), ...top.map(t => `[${calc(l, o, t)}]`)]) });
const REGEL = (q, ok) => ({ e: [q], choice: { q: "", opts: ["gleich", "um 10 größer", "um 1 größer"], ok, hint: "Vergleiche die Zahlen untereinander." }, small: true, lab: q });

const PAGES = [
 /* S. 2 */
 { t: "Einer dazu und weg",
   tip: { l: ["24 + 5: Ich lege 5 Einer dazu."], vis: { zeb: ZEB(24, 0, 5) }, eq: "24 + 5 = 29", r: ["Die Zehner bleiben gleich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege die Einer dazu und rechne.", cols: 2, items: [DAZU(32, 4, true), DAZU(51, 6), DAZU(43, 5), DAZU(64, 3)] },
    { lv: 1, txt: "Streiche die Einer weg und rechne.", cols: 2, items: [WEGN(29, 4), WEGN(58, 6)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [...L([[26, 3], [41, 7], [73, 5]], "+"), ...L([[87, 5]], "-")] },
    { lv: 1, txt: "", cols: 3, items: L([[65, 2], [21, 8], [43, 6], [33, 4], [34, 3], [71, 4], [83, 5], [72, 2], [63, 5]], "+") },
    { lv: 2, txt: "", cols: 3, items: L([[72, 5], [45, 3], [93, 3], [37, 2], [34, 5], [33, 2], [57, 2], [93, 6], [54, 4]], "+") },
   ], more: "einer" },
 /* S. 3 */
 { t: "Plus über den Zehner",
   tip: { l: ["Zehnerfreunde: 6 + 4 = 10"], eq: "26 + 4 = 30", r: ["Ich komme genau bis zum Zehner."] },
   tasks: [
    { lv: 1, txt: "Zehnerfreunde.", cols: 3, items: [6, 3, 8, 2, 7, 5, 1, 9, 4].map(a => ({ e: [`${a} + [${10 - a}] = 10`] })) },
    { lv: 1, txt: "Bis zum nächsten Zehner.", cols: 3, items: [26, 43, 68, 12, 57, 81, 34, 75, 91].map(a => ({ e: [`${a} + [${10 - a % 10}] = ${Tz(a) + 10}`] })) },
    { lv: 1, txt: "Erst bis zum Zehner, dann weiter.", cols: 3, items: [UEB(26, "+", 7, 1, true), UEB(38, "+", 5, 1), UEB(47, "+", 6, 1), UEB(55, "+", 8, 1), UEB(64, "+", 9, 1), UEB(19, "+", 4, 1)] },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 3, items: [UEB(73, "+", 8, 2), UEB(28, "+", 6, 2), UEB(36, "+", 7, 2)] },
   ], more: "plusU" },
 /* S. 4 */
 { t: "Minus über den Zehner",
   tip: { l: ["43 − 3 = 40"], eq: "43 − 5:<br>43 − 3 = 40<br>40 − 2 = 38", r: ["Erst zurück zum Zehner, dann weiter."] },
   tasks: [
    { lv: 1, txt: "Zurück zum Zehner.", cols: 3, items: [43, 67, 25, 81, 59, 36].map(a => ({ e: [`${a} − ${a % 10} = [${Tz(a)}]`] })) },
    { lv: 1, txt: "Erst zurück zum Zehner, dann weiter.", cols: 3, items: [UEB(43, "-", 5, 1, true), UEB(62, "-", 4, 1), UEB(35, "-", 7, 1), UEB(71, "-", 3, 1), UEB(54, "-", 8, 1), UEB(93, "-", 6, 1)] },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 3, items: [UEB(84, "-", 6, 2), UEB(22, "-", 5, 2), UEB(46, "-", 9, 2)] },
    { lv: 2, txt: "", cols: 3, items: [UEB(63, "-", 7, 2), UEB(31, "-", 4, 2), UEB(95, "-", 8, 2)] },
    { lv: 3, txt: "Rechne im Kopf.", cols: 3, items: L([[71, 6], [61, 3], [61, 5]], "-") },
   ], more: "minusU" },
 /* S. 5 */
 { t: "Zehner dazu und weg",
   tip: { l: ["34 + 20: 2 Zehner dazu."], vis: { zeb: ZEB(34, 2, 0) }, eq: "34 + 20 = 54", r: ["Die Einer bleiben gleich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege die Zehner dazu und rechne.", cols: 2, items: [DAZU(34, 20, true), DAZU(52, 30), DAZU(17, 40), DAZU(61, 20)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [...L([[25, 50], [43, 10]], "+"), ...L([[58, 30], [76, 20], [94, 40], [67, 50], [83, 10], [49, 20]], "-")] },
    { lv: 1, txt: "Streiche die Zehner weg und rechne.", cols: 2, items: [WEGN(72, 40), WEGN(88, 60)] },
    { lv: 2, txt: "Plus und minus gemischt.", cols: 3, items: LM([[45, "+", 30], [16, "+", 70], [31, "+", 50], [97, "-", 80], [56, "+", 30], [91, "-", 60], [28, "+", 60], [77, "-", 30], [42, "+", 50]]) },
    { lv: 3, txt: "Welche Zahl fehlt?", cols: 3, items: [...L([[34, 40], [17, 30], [45, 50]], "+", "ar"), ...L([[82, 50], [66, 20], [93, 60]], "-", "ar")] },
   ], more: "zehner" },
 /* S. 6 */
 { t: "Plus in Schritten",
   tip: { l: ["Erst die Zehner, dann die Einer."], eq: "45 + 32 = 77<br>45 + 30 = 75<br>75 + 2 = 77", r: ["Ich rechne in zwei Schritten."] },
   tasks: [
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [ZES(45, "+", 32, 1, true), ZES(23, "+", 41, 1), ZES(52, "+", 26, 1), ZES(36, "+", 43, 1), ZES(61, "+", 25, 1), ZES(14, "+", 53, 1)] },
    { lv: 2, txt: "Jetzt über den Zehner.", cols: 3, items: [ZES(38, "+", 25, 1), ZES(46, "+", 37, 1), ZES(27, "+", 44, 1)] },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 3, items: [ZES(55, "+", 28, 2), ZES(19, "+", 36, 2), ZES(64, "+", 27, 2)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[41, 27], [63, 33], [64, 14], [61, 35], [63, 34], [34, 11]], "+") },
   ], more: "plusS" },
 /* S. 7 */
 { t: "Minus in Schritten",
   tip: { l: ["Erst die Zehner weg, dann die Einer."], eq: "78 − 35 = 43<br>78 − 30 = 48<br>48 − 5 = 43", r: ["Ich rechne in zwei Schritten."] },
   tasks: [
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: [ZES(78, "-", 35, 1, true), ZES(96, "-", 43, 1), ZES(67, "-", 24, 1), ZES(89, "-", 52, 1), ZES(58, "-", 31, 1), ZES(75, "-", 42, 1)] },
    { lv: 2, txt: "Jetzt über den Zehner.", cols: 3, items: [ZES(63, "-", 28, 1), ZES(82, "-", 47, 1), ZES(51, "-", 16, 1)] },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 3, items: [ZES(74, "-", 38, 2), ZES(92, "-", 55, 2), ZES(45, "-", 19, 2)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[95, 11], [87, 42], [69, 55], [94, 42], [89, 54], [69, 56]], "-") },
   ], more: "minusS" },
 /* S. 8 */
 { t: "Am Rechenstrich", foot: "Bei Minus beginnt der Weg rechts.",
   tip: { l: ["Am Rechenstrich springe ich erst die Zehner, dann die Einer."], rs: RSP(45, [30, 3], { p: "ggg" }), eq: "45 + 33 = 78" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [RP(46, 23, "gg", true), RP(31, 47), RP(65, 24, "gb"), RM(58, 32), RM(77, 23), RM(89, 27, "bg")] },
    { lv: 2, txt: "Trage die Sprünge und die Zahlen ein.", cols: 2, items: [RP(36, 41, "bb"), RM(84, 52, "bb")] },
    { lv: 3, txt: "", cols: 2, items: [RP(25, 62, "bb"), RM(97, 45, "bb")] },
   ], more: "rs" },
 /* S. 9 */
 { t: "Ergänzen",
   tasks: [
    { lv: 1, txt: "Wie viel fehlt bis zum nächsten Zehner?", cols: 3, items: [34, 58, 71, 23, 86, 42].map(a => ({ e: [`${a} + [${10 - a % 10}] = ${Tz(a) + 10}`] })) },
    { lv: 1, txt: "Wie viel fehlt bis 100?", cols: 3, items: [90, 70, 40, 80, 30, 60].map(a => ({ e: [`${a} + [${100 - a}] = 100`] })) },
    { lv: 1, txt: "Welche Zehner fehlen?", cols: 3, items: L([[30, 20], [40, 50], [24, 10], [52, 20], [15, 30], [63, 30]], "+", "ar") },
    { lv: 2, txt: "Welche Zahl fehlt?", cols: 3, items: L([[23, 6], [41, 7], [62, 4], [35, 24], [51, 23], [12, 24]], "+", "ar") },
    { lv: 2, txt: "", cols: 3, items: L([[16, 62], [15, 52], [24, 11], [32, 54], [55, 41], [17, 81]], "+", "ar") },
    { lv: 3, txt: "Wie viel fehlt bis 100?", cols: 3, items: [50, 20, 10, 75, 45, 95].map(a => ({ e: [`${a} + [${100 - a}] = 100`] })) },
   ], more: "erg" },
 /* S. 10 */
 { t: "Zahlenmauern",
   tip: { l: ["Zwei Steine nebeneinander ergeben den Stein darüber."], eq: "<div class=\"mauer\"><div class=\"mr\"><span class=\"ms gv\">55</span></div><div class=\"mr\"><span class=\"ms gv\">30</span><span class=\"ms gv\">25</span></div><div class=\"mr\"><span class=\"ms gv\">10</span><span class=\"ms gv\">20</span><span class=\"ms gv\">5</span></div></div>", r: ["10 + 20 = 30"] },
   tasks: [
    { lv: 1, txt: "Rechne nach oben.", cols: 3, items: [MAUER([10, 20, 30], ["b", "bb", "ggg"]), MAUER([5, 10, 15], ["b", "bb", "ggg"]), MAUER([20, 20, 10], ["b", "bb", "ggg"])] },
    { lv: 1, txt: "", cols: 3, items: [MAUER([12, 13, 14], ["b", "bb", "ggg"]), MAUER([21, 6, 30], ["b", "bb", "ggg"]), MAUER([15, 24, 11], ["b", "bb", "ggg"])] },
    { lv: 2, txt: "Ein Stein unten fehlt.", cols: 3, items: [MAUER([14, 12, 23], ["g", "gb", "gbg"]), MAUER([11, 22, 31], ["g", "gb", "gbg"]), MAUER([16, 8, 25], ["g", "gb", "gbg"])] },
    { lv: 2, txt: "", cols: 3, items: [MAUER([13, 21, 14], ["b", "gg", "gbg"]), MAUER([30, 15, 25], ["b", "gg", "gbg"]), MAUER([12, 16, 21], ["b", "gg", "gbg"])] },
    { lv: 3, txt: "", cols: 3, items: [MAUER([22, 13, 31], ["b", "bb", "ggg"]), MAUER([14, 14, 14], ["b", "bb", "ggg"]), MAUER([10, 25, 30], ["b", "bb", "ggg"])] },
   ], more: "mauer" },
 /* S. 11 */
 { t: "Summe und Differenz",
   tip: { l: ["Addieren heißt plus rechnen. Das Ergebnis heißt Summe."], eq: "26 + 5 = 31 ← Summe<br>43 − 5 = 38 ← Differenz", r: ["Subtrahieren heißt minus rechnen. Das Ergebnis heißt Differenz."] },
   tasks: [
    { lv: 1, txt: "Plus oder minus? Tippe das Zeichen an.", cols: 3, items: [[24, "+", 5], [38, "−", 6], [51, "+", 7], [66, "−", 4], [73, "+", 2], [89, "−", 8]].map(([a, o, b]) => ({ e: [`${a} [${o}] ${b} = ${o === "+" ? a + b : a - b}`] })) },
    { lv: 1, txt: "Rechne.", cols: 2, items: [ANW("Addiere", 4, 23, "Summe"), ANW("Subtrahiere", 3, 58, "Differenz"), ANW("Addiere", 6, 31, "Summe"), ANW("Subtrahiere", 5, 49, "Differenz")] },
    { lv: 1, txt: "Summe oder Differenz? Tippe das richtige Wort an.", cols: 2, items: [["45 + 3 = 48", 0], ["67 − 5 = 62", 1], ["28 + 1 = 29", 0], ["99 − 9 = 90", 1]].map(([t, k]) => ({ e: [t], choice: { q: "", opts: ["Summe", "Differenz"], ok: k }, small: true, lab: t })) },
    { lv: 2, txt: "", cols: 2, items: [ANW("Addiere", 30, 41, "Summe"), ANW("Subtrahiere", 20, 85, "Differenz")] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[31, 2], [33, 4], [83, 3], [53, 6], [82, 3], [73, 5]], "+") },
   ], more: "einer" },
 /* S. 12 */
 { t: "Rechentabellen",
   tip: { l: ["So geht die Rechentabelle: Zahl links plus Zahl oben."], eq: "20 + 3 = 23" },
   tasks: [
    { lv: 1, txt: "Plustabellen.", tables: [TAB("+", [2, 5, 7], [20, 40, 60]), TAB("+", [3, 4, 5], [31, 52, 74])] },
    { lv: 1, txt: "Minustabellen.", tables: [TAB("-", [2, 4, 6], [49, 68, 87]), TAB("-", [10, 20, 30], [90, 70, 50])] },
    { lv: 2, txt: "Über den Zehner.", tables: [TAB("+", [5, 6, 7], [26, 37, 48]), TAB("-", [4, 5, 6], [52, 63, 74])] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[56, "+", 9], [57, "-", 8], [45, "-", 9], [42, "-", 5], [77, "+", 5], [54, "-", 8], [38, "+", 4], [87, "+", 8], [48, "+", 3]]) },
   ], more: "plusU" },
 /* S. 13 */
 { t: "Päckchen und Regeln",
   tip: { l: ["Schau genau: Was verändert sich?"], eq: "20 + 5 = 25<br>20 + 6 = 26<br>20 + 7 = 27", r: ["Die zweite Zahl wird um 1 größer. Das Ergebnis auch."] },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [{ e: [E(30, "+", 4), E(30, "+", 5), E(30, "+", 6)], small: true }, { e: [E(50, "+", 2), E(60, "+", 2), E(70, "+", 2)], small: true }, { e: [E(48, "-", 3), E(48, "-", 4), E(48, "-", 5)], small: true }] },
    { lv: 1, txt: "Setze fort.", cols: 3, items: [{ e: [10, 20, 30, 40].map(b => E(23, "+", b)), small: true }, { e: [41, 51, 61, 71].map(a => E(a, "+", 5)), small: true }, { e: [10, 20, 30, 40].map(b => E(90, "-", b)), small: true }] },
    { lv: 2, txt: "Schreibe die Regel für das erste Päckchen von Aufgabe 2.", cols: 1, items: [REGEL("Die erste Zahl wird immer …", 0), REGEL("Die zweite Zahl wird immer …", 1), REGEL("Das Ergebnis wird immer …", 1)] },
    { lv: 3, txt: "Setze fort.", cols: 2, items: [{ e: [18, 28, 38].map(b => E(36, "+", b)), small: true }, { e: [17, 27, 37].map(b => E(24, "+", b)), small: true }] },
   ], more: "paeck" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: LM([[42, "+", 6], [67, "-", 4], [35, "+", 30], [86, "-", 50]]) },
    { lv: 1, txt: "Erst bis zum Zehner, dann weiter.", cols: 2, items: [UEB(38, "+", 5, 2), UEB(62, "-", 4, 2)] },
    { lv: 1, txt: "Erst die Zehner, dann die Einer.", cols: 2, items: [ZES(34, "+", 25, 2), ZES(78, "-", 46, 2)] },
    { lv: 1, txt: "Zahlenmauer.", cols: 1, items: [MAUER([12, 15, 21], ["b", "bb", "ggg"])] },
    { lv: 1, txt: "Rechne.", cols: 3, items: LM([[26, "+", 4], [70, "-", 3], [54, "+", 32]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mit Einern und Zehnern.", "Ich rechne über den Zehner.", "Ich rechne in Schritten.", "Ich löse Zahlenmauern."] },
   ] },
];

const MORE = {
  einer: { cols: 3, gen: () => { const a = 10 * rnd(1, 8) + rnd(1, 8), e = a % 10; return Math.random() < .5 ? { e: [E(a, "+", rnd(1, 9 - e))] } : { e: [E(a, "-", rnd(1, e))] }; } },
  plusU: { cols: 3, n: 3, gen: () => { const a = rnd(11, 88), b = rnd(10 - a % 10 + 1, 9); return b > 9 || a % 10 === 0 ? { e: [E(a, "+", 5)] } : UEB(a, "+", b, 2); } },
  minusU: { cols: 3, n: 3, gen: () => { const a = rnd(21, 98), b = a % 10 + rnd(1, 9 - a % 10); return a % 10 === 0 || b > 9 ? { e: [E(a, "-", 5)] } : UEB(a, "-", b, 2); } },
  zehner: { cols: 3, gen: () => { const a = rnd(11, 59), b = 10 * rnd(1, 4); return { e: [E(a, Math.random() < .5 ? "+" : "-", b)] }; } },
  plusS: { cols: 3, n: 3, gen: () => { const a = rnd(11, 59), b = rnd(11, 99 - a); return ZES(a, "+", b, 2); } },
  minusS: { cols: 3, n: 3, gen: () => { const a = rnd(40, 99), b = rnd(11, a - 11); return b % 10 === 0 ? ZES(a, "-", b + 1, 2) : ZES(a, "-", b, 2); } },
  rs: { cols: 2, n: 2, gen: () => { const a = rnd(12, 55), b = 10 * rnd(1, 3) + rnd(1, 9); return Math.random() < .5 ? RP(a, b, "bb") : RM(a + b, b, "bb"); } },
  erg: { cols: 3, gen: () => { const a = rnd(11, 89); return { e: [`${a} + [${Tz(a) + 10 - a}] = ${Tz(a) + 10}`] }; } },
  mauer: { cols: 3, n: 3, gen: () => MAUER([rnd(5, 25), rnd(5, 25), rnd(5, 25)], ["b", "bb", "ggg"]) },
  paeck: { cols: 2, n: 2, gen: () => { const a = rnd(11, 50), b = rnd(1, 8); return { e: [0, 10, 20].map(d => E(a, "+", b + d)), small: true }; } },
};
