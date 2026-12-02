/* Klasse 4 · Heft 20 F · Raumvorstellung: Drehen, Würfelgebäude, Körper, Netze, Kippen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Geometrie/F-Hefte/Heft20F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Bausteine wie K3 20 F–22 F: BW (poly/rot/flip, bau2, net, Körper), SEQ/GMU, GEO/GEOL, BAU2, NETZL; Würfel kippen mit eigenem Würfelbild (WSVG) */
const HEFT = {
  id: "k4heft20f", nr: "20 F", klasse: 4, version: 1,
  title: "Raumvorstellung und Körper",
  sub: "Gedreht oder gespiegelt, Würfelgebäude, Körper, Ecken und Kanten, Netze, Würfel kippen · in kleinen Schritten",
  tool: ["koe", "netz", "wb"],
  hint: "Tipp: Nimm echtes Material. Bauen, drehen, falten – dann erst im Kopf.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Holzwürfel, Körpermodelle, Spielwürfel, Winkelsteine, Schere und Karopapier sollten bereitliegen."],
    ["Aufbau", "Gedreht/gespiegelt mit Vorlage → Würfelgebäude bauen und drehen → abzeichnen und Muster fortsetzen → Körper benennen → Ecken, Kanten, Flächen (Würfel/Quader zuerst) → Kantenmodelle → Würfelnetze vor Quadernetzen → Kippen (einmal, dann zweimal) → Quader aus Würfeln schichtweise → Winkelsteine."],
    ["Typische Hürden", "Räumliches Vorstellen gelingt vielen Kindern nur mit echtem Material. Lassen Sie Würfel, Netze und Winkelsteine wirklich bauen, ausschneiden und falten. · Beim Zählen von Ecken und Kanten hilft es, jede gezählte Stelle am Modell zu markieren."],
    ["Interaktive Umsetzung", "Bilder, Gebäude, Körper und Netze werden angetippt, Anzahlen eingetragen. Abzeichnen geschieht am Nagelbrett, Muster werden durch Antippen fortgesetzt, Netze durch Antippen eines Kästchens ergänzt. Beim Kippen zeigt ein Würfelbild, welche Zahl oben, vorn und rechts liegt. Ausschneiden, Falten und das Kantenmodell bleiben Handlungsaufgaben."],
  ],
};
/* Figuren (wie K3 20 F) */
const LL = [[10, 10], [24, 10], [24, 42], [44, 42], [44, 54], [10, 54]], FL = [[16, 54], [16, 8], [46, 18], [20, 28], [20, 54]], ZZ = [[10, 10], [30, 10], [30, 28], [50, 28], [50, 54], [30, 54], [30, 36], [10, 36]], TT = [[8, 10], [50, 10], [50, 22], [36, 22], [36, 54], [22, 54], [22, 22], [8, 22]];
const DREH = (poly, color, list) => ({ multi: [{ bw: { ...BW([{ poly, color }], 0), mode: "show" } }, { bw: BW(list.map(([rot, flip]) => ({ poly, color, rot, flip })), list.map(([, f], i) => f ? -1 : i).filter(i => i >= 0)) }], ops: ["→"], lab: "Nur gedreht" });
const FALSCH = (poly, color, rots, bad) => ({ bw: BW(rots.map((r, i) => ({ poly, color, rot: r, flip: i === bad })), bad), lab: "Was passt nicht" });
const AB = (v, n = 5) => ({ multi: [{ geo: GEO(v, n) }, { geo: GEOL(v, n, true) }], ops: ["→"], lab: "Abzeichnen" });
const rep = (pat, n) => Array.from({ length: n }, (_, i) => pat[i % pat.length]);
/* Würfelgebäude */
const sum = rows => rows.flat().reduce((a, b) => a + b, 0);
const ZAEHL = rows => ({ bau2: BAU2(rows), e: [`[${sum(rows)}] Würfel`], lab: `Würfel ${sum(rows)}` });
const PLANI = rows => ({ bau2: BAU2(rows), e: [...rows.map(r => r.map(v => `[${v}]`).join(" | ")), `[${sum(rows)}] Würfel`], small: true, lab: `Bauplan ${rows.map(r => r.join("")).join("/")}` });
const rot90 = rows => rows[0].map((_, c) => rows.map(r => r[c]).reverse());
const rot180 = rows => rows.map(r => [...r].reverse()).reverse();
const GEDR = (rows, wrong, okFirst, r = 1) => { const d = r === 2 ? rot180(rows) : rot90(rows), o = okFirst ? [d, wrong] : [wrong, d];
  return { multi: [{ bw: { ...BW([{ bau2: rows }], 0), mode: "show" } }, { bw: BW(o.map(x => ({ bau2: x })), okFirst ? 0 : 1) }], ops: ["→"], lab: "Dasselbe Gebäude, gedreht" }; };
