/* Heft 2 F · Zehnerzahlen und Bündeln (Förderheft, lila Eule)
   Quelle: Mathe2_Heft02F_Zehnerzahlen_und_Buendeln.pdf (+ Lösungsheft)
   Seite i in PAGES = Seite i+2 im Papierheft (Seite 1 ist das Deckblatt).

   Bausteine:  [x] = Lücke mit Lösung x (Zahl oder Wort)
     str: Zehnerstreifen  (STR n | STRA a,b = dazulegen | STRX n,x = durchstreichen)
     bnd: Kugeln selbst bündeln (BND n, seed)
     jar: Gläser zu je 10 (JAR z, e)       ze: Stellenwerttafel Z|E + Zahl (ZE z, e)
     reihe: Zahlenreihe in Kästchen         tables: Tabellen
     lv: 1 = Kreis (Grundaufgabe), 2 = Quadrat (Zusammenhänge), 3 = Haus (Knobeln) */
const HEFT = {
  id: "heft2f", nr: "2 F", version: 1,
  title: "Zehnerzahlen und Bündeln",
  sub: "Zehner bündeln, Zehnerzahlen kennen und damit rechnen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Nimm das Material (Knopf unten rechts) und lege die Aufgabe mit Zehnern.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Der Weg führt vom Material über das Bild und die Vorstellung zum Rechnen ohne Hilfe. Material bleibt jederzeit erlaubt (Knopf „Material“: Zehner und Einer legen, bündeln, entbündeln)."],
    ["Aufbau", "Bündeln bis 20 → Zehnerzahlen bis 50 und bis 100 (mit Fünferstruktur) → Zahlwörter → 10 mehr/weniger → Rechnen mit Zehnerzahlen über die kleine Aufgabe → Ergänzen bis 100 über die Zehnerfreunde → Gläser → selbst bündeln."],
    ["Typische Hürden", "Beim Bündeln werden Kugeln doppelt oder gar nicht gezählt: Im interaktiven Heft bekommt jede angetippte Kugel einen Zählpunkt (1–10), nach 10 wird automatisch eingekreist. · Zehnerzahlen werden als Einer gelesen (3 Streifen = 3): immer „3 Zehner = 30“ sprechen lassen; beim Antippen der Streifen erscheint 10, 20, 30. · „Zwanzig“ und „dreißig“ folgen nicht dem Muster: gezielt üben (Fehleingaben auf Seite 4 prüfen)."],
    ["Interaktive Umsetzung", "Kugeln bündeln (S. 1, 13, 14): Kugeln nacheinander antippen. Streifen (S. 2, 3, 6, 8): antippen zum Mitzählen, Dazulegen oder Durchstreichen. Gläser (S. 11–15): Gläser und Kugeln antippen, das Heft zählt mit (10, 20, 21 …). Zahlwörter werden ohne Groß-/Kleinschreibung geprüft, „ss“ statt „ß“ gilt als richtig."],
  ],
};

