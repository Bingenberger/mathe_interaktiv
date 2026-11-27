/* Klasse 3 · Heft 20 F · Wahrnehmung und Freihandzeichnen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Geometrie/Heft20F_Wahrnehmung_und_Freihandzeichnen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   FIG = Figuren zeigen · BW = Bilder antippen (poly, rot, flip) · SEQ/GMU = Muster · GEO/GEOL = Nagelbrett zum Zeichnen */
const HEFT = {
  id: "k3heft20f", nr: "20 F", klasse: 3, version: 1,
  title: "Wahrnehmung und Freihandzeichnen",
  sub: "Quadrate finden, drehen und spiegeln, ergänzen, abzeichnen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Zähle erst die kleinen Quadrate, dann die großen. Zum Drehen die Karte auf dem Tisch drehen, nicht umklappen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu."],
    ["Aufbau", "Quadrate erkennen → Quadrate zählen (erst kleine, dann große) → zwei Teile zum Quadrat legen → Drehen und Spiegeln an einzelnen Figuren unterscheiden → Was passt nicht? → Muster weiterdenken → Quadrate, Rechtecke und Dreiecke ergänzen → Figuren abzeichnen."],
    ["Typische Hürden", "Beim Quadratezählen übersehen Kinder oft das große Quadrat außen. Beim Spiegeln hilft das Umklappen einer ausgeschnittenen Figur. Beim Abzeichnen verzählen sich viele Kinder; ein farbig markierter Startpunkt in beiden Gittern gibt Halt."],
    ["Interaktive Umsetzung", "Zeichnen und Ergänzen geschieht auf einem Nagelbrett: die Ecken antippen, zum Schluss wieder die erste. Die Figur darf an jeder Stelle liegen. „Male gleich an“ und „Kreise ein“ werden angetippt. Das Erklären für das Partnerkind bleibt mündlich."],
  ],
};
const SQ = (x, y, s) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
const RE = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const ZAEHL = (polys, n, w = 120, h = 100) => ({ fig: { polys: polys.map(p => ({ pts: p, fill: "none" })).map(o => o.pts), outline: null, w, h, lines: [], solid: null }, e: [`[${n}] Quadrate`], lab: `Quadrate zählen ${n}` });
const LL = [[10, 10], [24, 10], [24, 42], [44, 42], [44, 54], [10, 54]], FL = [[16, 54], [16, 8], [46, 18], [20, 28], [20, 54]], ZZ = [[10, 10], [30, 10], [30, 28], [50, 28], [50, 54], [30, 54], [30, 36], [10, 36]], TT = [[8, 10], [50, 10], [50, 22], [36, 22], [36, 54], [22, 54], [22, 22], [8, 22]];
/** rots: Liste [rot, flip] je Bild; ok: Indizes der nur gedrehten */
const DREH = (poly, color, list) => ({ multi: [{ bw: { ...BW([{ poly, color }], 0), mode: "show" } }, { bw: BW(list.map(([rot, flip]) => ({ poly, color, rot, flip })), list.map(([, f], i) => f ? -1 : i).filter(i => i >= 0)) }], ops: ["→"], lab: "Nur gedreht" });
const FALSCH = (poly, color, rots, bad) => ({ bw: BW(rots.map((r, i) => ({ poly, color, rot: r, flip: i === bad })), bad), lab: "Was passt nicht" });
const ZEICHNE = (v, n = 6, txt) => ({ ...(txt ? { html: `<span>${txt}</span>` } : {}), geo: GEOL(v, n, true), lab: txt || "Zeichnen" });
const AB = (v, n = 5) => ({ multi: [{ geo: GEO(v, n) }, { geo: GEOL(v, n, true) }], ops: ["→"], lab: "Abzeichnen" });
const rep = (pat, n) => Array.from({ length: n }, (_, i) => pat[i % pat.length]);

