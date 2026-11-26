/* Heft 41 F · Symmetrie und Spiegelbilder (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft41F_Symmetrie_und_Spiegelbilder.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft41f", nr: "41 F", version: 1,
  title: "Symmetrie und Spiegelbilder",
  sub: "Symmetrisch oder nicht, Spiegelbilder, Buchstaben, Faltschnitt und Falten · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Stelle einen Spiegel auf die Linie.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Spiegel, Papier und Schere sollten bereitliegen."],
    ["Aufbau", "Symmetrisch ja/nein mit eingezeichneter senkrechter Achse → Spiegelbild im Gitter mit wenigen Kästchen → größere Figuren, dann waagerechte Achse → Buchstaben ja/nein → Faltschnitt mit zwei Antworten → Hund falten Schritt für Schritt."],
    ["Typische Hürden", "Das Spiegelbild wird verschoben statt gespiegelt: Kästchen bis zur Achse zählen lassen. · Die Achse wird als Rand gesehen: Spiegel aufstellen und hineinschauen. · Beim Falten fehlt Genauigkeit: Ecken genau aufeinanderlegen, Kante mit dem Fingernagel nachstreichen."],
    ["Interaktive Umsetzung", "Spiegelbild im Gitter: Kästchen auf der anderen Seite der dicken Linie antippen (bei waagerechter Achse unterhalb). Falten, Schneiden und die Partneraufgaben bleiben Handlungsaufgaben; der Hund wird Schritt für Schritt gezeigt."],
  ],
};
const F_HAUS = [[30, 50], [60, 15], [90, 50], [90, 110], [30, 110]], F_FAHNE = [[50, 110], [50, 15], [95, 30], [58, 42], [58, 110]], F_DREI = [[60, 15], [100, 105], [20, 105]],
  F_L = [[40, 15], [55, 15], [55, 90], [90, 90], [90, 105], [40, 105]], F_RECHT = [[20, 35], [100, 35], [100, 85], [20, 85]], F_PARA = [[40, 40], [105, 40], [80, 85], [15, 85]],
  F_RAUTE = [[60, 10], [90, 60], [60, 110], [30, 60]], F_PFEIL = [[10, 45], [70, 45], [70, 25], [110, 60], [70, 95], [70, 75], [10, 75]], F_KREUZ = [[45, 15], [75, 15], [75, 45], [105, 45], [105, 75], [75, 75], [75, 105], [45, 105], [45, 75], [15, 75], [15, 45], [45, 45]];
const V = [60, 5, 60, 115];
const JN = (pts, ja, line = V) => ({ fig: { polys: [], outline: pts, w: 120, h: 120, lines: [line] }, choice: { q: "", opts: ["ja", "nein"], ok: ja ? 0 : 1, hint: "Falte in Gedanken an der Linie: Passen beide Hälften aufeinander?" }, lab: "Symmetrisch?" });
const BJN = (t, ja) => ({ fig: { polys: [], w: 120, h: 120, text: t, lines: [V] }, choice: { q: "", opts: ["ja", "nein"], ok: ja ? 0 : 1 }, lab: `Buchstabe ${t}` });
const mir = h => h + [...h].reverse().join("");
const SP = (rows, color) => ({ gmu: { ...GMU(rows.map(mir), rows[0].length, color), axis: true }, lab: "Spiegelbild" });
const SPW = (top, color) => ({ gmu: { ...GMU([...top, ...[...top].reverse()], 0, color), gr: top.length }, lab: "Spiegelbild waagerecht" });
const WORT = (w, sym) => ({ html: `<div style="font-family:Arial;font-size:26px;font-weight:700;line-height:1.05;text-align:center;border:2px solid #333;padding:4px 10px">${[...w].join("<br>")}</div>`, choice: { q: "", opts: ["symmetrisch", "nicht symmetrisch"], ok: sym ? 0 : 1 }, lab: `Wort ${w}` });
const HERZ_H = [[60, 105], [30, 70], [22, 40], [35, 22], [52, 22], [60, 32]], HERZ = [[60, 105], [30, 70], [22, 40], [35, 22], [52, 22], [60, 32], [68, 22], [85, 22], [98, 40], [90, 70]];
const BAUM_H = [[60, 10], [60, 110], [55, 110], [55, 95], [25, 95], [40, 70], [30, 70], [45, 45], [35, 45]], BAUM = [[60, 10], [85, 45], [75, 45], [90, 70], [80, 70], [95, 95], [65, 95], [65, 110], [55, 110], [55, 95], [25, 95], [40, 70], [30, 70], [45, 45], [35, 45]];
const DOPPEL = pts => pts.map(([x, y]) => [x / 2, y]).concat(pts.map(([x, y]) => [120 - x / 2, y]).reverse());
const FALT = (half, ok, wrong, first) => ({ multi: [{ fig: { polys: [], outline: half, w: 120, h: 120, lines: [V], solid: "#f4a3b8" } }, { bw: BW(first ? [{ fig: { polys: [], outline: ok, w: 120, h: 120, solid: "#f4a3b8" } }, { fig: { polys: [], outline: wrong, w: 120, h: 120, solid: "#f4a3b8" } }] : [{ fig: { polys: [], outline: wrong, w: 120, h: 120, solid: "#f4a3b8" } }, { fig: { polys: [], outline: ok, w: 120, h: 120, solid: "#f4a3b8" } }], first ? 0 : 1) }], ops: ["→"], lab: "Faltschnitt" });

const PAGES = [
 /* S. 2 */
 { t: "Symmetrisch?", foot: "Spiegel auf die Linie stellen oder die Figur abpausen und falten.",
   tip: { l: ["Ich falte an der Linie. Beide Hälften liegen genau aufeinander."], vis: { fig: { polys: [], outline: F_HAUS, w: 120, h: 120, lines: [V] } }, r: ["Dann ist die Figur symmetrisch."] },
   tasks: [
    { lv: 1, mat: true, txt: "Ist die Linie eine Symmetrieachse? Tippe an.", cols: 3, items: [JN(F_HAUS, 1), JN(F_FAHNE, 0), JN(F_DREI, 1), JN(F_L, 0), JN(F_RECHT, 1), JN(F_PARA, 0)] },
    { lv: 2, txt: "Und hier?", cols: 3, items: [JN(F_RAUTE, 1), JN(F_PFEIL, 0), JN(F_KREUZ, 1)] },
   ], more: "sym" },
 /* S. 3 */
 { t: "Spiegelbild im Gitter", foot: "Kästchen bis zur Achse zählen, auf der anderen Seite genauso viele.",
   tip: { l: ["Gleich weit weg von der Achse!"], vis: { gmu: { ...GMU([mir("001")], 3, "b"), axis: true, mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Male das Spiegelbild: Tippe die Kästchen rechts der Achse an.", cols: 2, items: [SP(["000", "011", "011", "000"], "y"), SP(["011", "001", "000"], "b"), SP(["010", "101", "000"], "g"), SP(["111", "001", "001"], "m")] },
    { lv: 2, txt: "Und hier?", cols: 2, items: [SP(["001", "111", "001"], "o"), SP(["101", "010", "101"], "#9b7ad6")] },
   ], more: "spiegel" },
 /* S. 4 */
 { t: "Spiegelbild im Gitter",
   tasks: [
    { lv: 2, txt: "Male das Spiegelbild.", cols: 2, items: [SP(["0000", "0111", "0001", "0111"], "m"), SP(["0001", "0011", "1111", "0001"], "y")] },
    { lv: 2, txt: "Die Achse ist waagerecht. Male das Spiegelbild unterhalb.", cols: 1, items: [SPW(["00100", "01110", "11111"], "b")] },
    { lv: 2, txt: "Male das Spiegelbild.", cols: 2, items: [SPW(["01100", "11110"], "b"), SPW(["00100", "01110"], "g")] },
   ], more: "spiegel" },
 /* S. 5 */
 { t: "Symmetrische Buchstaben", foot: "Mit dem Spiegel auf der Linie prüfen.",
   tip: { l: ["Beim A sind beide Seiten gleich."], vis: { fig: { polys: [], w: 120, h: 120, text: "A", lines: [V] } } },
   tasks: [
    { lv: 1, txt: "Ist die Linie eine Symmetrieachse? Tippe an.", cols: 4, items: [["A", 1], ["H", 1], ["T", 1], ["L", 0], ["O", 1], ["F", 0], ["U", 1], ["P", 0]].map(([t, j]) => BJN(t, j)) },
    { lv: 2, txt: "Sind alle Buchstaben symmetrisch?", cols: 4, items: [WORT("OMA", 1), WORT("OPA", 0), WORT("UHU", 1), WORT("LEA", 0)] },
   ], more: "buch" },
 /* S. 6 */
 { t: "Faltschnitt", foot: "Erst selbst falten und schneiden, dann antippen.",
   tip: { l: ["Ich falte das Papier und schneide.", "Beim Aufklappen wird die Form doppelt."], multi: [{ fig: { polys: [], outline: BAUM_H, w: 120, h: 120, lines: [V], solid: "#7cbf5a" } }, { fig: { polys: [], outline: BAUM, w: 120, h: 120, solid: "#7cbf5a" } }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Was entsteht beim Aufklappen? Tippe an.", cols: 1, items: [FALT(HERZ_H, HERZ, DOPPEL(HERZ_H).map(([x, y]) => [x, y]).slice(0, 6).concat([[60, 105]]), true), FALT(BAUM_H, BAUM, [[60, 10], [60, 110], [25, 95], [45, 45]], true), FALT([[60, 20], [30, 30], [40, 60], [25, 95], [60, 90]], [[60, 20], [30, 30], [40, 60], [25, 95], [60, 90], [95, 95], [80, 60], [90, 30]], [[60, 20], [30, 30], [40, 60], [25, 95], [60, 90], [60, 60]], false)] },
   ], more: "sym" },
 /* S. 7 */
 { t: "Falten", foot: "Lehrkraft faltet jeden Schritt vor. Kanten gut nachstreichen.",
   tasks: [
    { lv: 1, mat: true, txt: "Falte einen Hund. Mache Schritt für Schritt.", cols: 2, items: [["1. Falte die Ecke oben nach unten.", "📄"], ["2. Falte die beiden Ecken nach unten.", "🔻"], ["3. Falte die Spitze ein Stück nach oben.", "🔺"], ["4. Male ein Gesicht.", "🐶"]].map(([t, ic]) => ({ html: `<div style="font-size:40px">${ic}</div><div style="font-size:17px">${t}</div>`, choice: { q: "", opts: ["geschafft ✔"], ok: 0 } })) },
    { lv: 1, txt: "Faltest du an der Linie, passen beide Hälften aufeinander? Tippe an.", cols: 3, items: [JN(F_DREI, 1), JN(F_HAUS, 1), JN(F_L, 0)] },
   ], more: "sym" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Ist die Linie eine Symmetrieachse?", cols: 2, items: [JN(F_DREI, 1), JN(F_FAHNE, 0)] },
    { lv: 1, txt: "Male das Spiegelbild.", cols: 1, items: [SP(["001", "011", "000"], "b")] },
    { lv: 1, txt: "Was entsteht?", cols: 1, items: [FALT(HERZ_H, HERZ, [[60, 105], [30, 70], [22, 40], [35, 22], [52, 22], [60, 32], [60, 60]], false)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne symmetrische Figuren.", "Ich male Spiegelbilder.", "Ich falte nach Anleitung."] },
   ] },
];

const MORE = {
  sym: { cols: 3, n: 3, gen: () => pick([JN(F_HAUS, 1), JN(F_FAHNE, 0), JN(F_DREI, 1), JN(F_L, 0), JN(F_RECHT, 1), JN(F_PARA, 0), JN(F_RAUTE, 1)]) },
  spiegel: { cols: 2, n: 2, gen: () => SP([0, 1, 2].map(() => Array.from({ length: 3 }, () => Math.random() < .5 ? "1" : "0").join("")), pick(["b", "y", "g", "o"])) },
  buch: { cols: 4, n: 4, gen: () => { const [t, j] = pick([["A", 1], ["M", 1], ["W", 1], ["X", 1], ["V", 1], ["B", 0], ["R", 0], ["N", 0], ["K", 0], ["Y", 1]]); return BJN(t, j); } },
};
