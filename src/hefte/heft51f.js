/* Heft 51 F · Zentimeter und Millimeter (Förderheft Sachrechnen, lila Eule)
   Quelle: Mathe2_Heft51F_Zentimeter_und_Millimeter.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   LANG = Gegenstände (Lineal anlegbar) · STRL = Strecke zeichnen · GEOL = Quadrat/Rechteck spannen */
const HEFT = {
  id: "heft51f", nr: "51 F", version: 1,
  title: "Zentimeter und Millimeter",
  sub: "Messen ab 0, Gegenstände messen, Strecken zeichnen, Quadrat und Rechteck, 1 cm = 10 mm · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Das Lineal immer bei 0 anlegen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen und bei den Größen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Ein echtes Lineal sollte bereitliegen."],
    ["Aufbau", "Messen mit Anlegen bei 0 → Gegenstände in ganzen cm → Strecken zeichnen → Quadrat und Rechteck → 1 cm = 10 mm, Strecken in cm und mm messen."],
    ["Typische Hürden", "Anlegen bei 1 oder am Linealrand. · Die Striche statt der Abstände werden gezählt. · Beim Zeichnen verrutscht das Lineal: mit der flachen Hand festhalten."],
    ["Interaktive Umsetzung", "Bildschirme zeigen Zentimeter nicht in echter Größe. In der App wird deshalb mit dem eingeblendeten Lineal gemessen („Lineal anlegen“). Strecken: antippen, wo die Strecke aufhört (Millimeter-Strecken in halben Zentimetern: 3 cm 5 mm statt 6 cm 2 mm). Quadrat und Rechteck werden auf einem Nagelbrett gespannt; ein Nagelabstand steht für 1 cm. Der eigene Zeigefinger wird auf Papier gemessen."],
  ],
};
const MESS = (k, cm, c, ex) => ({ lang: LANG([[k, cm, c]], "tap"), e: [ex ? `${cm} cm` : `[${cm}] cm`], ex, lab: `Messen ${k} ${cm}` });
const MM = (cm, ex) => { const c = Math.floor(cm), m = Math.round((cm - c) * 10); return { lang: LANG([["strecke", cm]], "tap"), e: [ex ? `${c} cm ${m} mm` : `[${c}] cm [${m}] mm`], ex, lab: `mm ${cm}` }; };
const ZEICHNE = (cm, txt) => ({ html: `<b style="font-size:18px">${txt || cm + " cm"}</b>`, strl: STRL(cm, 12, cm % 1 ? .5 : 1), lab: `Zeichne ${cm}` });
const RECHT = (a, b, txt) => ({ html: `<span style="font-size:17px">${txt}</span>`, geo: GEOL([[0, 0], [0, a], [b, a], [b, 0]], 7, true), lab: txt });

