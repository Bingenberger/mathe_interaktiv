/* Heft 32 F · Lage und Wege (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft32F_Lage_und_Wege.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   TISCH/TISCHL = Ball und Tisch · FELD4/FELD4L = 2×2-Feld · GWEG = Weg im Gitter */
const HEFT = {
  id: "heft32f", nr: "32 F", version: 1,
  title: "Lage und Wege",
  sub: "Auf, unter, neben, vor, hinter, oben, unten, links, rechts · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Stelle es mit einem echten Ball nach und sprich dazu.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die in der Geometrie viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Meist gibt es nur zwei Antworten zur Wahl."],
    ["Aufbau", "Je Seite nur zwei oder drei Lagewörter, immer mit zwei Antworten zur Wahl → oben und unten → links und rechts mit Beschriftung als Hilfe → beides zusammen → Wege mit einem, dann zwei Abschnitten."],
    ["Typische Hürden", "Vor und hinter werden verwechselt: aus Sicht des Kindes nachstellen. · Links und rechts: Band am Handgelenk, immer dieselbe Hand als Anker. · Beim Weg wird das Startfeld mitgezählt: erst einen Schritt gehen, dann „eins“ sagen."],
    ["Interaktive Umsetzung", "„Male den Ball …“: auf einen der gestrichelten Kreise tippen. „Male in das Feld“: das Feld antippen. Wege: Feld für Feld antippen (nur gerade, nicht schräg). Vor und hinter lassen sich im Bild nur zeigen, nicht legen: Dort wird angetippt, welches Wort passt."],
  ],
};
const WORT = { auf: "auf dem Tisch", unter: "unter dem Tisch", neben: "neben dem Tisch", vor: "vor dem Tisch", hinter: "hinter dem Tisch", ueber: "über dem Tisch", zwischen: "zwischen den Tischen" };
const WO = (pos, other) => ({ tisch: TISCH(pos), choice: { q: "", opts: [WORT[pos], WORT[other]].sort((a, b) => a < b ? -1 : 1), ok: [WORT[pos], WORT[other]].sort((a, b) => a < b ? -1 : 1).indexOf(WORT[pos]), hint: "Stelle es mit einem Ball nach." }, lab: `Ball ${WORT[pos]}` });
const MAL = (pos) => ({ html: `<span style="font-size:17px">Lege den Ball ${{ auf: "auf den Tisch", unter: "unter den Tisch", neben: "neben den Tisch", ueber: "über den Tisch", zwischen: "zwischen die Tische" }[pos]}.</span>`, tisch: TISCHL(pos), lab: `Ball ${pos} legen` });
const OU = (ding, feld) => ({ feld4: FELD4(ding, feld), choice: { q: "", opts: ["oben", "unten"], ok: feld[0] === "o" ? 0 : 1 }, lab: `${ding} ${feld}` });
const LR = (ding, feld) => ({ feld4: FELD4(ding, feld, true), choice: { q: "", opts: ["links", "rechts"], ok: feld[1] === "l" ? 0 : 1 }, lab: `${ding} ${feld}` });
const NAMEN = { ol: "oben links", or: "oben rechts", ul: "unten links", ur: "unten rechts" };
const BEIDE = (ding, feld, other) => { const o = [NAMEN[feld], NAMEN[other]]; return { feld4: FELD4(ding, feld, true), choice: { q: "", opts: o, ok: 0, hint: "Erst oben oder unten, dann links oder rechts." }, lab: `${ding} ${feld}` }; };
const LEG = (ding, ok, txt, lr) => ({ html: txt ? `<span style="font-size:17px">${txt}</span>` : "", feld4: FELD4L(ding, ok, lr), lab: `${ding} legen` });
const OBJ1 = { "0,2": "🌸", "1,4": "🌳", "4,0": "🔵", "4,3": "🏠" };
const OBJ2 = { "0,2": "🌸", "1,4": "🌳", "3,0": "🔵", "3,3": "🏠" };

