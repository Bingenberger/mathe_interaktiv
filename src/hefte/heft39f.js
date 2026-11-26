/* Heft 39 F · Würfelnetze und Baupläne (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft39F_Wuerfelnetze_und_Bauplaene.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   NETZ/NETZL = Würfelnetz zeigen/ergänzen · BAU2 = Gebäude mit zwei Reihen (hinten, vorn) */
const HEFT = {
  id: "heft39f", nr: "39 F", version: 1,
  title: "Würfelnetze und Baupläne",
  sub: "Würfelnetze, Würfel zählen, Baupläne und Winkelsteine · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Baue mit echten Würfeln nach.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Holzwürfel und Karopapier sollten bereitliegen."],
    ["Aufbau", "Würfelnetz oder nicht (zwei zur Wahl) → ein fehlendes Quadrat → Würfel zählen (alle sichtbar) → Bauplan mit einer Reihe → mit zwei Reihen → Plan und Gebäude zuordnen → Winkelsteine mit Beispiel."],
    ["Typische Hürden", "Beim Netz werden Quadrate übereinander gefaltet: tatsächlich falten lassen. · Würfel werden doppelt gezählt: jeden Würfel antippen oder beim Nachbauen zählen. · Im Bauplan wird vorn und hinten verwechselt: Plan flach auf den Tisch legen, Gebäude daraufstellen, Kind sitzt an der unteren Kante."],
    ["Interaktive Umsetzung", "Fehlendes Quadrat: ein Kästchen antippen; jede Stelle, an der ein Würfelnetz entsteht, gilt als richtig. Bauplan mit zwei Reihen: obere Zeile = hinten, untere Zeile = vorn. Eigene Gebäude und das Anmalen der Winkelsteine bleiben Handlungsaufgaben."],
  ],
};
const KREUZ = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
const NETZWAHL = (a, b, okA) => ({ bw: BW([{ net: a }, { net: b }], okA ? 0 : 1), lab: "Würfelnetz?" });
const N_REIHE6 = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], N_BLOCK = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]];
const N_TREPPE = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]], N_KREUZ2 = [[0, 1], [1, 0], [1, 1], [2, 1], [2, 2], [3, 1]], N_FALSCH = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 1], [2, 2]];
const N_L = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2]], N_X = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3]];
/** 1-4-1: Reihe in Zeile 1 (Spalten c0..c0+3), oben ein Quadrat bei top; das untere fehlt (überall unter der Reihe richtig) */
const FEHLT = (c0, top) => ({ netz: NETZL(3, 6, [[0, c0 + top], ...[0, 1, 2, 3].map(i => [1, c0 + i])], [0, 1, 2, 3].map(i => [2, c0 + i])), lab: "Ein Quadrat fehlt" });
const FEHLT2 = (c0, bot) => ({ netz: NETZL(3, 6, [[2, c0 + bot], ...[0, 1, 2, 3].map(i => [1, c0 + i])], [0, 1, 2, 3].map(i => [0, c0 + i])), lab: "Ein Quadrat fehlt" });
const sum = a => a.flat().reduce((x, y) => x + y, 0);
const ZAEHL = rows => ({ bau2: BAU2(rows), e: [`[${sum(rows)}] Würfel`], lab: `Würfel zählen ${sum(rows)}` });
const PLAN1 = (hs, given = "") => ({ turm: TURM(hs), e: [hs.map((x, i) => given.includes(i) ? x : `[${x}]`).join(" | ")], lab: `Bauplan ${hs.join(" ")}` });
const PLAN2 = rows => ({ bau2: BAU2(rows), e: rows.map(r => r.map(x => `[${x}]`).join(" | ")), small: true, lab: `Bauplan ${rows.map(r => r.join("")).join("/")}` });
const WAHL = (plan, ok, wrong, first) => ({ e: [`Bauplan: ${plan}`], bw: BW(first ? [{ bau2: ok }, { bau2: wrong }] : [{ bau2: wrong }, { bau2: ok }], first ? 0 : 1), lab: `Gebäude zu ${plan}` });
const WINKEL = (rows, col) => ({ bau2: { ...BAU2(rows), col }, e: [`[${sum(rows)}] Würfel`], lab: "Winkelsteine" });