const SCHICHT = (r, c, s) => ({ bau2: BAU2(Array.from({ length: r }, () => Array(c).fill(s))), e: [`eine Schicht: [${r * c}]`, `[${s}] Schichten: [${r * c * s}] Würfel`], small: true, lab: `Quader ${r}·${c}·${s}` });
const WINKEL = (rows, col, n) => ({ bau2: { ...BAU2(rows), col }, e: [`[${n}] Winkelsteine`], lab: `Winkelsteine ${n}` });
/* Körper */
const NAME = { wuerfel: "Würfel", quader: "Quader", kugel: "Kugel", pyramide: "Pyramide", kegel: "Kegel", zylinder: "Zylinder", prisma: "Prisma" };
const SCHREIB = k => ({ kp: KOE(k), e: [`[${NAME[k]}]`], lab: `Name ${NAME[k]}` });
const EKF = (k, e, ka, f) => ({ kp: KOE(k), e: [`Ecken: [${e}]`, `Kanten: [${ka}]`, `Flächen: [${f}]`], small: true, lab: `${NAME[k]} zählen` });
const JN = (s, ja) => ({ e: [s], choice: { q: "", opts: ["stimmt", "stimmt nicht"], ok: ja ? 0 : 1 }, small: true, lab: s });
const WER = (s, opts, ok) => ({ e: [s], choice: { q: "", opts, ok }, small: true, lab: s });
const BEISP = (k, opts, ok) => ({ kp: KOE(k), choice: { q: `Was hat die Form ${k === "kugel" ? "einer Kugel" : `eines ${NAME[k]}s`}?`, opts, ok }, lab: `Beispiel ${NAME[k]}` });
/* Netze */
const KREUZ = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], T2 = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]], TREPPE = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]];
const BLOCK = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], REIHE6 = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], LANG5 = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], ZWEIOBEN = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3]];
const NW = (a, b, okA) => ({ bw: BW([{ net: a }, { net: b }], okA ? 0 : 1), lab: "Würfelnetz?" });
const FEHLT = (c0, top) => ({ netz: NETZL(3, 6, [[0, c0 + top], ...[0, 1, 2, 3].map(i => [1, c0 + i])], [0, 1, 2, 3].map(i => [2, c0 + i])), lab: "Ein Quadrat fehlt" });
const FEHLT2 = (c0, bot) => ({ netz: NETZL(3, 6, [[2, c0 + bot], ...[0, 1, 2, 3].map(i => [1, c0 + i])], [0, 1, 2, 3].map(i => [0, c0 + i])), lab: "Ein Quadrat fehlt" });
/** Quadernetz aus Rechtecken [x, y, w, h] (Einheit = Kästchen) */
const QSVG = rects => { const W = Math.max(...rects.map(r => r[0] + r[2])), H = Math.max(...rects.map(r => r[1] + r[3])), u = 18;
  return `<svg viewBox="-2 -2 ${W * u + 4} ${H * u + 4}" width="${W * u + 4}" height="${H * u + 4}" aria-hidden="true">${rects.map(([x, y, w, h]) => `<rect x="${x * u}" y="${y * u}" width="${w * u}" height="${h * u}" fill="#f6d77a" stroke="#333" stroke-width="1.5"/>`).join("")}</svg>`; };
