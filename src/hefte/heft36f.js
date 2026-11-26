/* Heft 36 F · Wahrnehmung und Muster (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft36F_Wahrnehmung_und_Muster.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft36f", nr: "36 F", version: 1,
  title: "Wahrnehmung und Muster",
  sub: "Was ändert sich? Formen und Muster fortsetzen, gedrehte Figuren · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Beschreibe laut, was sich ändert.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die in der Geometrie viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu; meist gibt es nur zwei Antworten zur Wahl."],
    ["Aufbau", "Drehmuster mit zwei Antworten → Formenfolgen mit zwei, dann drei Formen → Muster im Gitter mit Periode 2, dann 3 und 4 → gedrehte und gespiegelte Figuren mit zwei Antworten."],
    ["Typische Hürden", "Das Kind sucht das gleiche Bild statt des nächsten: Veränderung laut beschreiben lassen („Das graue Stück wandert nach rechts“). · Im Gitter wird verrutscht: Spalte für Spalte vorgehen und die kopierte Spalte mit dem Finger zeigen. · Gedrehte und gespiegelte Figuren werden verwechselt: Figur aus Pappe ausschneiden, nur drehen, nicht umdrehen."],
    ["Interaktive Umsetzung", "„Wie geht es weiter?“: das passende Bild antippen. Formen und Gitter: Felder antippen, jedes Tippen wechselt Form bzw. Farbe. Die Aufgaben „Lege selbst“ und „Erfinde ein eigenes Muster“ bleiben auf Papier."],
  ],
};
const CYC = { h: ["o", "r", "u", "l"], q: ["ol", "or", "ur", "ul"], k: ["ol", "or", "ur", "ul"], x: ["l", "o", "r", "u"] };
/** drei Bilder, dann zwei zur Wahl */
const WEITER = (f, start, firstOk) => { const c = CYC[f], t = i => `${f}:${c[(start + i) % 4]}`, ok = t(3), wrong = t(firstOk ? 1 : 2);
  return { multi: [{ seq: { ...SEQ([t(0), t(1), t(2)], 3), mode: "show" } }, { bw: BW(firstOk ? [{ tok: ok }, { tok: wrong }] : [{ tok: wrong }, { tok: ok }], firstOk ? 0 : 1) }], ops: ["→"], lab: `Was ändert sich ${f}` }; };
const rep = (pat, n) => Array.from({ length: n }, (_, i) => pat[i % pat.length]);
const F = (pat, n, given) => ({ seq: SEQ(rep(pat, n), given), lab: `Folge ${pat.join(" ")}` });
const RP = (s, n) => s.repeat(Math.ceil(n / s.length)).slice(0, n);
const G = (rows, given, colors) => ({ gmu: { ...GMU(rows.map(r => RP(r, 18)), given), colors }, lab: "Gittermuster" });
const FLAG = [[16, 52], [16, 8], [46, 18], [20, 28], [20, 52]], LL = [[14, 8], [26, 8], [26, 40], [46, 40], [46, 52], [14, 52]], WI = [[14, 52], [14, 10], [40, 30], [22, 30], [22, 52]];
const GLEICH = (poly, color, rot, okFirst) => ({ multi: [{ bw: { ...BW([{ poly, color }], 0), mode: "show" } }, { bw: BW(okFirst ? [{ poly, color, rot }, { poly, color, rot, flip: true }] : [{ poly, color, rot: rot + 90, flip: true }, { poly, color, rot: rot + 90 }], okFirst ? 0 : 1) }], ops: ["→"], lab: "Gleiche Figur" });

