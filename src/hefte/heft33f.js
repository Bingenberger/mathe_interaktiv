/* Heft 33 F · Körper und Würfelbauten (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft33F_Koerper_und_Wuerfelbauten.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   KP = Körperbild · BW = Bild antippen · TURM/TURML = Würfelbau zeigen/bauen · ECKEN = Ecken am Würfel antippen */
const HEFT = {
  id: "heft33f", nr: "33 F", version: 1,
  title: "Körper und Würfelbauten",
  sub: "Würfel, Quader, Kugel, Zylinder, Ecken, Türme und Baupläne · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Nimm echte Körper oder Holzwürfel in die Hand.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die in der Geometrie viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Echte Körper und Holzwürfel sollten immer bereitliegen."],
    ["Aufbau", "Drei Körper mit zwei Antworten → Zylinder dazu, Namen schreiben → Ecken, dann Kanten am Kantenmodell → einzelne Türme → zwei Türme → drei Türme in einer Reihe mit abnehmender Hilfe → Bauplan lesen und Würfel zählen."],
    ["Typische Hürden", "Ecken werden doppelt gezählt: jede gezählte Ecke markieren (im Heft: antippen färbt rot). · Würfelanzahl im Turm wird geschätzt: Würfel einzeln abbauen und zählen. · Reihenfolge im Bauplan: Bauplan unter das Gebäude legen, Feld für Feld von links nach rechts."],
    ["Interaktive Umsetzung", "„Baue nach dem Bauplan“: mit ＋ unter jedem Feld einen Würfel aufsetzen. Die Partneraufgaben („Suche im Klassenraum“, „Baue selbst drei Türme“) bleiben Handlungsaufgaben im Raum."],
  ],
};
const NAME = { wuerfel: "Würfel", quader: "Quader", kugel: "Kugel", zylinder: "Zylinder" };
const WIE = (k, other) => { const o = [NAME[k], NAME[other]]; return { kp: KOE(k), choice: { q: "", opts: o, ok: 0, hint: "Fühle den Körper: Hat er Ecken? Kann er rollen?" }, lab: `Körper ${NAME[k]}` }; };
const SCHREIB = k => ({ kp: KOE(k), e: [`[${NAME[k]}]`], lab: `Name ${NAME[k]}` });
const BAU = (hs, given) => ({ turm: TURM(hs), e: [hs.map((x, i) => (given || "").includes(i) ? String(x) : `[${x}]`).join(" | ")], lab: `Bauplan ${hs.join(" ")}` });
const ZAEHL = hs => ({ html: `<span style="font-size:20px">Bauplan: ${hs.join(" | ")}</span>`, turm: TURML(hs), e: [`[${hs.reduce((a, b) => a + b, 0)}] Würfel`], lab: `Bauen ${hs.join(" ")}` });

