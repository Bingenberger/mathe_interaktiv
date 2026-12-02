/* Klasse 4 · Heft 7 F · Zahlen bis 100 000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft07F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   G(n): Zahl ab 10 000 mit schmalem Leerzeichen gruppiert (40 000); Eingaben ohne oder mit Leerzeichen zählen.
   STH(n, ZT5) Stellentafel mit Spalten ZT T H Z E */
const HEFT = {
  id: "k4heft07f", nr: "7 F", klasse: 4, version: 1,
  title: "Zahlen bis 100 000",
  sub: "Zehntausender, Stellentafel, Zerlegen, kleine Aufgabe, über den Zehntausender · in kleinen Schritten",
  tool: ["stt", "zs"],
  hint: "Tipp: Lies große Zahlen in zwei Teilen: „vierzigtausend – zweihundertsieben“. Die Stellentafel hilft bei den Nullen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zehntausender bündeln und zählen → Plättchen in der Stellentafel lesen und zeichnen → zerlegen und zusammensetzen → Nullen → kleine Aufgabe hilft → Stellenwerte dazu → über den Zehntausender mit vorgegebenen Schritten."],
    ["Typische Hürden", "Bei fünfstelligen Zahlen werden Nullen vergessen (40 207 → 4207). Lautes Lesen in Dreiergruppen („vierzigtausend – zweihundertsieben“) und die Stellentafel helfen. · Beim Rechnen mit der kleinen Aufgabe muss die Einheit klar sein: Tausender oder Zehntausender."],
    ["Interaktive Umsetzung", "Plättchen werden in der Stellentafel angetippt. Zahlen dürfen mit oder ohne Leerzeichen eingegeben werden (40000 oder 40 000)."],
  ],
};
const ZT5 = ["ZT", "T", "H", "Z", "E"];
const G = n => n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(n);
const B = n => `[${G(n)}]`;
const E5 = (a, o, b, show = "ab") => { const r = calc(a, o, b), p = (v, k) => show.includes(k) ? G(v) : B(v); return `${p(a, "a")} ${M(o)} ${p(b, "b")} = ${p(r, "r")}`; };
const L = list => list.map(([a, o, b]) => ({ e: [E5(a, o, b)] }));
const dig = n => String(n).padStart(5, "0").split("").map(Number);
const REIHE = (start, step, given = 3, n = 6) => ({ e: [Array.from({ length: n }, (_, i) => i < given ? G(start + i * step) : B(start + i * step)).join(", ")] });
const ANZ = (n, u, nm) => ({ e: [`${G(n)} = [${n / u}] ${nm}`] });
const WORT = (w, n) => ({ e: [`${w} = ${B(n)}`] });
const PLL = n => ({ sth: STH(n, ZT5), e: [`= ${B(n)}`], row: true, lab: `Plättchen ${n}` });
const PLM = n => ({ html: `<b style="font-size:20px">${G(n)}</b>`, sth: STHL(n, ZT5), lab: `Lege ${n}` });
const parts = n => dig(n).map((d, i) => d * 10 ** (4 - i)).filter(x => x);
const ZERL2 = n => { const d = dig(n); return { e: [`${G(n)} = ${d.map((x, i) => `[${x}] ${ZT5[i]}`).join(" + ")}`, `${G(n)} = ${parts(n).map(B).join(" + ")}`], lab: `zerlege ${n}` }; };
const ZERL = n => ({ e: [`${G(n)} = ${parts(n).map(B).join(" + ")}`] });
const ZUS = n => ({ e: [`${parts(n).map(G).join(" + ")} = ${B(n)}`] });
const ZUSE = n => ({ e: [`${dig(n).map((x, i) => `${x} ${ZT5[i]}`).join(" + ")} = ${B(n)}`] });
const ZUST = n => ({ sth: STH(n, ZT5), e: [`${parts(n).map(G).join(" + ")} = ${B(n)}`], small: true, lab: `zusammensetzen ${n}` });
/** kleine Aufgabe: a o b mit Einheit u */
const KL = (a, o, b, u) => ({ e: [`${a / u} ${M(o)} ${b / u} = [${calc(a, o, b) / u}]`, E5(a, o, b)], small: true, lab: `kleine Aufgabe ${a} ${M(o)} ${b}` });
const STELLE = (a, o, list) => ({ e: list.map(b => E5(a, o, b)), small: true, lab: `Stellen ${a}` });
/** über den Zehntausender in zwei Schritten */
const UEB = (a, o, b) => { const f = o === "+" ? 10000 - a % 10000 : a % 10000, m = calc(a, o, f), r = calc(a, o, b);
  return { e: [`${G(a)} ${M(o)} ${G(b)} = ${B(r)}`, `${G(a)} ${M(o)} [${f}] = ${B(m)}`, `${B(m)} ${M(o)} [${b - f}] = ${B(r)}`], gorder: [[1, "Rechne erst bis zum Zehntausender."], [2, "Rechne jetzt den Rest."], [0, "Schreibe das Ergebnis in die Aufgabe."]], small: true, lab: `${a} ${M(o)} ${b} in Schritten` }; };
