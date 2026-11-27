/* Klasse 3 · Heft 21 F · Körper und Würfelnetze (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Geometrie/Heft21F_Koerper_und_Wuerfelnetze_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft21f", nr: "21 F", klasse: 3, version: 1,
  title: "Körper und Würfelnetze",
  sub: "Körper benennen, Ecken, Kanten, Flächen zählen, Würfelnetze, Spielwürfel · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Nimm den echten Körper in die Hand. Markiere jede gezählte Ecke.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Echte Körper, Knete, Stäbe und Karopapier sollten bereitliegen."],
    ["Aufbau", "Körper benennen mit Auswahl → Gegenstände zuordnen → rollen und stehen → Ecken und Kanten getrennt zählen → Flächen und Steckbriefe → Kantenmodell → Würfelnetze erkennen (immer zwei zur Wahl) → Netze ergänzen → Spielwürfel: Ergänzen zu 7."],
    ["Typische Hürden", "Kinder verwechseln Ecke, Kante und Fläche. Lassen Sie die Begriffe am echten Würfel zeigen. Bei Würfelnetzen hilft nur Ausprobieren: Netze ausschneiden und falten lassen, bevor die Vorstellung allein genügt."],
    ["Interaktive Umsetzung", "Körper und Netze werden angetippt, Zahlen eingetragen. „Ergänze zu einem Würfelnetz“: ein Kästchen antippen, jede richtige Stelle zählt. Bauen, Rollen-Ausprobieren und das Kantenmodell bleiben Handlungsaufgaben."],
  ],
};
const NAME = { wuerfel: "Würfel", quader: "Quader", kugel: "Kugel", pyramide: "Pyramide", kegel: "Kegel", zylinder: "Zylinder" };
const ALL = Object.keys(NAME);
const WIE = (k, b, first) => { const o = first ? [k, b] : [b, k]; return { kp: KOE(k), choice: { q: "", opts: o.map(x => NAME[x]), ok: o.indexOf(k) }, lab: `Körper ${NAME[k]}` }; };
const SCHREIB = k => ({ kp: KOE(k), e: [`[${NAME[k]}]`], lab: `Name ${NAME[k]}` });
const DING = (d, k, b, first) => { const o = first ? [k, b] : [b, k]; return { e: [d], choice: { q: "", opts: o.map(x => NAME[x]), ok: o.indexOf(k) }, small: true, lab: d }; };
const KREUZ = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], REIHE6 = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], T2 = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]], BLOCK = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]];
const NW = (a, b, okA) => ({ bw: BW([{ net: a }, { net: b }], okA ? 0 : 1), lab: "Würfelnetz?" });
const NJ = (cells, n, ja) => ({ bw: { ...BW([{ net: cells }], 0), mode: "show" }, e: [`[${n}] Quadrate`], choice: { q: "Würfelnetz?", opts: ["ja", "nein"], ok: ja ? 0 : 1 }, lab: `Netz ${n}` });
const FEHLT = (c0, top) => ({ netz: NETZL(3, 6, [[0, c0 + top], ...[0, 1, 2, 3].map(i => [1, c0 + i])], [0, 1, 2, 3].map(i => [2, c0 + i])), lab: "Ein Quadrat fehlt" });
const FEHLT2 = (c0, bot) => ({ netz: NETZL(3, 6, [[2, c0 + bot], ...[0, 1, 2, 3].map(i => [1, c0 + i])], [0, 1, 2, 3].map(i => [0, c0 + i])), lab: "Ein Quadrat fehlt" });
const AUGE = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const UNTEN = n => ({ html: `<span style="font-size:52px;line-height:1">${AUGE[n]}</span>`, e: [`oben ${n}, unten [${7 - n}]`], lab: `Würfel oben ${n}` });
const STECK = (k, ecken, kanten, fl, spitze) => ({ kp: KOE(k), e: [`Name: [${NAME[k]}]`, spitze ? `Spitze: [1]` : `Ecken: [${ecken}]`, `Kanten: [${kanten}]`, `Flächen: [${fl}]`], small: true, lab: `Steckbrief ${NAME[k]}` });

const PAGES = [
 /* S. 2 */
 { t: "Körper kennen", foot: "Echte Körper bereitlegen und anfassen lassen.",
   tip: { l: ["Das sind die Körper."], multi: ALL.map(k => ({ kp: { ...KOE(k), cap: NAME[k] } })) },
   tasks: [
    { lv: 1, mat: true, txt: "Wie heißt der Körper? Tippe an.", cols: 2, items: [WIE("wuerfel", "kugel", 1), WIE("kugel", "kegel", 0), WIE("zylinder", "quader", 1), WIE("pyramide", "wuerfel", 0), WIE("kegel", "zylinder", 1), WIE("quader", "pyramide", 0)] },
    { lv: 1, txt: "Schreibe den Namen.", cols: 3, items: ["quader", "kugel", "kegel", "pyramide", "wuerfel", "zylinder"].map(SCHREIB) },
   ], more: "name" },
 /* S. 3 */
 { t: "Körper in der Umwelt", foot: "Gegenstände aus dem Klassenraum sammeln und den Körpern zuordnen.",
   tip: { l: ["Eine Dose sieht aus wie ein Zylinder."], vis: { kp: KOE("zylinder") } },
   tasks: [
    { lv: 1, txt: "Wie sieht der Gegenstand aus? Tippe an.", cols: 2, items: [DING("Ball", "kugel", "wuerfel", 1), DING("Schuhkarton", "quader", "kegel", 0), DING("Eistüte", "kegel", "kugel", 1), DING("Spielwürfel", "wuerfel", "zylinder", 0), DING("Zelt", "pyramide", "kugel", 1), DING("Dose", "zylinder", "quader", 0)] },
    { lv: 2, txt: "Aus welchen Körpern ist die Burg gebaut? Zähle.", cols: 1, items: [{ multi: [{ kp: KOE("zylinder") }, { kp: KOE("kegel") }, { kp: KOE("quader") }, { kp: KOE("wuerfel") }, { kp: KOE("pyramide") }, { kp: KOE("kegel") }, { kp: KOE("zylinder") }, { kp: KOE("kugel") }, { kp: KOE("kugel") }] }] },
    { lv: 2, txt: "", tables: [{ head: ["Körper", "Anzahl"], ex: [], rows: [["Zylinder", 2], ["Kegel", 2], ["Quader", 1], ["Würfel", 1], ["Pyramide", 1], ["Kugel", 2]].map(([k, n]) => [k, `[${n}]`]) }] },
    { lv: 2, txt: "Wie sieht der Gegenstand aus?", cols: 2, items: [DING("Litfaßsäule", "zylinder", "kegel", 1), DING("Murmel", "kugel", "wuerfel", 0), DING("Partyhut", "kegel", "pyramide", 1), DING("Ziegelstein", "quader", "kugel", 0)] },
   ], more: "name" },
 /* S. 4 */
 { t: "Rollen und stehen", foot: "Rollen kann ein Körper mit einer gebogenen Fläche.",
   tip: { l: ["Lege den Körper auf ein schräges Brett. Rollt er oder steht er?"] },
   tasks: [
    { lv: 1, mat: true, txt: "Probiere aus. Was stimmt? Tippe an.", cols: 1, items: [{ pk: PK(["Eine Kugel kann rollen.", "Ein Würfel kann rollen.", "Ein Zylinder kann rollen und stehen.", "Eine Pyramide kann stehen.", "Ein Quader kann rollen.", "Ein Kegel kann rollen und stehen."], ["Eine Kugel kann rollen.", "Ein Zylinder kann rollen und stehen.", "Eine Pyramide kann stehen.", "Ein Kegel kann rollen und stehen."]), lab: "Rollen" }] },
    { lv: 1, txt: "Kann er rollen? Kann er stehen? Tippe an.", cols: 3, items: [["wuerfel", 1], ["quader", 1], ["pyramide", 1], ["kegel", 2], ["zylinder", 2], ["kugel", 0]].map(([k, ok]) => ({ kp: KOE(k), choice: { q: "", opts: ["rollt", "steht", "beides"], ok }, lab: `Rollt ${NAME[k]}` })) },
    { lv: 2, txt: "Wer bin ich? Tippe an.", cols: 1, items: [["Ich kann rollen. Ich habe keine Ecken und keine Kanten.", ["Kugel", "Würfel"], 0], ["Ich kann stehen und rollen. Ich habe eine Spitze.", ["Zylinder", "Kegel"], 1], ["Ich kann nur stehen. Ich habe 5 Ecken.", ["Pyramide", "Kugel"], 0]].map(([t, o, k]) => ({ e: [t], choice: { q: "", opts: o, ok: k }, small: true, lab: t })) },
   ], more: "roll" },
 /* S. 5 */
 { t: "Ecken und Kanten", foot: "Kegel: Die Spitze zählt man nicht als Ecke.",
   tip: { l: ["Eine Ecke ist spitz.", "Eine Kante ist eine Linie zwischen zwei Flächen."], vis: { kp: { ...KOE("wuerfel"), size: 100, cap: "Ecke · Kante · Fläche" } } },
   tasks: [
    { lv: 1, mat: true, txt: "Tippe am Würfel jede Ecke an.", cols: 1, items: [{ ecken: ECKEN(), e: ["Der Würfel hat [8] Ecken."], row: true }] },
    { lv: 1, txt: "Fahre jede Kante mit dem Finger nach. Zähle.", cols: 1, items: [{ e: ["Der Würfel hat [12] Kanten."] }] },
    { lv: 2, txt: "Zähle an der Pyramide und am Quader.", cols: 2, items: [{ kp: KOE("pyramide"), e: ["Ecken: [5]", "Kanten: [8]"], small: true }, { kp: KOE("quader"), e: ["Ecken: [8]", "Kanten: [12]"], small: true }] },
    { lv: 2, txt: "Zähle die Kanten.", cols: 3, items: [["zylinder", 2], ["kegel", 1], ["kugel", 0]].map(([k, n]) => ({ kp: KOE(k), e: [`[${n}] Kanten`] })) },
   ], more: "zaehl" },
 /* S. 6 */
 { t: "Flächen", foot: "Würfel und Quader haben je 6 Flächen.",
   tip: { l: ["Eine Fläche ist eine Seite des Körpers."], r: ["Ich klebe auf jede Fläche einen Zettel."] },
   tasks: [
    { lv: 1, txt: "Wie viele Flächen? Zähle.", tables: [{ head: ["Körper", "Flächen"], ex: [0], rows: [["Würfel", "6"], ["Quader", "[6]"], ["Pyramide", "[5]"], ["Zylinder", "[3]"], ["Kegel", "[2]"], ["Kugel", "[1]"]] }] },
    { lv: 2, txt: "Wer ist das? Schreibe den Steckbrief.", cols: 3, items: [STECK("wuerfel", 8, 12, 6), STECK("kugel", 0, 0, 1), STECK("zylinder", 0, 2, 3)] },
    { lv: 3, txt: "", cols: 2, items: [STECK("pyramide", 5, 8, 5), STECK("kegel", 0, 1, 2, true)] },
   ], more: "zaehl" },
 /* S. 7 */
 { t: "Kantenmodell", foot: "Zahnstocher und Knete oder Trinkhalme und Pfeifenputzer verwenden.",
   tip: { l: ["Kanten aus Stäben, Ecken aus Knete."], eq: "<span style='font-size:34px'>🥢 + 🟣</span>" },
   tasks: [
    { lv: 1, mat: true, txt: "Baue ein Kantenmodell eines Würfels. Was brauchst du?", cols: 1, items: [{ e: ["[12] Stäbe und [8] Knetkugeln"] }] },
    { lv: 2, txt: "Baue auch ein Kantenmodell eines Quaders. Was ist gleich? Tippe an.", cols: 1, items: [{ pk: PK(["die Anzahl der Kanten", "die Anzahl der Ecken", "die Länge der Kanten"], ["die Anzahl der Kanten", "die Anzahl der Ecken"]), lab: "Quader gleich" }] },
    { lv: 2, txt: "Rechne.", cols: 1, items: [{ e: ["2 Würfelmodelle: 2 · 12 = [24] Stäbe"] }, { e: ["2 Würfelmodelle: 2 · 8 = [16] Knetkugeln"] }, { e: ["3 Würfelmodelle: 3 · 12 = [36] Stäbe"] }] },
    { lv: 3, txt: "Kantenmodell einer Pyramide.", cols: 1, items: [{ e: ["[8] Stäbe und [5] Knetkugeln"] }] },
   ], more: "zaehl" },
 /* S. 8 */
 { t: "Würfelnetze", foot: "Alle Figuren auf Karopapier übertragen, ausschneiden und falten.",
   tip: { l: ["Ein Würfelnetz hat 6 Quadrate."], vis: { netz: NETZ(KREUZ) }, r: ["Ich kann es zu einem Würfel falten."] },
   tasks: [
    { lv: 1, txt: "Welches ist ein Würfelnetz? Tippe an.", cols: 1, items: [NW(KREUZ, REIHE6, true), NW(BLOCK, T2, false)] },
    { lv: 2, txt: "Zähle die Quadrate. Ist es ein Würfelnetz?", cols: 2, items: [NJ(T2, 6, 1), NJ([...KREUZ, [3, 1]], 7, 0), NJ(KREUZ.slice(0, 5), 5, 0), NJ(REIHE6, 6, 0)] },
   ], more: "netz" },
 /* S. 9 */
 { t: "Netze ergänzen",
   tip: { l: ["Hier fehlt ein Quadrat."], r: ["Ich probiere aus, wo es passt."] },
   tasks: [
    { lv: 1, txt: "Ergänze zu einem Würfelnetz: Tippe ein Kästchen an.", cols: 2, items: [FEHLT(1, 1), FEHLT2(0, 2)] },
    { lv: 2, txt: "", cols: 2, items: [FEHLT(0, 3), FEHLT2(2, 0)] },
   ], more: "netz" },
 /* S. 10 */
 { t: "Spielwürfel",
   tip: { l: ["Oben und unten zusammen sind immer 7."], eq: "<span style='font-size:40px'>⚂ + ⚃ = 7</span>" },
   tasks: [
    { lv: 1, txt: "Ergänze zu 7.", cols: 3, items: [1, 2, 3, 4, 5, 6].map(a => ({ e: [`${a} + [${7 - a}] = 7`] })) },
    { lv: 1, txt: "Welche Augenzahl liegt unten?", cols: 4, items: [3, 6, 5, 2].map(UNTEN) },
    { lv: 2, txt: "Welche Zahl liegt gegenüber?", cols: 3, items: [2, 5, 1].map(n => ({ e: [`gegenüber ${n}: [${7 - n}]`] })) },
   ], more: "auge" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie heißen die Körper?", cols: 4, items: ["kugel", "quader", "kegel", "zylinder"].map(SCHREIB) },
    { lv: 1, txt: "Zähle am Würfel.", cols: 1, items: [{ e: ["Ecken: [8]  Kanten: [12]  Flächen: [6]"] }] },
    { lv: 1, txt: "Welches ist ein Würfelnetz?", cols: 1, items: [NW(REIHE6, T2, false)] },
    { lv: 1, txt: "Ergänze zu 7.", cols: 2, items: [4, 6].map(a => ({ e: [`${a} + [${7 - a}] = 7`] })) },
    { lv: 1, txt: "Welche Augenzahl liegt unten?", cols: 2, items: [5, 3].map(UNTEN) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Körper.", "Ich zähle Ecken, Kanten und Flächen.", "Ich erkenne Würfelnetze."] },
   ] },
];

const MORE = {
  name: { cols: 3, n: 3, gen: () => SCHREIB(pick(ALL)) },
  roll: { cols: 3, n: 3, gen: () => { const k = pick(ALL); return { kp: KOE(k), choice: { q: "", opts: ["rollt", "steht", "beides"], ok: { wuerfel: 1, quader: 1, pyramide: 1, kegel: 2, zylinder: 2, kugel: 0 }[k] } }; } },
  zaehl: { cols: 2, n: 2, gen: () => pick([{ e: ["Ein Quader hat [8] Ecken."] }, { e: ["Eine Pyramide hat [5] Flächen."] }, { e: ["Ein Würfel hat [12] Kanten."] }, { e: ["Ein Zylinder hat [3] Flächen."] }]) },
  netz: { cols: 2, n: 2, gen: () => Math.random() < .5 ? FEHLT(rnd(0, 2), rnd(0, 3)) : FEHLT2(rnd(0, 2), rnd(0, 3)) },
  auge: { cols: 3, n: 3, gen: () => UNTEN(rnd(1, 6)) },
};
