/* Klasse 3 · Heft 22 F · Würfelgebäude, Baupläne und Ansichten (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Geometrie/Heft22F_Wuerfelgebaeude_Bauplaene_Ansichten_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   BAU2([[hinten …], [vorn …]]) Gebäude · Bauplan als Tabelle (obere Zeile = hinten) · TURML = Ansicht „zeichnen“ (Türme bauen) */
const HEFT = {
  id: "k3heft22f", nr: "22 F", klasse: 3, version: 1,
  title: "Würfelgebäude, Baupläne und Ansichten",
  sub: "Würfel zählen, Baupläne, Türme, Ansichten von vorn · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Baue mit echten Würfeln nach. Unten im Plan ist vorn.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Holzwürfel und Winkelsteine sollten bereitliegen."],
    ["Aufbau", "Würfel in einfachen Reihen zählen → Bauplan verstehen (2×2) → Baupläne schreiben → nach Bauplan bauen und addieren → gleich hohe Türme mit Malaufgaben zählen → wachsende Gebäude → zwei Winkelsteine → Ansicht von vorn wählen → Ansichten zeichnen."],
    ["Typische Hürden", "Verdeckte Würfel werden oft vergessen. Nachbauen ist hier wichtiger als das Bild. Beim Bauplan verwechseln Kinder vorn und hinten; ein Pfeil „vorn“ auf dem Tisch und am Plan hilft. Bei Ansichten von rechts sollte das Kind wirklich um den Tisch gehen."],
    ["Interaktive Umsetzung", "Im Bauplan ist die obere Zeile hinten, die untere vorn. „Zeichne die Ansicht“: Mit „＋“ in jeder Spalte so viele Würfel stapeln, wie man von vorn sieht. Das eigene Bauen mit dem Partnerkind bleibt eine Handlungsaufgabe."],
  ],
};
const sum = rows => rows.flat().reduce((a, b) => a + b, 0);
const ZAEHL = rows => ({ bau2: BAU2(rows), e: [`[${sum(rows)}] Würfel`], lab: `Würfel ${sum(rows)}` });
const PLAN = (rows, given) => ({ head: rows[0].map(() => ""), ex: [], rows: rows.map(r => r.map(v => given ? String(v) : `[${v}]`)) });
const PLANI = (rows, ex) => ({ bau2: BAU2(rows), e: [...rows.map(r => r.map(v => ex ? v : `[${v}]`).join(" | ")), ex ? `${sum(rows)} Würfel` : `[${sum(rows)}] Würfel`], ex, small: true, lab: `Bauplan ${rows.map(r => r.join("")).join("/")}` });
const NACH = rows => ({ html: `<div class="bplan">${rows.map(r => `<div>${r.map(v => `<span>${v}</span>`).join("")}</div>`).join("")}</div>`, e: [`[${sum(rows)}] Würfel`], lab: `Nach Bauplan ${sum(rows)}` });
const PL = rows => `<div class="bplan">${rows.map(r => `<div>${r.map(v => `<span>${v}</span>`).join("")}</div>`).join("")}</div>`;
const WELCHER = (rows, wrong, first) => ({ multi: [{ bau2: BAU2(rows) }, { bw: BW(first ? [{ html: PL(rows) }, { html: PL(wrong) }] : [{ html: PL(wrong) }, { html: PL(rows) }], first ? 0 : 1) }], ops: ["→"], lab: "Welcher Bauplan" });
const TUERME = (n, h, ex) => ({ bau2: BAU2([Array(n).fill(h)]), e: [ex ? `${n} · ${h} = ${n * h}` : `[${n}] · [${h}] = [${n * h}]`], ex, lab: `Türme ${n} · ${h}` });
const front = rows => rows[0].map((_, c) => Math.max(...rows.map(r => r[c] || 0)));
const VORN = (rows, wrong, first) => ({ multi: [{ bau2: BAU2(rows) }, { bw: BW(first ? [{ flat: front(rows) }, { flat: wrong }] : [{ flat: wrong }, { flat: front(rows) }], first ? 0 : 1) }], ops: ["→"], lab: "Ansicht von vorn" });
const ZEICHNE = rows => ({ multi: [{ bau2: BAU2(rows) }, { turm: TURML(front(rows)) }], ops: ["→ von vorn"], lab: "Ansicht zeichnen" });
const WACHS = (seq, txt) => ({ html: `<span>${txt}</span>`, e: [`1.: ${seq[0]}   2.: ${seq[1]}   3.: ${seq[2]}   4.: [${seq[3]}]`], lab: `Wachsend ${seq.join(",")}` });
const WINKEL = (rows, col) => ({ bau2: { ...BAU2(rows), col }, e: rows.map(r => r.map(v => `[${v}]`).join(" | ")), small: true, lab: "Winkelsteine" });

