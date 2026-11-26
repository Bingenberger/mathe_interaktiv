/* Heft 34 F · Flächen (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft34F_Flaechen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   FARBE = Formen anmalen · DOTS mit pre = Vierecke ergänzen · BW mit flat = Ansicht von vorn · FIG = Figur auslegen */
const HEFT = {
  id: "heft34f", nr: "34 F", version: 1,
  title: "Flächen",
  sub: "Kreis, Dreieck, Quadrat, Rechteck, Ansichten und Auslegen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Zähle die Ecken. Vergleiche die Seiten.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die in der Geometrie viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu; meist gibt es nur zwei Antworten zur Wahl."],
    ["Aufbau", "Zwei Flächen je Seite (Kreis und Dreieck, dann Quadrat und Rechteck) → Vierecke mit einer, dann zwei fehlenden Seiten → Ansicht von vorn mit zwei Antworten → Auslegen mit Hilfslinien."],
    ["Typische Hürden", "Ein gedrehtes Quadrat wird nicht erkannt: Blatt drehen oder Plättchen auflegen. · Rechteck und Quadrat: Seiten mit einem Papierstreifen vergleichen. · Beim Auslegen werden Plättchen gedreht abgelegt: Plättchen erst auf die gestrichelten Linien legen, dann umfahren."],
    ["Interaktive Umsetzung", "Anmalen: Form antippen, jedes Tippen wechselt die Farbe. Vierecke ergänzen: die vorhandenen Seiten sind gezeichnet, die fehlende Seite entsteht durch Antippen der Ecken. Auslegen: Mit echten Plättchen auf Papier auslegen; im Heft wird gezählt, wie viele Plättchen man braucht. „Zeichne selbst“ und „Baue ein Gebäude“ bleiben Aufgaben auf Papier bzw. mit Würfeln."],
  ],
};
const RUND = (ding, rund) => ({ e: [ding], choice: { q: "", opts: ["rund", "eckig"], ok: rund ? 0 : 1 }, small: true });
const QR = (f) => ({ html: `<svg viewBox="0 0 80 60" width="90"><rect x="${f === "q" ? 20 : f === "r" ? 8 : 28}" y="${f === "v" ? 5 : 10}" width="${f === "q" ? 40 : f === "r" ? 64 : 24}" height="${f === "q" ? 40 : f === "r" ? 30 : 50}" fill="#fff" stroke="#333" stroke-width="2"/></svg>`, choice: { q: "", opts: ["Quadrat", "Rechteck"], ok: f === "q" ? 0 : 1, hint: "Sind alle Seiten gleich lang?" } });
const GRID = (() => { const g = []; for (let x = 10; x < 200; x += 20) for (let y = 10; y < 140; y += 20) g.push([x, y]); return g; })();
const ERG = (x, y, w, hgt, pre, order) => ({ dots: { ...DOTS([[x, y], [x + w, y], [x + w, y + hgt], [x, y + hgt]], order), grid: GRID, pre }, lab: "Viereck ergänzen" });
const SQ1 = (x, y, w) => ERG(x, y, w, w, [[0, 1], [1, 2], [2, 3]], [3, 0]);
const RE2 = (x, y, w, hgt) => ERG(x, y, w, hgt, [[0, 1], [1, 2]], [2, 3, 0]);
const RE1 = (x, y, w, hgt) => ERG(x, y, w, hgt, [[1, 2], [2, 3], [3, 0]], [0, 1]);
const VORN2 = (bau, ok, wrong, first) => ({ multi: [{ turm: TURM(bau) }, { bw: BW(first ? [{ flat: ok }, { flat: wrong }] : [{ flat: wrong }, { flat: ok }], first ? 0 : 1) }], ops: ["→"], lab: `Von vorn ${bau.join(" ")}` });
const PFEIL = { polys: [[[10, 40], [60, 40], [60, 100], [10, 100]], [[60, 10], [110, 70], [60, 70]], [[60, 70], [110, 70], [60, 130]]], outline: [[10, 40], [60, 40], [60, 10], [110, 70], [60, 130], [60, 100], [10, 100]], w: 120, h: 140 };
const HAUS = { polys: [[[10, 60], [60, 60], [60, 120], [10, 120]], [[60, 60], [110, 60], [110, 120], [60, 120]], [[10, 60], [60, 10], [60, 60]], [[60, 10], [110, 60], [60, 60]]], outline: [[10, 60], [60, 10], [110, 60], [110, 120], [10, 120]], w: 120, h: 130 };
const RAUTE = { polys: [[[60, 10], [60, 70], [10, 70]], [[60, 10], [110, 70], [60, 70]], [[10, 70], [60, 70], [60, 130]], [[60, 70], [110, 70], [60, 130]]], outline: [[60, 10], [110, 70], [60, 130], [10, 70]], w: 120, h: 140 };
const QUAD2 = { polys: [[[10, 10], [70, 10], [10, 70]], [[70, 10], [70, 70], [10, 70]]], outline: [[10, 10], [70, 10], [70, 70], [10, 70]], w: 80, h: 80 };
const RECHT2 = { polys: [[[10, 10], [70, 10], [70, 70], [10, 70]], [[70, 10], [130, 10], [130, 70], [70, 70]]], outline: [[10, 10], [130, 10], [130, 70], [10, 70]], w: 140, h: 80 };
const LEG = (fig, q, d) => ({ fig, e: [`Quadrate: [${q}]   Dreiecke: [${d}]`], lab: "Auslegen" });