const PAGES = [
 /* S. 2 */
 { t: "Messen in Zentimetern", foot: "Häufiger Fehler: bei 1 oder am Rand des Lineals anlegen.",
   tip: { l: ["Ich lege das Lineal bei 0 an."], vis: { lang: LANG([["stift", 5, "b"]], true) }, r: ["Ich lese ab, wo der Stift endet."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie lang sind die Stifte? Tippe auf „Lineal anlegen“ und miss.", cols: 1, items: [MESS("stift", 5, "b", true), MESS("stift", 3, "g"), MESS("stift", 8, "y"), MESS("stift", 6, "m")] },
    { lv: 1, txt: "Wie lang sind die Strecken? Miss.", cols: 2, items: [MESS("strecke", 4), MESS("strecke", 7)] },
    { lv: 2, txt: "Welcher Stift in Aufgabe 1 ist am längsten?", cols: 1, items: [{ e: ["Der [gelbe] Stift."] }] },
   ], more: "mess" },
 /* S. 3 */
 { t: "Gegenstände messen",
   tasks: [
    { lv: 1, txt: "Wie lang ist es? Miss.", cols: 1, items: [MESS("klammer", 4), MESS("schluessel", 6), MESS("nagel", 7), MESS("kreide", 5), MESS("pinsel", 11)] },
    { lv: 2, txt: "Ordne nach der Länge. Beginne mit dem kürzesten.", cols: 1, items: [{ e: ["[Klammer] < [Kreide] < [Schlüssel] < [Nagel] < [Pinsel]"], small: true }] },
    { lv: 2, txt: "Vergleiche.", cols: 1, items: [{ e: ["Der Pinsel ist [4] cm länger als der Nagel."] }] },
    { lv: 1, txt: "Wie lang ist die Strecke? Miss.", cols: 1, items: [MESS("strecke", 5)] },
   ], more: "mess" },
 /* S. 4 */
 { t: "Strecken zeichnen", foot: "Lineal festhalten (zweite Hand flach auflegen). Startpunkt ist der senkrechte Strich.",
   tip: { l: ["Ich setze bei 0 an und ziehe bis zur Zahl."], vis: { lang: LANG([["lineal", 6]]) } },
   tasks: [
    { lv: 1, txt: "Zeichne die Strecken: Tippe an, wo sie aufhört.", cols: 1, items: [3, 5, 2, 8, 6, 10].map(c => ZEICHNE(c)) },
    { lv: 2, txt: "Zeichne die Strecken.", cols: 1, items: [4, 7, 9, 12].map(c => ZEICHNE(c)) },
    { lv: 3, txt: "Zeichne auf Papier eine Strecke, die so lang ist wie dein Zeigefinger. Miss sie.", cols: 1, items: [{ e: ["Mein Finger ist [~gt0] cm lang."] }] },
   ], more: "zeichnen" },
 /* S. 5 */
 { t: "Quadrat und Rechteck", foot: "Ein Nagelabstand steht für 1 cm.",
   tip: { l: ["Ein Quadrat hat 4 gleich lange Seiten."], vis: { geo: GEO([[1, 1], [1, 4], [4, 4], [4, 1]], 6) } },
   tasks: [
    { lv: 1, txt: "Spanne ein Quadrat. Jede Seite ist 3 cm lang.", cols: 1, items: [RECHT(3, 3, "Quadrat: 3 cm")] },
    { lv: 1, txt: "Spanne ein Rechteck. Eine Seite ist 6 cm lang, die andere 2 cm.", cols: 1, items: [RECHT(6, 2, "Rechteck: 6 cm und 2 cm")] },
    { lv: 2, txt: "Spanne ein Quadrat. Jede Seite ist 2 cm lang.", cols: 1, items: [RECHT(2, 2, "Quadrat: 2 cm")] },
    { lv: 2, txt: "Spanne ein Rechteck. Eine Seite ist 4 cm lang, die andere 1 cm.", cols: 1, items: [RECHT(4, 1, "Rechteck: 4 cm und 1 cm")] },
   ], more: "form" },
 /* S. 6 */
 { t: "Millimeter",
   tip: { l: ["1 cm hat 10 kleine Striche. Ein Strich ist 1 mm."], vis: { lang: LANG([["lineal", 4]]) }, r: ["1 cm = 10 mm"] },
   merk: "1 cm = 10 mm",
   tasks: [
    { lv: 1, txt: "Rechne um.", cols: 1, items: [1, 2, 3, 5, 8].map((c, i) => ({ e: [i ? `${c} cm = [${c * 10}] mm` : `${c} cm = ${c * 10} mm`], ex: i === 0 })) },
    { lv: 2, txt: "Wie lang sind die Strecken? Miss genau.", cols: 1, items: [MM(4.5, true), MM(6.2), MM(3.8), MM(7.1)] },
    { lv: 2, txt: "Zeichne die Strecken.", cols: 1, items: [ZEICHNE(3.5, "3 cm 5 mm"), ZEICHNE(6.5, "6 cm 5 mm")] },
   ], more: "mm" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie lang ist der Stift?", cols: 1, items: [MESS("stift", 7, "b")] },
    { lv: 1, txt: "Zeichne eine Strecke: 4 cm.", cols: 1, items: [ZEICHNE(4)] },
    { lv: 1, txt: "Rechne um.", cols: 2, items: [{ e: ["2 cm = [20] mm"] }, { e: ["6 cm = [60] mm"] }] },
    { lv: 1, txt: "Spanne ein Quadrat. Jede Seite ist 2 cm lang.", cols: 1, items: [RECHT(2, 2, "Quadrat: 2 cm")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lege das Lineal bei 0 an.", "Ich messe und zeichne in cm.", "Ich weiß: 1 cm = 10 mm."] },
   ] },
];

const MORE = {
  mess: { cols: 1, n: 2, gen: () => MESS(pick(["stift", "strecke", "nagel", "kreide"]), rnd(2, 11), pick(["y", "b", "g"])) },
  zeichnen: { cols: 1, n: 2, gen: () => ZEICHNE(rnd(1, 12)) },
  form: { cols: 1, n: 1, gen: () => { const a = rnd(1, 5), b = rnd(1, 4); return RECHT(a, b, a === b ? `Quadrat: ${a} cm` : `Rechteck: ${a} cm und ${b} cm`); } },
  mm: { cols: 2, gen: () => { const c = rnd(1, 12); return { e: [`${c} cm = [${c * 10}] mm`] }; } },
};
