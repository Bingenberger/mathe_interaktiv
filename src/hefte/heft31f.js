/* Heft 31 F · Muster und Formen (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft31F_Muster_und_Formen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   SEQ = Folge fortsetzen · SEQM = fehlenden Teil einsetzen · SEQX = Fehler durchstreichen · GMU = Gittermuster · DOTS = Punkte verbinden */
const HEFT = {
  id: "heft31f", nr: "31 F", version: 1,
  title: "Muster und Formen",
  sub: "Folgen fortsetzen, Fehler finden, Muster im Gitter, Punkte verbinden · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Sprich die Folge laut: hell, dunkel, hell …",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die in der Geometrie viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Der Weg führt vom Handeln mit Material über das Bild zur Vorstellung. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Farbfolgen mit zwei Farben → Formenfolgen mit zwei, dann drei Formen → Fehler in Zweierfolgen → Muster im Gitter mit einer, dann zwei Reihen → Lineal: zwei Punkte, dann Dreieck und Quadrat → Zahlen der Reihe nach verbinden."],
    ["Typische Hürden", "Das Kind malt das Gleiche wie im letzten Feld: Folge laut sprechen lassen und mit Plättchen legen. · Im Gitter wird verrutscht: Spalte für Spalte vorgehen und die kopierte Spalte mit dem Finger zeigen. · Das Zeichnen mit dem Lineal sollte zusätzlich auf Papier geübt werden; am Bildschirm entsteht die Linie durch Antippen der Punkte."],
    ["Interaktive Umsetzung", "Folgen: ein leeres Feld antippen, jedes weitere Tippen zeigt die nächste Form. Fehler: das falsche Feld antippen (wird durchgestrichen). Gitter: Kästchen antippen. Punkte verbinden: Punkte der Reihe nach antippen, zurück mit ⌫. Die Partneraufgabe „Erfinde ein eigenes Muster“ bleibt im Papierheft."],
  ],
};
const rep = (pat, n) => Array.from({ length: n }, (_, i) => pat[i % pat.length]);
const F = (pat, n, given, ex) => ({ seq: SEQ(rep(pat, n), given), ex, lab: `Folge ${pat.join(" ")}` });
const GAP = (pat, n, miss) => ({ seq: SEQM(rep(pat, n), [miss]), lab: `Lücke ${pat.join(" ")}` });
const X = (tokens, wrong, ex) => ({ seq: SEQX(tokens, wrong), ex, lab: `Fehler ${tokens.join(" ")}` });
const G = (rows, given, color) => ({ gmu: GMU(rows, given, color), lab: "Gittermuster" });
const RP = (s, n) => s.repeat(Math.ceil(n / s.length)).slice(0, n);
const D = (pts, order, labels, ex) => ({ dots: DOTS(pts, order, labels), ex, lab: "Punkte verbinden" });
const shp = { dreieck: [[100, 20], [170, 120], [30, 120]], quadrat: [[50, 20], [150, 20], [150, 120], [50, 120]], rechteck: [[25, 35], [175, 35], [175, 105], [25, 105]], raute: [[100, 15], [175, 70], [100, 125], [25, 70]] };
const ring = n => [...range(0, n - 1), 0];
const L = (pts) => pts.map((p, i) => [...p, p[0] > 100 ? 7 : -12, p[1] > 70 ? 14 : -6, i + 1]);