const PAGES = [
 /* S. 2 */
 { t: "Zehner bündeln", foot: "Erst mit echten Kugeln, Steckwürfeln oder Plättchen bündeln, dann auf dem Blatt.",
   tip: { l: ["Ich kreise 10 Kugeln ein. Das ist ein Zehner."], vis: { bnd: BND(14, 2014) }, eq: "1 Z + 4 E = 14", r: ["Dann bleiben 4 Einer übrig."] },
   tasks: [
    { lv: 1, txt: "Kreise 10 Kugeln ein: Tippe 10 Kugeln nacheinander an. Schreibe dann auf.", cols: 2,
      items: [16, 12, 18, 15, 19, 13].map((n, i) => ({ bnd: BND(n, 2100 + i), e: [`1 Z + [${n - 10}] E = [${n}]`], lab: `${n} Kugeln` })) },
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 1, items: [{ jar: JAR(4, 2), ze: ZE(4, 2), row: true, lab: "4 Gläser und 2 Kugeln" }] },
   ], more: "b20" },
 /* S. 3 */
 { t: "Zehnerzahlen bis 50", foot: "Gegebenenfalls Zehnerstreifen legen.",
   tip: { l: ["Ein Streifen hat 10 Punkte.", "3 Streifen sind 3 Zehner."], vis: { str: STR(3) }, eq: "3 Z = 30", r: ["Ich zähle die Streifen: 10, 20, 30."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Zehner? Welche Zahl? Tippe die Streifen an und zähle mit.", cols: 3,
      items: [3, 1, 4, 2, 5, 3].map((n, i) => ({ str: STR(n), e: [`[${n}] Z = [${10 * n}]`], ex: i === 0, lab: `${n} Streifen` })) },
    { lv: 1, txt: "Zähle in Zehnerschritten.", cols: 1, items: [{ reihe: ["10", "20", "[30]", "[40]", "[50]"], lab: "Zehnerschritte" }] },
    { lv: 1, txt: "", cols: 3, items: ["2 Z = [20]", "5 Z = [50]", "1 Z = [10]", "40 = [4] Z", "30 = [3] Z", "50 = [5] Z"].map(s => ({ e: [s] })) },
    { lv: 1, txt: "Wie viele Zehner? Welche Zahl?", cols: 3, items: [4, 5, 6].map(n => ({ str: STR(n), e: [`[${n}] Z = [${10 * n}]`], lab: `${n} Streifen` })) },
   ], more: "s50" },
 /* S. 4 */
 { t: "Zehnerzahlen bis 100",
   tip: { l: ["5 Streifen und 2 Streifen."], vis: { str: STR(7) }, eq: "7 Z = 70", r: ["Auch bei Zehnern hilft die 5!"] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Zehner? Welche Zahl?", cols: 3,
      items: [6, 8, 10, 7, 9, 6].map(n => ({ str: STR(n), e: [`[${n}] Z = [${10 * n}]`], lab: `${n} Streifen` })) },
    { lv: 1, txt: "Zähle in Zehnerschritten.", cols: 1, items: [{ reihe: range(1, 10).map(k => [1, 2, 5].includes(k) ? String(10 * k) : `[${10 * k}]`), lab: "Zehnerschritte" }] },
    { lv: 2, txt: "Zähle rückwärts.", cols: 1, items: [{ reihe: range(1, 10).map(k => 110 - 10 * k).map((v, i) => i < 2 ? String(v) : `[${v}]`), lab: "Rückwärts" }] },
   ], more: "s100" },
 /* S. 5 */
 { t: "Zahlwörter",
   tip: { l: ["Die Zehnerzahlen enden fast alle auf -zig."], eq: "<span>40 vier<b>zig</b></span><span>60 sech<b>zig</b></span>", r: ["Ausnahmen: zehn, zwanzig, dreißig, hundert."] },
   tasks: [
    { lv: 1, txt: "Lies und schreibe die Zahl.", cols: 2,
      items: [["dreißig", 30], ["siebzig", 70], ["fünfzig", 50], ["zwanzig", 20], ["neunzig", 90], ["sechzig", 60], ["hundert", 100], ["vierzig", 40]].map(([w, n]) => ({ e: [`${w} [${n}]`] })) },
    { lv: 1, txt: "Schreibe das Zahlwort.", cols: 2,
      items: [40, 80, 10, 50, 70, 30, 90, 20].map(n => ({ e: [`${n} [${numberWord(n)}]`] })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 2,
      items: [22, 90, 24, 25, 50, 94].map(n => ({ e: [`${numberWord(n)} [${n}]`] })) },
   ], more: "words" },
 /* S. 6 */
 { t: "10 mehr, 10 weniger",
   tip: { l: ["Ein Streifen mehr: 10 mehr."], vis: { str: STR(5, "ggggu") }, eq: "40 → 50", r: ["Ein Streifen weniger: 10 weniger."] },
   tasks: [
    { lv: 1, mat: true, txt: "10 weniger, 10 mehr",
      tables: [
        { head: ["10 weniger", "Zahl", "10 mehr"], ex: [0], rows: [40, 70, 20, 50].map(n => [`[${n - 10}]`, String(n), `[${n + 10}]`]) },
        { head: ["10 weniger", "Zahl", "10 mehr"], ex: [], rows: [80, 30, 60, 90].map(n => [`[${n - 10}]`, String(n), `[${n + 10}]`]) },
      ] },
    { lv: 1, txt: "", cols: 2, items: [[10, "mehr", 30], [10, "weniger", 30], [10, "mehr", 90], [10, "weniger", 60], [20, "mehr", 40], [20, "weniger", 80]]
      .map(([d, w, n]) => ({ e: [`${d} ${w} als ${n} ist [${w === "mehr" ? n + d : n - d}]`], small: true })) },
    { lv: 2, txt: "Welche Zahlen fehlen?", cols: 1, items: [
      { reihe: ["20", "[30]", "[40]", "50", "[60]", "[70]"], lab: "Vorwärts" },
      { reihe: ["90", "[80]", "70", "[60]", "[50]", "[40]"], lab: "Rückwärts" } ] },
    { lv: 1, txt: "10 mehr, 10 weniger", cols: 2, items: [[30, "mehr"], [60, "weniger"], [50, "mehr"], [80, "weniger"], [40, "mehr"], [20, "weniger"]]
      .map(([n, w]) => ({ e: [`10 ${w} als ${n} ist [${w === "mehr" ? n + 10 : n - 10}]`], small: true })) },
   ], more: "mw" },
 /* S. 7 */
 { t: "Zehnerzahlen addieren",
   tip: { l: ["2 Zehner und 3 Zehner sind 5 Zehner."], vis: { str: STR(5, "gguuu") }, eq: "<span>2 + 3 = 5</span><span>20 + 30 = 50</span>", r: ["Die kleine Aufgabe hilft!"] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege und rechne. Tippe die leeren Reihen an und lege die Streifen dazu.", cols: 3,
      items: [[2, 3], [4, 1], [3, 3], [1, 5], [2, 4], [5, 2]].map(([a, b], i) => ({ str: STRA(a, b), e: KZ(a, "+", b), ex: i === 0 })) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[4, 1], [2, 8], [1, 2]].map(([a, b]) => ({ e: KZ(a, "+", b) })) },
    { lv: 2, txt: "Übe weiter.", cols: 3, items: [[80, 10], [50, 40], [50, 50], [20, 10], [70, 30], [10, 80]].map(([a, b]) => ({ e: [E(a, "+", b)] })) },
   ], more: "plusZ" },
 /* S. 8 */
 { t: "Zehnerzahlen addieren",
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[3, 4], [5, 3], [2, 6], [4, 4], [6, 3], [1, 7], [5, 5], [7, 2], [4, 6]].map(([a, b]) => ({ e: KZ(a, "+", b) })) },
    { lv: 2, txt: "", cols: 3, items: [[30, 20], [10, 60], [40, 50], [70, 10], [20, 20], [60, 30]].map(([a, b]) => ({ e: [E(a, "+", b)] })) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[4, 1], [1, 9], [8, 1]].map(([a, b]) => ({ e: KZ(a, "+", b) })) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: [[10, 20], [50, 30], [40, 20], [30, 20], [30, 10], [50, 50]].map(([a, b]) => ({ e: [E(a, "+", b)] })) },
    { lv: 2, txt: "Ergänze.", cols: 3, items: [E(40, "+", 60, "ar"), E(80, "+", 20, "br"), E(10, "+", 70, "ar"), E(30, "+", 10, "br"), E(60, "+", 40, "ar"), E(70, "+", 10, "br")].map(s => ({ e: [s] })) },
   ], more: "plusZ" },
 /* S. 9 */
 { t: "Zehnerzahlen subtrahieren",
   tip: { l: ["6 Zehner minus 2 Zehner …"], vis: { str: STR(6, "ggggxx") }, eq: "<span>6 − 2 = 4</span><span>60 − 20 = 40</span>", r: ["… sind 4 Zehner."] },
   tasks: [
    { lv: 1, mat: true, txt: "Streiche durch und rechne. Tippe die Streifen an, die weggehen. Streiche von unten durch.", cols: 3,
      items: [[6, 2], [5, 3], [7, 4], [4, 1], [8, 5], [9, 3]].map(([a, b], i) => ({ str: STRX(a, b), e: KZ(a, "-", b), ex: i === 0 })) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[7, 4], [5, 2], [8, 1]].map(([a, b]) => ({ e: KZ(a, "-", b) })) },
   ], more: "minusZ" },
 /* S. 10 */
 { t: "Zehnerzahlen subtrahieren",
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[7, 3], [9, 4], [6, 5], [8, 2], [5, 4], [10, 3], [9, 7], [8, 6], [10, 5]].map(([a, b]) => ({ e: KZ(a, "-", b) })) },
    { lv: 2, txt: "", cols: 3, items: [[80, 30], [50, 20], [90, 60], [70, 70], [40, 10], [100, 40]].map(([a, b]) => ({ e: [E(a, "-", b)] })) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[8, 4], [10, 8], [8, 3]].map(([a, b]) => ({ e: KZ(a, "-", b) })) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: [[90, 20], [60, 20], [70, 10], [60, 50], [40, 20], [80, 40]].map(([a, b]) => ({ e: [E(a, "-", b)] })) },
    { lv: 2, txt: "Ergänze.", cols: 3, items: [E(70, "-", 40, "ar"), E(30, "-", 10, "br"), E(90, "-", 70, "ar"), E(100, "-", 60, "br"), E(40, "-", 20, "ar"), E(30, "-", 20, "br")].map(s => ({ e: [s] })) },
   ], more: "minusZ" },
 /* S. 11 */
 { t: "Ergänzen bis 100",
   tip: { l: ["7 und 3 sind Zehnerfreunde.", "Also: 70 und 30 ergeben 100."], vis: { str: STR(10, "ggggggguuu") }, eq: "70 + 30 = 100" },
   tasks: [
    { lv: 1, txt: "Die Zehnerfreunde helfen.", cols: 3, items: [7, 4, 9, 2, 6, 8].map(a => ({ e: [E(a, "+", 10 - a, "ar"), E(10 * a, "+", 100 - 10 * a, "ar")] })) },
    { lv: 2, txt: "", cols: 3, items: [30, 50, 10, 60, 80, 20].map(a => ({ e: [E(a, "+", 100 - a, "ar")] })) },
    { lv: 1, txt: "Ergänze bis 100.", cols: 3, items: [70, 20, 50, 30, 80, 90].map(a => ({ e: [E(a, "+", 100 - a, "ar")] })) },
    { lv: 2, txt: "", cols: 3, items: [55, 45, 95, 65, 15, 35].map(a => ({ e: [E(a, "+", 100 - a, "ar")] })), hint: "Tipp: Erst bis zum nächsten Zehner, dann bis 100. Zum Beispiel 55 + 5 = 60, 60 + 40 = 100." },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[8, 2], [5, 3], [5, 4]].map(([a, b]) => ({ e: KZ(a, "+", b) })) },
   ], more: "e100" },
 /* S. 12 */
 { t: "Bündeln: Gläser",
   tip: { l: ["In jedem Glas sind 10 Kugeln."], vis: { jar: { z: 2, e: 4, quiet: true } }, eq: `${zeStatic(2, 4)}<span style="font-size:26px">24</span>`, r: ["2 Gläser und 4 Kugeln: 24"] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Kugeln sind es? Tippe die Gläser und Kugeln an und zähle mit.", cols: 2,
      items: [[2, 4], [1, 6], [3, 2], [4, 5], [2, 8], [3, 7]].map(([z, e], i) => ({ jar: JAR(z, e), ze: ZE(z, e), row: true, ex: i === 0, lab: `${z} Gläser und ${e} Kugeln` })) },
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 2, items: [{ jar: JAR(4, 7), ze: ZE(4, 7), row: true, lab: "4 Gläser und 7 Kugeln" }] },
   ], more: "jar" },
 /* S. 13 */
 { t: "Bündeln: Gläser",
   tasks: [
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 2,
      items: [[5, 3], [6, 1], [5, 7], [7, 4], [6, 9]].map(([z, e]) => ({ jar: JAR(z, e), ze: ZE(z, e), row: true, lab: `${z} Gläser und ${e} Kugeln` })) },
    { lv: 2, txt: "Stell es dir vor.", cols: 2,
      items: [["3 Gläser und 5 Kugeln:", 35], ["6 Gläser und 2 Kugeln:", 62], ["4 Gläser und keine Kugel:", 40], ["8 Gläser und 8 Kugeln:", 88]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 2, items: [{ jar: JAR(5, 7), ze: ZE(5, 7), row: true, lab: "5 Gläser und 7 Kugeln" }] },
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 2, items: [{ jar: JAR(4, 3), ze: ZE(4, 3), row: true, lab: "4 Gläser und 3 Kugeln" }] },
   ], more: "jar" },
 /* S. 14 */
 { t: "Selbst bündeln", foot: "Gezählte Kugeln abhaken lassen, damit keine doppelt gezählt wird. Im interaktiven Heft bekommt jede angetippte Kugel einen Zählpunkt.",
   tip: { l: ["Ich kreise immer 10 ein.", "Ich mache einen Punkt an jede Kugel, die ich zähle."], vis: { bnd: BND(23, 2314) }, eq: `${zeStatic(2, 3)}<span style="font-size:26px">23</span>` },
   tasks: [
    { lv: 1, txt: "Kreise immer 10 ein. Schreibe die Zahl.", cols: 1, items: [{ bnd: BND(26, 2401), ze: ZE(2, 6), row: true, lab: "26 Kugeln" }] },
    { lv: 1, txt: "", cols: 1, items: [{ bnd: BND(32, 2402), ze: ZE(3, 2), row: true, lab: "32 Kugeln" }] },
    { lv: 1, txt: "", cols: 1, items: [{ bnd: BND(28, 2403), ze: ZE(2, 8), row: true, lab: "28 Kugeln" }] },
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 2, items: [{ jar: JAR(3, 8), ze: ZE(3, 8), row: true, lab: "3 Gläser und 8 Kugeln" }] },
   ], more: "b50" },
 /* S. 15 */
 { t: "Selbst bündeln",
   tasks: [
    { lv: 2, txt: "Kreise immer 10 ein. Schreibe die Zahl.", cols: 1, items: [{ bnd: BND(35, 2501), ze: ZE(3, 5), row: true, lab: "35 Kugeln" }] },
    { lv: 2, txt: "", cols: 1, items: [{ bnd: BND(41, 2502), ze: ZE(4, 1), row: true, lab: "41 Kugeln" }] },
    { lv: 2, txt: "", cols: 1, items: [{ bnd: BND(37, 2503), ze: ZE(3, 7), row: true, lab: "37 Kugeln" }] },
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 2, items: [{ jar: JAR(5, 8), ze: ZE(5, 8), row: true, lab: "5 Gläser und 8 Kugeln" }] },
   ], more: "b50" },
 /* S. 16 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele Zehner? Welche Zahl?", cols: 3, items: [4, 7].map(n => ({ str: STR(n), e: [`[${n}] Z = [${10 * n}]`], lab: `${n} Streifen` })) },
    { lv: 1, txt: "", cols: 2, items: [E(30, "+", 40), E(80, "-", 20), E(60, "+", 40, "ar"), E(50, "-", 50)].map(s => ({ e: [s] })) },
    { lv: 1, txt: "Wie viele Kugeln sind es?", cols: 2, items: [{ jar: JAR(3, 6), ze: ZE(3, 6), row: true, lab: "3 Gläser und 6 Kugeln" }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich bündle immer 10.", "Ich kenne die Zehnerzahlen und ihre Zahlwörter.", "Ich rechne mit Zehnerzahlen: 3 + 4 = 7, also 30 + 40 = 70.", "Ich ergänze Zehnerzahlen bis 100."] },
   ] },
];

/* Zusatzübungen („Mehr üben“): erzeugen neue Aufgaben passend zur Seite */
const MORE = {
  b20: { cols: 2, n: 2, gen: () => { const n = rnd(11, 19); return { bnd: BND(n, rnd(1, 1e6)), e: [`1 Z + [${n - 10}] E = [${n}]`] }; } },
  s50: { cols: 3, gen: () => { const n = rnd(1, 5); return { str: STR(n), e: [`[${n}] Z = [${10 * n}]`] }; } },
  s100: { cols: 3, gen: () => { const n = rnd(1, 10); return Math.random() < .5 ? { str: STR(n), e: [`[${n}] Z = [${10 * n}]`] } : { e: [pick([`${n} Z = [${10 * n}]`, `${10 * n} = [${n}] Z`])] }; } },
  words: { cols: 2, gen: () => { if (Math.random() < .5) { const n = 10 * rnd(1, 10); return { e: [`${n} [${numberWord(n)}]`] }; } const n = rnd(21, 99); return { e: [`${numberWord(n)} [${n}]`] }; } },
  mw: { cols: 2, gen: () => { const n = 10 * rnd(2, 9), m = Math.random() < .5; return { e: [`10 ${m ? "mehr" : "weniger"} als ${n} ist [${m ? n + 10 : n - 10}]`], small: true }; } },
  plusZ: { cols: 3, gen: () => { const a = rnd(1, 8), b = rnd(1, 10 - a); return Math.random() < .5 ? KZ(a, "+", b) : [E(10 * a, "+", 10 * b)]; } },
  minusZ: { cols: 3, gen: () => { const a = rnd(2, 10), b = rnd(1, a); return Math.random() < .5 ? KZ(a, "-", b) : [E(10 * a, "-", 10 * b)]; } },
  e100: { cols: 3, gen: () => { const a = Math.random() < .7 ? 10 * rnd(1, 9) : 10 * rnd(1, 9) + 5; return [E(a, "+", 100 - a, "ar")]; } },
  jar: { cols: 2, n: 4, gen: () => { const z = rnd(1, 7), e = rnd(0, 9); return { jar: JAR(z, e), ze: ZE(z, e), row: true }; } },
  b50: { cols: 1, n: 1, gen: () => { const n = rnd(21, 45); return { bnd: BND(n, rnd(1, 1e6)), ze: ZE(Math.floor(n / 10), n % 10), row: true }; } },
};
