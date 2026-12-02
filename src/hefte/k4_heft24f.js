/* Klasse 4 · Heft 24 F · Symmetrie und Drehung (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Geometrie/F-Hefte/Heft24F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Bausteine wie K3 24 F: fig mit Achsenlinien, SP/SPW (Spiegelbild im Gitter), FALT, BJN; Drehen mit BW (rot) und SEQ (Vierteldrehung) */
const HEFT = {
  id: "k4heft24f", nr: "24 F", klasse: 4, version: 1,
  title: "Symmetrie und Drehung",
  sub: "Symmetrieachsen, symmetrisch ergänzen, waagerechte Achse, Falten, halbe Drehung, Vierteldrehung, Muster übertragen · in kleinen Schritten",
  tool: ["lin"],
  hint: "Tipp: Stelle einen Spiegel auf die Achse. Zähle die Kästchen bis zur Achse.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Spiegel, Papier, Schere und Karopapier sollten bereitliegen."],
    ["Aufbau", "Symmetrisch oder nicht → ergänzen an der senkrechten Achse (erst an der Achse anliegend, dann mit Abstand) → waagerechte Achse → Achsen einzeichnen (eine, dann zwei) → Falten → halbe Drehung → Vierteldrehung mit erster Drehung als Hilfe → Muster übertragen."],
    ["Typische Hürden", "Ein Spiegel ist die wichtigste Hilfe: Die Kinder stellen ihn auf die Achse und vergleichen. · Typischer Fehler beim Spiegeln: Die Figur wird verschoben statt gespiegelt. Kästchen bis zur Achse zählen lassen."],
    ["Interaktive Umsetzung", "Spiegelbilder werden im Kästchengitter angetippt, Achsen und gedrehte Figuren aus Vorschlägen angetippt. Die Vierteldrehung wird als Folge fortgesetzt. Muster werden am Nagelbrett übertragen. Falten und Ausschneiden bleiben Aufgaben mit Papier."],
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
const HERZ_H = [[60, 105], [30, 70], [22, 40], [35, 22], [52, 22], [60, 32]], HERZ = [[60, 105], [30, 70], [22, 40], [35, 22], [52, 22], [60, 32], [68, 22], [85, 22], [98, 40], [90, 70]];
const TANNE_H = [[60, 10], [60, 110], [55, 110], [55, 95], [25, 95], [40, 70], [30, 70], [45, 45], [35, 45]], TANNE = [[60, 10], [85, 45], [75, 45], [90, 70], [80, 70], [95, 95], [65, 95], [65, 110], [55, 110], [55, 95], [25, 95], [40, 70], [30, 70], [45, 45], [35, 45]];
const FALT = (half, ok, wrong, first) => { const f = p => ({ fig: { polys: [], outline: p, w: 120, h: 120, solid: "#f4a3b8" } });
  return { multi: [{ fig: { polys: [], outline: half, w: 120, h: 120, lines: [V], solid: "#f4a3b8" } }, { bw: BW(first ? [f(ok), f(wrong)] : [f(wrong), f(ok)], first ? 0 : 1) }], ops: ["→"], lab: "Faltschnitt" }; };
const rep = (pat, n) => Array.from({ length: n }, (_, i) => pat[i % pat.length]);
const D1 = [15, 15, 105, 105], D2 = [105, 15, 15, 105];
const QUAD = [[20, 20], [100, 20], [100, 100], [20, 100]], ZZ = [[15, 20], [70, 20], [70, 55], [105, 55], [105, 100], [50, 100], [50, 65], [15, 65]];
/** halbe Drehung: sieht die Figur gedreht gleich aus? */
const HALB = (list, ok) => ({ bw: BW(list.map(p => ({ poly: sc(p), color: "o" })), ok), lab: "Halbe Drehung gleich" });
const DREHE = (p, okFirst, rot = 180) => { const o = okFirst ? [{ poly: sc(p), color: "g", rot }, { poly: sc(p), color: "g", flip: true }] : [{ poly: sc(p), color: "g", flip: true }, { poly: sc(p), color: "g", rot }];
  return { multi: [{ bw: { ...BW([{ poly: sc(p), color: "g" }], 0), mode: "show" } }, { bw: BW(o, okFirst ? 0 : 1) }], ops: [rot === 180 ? "→ halbe Drehung" : "→ Vierteldrehung"], lab: `Drehen ${rot}` }; };
const AB = (v, n = 5) => ({ multi: [{ geo: GEO(v, n) }, { geo: GEOL(v, n, true) }], ops: ["→"], lab: "Muster übertragen" });

