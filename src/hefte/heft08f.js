/* Heft 8 F · Rechnen mit Überschreiten (Förderheft, lila Eule)
   Quelle: Mathe2_Heft08F_Rechnen_mit_Ueberschreiten.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   ZS(..., {jumps: [[von, bis, Sprung]], draw}) = Zahlenstrahl mit Sprüngen · RSP/RSM(..., {tot}) = Rechenstrich mit Gesamtbogen */
const HEFT = {
  id: "heft8f", nr: "8 F", version: 1,
  title: "Rechnen mit Überschreiten",
  sub: "Erst bis zum Zehner, dann weiter · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst bis zum Zehner, dann weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zehnerfreunde → bis zum nächsten Zehner und zurück → passend zerlegen → Plus über den Zehner (Zahlenstrahl mit Teilschritt-Hilfe, ohne Hilfe, Rechenstrich, im Kopf) → dasselbe für Minus → kleine Aufgabe als Analogie → Ergänzen und Vermindern → gemischte Übungen."],
    ["Typische Hürden", "Falsche Zerlegung (38 + 5 als 38 + 3 + 2): Seite „… vorbereiten“ wiederholen und den Abstand zum Zehner zuerst bestimmen lassen. · Bei Minus wird „vom Zehner aus“ gerechnet (43 − 5 = 45): mit dem Zahlenstrahl klären, in welche Richtung gesprungen wird. · Plus und Minus gemischt erst üben, wenn beide einzeln sicher sind."],
    ["Interaktive Umsetzung", "„Springe“ und „Zeichne die Sprünge“: Die Bögen sind gestrichelt vorgezeichnet, der Startpunkt ist markiert; das Kind trägt die Sprungzahlen ein. „Welche Zerlegung hilft?“ wird angetippt."],
  ],
};
const T0 = n => n - n % 10;
const ZE1 = (a, o) => { const z = o === "+" ? T0(a) + 10 : T0(a), s0 = o === "+" ? T0(a) : T0(a) - 10;
  return { ...ZS(s0, s0 + 20, [], { jumps: [[a, z, Math.abs(z - a)]], draw: true }), e: [o === "+" ? `${a} + [${z - a}] = [${z}]` : `${a} − [${a - z}] = [${z}]`] }; };
const ZS2 = (a, o, b, lvl, ex) => { const f = o === "+" ? 10 - a % 10 : a % 10, mid = o === "+" ? a + f : a - f, r = calc(a, o, b), lo = Math.min(a, r), s0 = T0(lo);
  return { ...ZS(s0, s0 + 20, [], { jumps: [[a, mid, f], [mid, r, b - f]], draw: true }), e: STEP(a, o, b, lvl), ex }; };
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const STP = (list, o, lvl) => list.map(([a, b]) => ({ e: STEP(a, o, b, lvl), small: true }));
const ZF = l => l.map(a => ({ e: [E(a, "+", 10 - a, "ar")] }));
const BZ = l => l.map(a => ({ e: [E(a, "+", 10 - a % 10, "ar")] }));
const ZZ = l => l.map(a => ({ e: [E(a, "-", a % 10, "ar")] }));
const parts = (a, o, b) => { const f = o === "+" ? 10 - a % 10 : a % 10; return [f, b - f]; };
const RP = (a, b, o = {}, ex) => ({ ...RSP(a, parts(a, "+", b), o), e: [E(a, "+", b)], ex });
const RM = (a, b, o = {}, ex) => ({ ...RSM(a, parts(a, "-", b), o), e: [E(a, "-", b)], ex });
const DRW = { j: "bb", draw: true };
const ERG = (a, b) => ({ ...RSP(a, parts(a, "+", b), { p: "gbg", j: "bb", tot: b }), e: [E(a, "+", b, "ar")] });
const VER = (a, b) => ({ ...RSM(a, parts(a, "-", b), { p: "gbg", j: "bb", tot: b }), e: [E(a, "-", b, "ar")] });
const zer = (q, opts, ok) => ({ choice: { q, opts, ok, hint: "Wie viele fehlen bis zum Zehner? Bzw. wie viele Einer gehen zuerst weg?" } });