const PAGES = [
 /* S. 2 */
 { t: "Quadrate erkennen", foot: "Beim 2×2-Quadrat zählt das große Quadrat außen mit.",
   tip: { l: ["Ein Quadrat hat 4 gleich lange Seiten.", "Alle Ecken sind gerade."], vis: { fig: { plain: true, polys: [], outline: SQ(10, 10, 50), w: 70, h: 70 } } },
   tasks: [
    { lv: 1, txt: "Welche Formen sind Quadrate? Tippe an.", cols: 1, items: [{ bw: BW([{ tok: "sq:white" }, { poly: RE(8, 18, 44, 24), color: "white" }, { tok: "tr:white" }, { tok: "sq:white" }, { tok: "ci:white" }, { poly: [[30, 6], [54, 30], [30, 54], [6, 30]], color: "white" }], [0, 3]), lab: "Quadrate" }] },
    { lv: 1, txt: "Wie viele kleine Quadrate siehst du?", cols: 1, items: [{ fig: { plain: true, polys: [SQ(10, 10, 30), SQ(40, 10, 30), SQ(70, 10, 30)], w: 110, h: 50 }, e: ["[3] Quadrate"] }] },
    { lv: 2, txt: "Kleine und ein großes Quadrat. Wie viele sind es zusammen?", cols: 2, items: [{ fig: { plain: true, polys: [SQ(10, 10, 30), SQ(40, 10, 30), SQ(10, 40, 30), SQ(40, 40, 30)], w: 80, h: 80 }, e: ["[5] Quadrate"] }, { fig: { plain: true, polys: [SQ(10, 10, 40), SQ(30, 30, 40)], w: 80, h: 80 }, e: ["[2] Quadrate"] }] },
    { lv: 1, txt: "Spanne ein Quadrat mit 3 Nagelabständen langen Seiten.", cols: 1, items: [ZEICHNE(SQ(0, 0, 3).map(([x, y]) => [y, x]))] },
   ], more: "zaehl" },
 /* S. 3 */
 { t: "Quadrate zählen", foot: "Jedes gefundene Quadrat mit dem Finger umfahren.",
   tip: { l: ["Ich zähle erst die kleinen Quadrate. Dann suche ich die großen."], vis: { fig: { plain: true, polys: [SQ(10, 10, 25), SQ(35, 10, 25), SQ(10, 35, 25), SQ(35, 35, 25)], w: 70, h: 70 } }, r: ["4 kleine + 1 großes = 5"] },
   tasks: [
    { lv: 1, txt: "Wie viele Quadrate sind es?", cols: 3, items: [
      { fig: { plain: true, polys: [SQ(10, 10, 60), SQ(25, 25, 25), SQ(10, 10, 20)], w: 80, h: 80 }, e: ["[3] Quadrate"] },
      { fig: { plain: true, polys: [SQ(5, 25, 30), SQ(35, 25, 30), SQ(65, 25, 30)], w: 100, h: 80 }, e: ["[3] Quadrate"] },
      { fig: { plain: true, polys: [SQ(10, 10, 35), SQ(35, 35, 35), SQ(45, 5, 25)], w: 80, h: 80 }, e: ["[3] Quadrate"] }] },
    { lv: 2, txt: "", cols: 2, items: [
      { fig: { plain: true, polys: [SQ(10, 10, 20), SQ(30, 10, 20), SQ(50, 10, 20), SQ(10, 30, 20), SQ(30, 30, 20), SQ(50, 30, 20), SQ(10, 10, 40), SQ(30, 10, 40)], w: 80, h: 70 }, e: ["[8] Quadrate"] },
      { fig: { plain: true, polys: [SQ(10, 10, 30), SQ(40, 10, 30), SQ(10, 40, 30), SQ(40, 40, 30), SQ(10, 10, 60)], w: 80, h: 80 }, e: ["[5] Quadrate"] }] },
    { lv: 3, txt: "", cols: 1, items: [{ fig: { plain: true, polys: [SQ(10, 10, 30), SQ(40, 10, 30), SQ(10, 40, 30), SQ(40, 40, 30), SQ(10, 10, 60), SQ(25, 25, 30), SQ(25, 25, 15), SQ(40, 25, 15), SQ(25, 40, 15), SQ(40, 40, 15)], w: 80, h: 80 }, e: ["[10] Quadrate"] }] },
    { lv: 2, txt: "Spanne eine Figur aus 3 Quadraten (zum Beispiel ein Rechteck aus 3 Kästchen).", cols: 1, items: [ZEICHNE([[0, 0], [0, 3], [1, 3], [1, 0]])] },
   ], more: "zaehl" },
 /* S. 4 */
 { t: "Teile zum Quadrat", foot: "Die Teile auf Pappe kopieren, ausschneiden und zusammenlegen.",
   tip: { l: ["Zwei Dreiecke ergeben ein Quadrat."], vis: { fig: { plain: true, polys: [[[10, 10], [60, 10], [10, 60]], [[60, 10], [60, 60], [10, 60]]], w: 70, h: 70 } } },
   tasks: [
    { lv: 1, txt: "Welche zwei Teile passen zusammen? Tippe beide an.", cols: 1, items: [{ bw: BW([{ poly: [[8, 8], [52, 8], [52, 52]], color: "y" }, { poly: RE(20, 8, 20, 44), color: "b" }, { poly: [[8, 52], [52, 8], [52, 52]], color: "y" }, { poly: RE(8, 20, 44, 20), color: "b" }], [0, 2]), lab: "Dreiecke" }, { bw: BW([{ poly: RE(19, 8, 22, 44), color: "b" }, { poly: [[8, 52], [52, 8], [52, 52]], color: "y" }, { poly: RE(8, 22, 44, 16), color: "b" }, { poly: RE(19, 8, 22, 44), color: "b" }], [0, 3]), lab: "Rechtecke" }] },
    { lv: 2, txt: "Ein Teil bleibt übrig. Welches?", cols: 1, items: [{ bw: BW([{ poly: [[8, 8], [26, 8], [26, 32], [52, 32], [52, 52], [8, 52]], color: "g" }, { poly: SQ(10, 10, 40), color: "white" }, { poly: SQ(20, 20, 20), color: "g" }], 1), lab: "Übrig 1" }, { bw: BW([{ poly: [[8, 8], [52, 8], [52, 26], [26, 26], [26, 52], [8, 52]], color: "o" }, { poly: SQ(10, 10, 40), color: "white" }, { poly: [[8, 8], [26, 8], [26, 26], [8, 26]], color: "o" }], 1), lab: "Übrig 2" }] },
    { lv: 2, txt: "Teile das Quadrat in zwei gleiche Teile: Welche Trennlinie passt?", cols: 1, items: [{ bw: BW([{ fig: { plain: true, polys: [], outline: SQ(5, 5, 50), lines: [[30, 5, 30, 55]], w: 60, h: 60 } }, { fig: { plain: true, polys: [], outline: SQ(5, 5, 50), lines: [[5, 5, 55, 55]], w: 60, h: 60 } }, { fig: { plain: true, polys: [], outline: SQ(5, 5, 50), lines: [[20, 5, 20, 55]], w: 60, h: 60 } }], [0, 1]), lab: "Trennlinie" }] },
   ], more: "zaehl" },
 /* S. 5 */
 { t: "Drehen oder spiegeln", foot: "Mit einer ausgeschnittenen Figur ausprobieren: drehen ist erlaubt, umklappen nicht.",
   tip: { l: ["Gedreht: Ich drehe die Karte auf dem Tisch.", "Gespiegelt: Ich klappe die Karte um."], multi: [{ bw: { ...BW([{ poly: FL, color: "b" }], 0), mode: "show" } }, { bw: { ...BW([{ poly: FL, color: "b", rot: 90 }, { poly: FL, color: "b", flip: true }], 0), mode: "show" } }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Welche Figuren sind nur gedreht? Tippe an.", cols: 1, items: [DREH(LL, "b", [[90, 0], [180, 1], [180, 0]]), DREH(FL, "g", [[270, 1], [90, 0], [0, 1]]), DREH(LL, "y", [[180, 0], [90, 0], [0, 1]])] },
    { lv: 2, txt: "", cols: 1, items: [DREH(FL, "m", [[90, 1], [180, 0], [270, 0]]), DREH(ZZ, "o", [[0, 1], [90, 0], [90, 1]]), DREH(TT, "b", [[90, 0], [180, 1], [270, 0]])] },
   ], more: "dreh" },
 /* S. 6 */
 { t: "Was passt nicht?", foot: "Zu Beginn sind nur zwei Drehlagen dabei, danach mehr.",
   tip: { l: ["Ein Bild ist gespiegelt. Das gehört nicht in die Reihe."] },
   tasks: [
    { lv: 1, txt: "Tippe das Bild an, das nicht in die Reihe gehört.", cols: 1, items: [FALSCH(LL, "b", [0, 0, 0, 90, 90], 2), FALSCH(FL, "g", [0, 90, 0, 90, 90], 4), FALSCH(LL, "y", [0, 0, 270, 180, 0], 1)] },
    { lv: 2, txt: "", cols: 1, items: [FALSCH(ZZ, "o", [0, 0, 90, 180, 270], 3), FALSCH(FL, "m", [0, 90, 180, 270, 0], 0), FALSCH(TT, "b", [0, 90, 180, 270, 0], 2)] },
    { lv: 3, txt: "Erkläre deinem Partnerkind, wie du das falsche Bild gefunden hast.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ], more: "dreh" },
 /* S. 7 */
 { t: "Muster weiterdenken", foot: "Muster laut beschreiben: blau, gelb, blau, gelb …",
   tip: { l: ["Die Farbe wandert immer eine Ecke weiter."], vis: { seq: { ...SEQ(["q:ol", "q:or", "q:ur", "q:ul"], 4), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [{ seq: SEQ(rep(["q:ol", "q:or", "q:ur", "q:ul"], 8), 3), lab: "Viertel wandern" }, { seq: SEQ(rep(["x:l", "x:o", "x:r", "x:u"], 8), 3), lab: "Dreieck wandert" }] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [{ gmu: { ...GMU(["101010101010101010"], 4), colors: ["b"] }, lab: "Streifen 1" }, { gmu: { ...GMU(["110110110110110110"], 6), colors: ["y"] }, lab: "Streifen 2" }] },
    { lv: 2, txt: "", cols: 1, items: [{ gmu: { ...GMU(["121212121212121212", "212121212121212121"], 4), colors: ["b", "y"] }, lab: "Schachbrett" }, { seq: SEQ(rep(["k:ol", "k:or", "k:ur", "k:ul"], 8), 3), lab: "Kreis wandert" }] },
   ], more: "muster" },
 /* S. 8 */
 { t: "Quadrate ergänzen", foot: "Die Lage darf auch anders sein.",
   tip: { l: ["Ich zähle die Nagelabstände der fertigen Seite. Die anderen Seiten sind genauso lang."] },
   tasks: [
    { lv: 1, txt: "Spanne Quadrate: Seitenlänge 3, 2 und 1.", cols: 3, items: [3, 2, 1].map(s => ZEICHNE([[0, 0], [0, s], [s, s], [s, 0]], 5, `Seite ${s}`)) },
    { lv: 2, txt: "Spanne ein Quadrat mit Seitenlänge 4.", cols: 1, items: [ZEICHNE([[0, 0], [0, 4], [4, 4], [4, 0]], 6)] },
   ], more: "zeich" },
 /* S. 9 */
 { t: "Rechtecke und Dreiecke",
   tasks: [
    { lv: 1, txt: "Spanne ein Rechteck: 5 lang und 2 hoch.", cols: 1, items: [ZEICHNE([[0, 0], [0, 5], [2, 5], [2, 0]], 6)] },
    { lv: 1, txt: "Spanne das Dreieck nach.", cols: 1, items: [AB([[0, 0], [3, 0], [3, 3]], 5), AB([[0, 2], [3, 4], [3, 0]], 5)] },
    { lv: 2, txt: "Spanne ein Rechteck: 3 lang und 1 hoch.", cols: 1, items: [ZEICHNE([[0, 0], [0, 3], [1, 3], [1, 0]], 5)] },
   ], more: "zeich" },
 /* S. 10 */
 { t: "Figuren abzeichnen", foot: "Startpunkt in beiden Brettern markieren.",
   tip: { l: ["Ich suche einen Startpunkt. Dann zähle ich: 3 nach oben, 3 nach rechts …"] },
   tasks: [
    { lv: 1, txt: "Zeichne ab.", cols: 1, items: [AB([[0, 0], [0, 2], [1, 2], [1, 3], [3, 3], [3, 0]]), AB([[0, 1], [0, 3], [2, 3], [2, 4], [4, 4], [4, 0], [2, 0], [2, 1]])] },
    { lv: 2, txt: "", cols: 1, items: [AB([[0, 0], [0, 4], [1, 4], [1, 1], [4, 1], [4, 0]])] },
   ], more: "zeich" },
 /* S. 11 */
 { t: "Schräge Linien", foot: "Schräge Linien: erst den Endpunkt suchen, dann verbinden.",
   tasks: [
    { lv: 1, txt: "Zeichne ab.", cols: 1, items: [AB([[0, 2], [2, 4], [4, 2], [2, 0]]), AB([[0, 0], [0, 4], [4, 2]])] },
    { lv: 2, txt: "", cols: 1, items: [AB([[0, 1], [0, 3], [2, 4], [4, 3], [4, 1], [2, 0]])] },
   ], more: "zeich" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele Quadrate sind es?", cols: 2, items: [{ fig: { plain: true, polys: [SQ(5, 20, 30), SQ(35, 20, 30), SQ(65, 20, 30)], w: 100, h: 70 }, e: ["[3] Quadrate"] }, { fig: { plain: true, polys: [SQ(10, 10, 30), SQ(40, 10, 30), SQ(10, 40, 30), SQ(40, 40, 30), SQ(10, 10, 60)], w: 80, h: 80 }, e: ["[5] Quadrate"] }] },
    { lv: 1, txt: "Welche Figuren sind nur gedreht?", cols: 1, items: [DREH(LL, "b", [[90, 0], [0, 1], [180, 0]])] },
    { lv: 1, txt: "Spanne ein Quadrat und ein Dreieck.", cols: 2, items: [ZEICHNE([[0, 0], [0, 2], [2, 2], [2, 0]], 5, "Quadrat, Seite 2"), ZEICHNE([[0, 0], [2, 0], [2, 2]], 5, "Dreieck wie ein halbes Quadrat")] },
    { lv: 1, txt: "Zeichne ab.", cols: 1, items: [AB([[0, 0], [0, 3], [2, 3], [2, 0]])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zähle Quadrate.", "Ich unterscheide drehen und spiegeln.", "Ich ergänze Figuren und zeichne sie ab."] },
   ] },
];

const MORE = {
  zaehl: { cols: 2, n: 2, gen: () => { const n = rnd(2, 4); return { fig: { polys: Array.from({ length: n }, (_, i) => SQ(5 + i * 25, 20, 25)), w: 110, h: 60 }, e: [`[${n}] Quadrate`] }; } },
  dreh: { cols: 1, n: 1, gen: () => FALSCH(pick([LL, FL, ZZ]), pick(["b", "g", "y"]), [0, 90, 180, 270, 0], rnd(0, 4)) },
  muster: { cols: 1, n: 1, gen: () => ({ seq: SEQ(rep(["q:ol", "q:or", "q:ur", "q:ul"], 8), 3) }) },
  zeich: { cols: 1, n: 1, gen: () => { const w = rnd(1, 4), h = rnd(1, 3); return AB([[0, 0], [0, w], [h, w], [h, 0]]); } },
};
