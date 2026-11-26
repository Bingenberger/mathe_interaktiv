/* Heft 40 F · Flächen und Geobrett (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft40F_Flaechen_und_Geobrett.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft40f", nr: "40 F", version: 1,
  title: "Flächen und Geobrett",
  sub: "Dreieck, Kreis, Quadrat, Rechteck, nachzeichnen, auslegen und spannen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Zähle die Ecken. Vergleiche die Seiten.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu."],
    ["Aufbau", "Dreieck/Kreis → Quadrat/Rechteck → benennen mit Auswahl und Wortkasten → nachzeichnen auf Punktpapier → Plättchen auf Figuren mit sichtbaren Linien legen, dann ohne Linien → Geobrett nachspannen → Ecken zählen."],
    ["Typische Hürden", "Gedrehte Quadrate werden „Raute“ genannt: Blatt drehen, bis die Seite unten liegt. · Rechteck und Quadrat: Seiten mit Papierstreifen vergleichen. · Am Punktpapier wird verrutscht: Ecken zuerst als Punkte markieren. · Am Geobrett: Nägel von links und von oben abzählen."],
    ["Interaktive Umsetzung", "„Zeichne nach“ wird auf einem Nagelbrett gemacht: die Ecken antippen, zum Schluss wieder die erste; die Figur darf an jeder Stelle des Bretts liegen. Auslegen mit Plättchen und „Suche im Klassenzimmer“ bleiben Handlungsaufgaben."],
  ],
};
const NAME = { tr: "Dreieck", ci: "Kreis", sq: "Quadrat", re: "Rechteck" };
const FSVG = { ci: '<circle cx="30" cy="25" r="20"', sq: '<rect x="10" y="5" width="40" height="40"', tr: '<path d="M30 5 L52 45 L8 45Z"', re: '<rect x="4" y="13" width="52" height="24"', td: '<path d="M30 45 L52 5 L8 5Z"' };
const COL = { tr: "#7cbf5a", td: "#7cbf5a", ci: "#f4c542", sq: "#5b9bd5", re: "#f39a3d" };
const FORM = (f, bunt) => `<svg viewBox="0 0 60 50" width="70">${FSVG[f]} fill="${bunt ? COL[f] : "#fff"}" stroke="#333" stroke-width="2"/></svg>`;
const WIE = (f, opts) => ({ html: FORM(f, true), choice: { q: "", opts: opts.map(o => NAME[o]), ok: opts.indexOf(f === "td" ? "tr" : f) }, lab: `Form ${f}` });
const SCHREIB = f => ({ html: FORM(f), e: [`[${NAME[f]}]`], lab: `Name ${NAME[f]}` });
const QJ = (w, hh, ja) => ({ html: `<svg viewBox="0 0 70 60" width="80"><rect x="${35 - w / 2}" y="${30 - hh / 2}" width="${w}" height="${hh}" fill="#fff" stroke="#333" stroke-width="2"/></svg>`, choice: { q: "", opts: ["ja", "nein"], ok: ja ? 0 : 1, hint: "Sind alle Seiten gleich lang?" } });
const NACH = (v, n = 5) => ({ multi: [{ geo: GEO(v, n) }, { geo: GEOL(v, n, true) }], ops: ["→"], lab: "Nachzeichnen" });
const ECK = (v, n) => ({ geo: GEO(v), e: [`[${n}] Ecken`], lab: `Ecken ${n}` });
const LEGE = (fig, txt, q, d) => ({ fig, e: [`${txt}: Quadrate [${q}], Dreiecke [${d}]`], small: true, lab: "Auslegen" });
const HAUS = { polys: [[[10, 60], [60, 60], [60, 120], [10, 120]], [[60, 60], [110, 60], [110, 120], [60, 120]], [[10, 60], [60, 10], [60, 60]], [[60, 10], [110, 60], [60, 60]]], outline: [[10, 60], [60, 10], [110, 60], [110, 120], [10, 120]], w: 120, h: 130 };
const RAUTE = { polys: [[[60, 10], [60, 70], [10, 70]], [[60, 10], [110, 70], [60, 70]], [[10, 70], [60, 70], [60, 130]], [[60, 70], [110, 70], [60, 130]]], outline: [[60, 10], [110, 70], [60, 130], [10, 70]], w: 120, h: 140 };

const PAGES = [
 /* S. 2 */
 { t: "Dreieck und Kreis", foot: "Formen mit dem Finger umfahren und Ecken zählen.",
   tip: { l: ["Ein Dreieck hat 3 Ecken.", "Ein Kreis hat keine Ecke."], eq: FORM("tr", true) + FORM("ci", true) },
   tasks: [
    { lv: 1, txt: "Male die Dreiecke grün und die Kreise gelb: Tippe jede Form an.", cols: 1, items: [{ farbe: FARBE([["tr", 40, 40, 46, 0, "g"], ["ci", 110, 40, 42, 0, "y"], ["tr", 180, 40, 36, 180, "g"], ["ci", 245, 40, 30, 0, "y"], ["tr", 320, 40, 40, 270, "g"], ["ci", 60, 110, 34, 0, "y"], ["tr", 140, 110, 44, 90, "g"], ["ci", 220, 110, 46, 0, "y"], ["tr", 310, 110, 32, 0, "g"]], ["g", "y"]), lab: "Anmalen" }] },
    { lv: 1, txt: "Zähle.", cols: 2, items: [{ e: ["Dreiecke: [5]"] }, { e: ["Kreise: [4]"] }] },
    { lv: 1, txt: "Zeichne das Dreieck noch einmal: Tippe die Ecken an.", cols: 1, items: [NACH([[0, 0], [2, 0], [2, 2]], 4)] },
   ], more: "name" },
 /* S. 3 */
 { t: "Quadrat und Rechteck", foot: "Seiten mit einem Papierstreifen vergleichen.",
   tip: { l: ["Ein Quadrat hat 4 gleich lange Seiten.", "Ein Rechteck hat 2 lange und 2 kurze Seiten."], eq: FORM("sq", true) + FORM("re", true) },
   tasks: [
    { lv: 1, txt: "Male die Quadrate blau und die Rechtecke orange.", cols: 1, items: [{ farbe: FARBE([["sq", 40, 40, 44, 0, "b"], ["re", 120, 40, 40, 0, "o"], ["sq", 200, 40, 28, 0, "b"], ["rv", 270, 40, 36, 0, "o"], ["re", 50, 110, 30, 0, "o"], ["sq", 135, 110, 44, 0, "b"], ["re", 220, 110, 42, 0, "o"], ["sq", 310, 110, 36, 45, "b"]], ["b", "o"]), lab: "Anmalen" }] },
    { lv: 1, txt: "Zähle.", cols: 2, items: [{ e: ["Quadrate: [4]"] }, { e: ["Rechtecke: [4]"] }] },
    { lv: 1, txt: "Zeichne das Quadrat und das Rechteck noch einmal.", cols: 1, items: [NACH([[0, 0], [0, 2], [2, 2], [2, 0]], 5), NACH([[0, 0], [0, 3], [1, 3], [1, 0]], 5)] },
    { lv: 2, txt: "Ist das ein Quadrat? Tippe an.", cols: 4, items: [QJ(40, 40, 1), QJ(50, 28, 0), QJ(20, 50, 0), QJ(44, 44, 1)] },
   ], more: "name" },
 /* S. 4 */
 { t: "Formen benennen",
   tasks: [
    { lv: 1, txt: "Wie heißt die Form? Tippe an.", cols: 3, items: [WIE("tr", ["tr", "ci"]), WIE("sq", ["re", "sq"]), WIE("ci", ["ci", "sq"]), WIE("re", ["tr", "re"]), WIE("td", ["sq", "tr"]), WIE("sq", ["sq", "ci"])] },
    { lv: 1, txt: "Schreibe den Namen: Dreieck, Kreis, Quadrat, Rechteck.", cols: 4, items: ["ci", "re", "tr", "sq"].map(SCHREIB) },
    { lv: 2, txt: "Wie heißt die Form? Tippe an.", cols: 3, items: [WIE("ci", ["ci", "tr"]), WIE("re", ["sq", "re"]), WIE("tr", ["tr", "ci"])] },
   ], more: "name" },
 /* S. 5 */
 { t: "Formen zeichnen", foot: "Erst die Ecken als Punkte markieren, dann verbinden.",
   tip: { l: ["Ich zeichne von Punkt zu Punkt."] },
   tasks: [
    { lv: 1, txt: "Zeichne das Quadrat noch einmal.", cols: 1, items: [NACH([[1, 1], [1, 3], [3, 3], [3, 1]])] },
    { lv: 1, txt: "Zeichne das Rechteck noch einmal.", cols: 1, items: [NACH([[1, 0], [1, 4], [3, 4], [3, 0]])] },
    { lv: 1, txt: "Zeichne das Dreieck noch einmal.", cols: 1, items: [NACH([[0, 2], [3, 4], [3, 0]])] },
    { lv: 2, txt: "Spanne ein Haus aus einem Quadrat und einem Dreieck.", cols: 1, items: [NACH([[0, 2], [2, 4], [4, 4], [4, 0], [2, 0]])] },
   ], more: "geo" },
 /* S. 6 */
 { t: "Plättchen legen", foot: "Plättchen direkt auf die Figur legen.",
   tip: { l: ["Die Linien zeigen die Plättchen."], vis: { fig: { polys: [[[10, 10], [60, 10], [60, 60], [10, 60]], [[60, 10], [110, 60], [60, 60]]], outline: [[10, 10], [60, 10], [110, 60], [10, 60]], w: 120, h: 70 } } },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Plättchen auf die Figur. Wie viele brauchst du?", cols: 2, items: [LEGE(HAUS, "Haus", 2, 2), LEGE(RAUTE, "Raute", 0, 4)] },
    { lv: 2, txt: "Lege nach.", cols: 1, items: [{ e: ["Ein großes Quadrat und ein großes Dreieck: zusammen [2] Plättchen."], small: true }, { e: ["4 kleine Quadrate ergeben ein großes [Quadrat]."], small: true }, { e: ["2 große Dreiecke: Das sind [2] Plättchen."], small: true }] },
   ], more: "geo" },
 /* S. 7 */
 { t: "Geobrett", foot: "Nagel für Nagel abzählen: von links, von oben.",
   tasks: [
    { lv: 1, mat: true, txt: "Spanne nach.", cols: 1, items: [NACH([[0, 2], [4, 4], [4, 0]]), NACH([[1, 1], [1, 3], [3, 3], [3, 1]]), NACH([[1, 0], [1, 4], [3, 4], [3, 0]])] },
    { lv: 2, txt: "Und diese Figur?", cols: 1, items: [NACH([[0, 0], [0, 4], [4, 2]])] },
   ], more: "geo" },
 /* S. 8 */
 { t: "Ecken zählen",
   tip: { l: ["Ich zähle die Ecken und tippe jede an."], vis: { geo: GEO([[0, 2], [4, 4], [4, 0]]) }, r: ["3 Ecken"] },
   tasks: [
    { lv: 1, txt: "Wie viele Ecken?", cols: 4, items: [ECK([[0, 2], [4, 4], [4, 0]], 3), ECK([[0, 0], [0, 4], [4, 4], [4, 0]], 4), ECK([[0, 2], [2, 4], [4, 3], [4, 1], [2, 0]], 5), ECK([[0, 1], [0, 3], [2, 4], [4, 3], [4, 1], [2, 0]], 6)] },
    { lv: 2, txt: "Und hier? Wie viele Ecken?", cols: 4, items: [ECK([[0, 0], [0, 4], [3, 4], [3, 0]], 4), ECK([[0, 1], [4, 3], [4, 0]], 3), ECK([[0, 1], [0, 3], [2, 4], [4, 3], [4, 1], [2, 0]], 6), ECK([[0, 0], [0, 4], [2, 2], [4, 4], [4, 0]], 5)] },
    { lv: 1, txt: "Spanne ein Dreieck und ein Viereck.", cols: 2, items: [{ geo: GEOL([[0, 0], [4, 4], [4, 0]], 5, true), html: "<span>Dreieck: oben links, unten rechts, unten links</span>", lab: "Dreieck" }, { geo: GEOL([[0, 0], [0, 4], [4, 4], [4, 0]], 5, true), html: "<span>Viereck: die vier Ecken des Bretts</span>", lab: "Viereck" }] },
   ], more: "ecken" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie heißt die Form?", cols: 2, items: [WIE("ci", ["ci", "tr"]), WIE("re", ["sq", "re"])] },
    { lv: 1, txt: "Zeichne das Quadrat noch einmal.", cols: 1, items: [NACH([[1, 1], [1, 3], [3, 3], [3, 1]])] },
    { lv: 1, txt: "Wie viele Ecken?", cols: 1, items: [ECK([[0, 2], [2, 4], [4, 3], [4, 1], [2, 0]], 5)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Dreieck, Kreis, Quadrat und Rechteck.", "Ich zeichne Formen nach.", "Ich lege mit Plättchen.", "Ich spanne am Geobrett."] },
   ] },
];

const MORE = {
  name: { cols: 4, n: 4, gen: () => { const f = pick(["tr", "ci", "sq", "re"]); return Math.random() < .5 ? SCHREIB(f) : WIE(f, [f, pick(["tr", "ci", "sq", "re"].filter(x => x !== f))].sort()); } },
  geo: { cols: 1, n: 1, gen: () => { const w = rnd(1, 3), hh = rnd(1, 3); return NACH([[0, 0], [0, w], [hh, w], [hh, 0]]); } },
  ecken: { cols: 2, n: 2, gen: () => pick([ECK([[0, 2], [4, 4], [4, 0]], 3), ECK([[0, 0], [0, 4], [4, 4], [4, 0]], 4), ECK([[0, 2], [2, 4], [4, 3], [4, 1], [2, 0]], 5)]) },
};
