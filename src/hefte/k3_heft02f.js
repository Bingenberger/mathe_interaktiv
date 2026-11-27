/* Klasse 3 · Heft 2 F · Zahlen bis 1000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft02F_Zahlen_bis_1000_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   ZEB(n) Hunderterplatten/Zehnerstangen/Einerwürfel · STH/STHL Stellentafel mit Plättchen · SKZ/SKZL Schnellschreibweise □ | • */
const HEFT = {
  id: "k3heft02f", nr: "2 F", klasse: 3, version: 1,
  title: "Zahlen bis 1000",
  sub: "Hunderter, Stellentafel, Zahlen legen und zeichnen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst die Hunderter, dann die Zehner, dann die Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Der Weg führt immer vom Material über das Bild und die Vorstellung zum Rechnen ohne Hilfe."],
    ["Aufbau", "Hunderter zählen → mit Hundertern rechnen (Analogie zum kleinen Einspluseins) → Material → Stellentafel → Schnellschreibweise → Zerlegen → Null als Platzhalter → Zahlwörter → Bündeln → Tausender."],
    ["Typische Hürden", "Zahlen werden nach Gehör falsch geschrieben (dreihundertvier → 3004): Stellentafel nutzen. · Die Null wird weggelassen (305 → 35): Plättchen legen, leere Spalte zeigen. · Einer und Zehner werden beim Sprechen vertauscht: Zahl erst zerlegen, dann sprechen."],
    ["Interaktive Umsetzung", "Stellentafel: In eine Spalte tippen legt ein Plättchen dazu, „−“ nimmt eins weg. Schnellschreibweise: mit „+ □“, „+ |“, „+ •“ zeichnen. Zahlwörter werden ohne Groß-/Kleinschreibung geprüft. „Zahl und Zahlwort verbinden“ wird angetippt."],
  ],
};
const hz = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
const HUN = (n, ex) => ({ zeb: ZEB(n), e: [ex ? `${n / 100} H = ${n}` : `[${n / 100}] H = [${n}]`], ex, lab: `Hunderter ${n}` });
const PAAR = (a, o, b) => ({ e: [E(a, o, b), E(100 * a, o, 100 * b)], small: true });
const TAF = (n, ex) => { const [H, Z, Ee] = hz(n); return { zeb: ZEB(n), e: [ex ? `H ${H} · Z ${Z} · E ${Ee} = ${n}` : `H [${H}] · Z [${Z}] · E [${Ee}] = [${n}]`], ex, lab: `Stellentafel ${n}` }; };
const LIES = (n, ex) => ({ skz: SKZ(n), e: [ex ? `= ${n}` : `= [${n}]`], ex, row: true, lab: `Schnellschreibweise ${n}` });
const ZEICH = n => ({ html: `<b style="font-size:20px">${n}</b>`, skz: SKZL(n), lab: `Zeichne ${n}` });
const HZE = (n, ex) => { const [H, Z, Ee] = hz(n); return { e: [ex ? `${H} H + ${Z} Z + ${Ee} E = ${H * 100} + ${Z * 10} + ${Ee} = ${n}` : `${H} H + ${Z} Z + ${Ee} E = [${H * 100}] + [${Z * 10}] + [${Ee}] = [${n}]`], ex, small: true }; };
const ZERL = n => { const [H, Z, Ee] = hz(n); return { e: [`${n} = [${H * 100}] + [${Z * 10}] + [${Ee}]`] }; };
const STELL = n => { const [H, Z, Ee] = hz(n); return { e: [`${n} = [${H}] H [${Z}] Z [${Ee}] E`] }; };
const PLL = (n, ex) => ({ sth: STH(n), e: [ex ? `= ${n}` : `= [${n}]`], ex, row: true, lab: `Plättchen ${n}` });
const PLM = n => ({ html: `<b style="font-size:20px">${n}</b>`, sth: STHL(n), lab: `Lege ${n}` });
const WORT = (w, n) => ({ e: [`${w}`, `[${n}]`], small: true, lab: w });
const WN = (n, w) => ({ e: [`${n} =`, `[${w}]`], small: true, lab: `Zahlwort ${n}` });
const VERB = (n, opts, ok) => ({ e: [String(n)], choice: { q: "", opts, ok, hint: "Lies das Zahlwort langsam. Erst die Hunderter." }, small: true, lab: `Zahlwort zu ${n}` });