const PAGES = [
 /* S. 2 */
 { t: "Was ändert sich?", foot: "Vorher mit einem Blatt Papier nachlegen und drehen. Nur zwei Antworten zur Wahl.",
   tip: { l: ["Die graue Hälfte wandert immer weiter: oben, rechts, unten …"], vis: { seq: { ...SEQ(["h:o", "h:r", "h:u", "h:l"], 4), mode: "show" } }, r: ["Dann kommt links."] },
   tasks: [
    { lv: 1, txt: "Wie geht es weiter? Tippe an.", cols: 1, items: [WEITER("h", 0, true), WEITER("h", 3, false), WEITER("q", 0, true), WEITER("q", 1, false)] },
    { lv: 1, txt: "Und hier?", cols: 1, items: [WEITER("h", 2, true), WEITER("q", 3, false)] },
   ], more: "weiter" },
 /* S. 3 */
 { t: "Wie geht es weiter?",
   tip: { l: ["Zeige mit dem Finger: Wohin wandert das graue Stück?"] },
   tasks: [
    { lv: 1, txt: "Wie geht es weiter? Tippe an.", cols: 1, items: [WEITER("k", 0, false), WEITER("k", 3, true), WEITER("x", 0, true), WEITER("x", 3, false)] },
    { lv: 2, txt: "Und hier?", cols: 1, items: [WEITER("k", 2, true), WEITER("x", 2, false)] },
   ], more: "weiter" },
 /* S. 4 */
 { t: "Formen weiterlegen", foot: "Erst mit Formenplättchen legen, dann am Bildschirm.",
   tip: { l: ["Dreieck, Kreis, Dreieck, Kreis …"], vis: { seq: { ...SEQ(rep(["tr:g", "ci:y"], 4), 4), mode: "show" } }, r: ["Immer abwechselnd."] },
   tasks: [
    { lv: 1, txt: "Ergänze die Formen: Tippe die leeren Felder an.", cols: 1, items: [F(["tr:g", "ci:y"], 8, 4), F(["sq:b", "tr:g"], 8, 4), F(["ci:y", "sq:b"], 8, 4), F(["he:o", "st:y"], 8, 4)] },
    { lv: 1, txt: "Ergänze die Formen.", cols: 1, items: [F(["ci:y", "sq:b"], 8, 2), F(["tr:g", "td:g"], 8, 2)] },
   ], more: "formen" },
 /* S. 5 */
 { t: "Formen weiterlegen", foot: "Den Teil, der sich wiederholt, farbig einkreisen lassen.",
   tip: { l: ["Drei Formen wiederholen sich."], vis: { seq: { ...SEQ(["tr:g", "ci:y", "sq:b"], 3), mode: "show" } } },
   tasks: [
    { lv: 2, txt: "Ergänze die Formen.", cols: 1, items: [F(["tr:g", "ci:y", "sq:b"], 9, 3), F(["ci:y", "ci:y", "tr:g"], 9, 3), F(["sq:b", "tr:g", "tr:g"], 9, 3), F(["st:y", "ci:y", "he:o"], 9, 3)] },
    { lv: 2, txt: "Ergänze die Formen.", cols: 1, items: [F(["ci:y", "tr:g", "sq:b"], 9, 6), F(["he:o", "he:o", "st:y"], 9, 3)] },
   ], more: "formen" },
 /* S. 6 */
 { t: "Muster im Gitter", foot: "Spalte für Spalte vorgehen. Zeigefinger auf die Spalte legen, die kopiert wird.",
   tip: { l: ["Ein Kästchen bunt, ein Kästchen weiß …"], vis: { gmu: { ...GMU([RP("10", 8)], 8, "y"), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Setze das Muster fort: Tippe die Kästchen an.", cols: 1, items: [G(["10", "01"], 4, ["m"]), G(["10", "10", "10"], 4, ["y"]), G(["10", "00", "11", "11"], 4, ["b"])] },
    { lv: 2, txt: "Setze das Muster fort. Tippe zweimal für Blau.", cols: 1, items: [G(["10", "00", "02"], 4, ["y", "b"]), G(["110", "101", "000"], 6, ["m"])] },
   ], more: "gitter" },
 /* S. 7 */
 { t: "Muster im Gitter",
   tasks: [
    { lv: 2, txt: "Setze das Muster fort.", cols: 1, items: [G(["1001", "0110", "1001"], 8, ["m"]), G(["1000", "0200", "0010"], 8, ["y", "b"]), G(["12", "21", "12"], 4, ["m", "h"])] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 1, items: [G(["10", "11", "10"], 4, ["b"]), G(["1000", "1111", "0010"], 8, ["y"])] },
   ], more: "gitter" },
 /* S. 8 */
 { t: "Gleiche Figuren", foot: "Figuren aus Pappe ausschneiden und auf die Bilder legen.",
   tip: { l: ["Ich drehe die Figur. Sie bleibt gleich."], multi: [{ bw: { ...BW([{ poly: FLAG, color: "b" }], 0), mode: "show" } }, { bw: { ...BW([{ poly: FLAG, color: "b", rot: 90 }], 0), mode: "show" } }], ops: ["→"] },
   tasks: [
    { lv: 1, txt: "Welche Figur ist gleich (nur gedreht)? Tippe an.", cols: 1, items: [GLEICH(FLAG, "b", 180, true), GLEICH(LL, "g", 0, false), GLEICH(WI, "o", 90, false), GLEICH(LL, "#9b7ad6", 180, true)] },
    { lv: 2, txt: "Und hier?", cols: 1, items: [GLEICH(LL, "y", 270, true)] },
   ], more: "dreh" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie geht es weiter?", cols: 1, items: [WEITER("h", 3, true)] },
    { lv: 1, txt: "Ergänze die Formen.", cols: 1, items: [F(["ci:y", "tr:g"], 8, 4)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [G(["10", "01"], 4, ["m"])] },
    { lv: 1, txt: "Welche Figur ist gleich?", cols: 1, items: [GLEICH(FLAG, "b", 270, false)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich sehe, was sich ändert.", "Ich lege Formen weiter.", "Ich setze Muster fort.", "Ich finde gedrehte Figuren."] },
   ] },
];

const TOK = ["tr:g", "ci:y", "sq:b", "st:y", "he:o"];
const MORE = {
  weiter: { cols: 1, n: 2, gen: () => WEITER(pick(["h", "q", "k", "x"]), rnd(0, 3), Math.random() < .5) },
  formen: { cols: 1, n: 2, gen: () => { const a = pick(TOK); let b; do b = pick(TOK); while (b === a); const p = Math.random() < .5 ? [a, b] : [a, a, b]; return F(p, 9, p.length); } },
  gitter: { cols: 1, n: 1, gen: () => G([pick(["10", "100", "110"]), pick(["01", "010", "000"])], 6, [pick(["m", "y", "b"])]) },
  dreh: { cols: 1, n: 1, gen: () => GLEICH(pick([FLAG, LL, WI]), pick(["b", "g", "o"]), pick([90, 180, 270]), Math.random() < .5) },
};
