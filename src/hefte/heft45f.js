/* Heft 45 F · Längen messen (Förderheft Größen, lila Eule)
   Quelle: Mathe2_Heft45F_Laengen_messen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   LANG = Gegenstände maßstäblich (Lineal anlegbar) · STRL = Strecke zeichnen */
const HEFT = {
  id: "heft45f", nr: "45 F", version: 1,
  title: "Längen messen",
  sub: "Länger und kürzer, am Lineal ablesen, messen und Strecken zeichnen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Lege das Lineal immer bei 0 an.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die bei Größen viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Echtes Lineal und echte Stifte sollten bereitliegen."],
    ["Aufbau", "Länger und kürzer an einer gemeinsamen Linie → Aussagen „länger als / kürzer als / genauso lang wie“ → am angelegten Lineal ablesen → selbst messen (bis 10 cm) → Strecken messen → Strecken zeichnen im Gitter."],
    ["Typische Hürden", "Das Kind legt bei 1 oder am Rand des Lineals an: Null rot markieren. · Es zählt Striche statt Abstände: Zentimeter als Abstände („Sprünge“) zeigen."],
    ["Interaktive Umsetzung", "Bildschirme zeigen Zentimeter nicht in echter Größe. Deshalb wird in der App mit dem eingeblendeten Lineal gemessen (Knopf „Lineal anlegen“); die Längen stimmen im Verhältnis. Mit dem echten Lineal am Bildschirm zu messen, ergibt andere Werte. Das Messen im Mäppchen bleibt eine Handlungsaufgabe."],
  ],
};
const ROW = (k, cm, c) => [k, cm, c];
const WAHL = (rows, ok) => ({ bw: BW(rows.map(r => ({ len: r })), ok), lab: "Länge wählen" });
const ABLESEN = (cm, c, ex) => ({ lang: LANG([ROW("stift", cm, c)], true), e: [ex ? `${cm} cm` : `[${cm}] cm`], ex, lab: `Ablesen ${cm}` });
const MESS = (k, cm, c, ex) => ({ lang: LANG([ROW(k, cm, c)], "tap"), e: [ex ? `${cm} cm` : `[${cm}] cm`], ex, lab: `Messen ${cm}` });
const ZEICHNE = cm => ({ html: `<b style="font-size:18px">${cm} cm</b>`, strl: STRL(cm), lab: `Zeichne ${cm} cm` });
const AUSSAGE = (rows, opts, ok) => ({ lang: LANG(rows), choice: { q: "", opts, ok }, small: true, lab: opts[ok] });