const PAGES = [
 /* S. 2 */
 { t: "Auf und unter", foot: "Mit einem echten Ball und einem Tisch (oder einer Kiste) nachstellen und dabei sprechen.",
   tip: { l: ["Der Ball liegt auf dem Tisch."], multi: [{ tisch: TISCH("auf") }, { tisch: TISCH("unter") }], r: ["Der Ball liegt unter dem Tisch."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wo ist der Ball? Tippe an.", cols: 2, items: [WO("unter", "auf"), WO("auf", "unter"), WO("auf", "unter"), WO("unter", "auf")] },
    { lv: 1, txt: "Lies und lege: Tippe auf einen gestrichelten Kreis.", cols: 2, items: [MAL("auf"), MAL("unter")] },
   ], more: "tisch" },
 /* S. 3 */
 { t: "Neben, vor und hinter", foot: "Hinter: Der Ball ist teilweise verdeckt. Vor: Der Ball ist näher bei uns.",
   tip: { l: ["neben", "vor", "hinter"], multi: [{ tisch: TISCH("neben") }, { tisch: TISCH("vor") }, { tisch: TISCH("hinter") }] },
   tasks: [
    { lv: 1, txt: "Wo ist der Ball? Tippe an.", cols: 2, items: [WO("neben", "unter"), WO("vor", "auf"), WO("hinter", "neben"), WO("neben", "vor"), WO("vor", "hinter"), WO("hinter", "auf")] },
   ], more: "tisch" },
 /* S. 4 */
 { t: "Über und zwischen", foot: "Es zählt die Lage des Balls, nicht die Zeichnung.",
   tip: { l: ["Die Lampe hängt über dem Tisch.", "Der Ball liegt zwischen den Tischen."], multi: [{ tisch: TISCH("ueber") }, { tisch: TISCH("zwischen") }] },
   tasks: [
    { lv: 1, txt: "Lies und lege.", cols: 2, items: [MAL("ueber"), MAL("zwischen"), MAL("auf"), MAL("neben")] },
    { lv: 1, txt: "Wo ist der Ball? Tippe an.", cols: 2, items: [WO("ueber", "unter"), { ...WO("zwischen", "neben"), tisch: TISCH("zwischen"), choice: { q: "", opts: ["neben den Tischen", "zwischen den Tischen"], ok: 1 } }, { tisch: TISCH("zwischen"), choice: { q: "", opts: ["zwischen den Tischen", "auf den Tischen"], ok: 0 } }, WO("ueber", "auf")] },
   ], more: "tisch" },
 /* S. 5 */
 { t: "Oben und unten", foot: "Erst mit der Hand zeigen: oben, unten. Aufgabe 2: Jedes Feld in der richtigen Reihe ist richtig.",
   tip: { l: ["Der Stern ist oben."], multi: [{ feld4: FELD4("⭐", "or") }, { feld4: FELD4("🚗", "ur") }], r: ["Das Auto ist unten."] },
   tasks: [
    { lv: 1, txt: "Ist das Ding oben oder unten? Tippe an.", cols: 2, items: [OU("⚽", "ol"), OU("🚗", "ur"), OU("🧸", "ul"), OU("⏰", "or"), OU("🪴", "ur"), OU("🥤", "ol")] },
    { lv: 1, txt: "Lege einen Ball in das Feld: oben oder unten.", cols: 3, items: [LEG("⚽", ["ol", "or"], "oben"), LEG("⚽", ["ul", "ur"], "unten"), LEG("⚽", ["ol", "or"], "oben")] },
   ], more: "ou" },
 /* S. 6 */
 { t: "Links und rechts", foot: "Ein Band am rechten Handgelenk hilft. Unter den Feldern stehen links und rechts als Hilfe.",
   tip: { l: ["Meine rechte Hand ist die Schreibhand.", "Wenn ich mit links schreibe, ist links meine Schreibhand."] },
   tasks: [
    { lv: 1, txt: "Ist das Ding links oder rechts? Tippe an.", cols: 2, items: [LR("⚽", "ol"), LR("🚗", "ur"), LR("🧸", "ul"), LR("⏰", "or"), LR("🪴", "ur"), LR("🥤", "ol")] },
   ], more: "lr" },
 /* S. 7 */
 { t: "Oben links, unten rechts", foot: "Erst oben oder unten, dann links oder rechts.",
   tip: { l: ["Der Ball ist oben links."], vis: { feld4: FELD4("⚽", "ol", true) } },
   tasks: [
    { lv: 1, txt: "Wo ist das Ding? Tippe an.", cols: 2, items: [BEIDE("🧸", "or", "ur"), BEIDE("🚗", "ul", "ol"), BEIDE("⏰", "ur", "or"), BEIDE("⭐", "ol", "ul")] },
    { lv: 2, txt: "Lege das passende Ding in das leere Feld.", cols: 2, items: [LEG("⭐", ["or"], "oben rechts", true), LEG("⏰", ["ul"], "unten links", true)] },
    { lv: 2, txt: "", cols: 2, items: [LEG("⚽", ["ur"], "unten rechts", true), LEG("🧸", ["ol"], "oben links", true)] },
   ], more: "beide" },
 /* S. 8 */
 { t: "Wege gehen", foot: "Mit dem Finger Feld für Feld gehen und zählen. Erst ein Schritt, dann zwei.",
   tip: { l: ["Anna geht 2 Felder nach rechts."], eq: "A → → " },
   tasks: [
    { lv: 1, txt: "Gehe den Weg: Tippe Feld für Feld an. Wo kommt Anna an? 4 Felder nach rechts.", cols: 1, items: [{ gweg: GWEG(5, 5, [1, 0], OBJ1, [1, 4]), e: ["Anna kommt an: [Baum]"], lab: "Weg 4 nach rechts" }] },
    { lv: 1, txt: "3 Felder nach unten.", cols: 1, items: [{ gweg: GWEG(5, 5, [0, 0], OBJ2, [3, 0]), e: ["Anna kommt an: [Teich]"], lab: "Weg 3 nach unten" }] },
    { lv: 2, txt: "3 Felder nach unten, 3 Felder nach rechts.", cols: 1, items: [{ gweg: GWEG(5, 5, [0, 0], OBJ2, [3, 3]), e: ["Anna kommt an: [Haus]"], lab: "Weg 3 unten 3 rechts" }] },
   ], more: "weg" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wo ist der Ball? Tippe an.", cols: 3, items: [WO("auf", "unter"), WO("neben", "vor"), WO("unter", "auf")] },
    { lv: 1, txt: "Oben oder unten?", cols: 2, items: [OU("⚽", "ul")] },
    { lv: 1, txt: "Links oder rechts?", cols: 2, items: [LR("⭐", "or")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne auf, unter, neben, vor, hinter, über und zwischen.", "Ich kenne oben und unten.", "Ich kenne links und rechts.", "Ich gehe Wege nach Anweisung."] },
   ] },
];

const POS = ["auf", "unter", "neben", "vor", "hinter", "ueber"], DING = ["⚽", "🧸", "🚗", "⭐", "⏰"], F4 = ["ol", "or", "ul", "ur"];
const MORE = {
  tisch: { cols: 2, n: 4, gen: () => { const a = pick(POS); let b; do b = pick(POS); while (b === a); return WO(a, b); } },
  ou: { cols: 2, n: 4, gen: () => OU(pick(DING), pick(F4)) },
  lr: { cols: 2, n: 4, gen: () => LR(pick(DING), pick(F4)) },
  beide: { cols: 2, n: 4, gen: () => { const f = pick(F4); return Math.random() < .5 ? BEIDE(pick(DING), f, pick(F4.filter(x => x !== f))) : LEG(pick(DING), [f], NAMEN[f], true); } },
  weg: { cols: 1, n: 1, gen: () => { const r = rnd(0, 4), c = rnd(0, 4); return { gweg: GWEG(5, 5, [0, 0], {}, [r, c]), e: [`Gehe ${c} Felder nach rechts und ${r} Felder nach unten.`], small: true }; } },
};
