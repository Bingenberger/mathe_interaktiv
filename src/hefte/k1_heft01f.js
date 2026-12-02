/* Klasse 1 · Heft 1 F · Mengen und Würfelbilder (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft01F_Mengen_und_Wuerfelbilder.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Bausteine Klasse 1: EMO(Ding, n, seed) Dinge im Kasten · DIE(n) Würfelbild · WFL(n) Würfelbild malen · HANDS(n) Fingerbild · EI/EIL Eierkarton · PLR(n) Plättchen */
const HEFT = {
  id: "k1heft01f", nr: "1 F", klasse: 1, version: 1,
  title: "Mengen und Würfelbilder",
  sub: "Anzahlen erfassen, vergleichen und darstellen bis 10 · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Zeige jedes Ding mit dem Finger und zähle laut. Mit 🔊 wird die Aufgabe vorgelesen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Erfassen von Anzahlen mehr Zeit brauchen. Jede Seite hat nur einen neuen Gedanken, die Aufgaben sind kurz und werden vorgelesen (🔊)."],
    ["Aufbau", "Zählen im Bild → Würfelbilder bis 3 und bis 6 erkennen und malen → Plättchen zum Würfelbild → gleich viele (Eins-zu-eins-Zuordnung) → Kraft der Fünf mit Fingerbildern → mehr und weniger → Eierkarton (5 und 5)."],
    ["Typische Hürden", "Dinge werden doppelt oder gar nicht gezählt: jedes Ding antippen oder durchstreichen lassen. · Würfelpunkte werden irgendwo hingemalt: auf den echten Würfel schauen lassen. · Bei „mehr“ wird nach Größe statt nach Anzahl entschieden: Paare bilden lassen."],
    ["Interaktive Umsetzung", "Würfelbild malen: die Punkte im Würfel antippen; gezählt wird nur ein richtiges Würfelbild (bei 2, 3 und 6 sind beide Lagen erlaubt). Plättchen malen: im Zehnerfeld antippen. Ankreuzen: das passende Bild antippen. Eierkarton: leere Mulden antippen. „Erzählt euch …“ ist ein Partnergespräch und wird nicht bewertet. Material-Knopf: Plättchen und Würfel."],
  ],
};
const BOX = (it, n, seed, o) => ({ html: EMO(it, n, seed, o) });
const WF = (it, n, seed) => ({ html: EMO(it, n, seed, { sm: true }), wfl: WFL(n), lab: `Würfelbild zu ${n}` });
const WFI = (it, n) => ({ html: `<div style="font-size:40px;text-align:center">${it}</div>`, wfl: WFL(n), lab: `Wie oft ${it}?` });
const PLD = (n, pre) => ({ html: pre || DIE(n), f: FADD(0, n, 1), lab: `${n} Plättchen malen` });
const KR = (it, n, a, b, seed) => ({ html: EMO(it, n, seed, { row: true, sm: true }), bw: BW([{ html: DIE(a) }, { html: DIE(b) }], a === n ? 0 : 1), lab: `Würfelbild zu ${n}` });
const GV = (it, n, k, seed) => ({ html: `<div class="k1pair">${EMO(it, n, seed, { sm: true })}${PLR(k)}</div>`, choice: { q: "Gleich viele?", opts: ["ja", "nein"], ok: n === k ? 0 : 1, hint: "Lege für jedes Ding ein Plättchen. Bleibt etwas übrig?" }, lab: `${n} und ${k} gleich viele?` });
const MEHR = (a, b, weniger, seed) => ({ bw: BW([{ html: EMO(a[0], a[1], seed, { sm: true }) }, { html: EMO(b[0], b[1], seed + 1, { sm: true }) }], (a[1] > b[1]) !== !!weniger ? 0 : 1), lab: `${weniger ? "Weniger" : "Mehr"}: ${a[1]} oder ${b[1]}` });
const FING = (it, n, opts, seed) => ({ html: EMO(it, n, seed, { row: true, sm: true }), bw: BW(opts.map(k => ({ html: HANDS(k, 42) })), opts.indexOf(n)), lab: `Fingerbild zu ${n}` });
const DINGE = ["🍎", "🐟", "⭐", "🌸", "🐱", "🚗", "⚽", "🐑", "🧁", "❤️", "🌳", "🐞"];

