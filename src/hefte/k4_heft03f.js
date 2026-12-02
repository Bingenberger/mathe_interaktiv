/* Klasse 4 · Heft 3 F · Zahlen bis 10 000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft03F_Zahlen_bis_10_000.pdf (+ Lösung). Seite i = Papierseite i+2.
   STH(n, "THZE") Plättchen in der Stellentafel zeigen · STHL(n, "THZE") selbst legen */
const HEFT = {
  id: "k4heft03f", nr: "3 F", klasse: 4, version: 1,
  title: "Zahlen bis 10 000",
  sub: "Tausender bündeln, Stellentafel, zerlegen und zusammensetzen · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Lies eine Zahl in der Stellentafel von links nach rechts: erst die Tausender, dann die Hunderter, Zehner und Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Bündeln (10 H = 1 T) → mit Tausendern rechnen → Zahlen in die Stellentafel → Plättchen lesen und legen → zerlegen und zusammensetzen → Nullen → Zahlwörter."],
    ["Typische Hürden", "Bei Nullen schreiben Kinder die Ziffern oft nebeneinander (2000 + 400 + 6 = 246): Die Stellentafel macht die leere Stelle sichtbar. · Beim Sprechen werden Zehner und Einer vertauscht („achtundzwanzig“ → 82): die Zahl erst laut lesen, dann Stelle für Stelle schreiben."],
    ["Interaktive Umsetzung", "Plättchen werden durch Antippen der Spalte gelegt („−“ nimmt eins weg). Zahlen und Stellenwerte eintippen; die Zahlwörter werden durch Antippen zugeordnet."],
  ],
};
const th = n => [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const TT = (a, o, b) => ({ e: [`${a} T ${o === "+" ? "+" : "−"} ${b} T = [${o === "+" ? a + b : a - b}] T`, `${a * 1000} ${o === "+" ? "+" : "−"} ${b * 1000} = [${(o === "+" ? a + b : a - b) * 1000}]`], small: true, lab: `${a} T ${o} ${b} T` });
const TAF = n => { const [T, H, Z, Ee] = th(n); return { sth: STH(n, "THZE"), e: [`T [${T}] · H [${H}] · Z [${Z}] · E [${Ee}] = [${n}]`], small: true, lab: `Stellentafel ${n}` }; };
const PLL = n => ({ sth: STH(n, "THZE"), e: [`= [${n}]`], row: true, lab: `Plättchen ${n}` });
const PLM = n => ({ html: `<b style="font-size:20px">${n}</b>`, sth: STHL(n, "THZE"), lab: `Lege ${n}` });
const ZW = n => { const [T, H, Z, Ee] = th(n); return { e: [`${n} = [${T}] T + [${H}] H + [${Z}] Z + [${Ee}] E`, `${n} = [${T * 1000}] + [${H * 100}] + [${Z * 10}] + [${Ee}]`], small: true, lab: `Zerlegen ${n}` }; };
const ZERL = n => { const [T, H, Z, Ee] = th(n); return { e: [`${n} = [${T * 1000}] + [${H * 100}] + [${Z * 10}] + [${Ee}]`] }; };
const ZERL0 = n => { const p = th(n).map((d, i) => d * [1000, 100, 10, 1][i]).filter(x => x); return { e: [`${n} = ${p.map(x => `[${x}]`).join(" + ")}`] }; };
const ZUS = parts => { const n = parts.reduce((a, b) => a + b, 0); return { e: [`${parts.join(" + ")} = [${n}]`] }; };
const ZUST = n => { const [T, H, Z, Ee] = th(n); return { e: [`${T} T + ${H} H + ${Z} Z + ${Ee} E = [${n}]`] }; };
const WORT = (w, n) => ({ e: [w, `= [${n}]`], small: true, lab: w });
const VERB = (n, opts, ok) => ({ e: [String(n)], choice: { q: "", opts, ok, hint: "Lies das Zahlwort langsam. Erst die Tausender." }, small: true, lab: `Zahlwort zu ${n}` });
const R4 = () => rnd(1, 9) * 1000 + rnd(0, 9) * 100 + rnd(0, 9) * 10 + rnd(0, 9);

const PAGES = [
 /* S. 2 */
 { t: "Tausender bündeln",
   tip: { l: ["10 Hunderter sind 1 Tausender."], eq: "10 H = 1 T = 1000" },
   tasks: [
    { lv: 1, txt: "Zähle in Hunderterschritten bis 1000.", cols: 1, items: [{ e: ["100, 200, 300, [400], [500], [600], [700], [800], [900], [1000]"] }] },
    { lv: 1, txt: "Wie viele Hunderter?", cols: 3, items: [1000, 2000, 3000, 5000, 4000, 8000].map(n => ({ e: [`${n} = [${n / 100}] H`] })) },
    { lv: 1, txt: "Wie viel ist das?", cols: 3, items: [10, 20, 30, 60, 70, 90].map(h => ({ e: [`${h} H = [${h * 100}]`] })) },
    { lv: 1, txt: "Wie viele Tausender?", cols: 3, items: [1, 3, 5, 2, 4, 6].map(t => ({ e: [`${t} T = [${t * 1000}]`] })) },
    { lv: 2, txt: "Zähle in Tausenderschritten.", cols: 1, items: [{ e: ["1000, 2000, 3000, [4000], [5000], [6000], [7000], [8000], [9000], [10000]"] }] },
   ] },
 /* S. 3 */
 { t: "Mit Tausendern rechnen",
   tip: { l: ["3 T + 2 T = 5 T,", "also 3000 + 2000 = 5000."] },
   tasks: [
    { lv: 1, txt: "Plus mit Tausendern.", cols: 2, items: [[3, 2], [1, 4], [4, 4], [2, 6], [5, 3], [7, 2]].map(([a, b]) => TT(a, "+", b)) },
    { lv: 1, txt: "Minus mit Tausendern.", cols: 2, items: [[5, 2], [8, 3], [6, 4], [9, 5], [7, 7], [10, 4]].map(([a, b]) => TT(a, "-", b)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[2000, "+", 5000], [6000, "-", 3000], [4000, "+", 5000], [9000, "-", 6000], [1000, "+", 8000], [10000, "-", 3000]]) },
    { lv: 2, txt: "Ergänze bis 10 000.", cols: 3, items: [6000, 3000, 8000, 1000, 4000, 7000].map(a => ({ e: [`${a} + [${10000 - a}] = 10000`] })) },
    { lv: 2, txt: "", cols: 3, items: L([[3000, "+", 3000], [7000, "-", 2000], [5000, "+", 4000], [8000, "-", 8000], [2000, "+", 7000], [9000, "-", 1000]]) },
   ], more: "tt" },
 /* S. 4 */
 { t: "Zahlen in der Stellentafel",
   tip: { l: ["T Tausender, H Hunderter, Z Zehner, E Einer.", "2 T, 3 H, 4 Z, 5 E sind 2345."] },
   tasks: [
    { lv: 1, txt: "Lies die Stellentafel. Wie heißt die Zahl?", cols: 2, items: [1235, 2413, 3122, 1341, 2224].map(TAF) },
    { lv: 2, txt: "Achtung, leere Stellen!", cols: 2, items: [2050, 3145, 2035, 3255, 3015].map(TAF) },
   ], more: "taf" },
 /* S. 5 */
 { t: "Plättchen in der Stellentafel",
   tip: { l: ["Ich zähle die Plättchen in jeder Spalte."], vis: { sth: STH(2314, "THZE") } },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [1324, 2142, 3211, 1432, 2313, 4121].map(PLL) },
    { lv: 2, txt: "Achtung, leere Spalte! Dann schreibe ich eine 0.", cols: 2, items: [3402, 2031, 1205].map(PLL) },
    { lv: 2, txt: "", cols: 2, items: [3040, 2314, 1502, 1510, 3080, 3135].map(PLL) },
   ], more: "pll" },
 /* S. 6 */
 { t: "Plättchen legen",
   tip: { l: ["2314: 2 Plättchen bei T, 3 bei H,", "1 bei Z, 4 bei E."] },
   tasks: [
    { lv: 1, txt: "Lege die Plättchen.", cols: 2, items: [1213, 2321, 3142, 2403, 1150, 4012].map(PLM) },
    { lv: 2, txt: "Lege 4100 und 1112 mit Plättchen. Wie viele Plättchen brauchst du jeweils?", cols: 1, items: [{ e: ["4100: [5] Plättchen   1112: [5] Plättchen"], lab: "Plättchen zählen" }] },
    { lv: 2, txt: "", cols: 2, items: [4142, 1118, 2171, 3221, 2126, 4205].map(PLM) },
   ], more: "plm" },
 /* S. 7 */
 { t: "Zahlen zerlegen",
   tip: { l: ["7 T + 8 H + 6 Z + 4 E"], eq: "7864 = 7000 + 800 + 60 + 4" },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl auf zwei Arten.", cols: 2, items: [9746, 8272, 4666, 5816, 3318, 4293].map(ZW) },
    { lv: 2, txt: "Zerlege.", cols: 2, items: [7729, 5789, 8864, 8246, 8692, 8297, 5238, 8264, 2673, 4918, 4813, 6324].map(ZERL) },
   ], more: "zerl" },
 /* S. 8 */
 { t: "Zahlen zusammensetzen",
   tip: { l: ["Ich schreibe die Ziffern in die Stellentafel."], eq: "4000 + 200 + 10 + 8 = 4218" },
   tasks: [
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 2, items: [[9000, 600, 60, 3], [8000, 900, 40, 9], [7000, 200, 10, 2], [6000, 800, 40, 9]].map(ZUS) },
    { lv: 1, txt: "", cols: 2, items: [1774, 7287, 7246, 4371, 4887, 1384, 3723, 6779].map(ZUST) },
    { lv: 2, txt: "", cols: 2, items: [8963, 8734, 8529, 2193, 9668, 5662, 9356, 2717].map(n => ZUS(th(n).map((d, i) => d * [1000, 100, 10, 1][i]))) },
   ], more: "zus" },
 /* S. 9 */
 { t: "Achtung, Null!",
   tip: { l: ["1302: 1 T, 3 H, 0 Z, 2 E.", "Die 0 Zehner schreibe ich nicht."], eq: "1302 = 1000 + 300 + 2" },
   tasks: [
    { lv: 1, txt: "Zerlege.", cols: 2, items: [3580, 4029, 6007, 5400, 2090, 8301].map(ZERL0) },
    { lv: 2, txt: "Wie heißt die Zahl? Denke an die Null.", cols: 2, items: [[5000, 30, 2], [2000, 400, 6], [7000, 80], [9000, 5], [3000, 600], [4000, 10, 1]].map(ZUS) },
    { lv: 2, txt: "", cols: 2, items: [[7000, 90], [6000, 200], [2000, 50, 3], [7000, 6], [6000, 400, 3], [6000, 900, 50], [7000, 800, 30], [8000, 300, 3]].map(ZUS) },
   ], more: "null" },
 /* S. 10 */
 { t: "Zahlwörter",
   tip: { l: ["Erst die Tausender, dann die Hunderter,", "dann Einer und Zehner."], eq: "3428: dreitausend · vierhundert · achtundzwanzig" },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl.", cols: 2, items: [["dreitausendvierhundertachtundzwanzig", 3428], ["fünftausendeinhundert", 5100], ["zweitausenddreiundsechzig", 2063], ["siebentausendneunhundertfünfzehn", 7915], ["viertausendzweihundertfünfzig", 4250], ["achttausendsechs", 8006]].map(([w, n]) => WORT(w, n)) },
    { lv: 2, txt: "Welches Zahlwort passt? Tippe an.", cols: 1, items: [VERB(4082, ["viertausendachtundzwanzig", "viertausendzweiundachtzig", "vierhundertzweiundachtzig"], 1), VERB(6703, ["sechstausendsiebenhundertdrei", "sechstausenddreihundertsieben", "sechstausendsiebenunddreißig"], 0), VERB(9040, ["neuntausendvierhundert", "neuntausendvier", "neuntausendvierzig"], 2)] },
   ] },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[3000, "+", 4000], [8000, "-", 2000]]) },
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [2314, 1203].map(PLL) },
    { lv: 1, txt: "Zerlege.", cols: 1, items: [ZERL(4726), ZERL0(3050)] },
    { lv: 2, txt: "Wie heißt die Zahl?", cols: 2, items: [ZUST(6251), ZUS([8000, 40, 7])] },
    { lv: 2, txt: "Lege Plättchen: 3140.", cols: 1, items: [PLM(3140)] },
    { lv: 2, txt: "Schreibe die Zahl.", cols: 1, items: [WORT("fünftausendzweihundertsieben", 5207)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich weiß: 10 Hunderter sind 1 Tausender.", "Ich lese Zahlen in der Stellentafel.", "Ich zerlege Zahlen und setze sie zusammen."] },
   ] },
];

const MORE = {
  tt: { cols: 2, n: 2, gen: () => { const a = rnd(2, 9), b = rnd(1, a); return TT(a, rnd(0, 1) ? "+" : "-", rnd(0, 1) ? b : Math.min(b, 10 - a)); } },
  taf: { cols: 2, n: 2, gen: () => TAF(R4()) },
  pll: { cols: 2, n: 2, gen: () => PLL(rnd(1, 4) * 1000 + rnd(0, 4) * 100 + rnd(0, 4) * 10 + rnd(0, 4)) },
  plm: { cols: 2, n: 2, gen: () => PLM(rnd(1, 4) * 1000 + rnd(0, 4) * 100 + rnd(0, 4) * 10 + rnd(0, 4)) },
  zerl: { cols: 2, n: 2, gen: () => ZERL(R4()) },
  zus: { cols: 2, n: 2, gen: () => ZUST(R4()) },
  null: { cols: 2, n: 2, gen: () => { const n = R4(), k = rnd(1, 3); return ZERL0(n - (Math.floor(n / [1000, 100, 10, 1][k]) % 10) * [1000, 100, 10, 1][k]); } },
};
