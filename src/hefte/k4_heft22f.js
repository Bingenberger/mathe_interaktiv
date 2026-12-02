/* Klasse 4 · Heft 22 F · Vierecke, Kreis, Parkettierung (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Geometrie/F-Hefte/Heft22F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Flächen als BW-Karten (poly im 60er-Feld), Ergänzen am Nagelbrett (GEOL), Parkette mit GMU */
const HEFT = {
  id: "k4heft22f", nr: "22 F", klasse: 4, version: 1,
  title: "Vierecke, Kreis und Parkette",
  sub: "Vierecke, Rechteck und Quadrat, parallele Seiten, Trapez, Parallelogramm, Kreis, Parkettieren · in kleinen Schritten",
  tool: ["lin"],
  hint: "Tipp: Parallele Seiten farbig nachfahren. Den Zirkel am Lineal einstellen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Geodreieck, Zirkel, Buntstifte und Karopapier sollten bereitliegen."],
    ["Aufbau", "Vierecke erkennen → Rechteck und Quadrat → parallele Seiten finden → Trapez und Parallelogramm (erst letzte Seite ergänzen, dann zwei Seiten) → Namen → Flächen zerschneiden → Kreis: Radius messen, Durchmesser rechnen → Kreise mit dem Zirkel → Parkettierungen."],
    ["Typische Hürden", "Das Erkennen paralleler Seiten ist die zentrale Hürde. Lassen Sie die Kinder die Seiten farbig nachfahren und mit dem Geodreieck prüfen. · Der Umgang mit dem Zirkel braucht viel Übung; ein Zirkel mit Feststellschraube hilft."],
    ["Interaktive Umsetzung", "Flächen werden angetippt, Anzahlen und Namen eingetragen. Trapeze, Parallelogramme, Rechtecke und Quadrate werden am Nagelbrett gespannt. Der Radius wird am eingeblendeten Lineal gemessen. Parkettierungen werden durch Antippen der Kästchen fortgesetzt. Das Zeichnen mit dem Zirkel und eigene Parkette bleiben Aufgaben für das Heft."],
  ],
};
/* Flächen im 60er-Feld */
/** Geobrett mit (x, y) = (nach rechts, nach unten); die Engine erwartet (Zeile, Spalte) */
const xy = v => v.map(([x, y]) => [y, x]);
const GEOX = (v, n) => GEO(xy(v), n), GEOLX = (v, n, a) => GEOL(xy(v), n, a);
const F = {
  dreieck: [[8, 50], [52, 50], [30, 10]], quadrat: [[12, 12], [48, 12], [48, 48], [12, 48]], rechteck: [[4, 18], [56, 18], [56, 44], [4, 44]],
  trapez: [[4, 48], [56, 48], [42, 14], [18, 14]], trapez2: [[6, 48], [54, 48], [54, 16], [24, 16]], para: [[4, 46], [40, 46], [56, 14], [20, 14]], para2: [[10, 52], [10, 24], [50, 8], [50, 36]],
  viereck: [[8, 44], [50, 54], [44, 8], [18, 22]], drache: [[30, 4], [50, 24], [30, 56], [10, 24]], fuenfeck: [[30, 6], [54, 24], [45, 52], [15, 52], [6, 24]],
  sechseck: [[17, 8], [43, 8], [56, 30], [43, 52], [17, 52], [4, 30]], rechteck2: [[18, 4], [42, 4], [42, 56], [18, 56]], raute: [[30, 4], [54, 30], [30, 56], [6, 30]],
};
const C = { dreieck: "y", quadrat: "b", rechteck: "g", trapez: "o", trapez2: "o", para: "m", para2: "m", viereck: "b", drache: "y", fuenfeck: "g", sechseck: "o", rechteck2: "g", raute: "m" };
const card = k => ({ poly: F[k], color: C[k] });
const WAHL = (keys, okKeys, lab) => ({ bw: BW(keys.map(card), keys.map((k, i) => okKeys.includes(k) ? i : -1).filter(i => i >= 0)), lab });
const EKS = (k, n) => ({ bw: { ...BW([card(k)], 0), mode: "show" }, e: [`Ecken: [${n}]`, `Seiten: [${n}]`], small: true, lab: `Ecken ${k}` });
const PAARE = (k, n) => ({ bw: { ...BW([card(k)], 0), mode: "show" }, e: [`[${n}] Paare`], lab: `Parallele ${k}` });
const NAMEN = ["Quadrat", "Rechteck", "Trapez", "Parallelogramm"];
const NAME = (k, n) => ({ bw: { ...BW([card(k)], 0), mode: "show" }, e: [`[${n}]`], lab: `Name ${n}` });
const SPANN = (v, txt, n = 5) => ({ html: `<span>${txt}</span>`, geo: GEOLX(v, n, true), lab: txt });
const JN = (s, ja) => ({ e: [s], choice: { q: "", opts: ["stimmt", "stimmt nicht"], ok: ja ? 0 : 1 }, small: true, lab: s });
const WER = (s, ok) => ({ e: [s], choice: { q: "", opts: NAMEN, ok }, small: true, lab: s });
/** Fläche mit gestrichelter Schnittlinie */
const CUT = (pts, cut, opts, ok) => ({ html: `<svg viewBox="0 0 60 60" width="90" aria-hidden="true"><polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="#d6e6fa" stroke="#2f5fb3" stroke-width="1.6"/><line x1="${cut[0]}" y1="${cut[1]}" x2="${cut[2]}" y2="${cut[3]}" stroke="#d9534f" stroke-width="1.8" stroke-dasharray="3 2"/></svg>`, choice: { q: "", opts, ok }, small: true, lab: `Zerschneiden ${opts[ok]}` });
const TEILE = ["2 Rechtecke", "2 Dreiecke", "1 Dreieck, 1 Trapez"];
/* Kreis */
const KREIS = r => ({ html: `<svg viewBox="0 0 ${2 * r * 28 + 8} ${2 * r * 28 + 8}" width="${Math.min(2 * r * 28 + 8, 150)}" aria-hidden="true"><circle cx="${r * 28 + 4}" cy="${r * 28 + 4}" r="${r * 28}" fill="none" stroke="#333" stroke-width="2"/><line x1="${r * 28 + 4}" y1="${r * 28 + 4}" x2="${2 * r * 28 + 4}" y2="${r * 28 + 4}" stroke="#2f5fb3" stroke-width="3"/><circle cx="${r * 28 + 4}" cy="${r * 28 + 4}" r="3" fill="#333"/></svg>` });
const RADIUS = (cm, mm = 0) => ({ ...KREIS(cm + mm / 10), lang: LANG([["strecke", cm + mm / 10]], true), e: [`r = [${cm}] cm [${mm}] mm`], small: true, lab: `Radius ${cm} cm ${mm} mm` });
const DM = r => ({ e: [`r = ${r} cm, d = [${2 * r}] cm`] });
const rep = (s, n) => s.repeat(Math.ceil(n / s.length)).slice(0, n);
const PARK = (rows, given, colors, lab) => ({ gmu: { ...GMU(rows, given), colors }, lab });