const PAGES = [
 /* S. 2 */
 { t: "Hunderter zählen",
   tip: { l: ["10 Zehner sind 1 Hunderter."], vis: { zeb: ZEB(100) }, r: ["100 = einhundert"] },
   tasks: [
    { lv: 1, mat: true, txt: "Zähle die Hunderter.", cols: 2, items: [200, 400, 300, 600, 500, 800].map((n, i) => HUN(n, i === 0)) },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [{ e: ["100, 200, 300, [400], [500], [600]"] }, { e: ["500, 600, [700], [800], [900], [1000]"] }] },
    { lv: 1, txt: "Wie viele Hunderter?", cols: 4, items: [300, 700, 100, 900, 500, 200, 800, 1000].map(n => ({ e: [`${n} = [${n / 100}] H`] })) },
    { lv: 2, txt: "Zeichne so viele Hunderterplatten (□), wie du brauchst.", cols: 2, items: [ZEICH(300), ZEICH(600)] },
    { lv: 2, txt: "Zähle rückwärts.", cols: 1, items: [{ e: ["1000, 900, [800], [700], [600], [500]"] }] },
   ], more: "hund" },
 /* S. 3 */
 { t: "Mit Hundertern rechnen",
   tip: { l: ["3 H + 2 H = 5 H"], vis: { zeb: ZEB(300, 0, 0) }, eq: "300 + 200 = 500", r: ["Wie 3 + 2 = 5, nur mit Hundertern."] },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 2, items: [PAAR(1, "+", 2), PAAR(4, "+", 3), PAAR(2, "+", 5), PAAR(6, "+", 2)] },
    { lv: 1, txt: "", cols: 2, items: [PAAR(5, "-", 2), PAAR(7, "-", 4), PAAR(9, "-", 3), PAAR(8, "-", 6)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[300, "+", 400], [600, "+", 300], [900, "-", 500], [700, "-", 200], [200, "+", 800], [1000, "-", 400]].map(([a, o, b]) => ({ e: [E(a, o, b)] })) },
    { lv: 2, txt: "Wie viel ist es zusammen?", cols: 2, items: [[200, 300], [400, 400], [100, 500], [300, 300]].map(([a, b]) => ({ multi: [{ zeb: ZEB(a) }, { zeb: ZEB(b) }], ops: ["+"], e: [E(a, "+", b)], lab: `${a} + ${b}` })) },
    { lv: 2, txt: "Ergänze bis 1000.", cols: 3, items: [400, 700, 100, 900, 300, 600].map(a => ({ e: [`${a} + [${1000 - a}] = 1000`] })) },
   ], more: "hrech" },
 /* S. 4 */
 { t: "Zahlen in der Stellentafel",
   tip: { l: ["Ich zähle erst die Hunderter, dann die Zehner, dann die Einer."], vis: { zeb: ZEB(234) }, eq: "H 2 · Z 3 · E 4 = 234" },
   tasks: [
    { lv: 1, mat: true, txt: "Schreibe in die Stellentafel.", cols: 1, items: [132, 213, 321, 142, 304].map((n, i) => TAF(n, i === 0)) },
    { lv: 2, txt: "", cols: 2, items: [241, 120, 403, 115].map(n => TAF(n)) },
    { lv: 2, txt: "", cols: 2, items: [332, 211, 124, 230].map(n => TAF(n)) },
   ], more: "taf" },
 /* S. 5 */
 { t: "Zahlen zeichnen",
   tip: { l: ["□ = Hunderter, | = Zehner, • = Einer"], vis: { skz: SKZ(235) }, eq: "235", r: ["Ich zeichne schnell."] },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [123, 212, 131, 302, 220, 113].map((n, i) => LIES(n, i === 0)) },
    { lv: 1, txt: "Zeichne die Zahlen.", cols: 2, items: [122, 213, 301, 140].map(ZEICH) },
    { lv: 2, txt: "", cols: 2, items: [231, 105].map(ZEICH) },
    { lv: 2, txt: "Welche Zahl ist es?", cols: 2, items: [241, 150, 316, 207].map(n => LIES(n)) },
   ], more: "skz" },
 /* S. 6 */
 { t: "Zahlen zerlegen",
   tip: { l: ["3 H + 4 Z + 5 E"], eq: "300 + 40 + 5 = 345", r: ["Die Hunderter zuerst."] },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 1, items: [345, 216, 532, 461, 728, 153].map((n, i) => HZE(n, i === 0)) },
    { lv: 1, txt: "Zerlege.", cols: 2, items: [246, 371, 528, 693, 815, 159].map(ZERL) },
    { lv: 1, txt: "Schreibe H, Z und E.", cols: 2, items: [437, 862, 518, 294].map(STELL) },
    { lv: 2, txt: "Wie heißt die Zahl?", cols: 2, items: [[400, 20, 7], [800, 10, 3], [200, 90, 5], [600, 60, 6], [100, 0, 8], [700, 40, 0]].map(([a, b, c]) => ({ e: [`${a} + ${b} + ${c} = [${a + b + c}]`] })) },
    { lv: 3, txt: "Zerlege. Stellen mit 0 lässt du weg.", cols: 2, items: [{ e: ["357 = [3] H + [5] Z + [7] E"] }, { e: ["640 = [6] H + [4] Z"] }, { e: ["209 = [2] H + [9] E"] }, { e: ["911 = [9] H + [1] Z + [1] E"] }] },
   ], more: "zerl" },
 /* S. 7 */
 { t: "Zahlen mit Null",
   tip: { l: ["Die Null zeigt: An dieser Stelle ist nichts."], vis: { sth: STH(305) }, eq: "305", r: ["3 H, 0 Z, 5 E"] },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 3, items: [204, 310, 403, 120, 502, 230].map((n, i) => PLL(n, i === 0)) },
    { lv: 1, mat: true, txt: "Lege Plättchen.", cols: 3, items: [103, 240, 301].map(PLM) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [[4, 0, 7], [6, 0, 2], [9, 0, 1]].map(([a, , c]) => ({ e: [`${a} H ${c} E = [${a * 100 + c}]`] })) },
    { lv: 2, txt: "Welche Zahl ist es?", cols: 3, items: [140, 401, 330].map(n => PLL(n)) },
    { lv: 2, txt: "Schreibe die Zahl.", cols: 3, items: [[5, 3], [2, 8], [7, 1]].map(([a, b]) => ({ e: [`${a} H ${b} Z = [${a * 100 + b * 10}]`] })) },
   ], more: "null" },
 /* S. 8 */
 { t: "Zahlwörter",
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [["dreihundert", 300], ["zweihundertfünfzig", 250], ["vierhundertzwölf", 412], ["sechshundertsieben", 607], ["neunhundertneunundneunzig", 999], ["eintausend", 1000]].map(([w, n]) => WORT(w, n)) },
    { lv: 1, txt: "Welches Zahlwort passt? Tippe an.", cols: 2, items: [VERB(150, ["einhundertfünfzig", "fünfhundertdreißig"], 0), VERB(315, ["dreihundertfünfzig", "dreihundertfünfzehn"], 1), VERB(503, ["fünfhundertdrei", "fünfhundertdreißig"], 0), VERB(530, ["fünfhundertdrei", "fünfhundertdreißig"], 1)] },
    { lv: 1, txt: "Zerlege.", cols: 2, items: [{ e: ["468 = [4] H + [6] Z + [8] E"] }, { e: ["205 = [2] H + [5] E"] }] },
    { lv: 2, txt: "Schreibe die Zahl.", cols: 3, items: [["vierhundertzwanzig", 420], ["achthundertfünfzehn", 815], ["einhundertsechs", 106], ["siebenhundertdreiunddreißig", 733], ["zweihundertsechzig", 260], ["fünfhundertachtundvierzig", 548]].map(([w, n]) => WORT(w, n)) },
    { lv: 3, txt: "Schreibe das Zahlwort.", cols: 2, items: [WN(200, "zweihundert"), WN(340, "dreihundertvierzig"), WN(508, "fünfhundertacht"), WN(777, "siebenhundertsiebenundsiebzig")] },
   ], more: "wort" },
 /* S. 9 */
 { t: "Bündeln",
   tip: { l: ["10 Einer sind 1 Zehner.", "10 Zehner sind 1 Hunderter."], vis: { zeb: ZEB(12) }, eq: "12 E = 1 Z 2 E", r: ["Ich bündle immer 10."] },
   tasks: [
    { lv: 1, txt: "Bündle die Einer.", cols: 3, items: [12, 15, 17, 11, 19, 14].map((n, i) => ({ e: [i ? `${n} E = [1] Z [${n - 10}] E` : `${n} E = 1 Z ${n - 10} E`], ex: i === 0 })) },
    { lv: 1, txt: "Bündle die Zehner.", cols: 3, items: [13, 16, 10, 18, 12, 15].map(n => ({ e: [`${n} Z = [1] H [${n - 10}] Z`] })) },
    { lv: 2, txt: "Bündle. Wie viele sind es?", cols: 1, items: [{ e: ["1 H 12 Z 3 E = [223]"] }, { e: ["2 H 4 Z 11 E = [251]"] }] },
    { lv: 2, txt: "", cols: 3, items: [{ e: ["20 E = [2] Z"] }, { e: ["30 Z = [3] H"] }, { e: ["14 E = [1] Z [4] E"] }, { e: ["10 Z = [1] H"] }, { e: ["11 E = [1] Z [1] E"] }, { e: ["17 Z = [1] H [7] Z"] }] },
    { lv: 3, txt: "Bündle. Wie viele sind es?", cols: 2, items: [{ e: ["0 H 11 Z 4 E = [114]"] }, { e: ["1 H 3 Z 15 E = [145]"] }] },
   ], more: "bund" },
 /* S. 10 */
 { t: "Der Tausender",
   tip: { l: ["10 Hunderter sind 1 Tausender."], eq: "1000 = eintausend", r: ["T heißt Tausender."] },
   tasks: [
    { lv: 1, txt: "Zähle bis 1000.", cols: 1, items: [{ e: ["700, 800, [900], [1000]"] }, { e: ["970, 980, [990], [1000]"] }, { e: ["996, 997, [998], [999], [1000]"] }] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[999, "+", 1], [990, "+", 10], [900, "+", 100], [1000, "-", 1], [1000, "-", 10], [1000, "-", 100]].map(([a, o, b]) => ({ e: [E(a, o, b)] })) },
    { lv: 1, mat: true, txt: "Lege in der Stellentafel.", cols: 3, items: [1000, 999, 100].map(n => ({ html: `<b style="font-size:20px">${n}</b>`, sth: STHL(n, "THZE"), lab: `Lege ${n}` })) },
    { lv: 2, txt: "Wie viel fehlt bis 1000?", cols: 3, items: [900, 600, 990, 800, 999, 500].map(a => ({ e: [`${a} + [${1000 - a}] = 1000`] })) },
    { lv: 2, txt: "Schreibe als Zahl.", cols: 4, items: [10, 7, 9, 5, 3, 8, 1, 6].map(n => ({ e: [`${n} H = [${n * 100}]`] })) },
    { lv: 3, txt: "Wie viele Hunderter und Zehner hat 1000?", cols: 1, items: [{ e: ["1000 = [10] H = [100] Z"] }] },
   ], more: "taus" },
 /* S. 11 */
 { t: "Plättchen legen",
   tip: { l: ["Ich lege 3 Plättchen. Wo liegen sie?"], vis: { sth: STH(111) }, eq: "111", r: ["Jede Stelle bekommt 1 Plättchen."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege Plättchen.", cols: 3, items: [210, 120, 300].map(PLM) },
    { lv: 1, txt: "Hier fällt etwas auf! Welche Zahl ist es?", cols: 3, items: [112, 121, 211].map(n => PLL(n)) },
    { lv: 3, txt: "Lege 2 Plättchen. Finde alle 6 Zahlen.", cols: 1, items: [{ e: [ANY(["200", "110", "101", "20", "11", "2"]).join("  ")] }] },
    { lv: 2, txt: "Welche Zahl ist es?", cols: 3, items: [230, 302, 23, 410, 104, 140].map(n => PLL(n)) },
   ], more: "null" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [{ e: [E(400, "+", 300)] }, { e: [E(800, "-", 500)] }] },
    { lv: 1, txt: "Schreibe in die Stellentafel.", cols: 1, items: [TAF(243)] },
    { lv: 1, txt: "Rechne und zerlege.", cols: 1, items: [{ e: ["5 H + 2 Z + 7 E = [527]"] }, ZERL(381)] },
    { lv: 1, txt: "Welche Zahl ist es?", cols: 1, items: [LIES(214)] },
    { lv: 1, txt: "Welche Zahl ist es? Lege dann 120.", cols: 2, items: [PLL(304), PLM(120)] },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 2, items: [WORT("vierhundertfünfzig", 450), WORT("siebenhundertzwei", 702)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zähle Hunderter.", "Ich schreibe Zahlen in die Stellentafel.", "Ich zerlege Zahlen.", "Ich lese und zeichne Zahlen."] },
   ] },
];