const PAGES = [
 /* S. 2 */
 { t: "Symmetrisch oder nicht?",
   tip: { l: ["Eine Figur ist symmetrisch,", "wenn beide Hälften beim Falten genau aufeinander passen."], vis: { fig: { polys: [], outline: HAUS, w: 120, h: 120, lines: [V] } } },
   tasks: [
    { lv: 1, mat: true, txt: "Ist die Linie eine Symmetrieachse? Prüfe mit dem Spiegel.", cols: 4, items: [JN(HAUS, V, 1), JN(FAHNE, V, 0), JN(DREI, V, 1), JN(RECHT, Hh, 1)] },
    { lv: 2, txt: "", cols: 4, items: [JN(PFEIL, Hh, 1), JN(PARA, V, 0), JN(TRAPEZ, V, 1), JN(LL, V, 0)] },
    { lv: 2, txt: "Welche Figuren sind symmetrisch? Tippe an.", cols: 1, items: [SYM([KREUZ, STUFE, RAUTE, PARA], [0, 2])] },
    { lv: 2, txt: "Ist die senkrechte Linie eine Symmetrieachse?", cols: 5, items: [["A", 1], ["F", 0], ["M", 1], ["T", 1], ["R", 0], ["H", 1], ["O", 1], ["L", 0], ["X", 1], ["U", 1]].map(([t, j]) => BJN(t, j)) },
   ], more: "achse" },
 /* S. 3 */
 { t: "Symmetrisch ergänzen",
   tip: { l: ["Ich zähle die Kästchen bis zur Achse.", "Auf der anderen Seite zähle ich genauso weit."], vis: { gmu: { ...GMU([mir("011"), mir("001")], 3, "b"), axis: true, mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Ergänze symmetrisch: Tippe die Kästchen rechts der Achse an.", cols: 2, items: [SP(["0001", "0011", "0001", "0011"], "b"), SP(["0011", "0001", "0111", "0001"], "y")] },
    { lv: 2, txt: "", cols: 2, items: [SP(["0111", "0011", "0001", "0111"], "g"), SP(["0001", "0111", "1111", "0011"], "r")] },
   ], more: "spiegel" },
 /* S. 4 */
 { t: "Weiter ergänzen",
   tip: { l: ["Auch Kästchen mit Abstand zur Achse spiegle ich.", "Der Abstand bleibt gleich."], vis: { gmu: { ...GMU([mir("100"), mir("010")], 3, "b"), axis: true, mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Ergänze symmetrisch.", cols: 2, items: [SP(["0100", "0010", "1000", "0100"], "b"), SP(["1000", "0100", "0010", "0101"], "y")] },
    { lv: 2, txt: "", cols: 2, items: [SP(["1010", "0101", "1001", "0110"], "g"), SP(["1100", "0010", "1001", "0100"], "m")] },
   ], more: "spiegel" },
 /* S. 5 */
 { t: "Waagerechte Achse",
   tip: { l: ["Die Achse kann auch waagerecht sein.", "Dann spiegle ich nach unten."] },
   tasks: [
    { lv: 1, txt: "Ergänze symmetrisch nach unten.", cols: 2, items: [SPW(["00100", "01110"], "b"), SPW(["10001", "11011"], "y")] },
    { lv: 2, txt: "", cols: 2, items: [SPW(["10000", "01000", "00111"], "g"), SPW(["01010", "10101", "00100"], "r")] },
   ], more: "spiegel" },
 /* S. 6 */
 { t: "Achsen einzeichnen",
   tip: { l: ["Ich falte in Gedanken.", "Wo passen beide Hälften aufeinander? Dort ist die Achse."] },
   tasks: [
    { lv: 1, txt: "Diese Figuren haben eine Achse. Welche Linie ist es? Tippe an.", cols: 1, items: [ACHSE(HAUS, [[40, 5, 40, 115], V, Hh], 1), ACHSE(PFEIL, [V, Hh], 1)] },
    { lv: 2, txt: "Diese Figuren haben zwei Achsen. Tippe beide an.", cols: 1, items: [ACHSE(RECHT, [V, Hh, D1], [0, 1]), ACHSE(RAUTE, [D1, V, Hh], [1, 2])] },
    { lv: 2, txt: "Wie viele Achsen hat das Quadrat?", cols: 3, items: [ANZ(QUAD, 4), ANZ(RECHT, 2), ANZ(DREI, 1)] },
   ], more: "achse" },
 /* S. 7 */
 { t: "Falten",
   tip: { l: ["Beim Auffalten entsteht die Figur doppelt:", "einmal gespiegelt."], multi: [{ fig: { polys: [], outline: TANNE_H, w: 120, h: 120, lines: [V], solid: "#7cbf5a" } }, { fig: { polys: [], outline: TANNE, w: 120, h: 120, solid: "#7cbf5a" } }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Welche Figur entsteht beim Auffalten? Tippe an.", cols: 1, items: [FALT(HERZ_H, HERZ, HERZ_H.concat([[60, 60]]), true), FALT(TANNE_H, TANNE, [[60, 10], [60, 110], [25, 95], [45, 45]], false)] },
    { lv: 2, mat: true, txt: "Falte ein Blatt. Schneide eine Figur. Ist sie symmetrisch?", cols: 1, items: [{ choice: { q: "", opts: ["ja, immer", "nein"], ok: 0 }, lab: "Faltschnitt symmetrisch" }] },
   ] },
 /* S. 8 */
 { t: "Halbe Drehung",
   tip: { l: ["Bei einer halben Drehung steht die Figur auf dem Kopf."], multi: [{ bw: { ...BW([{ poly: sc(LL), color: "g" }], 0), mode: "show" } }, { bw: { ...BW([{ poly: sc(LL), color: "g", rot: 180 }], 0), mode: "show" } }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Welche Figuren sehen nach einer halben Drehung gleich aus? Tippe an.", cols: 1, items: [HALB([RECHT, HAUS, PARA, DREI, ZZ], [0, 2, 4])] },
    { lv: 2, txt: "Drehe die Figur um eine halbe Drehung. Welches Bild passt? Tippe an.", cols: 1, items: [DREHE(LL, true), DREHE(FAHNE, false), DREHE(STUFE, true)] },
   ] },
 /* S. 9 */
 { t: "Vierteldrehung",
   tip: { l: ["Die erste Vierteldrehung ist schon da.", "Ich drehe immer weiter."], vis: { seq: { ...SEQ(["q:ol", "q:or", "q:ur", "q:ul"], 4), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Drehe weiter. Tippe an, was als Nächstes kommt.", cols: 1, items: [{ seq: SEQ(rep(["q:ol", "q:or", "q:ur", "q:ul"], 6), 4), lab: "Viertel drehen" }, { seq: SEQ(rep(["x:o", "x:r", "x:u", "x:l"], 6), 4), lab: "Dreieck drehen" }] },
    { lv: 2, txt: "Welches Bild zeigt eine Vierteldrehung? Tippe an.", cols: 1, items: [DREHE(LL, false, 90), DREHE(FAHNE, true, 90)] },
   ], more: "viertel" },
 /* S. 10 */
 { t: "Muster übertragen",
   tip: { l: ["Ich suche zuerst die Ecken und die Mitten.", "Dann verbinde ich."] },
   tasks: [
    { lv: 1, txt: "Übertrage die Figur auf das Nagelbrett.", cols: 1, items: [AB([[0, 2], [2, 4], [4, 2], [2, 0]]), AB([[0, 0], [0, 4], [2, 2]])] },
    { lv: 2, txt: "", cols: 1, items: [AB([[0, 1], [0, 3], [2, 4], [4, 3], [4, 1], [2, 0]])] },
   ] },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Ergänze symmetrisch.", cols: 1, items: [SP(["0011", "0100", "0001"], "b")] },
    { lv: 2, txt: "Welche Linien sind Achsen? Tippe alle an.", cols: 1, items: [ACHSE(RECHT, [D1, V, Hh], [1, 2])] },
    { lv: 2, txt: "Drehe weiter.", cols: 1, items: [{ seq: SEQ(rep(["q:ol", "q:or", "q:ur", "q:ul"], 6), 3), lab: "Test drehen" }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne symmetrische Figuren.", "Ich ergänze symmetrisch.", "Ich drehe Figuren."] },
   ] },
];

const MORE = {
  achse: { cols: 3, n: 3, gen: () => pick([JN(HAUS, V, 1), JN(FAHNE, V, 0), JN(RECHT, Hh, 1), JN(PARA, Hh, 0), JN(RAUTE, Hh, 1)]) },
  spiegel: { cols: 2, n: 2, gen: () => SP([0, 1, 2].map(() => Array.from({ length: 3 }, () => Math.random() < .5 ? "1" : "0").join("")), pick(["b", "y", "g"])) },
  viertel: { cols: 1, n: 2, gen: () => ({ seq: SEQ(rep(pick([["q:ol", "q:or", "q:ur", "q:ul"], ["x:o", "x:r", "x:u", "x:l"]]), 8), 3) }) },
};