const QN = (rects, ja) => ({ html: QSVG(rects), choice: { q: "Quader?", opts: ["ja", "nein"], ok: ja ? 0 : 1 }, lab: "Quadernetz?" });
const Q_OK = [[0, 1, 1, 2], [1, 1, 3, 2], [4, 1, 1, 2], [5, 1, 3, 2], [1, 0, 3, 1], [1, 3, 3, 1]], Q_OK2 = [[0, 1, 3, 2], [3, 1, 1, 2], [4, 1, 3, 2], [7, 1, 1, 2], [0, 0, 3, 1], [4, 3, 3, 1]];
const Q_BAD = [[0, 1, 1, 2], [1, 1, 3, 2], [4, 1, 1, 2], [5, 1, 3, 2], [1, 0, 3, 1], [5, 0, 3, 1]], Q_BAD2 = [[0, 1, 1, 2], [1, 1, 3, 2], [4, 1, 3, 2], [7, 1, 1, 2], [1, 0, 3, 1], [1, 3, 3, 1]];
/* Würfel kippen: Spielwürfel startet mit oben 1, vorn 2, rechts 3 */
const START = { o: 1, v: 2, r: 3, l: 4, h: 5, u: 6 };
const KIPP = { rechts: s => ({ ...s, o: s.l, r: s.o, u: s.r, l: s.u }), links: s => ({ ...s, o: s.r, l: s.o, u: s.l, r: s.u }), hinten: s => ({ ...s, o: s.v, h: s.o, u: s.h, v: s.u }), vorn: s => ({ ...s, o: s.h, v: s.o, u: s.v, h: s.u }) };
const kipp = moves => moves.reduce((s, m) => KIPP[m](s), START);
const WSVG = (s = START) => `<svg viewBox="0 0 90 84" width="84" height="78" aria-hidden="true"><g stroke="#333" stroke-width="2" stroke-linejoin="round" font-family="sans-serif" font-weight="700" text-anchor="middle"><path d="M8 26 L38 12 L82 22 L52 36Z" fill="#fff"/><path d="M8 26 L52 36 L52 80 L8 70Z" fill="#f2f2f2"/><path d="M52 36 L82 22 L82 66 L52 80Z" fill="#dcdcdc"/></g><g font-family="sans-serif" font-weight="700" text-anchor="middle" font-size="16" fill="#3d3d9e"><text x="45" y="30">${s.o}</text><text x="30" y="60">${s.v}</text><text x="67" y="56">${s.r}</text></g></svg>`;
const GEG = n => ({ e: [`${n} gegenüber [${7 - n}]`] });
const K1 = m => ({ html: WSVG(), e: [`einmal nach ${m}`, `oben: [${kipp([m]).o}]`], small: true, lab: `Kippen ${m}` });
const K2 = (a, b) => ({ html: WSVG(), e: [`einmal nach ${a}`, `einmal nach ${b}`, `oben: [${kipp([a, b]).o}]`], small: true, lab: `Kippen ${a} ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Gedreht oder gespiegelt?",
   tip: { l: ["Gedreht: Die Figur liegt nur anders.", "Gespiegelt: Die Figur ist umgeklappt."] },
   tasks: [
    { lv: 1, txt: "Welche Bilder sind nur gedreht? Tippe an.", cols: 1, items: [DREH(LL, "b", [[90, 0], [180, 1], [180, 0]]), DREH(FL, "g", [[270, 1], [90, 0], [0, 1]])] },
    { lv: 2, txt: "", cols: 1, items: [DREH(ZZ, "o", [[0, 1], [90, 0], [90, 1]]), DREH(TT, "b", [[90, 0], [180, 1], [270, 0]])] },
   ] },
 /* S. 3 */
 { t: "Was passt nicht?",
   tip: { l: ["Vier Bilder sind gedreht. Ein Bild ist gespiegelt.", "Das passt nicht."] },
   tasks: [
    { lv: 1, txt: "Welches Bild passt nicht? Tippe an.", cols: 1, items: [FALSCH(LL, "b", [0, 90, 180, 0, 270], 3), FALSCH(FL, "g", [0, 90, 0, 90, 180], 1)] },
    { lv: 2, txt: "", cols: 1, items: [FALSCH(ZZ, "o", [0, 90, 180, 270, 0], 4), FALSCH(TT, "m", [0, 90, 180, 270, 0], 2), FALSCH(LL, "y", [0, 90, 180, 270, 0], 0), FALSCH(FL, "b", [270, 0, 90, 180, 0], 1)] },
   ] },
 /* S. 4 */
 { t: "Muster weiterdenken",
   tip: { l: ["Wohin wandert die graue Fläche?", "Immer ein Stück weiter."], vis: { seq: { ...SEQ(["q:ol", "q:or", "q:ur", "q:ul"], 4), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Wie geht es weiter? Tippe an.", cols: 1, items: [{ seq: SEQ(rep(["q:ol", "q:or", "q:ur", "q:ul"], 8), 3), lab: "Viertel wandern" }, { seq: SEQ(rep(["x:l", "x:o", "x:r", "x:u"], 8), 3), lab: "Dreieck wandert" }] },
    { lv: 2, txt: "", cols: 1, items: [{ seq: SEQ(rep(["k:ol", "k:ur", "k:or", "k:ul"], 8), 3), lab: "Kreis springt" }] },
   ], more: "muster" },
 /* S. 5 */
 { t: "Würfelgebäude bauen",
   tip: { l: ["Ich baue mit Würfeln nach.", "Dann zähle ich."], vis: { bau2: BAU2([[2, 1]]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach. Wie viele Würfel sind es?", cols: 4, items: [[[2, 1]], [[1, 2, 1]], [[1, 1, 1]], [[2, 2, 2]]].map(ZAEHL) },
    { lv: 2, txt: "", cols: 4, items: [[[2, 2]], [[1, 1], [1, 1]], [[3, 1, 1]], [[2, 1], [1, 0]]].map(ZAEHL) },
    { lv: 2, txt: "Schreibe den Bauplan. Wie viele Würfel stehen auf jedem Feld?", cols: 2, items: [[[3, 2, 1]], [[1, 2, 1], [2, 2, 1]], [[1, 1, 1], [2, 1, 1]], [[3, 1], [2, 1]]].map(PLANI) },
   ], more: "zaehl" },
 /* S. 6 */
 { t: "Würfelgebäude drehen",
   tip: { l: ["Ich baue das Gebäude und drehe es auf dem Tisch.", "Es bleibt dasselbe Gebäude."] },
   tasks: [
    { lv: 1, mat: true, txt: "Welches Gebäude ist dasselbe, nur gedreht? Tippe an.", cols: 1, items: [GEDR([[1, 2, 3]], [[2, 1, 3]], true, 2), GEDR([[2, 1], [1, 1]], [[2, 2], [1, 1]], false)] },
    { lv: 2, txt: "", cols: 1, items: [GEDR([[3, 1], [2, 1]], [[3, 2], [1, 1]], true), GEDR([[1, 1, 2], [1, 0, 0]], [[1, 1, 2], [0, 0, 1]], false, 2)] },
   ] },
 /* S. 7 */
 { t: "Abzeichnen",
   tip: { l: ["Ich beginne an einer Ecke.", "Ich zähle die Kästchen bis zur nächsten Ecke."] },
   tasks: [
    { lv: 1, txt: "Zeichne ab.", cols: 1, items: [AB([[0, 0], [0, 2], [1, 2], [1, 3], [3, 3], [3, 0]]), AB([[0, 2], [2, 4], [4, 2], [2, 0]])] },
    { lv: 2, txt: "", cols: 1, items: [AB([[0, 1], [0, 3], [2, 3], [2, 4], [4, 4], [4, 0], [2, 0], [2, 1]])] },
   ] },
 /* S. 8 */
 { t: "Muster fortsetzen",
   tip: { l: ["Ich sehe mir an, was sich wiederholt.", "Dann mache ich genau so weiter."] },
   tasks: [
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [{ gmu: { ...GMU(["110110110110110110"], 6), colors: ["b"] }, lab: "Streifen" }, { gmu: { ...GMU(["121212121212121212", "212121212121212121"], 4), colors: ["b", "y"] }, lab: "Schachbrett" }] },
    { lv: 2, txt: "", cols: 1, items: [{ gmu: { ...GMU(["100100100100100100", "010010010010010010", "001001001001001001"], 6), colors: ["r"] }, lab: "Treppe" }] },
   ] },
 /* S. 9 */
 { t: "Körper benennen",
   tip: { l: ["Diese Körper musst du kennen:", "Würfel, Quader, Kugel, Zylinder"], vis: { bw: { ...BW(["wuerfel", "quader", "kugel", "zylinder"], 0), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Schreibe die Namen. Wörter: Kegel, Kugel, Prisma, Pyramide, Quader, Würfel, Zylinder", cols: 4, items: ["wuerfel", "kugel", "zylinder", "quader", "kegel", "pyramide", "prisma"].map(SCHREIB) },
    { lv: 1, txt: "Welche Körper können rollen? Tippe alle an.", cols: 1, items: [{ bw: BW(["wuerfel", "kugel", "quader", "zylinder", "pyramide", "kegel"], [1, 3, 5]), lab: "Rollen" }] },
    { lv: 2, txt: "Wo findest du diese Körper? Tippe ein Beispiel an.", cols: 2, items: [BEISP("wuerfel", ["Spielwürfel", "Dose"], 0), BEISP("quader", ["Ball", "Schuhkarton"], 1), BEISP("kugel", ["Ball", "Buch"], 0), BEISP("zylinder", ["Dose", "Würfel"], 0)] },
   ] },
 /* S. 10 */
 { t: "Ecken, Kanten, Flächen",
   tip: { l: ["Ecke: hier treffen sich Kanten.", "Kante: Linie zwischen zwei Flächen.", "Fläche: ebene Seite."], vis: { kp: { ...KOE("wuerfel"), size: 100, cap: "Ecke · Kante · Fläche" } } },
   tasks: [
    { lv: 1, mat: true, txt: "Nimm einen Würfel. Zähle. Markiere jede Ecke.", cols: 2, items: [EKF("wuerfel", 8, 12, 6)] },
    { lv: 1, mat: true, txt: "Nimm einen Quader. Zähle.", cols: 2, items: [EKF("quader", 8, 12, 6)] },
    { lv: 2, txt: "Was ist gleich bei Würfel und Quader? Was ist anders?", cols: 1, items: [WER("Gleich ist …", ["die Anzahl der Ecken, Kanten und Flächen", "die Form der Flächen"], 0), WER("Anders ist …", ["Der Würfel hat nur Quadrate.", "Der Würfel hat mehr Ecken."], 0)] },
    { lv: 2, txt: "Welche Form haben die Flächen?", cols: 3, items: [["wuerfel", 0], ["quader", 1], ["pyramide", 2]].map(([k, ok]) => ({ kp: KOE(k), choice: { q: "", opts: ["nur Quadrate", "Rechtecke", "Dreiecke und ein Quadrat"], ok }, lab: `Flächen ${NAME[k]}` })) },
   ] },
 /* S. 11 */
 { t: "Pyramide und Prisma",
   tip: { l: ["Pyramide: unten ein Viereck, oben eine Spitze.", "Prisma: vorne und hinten ein Dreieck."], vis: { bw: { ...BW(["pyramide", "prisma"], 0), mode: "show" } } },
   tasks: [
    { lv: 1, mat: true, txt: "Zähle Ecken, Kanten und Flächen.", cols: 2, items: [EKF("pyramide", 5, 8, 5), EKF("prisma", 6, 9, 5)] },
    { lv: 1, txt: "Stimmt das?", cols: 2, items: [JN("Die Pyramide hat eine Spitze.", 1), JN("Das Prisma hat zwei Dreiecke.", 1), JN("Die Kugel hat Ecken.", 0), JN("Der Zylinder hat zwei Kreise.", 1)] },
    { lv: 2, txt: "Welcher Körper bin ich?", cols: 1, items: [WER("Ich bin rund und kann in alle Richtungen rollen.", ["Zylinder", "Kugel"], 1), WER("Ich habe 6 gleiche Quadrate.", ["Würfel", "Quader"], 0), WER("Ich habe eine Spitze und einen Kreis.", ["Pyramide", "Kegel"], 1)] },
    { lv: 2, txt: "Schreibe den Namen.", cols: 4, items: ["prisma", "pyramide", "kegel", "zylinder"].map(SCHREIB) },
   ] },
 /* S. 12 */
 { t: "Kantenmodelle",
   tip: { l: ["Für ein Kantenmodell brauche ich Stäbchen für die Kanten", "und Knete für die Ecken."] },
   tasks: [
    { lv: 1, mat: true, txt: "Ein Würfel aus Stäbchen.", cols: 1, items: [{ kp: KOE("wuerfel"), e: ["Wie viele Stäbchen? [12]", "Wie viele Knetkugeln? [8]"], small: true, lab: "Kantenmodell Würfel" }] },
    { lv: 1, txt: "Alle Stäbchen sind gleich lang. Reicht es für einen Würfel?", cols: 3, items: [[12, 0], [10, 1], [14, 0]].map(([n, ok]) => ({ e: [`${n} Stäbchen, je 6 cm`], choice: { q: "", opts: ["ja", "nein"], ok }, lab: `${n} Stäbchen` })) },
    { lv: 2, txt: "Ein Quader braucht 4 lange, 4 mittlere und 4 kurze Stäbchen. Wie viele sind es zusammen?", cols: 1, items: [{ e: ["4 + 4 + 4 = [12] Stäbchen"] }] },
    { lv: 2, mat: true, txt: "Zähle die Ecken und Kanten am Modell.", cols: 2, items: [{ kp: KOE("wuerfel"), e: ["Ecken: [8]", "Kanten: [12]"], small: true }, { kp: KOE("quader"), e: ["Ecken: [8]", "Kanten: [12]"], small: true }] },
   ] },
 /* S. 13 */
 { t: "Würfelnetze und Quadernetze",
   tip: { l: ["Ein Würfelnetz hat 6 Quadrate.", "Ich schneide aus und falte."], vis: { bw: { ...BW([{ net: KREUZ }], 0), mode: "show" } } },
   tasks: [
    { lv: 1, mat: true, txt: "Aus welchem Netz kannst du einen Würfel falten? Tippe an.", cols: 2, items: [NW(KREUZ, BLOCK, true), NW(REIHE6, T2, false), NW(TREPPE, LANG5, true)] },
    { lv: 2, txt: "", cols: 2, items: [NW(BLOCK, ZWEIOBEN, false), NW(T2, REIHE6, true)] },
    { lv: 2, txt: "Ein Quadernetz hat Rechtecke. Kannst du daraus einen Quader falten?", cols: 2, items: [QN(Q_OK, true), QN(Q_BAD, false), QN(Q_BAD2, false), QN(Q_OK2, true)] },
   ] },
 /* S. 14 */
 { t: "Netze ergänzen",
   tip: { l: ["Es fehlt eine Fläche.", "Ich stelle mir vor, wie ich falte."] },
   tasks: [
    { lv: 1, txt: "Ergänze zu einem Würfelnetz. Tippe ein Kästchen an.", cols: 1, items: [FEHLT(1, 1), FEHLT2(1, 2)] },
    { lv: 2, txt: "", cols: 1, items: [FEHLT(0, 3), FEHLT2(2, 0)] },
   ] },
 /* S. 15 */
 { t: "Würfel kippen",
   tip: { l: ["Kippe ich nach rechts, liegt die linke Fläche oben.", "Gegenüber ergibt immer 7."], eq: WSVG() },
   tasks: [
    { lv: 1, mat: true, txt: "Was liegt gegenüber?", cols: 3, items: [1, 2, 3, 4, 5, 6].map(GEG) },
    { lv: 1, txt: "Kippe einmal. Welche Zahl liegt oben?", cols: 2, items: ["rechts", "links", "hinten", "vorn"].map(K1) },
    { lv: 2, txt: "Kippe zweimal.", cols: 2, items: [["rechts", "rechts"], ["hinten", "hinten"], ["links", "links"], ["vorn", "vorn"]].map(([a, b]) => K2(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [["rechts", "hinten"], ["hinten", "links"], ["vorn", "rechts"], ["links", "vorn"]].map(([a, b]) => K2(a, b)) },
   ], more: "kipp" },
 /* S. 16 */
 { t: "Quader aus Würfeln",
   tip: { l: ["Ich zähle die Würfel in einer Schicht.", "Dann zähle ich die Schichten."], eq: "6 in einer Schicht, 2 Schichten: 12" },
   tasks: [
    { lv: 1, txt: "Wie viele Würfel sind es?", cols: 3, items: [[2, 2, 1], [2, 3, 1], [2, 2, 2]].map(x => SCHICHT(...x)) },
    { lv: 2, txt: "", cols: 3, items: [[2, 3, 2], [2, 4, 2], [3, 3, 2]].map(x => SCHICHT(...x)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: [[6, 2], [4, 3], [8, 2], [9, 3]].map(([a, s]) => ({ e: [`${a} Würfel in einer Schicht, ${s} Schichten.`, `Zusammen: [${a * s}] Würfel`], small: true })) },
   ], more: "schicht" },
 /* S. 17 */
 { t: "Winkelsteine",
   tip: { l: ["Ein Winkelstein hat drei Würfel.", "Ich zähle die Farben."], vis: { bau2: { ...BAU2([[2, 1]]), col: [[["y", "y"], ["y"]]] } } },
   tasks: [
    { lv: 1, txt: "Wie viele Winkelsteine sind es?", cols: 3, items: [WINKEL([[3, 3]], [[["y", "y", "b"], ["y", "b", "b"]]], 2), WINKEL([[2, 1], [1, 2]], [[["y", "y"], ["b"]], [["y"], ["b", "b"]]], 2), WINKEL([[2, 2, 2, 2], [1, 1, 1, 1]], [[["y", "y"], ["b", "b"], ["r", "r"], ["g", "g"]], [["y"], ["b"], ["r"], ["g"]]], 4)] },
    { lv: 1, txt: "Wie viele Würfel brauchst du?", cols: 3, items: [2, 3, 4].map(n => ({ e: [`${n} Winkelsteine: [${3 * n}] Würfel`] })) },
    { lv: 2, txt: "Aus wie vielen Winkelsteinen besteht das Gebäude?", cols: 1, items: [WINKEL([[2, 2, 2], [2, 2, 2], [1, 1, 1]], [[["y", "y"], ["b", "b"], ["r", "r"]], [["g", "g"], ["m", "m"], ["o", "o"]], [["y"], ["b"], ["r"]]].map((r, i) => i === 2 ? r : r), 6)] },
   ] },
 /* S. 18 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Bilder sind nur gedreht? Tippe an.", cols: 1, items: [DREH(LL, "b", [[90, 0], [0, 1], [180, 0]])] },
    { lv: 1, txt: "Wie heißt der Körper?", cols: 3, items: ["quader", "zylinder", "pyramide"].map(SCHREIB) },
    { lv: 2, txt: "Aus welchem Netz kannst du einen Würfel falten? Tippe an.", cols: 2, items: [NW(KREUZ, REIHE6, true), NW(BLOCK, T2, false)] },
    { lv: 2, txt: "Welche Zahl liegt oben?", cols: 2, items: [K1("rechts"), K1("hinten")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne gedrehte Bilder.", "Ich kenne die Körper.", "Ich erkenne Würfelnetze.", "Ich kippe einen Würfel."] },
   ] },
];

const MORE = {
  muster: { cols: 1, n: 1, gen: () => ({ seq: SEQ(rep(pick([["q:ol", "q:or", "q:ur", "q:ul"], ["x:l", "x:o", "x:r", "x:u"]]), 8), 3) }) },
  zaehl: { cols: 3, n: 3, gen: () => ZAEHL([[rnd(1, 3), rnd(1, 3)], [rnd(1, 2), rnd(0, 2)]]) },
  kipp: { cols: 2, n: 2, gen: () => { const m = ["rechts", "links", "hinten", "vorn"]; return K2(pick(m), pick(m)); } },
  schicht: { cols: 3, n: 3, gen: () => SCHICHT(rnd(2, 3), rnd(2, 4), rnd(1, 3)) },
};
