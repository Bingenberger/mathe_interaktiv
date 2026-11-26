/* Heft 35 F · Symmetrie (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft35F_Symmetrie.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Figuren mit Linie (FIG lines) zur Auswahl · GMU axis = Spiegelbild im Gitter · GEO/GEOL = Geobrett */
const HEFT = {
  id: "heft35f", nr: "35 F", version: 1,
  title: "Symmetrie",
  sub: "Falten, Symmetrieachse, Spiegelbilder und Geobrett · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Zähle die Kästchen bis zur Achse. Prüfe mit einem Spiegel.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die in der Geometrie viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Spiegel, Papier zum Falten und ein Geobrett sollten bereitliegen."],
    ["Aufbau", "Falten und Achse erkennen mit zwei Antworten → senkrechte Achsen einzeichnen (Bilder, dann Buchstaben) → Spiegelbild mit einem Kästchen, dann mit drei → Geobrett nachspannen → Spiegelbilder von Figuren nah an der Achse."],
    ["Typische Hürden", "Das Spiegelbild wird verschoben statt gespiegelt: Kästchen bis zur Achse zählen und auf der anderen Seite genauso weit zählen; mit dem Spiegel prüfen. · Beim Geobrett wird ein Nagel verrutscht: Eckpunkte vorher mit dem Finger antippen und zählen."],
    ["Interaktive Umsetzung", "„Zeichne die Symmetrieachse ein“: Von zwei Linien wird die richtige angetippt. Spiegelbild im Gitter: Kästchen rechts der Achse antippen. Geobrett: Nägel an den Ecken antippen, zum Schluss wieder den ersten. Die Partneraufgaben „Spanne eine eigene Figur“ bleiben am echten Geobrett."],
  ],
};
const F_HAUS = [[30, 50], [60, 15], [90, 50], [90, 110], [30, 110]], F_DREI = [[60, 15], [100, 105], [20, 105]], F_PFEIL = [[10, 45], [70, 45], [70, 25], [110, 60], [70, 95], [70, 75], [10, 75]],
  F_RECHT = [[15, 35], [105, 35], [105, 85], [15, 85]], F_TRAP = [[40, 35], [80, 35], [105, 90], [15, 90]], F_KREUZ = [[45, 15], [75, 15], [75, 45], [105, 45], [105, 75], [75, 75], [75, 105], [45, 105], [45, 75], [15, 75], [15, 45], [45, 45]];
const V = [60, 5, 60, 115], Hz = [5, 60, 115, 60], D = [10, 10, 110, 110], VL = [42, 5, 42, 115];
const FG = (pts, line, extra = {}) => ({ fig: { polys: [], outline: pts, w: 120, h: 120, lines: [line], ...extra } });
const ACHSE = (cands, ok) => ({ bw: BW(cands.map(([pts, l]) => FG(pts, l)), ok), lab: "Symmetrieachse erkennen" });
const EIN = (pts, extra) => ({ bw: BW([FG(pts, VL, extra), FG(pts, V, extra)], 1), lab: "Achse einzeichnen" });
const BUCH = (t, ok) => ({ bw: BW([{ fig: { polys: [], w: 120, h: 120, text: t, lines: [ok ? V : Hz] } }, { fig: { polys: [], w: 120, h: 120, text: t, lines: [ok ? Hz : V] } }], 0), lab: `Achse ${t}` });
const JN = (pts, line, ja) => ({ ...FG(pts, line), choice: { q: "", opts: ["ja", "nein"], ok: ja ? 0 : 1, hint: "Falte in Gedanken: Passen beide Hälften genau aufeinander?" } });
const SP = (rows, color) => ({ gmu: { ...GMU(rows, rows[0].length / 2, color), axis: true }, lab: "Spiegelbild im Gitter" });
const mir = h => h + [...h].reverse().join("");
const NACH = (v) => ({ multi: [{ geo: GEO(v) }, { geo: GEOL(v) }], ops: ["→"], lab: "Geobrett nachspannen" });
const SPG = (v) => ({ multi: [{ geo: GEO(v) }, { geo: GEOL(v.map(([r, c]) => [r, 4 - c])) }], ops: ["|"], lab: "Geobrett Spiegelbild" });

