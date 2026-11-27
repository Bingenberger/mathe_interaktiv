/* Klasse 3 · Heft 23 F · Pläne und Flächen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Geometrie/Heft23F_Plaene_und_Flaechen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft23f", nr: "23 F", klasse: 3, version: 1,
  title: "Pläne und Flächen",
  sub: "Felder finden, Flächen erkennen und zeichnen, Legespiel, Maßquadrate · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Erst den Buchstaben oben suchen, dann die Zahl links.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu."],
    ["Aufbau", "Felder auf einem kleinen Plan finden → was liegt wo → kurze Wege gehen → Flächen benennen und färben → Flächen an Körpern → mit dem Lineal verbinden und ergänzen → mit cm zeichnen → Legespiel mit Hilfslinien → Geobrett nachspannen → Maßquadrate in Rechtecken zählen → Flächen vergleichen."],
    ["Typische Hürden", "Bei Plänen werden Buchstabe und Zahl oft vertauscht. Feste Reihenfolge üben: erst Buchstabe, dann Zahl. Beim Lineal rutscht das Lineal leicht weg; zeigen Sie, wie man es mit gespreizten Fingern festhält."],
    ["Interaktive Umsetzung", "Felder werden als Buchstabe und Zahl eingetragen (z. B. B3). Wege werden Feld für Feld angetippt. Zeichnen geschieht auf dem Nagelbrett: Ecken antippen, zum Schluss wieder die erste. Das Legespiel und die Partnersuche bleiben Handlungsaufgaben."],
  ],
};
const OBJ = { A1: ["🏫", "Schule"], B1: ["🌳", "Bäume"], C1: ["🎬", "Kino"], A2: ["🏛️", "Rathaus"], D2: ["🦁", "Zoo"], B3: ["📮", "Post"], C3: ["🌳", "Bäume"], D3: ["🏊", "Hallenbad"] };
const PLAN = (mark = {}) => { const C = "ABCD"; let s = `<table class="splan"><tr><th></th>${[...C].map(c => `<th>${c}</th>`).join("")}</tr>`;
  for (let r = 1; r <= 3; r++) s += `<tr><th>${r}</th>${[...C].map(c => { const k = c + r, o = OBJ[k]; return `<td${mark[k] ? ` style="background:${mark[k]}"` : ""}>${o ? `${o[0]}<small>${o[1]}</small>` : ""}</td>`; }).join("")}</tr>`;
  return s + "</table>"; };
const FELD = (name, k) => ({ e: [`${name}: [${k}]`] });
const WAS = (k, name) => ({ e: [`${k}: [${name}]`] });
/* GWEG: Zeile 0..2 = 1..3, Spalte 0..3 = A..D */
const GOBJ = { "0,0": "🏫", "0,1": "🌳", "0,2": "🎬", "1,0": "🏛️", "1,3": "🦁", "2,1": "📮", "2,2": "🌳", "2,3": "🏊" };
const WEGP = (txt, start, ziel, name) => ({ html: `<span>${txt}</span>`, gweg: GWEG(3, 4, start, GOBJ, ziel), e: [`Ziel: [${name}]`], lab: txt });
const FORM = { ci: '<circle cx="30" cy="25" r="20"', tr: '<path d="M30 5 L52 45 L8 45Z"', re: '<rect x="4" y="13" width="52" height="24"', sq: '<rect x="10" y="5" width="40" height="40"' };
const FN = { ci: "Kreis", tr: "Dreieck", re: "Rechteck", sq: "Quadrat" };
const FSVG = f => `<svg viewBox="0 0 60 50" width="64">${FORM[f]} fill="#fff" stroke="#333" stroke-width="2"/></svg>`;
const KF = (k, opts, ok, satz) => ({ multi: [{ kp: KOE(k) }, { bw: BW(opts.map(f => ({ html: FSVG(f) })), ok) }], ops: ["→"], e: [satz], small: true, lab: `Flächen ${k}` });
const NACH = (v, n = 5) => ({ multi: [{ geo: GEO(v, n) }, { geo: GEOL(v, n, true) }], ops: ["→"], lab: "Nachspannen" });
const SPANNE = (v, txt, n = 6) => ({ html: `<span>${txt}</span>`, geo: GEOL(v, n, true), lab: txt });
const MQF = (w, h) => ({ plain: true, polys: Array.from({ length: w * h }, (_, i) => { const x = 5 + (i % w) * 18, y = 5 + Math.floor(i / w) * 18; return [[x, y], [x + 18, y], [x + 18, y + 18], [x, y + 18]]; }), w: w * 18 + 10, h: h * 18 + 10 });
const MQ = (w, h, ex) => ({ fig: MQF(w, h), e: [ex ? `${w * h} Maßquadrate` : `[${w * h}] Maßquadrate`], ex, lab: `Maßquadrate ${w}×${h}` });
const GROSS = (a, b) => ({ multi: [{ fig: MQF(a[0], a[1]) }, { fig: MQF(b[0], b[1]) }], e: [`links [${a[0] * a[1]}], rechts [${b[0] * b[1]}] Maßquadrate`], choice: { q: "Größer ist", opts: ["links", "rechts", "gleich groß"], ok: a[0] * a[1] > b[0] * b[1] ? 0 : a[0] * a[1] < b[0] * b[1] ? 1 : 2 }, small: true, lab: "Größer" });

