/* Klasse 1 · Heft 34 F · Flächen, Auslegen und Muster (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft34F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   FORMEN/ANZ/MUST wie Heft 30 F · UNTEN(Körper) Grundfläche wählen · AUSQ Auslegen mit Quadraten/Dreiecken · WINK Winkelsteine · AB Geobrett abzeichnen */
const HEFT = {
  id: "k1heft34f", nr: "34 F", klasse: 1, version: 1,
  title: "Flächen, Auslegen und Muster",
  sub: "Flächen sortieren, Auslegen, Winkelsteine, Muster, Geobrett · in kleinen Schritten",
  tool: ["geo", "karo"],
  hint: "Tipp: Ecken zählen! Ein Quadrat kann man in 2 Dreiecke teilen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die ebene Formen noch nicht sicher unterscheiden und beim Auslegen den Überblick verlieren. Plättchen, Winkelsteine, Körpermodelle und ein Geobrett machen die Aufgaben greifbar."],
    ["Aufbau", "Formen nach Farbe anmalen und zählen → Grundflächen von Körpern (Abdruck) → Flächen mit Quadraten und Dreiecken auslegen → Winkelsteine → Farbmuster fortsetzen → Figuren am Geobrett nachspannen."],
    ["Typische Hürden", "Die Grundfläche wird mit der Seitenansicht verwechselt: Körper auf Papier stellen und umfahren. · Beim Auslegen werden Felder doppelt gezählt: jedes Plättchen beim Zählen antippen. · Am Geobrett wird ein Nagel verfehlt: Nägel in Zeile und Spalte abzählen."],
    ["Interaktive Umsetzung", "Formen antippen, jedes Tippen wechselt die Farbe. Anzahlen eintippen. Am Geobrett die Nägel nacheinander antippen. Plättchen, Winkelsteine und Körpermodelle bleiben echtes Material."],
  ],
};
const FC = { ci: "r", tr: "y", sq: "b", rh: "b", re: "g", rv: "g" };
const LEG = `<div class="k1leg"><span>🔴 Kreis</span><span>🟡 Dreieck</span><span>🔵 Quadrat</span><span>🟢 Rechteck</span></div>`;
const FORMEN = (s) => { const L = s.split(" "), step = 360 / L.length; return { html: LEG, farbe: FARBE(L.map((f, i) => { const [k, sz] = f.split(":"); const z = +(sz || 46); return [k === "rh" ? "sq" : k, 10 + step * (i + .5), 75, k === "rh" ? z * .75 : z, k === "rh" ? 45 : k === "tr" && /:/.test(f) ? 90 : 0, FC[k]]; }), ["r", "y", "b", "g"]), lab: "Formen anmalen" }; };
const ANZ = s => { const L = s.split(" "), c = k => L.filter(f => f.split(":")[0] === k || (k === "sq" && f.startsWith("rh")) || (k === "re" && f.startsWith("rv"))).length;
  return { e: [`Kreise: [${c("ci")}]`, `Dreiecke: [${c("tr")}]`, `Quadrate: [${c("sq")}]`, `Rechtecke: [${c("re")}]`], small: true, lab: "Formen zählen" }; };
const KN = { kugel: "Kugel", wuerfel: "Würfel", quader: "Quader", zyl: "Zylinder", pyr: "Pyramide", kegel: "Kegel" };
const KSV = (n, s = 52) => { const P = (d, f) => `<path d="${d}" fill="${f}" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/>`;
  const body = n === "kugel" ? `<circle cx="40" cy="42" r="26" fill="#ef9a9a" stroke="#333" stroke-width="1.5"/><ellipse cx="40" cy="42" rx="26" ry="8" fill="none" stroke="#c66" stroke-width="1"/><circle cx="31" cy="32" r="6" fill="#fff" opacity=".5"/>`
    : n === "wuerfel" ? P("M14 28 L48 28 L48 66 L14 66 Z", "#7fb6e6") + P("M14 28 L28 14 L62 14 L48 28 Z", "#a9d0f2") + P("M48 28 L62 14 L62 52 L48 66 Z", "#4f8fc4")
    : n === "quader" ? P("M6 38 L54 38 L54 62 L6 62 Z", "#9ccc65") + P("M6 38 L20 26 L68 26 L54 38 Z", "#c5e1a5") + P("M54 38 L68 26 L68 50 L54 62 Z", "#7cb342")
    : n === "zyl" ? P("M20 18 L20 64 A20 7 0 0 0 60 64 L60 18 Z", "#f2c94c") + `<ellipse cx="40" cy="18" rx="20" ry="7" fill="#fbe08a" stroke="#333" stroke-width="1.5"/>`
    : n === "pyr" ? P("M40 8 L10 62 L46 72 Z", "#f4b27a") + P("M40 8 L46 72 L70 58 Z", "#d98a4a")
    : P("M40 6 L16 64 A24 8 0 0 0 64 64 Z", "#d7a6ef");
  return `<svg viewBox="0 0 80 80" width="${s}" height="${s}" role="img" aria-label="${KN[n]}">${body}</svg>`; };