const PAGES = [
 /* S. 2 */
 { t: "Kreis und Dreieck", foot: "Mit dem Finger die Ecken zeigen und zählen. Ein Kreis hat keine Ecke.",
   tip: { l: ["Ein Kreis ist rund.", "Ein Dreieck hat 3 Ecken."], eq: `<svg viewBox="0 0 120 50" width="150"><circle cx="30" cy="25" r="18" fill="#f4c542" stroke="#333"/><path d="M90 7 L110 43 L70 43Z" fill="#7cbf5a" stroke="#333"/></svg><br>Kreis · Dreieck` },
   tasks: [
    { lv: 1, txt: "Male die Kreise gelb und die Dreiecke grün an.", cols: 1, items: [{ farbe: FARBE([["ci", 35, 40, 44, 0, "y"], ["tr", 100, 40, 44, 0, "g"], ["ci", 160, 40, 26, 0, "y"], ["tr", 215, 40, 34, 180, "g"], ["ci", 280, 40, 48, 0, "y"], ["tr", 345, 40, 34, 270, "g"], ["tr", 35, 110, 36, 90, "g"], ["ci", 100, 110, 34, 0, "y"], ["tr", 165, 110, 48, 0, "g"], ["ci", 230, 110, 22, 0, "y"], ["tr", 295, 110, 40, 120, "g"]], ["y", "g"]), lab: "Kreise und Dreiecke anmalen" }] },
    { lv: 1, txt: "Zähle.", cols: 2, items: [{ e: ["[5] Kreise"] }, { e: ["[6] Dreiecke"] }] },
    { lv: 1, txt: "Ist das Ding rund oder eckig? Tippe an.", cols: 4, items: [["Uhr", 1], ["Buch", 0], ["Teller", 1], ["Fenster", 0]].map(([d, r]) => RUND(d, r)) },
    { lv: 1, txt: "Verbinde die Punkte. Es entsteht ein Dreieck. Wie viele Ecken hat es?", cols: 1, items: [{ dots: DOTS([[100, 20], [170, 120], [30, 120]], [0, 1, 2, 0]), e: ["[3] Ecken"], row: true, lab: "Dreieck" }] },
   ], more: "kd" },
 /* S. 3 */
 { t: "Quadrat und Rechteck", foot: "Ein Quadrat bleibt ein Quadrat, auch wenn es gedreht ist.",
   tip: { l: ["Ein Quadrat hat 4 gleich lange Seiten.", "Ein Rechteck hat 2 lange und 2 kurze Seiten."], eq: `<svg viewBox="0 0 120 50" width="150"><rect x="10" y="7" width="36" height="36" fill="#5b9bd5" stroke="#333"/><rect x="62" y="13" width="50" height="24" fill="#f39a3d" stroke="#333"/></svg><br>Quadrat · Rechteck` },
   tasks: [
    { lv: 1, txt: "Male die Quadrate blau und die Rechtecke orange an.", cols: 1, items: [{ farbe: FARBE([["sq", 35, 40, 40, 0, "b"], ["re", 105, 40, 40, 0, "o"], ["sq", 175, 40, 26, 0, "b"], ["rv", 230, 40, 40, 0, "o"], ["sq", 300, 40, 40, 20, "b"], ["re", 45, 110, 34, 30, "o"], ["sq", 115, 110, 30, 0, "b"], ["re", 190, 110, 44, 0, "o"], ["sq", 265, 110, 34, 45, "b"], ["re", 335, 110, 30, 0, "o"]], ["b", "o"]), lab: "Quadrate und Rechtecke anmalen" }] },
    { lv: 1, txt: "Zähle.", cols: 2, items: [{ e: ["[5] Quadrate"] }, { e: ["[5] Rechtecke"] }] },
    { lv: 2, txt: "Quadrat oder Rechteck? Tippe an.", cols: 2, items: ["q", "r", "v", "q"].map(QR) },
   ], more: "qr" },
 /* S. 4 */
 { t: "Vierecke ergänzen", foot: "Auf Papier mit dem Lineal von Punkt zu Punkt. Aufgabe 4 bleibt eine Zeichenaufgabe auf Papier.",
   tip: { l: ["Hier fehlt nur eine Seite."], vis: { dots: { ...DOTS([[60, 30], [120, 30], [120, 90], [60, 90]], [3, 0]), grid: GRID, pre: [[0, 1], [1, 2], [2, 3]], mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Hier fehlt eine Seite. Ergänze zu einem Quadrat: Tippe die zwei Ecken an.", cols: 2, items: [SQ1(50, 30, 40), SQ1(30, 10, 100), SQ1(70, 50, 40), SQ1(50, 10, 80)] },
    { lv: 2, txt: "Hier fehlen zwei Seiten. Ergänze zu einem Rechteck.", cols: 2, items: [RE2(30, 30, 140, 40), RE2(70, 10, 40, 120), RE2(30, 50, 140, 60)] },
    { lv: 2, txt: "Hier fehlt eine Seite. Ergänze zu einem Rechteck.", cols: 2, items: [RE1(30, 30, 120, 40), RE1(90, 10, 40, 120)] },
   ], more: "erg" },
 /* S. 5 */
 { t: "Von vorn", foot: "Nachbauen und auf Augenhöhe anschauen. Nur zwei Bilder zur Wahl; das falsche ist seitenverkehrt.",
   tip: { l: ["Ich schaue von vorn.", "Ich sehe die Türme nebeneinander."], multi: [{ turm: TURM([1, 2]) }, { bw: { ...BW([{ flat: [1, 2] }], 0), mode: "show" } }], ops: ["von vorn:"] },
   tasks: [
    { lv: 1, mat: true, txt: "Was siehst du von vorn? Tippe an.", cols: 1, items: [VORN2([1, 4, 1], [1, 4, 1], [1, 4, 0], true), VORN2([3, 2, 1], [1, 2, 3], [3, 2, 1], false), VORN2([2, 2, 1], [2, 2, 1], [1, 2, 2], true), VORN2([1, 2, 3], [3, 2, 1], [1, 2, 3], false)] },
   ], more: "vorn" },
 /* S. 6 */
 { t: "Auslegen mit Hilfslinien", foot: "Plättchen: Quadrat 4 cm × 4 cm, Dreieck = halbes Quadrat.",
   tip: { l: ["Ich lege die Plättchen genau auf die gestrichelten Linien."], eq: `<svg viewBox="0 0 120 50" width="150"><path d="M10 8 L50 45 L10 45Z" fill="#fff" stroke="#333"/><rect x="70" y="8" width="37" height="37" fill="#fff" stroke="#333"/></svg><br>Dreieck · Quadrat` },
   tasks: [
    { lv: 1, mat: true, txt: "Lege die Plättchen auf die Figur (auf Papier). Wie viele brauchst du?", cols: 2, items: [LEG(PFEIL, 1, 2), LEG(HAUS, 2, 2)] },
    { lv: 2, txt: "Lege aus. Wie viele Dreiecke brauchst du?", cols: 2, items: [LEG(RAUTE, 0, 4)] },
    { lv: 1, txt: "Lege aus. Zwei Dreiecke ergeben ein Quadrat.", cols: 2, items: [LEG(QUAD2, 0, 2), LEG(RECHT2, 2, 0)] },
   ], more: "vorn" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie heißen die Flächen? Schreibe.", cols: 4, items: [["ci", "Kreis"], ["sq", "Quadrat"], ["tr", "Dreieck"], ["re", "Rechteck"]].map(([f, n]) => ({ html: `<svg viewBox="0 0 60 50" width="70">${{ ci: '<circle cx="30" cy="25" r="20"', sq: '<rect x="10" y="5" width="40" height="40"', tr: '<path d="M30 5 L52 45 L8 45Z"', re: '<rect x="4" y="13" width="52" height="24"' }[f]} fill="#fff" stroke="#333" stroke-width="2"/></svg>`, e: [`[${n}]`] })) },
    { lv: 1, txt: "Ergänze zu einem Quadrat.", cols: 1, items: [SQ1(50, 30, 60)] },
    { lv: 1, txt: "Was siehst du von vorn?", cols: 1, items: [VORN2([3, 1, 1], [3, 1, 1], [1, 1, 3], false)] },
    { lv: 1, txt: "Lege aus.", cols: 1, items: [LEG(PFEIL, 1, 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Kreis und Dreieck.", "Ich kenne Quadrat und Rechteck.", "Ich ergänze Vierecke.", "Ich lege Figuren aus."] },
   ] },
];

const MORE = {
  kd: { cols: 4, n: 4, gen: () => pick([RUND("Ball", 1), RUND("Tafel", 0), RUND("Münze", 1), RUND("Tür", 0), RUND("Pizza", 1), RUND("Heft", 0)]) },
  qr: { cols: 2, n: 4, gen: () => QR(pick(["q", "r", "v"])) },
  erg: { cols: 2, n: 2, gen: () => { const w = 20 * rnd(2, 5); return Math.random() < .5 ? SQ1(30, 10, w) : RE2(30, 30, 20 * rnd(5, 7), 20 * rnd(2, 4)); } },
  vorn: { cols: 1, n: 1, gen: () => { const b = [rnd(1, 3), rnd(1, 3), rnd(1, 3)]; if (b[0] === b[2]) b[2] = b[0] === 3 ? 1 : b[0] + 1; const f = Math.random() < .5; return VORN2(b, b, [...b].reverse(), f); } },
};