const R5 = () => rnd(1, 9) * 10000 + rnd(0, 9) * 1000 + rnd(0, 9) * 100 + rnd(0, 9) * 10 + rnd(0, 9);

const PAGES = [
 /* S. 2 */
 { t: "Zehntausender",
   tip: { l: ["10 Tausender sind 1 Zehntausender."], eq: "10 T = 1 ZT = 10 000" },
   tasks: [
    { lv: 1, txt: "Zähle in Tausenderschritten.", cols: 1, items: [REIHE(6000, 1000, 3, 6), REIHE(12000, 1000, 2, 5)] },
    { lv: 1, txt: "Zähle in Zehntausenderschritten.", cols: 1, items: [REIHE(10000, 10000, 3, 6), REIHE(60000, 10000, 2, 5)] },
    { lv: 1, txt: "Wie viele Zehntausender?", cols: 3, items: [20000, 50000, 80000, 30000, 60000, 100000].map(n => ANZ(n, 10000, "ZT")) },
    { lv: 2, txt: "Wie viele Tausender?", cols: 3, items: [10000, 20000, 40000, 15000, 32000, 70000].map(n => ANZ(n, 1000, "T")) },
    { lv: 2, txt: "Schreibe als Zahl.", cols: 2, items: [["dreißigtausend", 30000], ["siebzigtausend", 70000], ["zwanzigtausend", 20000], ["hunderttausend", 100000], ["fünfzigtausend", 50000], ["neunzigtausend", 90000]].map(([w, n]) => WORT(w, n)) },
    { lv: 2, txt: "Setze fort.", cols: 1, items: [REIHE(25000, 1000, 3, 6), REIHE(97000, 1000, 3, 6)] },
   ], more: "zt" },
 /* S. 3 */
 { t: "Plättchen lesen",
   tip: { l: ["ZT Zehntausender, T Tausender, H Hunderter,", "Z Zehner, E Einer."], vis: { sth: STH(23142, ZT5) }, eq: "23 142" },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [40506, 20506, 26023, 43521, 35051, 52260].map(PLL) },
    { lv: 2, txt: "", cols: 2, items: [14028, 36221, 23011, 48120, 24900, 17213].map(PLL) },
   ], more: "pll" },
 /* S. 4 */
 { t: "Plättchen zeichnen",
   tip: { l: ["Für jede Ziffer lege ich so viele Plättchen in die Spalte."] },
   tasks: [
    { lv: 1, txt: "Lege die Plättchen.", cols: 2, items: [42022, 45122, 41442, 21451, 35024, 35214].map(PLM) },
    { lv: 2, txt: "", cols: 2, items: [13424, 20336, 13510, 21321, 11080, 45112].map(PLM) },
   ], more: "plm" },
 /* S. 5 */
 { t: "Zahlen zerlegen",
   tip: { l: ["3 ZT + 4 T + 8 H + 6 Z + 1 E"], eq: "34 861 = 30 000 + 4000 + 800 + 60 + 1" },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl auf zwei Arten.", cols: 1, items: [27373, 63237, 94669, 96784].map(ZERL2) },
    { lv: 2, txt: "", cols: 1, items: [66751, 29877].map(ZERL2) },
    { lv: 2, txt: "Zerlege.", cols: 1, items: [72824, 62991, 46307, 37639, 22079, 69404].map(ZERL) },
   ], more: "zerl" },
 /* S. 6 */
 { t: "Zahlen zusammensetzen",
   tip: { l: ["Ich trage die Ziffern in die Stellentafel ein."], eq: "50 000 + 1000 + 700 + 90 + 2 = 51 792" },
   tasks: [
    { lv: 1, txt: "Wie heißt die Zahl? Nutze die Stellentafel.", cols: 2, items: [73197, 24875, 71315, 24791].map(ZUST) },
    { lv: 2, txt: "", cols: 2, items: [42436, 62547, 69531, 89235, 57393, 63246].map(ZUSE) },
    { lv: 2, txt: "", cols: 1, items: [28048, 79387, 25384, 59225, 66318, 97461, 12248, 44854].map(ZUS) },
   ], more: "zus" },
 /* S. 7 */
 { t: "Achtung, Null!",
   tip: { l: ["40 207: 4 ZT, 0 T, 2 H, 0 Z, 7 E"], vis: { sth: STH(40207, ZT5) }, eq: "40 000 + 200 + 7" },
   tasks: [
    { lv: 1, txt: "Zerlege.", cols: 2, items: [40207, 70030, 15008, 60500, 90090, 30401].map(n => ({ sth: STH(n, ZT5), e: [`${G(n)} = ${parts(n).map(B).join(" + ")}`], small: true, lab: `zerlege ${n}` })) },
    { lv: 1, txt: "Wie heißt die Zahl? Denke an die Nullen.", cols: 2, items: [27040, 50004, 80300, 19005].map(ZUS) },
    { lv: 2, txt: "", cols: 1, items: [74083, 20049, 72093, 50161, 20240, 25401].map(ZUS) },
   ], more: "null" },
 /* S. 8 */
 { t: "Die kleine Aufgabe hilft",
   tip: { l: ["Ich rechne mit Zehntausendern wie mit Einern."], eq: "4 + 3 = 7<br>40 000 + 30 000 = 70 000" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 2, items: [[40000, "+", 30000], [20000, "+", 50000], [60000, "+", 30000], [10000, "+", 80000], [90000, "-", 40000], [70000, "-", 20000], [80000, "-", 50000], [100000, "-", 60000]].map(([a, o, b]) => KL(a, o, b, 10000)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: L([[45000, "+", 30000], [71000, "+", 20000], [56000, "-", 40000], [86000, "-", 20000], [23000, "+", 40000], [51000, "+", 30000], [67000, "-", 20000], [94000, "-", 50000], [38000, "+", 60000], [72000, "-", 70000]]) },
    { lv: 2, txt: "Ergänze bis 100 000.", cols: 2, items: [60000, 30000, 90000, 20000].map(a => ({ e: [E5(a, "+", 100000 - a, "ar")] })) },
   ], more: "kl" },
 /* S. 9 */
 { t: "Stellenwerte dazu",
   tip: { l: ["Ich schreibe die Ziffer an die richtige Stelle."], eq: "30 000 + 8 = 30 008<br>30 000 + 800 = 30 800" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [STELLE(30000, "+", [8, 80, 800, 8000]), STELLE(50000, "+", [5, 50, 500, 5000])] },
    { lv: 1, txt: "", cols: 2, items: [STELLE(70000, "+", [900, 9, 90]), STELLE(20000, "+", [4000, 40, 400])] },
    { lv: 2, txt: "Welche Stelle verändert sich?", cols: 2, items: [STELLE(43215, "+", [1000, 100, 10]), STELLE(67538, "-", [1000, 100, 10])] },
    { lv: 2, txt: "", cols: 2, items: [STELLE(60000, "+", [3, 300, 3000]), STELLE(85432, "-", [400, 4000, 40]), STELLE(40000, "+", [7, 70, 7000]), STELLE(29876, "-", [10000, 1000, 100]), STELLE(90000, "+", [600, 6, 60]), STELLE(54321, "+", [1, 10, 10000])] },
   ], more: "stelle" },
 /* S. 10 */
 { t: "Über den Zehntausender: plus",
   tip: { l: ["7 + 4 = 11, also 7000 + 4000 = 11 000.", "Erst bis zum Zehntausender, dann weiter."], rs: RSP(16000, [4000, 2000], { p: "ggg", j: "gg" }), eq: "16 000 + 6000 = 22 000" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 2, items: [[7000, 4000], [5000, 8000], [9000, 3000], [6000, 6000]].map(([a, b]) => KL(a, "+", b, 1000)) },
    { lv: 1, txt: "Rechne in Schritten.", cols: 2, items: [[58000, 6000], [15000, 6000], [67000, 5000], [28000, 6000]].map(([a, b]) => UEB(a, "+", b)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: L([[38000, "+", 4000], [49000, "+", 7000], [89000, "+", 3000], [68000, "+", 7000]]) },
    { lv: 2, txt: "", cols: 2, items: L([[44000, "+", 9000], [58000, "+", 5000], [24000, "+", 7000], [88000, "+", 3000], [38000, "+", 3000], [13000, "+", 9000], [55000, "+", 9000], [36000, "+", 9000]]) },
   ], more: "uebp" },
 /* S. 11 */
 { t: "Über den Zehntausender: minus",
   tip: { l: ["13 − 8 = 5, also 13 000 − 8000 = 5000.", "Erst zurück zum Zehntausender, dann weiter."], rs: RSM(42000, [2000, 6000], { p: "ggg", j: "gg" }), eq: "42 000 − 8000 = 34 000" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 2, items: [[13000, 8000], [11000, 4000], [15000, 7000], [12000, 9000]].map(([a, b]) => KL(a, "-", b, 1000)) },
    { lv: 1, txt: "Rechne in Schritten.", cols: 2, items: [[14000, 9000], [93000, 9000], [64000, 8000], [73000, 5000]].map(([a, b]) => UEB(a, "-", b)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: L([[22000, "-", 8000], [92000, "-", 3000], [51000, "-", 2000], [94000, "-", 7000]]) },
    { lv: 2, txt: "", cols: 2, items: L([[43000, "-", 4000], [91000, "-", 2000], [62000, "-", 6000], [34000, "-", 9000], [66000, "-", 7000], [85000, "-", 6000], [81000, "-", 9000], [73000, "-", 6000]]) },
   ], more: "uebm" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [23104, 41230].map(PLL) },
    { lv: 1, txt: "Zerlege.", cols: 1, items: [52381, 70406].map(ZERL) },
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[30000, "+", 50000], [80000, "-", 20000], [7000, "+", 6000], [14000, "-", 8000]]) },
    { lv: 2, txt: "Wie heißt die Zahl?", cols: 1, items: [35021, 60804].map(ZUS) },
    { lv: 2, txt: "Rechne in Schritten.", cols: 2, items: [UEB(38000, "+", 5000), UEB(51000, "-", 6000)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich weiß: 10 Tausender sind 1 Zehntausender.", "Ich lese und zerlege Zahlen bis 100 000.", "Ich rechne mit großen Zahlen mit der kleinen Aufgabe."] },
   ] },
];