const PAGES = [
 /* S. 2 */
 { t: "Würfel zählen", foot: "Manche Würfel sind verdeckt. Nachbauen hilft.",
   tip: { l: ["Ich baue mit Holzwürfeln nach. Dann zähle ich."], vis: { bau2: BAU2([[1, 2, 3]]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Würfel sind es?", cols: 4, items: [[[2, 1]], [[1, 3, 1]], [[2, 3, 1]], [[2, 2, 2]]].map(ZAEHL) },
    { lv: 2, txt: "", cols: 3, items: [[[1, 1], [1, 1]], [[2, 1], [1, 1]], [[2, 2], [3, 1]]].map(ZAEHL) },
    { lv: 2, txt: "", cols: 3, items: [[[2, 2], [2, 2]], [[3, 1], [2, 1]], [[1, 2, 3]]].map(ZAEHL) },
   ], more: "zaehl" },
 /* S. 3 */
 { t: "Bauplan verstehen", foot: "Hinten im Gebäude ist oben im Bauplan.",
   tip: { l: ["Der Bauplan zeigt das Gebäude von oben.", "Die Zahl sagt: So viele Würfel stehen aufeinander."], vis: { bau2: BAU2([[1, 3], [2, 1]]) }, eq: PL([[1, 3], [2, 1]]), r: ["Unten im Plan ist vorn."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen in den Bauplan.", cols: 3, items: [[[2, 1], [1, 1]], [[1, 2], [3, 1]], [[2, 2], [1, 3]]].map(r => PLANI(r)) },
    { lv: 1, txt: "Welcher Bauplan passt? Tippe an.", cols: 2, items: [WELCHER([[3, 1], [1, 2]], [[1, 2], [3, 1]], true), WELCHER([[1, 1], [2, 3]], [[2, 3], [1, 1]], true)] },
   ], more: "plan" },
 /* S. 4 */
 { t: "Baupläne schreiben", foot: "Erst die vordere Reihe (unten im Plan) aufschreiben.",
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach. Schreibe den Bauplan.", cols: 2, items: [[[1, 2, 1], [1, 1, 1]], [[2, 3, 1], [1, 2, 1]]].map(r => PLANI(r)) },
    { lv: 2, txt: "", cols: 2, items: [[[2, 2, 1], [1, 2, 1], [1, 1, 1]], [[3, 2, 1], [2, 1, 1]]].map(r => PLANI(r)) },
    { lv: 3, txt: "", cols: 2, items: [[[1, 1, 3], [1, 2, 2]], [[2, 1, 2], [2, 1, 2]]].map(r => PLANI(r)) },
   ], more: "plan" },
 /* S. 5 */
 { t: "Nach Bauplan bauen", foot: "Die Summe der Zahlen im Bauplan ist die Anzahl der Würfel.",
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach Bauplan. Wie viele Würfel brauchst du?", cols: 4, items: [[[1, 2], [2, 1]], [[3, 1], [1, 1]], [[2, 3], [1, 2]], [[1, 1, 2], [2, 1, 1]]].map(NACH) },
    { lv: 1, txt: "Zähle die Zahlen im Bauplan zusammen.", cols: 2, items: [{ html: PL([[2, 2], [1, 3]]), e: ["2 + 2 + 1 + 3 = [8]"] }, { html: PL([[3, 1, 2], [1, 1, 1]]), e: ["3 + 1 + 2 + 1 + 1 + 1 = [9]"] }] },
    { lv: 2, txt: "Welches Gebäude hat mehr Würfel? Tippe an.", cols: 1, items: [{ bw: BW([{ html: PL([[2, 2], [1, 2]]) }, { html: PL([[3, 1], [2, 2]]) }], 1), lab: "Mehr Würfel" }] },
    { lv: 2, txt: "Baue nach Bauplan. Wie viele Würfel brauchst du?", cols: 3, items: [[[2, 2, 2], [1, 1, 1]], [[3, 2, 1], [1, 2, 3]], [[1, 4], [2, 1]]].map(NACH) },
   ], more: "plan" },
 /* S. 6 */
 { t: "Türme zählen", foot: "Jeder Turm ist gleich hoch: Anzahl der Türme mal Höhe.",
   tip: { l: ["3 Türme mit je 4 Würfeln."], vis: { bau2: BAU2([[4, 4, 4]]) }, eq: "3 · 4 = 12", r: ["Ich rechne mal."] },
   tasks: [
    { lv: 1, txt: "Wie viele Würfel? Schreibe die Malaufgabe.", cols: 4, items: [[2, 3], [4, 2], [3, 3], [4, 2]].map(([n, h], i) => TUERME(n, h, i === 0)) },
    { lv: 2, txt: "", cols: 2, items: [{ bau2: BAU2([[2, 2, 2], [2, 2, 2]]), e: ["[6] · [2] = [12]"] }, { bau2: BAU2([[3, 3], [3, 3]]), e: ["[4] · [3] = [12]"] }] },
    { lv: 2, txt: "", cols: 3, items: [[5, 2], [2, 5], [3, 4]].map(([n, h]) => TUERME(n, h)) },
    { lv: 3, txt: "Baue 4 Türme mit je 3 Würfeln. Wie viele Würfel sind es?", cols: 1, items: [{ e: ["[4] · [3] = [12] Würfel"] }] },
   ], more: "turm" },
 /* S. 7 */
 { t: "Wachsende Gebäude", foot: "Mit Würfeln nachbauen und das 4. Gebäude wirklich bauen.",
   tip: { l: ["Was kommt immer dazu?"] },
   tasks: [
    { lv: 1, txt: "Wie viele Würfel hat das 4. Gebäude?", cols: 1, items: [WACHS([1, 2, 3, 4], "Turm: immer 1 Würfel dazu"), WACHS([2, 3, 4, 5], "Reihe: immer 1 Würfel dazu"), WACHS([2, 4, 6, 8], "Doppelturm: immer 2 Würfel dazu")] },
    { lv: 2, txt: "", cols: 1, items: [{ multi: [{ bau2: BAU2([[1]]) }, { bau2: BAU2([[2, 1]]) }, { bau2: BAU2([[3, 2, 1]]) }], e: ["1.: 1   2.: 3   3.: 6   4.: [10]"], lab: "Treppe" }, WACHS([2, 4, 6, 8], "Würfelpaare: immer 2 dazu")] },
   ], more: "turm" },
 /* S. 8 */
 { t: "Winkelsteine", foot: "Winkelsteine aus Steckwürfeln bauen.",
   tip: { l: ["Ein Winkelstein hat 3 Würfel."], vis: { bau2: { ...BAU2([[2, 1]]), col: [[["y", "y"], ["y"]]] } }, r: ["Zwei Winkelsteine haben 6 Würfel."] },
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach. Schreibe den Bauplan.", cols: 3, items: [WINKEL([[3, 3]], [[["y", "y", "b"], ["y", "b", "b"]]]), WINKEL([[2, 1], [1, 2]], [[["y", "y"], ["b"]], [["y"], ["b", "b"]]]), WINKEL([[1, 1, 1], [1, 1, 1]], [[["y"], ["y"], ["b"]], [["y"], ["b"], ["b"]]])] },
    { lv: 2, txt: "Rechne.", cols: 1, items: [{ e: ["4 Winkelsteine: [4] · [3] = [12] Würfel"] }, { e: ["2 Winkelsteine: [6] Würfel   3 Winkelsteine: [9] Würfel   5 Winkelsteine: [15] Würfel"], small: true }] },
    { lv: 3, txt: "Wie viele Winkelsteine brauchst du für 15 Würfel?", cols: 1, items: [{ e: ["[15] : [3] = [5] Winkelsteine"] }] },
   ], more: "turm" },
 /* S. 9 */
 { t: "Ansicht von vorn",
   tip: { l: ["Ich schaue von vorn auf das Gebäude."], multi: [{ bau2: BAU2([[1, 2], [1, 1]]) }, { bw: { ...BW([{ flat: [1, 2] }], 0), mode: "show" } }], ops: ["→"], r: ["Ich sehe die Türme nebeneinander."] },
   tasks: [
    { lv: 1, txt: "Was siehst du von vorn? Tippe an.", cols: 1, items: [VORN([[2, 1, 1]], [1, 1, 2], true), VORN([[1, 3]], [3, 1], false), VORN([[1, 1], [2, 1]], [1, 2], true)] },
    { lv: 2, txt: "", cols: 1, items: [VORN([[3, 1], [1, 2]], [2, 2], true), VORN([[1, 2, 1], [1, 1, 3]], [1, 1, 3], false)] },
   ], more: "vorn" },
 /* S. 10 */
 { t: "Ansichten zeichnen", foot: "Bei Ansichten von rechts wirklich um den Tisch gehen.",
   tasks: [
    { lv: 1, txt: "Zeichne die Ansicht von vorn: Stapele Würfel.", cols: 1, items: [ZEICHNE([[2, 1]]), ZEICHNE([[1, 3, 2]]), ZEICHNE([[1, 1], [2, 1]])] },
    { lv: 2, txt: "", cols: 1, items: [ZEICHNE([[3, 1, 1], [1, 2, 1]]), ZEICHNE([[2, 2], [1, 3]])] },
   ], more: "vorn" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele Würfel sind es?", cols: 3, items: [[[1, 2, 3]], [[2, 2, 2]], [[2, 1], [3, 1]]].map(ZAEHL) },
    { lv: 1, txt: "Schreibe den Bauplan.", cols: 1, items: [PLANI([[1, 3], [2, 1]])] },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 1, items: [TUERME(3, 3)] },
    { lv: 1, txt: "Zeichne die Ansicht von vorn.", cols: 1, items: [ZEICHNE([[2, 1, 3]])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zähle Würfel.", "Ich lese und schreibe Baupläne.", "Ich zeichne die Ansicht von vorn."] },
   ] },
];

const MORE = {
  zaehl: { cols: 3, n: 3, gen: () => ZAEHL([[rnd(1, 3), rnd(1, 3), rnd(0, 2)]]) },
  plan: { cols: 2, n: 2, gen: () => PLANI([[rnd(1, 3), rnd(1, 3)], [rnd(1, 3), rnd(1, 3)]]) },
  turm: { cols: 3, n: 3, gen: () => TURM(rnd(2, 5), rnd(2, 4)) },
  vorn: { cols: 1, n: 1, gen: () => ZEICHNE([[rnd(1, 3), rnd(1, 3), rnd(1, 3)]]) },
};