const MC = { r: "#e0524f", b: "#4a90d9", g: "#5fb35f", y: "#f2c230", w: "#ffffff" };
const MUST = (unit, len, given) => { const t = Array.from({ length: len }, (_, i) => unit[i % unit.length]).join(""), used = {}; [...unit].forEach(k => used[k] = MC[k]); return { mal: MAL(len, t, used, given), lab: `Muster ${unit}` }; };
const FL = { ci: `<circle cx="14" cy="14" r="10"/>`, tr: `<path d="M14 3 L25 25 L3 25Z"/>`, sq: `<rect x="4" y="4" width="20" height="20"/>`, re: `<rect x="1" y="8" width="26" height="13"/>` };
const FLN = { ci: "Kreis", tr: "Dreieck", sq: "Quadrat", re: "Rechteck" };
const UNTEN = (k, ok) => { const o = ["ci", "tr", "sq", "re"]; return { html: `<div class="k1ref">${KSV(k, 64)}</div>`, bw: BW(o.map(f => ({ html: `<svg viewBox="0 0 28 28" width="34" height="34" role="img" aria-label="${FLN[f]}"><g fill="#fff" stroke="#333" stroke-width="2">${FL[f]}</g></svg>` })), [o.indexOf(ok)]), lab: `Grundfläche ${KN[k]}` }; };
/* AUSQ(w, h, lines, q, d): Fläche w×h Kästchen mit roten Teilungslinien [[x1,y1,x2,y2] …], Lösung q Quadrate, d Dreiecke */
const AUSQ = (w, h, lines, q, d, cut) => ({ html: `<svg viewBox="0 0 ${w * 30 + 4} ${h * 30 + 4}" width="${w * 34}" height="${h * 34}" role="img" aria-label="Fläche zum Auslegen">${cut ? `<path d="${cut}" fill="#fff" stroke="#333" stroke-width="2"/>` : `<rect x="2" y="2" width="${w * 30}" height="${h * 30}" fill="#fff" stroke="#333" stroke-width="2"/>`}${lines.map(([a, b, c, e]) => `<line x1="${2 + a * 30}" y1="${2 + b * 30}" x2="${2 + c * 30}" y2="${2 + e * 30}" stroke="#e0524f" stroke-width="1.5"/>`).join("")}</svg>`, e: [`[${q}] Quadrate`, `[${d}] Dreiecke`], small: true, lab: `Auslegen ${q} Quadrate ${d} Dreiecke` });
const WSV = (cells, cols) => { const w = Math.max(...cells.map(c => c[0])) + 1, h = Math.max(...cells.map(c => c[1])) + 1; return `<svg viewBox="0 0 ${w * 24 + 4} ${h * 24 + 4}" width="${w * 30}" height="${h * 30}" role="img" aria-label="Form aus ${cells.length} Quadraten">${cells.map(([x, y], i) => `<rect x="${2 + x * 24}" y="${2 + y * 24}" width="24" height="24" fill="${cols ? cols[i] : "#f4b6b6"}" stroke="#333" stroke-width="1.5"/>`).join("")}</svg>`; };
const WINK = (cells, n, cols) => ({ html: WSV(cells, cols), e: [`[${n}] Winkelsteine`], small: true, lab: `Form aus ${cells.length} Quadraten` });
const AB = (v, txt) => ({ multi: [{ geo: GEO(v, 4) }, { geo: GEOL(v, 4, true) }], ops: ["→"], lab: txt });
const P = "#f4b6b6", B = "#a9d4e0";

const PAGES = [
 /* S. 2 */
 { t: "Flächen", foot: "Ecken zählen hilft. Je 2 Formen.",
   tip: { l: ["Vierecke haben 4 Ecken. Dreiecke haben 3 Ecken.", "Kreise haben keine Ecken."] },
   tasks: [
    { lv: 1, txt: "Male jede Form in ihrer Farbe an: Tippe die Form an.", cols: 1, items: [FORMEN("sq re ci:52 tr:52 rv tr:40 sq:30 ci:30")] },
    { lv: 1, txt: "Wie viele sind es? Zähle die Formen von Aufgabe 1.", cols: 1, items: [ANZ("sq re ci tr rv tr sq ci")] },
   ], more: "formen" },
 /* S. 3 */
 { t: "Flächen", foot: "Körper auf Papier stellen und umfahren. Die Pyramide steht auf einem Quadrat.",
   tasks: [
    { lv: 1, txt: "Welche Fläche siehst du unten am Körper? Tippe an.", cols: 2, items: [UNTEN("wuerfel", "sq"), UNTEN("zyl", "ci")] },
    { lv: 1, txt: "Welche Fläche siehst du unten am Körper?", cols: 2, items: [UNTEN("quader", "re"), UNTEN("kegel", "ci")] },
    { lv: 2, txt: "Welche Fläche siehst du unten am Körper?", cols: 1, items: [UNTEN("pyr", "sq")] },
   ] },
 /* S. 4 */
 { t: "Auslegen", foot: "Plättchen auflegen und zählen. Ein Quadrat kann man in 2 Dreiecke teilen.",
   tip: { l: ["Ich lege Quadrate in die Form.", "Dann zähle ich."] },
   tasks: [
    { lv: 1, txt: "Wie viele Quadrate passen hinein?", cols: 3, items: [AUSQ(2, 1, [[1, 0, 1, 1]], 2, 0), AUSQ(2, 2, [[1, 0, 1, 2], [0, 1, 2, 1]], 4, 0), AUSQ(3, 1, [[1, 0, 1, 1], [2, 0, 2, 1]], 3, 0)] },
    { lv: 1, txt: "Wie viele Quadrate und Dreiecke passen hinein?", cols: 3, items: [AUSQ(3, 2, [[1, 0, 1, 2], [2, 0, 2, 2], [0, 1, 3, 1]], 6, 0), AUSQ(2, 2, [[1, 1, 1, 2], [0, 1, 2, 1]], 3, 0, "M2 2 H32 V32 H62 V62 H2 Z"), AUSQ(1, 1, [[0, 0, 1, 1]], 0, 2)] },
   ], more: "ausq" },
 /* S. 5 */
 { t: "Bauen mit Winkelsteinen", foot: "Echte Winkelsteine auflegen.",
   tip: { l: ["Ein Winkelstein:", "3 Quadrate."], vis: { html: WSV([[0, 0], [0, 1], [1, 1]]) } },
   tasks: [
    { lv: 1, txt: "Lege mit Winkelsteinen aus. Wie viele Winkelsteine brauchst du?", cols: 3, items: [WINK([[0, 0], [0, 1], [1, 1]], 1), WINK([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], 2, [P, B, B, P, P, B]), WINK([[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [1, 3]], 2, [P, P, P, B, B, B])] },
   ], more: "wink" },
 /* S. 6 */
 { t: "Muster zeichnen", foot: "Muster laut sprechen, dann fortsetzen.",
   tasks: [
    { lv: 1, txt: "Setze das Muster fort: Tippe die Kästchen an.", cols: 1, items: [MUST("rb", 12, 4), MUST("gyy", 12, 3), MUST("bw", 12, 4), MUST("rry", 12, 3)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("gb", 12, 4), MUST("yyw", 12, 3), MUST("brg", 12, 3)] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 1, items: [{ mal: MAL(12, "101010101010010101010101", "#e0524f", 2), lab: "Schachbrettmuster" }] },
   ], more: "must" },
 /* S. 7 */
 { t: "Geobrett", foot: "Erst am Geobrett spannen, dann übertragen.",
   tasks: [
    { lv: 1, txt: "Zeichne die Figur nach: Tippe die Ecken an.", cols: 1, items: [AB([[0, 0], [0, 2], [2, 2], [2, 0]], "Quadrat")] },
    { lv: 1, txt: "Zeichne die Figur nach.", cols: 1, items: [AB([[0, 2], [3, 0], [3, 2]], "Dreieck")] },
    { lv: 1, txt: "Zeichne die Figur nach.", cols: 1, items: [AB([[1, 0], [1, 3], [2, 3], [2, 0]], "Rechteck")] },
   ], more: "geo" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("sq re ci tr")] },
    { lv: 1, txt: "Wie viele sind es?", cols: 1, items: [ANZ("sq re ci tr")] },
    { lv: 1, txt: "Auslegen", cols: 2, items: [AUSQ(2, 2, [[1, 0, 1, 2], [0, 1, 2, 1]], 4, 0), WINK([[0, 0], [0, 1], [1, 1]], 1)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("ry", 12, 4)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Flächen.", "Ich kann Flächen auslegen.", "Ich kann Muster fortsetzen."] },
   ] },
];
const UNITS = ["rb", "gy", "rrb", "byy", "rgb", "bw"];
const MORE = {
  formen: { cols: 1, n: 1, gen: () => FORMEN(Array.from({ length: 6 }, () => ["ci", "tr", "sq", "re"][rnd(0, 3)]).join(" ")) },
  ausq: { cols: 2, n: 2, gen: () => { const w = rnd(1, 4), h = rnd(1, 2), L = []; for (let x = 1; x < w; x++) L.push([x, 0, x, h]); for (let y = 1; y < h; y++) L.push([0, y, w, y]); return AUSQ(w, h, L, w * h, 0); } },
  wink: { cols: 2, n: 2, gen: () => rnd(0, 1) ? WINK([[0, 0], [1, 0], [1, 1]], 1) : WINK([[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]], 2, [P, P, P, B, B, B]) },
  must: { cols: 1, n: 1, gen: () => { const u = UNITS[rnd(0, UNITS.length - 1)]; return MUST(u, 12, u.length); } },
  geo: { cols: 1, n: 1, gen: () => { const x = rnd(0, 1), y = rnd(0, 1), w = rnd(1, 2), h = rnd(1, 2); return AB([[y, x], [y, x + w], [y + h, x + w], [y + h, x]], "Viereck"); } },
};