const PAGES = [
 /* S. 2 */
 { t: "Würfel, Quader, Kugel", foot: "Echte Körper in die Hand nehmen, fühlen und benennen.",
   tip: { l: ["Das sind Würfel, Quader und Kugel."], multi: [{ kp: { ...KOE("wuerfel"), cap: "Würfel" } }, { kp: { ...KOE("quader"), cap: "Quader" } }, { kp: { ...KOE("kugel"), cap: "Kugel" } }] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie heißt der Körper? Tippe an.", cols: 2, items: [WIE("kugel", "wuerfel"), WIE("wuerfel", "quader"), WIE("quader", "kugel"), WIE("wuerfel", "kugel"), WIE("kugel", "quader"), WIE("quader", "wuerfel")] },
    { lv: 1, txt: "Wo ist der Würfel? Tippe ihn an.", cols: 1, items: [{ bw: BW(["quader", "wuerfel", "kugel"], 1), lab: "Wo ist der Würfel" }] },
    { lv: 1, txt: "Wo ist die Kugel? Tippe sie an.", cols: 1, items: [{ bw: BW(["wuerfel", "quader", "kugel"], 2), lab: "Wo ist die Kugel" }] },
   ], more: "koerper" },
 /* S. 3 */
 { t: "Der Zylinder", foot: "Gegenstände aus dem Klassenraum den Körpern zuordnen.",
   tip: { l: ["Das ist ein Zylinder.", "Er sieht aus wie eine Dose."], vis: { kp: { ...KOE("zylinder"), cap: "Zylinder" } } },
   tasks: [
    { lv: 1, txt: "Schreibe die Namen: Würfel, Quader, Kugel, Zylinder.", cols: 4, items: ["zylinder", "wuerfel", "kugel", "quader"].map(SCHREIB) },
    { lv: 1, txt: "Welcher Körper ist das?", cols: 2, items: [["Ball", "Kugel"], ["Dose", "Zylinder"], ["Spielwürfel", "Würfel"], ["Schuhkarton", "Quader"]].map(([a, b]) => ({ e: [`${a} – [${b}]`] })) },
    { lv: 1, txt: "Welche Körper können rollen? Probiere aus. Tippe sie an.", cols: 1, items: [{ bw: BW(["zylinder", "quader", "kugel", "wuerfel"], [0, 2]), lab: "Was rollt" }] },
   ], more: "koerper" },
 /* S. 4 */
 { t: "Ecken und Kanten", foot: "Ecken markieren. Zählen: erst die 4 vorne, dann die 4 hinten.",
   tip: { l: ["Ich zeige auf jede Ecke und zähle."], vis: { kp: { ...KOE("wuerfel"), size: 110, cap: "Ecke · Kante · Fläche" } } },
   tasks: [
    { lv: 1, txt: "Tippe alle Ecken an. Zähle.", cols: 1, items: [{ ecken: ECKEN(), e: ["[8] Ecken"], row: true, lab: "Ecken am Würfel" }] },
    { lv: 2, txt: "Fahre die Kanten mit dem Finger nach. Zähle.", cols: 1, items: [{ html: `<svg viewBox="0 0 200 165" width="220"><g stroke="#333" stroke-width="2" fill="none"><path d="M30 50H130V150H30Z"/><path d="M70 15H170V115H70Z"/><path d="M30 50L70 15M130 50L170 15M130 150L170 115M30 150L70 115"/></g></svg>`, e: ["[12] Kanten"] }] },
   ], more: "ecken" },
 /* S. 5 */
 { t: "Türme bauen", foot: "Jeder Turm steht auf einem Feld. Die Zahl sagt, wie hoch der Turm ist.",
   tip: { l: ["Ich baue einen Turm aus 3 Würfeln."], vis: { turm: TURM([3]) }, eq: "Bauplan: 3", r: ["Im Bauplan steht 3."] },
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach. Wie viele Würfel? Schreibe in den Bauplan.", cols: 3, items: [2, 4, 1, 5, 3, 2].map(n => BAU([n])) },
    { lv: 1, txt: "Zwei Türme. Schreibe den Bauplan. Wie viele Würfel sind es?", cols: 3, items: [[2, 1], [1, 3], [3, 2]].map(hs => ({ ...BAU(hs), e: [hs.map(x => `[${x}]`).join(" | "), `[${hs[0] + hs[1]}] Würfel`] })) },
    { lv: 1, txt: "Welcher Turm ist am höchsten? Tippe ihn an.", cols: 1, items: [{ bw: BW([{ turm: [3] }, { turm: [5] }, { turm: [4] }], 1), lab: "Höchster Turm" }] },
   ], more: "bau" },
 /* S. 6 */
 { t: "Bauplan schreiben", foot: "Zuerst sind zwei Zahlen vorgegeben, dann eine, dann keine.",
   tip: { l: ["Ich schreibe von links nach rechts."], vis: { turm: TURM([2, 3, 1]) }, eq: "2 | 3 | 1" },
   tasks: [
    { lv: 1, txt: "Baue nach. Schreibe den Bauplan.", cols: 2, items: [BAU([1, 2, 3], [0, 1]), BAU([2, 1, 2], [0, 2]), BAU([3, 1, 1], [1]), BAU([1, 3, 2], [0])] },
    { lv: 2, txt: "Baue nach. Schreibe den Bauplan.", cols: 3, items: [[2, 2, 1], [1, 2, 1], [3, 3, 1]].map(hs => BAU(hs)) },
   ], more: "bau" },
 /* S. 7 */
 { t: "Bauplan lesen", foot: "Alle Zahlen im Bauplan zusammenzählen.",
   tip: { l: ["2 + 2 + 1 = 5"], eq: "Bauplan: 2 | 2 | 1", r: ["Ich brauche 5 Würfel."] },
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach dem Bauplan: Tippe ＋ unter jedem Feld. Wie viele Würfel brauchst du?", cols: 2, items: [[2, 2, 1], [1, 1, 3], [3, 2, 3], [2, 4, 2]].map(ZAEHL) },
    { lv: 2, txt: "Welches Gebäude passt zum Bauplan 1 | 3 | 2? Tippe es an.", cols: 1, items: [{ bw: BW([{ turm: [2, 3, 1] }, { turm: [1, 3, 2] }, { turm: [1, 2, 3] }], 1), lab: "Gebäude zu 1 3 2" }] },
    { lv: 2, txt: "Welcher Bauplan passt zum Gebäude 2 | 1 | 3? Tippe an.", cols: 1, items: [{ turm: TURM([2, 1, 3]), bw: undefined, choice: { q: "", opts: ["3 | 1 | 2", "2 | 1 | 3", "2 | 3 | 1"], ok: 1, hint: "Schreibe von links nach rechts." } }] },
   ], more: "bau" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie heißen die Körper?", cols: 4, items: ["wuerfel", "kugel", "zylinder", "quader"].map(SCHREIB) },
    { lv: 1, txt: "Wie viele Ecken hat ein Würfel?", cols: 1, items: [{ e: ["[8] Ecken"] }] },
    { lv: 1, txt: "Schreibe den Bauplan.", cols: 1, items: [BAU([3, 1, 2])] },
    { lv: 1, txt: "Wie viele Würfel?", cols: 1, items: [{ e: ["Bauplan 2 | 3 | 1: [6] Würfel"] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Würfel, Quader, Kugel und Zylinder.", "Ich zähle die Ecken am Würfel.", "Ich schreibe einen Bauplan.", "Ich baue nach einem Bauplan."] },
   ] },
];

const KK = ["wuerfel", "quader", "kugel", "zylinder"];
const MORE = {
  koerper: { cols: 2, n: 4, gen: () => { const a = pick(KK); let b; do b = pick(KK); while (b === a); return Math.random() < .5 ? WIE(a, b) : SCHREIB(a); } },
  ecken: { cols: 2, n: 2, gen: () => pick([{ e: ["Ein Würfel hat [8] Ecken."] }, { e: ["Ein Würfel hat [12] Kanten."] }, { e: ["Ein Würfel hat [6] Flächen."] }]) },
  bau: { cols: 2, n: 2, gen: () => { const hs = [rnd(1, 4), rnd(1, 4), rnd(1, 4)]; return Math.random() < .5 ? BAU(hs) : ZAEHL(hs); } },
};