const MORE = {
  zt: { cols: 3, n: 3, gen: () => rnd(0, 1) ? ANZ(rnd(1, 10) * 10000, 10000, "ZT") : ANZ(rnd(10, 99) * 1000, 1000, "T") },
  pll: { cols: 2, n: 2, gen: () => PLL(R5()) },
  plm: { cols: 2, n: 2, gen: () => PLM(rnd(1, 5) * 10000 + rnd(0, 5) * 1000 + rnd(0, 5) * 100 + rnd(0, 5) * 10 + rnd(0, 5)) },
  zerl: { cols: 1, n: 2, gen: () => ZERL(R5()) },
  zus: { cols: 1, n: 2, gen: () => ZUS(R5()) },
  null: { cols: 1, n: 2, gen: () => ZUS(rnd(1, 9) * 10000 + rnd(0, 1) * rnd(1, 9) * 1000 + rnd(0, 1) * rnd(1, 9) * 100 + rnd(0, 1) * rnd(1, 9) * 10 + rnd(1, 9)) },
  kl: { cols: 2, n: 2, gen: () => { const a = rnd(1, 8), b = rnd(1, 9 - a); return rnd(0, 1) ? KL(a * 10000, "+", b * 10000, 10000) : KL((a + b) * 10000, "-", b * 10000, 10000); } },
  stelle: { cols: 2, n: 2, gen: () => { const a = rnd(1, 8) * 10000, d = rnd(1, 9); return STELLE(a, "+", [d, 100 * d, 1000 * d]); } },
  uebp: { cols: 2, n: 2, gen: () => { const a = rnd(1, 8) * 10000 + rnd(5, 9) * 1000; return UEB(a, "+", rnd(11 - (a / 1000) % 10, 9) * 1000); } },
  uebm: { cols: 2, n: 2, gen: () => { const a = rnd(2, 9) * 10000 + rnd(1, 4) * 1000; return UEB(a, "-", rnd((a / 1000) % 10 + 1, 9) * 1000); } },
};
