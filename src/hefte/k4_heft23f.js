/* Klasse 4 · Heft 23 F · Flächeninhalt und Umfang (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Geometrie/F-Hefte/Heft23F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   KF(Zeilen): Kästchenfigur aus Strings ("110" …), Fläche und Umfang werden daraus berechnet · GEO/GEOL = Geobrett */
const HEFT = {
  id: "k4heft23f", nr: "23 F", klasse: 4, version: 1,
  title: "Flächeninhalt und Umfang",
  sub: "Kästchen zählen, vergleichen, Reihen, cm² und m², Rechteck berechnen, Umfang, Zaun, Geobrett · in kleinen Schritten",
  tool: ["lin"],
  hint: "Tipp: Fläche ausmalen, Umfang als Rand nachfahren. Jede Kästchenlänge am Rand einmal zählen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Karopapier, Buntstifte, Lineal und ein Geobrett sollten bereitliegen."],
    ["Aufbau", "Kästchen zählen → vergleichen → gleich große Flächen → in Reihen zählen (Malaufgabe) → cm² als großes Quadrat → Rechteck mit Länge · Breite → m² im Alltag → Umfang als Rand zählen → Umfang als Summe der Seiten → Sachaufgaben → Geobrett."],
    ["Typische Hürden", "Viele Kinder verwechseln Flächeninhalt und Umfang. Die Farbe hilft: Fläche ausmalen, Umfang als Rand nachfahren. · Beim Zählen am Rand werden Ecken oft doppelt gezählt; die Kinder sollen jede Kästchenlänge mit einem Strich markieren."],
    ["Interaktive Umsetzung", "Kästchenfiguren werden gezählt, die größere Fläche angetippt. Gleich große Flächen und Figuren mit vorgegebener Fläche oder vorgegebenem Umfang werden am Geobrett gespannt (die Form ist dabei angegeben). Fläche und Umfang am Geobrett werden an der gespannten Figur abgezählt."],
  ],
};
/** Kästchenfigur */
/** Geobrett mit (x, y) = (nach rechts, nach unten); die Engine erwartet (Zeile, Spalte) */
const xy = v => v.map(([x, y]) => [y, x]);
const GEOX = (v, n) => GEO(xy(v), n), GEOLX = (v, n, a) => GEOL(xy(v), n, a);
const cellsOf = rows => rows.flatMap((r, y) => [...r].map((c, x) => c !== "0" ? [x, y] : null).filter(Boolean));
const area = rows => cellsOf(rows).length;
const umf = rows => { const on = (x, y) => rows[y] && rows[y][x] && rows[y][x] !== "0"; return cellsOf(rows).reduce((s, [x, y]) => s + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !on(x + dx, y + dy)).length, 0); };
const KSVG = (rows, d = 16, fill = "#9ccbf0", rand) => { const W = Math.max(...rows.map(r => r.length)), H = rows.length; let s = `<svg viewBox="-2 -2 ${W * d + 4} ${H * d + 4}" width="${W * d + 4}" aria-hidden="true">`;
  cellsOf(rows).forEach(([x, y]) => { s += `<rect x="${x * d}" y="${y * d}" width="${d}" height="${d}" fill="${fill}" stroke="#4a6f8f" stroke-width="1"/>`; });
  if (rand) { const on = (x, y) => rows[y] && rows[y][x] && rows[y][x] !== "0"; cellsOf(rows).forEach(([x, y]) => { if (!on(x, y - 1)) s += `<line x1="${x * d}" y1="${y * d}" x2="${x * d + d}" y2="${y * d}" stroke="#d9534f" stroke-width="2.5"/>`; if (!on(x, y + 1)) s += `<line x1="${x * d}" y1="${y * d + d}" x2="${x * d + d}" y2="${y * d + d}" stroke="#d9534f" stroke-width="2.5"/>`; if (!on(x - 1, y)) s += `<line x1="${x * d}" y1="${y * d}" x2="${x * d}" y2="${y * d + d}" stroke="#d9534f" stroke-width="2.5"/>`; if (!on(x + 1, y)) s += `<line x1="${x * d + d}" y1="${y * d}" x2="${x * d + d}" y2="${y * d + d}" stroke="#d9534f" stroke-width="2.5"/>`; }); }
  return s + "</svg>"; };