const PAGES = [
 /* S. 2 */
 { t: "Vierecke",
   tip: { l: ["Ein Viereck hat vier Ecken und vier Seiten."], vis: { bw: { ...BW([card("viereck")], 0), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Welche Flächen sind Vierecke? Tippe alle an.", cols: 1, items: [WAHL(["dreieck", "quadrat", "fuenfeck", "trapez", "viereck"], ["quadrat", "trapez", "viereck"], "Vierecke 1")] },
    { lv: 1, txt: "Zähle Ecken und Seiten.", cols: 3, items: [EKS("dreieck", 3), EKS("fuenfeck", 5), EKS("viereck", 4)] },
    { lv: 2, txt: "Welche Flächen sind Vierecke? Tippe alle an.", cols: 1, items: [WAHL(["sechseck", "drache", "para", "dreieck", "rechteck"], ["drache", "para", "rechteck"], "Vierecke 2")] },
    { lv: 2, txt: "Spanne ein Viereck am Nagelbrett.", cols: 1, items: [SPANN([[0, 0], [3, 1], [4, 4], [1, 3]], "Viereck")] },
   ] },
 /* S. 3 */
 { t: "Rechteck und Quadrat",
   tip: { l: ["Rechteck: vier rechte Winkel.", "Quadrat: vier rechte Winkel und alle Seiten gleich lang."], vis: { bw: { ...BW([card("rechteck"), card("quadrat")], 0), mode: "show" } } },
   tasks: [
    { lv: 1, mat: true, txt: "Welche Flächen sind Rechtecke? Prüfe die Ecken mit dem Geodreieck.", cols: 1, items: [WAHL(["rechteck", "para", "quadrat", "trapez", "rechteck2"], ["rechteck", "quadrat", "rechteck2"], "Rechtecke")] },
    { lv: 1, txt: "Welche Flächen sind Quadrate? Tippe alle an.", cols: 1, items: [{ bw: BW([card("quadrat"), card("rechteck"), { poly: F.quadrat, color: "y", rot: 45 }, card("raute"), { poly: [[20, 20], [44, 20], [44, 44], [20, 44]], color: "g" }], [0, 2, 4]), lab: "Quadrate" }] },
    { lv: 2, txt: "Spanne ein Rechteck und ein Quadrat.", cols: 1, items: [SPANN([[0, 0], [4, 0], [4, 2], [0, 2]], "Rechteck: 4 lang, 2 breit"), SPANN([[0, 0], [3, 0], [3, 3], [0, 3]], "Quadrat: 3 lang")] },
   ] },
 /* S. 4 */
 { t: "Parallele Seiten",
   tip: { l: ["Parallele Seiten haben überall den gleichen Abstand.", "Ich prüfe mit dem Geodreieck."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Paare paralleler Seiten hat das Viereck?", cols: 3, items: [["quadrat", 2], ["trapez", 1], ["viereck", 0], ["rechteck", 2], ["trapez2", 1], ["drache", 0]].map(([k, n]) => PAARE(k, n)) },
    { lv: 2, txt: "", cols: 3, items: [["para", 2], ["raute", 2], ["trapez", 1]].map(([k, n]) => PAARE(k, n)) },
    { lv: 2, txt: "Spanne ein Viereck mit genau einem Paar paralleler Seiten.", cols: 1, items: [SPANN([[0, 4], [4, 4], [3, 1], [1, 1]], "Ein Paar parallele Seiten (oben 2 lang, unten 4 lang)")] },
   ] },
 /* S. 5 */
 { t: "Trapez",
   tip: { l: ["Ein Trapez hat mindestens zwei parallele Seiten."], vis: { bw: { ...BW([card("trapez")], 0), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Welche Flächen sind Trapeze? Tippe alle an.", cols: 1, items: [WAHL(["trapez", "viereck", "trapez2", "dreieck"], ["trapez", "trapez2"], "Trapeze 1")] },
    { lv: 1, txt: "Spanne das Trapez.", cols: 1, items: [SPANN([[0, 3], [4, 3], [3, 1], [1, 1]], "Trapez: unten 4, oben 2")] },
    { lv: 2, txt: "Welche Flächen sind Trapeze? Tippe alle an.", cols: 1, items: [WAHL(["drache", "rechteck", "trapez", "para", "fuenfeck"], ["rechteck", "trapez", "para"], "Trapeze 2")] },
    { lv: 2, txt: "Spanne ein Trapez: unten 4, oben 1.", cols: 1, items: [SPANN([[0, 3], [4, 3], [2, 0], [1, 0]], "Trapez: unten 4, oben 1")] },
   ] },
 /* S. 6 */
 { t: "Parallelogramm",
   tip: { l: ["Beim Parallelogramm sind gegenüberliegende Seiten parallel und gleich lang.", "Ich zähle die Kästchen."], vis: { bw: { ...BW([card("para")], 0), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Welche Flächen sind Parallelogramme? Tippe alle an.", cols: 1, items: [WAHL(["para", "trapez", "para2", "drache"], ["para", "para2"], "Parallelogramme")] },
    { lv: 1, txt: "Spanne das Parallelogramm.", cols: 1, items: [SPANN([[0, 3], [3, 3], [4, 1], [1, 1]], "Parallelogramm: 3 lang, 1 nach rechts verschoben")] },
    { lv: 2, txt: "", cols: 1, items: [SPANN([[0, 4], [2, 4], [4, 1], [2, 1]], "Parallelogramm: 2 lang, 2 nach rechts verschoben")] },
   ] },
 /* S. 7 */
 { t: "Vierecke benennen",
   tasks: [
    { lv: 1, txt: "Schreibe die Namen. Wörter: Quadrat, Rechteck, Trapez, Parallelogramm", cols: 4, items: [["quadrat", "Quadrat"], ["rechteck", "Rechteck"], ["trapez", "Trapez"], ["para", "Parallelogramm"], ["rechteck2", "Rechteck"], ["trapez2", "Trapez"], ["para2", "Parallelogramm"]].map(([k, n]) => NAME(k, n)) },
    { lv: 1, txt: "Stimmt das?", cols: 1, items: [JN("Ein Quadrat hat vier rechte Winkel.", 1), JN("Ein Trapez hat immer vier gleich lange Seiten.", 0), JN("Ein Rechteck hat zwei Paare paralleler Seiten.", 1)] },
    { lv: 2, txt: "Welches Viereck bin ich?", cols: 1, items: [WER("Ich habe vier rechte Winkel und vier gleich lange Seiten.", 0), WER("Ich habe vier rechte Winkel.", 1), WER("Ich habe nur zwei parallele Seiten.", 2)] },
   ] },
 /* S. 8 */
 { t: "Flächen zerschneiden",
   tip: { l: ["Ich schneide an der gestrichelten Linie.", "Dann zähle ich die Ecken der Teile."] },
   tasks: [
    { lv: 1, txt: "Welche Flächen entstehen? Tippe an.", cols: 2, items: [CUT(F.rechteck, [30, 18, 30, 44], TEILE, 0), CUT(F.quadrat, [12, 12, 48, 48], TEILE, 1), CUT(F.rechteck2, [18, 30, 42, 30], TEILE, 0), CUT(F.trapez, [18, 14, 18, 48], TEILE, 2)] },
    { lv: 2, txt: "", cols: 2, items: [CUT(F.rechteck, [4, 18, 56, 44], TEILE, 1), CUT(F.quadrat, [12, 30, 48, 30], TEILE, 0), CUT(F.para, [20, 14, 40, 46], TEILE, 1), CUT(F.trapez2, [24, 16, 24, 48], TEILE, 2)] },
   ] },
 /* S. 9 */
 { t: "Kreis",
   tip: { l: ["Der Mittelpunkt M ist genau in der Mitte.", "Der Radius geht von M bis zum Rand."], eq: "Durchmesser = 2 · Radius" },
   tasks: [
    { lv: 1, txt: "Miss den Radius (blau).", cols: 2, items: [RADIUS(1), RADIUS(2), RADIUS(1, 5), RADIUS(2, 5)] },
    { lv: 1, txt: "Wie lang ist der Durchmesser? Rechne: 2 · Radius.", cols: 3, items: [1, 2, 3, 4, 5, 10].map(DM) },
    { lv: 2, txt: "Stimmt das?", cols: 1, items: [JN("Der Radius ist halb so lang wie der Durchmesser.", 1), JN("Der Mittelpunkt liegt auf dem Rand.", 0), JN("Ein Kreis hat keine Ecken.", 1)] },
   ], more: "dm" },
 /* S. 10 */
 { t: "Kreise zeichnen",
   tip: { l: ["1. Zirkel am Lineal einstellen.", "2. Spitze in den Mittelpunkt.", "3. Zirkel drehen."] },
   tasks: [
    { lv: 1, mat: true, txt: "Zeichne im Heft einen Kreis mit dem Radius 2 cm. Wie weit stellst du den Zirkel?", cols: 1, items: [{ e: ["Zirkel auf [2] cm einstellen", "Der Kreis ist [4] cm breit."], small: true, lab: "Kreis 2 cm" }] },
    { lv: 2, txt: "Zeichne Kreise mit dem Radius 1 cm und 3 cm um denselben Mittelpunkt.", cols: 2, items: [DM(1), DM(3)] },
    { lv: 2, txt: "Zeichne ein Bild aus Kreisen. Wie heißt die Strecke durch die Mitte?", cols: 1, items: [{ e: ["[Durchmesser]"], lab: "Durchmesser" }] },
   ] },
 /* S. 11 */
 { t: "Parkettieren",
   tip: { l: ["Ich lege Formen ohne Lücken aneinander.", "Das Muster wiederholt sich."] },
   tasks: [
    { lv: 1, txt: "Setze die Parkettierung fort.", cols: 1, items: [PARK([rep("12", 16), rep("21", 16), rep("12", 16)], 4, ["b", "y"], "Schachbrett"), PARK([rep("1122", 16), rep("1122", 16), rep("2211", 16), rep("2211", 16)], 4, ["r", "g"], "Doppelquadrate")] },
    { lv: 2, txt: "", cols: 1, items: [PARK([rep("123", 18), rep("231", 18), rep("312", 18)], 6, ["b", "y", "r"], "Drei Farben")] },
   ] },
 /* S. 12 */
 { t: "Formen zum Parkettieren",
   tip: { l: ["Quadrate, Rechtecke, Dreiecke und Sechsecke passen ohne Lücken.", "Kreise nicht."] },
   tasks: [
    { lv: 1, txt: "Mit welchen Formen kann man ohne Lücken auslegen? Tippe alle an.", cols: 1, items: [{ bw: BW([card("quadrat"), { html: `<svg viewBox="0 0 60 60" width="64"><circle cx="30" cy="30" r="24" fill="#f2c230" stroke="#333" stroke-width="1.5"/></svg>` }, card("sechseck"), card("fuenfeck"), card("dreieck")], [0, 2, 4]), lab: "Parkettformen" }] },
    { lv: 1, txt: "Male mit zwei Farben ein Schachbrett-Muster.", cols: 1, items: [PARK([rep("12", 12), rep("21", 12), rep("12", 12), rep("21", 12)], 2, ["m", "y"], "Schachbrett 2")] },
    { lv: 2, txt: "Setze fort.", cols: 1, items: [PARK([rep("1112", 16), rep("1211", 16), rep("1112", 16)], 4, ["g", "b"], "Muster")] },
   ] },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Flächen sind Rechtecke? Tippe alle an.", cols: 1, items: [WAHL(["rechteck", "trapez", "quadrat", "para"], ["rechteck", "quadrat"], "Test Rechtecke")] },
    { lv: 2, txt: "Spanne ein Trapez.", cols: 1, items: [SPANN([[0, 3], [4, 3], [3, 1], [1, 1]], "Trapez: unten 4, oben 2")] },
    { lv: 1, txt: "Wie lang ist der Durchmesser?", cols: 2, items: [DM(3), DM(5)] },
    { lv: 2, txt: "Miss den Radius.", cols: 1, items: [RADIUS(1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne Rechteck, Quadrat, Trapez und Parallelogramm.", "Ich zeichne Kreise.", "Ich setze Parkettierungen fort."] },
   ] },
];

const MORE = {
  dm: { cols: 3, n: 3, gen: () => Math.random() < .5 ? DM(rnd(1, 12)) : (r => ({ e: [`d = ${2 * r} cm, r = [${r}] cm`] }))(rnd(1, 12)) },
};