const PAGES = [
 /* S. 2 */
 { t: "Falten", foot: "Figuren auf Papier abpausen, ausschneiden und an der Linie falten. Passen die Hälften genau aufeinander?",
   tip: { l: ["Ich falte das Papier in der Mitte.", "Beide Hälften sind gleich."], vis: { fig: { polys: [], outline: [[60, 110], [15, 50], [25, 20], [50, 18], [60, 32], [70, 18], [95, 20], [105, 50]], w: 120, h: 120, lines: [V], solid: "#f39a3d" } }, r: ["Die Faltlinie ist die Symmetrieachse."] },
   tasks: [
    { lv: 1, txt: "Welche Linie ist die Symmetrieachse? Tippe die richtigen Bilder an.", cols: 1, items: [ACHSE([[F_HAUS, V], [F_HAUS, Hz], [F_DREI, Hz], [F_DREI, V]], [0, 3]), ACHSE([[F_PFEIL, Hz], [F_PFEIL, V], [F_RECHT, D], [F_RECHT, V]], [0, 3])] },
    { lv: 2, txt: "", cols: 1, items: [ACHSE([[F_TRAP, Hz], [F_TRAP, V], [F_KREUZ, Hz], [F_KREUZ, VL]], [1, 2])] },
   ], more: "achse" },
 /* S. 3 */
 { t: "Symmetrieachse einzeichnen", foot: "Mit dem Spiegel suchen: Wo sieht die Figur im Spiegel wieder ganz aus?",
   tip: { l: ["Die Achse geht genau durch die Mitte. Von oben nach unten."], vis: { fig: { polys: [], outline: [[60, 8], [90, 45], [75, 45], [100, 80], [65, 80], [65, 112], [55, 112], [55, 80], [20, 80], [45, 45], [30, 45]], w: 120, h: 120, lines: [V], solid: "#7cbf5a" } } },
   tasks: [
    { lv: 1, txt: "Wo ist die Symmetrieachse? Tippe die richtige Linie an.", cols: 1, items: [EIN([[60, 110], [15, 50], [25, 20], [50, 18], [60, 32], [70, 18], [95, 20], [105, 50]], { solid: "#f39a3d" }), EIN([[60, 20], [80, 10], [105, 25], [95, 60], [105, 95], [80, 110], [60, 100], [40, 110], [15, 95], [25, 60], [15, 25], [40, 10]], { solid: "#f4a3b8" })] },
    { lv: 1, txt: "Wo ist die Symmetrieachse? Tippe an.", cols: 2, items: [BUCH("A", true), BUCH("U", true), BUCH("T", true), BUCH("V", true)] },
    { lv: 2, txt: "", cols: 1, items: [EIN(F_HAUS), EIN(F_DREI), EIN(F_TRAP)] },
    { lv: 1, txt: "Ist die Linie eine Symmetrieachse? Tippe an.", cols: 3, items: [JN(F_HAUS, V, 1), JN(F_DREI, Hz, 0), JN(F_RECHT, V, 1)] },
   ], more: "achse" },
 /* S. 4 */
 { t: "Spiegelbild im Gitter", foot: "Kästchen bis zur Achse zählen, dann auf der anderen Seite genauso weit zählen.",
   tip: { l: ["Das blaue Kästchen ist 1 Kästchen von der Achse weg.", "Das Spiegelbild auch."], vis: { gmu: { ...GMU([mir("01")], 2, "b"), axis: true, mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Male das Spiegelbild: Tippe die Kästchen rechts der Achse an.", cols: 2, items: [SP([mir("01"), mir("00")], "b"), SP([mir("100"), mir("000")], "y"), SP([mir("01"), mir("01")], "g"), SP([mir("10"), mir("01")], "o")] },
    { lv: 2, txt: "Male das Spiegelbild.", cols: 3, items: [SP([mir("101"), mir("011"), mir("101")], "b"), SP([mir("010"), mir("111"), mir("010")], "#9b7ad6"), SP([mir("101"), mir("010"), mir("101")], "g")] },
    { lv: 2, txt: "Male das Spiegelbild.", cols: 3, items: [SP([mir("101"), mir("101"), mir("111")], "o"), SP([mir("010"), mir("101"), mir("010")], "b"), SP([mir("011"), mir("110"), mir("011")], "y")] },
   ], more: "spiegel" },
 /* S. 5 */
 { t: "Geobrett", foot: "Erst die Nägel an den Ecken zählen: Der wievielte Nagel von links, der wievielte von oben?",
   tip: { l: ["Ich spanne ein Gummi um 4 Nägel."], vis: { geo: GEO([[1, 1], [1, 3], [3, 3], [3, 1]]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Spanne nach: Tippe die Nägel an den Ecken an.", cols: 1, items: [NACH([[0, 0], [0, 3], [3, 3], [3, 0]]), NACH([[0, 0], [4, 4], [4, 0]]), NACH([[0, 1], [0, 3], [4, 3], [4, 1]]), NACH([[0, 2], [4, 4], [4, 0]])] },
    { lv: 2, txt: "Spanne ein Quadrat und ein Dreieck.", cols: 2, items: [{ geo: GEOL([[1, 1], [1, 3], [3, 3], [3, 1]]), e: [], lab: "Quadrat spannen", html: "<span>Quadrat (wie im Beispiel oben)</span>" }, { geo: GEOL([[1, 2], [3, 4], [3, 0]]), html: "<span>Dreieck: Spitze oben in der Mitte, unten von ganz links nach ganz rechts</span>", lab: "Dreieck spannen" }] },
   ], more: "geo" },
 /* S. 6 */
 { t: "Geobrett – Spiegelbilder", foot: "Die Figuren berühren die Achse oder liegen nah an ihr. Mit dem Spiegel prüfen.",
   tip: { l: ["Die Figur liegt an der Achse.", "Das Spiegelbild auch."] },
   tasks: [
    { lv: 2, txt: "Spanne das Spiegelbild.", cols: 1, items: [SPG([[1, 3], [1, 4], [3, 4], [3, 3]]), SPG([[0, 4], [4, 4], [4, 2]]), SPG([[2, 3], [2, 4], [3, 4], [3, 3]]), SPG([[1, 4], [3, 4], [3, 2]])] },
    { lv: 2, txt: "", cols: 1, items: [SPG([[1, 4], [4, 4], [4, 3]]), SPG([[1, 2], [1, 4], [3, 4], [3, 2]])] },
   ], more: "geo" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Linie ist die Symmetrieachse? Tippe an.", cols: 1, items: [ACHSE([[F_HAUS, Hz], [F_HAUS, V]], [1])] },
    { lv: 1, txt: "Wo ist die Symmetrieachse?", cols: 2, items: [BUCH("A", true)] },
    { lv: 1, txt: "Male das Spiegelbild.", cols: 1, items: [SP([mir("010"), mir("101"), mir("011")], "b")] },
    { lv: 1, txt: "Spanne nach.", cols: 1, items: [NACH([[1, 2], [3, 4], [3, 0]])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne die Symmetrieachse.", "Ich zeichne die Symmetrieachse ein.", "Ich male Spiegelbilder.", "Ich spanne Figuren am Geobrett."] },
   ] },
];

const MORE = {
  achse: { cols: 2, n: 2, gen: () => { const f = pick([F_HAUS, F_DREI, F_RECHT, F_TRAP, F_KREUZ]); return Math.random() < .5 ? EIN(f) : JN(f, V, f !== F_PFEIL); } },
  spiegel: { cols: 3, n: 3, gen: () => SP([0, 1, 2].map(() => mir(Array.from({ length: 3 }, () => Math.random() < .5 ? "1" : "0").join(""))), pick(["b", "y", "g", "o"])) },
  geo: { cols: 1, n: 1, gen: () => { const r = rnd(0, 2), c = rnd(0, 2), w = rnd(1, 2), hh = rnd(1, 2); return NACH([[r, c], [r, c + w], [r + hh, c + w], [r + hh, c]]); } },
};