const KF = rows => ({ html: KSVG(rows), e: [`[${area(rows)}] Kästchen`], lab: `Kästchen ${rows.join("/")}` });
const VGL = (a, b) => ({ bw: BW([{ html: KSVG(a) }, { html: KSVG(b) }], area(a) > area(b) ? 0 : 1), e: [`[${area(a)}] und [${area(b)}] Kästchen`], lab: "Größere Fläche" });
const rect = (l, b) => Array(b).fill("1".repeat(l));
const REIHE = (r, je) => ({ html: KSVG(rect(je, r)), e: [`${r} Reihen mit je ${je}`, `[${r}] · [${je}] = [${r * je}]`], small: true, lab: `Reihen ${r} · ${je}` });
const CM2 = (l, b) => ({ html: KSVG(rect(l, b), 28, "#f7d88b"), e: [`[${l * b}] cm²`], lab: `cm² ${l}·${b}` });
const KCM = n => ({ e: [`${n} cm² = [${4 * n}] Kästchen`] });
const RECH = (l, b) => ({ lang: LANG([["strecke", l]], true), html: KSVG(rect(l, b), 28, "#f7d88b"), e: [`Länge: [${l}] cm, Breite: [${b}] cm`, `[${l}] · [${b}] = [${l * b}] cm²`], small: true, lab: `Rechteck ${l}·${b}` });
const FL = (l, b) => ({ e: [`${l} cm lang, ${b} cm breit:`, `${l} · ${b} = [${l * b}] cm²`], small: true, lab: `Fläche ${l}·${b}` });
const EINH = (s, m2) => ({ e: [s], choice: { q: "", opts: ["cm²", "m²"], ok: m2 ? 1 : 0 }, small: true, lab: s });
const RAUM = (name, l, b) => ({ html: KSVG(rect(l, b), 14, "#c9e6c0"), e: [`${name}: [${l}] · [${b}] = [${l * b}] m²`], small: true, lab: `Raum ${name}` });
const UMF = rows => ({ html: KSVG(rows, 16, "#9ccbf0", true), e: [`[${umf(rows)}] Kästchenlängen`], lab: `Umfang ${rows.join("/")}` });
const UR = (l, b) => ({ e: [`${l} cm lang, ${b} cm breit:`, `${l} + ${b} + ${l} + ${b} = [${2 * (l + b)}] cm`], small: true, lab: `Umfang ${l}·${b}` });
const UMISS = (l, b) => ({ html: KSVG(rect(l, b), 28, "#f7d88b"), e: [`Umfang: [${2 * (l + b)}] cm`], lab: `Umfang messen ${l}·${b}` });
const ZAUN = (t, l, b) => ({ html: `<div class="sbox">${t}</div>`, e: [`${l} + ${b} + ${l} + ${b} = [${2 * (l + b)}]`, `Antwort: [${2 * (l + b)}] m Zaun`], small: true, lab: t });
const FU = (s, u) => ({ e: [s], choice: { q: "", opts: ["Fläche", "Umfang"], ok: u ? 1 : 0 }, small: true, lab: s });
/* Geobrett: Polygone mit achsenparallelen Seiten */
const garea = v => Math.abs(v.reduce((s, [x, y], i) => { const [x2, y2] = v[(i + 1) % v.length]; return s + x * y2 - x2 * y; }, 0)) / 2;
const gumf = v => v.reduce((s, [x, y], i) => { const [x2, y2] = v[(i + 1) % v.length]; return s + Math.abs(x2 - x) + Math.abs(y2 - y); }, 0);
const GF = v => ({ geo: GEOX(v, 5), e: [`[${garea(v)}] Quadrate`], lab: `Geobrett Fläche ${garea(v)}` });
const GU = v => ({ geo: GEOX(v, 5), e: [`Umfang: [${gumf(v)}]`], lab: `Geobrett Umfang ${gumf(v)}` });
const SPANN = (v, txt, n = 5) => ({ html: `<span>${txt}</span>`, geo: GEOLX(v, n, true), lab: txt });
const GL = (a, b, txt) => ({ multi: [{ html: KSVG(a) }, { geo: GEOLX(b, 5, true) }], ops: ["→"], e: [`Beide haben [${area(a)}] Kästchen.`], html: `<span>${txt}</span>`, lab: txt });