const PAGES = [
 /* S. 2 */
 { t: "Zehnerfreunde", foot: "Die Zerlegungen der 10 sind die Grundlage für alles in diesem Heft.",
   tip: { l: ["6 und 4 sind Zehnerfreunde."], eq: "<div style='text-align:center'>6 + 4 = 10<br>36 + 4 = 40</div>", r: ["Also: 36 + 4 = 40."] },
   tasks: [
    { lv: 1, txt: "Zehnerfreunde", cols: 3, items: ZF([7, 3, 8, 1, 6, 9, 4, 2, 5]) },
    { lv: 1, txt: "Die Zehnerfreunde helfen.", cols: 3, items: [[37, 3], [52, 8], [64, 6], [28, 2], [81, 9], [45, 5]].map(([a, b]) => ({ e: [E(a % 10, "+", b), E(a, "+", b)] })) },
    { lv: 1, txt: "Zehnerfreunde", cols: 3, items: ZF([8, 5, 3, 7, 9, 1]) },
    { lv: 1, txt: "Ergänze bis zum nächsten Zehner.", cols: 3, items: BZ([25, 15, 55, 69, 42]) },
   ], more: "zf" },
 /* S. 3 */
 { t: "Bis zum nächsten Zehner",
   tip: { l: ["Bis zum nächsten Zehner fehlen 4."], zs: ZS(40, 60, [], { jumps: [[46, 50, "=4"]] }), eq: "46 + 4 = 50" },
   tasks: [
    { lv: 1, txt: "Springe bis zum nächsten Zehner. Der Punkt zeigt, wo du startest.", cols: 2, items: [23, 57, 34, 68, 81, 15].map(a => ZE1(a, "+")) },
    { lv: 1, txt: "", cols: 3, items: BZ([42, 77, 19, 63, 86, 34]) },
    { lv: 1, txt: "Zehnerfreunde", cols: 3, items: ZF([2, 1, 7, 3, 6, 8]) },
   ], more: "bz" },
 /* S. 4 */
 { t: "Zurück zum Zehner",
   tip: { l: ["Zurück zum Zehner: die 3 Einer weg."], zs: ZS(40, 60, [], { jumps: [[53, 50, "=3"]] }), eq: "53 − 3 = 50" },
   tasks: [
    { lv: 1, txt: "Springe zurück zum Zehner.", cols: 2, items: [34, 72, 58, 46, 91, 67].map(a => ZE1(a, "-")) },
    { lv: 1, txt: "", cols: 3, items: ZZ([25, 63, 88, 41, 99, 17]) },
    { lv: 1, txt: "Zurück bis zum Zehner.", cols: 3, items: ZZ([31, 66, 67, 85, 17, 44]) },
   ], more: "zz" },
 /* S. 5 */
 { t: "Plus über den Zehner vorbereiten",
   tip: { l: ["38 + 5: Bis zum Zehner fehlen 2.", "Also zerlege ich die 5 in 2 und 3."], eq: "<div style='text-align:center'>38 + 5<br>5 = 2 + 3</div>" },
   tasks: [
    { lv: 1, txt: "Wie zerlegst du?", tables: [{ head: ["Aufgabe", "bis zum Zehner", "dann noch"], ex: [0], rows: [[38, 5], [47, 6], [59, 4], [26, 7], [65, 8], [77, 5], [18, 6]].map(([a, b]) => [`${a} + ${b}`, `[${10 - a % 10}]`, `[${b - 10 + a % 10}]`]) }] },
    { lv: 1, txt: "Welche Zerlegung hilft? Tippe sie an.", cols: 1, items: [zer("47 + 5", ["5 = 1 + 4", "5 = 2 + 3", "5 = 3 + 2"], 2), zer("68 + 4", ["4 = 1 + 3", "4 = 2 + 2", "4 = 3 + 1"], 1), zer("29 + 7", ["7 = 1 + 6", "7 = 2 + 5", "7 = 3 + 4"], 0)] },
    { lv: 1, txt: "Ergänze bis zum nächsten Zehner.", cols: 3, items: BZ([36, 97, 75, 17, 73]) },
    { lv: 1, txt: "Rechne. Denke an die Zerlegung.", cols: 3, items: L([[34, "+", 9], [67, "+", 6], [43, "+", 8]]) },
   ], more: "plus" },
 /* S. 6 */
 { t: "Plus über den Zehner",
   tip: { l: ["Erst bis zum Zehner: 38 + 2 = 40."], wide: true, zs: ZS(30, 50, [], { jumps: [[38, 40, "=2"], [40, 43, "=3"]] }), eq: "38 + 5 = 43", r: ["Dann weiter: 40 + 3 = 43."] },
   tasks: [
    { lv: 1, txt: "Zeichne die Sprünge und rechne in zwei Schritten.", cols: 2, items: [[38, 5], [27, 6], [46, 7], [59, 4]].map(([a, b], i) => ZS2(a, "+", b, 1, i === 0)) },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[74, 7], [28, 6], [35, 8]], "+", 1) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[81, "+", 2], [69, "+", 30], [57, "+", 2]]) },
   ], more: "plus" },
 /* S. 7 */
 { t: "Plus über den Zehner",
   tasks: [
    { lv: 1, txt: "Zeichne die Sprünge und rechne in zwei Schritten.", cols: 2, items: [[35, 8], [68, 5], [77, 6], [19, 4]].map(([a, b]) => ZS2(a, "+", b, 1)) },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 2, items: [[48, 9], [86, 7]].map(([a, b]) => ZS2(a, "+", b, 2)) },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[43, 9], [66, 8], [58, 7]], "+", 1) },
   ], more: "plus" },
 /* S. 8 */
 { t: "Plus am Rechenstrich",
   tip: { l: ["Am Rechenstrich genauso: erst bis zum Zehner, dann weiter."], rs: RSP(57, [3, 5], { p: "ggg" }), eq: "57 + 8 = 65" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[57, 8], [34, 9], [66, 7], [29, 5]].map(([a, b], i) => RP(a, b, {}, i === 0)) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [RP(48, 6, DRW), RP(75, 8, DRW)] },
    { lv: 1, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [RP(38, 6, DRW), RP(38, 9, DRW)] },
   ], more: "rsp" },
 /* S. 9 */
 { t: "Plus über den Zehner im Kopf",
   merk: "Stell dir den Zahlenstrahl vor: Erst bis zum Zehner, dann weiter.",
   tasks: [
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[85, 8], [56, 7], [39, 3], [64, 9], [17, 6], [73, 8]], "+", 2) },
    { lv: 2, txt: "", cols: 3, items: L([[28, "+", 5], [46, "+", 6], [59, "+", 8], [37, "+", 4], [68, "+", 7], [15, "+", 9], [77, "+", 6], [49, "+", 3], [86, "+", 5]]) },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[58, 9], [19, 9], [34, 9]], "+", 1) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[15, "+", 8], [25, "+", 8], [47, "+", 7], [38, "+", 8], [68, "+", 8], [83, "+", 9]]) },
   ], more: "plus" },
 /* S. 10 */
 { t: "Minus über den Zehner vorbereiten",
   tip: { l: ["43 − 5: Erst die 3 Einer weg.", "Also zerlege ich die 5 in 3 und 2."], eq: "<div style='text-align:center'>43 − 5<br>5 = 3 + 2</div>" },
   tasks: [
    { lv: 1, txt: "Wie zerlegst du?", tables: [{ head: ["Aufgabe", "zurück zum Zehner", "dann noch"], ex: [0], rows: [[43, 5], [52, 6], [71, 4], [34, 7], [65, 8], [86, 9], [23, 5]].map(([a, b]) => [`${a} − ${b}`, `[${a % 10}]`, `[${b - a % 10}]`]) }] },
    { lv: 1, txt: "Welche Zerlegung hilft? Tippe sie an.", cols: 1, items: [zer("62 − 5", ["5 = 1 + 4", "5 = 2 + 3", "5 = 3 + 2"], 1), zer("44 − 7", ["7 = 1 + 6", "7 = 2 + 5", "7 = 4 + 3"], 2), zer("91 − 3", ["3 = 1 + 2", "3 = 2 + 1"], 0)] },
    { lv: 1, txt: "Zurück bis zum Zehner.", cols: 3, items: ZZ([24, 78, 27, 43, 56, 49]) },
    { lv: 1, txt: "Rechne. Denke an die Zerlegung.", cols: 3, items: L([[97, "-", 8], [77, "-", 8], [55, "-", 8]]) },
   ], more: "minus" },
 /* S. 11 */
 { t: "Minus über den Zehner",
   tip: { l: ["Erst zurück zum Zehner: 43 − 3 = 40."], wide: true, zs: ZS(30, 50, [], { jumps: [[43, 40, "=3"], [40, 38, "=2"]] }), eq: "43 − 5 = 38", r: ["Dann weiter: 40 − 2 = 38."] },
   tasks: [
    { lv: 1, txt: "Zeichne die Sprünge und rechne in zwei Schritten.", cols: 2, items: [[43, 5], [32, 6], [54, 7], [71, 4]].map(([a, b], i) => ZS2(a, "-", b, 1, i === 0)) },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[23, 5], [63, 9], [32, 8]], "-", 1) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[33, "-", 10], [88, "+", 8], [65, "+", 7]]) },
   ], more: "minus" },
 /* S. 12 */
 { t: "Minus über den Zehner",
   tasks: [
    { lv: 1, txt: "Zeichne die Sprünge und rechne in zwei Schritten.", cols: 2, items: [[63, 8], [25, 7], [83, 6], [42, 9]].map(([a, b]) => ZS2(a, "-", b, 1)) },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 2, items: [[61, 3], [94, 8]].map(([a, b]) => ZS2(a, "-", b, 2)) },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[54, 6], [55, 7], [83, 9]], "-", 1) },
   ], more: "minus" },
 /* S. 13 */
 { t: "Minus am Rechenstrich",
   tip: { l: ["Am Rechenstrich: rechts starten, erst zurück zum Zehner."], rs: RSM(52, [2, 5], { p: "ggg" }), eq: "52 − 7 = 45" },
   tasks: [
    { lv: 1, txt: "Trage die Zahlen ein.", cols: 2, items: [[52, 7], [74, 6], [31, 5], [85, 9]].map(([a, b], i) => RM(a, b, {}, i === 0)) },
    { lv: 2, txt: "Zeichne selbst.", cols: 2, items: [RM(63, 8, DRW), RM(46, 9, DRW)] },
    { lv: 1, txt: "Zeichne deinen Rechenweg am Rechenstrich.", cols: 2, items: [RM(81, 5, DRW), RM(27, 8, DRW)] },
   ], more: "rsm" },
 /* S. 14 */
 { t: "Minus über den Zehner im Kopf",
   merk: "Stell dir den Zahlenstrahl vor: Erst zurück zum Zehner, dann weiter.",
   tasks: [
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[56, 9], [72, 4], [31, 6], [85, 7], [44, 8], [93, 5]], "-", 2) },
    { lv: 2, txt: "", cols: 3, items: L([[52, "-", 6], [81, "-", 3], [34, "-", 9], [66, "-", 8], [23, "-", 5], [75, "-", 7], [91, "-", 4], [47, "-", 9], [62, "-", 5]]) },
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[45, 9], [86, 8], [72, 8]], "-", 1) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[71, "-", 5], [71, "-", 8], [65, "-", 7], [64, "-", 8], [92, "-", 6], [92, "-", 9]]) },
   ], more: "minus" },
 /* S. 15 */
 { t: "Die kleine Aufgabe hilft",
   tip: { l: ["8 + 5 = 13. Das hilft: 38 + 5 = 43."], eq: "<div style='text-align:center'>8 + 5 = 13<br>38 + 5 = 43</div>", r: ["Die Einer sind gleich!"] },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[8, 5, [28, 48]], [7, 6, [37, 57]], [9, 4, [19, 39]]].map(([a, b, l]) => ({ e: [E(a, "+", b), ...l.map(x => E(x, "+", b))] })) },
    { lv: 1, txt: "", cols: 3, items: [[13, 5, [33, 53]], [12, 4, [42, 62]], [15, 7, [25, 45]]].map(([a, b, l]) => ({ e: [E(a, "-", b), ...l.map(x => E(x, "-", b))] })) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[7, 6, 47], [4, 7, 54], [9, 3, 29]].map(([a, b, x]) => ({ e: [E(a, "+", b), E(x, "+", b)] })) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[25, "+", 8], [69, "+", 2], [58, "+", 9], [96, "-", 7], [25, "-", 6], [91, "-", 4]]) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[31, "+", 8], [77, "+", 1], [78, "-", 7], [18, "-", 8], [47, "-", 8], [32, "-", 7]]) },
   ], more: "klein" },
 /* S. 16 */
 { t: "Ergänzen",
   tip: { l: ["Erst bis zum Zehner, dann weiter.", "Die Sprünge zusammen sind die Lösung."], rs: RSP(37, [3, 2], { p: "ggg", tot: "=5" }), eq: "37 + 5 = 42" },
   tasks: [
    { lv: 1, txt: "Ergänze. Trage die Sprünge ein.", cols: 2, items: [[28, 6], [56, 7], [74, 7], [45, 7]].map(([a, b]) => ERG(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[68, 5], [36, 8], [87, 8], [27, 7], [49, 3], [59, 6]].map(([a, b]) => ({ e: [E(a, "+", b, "ar")] })) },
    { lv: 1, txt: "Ergänze.", cols: 3, items: [E(28, "+", 4, "ar"), E(59, "+", 4, "br"), E(65, "+", 8, "ar"), E(18, "+", 4, "br"), E(14, "+", 9, "ar"), E(46, "+", 9, "br")].map(s => ({ e: [s] })) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[39, "+", 20], [46, "+", 1], [46, "+", 2]]) },
   ], more: "erg" },
 /* S. 17 */
 { t: "Vermindern",
   tip: { l: ["Erst zurück zum Zehner, dann weiter."], rs: RSM(75, [5, 2], { p: "ggg", tot: "=7" }), eq: "75 − 7 = 68" },
   tasks: [
    { lv: 1, txt: "Wie viel ist weg? Trage die Sprünge ein.", cols: 2, items: [[72, 7], [33, 6], [64, 7], [81, 5]].map(([a, b]) => VER(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[64, 7], [52, 6], [91, 6], [35, 7], [43, 6], [71, 7]].map(([a, b]) => ({ e: [E(a, "-", b, "ar")] })) },
    { lv: 1, txt: "Ergänze.", cols: 3, items: [E(38, "+", 4, "ar"), E(65, "+", 6, "br"), E(68, "+", 4, "ar"), E(39, "+", 8, "br"), E(76, "+", 5, "ar"), E(25, "+", 7, "br")].map(s => ({ e: [s] })) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[86, "+", 5], [83, "+", 1], [63, "-", 20]]) },
   ], more: "erg" },
 /* S. 18 */
 { t: "Gemischte Übungen",
   tasks: [
    { lv: 2, txt: "Schau genau: Plus oder minus?", cols: 2, items: L([[36, "+", 7], [36, "-", 7], [52, "+", 9], [52, "-", 9], [48, "+", 3], [41, "-", 3], [65, "+", 8], [73, "-", 8], [27, "+", 6], [94, "-", 6]]) },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [{ e: [KETTE(27, ["+5", "+8", "−6", "+9"])], lab: "Rechenkette ab 27" }, { e: [KETTE(83, ["−5", "−9", "+7", "−8"])], lab: "Rechenkette ab 83" }] },
    { lv: 1, txt: "Schau genau.", cols: 3, items: L([[74, "-", 9], [65, "+", 4], [85, "+", 2], [75, "-", 2], [11, "+", 2], [86, "-", 60]]) },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [{ e: [KETTE(32, ["+20", "+1", "−3"])], lab: "Rechenkette ab 32" }] },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[65, "+", 20], [62, "-", 4], [24, "+", 7], [62, "-", 40], [18, "-", 5], [67, "-", 30]]) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[54, "-", 9], [84, "+", 2], [31, "-", 8]]) },
   ], more: "mix" },
 /* S. 19 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [E(46, "+", 4, "ar"), E(73, "+", 7, "ar"), E(58, "-", 8, "ar"), E(21, "-", 1, "ar")].map(s => ({ e: [s] })) },
    { lv: 1, txt: "", cols: 2, items: [{ e: STEP(47, "+", 6, 1) }, { e: STEP(62, "-", 5, 1) }] },
    { lv: 1, txt: "", cols: 2, items: L([[38, "+", 7], [84, "-", 6], [59, "+", 4], [43, "-", 8]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Zehnerfreunde.", "Ich springe bis zum Zehner und zurück.", "Ich rechne Plus über den Zehner in zwei Schritten.", "Ich rechne Minus über den Zehner in zwei Schritten."] },
   ] },
];

/* Zufallsaufgaben mit Überschreiten */
const UP = () => { for (;;) { const a = rnd(12, 88), b = rnd(3, 9); if (a % 10 + b > 10 && a % 10) return [a, b]; } };
const UM = () => { for (;;) { const a = rnd(21, 98), b = rnd(3, 9); if (a % 10 < b && a % 10) return [a, b]; } };
const MORE = {
  zf: { cols: 3, gen: () => { const a = rnd(1, 9); return Math.random() < .5 ? ZF([a])[0] : { e: [E(10 * rnd(1, 8) + a, "+", 10 - a)] }; } },
  bz: { cols: 3, gen: () => { let a; do a = rnd(11, 99); while (!(a % 10)); return BZ([a])[0]; } },
  zz: { cols: 3, gen: () => { let a; do a = rnd(11, 99); while (!(a % 10)); return ZZ([a])[0]; } },
  plus: { cols: 3, gen: () => { const [a, b] = UP(); return { e: STEP(a, "+", b, 2), small: true }; } },
  minus: { cols: 3, gen: () => { const [a, b] = UM(); return { e: STEP(a, "-", b, 2), small: true }; } },
  rsp: { cols: 2, n: 4, gen: () => { const [a, b] = UP(); return RP(a, b, DRW); } },
  rsm: { cols: 2, n: 4, gen: () => { const [a, b] = UM(); return RM(a, b, DRW); } },
  klein: { cols: 3, gen: () => { const [a, b] = UP(); return { e: [E(a % 10, "+", b), E(a, "+", b)] }; } },
  erg: { cols: 3, gen: () => Math.random() < .5 ? (([a, b]) => ({ e: [E(a, "+", b, "ar")] }))(UP()) : (([a, b]) => ({ e: [E(a, "-", b, "ar")] }))(UM()) },
  mix: { cols: 3, gen: () => Math.random() < .5 ? (([a, b]) => ({ e: [E(a, "+", b)] }))(UP()) : (([a, b]) => ({ e: [E(a, "-", b)] }))(UM()) },
};