const PAGES = [
 /* S. 2 */
 { t: "Felder finden", foot: "Mit zwei Fingern suchen: ein Finger auf dem Buchstaben, einer auf der Zahl.",
   tip: { l: ["Erst den Buchstaben oben suchen. Dann die Zahl links."], eq: PLAN({ A1: "#fde2e2" }), r: ["Die Schule liegt in Feld A1."] },
   tasks: [
    { lv: 1, txt: "In welchem Feld liegt das Gebäude?", cols: 1, items: [{ html: PLAN({ A1: "#fde2e2" }) }] },
    { lv: 1, txt: "", cols: 4, items: [FELD("Kino", "C1"), FELD("Post", "B3"), FELD("Zoo", "D2"), FELD("Rathaus", "A2")] },
    { lv: 2, txt: "", cols: 2, items: [FELD("Hallenbad", "D3"), { e: ["Leere Felder: D1, [B2], [C2], A3"] }] },
    { lv: 2, txt: "Was liegt rechts neben dem Kino?", cols: 1, items: [{ choice: { q: "", opts: ["der Zoo", "ein leeres Feld (D1)", "die Schule"], ok: 1 } }] },
   ], more: "feld" },
 /* S. 3 */
 { t: "Was liegt wo?", foot: "Das Gitter hat 4 Spalten (A bis D) und 3 Zeilen (1 bis 3).",
   tasks: [
    { lv: 1, txt: "Was liegt in diesem Feld? Schau auf den Plan.", cols: 1, items: [{ html: PLAN() }] },
    { lv: 1, txt: "", cols: 3, items: [WAS("C1", "Kino"), WAS("A2", "Rathaus"), WAS("D3", "Hallenbad")] },
    { lv: 1, txt: "Wo stehen Bäume?", cols: 1, items: [{ e: ["[B1] und [C3]"] }] },
    { lv: 2, txt: "Schreibe zu jedem Gebäude das Feld.", tables: [{ head: ["Gebäude", "Feld"], ex: [], rows: [["Schule", "A1"], ["Kino", "C1"], ["Rathaus", "A2"], ["Zoo", "D2"], ["Post", "B3"], ["Hallenbad", "D3"]].map(([g, f]) => [g, `[${f}]`]) }] },
    { lv: 3, txt: "Stellt euch Suchaufgaben auf dem Plan. Wechselt euch ab.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ], more: "feld" },
 /* S. 4 */
 { t: "Wege gehen", foot: "Den Weg mit dem Finger nachfahren.",
   tip: { l: ["Ich gehe Feld für Feld."], eq: "👉 → → ↓", r: ["Ich zeige mit dem Finger mit."] },
   tasks: [
    { lv: 1, txt: "Wo kommst du an? Tippe Feld für Feld an.", cols: 1, items: [WEGP("Start: Schule. 2 Felder nach rechts.", [0, 0], [0, 2], "Kino"), WEGP("Start: Schule. 2 Felder nach unten, 1 Feld nach rechts.", [0, 0], [2, 1], "Post"), WEGP("Start: Kino. 1 Feld nach rechts, 1 Feld nach unten.", [0, 2], [1, 3], "Zoo")] },
    { lv: 2, txt: "Welcher Weg führt von der Post zum Zoo?", cols: 1, items: [{ choice: { q: "", opts: ["1 Feld nach oben, 2 Felder nach rechts", "2 Felder nach oben, 1 Feld nach rechts"], ok: 0 } }] },
    { lv: 2, txt: "Wo kommst du an?", cols: 1, items: [WEGP("Start: Post. 2 Felder nach oben.", [2, 1], [0, 1], "Baum"), WEGP("Start: Hallenbad. 1 Feld nach oben, 3 Felder nach links.", [2, 3], [1, 0], "Rathaus")] },
   ], more: "feld" },
 /* S. 5 */
 { t: "Flächen kennen", foot: "Rechtecke: Hier sind die Rechtecke gemeint, die keine Quadrate sind.",
   tip: { l: ["Das sind Flächen."], eq: ["re", "sq", "tr", "ci"].map(f => FSVG(f) + `<small>${FN[f]}</small>`).join(" ") },
   tasks: [
    { lv: 1, txt: "Wie heißen die Flächen?", cols: 4, items: ["ci", "tr", "re", "sq"].map(f => ({ html: FSVG(f), e: [`[${FN[f]}]`], lab: FN[f] })) },
    { lv: 1, txt: "Male an: Dreiecke grün, Kreise gelb, Quadrate blau, Rechtecke orange.", cols: 1, items: [{ farbe: FARBE([["tr", 40, 40, 44, 0, "g"], ["ci", 110, 40, 34, 0, "y"], ["sq", 180, 40, 36, 20, "b"], ["re", 260, 40, 44, 0, "o"], ["tr", 330, 40, 40, 180, "g"], ["ci", 390, 40, 22, 0, "y"], ["rv", 60, 115, 44, 0, "o"], ["sq", 140, 115, 26, 0, "b"], ["tr", 210, 115, 34, 270, "g"], ["ci", 290, 115, 40, 0, "y"]], ["g", "y", "b", "o"]), lab: "Anmalen" }] },
    { lv: 1, txt: "Zähle.", cols: 4, items: [["Dreiecke", 3], ["Kreise", 3], ["Quadrate", 2], ["Rechtecke", 2]].map(([n, k]) => ({ e: [`${n}: [${k}]`] })) },
    { lv: 2, txt: "Spanne ein Quadrat, ein Rechteck und ein Dreieck.", cols: 3, items: [SPANNE([[0, 0], [0, 2], [2, 2], [2, 0]], "Quadrat", 5), SPANNE([[0, 0], [0, 3], [1, 3], [1, 0]], "Rechteck", 5), SPANNE([[0, 2], [2, 4], [2, 0]], "Dreieck", 5)] },
   ], more: "flaeche" },
 /* S. 6 */
 { t: "Flächen an Körpern", foot: "Körper in Fingerfarbe drücken und abdrucken.",
   tip: { l: ["Ich drücke den Körper in Farbe. Was sehe ich auf dem Papier?"], multi: [{ kp: KOE("wuerfel") }, { html: FSVG("sq") }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Welche Flächen hat der Körper? Tippe an.", cols: 1, items: [KF("wuerfel", ["sq", "ci"], 0, "Der Würfel hat [Quadrate]."), KF("zylinder", ["tr", "ci"], 1, "Der Zylinder hat [Kreise].")] },
    { lv: 2, txt: "", cols: 1, items: [KF("pyramide", ["tr", "ci", "sq"], [0, 2], "Die Pyramide hat [Dreiecke] und ein [Quadrat].")] },
   ], more: "flaeche" },
 /* S. 7 */
 { t: "Vierecke mit dem Lineal", foot: "Auf dem Nagelbrett: Ecken antippen, zum Schluss wieder die erste.",
   tip: { l: ["Ich lege das Lineal an zwei Punkte an. Dann ziehe ich den Strich."], eq: "📏 • ——— •" },
   tasks: [
    { lv: 1, txt: "Spanne nach.", cols: 1, items: [NACH([[0, 0], [0, 3], [3, 3], [3, 0]]), NACH([[1, 0], [1, 4], [3, 4], [3, 0]])] },
    { lv: 2, txt: "Spanne Dreiecke nach.", cols: 1, items: [NACH([[0, 1], [4, 0], [4, 3]]), NACH([[0, 0], [4, 0], [4, 4]])] },
   ], more: "spann" },
 /* S. 8 */
 { t: "Zeichnen mit Maßen", foot: "Kästchen zählen statt messen ist erlaubt.",
   tip: { l: ["2 Kästchen sind 1 cm."], vis: { strl: { ...STRL(2), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Zeichne Linien: Tippe an, wo sie aufhört.", cols: 1, items: [1, 2, 3, 4].map(cm => ({ html: `<b>${cm} cm</b>`, strl: STRL(cm, 6), lab: `Linie ${cm} cm` })) },
    { lv: 2, txt: "Spanne ein Quadrat: Jede Seite ist 2 lang.", cols: 1, items: [SPANNE([[0, 0], [0, 2], [2, 2], [2, 0]], "Quadrat 2")] },
    { lv: 2, txt: "Spanne ein Rechteck: 3 lang und 1 breit.", cols: 1, items: [SPANNE([[0, 0], [0, 3], [1, 3], [1, 0]], "Rechteck 3 × 1")] },
   ], more: "spann" },
 /* S. 9 */
 { t: "Legespiel", foot: "Die Formen aus Pappe ausschneiden und legen.",
   tip: { l: ["Ich brauche große Dreiecke und große Quadrate."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege die Figur. Wie viele Teile brauchst du?", cols: 2, items: [{ fig: { polys: [[[10, 60], [60, 60], [60, 110], [10, 110]], [[60, 60], [110, 60], [110, 110], [60, 110]], [[10, 60], [60, 10], [60, 60]], [[60, 10], [110, 60], [60, 60]]], outline: [[10, 60], [60, 10], [110, 60], [110, 110], [10, 110]], w: 120, h: 120 }, e: ["Quadrate: [2], Dreiecke: [2]"], small: true }, { fig: { polys: [[[60, 10], [60, 60], [10, 60]], [[60, 10], [110, 60], [60, 60]], [[10, 60], [60, 60], [60, 110]], [[60, 60], [110, 60], [60, 110]]], outline: [[60, 10], [110, 60], [60, 110], [10, 60]], w: 120, h: 120 }, e: ["Quadrate: [0], Dreiecke: [4]"], small: true }] },
   ], more: "spann" },
 /* S. 10 */
 { t: "Geobrett",
   tip: { l: ["Ich spanne das Gummi von Nagel zu Nagel."], vis: { geo: GEO([[0, 0], [0, 2], [2, 2], [2, 0]], 3) } },
   tasks: [
    { lv: 1, txt: "Spanne nach.", cols: 1, items: [NACH([[0, 2], [2, 4], [4, 2], [2, 0]]), NACH([[0, 0], [0, 4], [4, 0]])] },
    { lv: 2, txt: "Spanne ein Quadrat und ein Dreieck.", cols: 2, items: [SPANNE([[0, 0], [0, 3], [3, 3], [3, 0]], "Quadrat", 5), SPANNE([[0, 0], [3, 3], [3, 0]], "Dreieck", 5)] },
    { lv: 2, txt: "Wie viele Ecken hat die Figur?", cols: 3, items: [[[[0, 2], [4, 4], [4, 0]], 3], [[[0, 0], [0, 4], [4, 4], [4, 0]], 4], [[[0, 2], [2, 4], [4, 3], [4, 1], [2, 0]], 5]].map(([v, n]) => ({ geo: GEO(v), e: [`[${n}] Ecken`] })) },
   ], more: "spann" },
 /* S. 11 */
 { t: "Maßquadrate zählen",
   tip: { l: ["Ein Maßquadrat ist das kleinste Quadrat zwischen 4 Nägeln."], vis: { fig: MQF(1, 1) }, r: ["Fläche: 1 Maßquadrat"] },
   tasks: [
    { lv: 1, txt: "Wie viele Maßquadrate? Zähle.", cols: 4, items: [[2, 1], [2, 2], [3, 2], [4, 1]].map(([w, h], i) => MQ(w, h, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[4, 2], [2, 4], [3, 3]].map(([w, h]) => MQ(w, h)) },
    { lv: 2, txt: "Spanne ein Rechteck mit 6 Maßquadraten.", cols: 1, items: [{ geo: { ...GEOL([[0, 0], [0, 3], [2, 3], [2, 0]], 5, true) }, lab: "6 Maßquadrate" }] },
    { lv: 3, txt: "Wie viele Maßquadrate?", cols: 3, items: [[3, 1], [4, 3], [4, 2]].map(([w, h]) => MQ(w, h)) },
   ], more: "mq" },
 /* S. 12 */
 { t: "Flächen vergleichen",
   tip: { l: ["Ich zähle bei beiden Figuren."], multi: [{ fig: MQF(2, 2) }, { fig: MQF(3, 1) }], ops: ["oder"], r: ["Die Figur mit mehr Maßquadraten ist größer."] },
   tasks: [
    { lv: 1, txt: "Welche Figur ist größer? Zähle und tippe an.", cols: 1, items: [GROSS([2, 2], [3, 1]), GROSS([4, 1], [5, 1])] },
    { lv: 2, txt: "Zwei halbe Maßquadrate sind ein Maßquadrat. Wie groß ist das Dreieck?", cols: 2, items: [{ geo: GEO([[0, 0], [2, 2], [2, 0]], 3), e: ["[2] Maßquadrate"] }, { geo: GEO([[0, 0], [4, 4], [4, 0]], 5), e: ["[8] Maßquadrate"] }] },
    { lv: 2, txt: "Sind die Figuren gleich groß?", cols: 1, items: [GROSS([2, 2], [4, 1])] },
   ], more: "mq" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "In welchem Feld liegt …", cols: 1, items: [{ html: PLAN() }] },
    { lv: 1, txt: "", cols: 2, items: [FELD("die Post", "B3"), FELD("der Zoo", "D2")] },
    { lv: 1, txt: "Welche Fläche hat der Würfel?", cols: 1, items: [KF("wuerfel", ["ci", "sq", "tr"], 1, "Der Würfel hat [Quadrate].")] },
    { lv: 1, txt: "Spanne ein Quadrat.", cols: 1, items: [SPANNE([[0, 0], [0, 2], [2, 2], [2, 0]], "Quadrat", 5)] },
    { lv: 1, txt: "Wie viele Maßquadrate?", cols: 2, items: [MQ(2, 2), MQ(3, 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde Felder auf einem Plan.", "Ich kenne Flächen.", "Ich zeichne mit dem Lineal.", "Ich zähle Maßquadrate."] },
   ] },
];

const MORE = {
  feld: { cols: 3, n: 3, gen: () => { const [k, [, n]] = pick(Object.entries(OBJ).filter(([, v]) => v[1] !== "Bäume")); return Math.random() < .5 ? FELD(n, k) : WAS(k, n); } },
  flaeche: { cols: 4, n: 4, gen: () => { const f = pick(["ci", "tr", "re", "sq"]); return { html: FSVG(f), e: [`[${FN[f]}]`] }; } },
  spann: { cols: 1, n: 1, gen: () => { const w = rnd(1, 4), h = rnd(1, 3); return NACH([[0, 0], [0, w], [h, w], [h, 0]]); } },
  mq: { cols: 3, n: 3, gen: () => MQ(rnd(1, 5), rnd(1, 4)) },
};