const PAGES = [
 /* S. 2 */
 { t: "Farben fortsetzen", foot: "Erst mit Plättchen legen und laut sprechen („hell, dunkel …“), dann malen.",
   tip: { l: ["Hell, dunkel, hell, dunkel …"], vis: { seq: SEQ(rep(["sq:h", "sq:d"], 6), 6) }, r: ["Das wiederholt sich immer."] },
   tasks: [
    { lv: 1, txt: "Setze fort: Tippe die leeren Felder an.", cols: 1, items: [[["sq:h", "sq:d"]], [["ci:d", "ci:h"]], [["sq:b", "sq:y"]], [["ci:g", "ci:o"]]].map(([p], i) => F(p, 8, 4, i === 0)) },
    { lv: 2, txt: "Drei Farben wiederholen sich. Setze fort.", cols: 1, items: [F(["sq:h", "sq:m", "sq:d"], 9, 6), F(["ci:b", "ci:y", "ci:y"], 9, 6)] },
   ], more: "folge" },
 /* S. 3 */
 { t: "Formen fortsetzen", foot: "Den Teil, der sich wiederholt, farbig einkreisen lassen.",
   tip: { l: ["Dreieck, Kreis, Dreieck, Kreis …"], vis: { seq: SEQ(rep(["tr:g", "ci:y"], 4), 4) } },
   tasks: [
    { lv: 1, txt: "Setze fort.", cols: 1, items: [F(["tr:g", "ci:y"], 8, 4), F(["sq:b", "tr:g"], 8, 4)] },
    { lv: 2, txt: "Drei Formen wiederholen sich. Setze fort.", cols: 1, items: [F(["tr:g", "ci:y", "sq:b"], 9, 6), F(["ci:o", "ci:o", "tr:g"], 9, 6)] },
    { lv: 1, txt: "Hier fehlt ein Teil. Setze es ein.", cols: 1, items: [GAP(["ci:y", "sq:b"], 8, 3), GAP(["tr:g", "tr:g", "ci:o"], 9, 5)] },
   ], more: "folge" },
 /* S. 4 */
 { t: "Fehler finden", foot: "Mit dem Finger von links nach rechts zeigen und laut sprechen.",
   tip: { l: ["Hell, dunkel, hell …", "Das vierte muss dunkel sein!"], vis: { seq: SEQX(["ci:h", "ci:d", "ci:h", "ci:h"], 3) } },
   tasks: [
    { lv: 1, txt: "Was passt nicht? Tippe es an.", cols: 1, items: [X(["sq:h", "sq:d", "sq:h", "sq:d", "sq:h", "sq:h"], 5), X(["ci:d", "ci:h", "ci:h", "ci:h", "ci:d", "ci:h"], 2), X(["tr:g", "ci:y", "tr:g", "ci:y", "ci:y", "ci:y"], 4), X(["sq:b", "tr:g", "sq:b", "sq:b", "sq:b", "tr:g"], 3)] },
    { lv: 2, txt: "Drei Farben wiederholen sich. Was passt nicht? Tippe es an.", cols: 1, items: [X(["ci:y", "ci:b", "ci:g", "ci:y", "ci:g", "ci:g", "ci:y", "ci:b", "ci:g"], 4), X(["sq:h", "sq:h", "sq:d", "sq:h", "sq:h", "sq:h", "sq:h", "sq:h", "sq:d"], 5)] },
   ], more: "fehler" },
 /* S. 5 */
 { t: "Muster im Gitter", foot: "Erst nur eine Reihe, dann zwei. Spalte für Spalte vorgehen.",
   tip: { l: ["Ein Kästchen grau, ein Kästchen weiß …"], vis: { gmu: { ...GMU([RP("10", 8)], 8, "m"), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Setze das Muster fort: Tippe die Kästchen an.", cols: 1, items: [G([RP("10", 16)], 4, "m"), G([RP("10", 16)], 4, "y"), G([RP("10", 16), RP("10", 16)], 4, "m"), G([RP("10", 16), RP("01", 16)], 4, "b")] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 1, items: [G([RP("100", 16), RP("000", 16)], 6, "m"), G([RP("100", 16), RP("010", 16)], 6, "y")] },
   ], more: "gitter" },
 /* S. 6 */
 { t: "Punkte verbinden", foot: "Am Bildschirm entsteht die Linie durch Antippen. Auf Papier: Lineal mit der ganzen Hand festhalten.",
   tip: { l: ["Lineal an beide Punkte legen.", "Gut festhalten!"], vis: { dots: { ...DOTS([[40, 70], [160, 70]], [0, 1]), mode: "show" } }, r: ["Strich ziehen."] },
   tasks: [
    { lv: 1, txt: "Verbinde die zwei Punkte: Tippe erst den einen, dann den anderen an.", cols: 2, items: [[[30, 40], [170, 40]], [[30, 30], [170, 110]], [[30, 110], [170, 40]], [[100, 20], [100, 120]]].map(p => D(p, [0, 1])) },
    { lv: 1, txt: "Verbinde die Punkte. Es entsteht ein Dreieck und ein Quadrat.", cols: 2, items: [D(shp.dreieck, ring(3)), D(shp.quadrat, ring(4))] },
    { lv: 2, txt: "Verbinde die Punkte. Es entsteht ein Rechteck und eine Raute.", cols: 2, items: [D(shp.rechteck, ring(4)), D(shp.raute, ring(4))] },
   ], more: "punkte" },
 /* S. 7 */
 { t: "Zahlen verbinden", foot: "Es entstehen Haus, Dreieck, Raute und ein Viereck. Aufgabe 2: Pfeil und Stern.",
   tip: { l: ["1, 2, 3, 4 … immer der Reihe nach."], vis: { dots: { ...DOTS(L(shp.quadrat), ring(4), true), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Verbinde die Zahlen der Reihe nach.", cols: 2, items: [D(L([[45, 120], [45, 60], [100, 15], [155, 60], [155, 120]]), ring(5), true), D(L([[100, 15], [175, 120], [25, 120]]), ring(3), true), D(L([[100, 15], [175, 70], [100, 125], [25, 70]]), ring(4), true), D(L([[25, 120], [65, 30], [135, 30], [175, 120]]), ring(4), true)] },
    { lv: 2, txt: "Verbinde die Zahlen der Reihe nach. Was entsteht?", cols: 2, items: [
      { ...D(L([[20, 55], [95, 55], [95, 15], [180, 70], [95, 125], [95, 85], [20, 85]]), ring(7), true), choice: { q: "Es entsteht ein", opts: ["Pfeil", "Stern", "Haus"], ok: 0 } },
      { ...D(L([[100, 10], [160, 125], [25, 55], [175, 55], [40, 125]]), ring(5), true), choice: { q: "Es entsteht ein", opts: ["Pfeil", "Stern", "Haus"], ok: 1 } }] },
   ], more: "punkte" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Setze fort.", cols: 1, items: [F(["sq:d", "sq:h"], 8, 4)] },
    { lv: 1, txt: "Was passt nicht? Tippe es an.", cols: 1, items: [X(["tr:g", "ci:y", "tr:g", "tr:g", "tr:g", "ci:y"], 3)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [G([RP("10", 16), RP("01", 16)], 4, "m")] },
    { lv: 1, txt: "Verbinde die Punkte.", cols: 1, items: [D(shp.dreieck, ring(3))] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich setze Farben und Formen fort.", "Ich finde Fehler.", "Ich setze Muster im Gitter fort.", "Ich verbinde Punkte mit dem Lineal."] },
   ] },
];

const TOK = ["sq:h", "sq:d", "ci:y", "ci:b", "tr:g", "ci:o"];
const MORE = {
  folge: { cols: 1, n: 2, gen: () => { const a = pick(TOK); let b; do b = pick(TOK); while (b === a); const p = Math.random() < .5 ? [a, b] : [a, b, b]; return F(p, 9, p.length * 2); } },
  fehler: { cols: 1, n: 2, gen: () => { const a = pick(TOK); let b; do b = pick(TOK); while (b === a); const t = rep([a, b], 8), w = rnd(2, 7); t[w] = t[w] === a ? b : a; return X(t, w); } },
  gitter: { cols: 1, n: 1, gen: () => { const p = pick(["10", "100", "110", "1100"]), q = pick([p, "0".repeat(p.length), p.slice(1) + p[0]]); return G([RP(p, 16), RP(q, 16)], 2 * p.length, pick(["m", "y", "b"])); } },
  punkte: { cols: 2, n: 2, gen: () => { const n = rnd(3, 5), pts = range(0, n - 1).map(i => [100 + 70 * Math.sin(2 * Math.PI * i / n), 70 - 55 * Math.cos(2 * Math.PI * i / n)].map(Math.round)); return D(L(pts), ring(n), true); } },
};
