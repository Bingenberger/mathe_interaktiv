/* Heft 37 F · Lage und Ansichten (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft37F_Lage_und_Ansichten.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft37f", nr: "37 F", version: 1,
  title: "Lage und Ansichten",
  sub: "Lagewörter, oben, unten, links, rechts, Wege und Ansicht von vorn · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Stelle es mit einem echten Ball oder echten Würfeln nach.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu; oft gibt es nur zwei Antworten zur Wahl."],
    ["Aufbau", "Lagewörter paarweise (auf/unter, neben/vor/hinter, über/zwischen) mit nur zwei Antworten → Wörter schreiben mit Wortkasten → oben/unten/links/rechts im Regal mit Auswahl → Wege mit zwei Anweisungen → Ansicht von vorn mit zwei Bildern."],
    ["Typische Hürden", "Vor und hinter werden verwechselt: aus Sicht des Kindes besprechen, Gegenstand teilweise verdecken. · Links und rechts: Band an der rechten Hand. · Beim Weg wird das Startfeld mitgezählt: Finger auf das Startfeld, dann „eins“ beim ersten Schritt. · Ansicht von vorn: Würfel auf Augenhöhe stellen."],
    ["Interaktive Umsetzung", "„Male den Ball …“: einen gestrichelten Kreis antippen. Regal: das Feld antippen. Wege: Feld für Feld antippen. Partnerspiele bleiben Handlungsaufgaben im Raum."],
  ],
};
const W = { auf: "auf", unter: "unter", neben: "neben", vor: "vor", hinter: "hinter", ueber: "über", zwischen: "zwischen" };
const WO = (pos, opts, satz = "Der Ball liegt … dem Tisch.") => ({ tisch: TISCH(pos), e: [satz], choice: { q: "", opts: opts.map(o => W[o]), ok: opts.indexOf(pos), hint: "Stelle es mit einem Ball nach." }, small: true, lab: `Ball ${W[pos]}` });
const WORT = pos => ({ tisch: TISCH(pos), e: [`Der Ball liegt [${W[pos]}] dem Tisch.`], small: true, lab: `Wort ${W[pos]}` });
const MAL = pos => ({ html: `<span style="font-size:17px">Lege den Ball ${{ auf: "auf den Tisch", unter: "unter den Tisch", ueber: "über den Tisch", zwischen: "zwischen die Tische" }[pos]}.</span>`, tisch: TISCHL(pos), lab: `Ball ${pos}` });
const REG = { ol: "⚽", or: "🧸", ul: "🚗", ur: "⏰" };
const FRAGE = (q, opts, ok, things) => ({ regal: REGAL(things || REG), choice: { q, opts, ok, hint: "Erst oben oder unten, dann links oder rechts." }, lab: q });
const OBJ = { "1,3": "🌳", "0,5": "🏠", "2,1": "🌸", "3,3": "⚽", "4,5": "🔵" };
const WEGP = (txt, ziel, wort) => ({ html: `<span style="font-size:17px">${txt}</span>`, gweg: GWEG(6, 6, [5, 0], OBJ, ziel), e: [`Anna kommt an: [${wort}]`], lab: txt });
const VORN = (bau, ok, wrong, first) => ({ multi: [{ turm: TURM(bau) }, { bw: BW(first ? [{ flat: ok }, { flat: wrong }] : [{ flat: wrong }, { flat: ok }], first ? 0 : 1) }], ops: ["→"], lab: `Von vorn ${bau.join(" ")}` });

const PAGES = [
 /* S. 2 */
 { t: "Auf und unter", foot: "Erst mit einem echten Ball und Tisch (oder Kiste) spielen, dann antippen.",
   tip: { l: ["Der Ball liegt auf dem Tisch."], vis: { tisch: TISCH("auf") }, r: ["Lege selbst einen Ball auf den Tisch."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wo liegt der Ball? Tippe an.", cols: 2, items: [WO("unter", ["auf", "unter"]), WO("auf", ["auf", "unter"]), WO("unter", ["auf", "unter"]), WO("auf", ["unter", "auf"])] },
    { lv: 1, txt: "Lies und lege.", cols: 2, items: [MAL("auf"), MAL("unter")] },
   ], more: "lage" },
 /* S. 3 */
 { t: "Neben, vor und hinter", foot: "Vor: näher bei mir. Hinter: weiter weg, teilweise verdeckt.",
   tip: { l: ["Der Ball liegt neben dem Tisch."], vis: { tisch: TISCH("neben") } },
   tasks: [
    { lv: 1, txt: "Wo liegt der Ball? Tippe an.", cols: 2, items: [WO("neben", ["neben", "auf"]), WO("vor", ["hinter", "vor"]), WO("hinter", ["hinter", "vor"]), WO("unter", ["neben", "unter"])] },
    { lv: 1, txt: "Schreibe das Wort: neben, vor, hinter.", cols: 3, items: ["neben", "vor", "hinter"].map(WORT) },
   ], more: "lage" },
 /* S. 4 */
 { t: "Über und zwischen",
   tasks: [
    { lv: 1, txt: "Wo ist der Ball? Tippe an.", cols: 2, items: [WO("ueber", ["ueber", "auf"], "Der Ball hängt … dem Tisch."), WO("zwischen", ["neben", "zwischen"], "Der Ball liegt … den Tischen.")] },
    { lv: 1, txt: "Schreibe das Wort: auf, unter, neben.", cols: 3, items: ["auf", "unter", "neben"].map(WORT) },
    { lv: 1, txt: "Lies und lege.", cols: 2, items: [MAL("ueber"), MAL("zwischen")] },
   ], more: "lage" },
 /* S. 5 */
 { t: "Oben, unten, links, rechts", foot: "Vorher die Hände zeigen lassen. Ein Band oder Stempel an der rechten Hand hilft.",
   tip: { l: ["Die linke Hand ist links.", "Die rechte Hand ist rechts."], eq: "<span style='font-size:40px'>🫲 🫱</span>" },
   tasks: [
    { lv: 1, txt: "Schau ins Regal. Tippe an.", cols: 2, items: [FRAGE("Was ist oben links?", ["Ball", "Uhr"], 0), FRAGE("Was ist unten rechts?", ["Auto", "Uhr"], 1), FRAGE("Was ist oben rechts?", ["Teddy", "Auto"], 0), FRAGE("Was ist unten links?", ["Ball", "Auto"], 1)] },
    { lv: 1, txt: "Lies und lege in das Regal: Tippe das Feld an.", cols: 2, items: [["⭐", "ol", "oben links einen Stern"], ["⚽", "or", "oben rechts einen Ball"], ["⏰", "ul", "unten links eine Uhr"], ["🧸", "ur", "unten rechts einen Teddy"]].map(([d, f, t]) => ({ html: `<span style="font-size:17px">Lege ${t}.</span>`, regal: REGALL(d, f), lab: t })) },
   ], more: "regal" },
 /* S. 6 */
 { t: "Wege gehen", foot: "Felder mit dem Finger abzählen, dann antippen.",
   tip: { l: ["3 Felder nach rechts, dann 2 Felder nach oben."], r: ["Anna kommt beim Ball an."] },
   tasks: [
    { lv: 1, txt: "Gehe den Weg: Tippe Feld für Feld an. Wo kommt Anna an?", cols: 1, items: [WEGP("3 Felder nach oben, 1 Feld nach rechts", [2, 1], "Blume"), WEGP("5 Felder nach rechts, 1 Feld nach oben", [4, 5], "Teich")] },
    { lv: 2, txt: "Und hier?", cols: 1, items: [WEGP("4 Felder nach oben, 3 Felder nach rechts", [1, 3], "Baum"), WEGP("1 Feld nach rechts, 3 Felder nach oben", [2, 1], "Blume")] },
   ], more: "weg" },
 /* S. 7 */
 { t: "Von vorn", foot: "Bauen und auf Augenhöhe von vorn anschauen.",
   tip: { l: ["Ich schaue von vorn auf die Würfel."], multi: [{ turm: TURM([2, 1]) }, { bw: { ...BW([{ flat: [2, 1] }], 0), mode: "show" } }], ops: ["→"] },
   tasks: [
    { lv: 1, mat: true, txt: "Baue nach. Was siehst du von vorn? Tippe an.", cols: 1, items: [VORN([2, 1], [2, 1], [1, 2], true), VORN([1, 1, 2], [1, 1, 2], [2, 1, 1], false), VORN([2, 1, 1], [2, 1, 1], [1, 1, 2], true), VORN([1, 3], [1, 3], [3, 1], false)] },
    { lv: 1, txt: "Wie viele Würfel sind es?", cols: 3, items: [[1, 1, 1], [2, 2], [1, 3, 1]].map(b => ({ turm: TURM(b), e: [`[${b.reduce((a, c) => a + c, 0)}] Würfel`], lab: `Würfel ${b.join(" ")}` })) },
   ], more: "vorn" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wo liegt der Ball? Tippe an.", cols: 2, items: [WO("unter", ["auf", "unter"]), WO("neben", ["neben", "hinter"])] },
    { lv: 1, txt: "Was ist oben rechts?", cols: 1, items: [FRAGE("", ["Auto", "Ball", "Teddy"], 1, { ol: "🚗", or: "⚽", um: "🧸" })] },
    { lv: 1, txt: "Was siehst du von vorn?", cols: 1, items: [VORN([2, 1, 1], [2, 1, 1], [1, 1, 2], false)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne auf, unter, neben, vor, hinter, über, zwischen.", "Ich kenne oben, unten, links, rechts.", "Ich gehe einen Weg im Plan.", "Ich weiß, was man von vorn sieht."] },
   ] },
];

const POS = ["auf", "unter", "neben", "vor", "hinter"], F9 = ["ol", "om", "or", "ml", "mm", "mr", "ul", "um", "ur"], NM = { o: "oben", m: "in der Mitte", u: "unten", l: "links", r: "rechts" };
const MORE = {
  lage: { cols: 2, n: 4, gen: () => { const a = pick(POS); let b; do b = pick(POS); while (b === a); return WO(a, Math.random() < .5 ? [a, b] : [b, a]); } },
  regal: { cols: 2, n: 2, gen: () => { const f = pick(["ol", "or", "ul", "ur"]); return { html: `<span style="font-size:17px">Lege ${NM[f[0]]} ${NM[f[1]]} einen Stern.</span>`, regal: REGALL("⭐", f) }; } },
  weg: { cols: 1, n: 1, gen: () => { const r = rnd(1, 5), c = rnd(1, 5); return { gweg: GWEG(6, 6, [5, 0], {}, [5 - r, c]), e: [`Gehe ${r} Felder nach oben und ${c} Felder nach rechts.`], small: true }; } },
  vorn: { cols: 1, n: 1, gen: () => { const b = [rnd(1, 3), rnd(1, 3), rnd(1, 3)]; if (b[0] === b[2]) b[2] = b[0] === 3 ? 1 : b[0] + 1; return VORN(b, b, [...b].reverse(), Math.random() < .5); } },
};