const PAGES = [
 /* S. 2 */
 { t: "Kästchen zählen",
   tip: { l: ["Ich zähle die Kästchen.", "Ich mache an jedes gezählte Kästchen einen Punkt."], eq: KSVG(["111", "011"]) },
   tasks: [
    { lv: 1, txt: "Wie viele Kästchen sind es?", cols: 4, items: [["11", "11"], ["1111"], ["111", "111"], ["110", "111"]].map(KF) },
    { lv: 2, txt: "", cols: 4, items: [["010", "111", "010"], ["111", "100", "110"], ["11", "01", "11"], ["1110", "0011"]].map(KF) },
    { lv: 2, txt: "", cols: 4, items: [["1111", "1111"], ["11", "11", "11"], ["011", "110", "110"], ["111", "010", "010", "010"]].map(KF) },
   ], more: "kf" },
 /* S. 3 */
 { t: "Flächen vergleichen",
   tip: { l: ["Die Fläche mit mehr Kästchen ist größer."] },
   tasks: [
    { lv: 1, txt: "Zähle. Welche Fläche ist größer? Tippe an.", cols: 2, items: [VGL(["111", "111"], ["1111", "111"]), VGL(["111", "011"], ["11", "11", "11"])] },
    { lv: 2, txt: "", cols: 2, items: [VGL(["11111", "11111"], ["111", "111", "111"]), VGL(["1111", "1111"], ["111", "111", "111"])] },
    { lv: 2, txt: "Diese Flächen sind gleich groß. Wie viele Kästchen hat jede?", cols: 3, items: [["1111", "1111"], ["11", "11", "11", "11"], ["111", "101", "111"]].map(KF) },
   ], more: "vgl" },
 /* S. 4 */
 { t: "Gleich groß",
   tip: { l: ["Gleich groß heißt: gleich viele Kästchen.", "Die Form kann anders sein."] },
   tasks: [
    { lv: 1, txt: "Spanne eine andere Fläche mit gleich vielen Kästchen.", cols: 1, items: [GL(["111", "111"], [[0, 0], [2, 0], [2, 3], [0, 3]], "Spanne ein Rechteck: 2 lang, 3 hoch."), GL(["1111"], [[0, 0], [2, 0], [2, 2], [0, 2]], "Spanne ein Quadrat: 2 lang.")] },
    { lv: 2, txt: "Spanne zwei verschiedene Rechtecke mit 8 Kästchen.", cols: 1, items: [SPANN([[0, 0], [4, 0], [4, 2], [0, 2]], "Rechteck: 4 lang, 2 hoch"), SPANN([[0, 0], [2, 0], [2, 4], [0, 4]], "Rechteck: 2 lang, 4 hoch")] },
   ] },
 /* S. 5 */
 { t: "Mit Reihen rechnen",
   tip: { l: ["Ich zähle schneller: 3 Reihen mit je 4 Kästchen."], eq: "3 · 4 = 12" },
   tasks: [
    { lv: 1, txt: "Rechne mit Reihen.", cols: 3, items: [[2, 5], [3, 3], [4, 2]].map(([r, j]) => REIHE(r, j)) },
    { lv: 2, txt: "", cols: 3, items: [[2, 7], [3, 6], [5, 4]].map(([r, j]) => REIHE(r, j)) },
    { lv: 2, txt: "3 Reihen mit je 5 Kästchen. Wie viele sind es?", cols: 1, items: [{ e: ["3 · 5 = [15]"] }] },
   ], more: "reihe" },
 /* S. 6 */
 { t: "Quadratzentimeter",
   tip: { l: ["1 cm² ist ein Quadrat mit 1 cm Seitenlänge.", "Im Heft sind das 4 Kästchen."], eq: "1 cm²" },
   tasks: [
    { lv: 1, txt: "Wie viele cm² sind es? Zähle die großen Quadrate.", cols: 2, items: [[3, 1], [2, 2], [3, 2], [4, 2]].map(([l, b]) => CM2(l, b)) },
    { lv: 2, txt: "Wie viele Kästchen sind es?", cols: 3, items: [1, 2, 3, 5, 10, 6].map(KCM) },
   ], more: "cm2" },
 /* S. 7 */
 { t: "Rechteck berechnen",
   tip: { l: ["Flächeninhalt eines Rechtecks:", "Länge · Breite."], eq: "4 cm · 2 cm = 8 cm²" },
   tasks: [
    { lv: 1, txt: "Miss Länge und Breite. Berechne den Flächeninhalt.", cols: 2, items: [[4, 2], [3, 3], [5, 1], [4, 3]].map(([l, b]) => RECH(l, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: [[5, 2], [6, 3], [4, 4]].map(([l, b]) => FL(l, b)) },
   ], more: "fl" },
 /* S. 8 */
 { t: "Quadratmeter",
   tip: { l: ["Große Flächen messe ich in m²,", "kleine Flächen in cm²."] },
   tasks: [
    { lv: 1, txt: "cm² oder m²?", cols: 2, items: [["Fußboden im Klassenzimmer", 1], ["Briefmarke", 0], ["Schulhof", 1], ["Buchseite", 0], ["Handy", 0], ["Garten", 1]].map(([s, m]) => EINH(s, m)) },
    { lv: 2, txt: "Ein Kästchen ist 1 m². Wie groß sind die Räume?", cols: 2, items: [["Bad", 4, 3], ["Küche", 5, 3], ["Zimmer", 5, 4], ["Flur", 4, 4]].map(x => RAUM(...x)) },
   ] },
 /* S. 9 */
 { t: "Umfang zählen",
   tip: { l: ["Der Umfang ist der Weg rund um die Fläche.", "Ich zähle die Kästchenlängen am Rand."], eq: KSVG(["111"], 16, "#9ccbf0", true) + " 8" },
   tasks: [
    { lv: 1, txt: "Der Rand ist rot. Wie groß ist der Umfang?", cols: 3, items: [["1111", "1111"], ["111", "111"], ["11", "11", "11"]].map(UMF) },
    { lv: 2, txt: "", cols: 3, items: [["11111"], ["110", "111"], ["111", "111", "111"], ["1111", "1111", "1111"], ["111", "100", "111"], ["0110", "1111", "0110"]].map(UMF) },
   ], more: "umf" },
 /* S. 10 */
 { t: "Umfang berechnen",
   tip: { l: ["Rechteck 5 cm lang, 2 cm breit:", "5 + 2 + 5 + 2 = 14. Der Umfang ist 14 cm."] },
   tasks: [
    { lv: 1, txt: "Berechne den Umfang.", cols: 2, items: [[4, 2], [6, 3], [5, 5], [8, 1], [7, 4]].map(([l, b]) => UR(l, b)) },
    { lv: 2, txt: "Miss und rechne.", cols: 2, items: [[3, 2], [4, 1], [2, 2], [5, 2]].map(([l, b]) => UMISS(l, b)) },
   ], more: "ur" },
 /* S. 11 */
 { t: "Zaun und Rand",
   tip: { l: ["Für einen Zaun rechne ich alle Seiten zusammen."] },
   tasks: [
    { lv: 1, txt: "Wie viel Meter Zaun braucht man?", cols: 1, items: [ZAUN("Ein Beet ist 5 m lang und 3 m breit.", 5, 3), ZAUN("Ein Hof ist 10 m lang und 8 m breit.", 10, 8)] },
    { lv: 2, txt: "", cols: 1, items: [ZAUN("Ein quadratischer Garten hat 6 m Seitenlänge.", 6, 6), ZAUN("Ein Spielplatz ist 20 m lang und 15 m breit.", 20, 15), ZAUN("Ein Pool ist 8 m lang und 4 m breit.", 8, 4)] },
    { lv: 2, txt: "Was wird gesucht?", cols: 2, items: [["Ein Zaun um die Wiese", 1], ["Teppich für den Boden", 0], ["Ein Rahmen um das Bild", 1], ["Farbe für eine Wand", 0], ["Eine Borte um die Tischdecke", 1]].map(([s, u]) => FU(s, u)) },
   ] },
 /* S. 12 */
 { t: "Geobrett: Fläche",
   tip: { l: ["Am Geobrett zähle ich die kleinen Quadrate innen."], vis: { geo: GEOX([[0, 0], [2, 0], [2, 2], [0, 2]], 5) } },
   tasks: [
    { lv: 1, txt: "Wie viele Quadrate sind innen?", cols: 3, items: [[[0, 0], [3, 0], [3, 2], [0, 2]], [[0, 0], [4, 0], [4, 1], [0, 1]], [[0, 0], [3, 0], [3, 1], [2, 1], [2, 2], [0, 2]], [[0, 0], [3, 0], [3, 3], [0, 3]], [[0, 0], [4, 0], [4, 2], [3, 2], [3, 3], [0, 3]], [[0, 0], [4, 0], [4, 3], [2, 3], [2, 2], [0, 2]]].map(GF) },
    { lv: 2, txt: "Spanne eine Figur mit 6 Quadraten und eine mit 9 Quadraten.", cols: 1, items: [SPANN([[0, 0], [3, 0], [3, 2], [0, 2]], "6 Quadrate: Rechteck 3 lang, 2 hoch"), SPANN([[0, 0], [3, 0], [3, 3], [0, 3]], "9 Quadrate: Quadrat 3 lang")] },
   ] },
 /* S. 13 */
 { t: "Geobrett: Umfang",
   tip: { l: ["Für den Umfang zähle ich die Abstände von Nagel zu Nagel rundherum."], vis: { geo: GEOX([[0, 0], [2, 0], [2, 2], [0, 2]], 5) }, r: ["Umfang 8"] },
   tasks: [
    { lv: 1, txt: "Wie groß ist der Umfang?", cols: 3, items: [[[0, 0], [3, 0], [3, 2], [0, 2]], [[0, 0], [3, 0], [3, 1], [0, 1]], [[0, 0], [4, 0], [4, 2], [0, 2]], [[0, 0], [3, 0], [3, 3], [0, 3]], [[0, 0], [4, 0], [4, 3], [0, 3]], [[0, 0], [4, 0], [4, 3], [2, 3], [2, 2], [0, 2]]].map(GU) },
    { lv: 2, txt: "Spanne eine Figur mit dem Umfang 10.", cols: 1, items: [SPANN([[0, 0], [3, 0], [3, 2], [0, 2]], "Umfang 10: Rechteck 3 lang, 2 hoch")] },
   ] },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele Kästchen?", cols: 2, items: [["111", "110"], ["1111", "1111"]].map(KF) },
    { lv: 1, txt: "Berechne den Flächeninhalt.", cols: 1, items: [FL(5, 3)] },
    { lv: 2, txt: "Berechne den Umfang.", cols: 1, items: [UR(6, 2)] },
    { lv: 2, txt: "Wie groß ist der Umfang?", cols: 1, items: [UMF(["111", "111"])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zähle und vergleiche Flächen.", "Ich berechne den Flächeninhalt eines Rechtecks.", "Ich bestimme den Umfang."] },
   ] },
];

const rr = () => Array.from({ length: rnd(2, 3) }, () => [...Array(rnd(3, 4))].map(() => "1").join(""));
const MORE = {
  kf: { cols: 3, n: 3, gen: () => KF(rr()) },
  vgl: { cols: 2, n: 2, gen: () => { let a = rr(), b = rr(); while (area(a) === area(b)) b = rr(); return VGL(a, b); } },
  reihe: { cols: 3, n: 3, gen: () => REIHE(rnd(2, 5), rnd(2, 7)) },
  cm2: { cols: 3, n: 3, gen: () => KCM(rnd(2, 12)) },
  fl: { cols: 3, n: 3, gen: () => FL(rnd(2, 9), rnd(1, 6)) },
  umf: { cols: 3, n: 3, gen: () => UMF(rr()) },
  ur: { cols: 2, n: 2, gen: () => UR(rnd(2, 12), rnd(1, 8)) },
};
