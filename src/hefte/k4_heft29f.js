/* Klasse 4 · Heft 29 F · Längen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft29F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Messen mit LANG (mm-Lineal), Zeichnen mit STRL (ganze cm), Ordnen mit ORD */
const HEFT = {
  id: "k4heft29f", nr: "29 F", klasse: 4, version: 1,
  title: "Längen",
  sub: "mm, cm, m und km, messen und zeichnen, umwandeln, Komma, vergleichen und ordnen, Sachaufgaben · in kleinen Schritten",
  tool: ["lin"],
  hint: "Tipp: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Lineal und Maßband bleiben jederzeit erlaubt."],
    ["Aufbau", "Einheiten kennen und schätzen → messen (ganze cm, dann mm) → cm und mm → m und cm → Komma mit Stellentafel → km und m → vergleichen und ordnen → Sachaufgaben."],
    ["Typische Hürden", "Beim Messen wird oft bei 1 statt bei 0 angelegt. Beim Umwandeln werden die Umrechnungszahlen 10, 100 und 1000 verwechselt. Stützpunktvorstellungen (1 m = großer Schritt, 1 cm = Fingerbreite) helfen beim Schätzen."],
    ["Interaktive Umsetzung", "Strecken werden am eingeblendeten Lineal gemessen. Ganze Zentimeter werden in der App gezeichnet; Strecken mit Millimetern zeichnen die Kinder im Heft mit dem Lineal. Schätzen und Messen am eigenen Tisch bleibt eine Handlungsaufgabe. Längen werden durch Ziehen geordnet."],
  ],
};
const EIN = ["mm", "cm", "m", "km"];
const WAS = (s, u) => ({ e: [s], choice: { q: "", opts: EIN, ok: EIN.indexOf(u) }, small: true, lab: s });
const ZEICHNE = cm => ({ html: `<b style="font-size:18px">${cm} cm</b>`, strl: STRL(cm, Math.max(6, cm)), lab: `Zeichne ${cm} cm` });
const MISS = (cm, mm = 0) => ({ lang: LANG([["strecke", cm + mm / 10]], true), e: [`[${cm}] cm [${mm}] mm`], lab: `Miss ${cm} cm ${mm} mm` });
const UT = (a, b, f, ns) => ({ head: [a, b], ex: [], rows: ns.map(n => [`${n} ${a}`, `[${n * f}] ${b}`]) });
const ZUS = (x, z, k, f) => ({ e: [`${x} ${k} = [${Math.floor(x / f)}] ${z} [${x % f}] ${k}`] });
const ZUK = (g, z, k, f, r) => ({ e: [`${g} ${z}${r ? ` ${r} ${k}` : ""} = [${g * f + r}] ${k}`] });
const KOMMA = (x, w, z, k, f) => { const d = String(f).length - 1; return { e: [`${x} ${k} = [${Math.floor(x / f)},${String(x % f).padStart(d, "0")}] ${z}`] }; };
const K2 = (s, x, k) => ({ e: [`${s} = [${x}] ${k}`] });
const CMP = (l, a, r, b) => ({ e: [`${l} [${a < b ? "<" : a > b ? ">" : "="}] ${r}`] });
const STT = cm => { const s = String(cm).padStart(3, "0"); return [...s, `${cm} cm = [${Math.floor(cm / 100)},${s.slice(-2)}] m`]; };
const BOX = t => `<div class="sbox">${t}</div>`;
const FLA = (t, frage, rows, ant, tipp) => ({ html: BOX(`${t}<br><b>Frage:</b> ${frage}${tipp ? `<br><small>Tipp: ${tipp}</small>` : ""}`), e: [...rows.map((r, i) => `${i ? "" : "Lösung: "}${r}`), `Antwort: ${ant}`], small: true, lab: frage });