const R3 = () => rnd(1, 9) * 100 + rnd(0, 9) * 10 + rnd(0, 9);
const MORE = {
  hund: { cols: 3, gen: () => { const n = rnd(1, 9) * 100; return { e: [`${n} = [${n / 100}] H`] }; } },
  hrech: { cols: 2, n: 2, gen: () => { const a = rnd(1, 8), b = rnd(1, 9 - a); return Math.random() < .5 ? PAAR(a, "+", b) : PAAR(a + b, "-", b); } },
  taf: { cols: 2, n: 2, gen: () => TAF(rnd(1, 3) * 100 + rnd(0, 5) * 10 + rnd(0, 5)) },
  skz: { cols: 2, n: 2, gen: () => Math.random() < .5 ? LIES(rnd(1, 4) * 100 + rnd(0, 4) * 10 + rnd(0, 6)) : ZEICH(rnd(1, 4) * 100 + rnd(0, 4) * 10 + rnd(0, 6)) },
  zerl: { cols: 2, n: 2, gen: () => ZERL(R3()) },
  null: { cols: 3, n: 3, gen: () => Math.random() < .5 ? PLL(rnd(1, 9) * 100 + rnd(0, 4)) : PLL(rnd(1, 9) * 100 + rnd(1, 4) * 10) },
  wort: { cols: 2, n: 2, gen: () => pick([WORT("sechshundert", 600), WORT("dreihundertzwanzig", 320), WORT("vierhundertfünf", 405), WORT("achthundertachtzig", 880), WORT("einhundertneunzehn", 119)]) },
  bund: { cols: 3, gen: () => { const n = rnd(11, 19); return { e: [`${n} E = [1] Z [${n - 10}] E`] }; } },
  taus: { cols: 3, gen: () => { const a = pick([10, 100]) * rnd(1, 9); return { e: [`${1000 - a} + [${a}] = 1000`] }; } },
};