const PAGES = [
 /* S. 2 */
 { t: "Zählen im Bild", foot: "Jedes Ding beim Zählen antippen.",
   tip: { l: ["Schau genau hin!", "Zeige jedes Ding mit dem Finger."], vis: { html: `<span style="font-size:44px">⚽ 🐱</span>` } },
   tasks: [
    { lv: 1, txt: "Erzählt euch, was ihr seht.", cols: 1, items: [BOX([["🚗", 1], ["⚽", 2], ["🐱", 3]], 0, 3, { big: true })] },
    { lv: 1, txt: "Wie oft? Male das Würfelbild.", cols: 3, items: [WFI("🚗", 1), WFI("⚽", 2), WFI("🐱", 3)] },
    { lv: 1, txt: "Wie viele? Male das Würfelbild.", cols: 4, items: [WF("🍐", 3, 1), WF("🍐", 2, 2), WF("🍎", 1, 3), WF("🐟", 6, 4)] },
    { lv: 1, txt: "Wie viele? Male das Würfelbild.", cols: 4, items: [WF("🧁", 3, 5), WF("🌸", 4, 6), WF("🌸", 6, 7), WF("🐑", 1, 8)] },
   ], more: "wfl" },
 /* S. 3 */
 { t: "Zählen im Bild", foot: "Gezählte Dinge im Kopf abhaken. Mit Plättchen nachlegen.",
   tasks: [
    { lv: 1, txt: "Was siehst du?", cols: 1, items: [BOX([["🐟", 5], ["🚗", 1], ["⭐", 4], ["❤️", 2]], 0, 11, { big: true })] },
    { lv: 1, txt: "Wie oft? Male das Würfelbild.", cols: 4, items: [WFI("⭐", 4), WFI("❤️", 2), WFI("🐟", 5), WFI("🚗", 1)] },
    { lv: 1, mat: "zf", txt: "Male so viele Plättchen wie das Würfelbild.", cols: 2, items: [6, 4, 5, 2].map(n => PLD(n)) },
    { lv: 1, txt: "Male so viele Plättchen wie das Würfelbild.", cols: 2, items: [3, 5, 1, 6].map(n => PLD(n)) },
   ], more: "pld" },
 /* S. 4 */
 { t: "Würfelbild und Menge bis 3", foot: "Nur zwei Würfelbilder zur Auswahl. Erst zählen, dann vergleichen.",
   tip: { l: ["Hier sind 2 Äpfel.", "Das Würfelbild zeigt 2."], vis: { html: `<span style="font-size:40px">🍎🍎</span> ${DIE(2, { size: 52 })}` } },
   tasks: [
    { lv: 1, txt: "Tippe das passende Würfelbild an.", cols: 2, items: [KR("🍎", 2, 2, 1, 1), KR("🌳", 3, 1, 3, 2), KR("🐟", 1, 1, 2, 3), KR("⚽", 3, 3, 2, 4)] },
   ], more: "kr3" },
 /* S. 5 */
 { t: "Würfelbild und Menge bis 6", foot: "Die Punkte liegen wie beim Würfel.",
   tasks: [
    { lv: 1, txt: "Tippe das passende Würfelbild an.", cols: 2, items: [KR("⭐", 4, 4, 5, 1), KR("🌸", 5, 3, 5, 2), KR("🧁", 6, 6, 4, 3), KR("❤️", 4, 6, 4, 4)] },
    { lv: 1, txt: "Male das Würfelbild.", cols: 2, items: [WF("🐱", 2, 9), WF("🪣", 4, 10)] },
   ], more: "kr6" },
 /* S. 6 */
 { t: "Würfelbild und Menge", foot: "Erst mit Plättchen legen, dann malen. Jeden Punkt antippen.",
   tip: { l: ["Ich lege so viele Plättchen", "wie Punkte auf dem Würfel."], vis: { html: `${DIE(4, { size: 52 })} ${PLR(4)}` } },
   tasks: [
    { lv: 1, mat: "zf", txt: "Lege. Male so viele Plättchen.", cols: 3, items: [2, 3, 1, 4, 5, 6].map(n => PLD(n)) },
    { lv: 1, txt: "Male so viele Plättchen wie das Würfelbild.", cols: 2, items: [6, 5, 2, 4].map(n => PLD(n)) },
    { lv: 1, txt: "Male so viele Plättchen wie das Würfelbild.", cols: 2, items: [6, 5, 3, 4].map(n => PLD(n)) },
   ], more: "pld" },
 /* S. 7 */
 { t: "Gleich viele", foot: "Mit dem Finger Paare bilden: ein Bild – ein Plättchen.",
   tip: { l: ["Jeder Fisch bekommt ein Plättchen.", "Es bleibt nichts übrig: gleich viele."], vis: { html: `<div class="k1pair">${EMO("🐟", 3, 1, { sm: true })}${PLR(3)}</div>` } },
   tasks: [
    { lv: 1, txt: "Sind es gleich viele? Tippe an.", cols: 2, items: [GV("🐟", 3, 3, 1), GV("🐞", 2, 4, 2), GV("⚽", 4, 4, 3), GV("🌸", 5, 3, 4)] },
    { lv: 1, txt: "Sind es gleich viele? Tippe an.", cols: 2, items: [GV("🚗", 5, 5, 5), GV("🍎", 4, 5, 6)] },
    { lv: 1, txt: "Sind es gleich viele? Tippe an.", cols: 2, items: [GV("🍎", 3, 2, 7), GV("🐑", 4, 5, 8)] },
   ], more: "gv" },
 /* S. 8 */
 { t: "Gleich viele", foot: "Für jedes Bild ein Plättchen malen. Gemalte Bilder im Kopf abhaken.",
   tasks: [
    { lv: 1, txt: "Male gleich viele Plättchen.", cols: 2, items: [["🐑", 3], ["🧁", 4], ["🍎", 2], ["⭐", 5]].map(([d, n], i) => PLD(n, EMO(d, n, 20 + i, { sm: true }))) },
    { lv: 1, txt: "Sind es gleich viele? Tippe an.", cols: 2, items: [GV("🌸", 5, 5, 9), GV("❤️", 2, 3, 10)] },
   ], more: "gv" },
 /* S. 9 */
 { t: "Mengen bis 10 – Kraft der Fünf", foot: "Volle Fünferreihe = eine Hand. Mit den eigenen Fingern nachzeigen.",
   tip: { l: ["Die Fünf sehe ich sofort:", "eine ganze Hand."], vis: { html: `${EMO("⭐", 6, 1, { row: true, sm: true })} ${HANDS(6, 34)}` } },
   tasks: [
    { lv: 1, txt: "Tippe das passende Fingerbild an.", cols: 1, items: [FING("🍎", 5, [5, 3, 7], 1), FING("🌸", 6, [7, 6, 5], 2), FING("🐟", 7, [7, 8, 6], 3)] },
    { lv: 1, txt: "Male so viele Plättchen wie Finger.", cols: 3, items: [6, 7, 5].map(n => PLD(n, HANDS(n, 40))) },
    { lv: 1, txt: "Male so viele Plättchen wie Finger.", cols: 3, items: [8, 5, 6].map(n => PLD(n, HANDS(n, 40))) },
   ], more: "fing" },
 /* S. 10 */
 { t: "Mehr oder weniger", foot: "Die Unterschiede sind groß. Erst schätzen, dann nachzählen.",
   tasks: [
    { lv: 1, txt: "Wo sind mehr? Tippe an.", cols: 2, items: [MEHR(["🍎", 5], ["🍎", 2], 0, 1), MEHR(["🌳", 1], ["🌳", 4], 0, 3), MEHR(["🐑", 6], ["🐑", 2], 0, 5), MEHR(["⚽", 2], ["⚽", 7], 0, 7)] },
    { lv: 1, txt: "Wo sind weniger? Tippe an.", cols: 2, items: [MEHR(["🐱", 5], ["🐱", 1], 1, 9), MEHR(["⭐", 3], ["⭐", 7], 1, 11)] },
    { lv: 1, txt: "Wo sind mehr? Tippe an.", cols: 2, items: [MEHR(["🐱", 7], ["🐱", 4], 0, 13), MEHR(["🌳", 2], ["🌳", 6], 0, 15)] },
    { lv: 1, txt: "Wo sind mehr? Tippe an.", cols: 2, items: [MEHR(["❤️", 1], ["❤️", 5], 0, 17), MEHR(["⚽", 2], ["⚽", 1], 0, 19)] },
   ], more: "mehr" },
 /* S. 11 */
 { t: "Eierkarton", foot: "Eine volle Reihe sind 5 Eier. Die leeren Mulden füllen.",
   tip: { l: ["In den Eierkarton passen 10 Eier.", "Oben 5, unten 5."], vis: { ei: EI(0) } },
   tasks: [
    { lv: 1, txt: "Male so viele Plättchen, wie Eier da sind.", cols: 2, items: [3, 5, 6, 8].map(n => ({ multi: [{ ei: EI(n) }, { f: FADD(0, n, 1) }], lab: `${n} Eier` })) },
    { lv: 1, txt: "Male Eier dazu, bis der Karton voll ist.", cols: 2, items: [9, 7].map(n => ({ ei: EIL(n), lab: `Karton mit ${n} Eiern füllen` })) },
    { lv: 1, txt: "Male Eier dazu, bis der Karton voll ist.", cols: 3, items: [6, 5, 7].map(n => ({ ei: EIL(n), lab: `Karton mit ${n} Eiern füllen` })) },
    { lv: 1, txt: "Male Eier dazu, bis der Karton voll ist.", cols: 3, items: [6, 9, 8].map(n => ({ ei: EIL(n), lab: `Karton mit ${n} Eiern füllen` })) },
    { lv: 1, txt: "Male Eier dazu, bis der Karton voll ist.", cols: 3, items: [5, 6, 3].map(n => ({ ei: EIL(n), lab: `Karton mit ${n} Eiern füllen` })) },
   ], more: "ei" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Tippe das passende Würfelbild an.", cols: 2, items: [KR("📕", 3, 3, 4, 1), KR("🐱", 5, 6, 5, 2)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 3, items: [2, 4, 6].map(n => PLD(n)) },
    { lv: 1, txt: "Wo sind mehr? Tippe an.", cols: 2, items: [MEHR(["🐟", 6], ["🐟", 2], 0, 21), MEHR(["🌸", 1], ["🌸", 4], 0, 23)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne Würfelbilder.", "Ich kann gleich viele malen.", "Ich weiß, wo mehr sind."] },
   ] },
];
const pickD = () => DINGE[rnd(0, DINGE.length - 1)];
const MORE = {
  wfl: { cols: 3, n: 3, gen: () => WF(pickD(), rnd(1, 6), rnd(1, 999)) },
  pld: { cols: 2, n: 2, gen: () => PLD(rnd(1, 6)) },
  kr3: { cols: 2, n: 2, gen: () => { const n = rnd(1, 3), o = [1, 2, 3].filter(x => x !== n)[rnd(0, 1)]; return rnd(0, 1) ? KR(pickD(), n, n, o, rnd(1, 99)) : KR(pickD(), n, o, n, rnd(1, 99)); } },
  kr6: { cols: 2, n: 2, gen: () => { const n = rnd(1, 6), o = n === 6 ? 5 : n + 1; return rnd(0, 1) ? KR(pickD(), n, n, o, rnd(1, 99)) : KR(pickD(), n, o, n, rnd(1, 99)); } },
  gv: { cols: 2, n: 2, gen: () => { const n = rnd(2, 6), k = rnd(0, 1) ? n : Math.max(1, n + (rnd(0, 1) ? 1 : -1)); return GV(pickD(), n, k, rnd(1, 99)); } },
  fing: { cols: 3, n: 3, gen: () => { const n = rnd(5, 10); return PLD(n, HANDS(n, 40)); } },
  mehr: { cols: 2, n: 2, gen: () => { const d = pickD(), a = rnd(1, 7), b = a > 4 ? rnd(1, a - 3) : rnd(a + 3, 9); return MEHR([d, a], [d, b], rnd(0, 1), rnd(1, 99)); } },
  ei: { cols: 2, n: 2, gen: () => { const n = rnd(1, 9); return { ei: EIL(n), lab: `Karton mit ${n} Eiern füllen` }; } },
};