const PAGES = [
 /* S. 2 */
 { t: "Würfelnetze", foot: "Netze auf Karopapier zeichnen, ausschneiden und falten. Immer nur zwei Netze vergleichen.",
   tip: { l: ["Ein Würfel hat 6 Flächen.", "Ein Würfelnetz hat 6 Quadrate."], vis: { netz: NETZ(KREUZ) }, r: ["Ich falte es zu einem Würfel."] },
   tasks: [
    { lv: 1, mat: true, txt: "Welches Netz wird ein Würfel? Tippe an.", cols: 1, items: [NETZWAHL(KREUZ, N_REIHE6, true), NETZWAHL(N_BLOCK, N_TREPPE, false), NETZWAHL(N_KREUZ2, N_FALSCH, true)] },
    { lv: 2, txt: "Und hier?", cols: 1, items: [NETZWAHL(N_L, N_X, true)] },
   ], more: "netz" },
 /* S. 3 */
 { t: "Ein Quadrat fehlt", foot: "Es gibt mehrere richtige Stellen.",
   tip: { l: ["4 Quadrate in einer Reihe.", "Oben eins, unten eins."], vis: { netz: NETZ(KREUZ) } },
   tasks: [
    { lv: 1, txt: "Ein Quadrat fehlt. Tippe ein Kästchen an.", cols: 2, items: [FEHLT(1, 1), FEHLT2(1, 0)] },
    { lv: 2, txt: "", cols: 2, items: [FEHLT(0, 0), FEHLT2(2, 2)] },
    { lv: 2, txt: "", cols: 2, items: [FEHLT(1, 3), FEHLT2(0, 3)] },
   ], more: "netz" },
 /* S. 4 */
 { t: "Würfel zählen",
   tip: { l: ["Ich zähle jeden Würfel. Ich tippe ihn an."], vis: { bau2: BAU2([[1, 2]]) }, eq: "3 Würfel" },
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach. Wie viele Würfel?", cols: 3, items: [[[1, 1]], [[1, 2]], [[2, 1, 1]], [[1, 3]], [[2, 2]], [[1, 2, 3]]].map(ZAEHL) },
    { lv: 2, txt: "Und hier? Baue nach und zähle.", cols: 3, items: [[[2, 1], [1, 1]], [[1, 1], [1, 1]], [[3], [1, 1]]].map(ZAEHL) },
   ], more: "zaehl" },
 /* S. 5 */
 { t: "Bauplan", foot: "Erst nur eine Reihe. Für jede Spalte die Würfel zählen.",
   tip: { l: ["Im Bauplan steht, wie viele Würfel übereinander stehen."], vis: { turm: TURM([1, 3, 2]) }, eq: "1 | 3 | 2" },
   tasks: [
    { lv: 1, txt: "Baue nach. Schreibe den Bauplan.", cols: 2, items: [[2, 1, 1], [1, 2, 3], [3, 1, 2], [2, 2, 1]].map(h => PLAN1(h)) },
    { lv: 1, txt: "Baue nach dem Bauplan: Tippe ＋. Wie viele Würfel brauchst du?", cols: 3, items: [[1, 2, 1], [3, 1, 1], [2, 2, 2]].map(h => ({ html: `<span style="font-size:19px">${h.join(" | ")}</span>`, turm: TURML(h), e: [`[${h[0] + h[1] + h[2]}] Würfel`], lab: `Bauen ${h.join(" ")}` })) },
   ], more: "plan" },
 /* S. 6 */
 { t: "Bauplan mit zwei Reihen", foot: "Würfel auf einen Legeplan (Karte mit Kästchen) stellen. Die untere Reihe ist vorn.",
   tip: { l: ["Unten im Plan ist vorn."], vis: { bau2: BAU2([[2, 1], [1, 1]]) }, eq: "2 | 1<br>1 | 1" },
   tasks: [
    { lv: 2, txt: "Baue nach. Schreibe den Bauplan: oben hinten, unten vorn.", cols: 2, items: [[[1, 2], [1, 1]], [[2, 2], [1, 0]], [[3, 1], [1, 1]], [[2, 3], [1, 2]]].map(PLAN2) },
    { lv: 2, txt: "Und diese?", cols: 2, items: [[[1, 1], [2, 1]], [[3, 2], [1, 1]]].map(PLAN2) },
   ], more: "plan" },
 /* S. 7 */
 { t: "Bauplan lesen", foot: "Erst nach dem Plan bauen, dann vergleichen.",
   tasks: [
    { lv: 1, txt: "Welches Gebäude passt zum Bauplan? Tippe an.", cols: 1, items: [WAHL("1 | 3", [[1, 3]], [[3, 1]], true), WAHL("2 | 1 | 2", [[2, 2, 1]], [[2, 1, 2]], false), WAHL("hinten 1 | 1, vorn 2 | 1", [[1, 1], [1, 2]], [[1, 1], [2, 1]], false)] },
    { lv: 2, txt: "Und hier?", cols: 1, items: [WAHL("2 | 3", [[3, 2]], [[2, 3]], false), WAHL("1 | 2 | 2", [[1, 2, 2]], [[2, 2, 1]], true)] },
   ], more: "plan" },
 /* S. 8 */
 { t: "Winkelsteine", foot: "Das erste Gebäude ist ein Beispiel. Mit echten Winkelsteinen nachbauen.",
   tip: { l: ["Ein Winkelstein hat 3 Würfel."], vis: { bau2: { ...BAU2([[2, 1]]), col: [[["y", "y"], ["y"]]] } }, r: ["Zwei Winkelsteine: einer gelb, einer blau."] },
   tasks: [
    { lv: 1, mat: true, txt: "Baue mit 2 Winkelsteinen nach. Wie viele Würfel sind es?", cols: 2, items: [WINKEL([[2, 2, 2]], [[["y", "y"], ["y", "b"], ["b", "b"]]]), WINKEL([[2, 1, 2, 1]], [[["y", "y"], ["y"], ["b", "b"], ["b"]]]), WINKEL([[2, 2, 1, 1]], [[["y", "y"], ["y", "b"], ["b"], ["b"]]])] },
    { lv: 1, txt: "Rechne.", cols: 1, items: [{ e: ["Ein Winkelstein hat [3] Würfel."], small: true }, { e: ["Zwei Winkelsteine haben [6] Würfel."], small: true }] },
   ], more: "zaehl" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welches Netz wird ein Würfel?", cols: 1, items: [NETZWAHL(N_REIHE6, KREUZ, false)] },
    { lv: 1, txt: "Wie viele Würfel?", cols: 2, items: [ZAEHL([[1, 2]]), ZAEHL([[1, 2, 2]])] },
    { lv: 1, txt: "Schreibe den Bauplan.", cols: 1, items: [PLAN1([3, 1, 2])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne ein Würfelnetz.", "Ich zähle Würfel.", "Ich schreibe einen Bauplan.", "Ich baue mit Winkelsteinen."] },
   ] },
];

const MORE = {
  netz: { cols: 2, n: 2, gen: () => Math.random() < .5 ? FEHLT(rnd(0, 2), rnd(0, 3)) : FEHLT2(rnd(0, 2), rnd(0, 3)) },
  zaehl: { cols: 3, n: 3, gen: () => ZAEHL([[rnd(1, 3), rnd(1, 3), rnd(0, 2)]]) },
  plan: { cols: 2, n: 2, gen: () => PLAN1([rnd(1, 3), rnd(1, 3), rnd(1, 3)]) },
};
