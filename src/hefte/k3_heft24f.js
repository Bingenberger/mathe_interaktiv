/* Klasse 3 · Heft 24 F · Symmetrie und Muster (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Geometrie/Heft24F_Symmetrie_und_Muster_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft24f", nr: "24 F", klasse: 3, version: 1,
  title: "Symmetrie und Muster",
  sub: "Symmetrisch oder nicht, Achsen einzeichnen, Spiegelbilder, Falten, Muster · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Stelle einen Spiegel auf die Linie. Zähle die Kästchen bis zur Achse.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Spiegel, Papier und Schere sollten bereitliegen."],
    ["Aufbau", "Symmetrisch oder nicht → einzelne Achse prüfen → eine Achse einzeichnen → mehrere Achsen → Spiegelbild mit senkrechter, dann waagerechter Achse → Buchstaben → Geobrett → Faltschnitt (zwei zur Wahl) → Muster fortsetzen."],
    ["Typische Hürden", "Kinder spiegeln oft durch Verschieben statt durch Umklappen. Der Spiegel auf der Achse zeigt den Unterschied sofort. Beim Zählen der Kästchen hilft es, vom Rand der Achse aus zu zählen, nicht vom Rand des Gitters."],
    ["Interaktive Umsetzung", "„Zeichne die Achse ein“: Aus mehreren eingezeichneten Linien wird die richtige angetippt. Spiegelbilder werden im Gitter angetippt (bei waagerechter Achse unterhalb). Am Geobrett wird die ganze symmetrische Figur gespannt. Ausschneiden, eigene Muster und das Partnerkind bleiben Handlungsaufgaben."],
  ],
};
const HAUS = [[30, 50], [60, 15], [90, 50], [90, 110], [30, 110]], FAHNE = [[50, 110], [50, 15], [95, 30], [58, 42], [58, 110]], RECHT = [[20, 40], [100, 40], [100, 80], [20, 80]], LL = [[35, 15], [55, 15], [55, 90], [95, 90], [95, 105], [35, 105]],
  DREI = [[60, 15], [100, 105], [20, 105]], RAUTE = [[60, 10], [90, 60], [60, 110], [30, 60]], STUFE = [[25, 20], [60, 20], [60, 55], [95, 55], [95, 100], [25, 100]], KREUZ = [[45, 15], [75, 15], [75, 45], [105, 45], [105, 75], [75, 75], [75, 105], [45, 105], [45, 75], [15, 75], [15, 45], [45, 45]],
  PFEIL = [[10, 45], [70, 45], [70, 25], [110, 60], [70, 95], [70, 75], [10, 75]], PARA = [[40, 40], [105, 40], [80, 85], [15, 85]], ACHT = [[45, 10], [75, 10], [105, 40], [105, 75], [75, 105], [45, 105], [15, 75], [15, 40]], TRAPEZ = [[40, 30], [80, 30], [105, 95], [15, 95]];
const sc = p => p.map(([x, y]) => [x / 2, y / 2]);
const SYM = (list, ok) => ({ bw: BW(list.map(p => ({ poly: sc(p), color: "b" })), ok), lab: "Symmetrisch" });
const V = [60, 5, 60, 115], Hh = [5, 60, 115, 60];
const JN = (pts, line, ja) => ({ fig: { polys: [], outline: pts, w: 120, h: 120, lines: [line] }, choice: { q: "", opts: ["ja", "nein"], ok: ja ? 0 : 1, hint: "Falte in Gedanken an der Linie." }, lab: "Achse?" });
const ACHSE = (pts, lines, ok) => ({ bw: BW(lines.map(l => ({ fig: { polys: [], outline: pts, w: 120, h: 120, lines: [l] } })), ok), lab: "Achse einzeichnen" });
const ANZ = (pts, n) => ({ fig: { polys: [], outline: pts, w: 120, h: 120 }, e: [`[${n}] Achsen`], lab: `Achsen ${n}` });
const mir = h => h + [...h].reverse().join("");
const SP = (rows, color) => ({ gmu: { ...GMU(rows.map(mir), rows[0].length, color), axis: true }, lab: "Spiegelbild" });
const SPW = (top, color) => ({ gmu: { ...GMU([...top, ...[...top].reverse()], 0, color), gr: top.length }, lab: "Spiegelbild waagerecht" });
const BJN = (t, ja) => ({ fig: { polys: [], w: 120, h: 120, text: t, lines: [V] }, choice: { q: "", opts: ["ja", "nein"], ok: ja ? 0 : 1 }, lab: `Buchstabe ${t}` });
const WORT = (w, sym) => ({ html: `<div style="font-family:Arial;font-size:26px;font-weight:700;line-height:1.05;text-align:center;border:2px solid #333;padding:4px 10px">${[...w].join("<br>")}</div>`, choice: { q: "", opts: ["alle symmetrisch", "nicht alle"], ok: sym ? 0 : 1 }, lab: `Wort ${w}` });
const GSP = (half, full) => ({ multi: [{ geo: GEO(half, 5) }, { geo: GEOL(full, 5, true) }], ops: ["→"], lab: "Geobrett-Spiegelbild" });
const HERZ_H = [[60, 105], [30, 70], [22, 40], [35, 22], [52, 22], [60, 32]], HERZ = [[60, 105], [30, 70], [22, 40], [35, 22], [52, 22], [60, 32], [68, 22], [85, 22], [98, 40], [90, 70]];
const TANNE_H = [[60, 10], [60, 110], [55, 110], [55, 95], [25, 95], [40, 70], [30, 70], [45, 45], [35, 45]], TANNE = [[60, 10], [85, 45], [75, 45], [90, 70], [80, 70], [95, 95], [65, 95], [65, 110], [55, 110], [55, 95], [25, 95], [40, 70], [30, 70], [45, 45], [35, 45]];
const FALT = (half, ok, wrong, first) => { const f = p => ({ fig: { polys: [], outline: p, w: 120, h: 120, solid: "#f4a3b8" } });
  return { multi: [{ fig: { polys: [], outline: half, w: 120, h: 120, lines: [V], solid: "#f4a3b8" } }, { bw: BW(first ? [f(ok), f(wrong)] : [f(wrong), f(ok)], first ? 0 : 1) }], ops: ["→"], lab: "Faltschnitt" }; };
const rep = (pat, n) => Array.from({ length: n }, (_, i) => pat[i % pat.length]);

const PAGES = [
 /* S. 2 */
 { t: "Symmetrisch oder nicht?", foot: "Figuren auf Papier übertragen, ausschneiden und falten.",
   tip: { l: ["Ich falte die Figur in der Mitte."], vis: { fig: { polys: [], outline: HAUS, w: 120, h: 120, lines: [V] } }, r: ["Liegen beide Hälften genau aufeinander, ist sie symmetrisch."] },
   tasks: [
    { lv: 1, mat: true, txt: "Welche Figuren sind symmetrisch? Tippe an.", cols: 1, items: [SYM([HAUS, FAHNE, RECHT, LL], [0, 2]), SYM([STUFE, DREI, RAUTE, PARA], [1, 2]), SYM([KREUZ, LL, PFEIL, FAHNE], [0, 2])] },
    { lv: 2, txt: "", cols: 1, items: [SYM([TRAPEZ, STUFE, ACHT, PARA], [0, 2])] },
    { lv: 3, txt: "Schneide eine symmetrische Figur aus Papier aus.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ], more: "sym" },
 /* S. 3 */
 { t: "Ist das eine Achse?", foot: "Ein Spiegel oder Zauberspiegel hilft.",
   tip: { l: ["Ich stelle den Spiegel auf die Linie.", "Sehe ich die ganze Figur, ist es eine Symmetrieachse."] },
   tasks: [
    { lv: 1, txt: "Ist die Linie eine Symmetrieachse? Tippe an.", cols: 4, items: [JN(HAUS, V, 1), JN(HAUS, Hh, 0), JN(DREI, V, 1), JN(PFEIL, V, 0)] },
    { lv: 1, txt: "", cols: 4, items: [JN(RECHT, Hh, 1), JN(RECHT, [20, 40, 100, 80], 0), JN(RAUTE, V, 1), JN(TRAPEZ, Hh, 0)] },
    { lv: 2, txt: "", cols: 4, items: [JN(KREUZ, Hh, 1), JN(PFEIL, [5, 60, 115, 60], 1), JN(TRAPEZ, V, 1), JN(PARA, V, 0)] },
    { lv: 3, txt: "Erkläre deinem Partnerkind, wie du eine Symmetrieachse prüfst.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ], more: "achse" },
 /* S. 4 */
 { t: "Eine Achse einzeichnen", foot: "Erst die Mitte suchen: Kästchen von beiden Seiten zählen.",
   tip: { l: ["Die Achse geht genau durch die Mitte."], vis: { fig: { polys: [], outline: DREI, w: 120, h: 120, lines: [V] } } },
   tasks: [
    { lv: 1, txt: "Welche Linie ist die Symmetrieachse? Tippe an.", cols: 1, items: [ACHSE(HAUS, [[40, 5, 40, 115], V, Hh], 1), ACHSE(DREI, [V, [5, 80, 115, 80]], 0)] },
    { lv: 2, txt: "Die Achse liegt waagerecht.", cols: 1, items: [ACHSE(PFEIL, [Hh, [90, 5, 90, 115]], 0), ACHSE(RECHT, [V, Hh, [20, 40, 100, 80]], [0, 1])] },
   ], more: "achse" },
 /* S. 5 */
 { t: "Mehrere Achsen", foot: "Rechteck: 2 Achsen, Quadrat: 4 Achsen.",
   tip: { l: ["Manche Figuren haben mehr als eine Symmetrieachse."], vis: { fig: { polys: [], outline: RECHT, w: 120, h: 120, lines: [V, Hh] } } },
   tasks: [
    { lv: 1, txt: "Wie viele Symmetrieachsen hat die Figur?", cols: 3, items: [ANZ(RECHT, 2), ANZ([[20, 20], [100, 20], [100, 100], [20, 100]], 4), ANZ(RAUTE, 2)] },
    { lv: 2, txt: "", cols: 3, items: [ANZ(KREUZ, 4), ANZ(HAUS, 1), ANZ(DREI, 1)] },
    { lv: 3, txt: "Wie viele Achsen hat ein Kreis? Prüfe mit dem Spiegel.", cols: 1, items: [{ choice: { q: "", opts: ["1", "4", "ganz viele (unendlich viele)"], ok: 2 } }] },
   ], more: "achse" },
 /* S. 6 */
 { t: "Spiegelbild malen", foot: "Spiegel auf die dicke Linie stellen und vergleichen.",
   tip: { l: ["Ich zähle die Kästchen bis zur Achse. Auf der anderen Seite zähle ich genauso weit."], vis: { gmu: { ...GMU([mir("010"), mir("001")], 3, "b"), axis: true, mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Male das Spiegelbild: Tippe die Kästchen rechts der Achse an.", cols: 2, items: [SP(["0000", "0011", "0000", "0000"], "b"), SP(["0001", "0100", "0010", "0001"], "y")] },
    { lv: 2, txt: "", cols: 2, items: [SP(["0011", "0111", "0011", "0001"], "b"), SP(["1001", "0110", "0011", "1101"], "g")] },
   ], more: "spiegel" },
 /* S. 7 */
 { t: "Achse waagerecht", foot: "Kästchen zählen: Abstand zur Achse ist oben und unten gleich.",
   tip: { l: ["Die Achse liegt jetzt waagerecht. Ich male nach unten."] },
   tasks: [
    { lv: 1, txt: "Male das Spiegelbild unterhalb.", cols: 2, items: [SPW(["10000", "00100", "01110"], "b"), SPW(["01010", "11111"], "y")] },
    { lv: 2, txt: "", cols: 2, items: [SPW(["10001", "01110", "00100"], "g"), SPW(["11011", "10101"], "b")] },
   ], more: "spiegel" },
 /* S. 8 */
 { t: "Symmetrische Buchstaben", foot: "B, E, K haben eine waagerechte Achse; F und L haben keine.",
   tip: { l: ["Auch Buchstaben können symmetrisch sein."], vis: { fig: { polys: [], w: 120, h: 120, text: "A", lines: [V] } } },
   tasks: [
    { lv: 1, txt: "Ist die senkrechte Linie eine Symmetrieachse?", cols: 4, items: [["A", 1], ["H", 1], ["M", 1], ["O", 1], ["T", 1], ["U", 1], ["F", 0], ["L", 0]].map(([t, j]) => BJN(t, j)) },
    { lv: 2, txt: "Welche Buchstaben haben eine waagerechte Achse? Tippe an.", cols: 1, items: [{ bw: BW(["B", "E", "F", "K", "L", "X"].map(t => ({ fig: { polys: [], w: 120, h: 120, text: t, lines: [Hh] } })), [0, 1, 3, 5]), lab: "Waagerecht" }] },
    { lv: 2, txt: "Bei welchen Wörtern sind alle Buchstaben symmetrisch?", cols: 4, items: [WORT("OTTO", 1), WORT("AUTO", 1), WORT("UHU", 1), WORT("TOM", 1)] },
    { lv: 3, txt: "", cols: 2, items: [WORT("ECKE", 1), WORT("BOCK", 1)] },
   ], more: "buch" },
 /* S. 9 */
 { t: "Spiegeln am Geobrett",
   tip: { l: ["Die linke Hälfte ist gespannt. Ich spanne die ganze Figur."], multi: [{ geo: GEO([[0, 2], [2, 0], [4, 0], [4, 2]], 5) }, { geo: GEO([[0, 2], [2, 0], [4, 0], [4, 4], [2, 4]], 5) }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Spanne die ganze symmetrische Figur.", cols: 1, items: [GSP([[0, 2], [2, 0], [4, 0], [4, 2]], [[0, 2], [2, 0], [4, 0], [4, 4], [2, 4]]), GSP([[0, 2], [4, 0], [4, 2]], [[0, 2], [4, 0], [4, 4]])] },
    { lv: 2, txt: "", cols: 1, items: [GSP([[1, 2], [1, 0], [3, 0], [3, 2]], [[1, 0], [1, 4], [3, 4], [3, 0]])] },
   ], more: "spiegel" },
 /* S. 10 */
 { t: "Falten und schneiden",
   tip: { l: ["Ich falte ein Papier und schneide aus."], multi: [{ fig: { polys: [], outline: TANNE_H, w: 120, h: 120, lines: [V], solid: "#7cbf5a" } }, { fig: { polys: [], outline: TANNE, w: 120, h: 120, solid: "#7cbf5a" } }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Was entsteht beim Aufklappen? Tippe an.", cols: 1, items: [FALT(HERZ_H, HERZ, HERZ_H.concat([[60, 60]]), true), FALT(TANNE_H, TANNE, [[60, 10], [60, 110], [25, 95], [45, 45]], false)] },
    { lv: 2, txt: "", cols: 1, items: [FALT([[60, 20], [30, 30], [40, 60], [25, 95], [60, 90]], [[60, 20], [30, 30], [40, 60], [25, 95], [60, 90], [95, 95], [80, 60], [90, 30]], [[60, 20], [30, 30], [40, 60], [25, 95], [60, 90], [60, 60]], true)] },
   ], more: "sym" },
 /* S. 11 */
 { t: "Muster",
   tip: { l: ["Ein Teil wiederholt sich immer wieder."], vis: { seq: { ...SEQ(rep(["tr:b", "ci:y"], 6), 6), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [{ seq: SEQ(rep(["tr:b", "ci:y"], 10), 4), lab: "Muster 1" }, { seq: SEQ(rep(["sq:b", "sq:b", "tr:g"], 9), 3), lab: "Muster 2" }, { seq: SEQ(rep(["q:ol", "q:or", "q:ur", "q:ul"], 8), 4), lab: "Muster 3" }] },
    { lv: 2, txt: "Hier ist ein Fehler. Tippe ihn an.", cols: 1, items: [{ seq: { ...SEQ(["tr:b", "ci:y", "tr:b", "ci:y", "ci:y", "ci:y", "tr:b", "ci:y"], 8), mode: "find", wrong: 4 }, lab: "Fehler 1" }, { seq: { ...SEQ(["sq:b", "sq:b", "tr:g", "sq:b", "sq:b", "tr:g", "sq:b", "tr:g", "tr:g"], 9), mode: "find", wrong: 7 }, lab: "Fehler 2" }] },
   ], more: "muster" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Figuren sind symmetrisch?", cols: 1, items: [SYM([FAHNE, HAUS, LL, RAUTE], [1, 3])] },
    { lv: 1, txt: "Welche Linie ist die Symmetrieachse?", cols: 1, items: [ACHSE(DREI, [[40, 5, 40, 115], V], 1)] },
    { lv: 1, txt: "Male das Spiegelbild.", cols: 1, items: [SP(["0010", "0110", "0001"], "b")] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [{ seq: SEQ(rep(["ci:y", "ci:y", "sq:b"], 9), 3) }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne symmetrische Figuren.", "Ich zeichne Symmetrieachsen ein.", "Ich male Spiegelbilder.", "Ich setze Muster fort."] },
   ] },
];

const MORE = {
  sym: { cols: 1, n: 1, gen: () => SYM([pick([HAUS, DREI, RECHT, RAUTE]), pick([FAHNE, LL, PARA, STUFE])], 0) },
  achse: { cols: 3, n: 3, gen: () => pick([JN(HAUS, V, 1), JN(FAHNE, V, 0), JN(RECHT, Hh, 1), JN(PARA, Hh, 0), JN(RAUTE, Hh, 1)]) },
  spiegel: { cols: 2, n: 2, gen: () => SP([0, 1, 2].map(() => Array.from({ length: 3 }, () => Math.random() < .5 ? "1" : "0").join("")), pick(["b", "y", "g"])) },
  buch: { cols: 4, n: 4, gen: () => { const [t, j] = pick([["A", 1], ["W", 1], ["V", 1], ["Y", 1], ["N", 0], ["R", 0], ["S", 0], ["P", 0]]); return BJN(t, j); } },
  muster: { cols: 1, n: 1, gen: () => ({ seq: SEQ(rep(pick([["tr:b", "ci:y"], ["sq:g", "ci:y", "ci:y"]]), 9), 3) }) },
};