const PAGES = [
 /* S. 2 */
 { t: "Längen – Gegenstände vergleichen", foot: "Echte Stifte nebeneinanderlegen. Immer an einer Linie anlegen.",
   tip: { l: ["Ich lege beide an einer Linie an."], vis: { lang: LANG([ROW("stift", 5, "y"), ROW("stift", 3.5, "b")]) }, r: ["Welcher ist länger?"] },
   tasks: [
    { lv: 1, mat: true, txt: "Was ist länger? Tippe an.", cols: 1, items: [WAHL([ROW("stift", 5.5, "y"), ROW("stift", 3, "b")], 0), WAHL([ROW("pinsel", 4.2), ROW("lineal", 6.5)], 1), WAHL([ROW("radierer", 2.5), ROW("kreide", 4.5)], 1)] },
    { lv: 1, txt: "Was ist kürzer? Tippe an.", cols: 1, items: [WAHL([ROW("stift", 5, "g"), ROW("pinsel", 7)], 0), WAHL([ROW("lineal", 6), ROW("radierer", 3)], 1)] },
    { lv: 1, txt: "Welcher Stift ist am längsten? Tippe an.", cols: 1, items: [WAHL([ROW("stift", 3.5, "y"), ROW("stift", 6.5, "o"), ROW("stift", 4.8, "b")], 1)] },
    { lv: 2, txt: "Was ist am kürzesten? Tippe an.", cols: 1, items: [WAHL([ROW("pinsel", 5.8), ROW("kreide", 4.2), ROW("radierer", 2.2)], 2)] },
   ], more: "vgl" },
 /* S. 3 */
 { t: "Längen – Gegenstände vergleichen", foot: "„genauso lang wie“: Beide hören an derselben Stelle auf.",
   tasks: [
    { lv: 1, txt: "Was stimmt? Tippe an.", cols: 1, items: [AUSSAGE([ROW("stift", 4.4, "y"), ROW("kreide", 4.4)], ["Der Stift ist länger als die Kreide.", "Der Stift ist genauso lang wie die Kreide."], 1), AUSSAGE([ROW("lineal", 6), ROW("stift", 3.8, "y")], ["Das Lineal ist länger als der Stift.", "Das Lineal ist kürzer als der Stift."], 0), AUSSAGE([ROW("radierer", 2.6), ROW("pinsel", 5)], ["Der Radierer ist länger als der Pinsel.", "Der Radierer ist kürzer als der Pinsel."], 1)] },
    { lv: 1, txt: "Was stimmt? Tippe an.", cols: 1, items: [AUSSAGE([ROW("stift", 6.6, "y"), ROW("lineal", 5)], ["Der Stift ist kürzer als das Lineal.", "Der Stift ist länger als das Lineal."], 1), AUSSAGE([ROW("kreide", 3.4), ROW("radierer", 3.4)], ["Die Kreide ist länger als der Radierer.", "Die Kreide ist genauso lang wie der Radierer."], 1)] },
    { lv: 1, txt: "Welcher Stift ist am längsten? Tippe an.", cols: 1, items: [WAHL([ROW("stift", 5.2, "m"), ROW("stift", 4.2, "y"), ROW("stift", 7.4, "g")], 2)] },
    { lv: 2, txt: "Ordne nach der Länge.", cols: 1, items: [{ html: "<b>Von oben: A, B, C</b>", lang: LANG([ROW("lineal", 6.6), ROW("radierer", 2.5), ROW("stift", 4.4, "b")]), e: ["kürzester [B] < [C] < [A] längster"], lab: "Ordnen" }] },
   ], more: "vgl" },
 /* S. 4 */
 { t: "Längen – Messen in Zentimetern", foot: "Hier liegt das Lineal schon richtig an.",
   tip: { l: ["Der Stift beginnt bei 0. Er endet bei 5."], vis: { lang: LANG([ROW("stift", 5, "b")], true) }, r: ["Er ist 5 cm lang."] },
   tasks: [
    { lv: 1, txt: "Lies am Lineal ab. Wie lang ist der Stift?", cols: 1, items: [ABLESEN(3, "y"), ABLESEN(7, "g"), ABLESEN(4, "o"), ABLESEN(9, "m")] },
    { lv: 1, txt: "Lies am Lineal ab.", cols: 1, items: [ABLESEN(6, "b"), ABLESEN(2, "g")] },
   ], more: "mess" },
 /* S. 5 */
 { t: "Längen – Messen in Zentimetern", foot: "Am Bildschirm mit dem eingeblendeten Lineal messen, auf Papier mit dem echten Lineal.",
   tip: { l: ["Immer bei 0 anlegen!"], vis: { lang: LANG([ROW("lineal", 6)]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Wie lang sind die Stifte? Tippe auf „Lineal anlegen“ und miss.", cols: 2, items: [MESS("stift", 6, "y", true), MESS("stift", 3, "g"), MESS("stift", 8, "o"), MESS("stift", 5, "b"), MESS("stift", 10, "m"), MESS("stift", 2, "y")] },
    { lv: 2, txt: "Miss auch diese Stifte.", cols: 2, items: [MESS("stift", 4, "g"), MESS("stift", 9, "m")] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[3, 4], [5, 5], [6, 2]].map(([a, b]) => ({ e: [`${a} cm + ${b} cm = [${a + b}] cm`] })) },
   ], more: "mess" },
 /* S. 6 */
 { t: "Längen – Strecken messen", foot: "Lineal am Anfang der Strecke bei 0 anlegen.",
   tasks: [
    { lv: 1, txt: "Wie lang sind die Strecken? Miss.", cols: 2, items: [[4, true], [6], [2], [8], [5], [3]].map(([cm, ex]) => MESS("strecke", cm, null, ex)) },
    { lv: 2, txt: "Wie lang sind die Strecken? Miss.", cols: 2, items: [7, 1, 9, 4].map(cm => MESS("strecke", cm)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[2, 3], [4, 4], [7, 3]].map(([a, b]) => ({ e: [`${a} cm + ${b} cm = [${a + b}] cm`] })) },
    { lv: 3, txt: "Miss beide Strecken. Wie lang sind sie zusammen?", cols: 1, items: [{ lang: LANG([ROW("strecke", 3), ROW("strecke", 5)], "tap"), e: ["[3] cm + [5] cm = [8] cm"] }] },
   ], more: "mess" },
 /* S. 7 */
 { t: "Längen – Strecken zeichnen", foot: "Lineal mit der 0 genau an den Startstrich legen.",
   tip: { l: ["Am Strich anfangen.", "2 Kästchen sind 1 cm."], vis: { strl: { ...STRL(2), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Zeichne die Strecken: Tippe an, wo sie aufhört.", cols: 1, items: [2, 1, 3, 4].map(ZEICHNE) },
    { lv: 1, txt: "Zeichne die Strecken.", cols: 1, items: [5, 6, 7].map(ZEICHNE) },
    { lv: 2, txt: "Zeichne die Strecken.", cols: 1, items: [4, 8].map(ZEICHNE) },
    { lv: 3, txt: "Spanne ein Rechteck: 4 Kästchen lang und 2 Kästchen breit.", cols: 1, items: [{ geo: GEOL([[0, 0], [0, 4], [2, 4], [2, 0]], 6, true), lab: "Rechteck" }] },
   ], more: "zeichnen" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Was ist länger?", cols: 1, items: [WAHL([ROW("stift", 6, "y"), ROW("pinsel", 4.2)], 0)] },
    { lv: 1, txt: "Wie lang sind die Strecken?", cols: 2, items: [MESS("strecke", 4), MESS("strecke", 7)] },
    { lv: 1, txt: "Zeichne die Strecken.", cols: 1, items: [3, 6].map(ZEICHNE) },
    { lv: 1, txt: "Was ist am kürzesten?", cols: 1, items: [WAHL([ROW("stift", 5, "b"), ROW("radierer", 2.6), ROW("lineal", 4.4)], 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde, was länger oder kürzer ist.", "Ich lese am Lineal ab.", "Ich messe Strecken.", "Ich zeichne Strecken."] },
   ] },
];

const MORE = {
  vgl: { cols: 1, n: 2, gen: () => { const a = rnd(2, 9), b = a + (Math.random() < .5 ? rnd(1, 3) : -Math.min(a - 1, rnd(1, 3))); return WAHL([ROW("stift", a, "y"), ROW("stift", b, "b")], a > b ? 0 : 1); } },
  mess: { cols: 2, n: 2, gen: () => MESS(pick(["stift", "strecke"]), rnd(1, 10), pick(["y", "b", "g", "o"])) },
  zeichnen: { cols: 1, n: 2, gen: () => ZEICHNE(rnd(1, 10)) },
};