const PAGES = [
 /* S. 2 */
 { t: "Längeneinheiten",
   tip: { l: ["mm: sehr klein (Ameise) · cm: klein (Stift)", "m: groß (Tür) · km: sehr weit (Weg in die Stadt)"] },
   tasks: [
    { lv: 1, txt: "Welche Einheit passt? Tippe an.", cols: 2, items: [["Länge eines Radiergummis", "cm"], ["Weg von Köln nach Bonn", "km"], ["Höhe einer Tür", "m"], ["Dicke einer Münze", "mm"], ["Länge eines Schulhofs", "m"], ["Länge eines Fingers", "cm"], ["Länge eines Marienkäfers", "mm"], ["Strecke eines Marathons", "km"]].map(([s, u]) => WAS(s, u)) },
    { lv: 2, mat: true, txt: "Schätze und miss. Schreibe im Heft.", cols: 1, items: [{ e: ["Länge deines Hefts", "Breite deines Tisches", "Länge deines Schuhs"] }] },
    { lv: 2, txt: "Welche Einheit passt?", cols: 2, items: [["Ein Bleistift ist 17 …", "cm"], ["Ein Bus ist 12 …", "m"], ["Hamburg – München: 780 …", "km"], ["Ein Fingernagel ist 10 …", "mm"], ["Eine Tafel ist 3 …", "m"], ["Ein Lineal ist 30 …", "cm"]].map(([s, u]) => WAS(s, u)) },
   ] },
 /* S. 3 */
 { t: "Messen",
   tip: { l: ["Ich lege die 0 genau an den Anfang.", "Kleine Striche sind Millimeter."] },
   tasks: [
    { lv: 1, txt: "Miss. Die Strecken sind ganze Zentimeter lang.", cols: 1, items: [4, 7, 11, 3, 9].map(c => MISS(c)) },
    { lv: 2, txt: "Miss in cm und mm.", cols: 1, items: [[4, 5], [6, 2], [8, 3], [2, 7], [10, 8]].map(([c, m]) => MISS(c, m)) },
    { lv: 2, txt: "Zeichne.", cols: 1, items: [ZEICHNE(5)] },
    { lv: 2, mat: true, txt: "Zeichne im Heft mit dem Lineal: 3 cm 5 mm, 7 cm 8 mm, 10 cm 4 mm.", cols: 1, items: [{ e: ["Lege die 0 an.", "Zähle die kleinen Striche."] }] },
   ], more: "miss" },
 /* S. 4 */
 { t: "Zentimeter und Millimeter",
   tip: { l: ["1 cm = 10 mm"], eq: "3 cm 4 mm = 30 mm + 4 mm = 34 mm" },
   tasks: [
    { lv: 1, txt: "Ergänze.", cols: 1, items: [1, 2, 3, 5, 8, 10].map(n => ({ e: [`${n} cm = [${10 * n}] mm`] })) },
    { lv: 1, txt: "Wie viele mm sind es?", cols: 1, items: [[3, 4], [6, 2], [8, 7], [12, 5]].map(([c, m]) => ({ e: [`${c} cm ${m} mm = ${10 * c} mm + ${m} mm = [${10 * c + m}] mm`] })) },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 2, items: [[4, 5], [7, 2], [1, 9], [10, 3]].map(([c, m]) => ({ e: [`${c} cm ${m} mm = [${c},${m}] cm`] })) },
    { lv: 2, txt: "Wie viele cm und mm?", cols: 3, items: [34, 58, 71, 125, 99, 46].map(x => ZUS(x, "cm", "mm", 10)) },
   ], more: "cmmm" },
 /* S. 5 */
 { t: "Meter und Zentimeter",
   tip: { l: ["1 m = 100 cm"], eq: "1 m 25 cm = 100 cm + 25 cm = 125 cm" },
   tasks: [
    { lv: 1, txt: "Ergänze.", tables: [UT("m", "cm", 100, [1, 2, 3, 5, 7, 10])] },
    { lv: 1, txt: "Wie viele cm sind es?", cols: 1, items: [[1, 25], [2, 50], [3, 8], [4, 75]].map(([g, r]) => ({ e: [`${g} m ${r} cm = ${100 * g} cm + ${r} cm = [${100 * g + r}] cm`] })) },
    { lv: 2, txt: "Wie viele m und cm sind es?", cols: 3, items: [150, 230, 405, 199, 320, 610].map(x => ZUS(x, "m", "cm", 100)) },
    { lv: 2, txt: "Wie viele cm sind es?", cols: 3, items: [[2, 10], [5, 5], [1, 99], [3, 33], [7, 70], [4, 4]].map(([g, r]) => ZUK(g, "m", "cm", 100, r)) },
   ], more: "mcm" },
 /* S. 6 */
 { t: "Meter mit Komma",
   tip: { l: ["Meter vor dem Komma,", "Zentimeter nach dem Komma."], eq: "1 m 25 cm = 1,25 m" },
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", tables: [{ head: ["1 m", "10 cm", "1 cm", ""], ex: [], rows: [245, 108, 360, 75].map(STT) }] },
    { lv: 1, txt: "Schreibe mit Komma.", cols: 3, items: [[2, 35], [1, 90], [4, 5], [3, 50], [6, 12], [0, 80]].map(([g, r]) => ({ e: [`${g} m ${r} cm = [${g},${String(r).padStart(2, "0")}] m`] })) },
    { lv: 2, txt: "Wie viele cm?", cols: 3, items: [150, 225, 409, 310, 85, 120, 705, 199, 260].map(x => K2(`${Math.floor(x / 100)},${String(x % 100).padStart(2, "0")} m`, x, "cm")) },
   ], more: "mk" },
 /* S. 7 */
 { t: "Kilometer und Meter",
   tip: { l: ["1 km = 1000 m"], eq: "1 km 500 m = 1500 m = 1,500 km" },
   tasks: [
    { lv: 1, txt: "Ergänze.", cols: 3, items: [[1, 1000], [2, 2000], [3, 3000], [5, 5000], [10, 10000], ["½", 500]].map(([k, m]) => ({ e: [`${k} km = [${m}] m`] })) },
    { lv: 1, txt: "Wie viele Meter sind es?", cols: 2, items: [[1, 500], [2, 300], [4, 50], [3, 750]].map(([g, r]) => ZUK(g, "km", "m", 1000, r)) },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 2, items: [1500, 2300, 4050, 750].map(x => KOMMA(x, 0, "km", "m", 1000)) },
    { lv: 2, txt: "Ergänze bis 1 km.", cols: 2, items: [500, 800, 250, 950].map(m => ({ e: [`${m} m + [${1000 - m}] m = 1 km`] })) },
   ], more: "km" },
 /* S. 8 */
 { t: "Längen vergleichen",
   tip: { l: ["Zum Vergleichen wandle ich", "in die gleiche Einheit um."], eq: "2 m und 150 cm: 200 cm > 150 cm" },
   tasks: [
    { lv: 1, txt: "Setze ein: <, > oder =.", cols: 2, items: [["2 m", 200, "150 cm", 150], ["1 km", 1000, "1000 m", 1000], ["4 cm", 40, "50 mm", 50], ["300 cm", 300, "3 m", 300], ["1 km", 1000, "900 m", 900], ["6 cm", 60, "62 mm", 62], ["1,50 m", 150, "105 cm", 105], ["2,500 km", 2500, "2500 m", 2500]].map(x => CMP(...x)) },
    { lv: 2, txt: "Ordne. Beginne mit der kürzesten Länge.", cols: 1, items: [{ ord: ORD(["5 mm", "80 cm", "1 m", "300 m", "1 km"], 0, 5), lab: "Ordnen kurz" }] },
    { lv: 2, txt: "Weitsprung: Ali 3,15 m · Bea 2,98 m · Can 3,40 m. Wer springt am weitesten?", cols: 1, items: [{ e: ["Am weitesten springt:"], choice: { q: "", opts: ["Ali", "Bea", "Can"], ok: 2 }, small: true, lab: "Weitsprung" }] },
    { lv: 2, txt: "Ordne. Beginne mit der längsten Strecke.", cols: 1, items: [{ ord: ORD(["3 km", "2 km", "1500 m", "900 m"], 0, 4), lab: "Ordnen lang" }] },
   ] },
 /* S. 9 */
 { t: "Sachaufgaben mit Längen",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Mats fährt 2 km zur Schule und 2 km zurück.", "Wie viele km fährt Mats an einem Tag?", ["2 km + 2 km = [4] km"], "Mats fährt [4] km."),
      FLA("Ein Band ist 2 m lang. Lotta schneidet 80 cm ab.", "Wie lang ist das Band noch?", ["[200] cm − 80 cm = [120] cm"], "Das Band ist noch [120] cm lang.", "in cm rechnen"),
      FLA("Beim Staffellauf laufen 4 Kinder je 50 m.", "Wie lang ist die Staffel?", ["4 · 50 m = [200] m"], "Die Staffel ist [200] m lang.")] },
    { lv: 2, txt: "", cols: 1, items: [
      FLA("Ein Wanderweg ist 5 km lang. Familie Berg ist schon 3 km 500 m gegangen.", "Wie weit ist es noch?", ["[5000] m − [3500] m = [1500] m"], "Es sind noch [1500] m.", "in m rechnen"),
      FLA("Ein Regal ist 1 m 20 cm breit. Ein zweites Regal ist 80 cm breit.", "Wie breit sind beide Regale zusammen?", ["[120] cm + 80 cm = [200] cm"], "Sie sind [2] m breit.", "in cm rechnen")] },
   ] },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Miss die Strecke.", cols: 1, items: [MISS(5, 6)] },
    { lv: 1, txt: "Wandle um.", cols: 2, items: [{ e: ["3 m = [300] cm"] }, { e: ["2 km = [2000] m"] }, { e: ["5 cm = [50] mm"] }, { e: ["1 m 40 cm = [140] cm"] }] },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 2, items: [{ e: ["2 m 50 cm = [2,50] m"] }, { e: ["1 km 200 m = [1,200] km"] }] },
    { lv: 2, txt: "Setze ein: <, > oder =.", cols: 2, items: [CMP("1 m", 100, "90 cm", 90), CMP("500 m", 500, "1 km", 1000)] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [FLA("Ein Seil ist 3 m lang. Tim schneidet 1 m 50 cm ab.", "Wie lang ist das Seil noch?", ["[300] cm − [150] cm = [150] cm"], "Es ist noch [1,50] m lang.", "in cm rechnen")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich messe genau.", "Ich wandle Längen um.", "Ich schreibe Längen mit Komma."] },
   ] },
];

const MORE = {
  miss: { cols: 1, n: 1, gen: () => MISS(rnd(2, 11), rnd(1, 9)) },
  cmmm: { cols: 3, n: 3, gen: () => ZUS(rnd(11, 199), "cm", "mm", 10) },
  mcm: { cols: 3, n: 3, gen: () => Math.random() < .5 ? ZUS(rnd(101, 999), "m", "cm", 100) : ZUK(rnd(1, 9), "m", "cm", 100, rnd(1, 99)) },
  mk: { cols: 3, n: 3, gen: () => KOMMA(rnd(101, 999), 0, "m", "cm", 100) },
  km: { cols: 2, n: 2, gen: () => Math.random() < .5 ? ZUK(rnd(1, 9), "km", "m", 1000, rnd(1, 19) * 50) : KOMMA(rnd(1, 9) * 1000 + rnd(1, 19) * 50, 0, "km", "m", 1000) },
};
