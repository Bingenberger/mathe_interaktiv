/* Klasse 4 · Heft 8 F · Zahlen bis 1 000 000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft08F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   G(n) gliedert große Zahlen in Dreiergruppen (Engine: fmtN); Eingaben mit oder ohne Leerzeichen. STH(n, C6) Stellentafel HT ZT T H Z E */
const HEFT = {
  id: "k4heft08f", nr: "8 F", klasse: 4, version: 1,
  title: "Zahlen bis 1 000 000",
  sub: "Hunderttausender und Million, Stellentafel, Zahlenstrahl, Vergleichen, Nachbarzahlen · in kleinen Schritten",
  tool: ["stt", "zs"],
  hint: "Tipp: Lies große Zahlen in Dreiergruppen: 512 914 = fünfhundertzwölftausend – neunhundertvierzehn. Am Zahlenstrahl: Wie viel ist ein kleiner Strich?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Bündeln bis zur Million → Plättchen in der sechsstelligen Stellentafel → zerlegen, zusammensetzen, Nullen → Zahlenstrahl mit großen Schritten, dann Ausschnitte → vergleichen mit Stellentafel → ordnen → Nachbarzahlen von groß nach klein."],
    ["Typische Hürden", "Große Zahlen werden ohne Gliederung gelesen. Die Dreiergruppen mit kleinem Abstand (512 914) helfen beim Lesen. · Am Zahlenstrahl immer zuerst den Wert eines kleinen Strichs bestimmen."],
    ["Interaktive Umsetzung", "Plättchen werden in der Stellentafel angetippt. Zahlen dürfen mit oder ohne Leerzeichen eingegeben werden (400000 oder 400 000). Vergleichszeichen werden eingetippt."],
  ],
};
const C6 = ["HT", "ZT", "T", "H", "Z", "E"];
const G = fmtN, B = n => `[${G(n)}]`;
const E6 = (a, o, b, show = "ab") => { const r = calc(a, o, b), p = (v, k) => show.includes(k) ? G(v) : B(v); return `${p(a, "a")} ${M(o)} ${p(b, "b")} = ${p(r, "r")}`; };
const dig = n => String(n).padStart(6, "0").split("").map(Number);
const parts = n => dig(n).map((d, i) => d * 10 ** (5 - i)).filter(x => x);
const REIHE = (start, step, given = 3, n = 6) => ({ e: [Array.from({ length: n }, (_, i) => i < given ? G(start + i * step) : B(start + i * step)).join(", ")] });
const ANZ = (n, u, nm) => ({ e: [`${G(n)} = [${n / u}] ${nm}`] });
const WORT = (w, n) => ({ e: [`${w} = ${B(n)}`] });
const PLL = n => ({ sth: STH(n, C6), e: [`= ${B(n)}`], lab: `Plättchen ${n}` });
const PLM = n => ({ html: `<b style="font-size:20px">${G(n)}</b>`, sth: STHL(n, C6), lab: `Lege ${n}` });
const ZERL2 = n => ({ e: [`${G(n)} = ${dig(n).map((x, i) => `[${x}] ${C6[i]}`).join(" + ")}`, `${G(n)} = ${parts(n).map(B).join(" + ")}`], lab: `zerlege ${n}` });
const ZERL = n => ({ e: [`${G(n)} = ${parts(n).map(B).join(" + ")}`] });
const ZUS = n => parts(n).length > 4 ? { html: `<span class="sumt">${parts(n).map(G).join(" + ")} =</span>`, e: [B(n)], lab: `zusammensetzen ${n}` } : { e: [`${parts(n).map(G).join(" + ")} = ${B(n)}`] };
const ZUSE = n => ({ html: `<span class="sumt">${dig(n).map((x, i) => `${x} ${C6[i]}`).join(" + ")} =</span>`, e: [B(n)], lab: `zusammensetzen ${n}` });
const ZUST = n => ({ html: `<span class="sumt">${parts(n).map(G).join(" + ")} =</span>`, sth: STH(n, C6), e: [B(n)], lab: `zusammensetzen ${n}` });
const FL = (a, b, fl, step, lab) => ZS(a, b, fl, { step, lab: lab || [a, b] });
const by = (a, b, d) => Array.from({ length: Math.round((b - a) / d) + 1 }, (_, i) => a + i * d);
const sym = (a, b) => a < b ? "<" : a > b ? ">" : "=";
const CMP = (a, b) => ({ e: [`${G(a)} [${sym(a, b)}] ${G(b)}`] });
const CMPS = (a, b) => ({ multi: [{ sth: STH(a, C6) }, { sth: STH(b, C6) }], e: [`${G(a)} [${sym(a, b)}] ${G(b)}`], lab: `${a} ? ${b}` });
const ORDN = (l, desc) => { const s = [...l].sort((a, b) => desc ? b - a : a - b); return { e: [`${l.map(G).join(", ")}:`, s.map(B).join(desc ? " > " : " < ")], small: true }; };
const NB = u => n => [Math.floor(n / u) * u, Math.floor(n / u) * u + u];
const NHT = NB(100000), NZT = NB(10000), NT = NB(1000);
const NTAB = (head, list, f, ex) => ({ head: [head, "Zahl", head], ex: ex ? [0] : [], rows: list.map(n => { const [a, b] = f(n); return [B(a), G(n), B(b)]; }) });
const SPR = (n, f) => { const [a, b] = f(n); return { e: [`${G(n)} + ${B(b - n)} = ${G(b)}`, `${G(n)} − ${B(n - a)} = ${G(a)}`], small: true, lab: `Nachbarn ${n}` }; };
const R6 = () => rnd(100000, 999999);

const PAGES = [
 /* S. 2 */
 { t: "Hunderttausender und Million",
   tip: { l: ["10 Zehntausender sind 1 Hunderttausender.", "10 Hunderttausender sind 1 Million."], eq: "10 ZT = 1 HT = 100 000<br>10 HT = 1 M = 1 000 000" },
   tasks: [
    { lv: 1, txt: "Zähle in Hunderttausenderschritten.", cols: 1, items: [REIHE(100000, 100000, 3, 5), REIHE(600000, 100000, 1, 5)] },
    { lv: 1, txt: "Wie viele Hunderttausender?", cols: 3, items: [200000, 500000, 700000, 400000, 900000, 1000000].map(n => ANZ(n, 100000, "HT")) },
    { lv: 2, txt: "Wie viele Zehntausender?", cols: 3, items: [100000, 300000, 250000, 600000, 480000, 1000000].map(n => ANZ(n, 10000, "ZT")) },
    { lv: 2, txt: "Schreibe als Zahl.", cols: 1, items: [["vierhunderttausend", 400000], ["eine Million", 1000000], ["zweihundertfünfzigtausend", 250000], ["achthunderttausend", 800000]].map(([w, n]) => WORT(w, n)) },
    { lv: 2, txt: "Setze fort.", cols: 1, items: [REIHE(450000, 10000, 3, 5), REIHE(700000, 100000, 3, 5), REIHE(960000, 10000, 3, 5), REIHE(120000, 1000, 3, 5), REIHE(330000, 100000, 3, 5)] },
   ], more: "ht" },
 /* S. 3 */
 { t: "Plättchen in der Stellentafel",
   tip: { l: ["HT Hunderttausender, ZT Zehntausender,", "T Tausender, H Hunderter, Z Zehner, E Einer."], vis: { sth: STH(213042, C6) }, eq: "213 042" },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [251303, 126003, 162112, 430221, 315311, 321104].map(PLL) },
    { lv: 2, txt: "Lege die Plättchen.", cols: 2, items: [301208, 111053, 103051, 110442, 300340, 126302].map(PLM) },
   ], more: "pll" },
 /* S. 4 */
 { t: "Zahlen zerlegen",
   tip: { l: ["7 HT + 6 ZT + 2 T + 1 H + 5 E"], eq: "762 105 = 700 000 + 60 000 + 2000 + 100 + 5" },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl auf zwei Arten.", cols: 1, items: [431955, 999421, 845577].map(ZERL2) },
    { lv: 2, txt: "", cols: 1, items: [645958, 648165].map(ZERL2) },
    { lv: 2, txt: "Zerlege.", cols: 1, items: [684006, 846581, 468190, 908234, 524993, 445602, 623686].map(ZERL) },
   ], more: "zerl" },
 /* S. 5 */
 { t: "Zahlen zusammensetzen",
   tip: { l: ["Ich schreibe jede Zahl in die Stellentafel."], vis: { sth: STH(738165, C6) }, eq: "700 000 + 30 000 + 8000 + 100 + 60 + 5 = 738 165" },
   tasks: [
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 1, items: [469194, 656375, 486187].map(ZUST) },
    { lv: 2, txt: "", cols: 1, items: [923628, 696219, 481534, 356989, 188128, 478783].map(ZUSE) },
    { lv: 2, txt: "", cols: 1, items: [394419, 446764, 106889, 812716, 307033, 462885, 966609, 934741].map(ZUS) },
   ], more: "zus" },
 /* S. 6 */
 { t: "Achtung, Null!",
   tip: { l: ["405 030: 4 HT, 0 ZT, 5 T, 0 H, 3 Z, 0 E"], vis: { sth: STH(405030, C6) }, eq: "400 000 + 5000 + 30" },
   tasks: [
    { lv: 1, txt: "Zerlege.", cols: 1, items: [405030, 700800, 120006, 309400, 560050, 800009].map(n => ({ sth: STH(n, C6), e: [`${G(n)} = ${parts(n).map(B).join(" + ")}`], lab: `zerlege ${n}` })) },
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 1, items: [304002, 600070, 980001, 200500].map(ZUS) },
    { lv: 2, txt: "", cols: 1, items: [412060, 600869, 130082, 340805, 102068, 508307, 710602].map(ZUS) },
   ], more: "null" },
 /* S. 7 */
 { t: "Zahlenstrahl bis 1 000 000",
   tip: { l: ["Von großem Strich zu großem Strich: 100 000."] },
   tasks: [
    { lv: 1, txt: "Bei welchen Zahlen stehen die Fähnchen?", cols: 1, items: [FL(0, 1000000, [200000, 400000, 500000, 700000, 900000], 100000, by(0, 1000000, 200000))] },
    { lv: 2, txt: "Jetzt ist ein kleiner Strich 10 000.", cols: 1, items: [FL(0, 500000, [50000, 130000, 250000, 370000, 440000], 10000, by(0, 500000, 100000)), FL(500000, 1000000, [560000, 650000, 720000, 880000, 990000], 10000, by(500000, 1000000, 100000))] },
    { lv: 2, txt: "", cols: 1, items: [FL(0, 500000, [80000, 160000, 290000, 410000, 470000], 10000, by(0, 500000, 100000)), FL(500000, 1000000, [530000, 610000, 780000, 850000, 940000], 10000, by(500000, 1000000, 100000))] },
   ], more: "zs1" },
 /* S. 8 */
 { t: "Ausschnitte vom Zahlenstrahl",
   tip: { l: ["Zuerst schaue ich: Wie viel ist ein kleiner Strich?"] },
   tasks: [
    { lv: 1, txt: "Ein kleiner Strich ist 1000.", cols: 1, items: [FL(200000, 250000, [205000, 218000, 231000, 246000], 1000, by(200000, 250000, 10000)), FL(600000, 650000, [603000, 622000, 637000, 649000], 1000, by(600000, 650000, 10000))] },
    { lv: 2, txt: "Ein kleiner Strich ist 100.", cols: 1, items: [FL(475000, 480000, [475300, 476800, 478200, 479500], 100, by(475000, 480000, 1000))] },
    { lv: 2, txt: "Ein kleiner Strich ist 10.", cols: 1, items: [FL(200000, 200500, [200040, 200170, 200330, 200480], 10, by(200000, 200500, 100))] },
    { lv: 3, txt: "Wie viel ist ein kleiner Strich?", cols: 1, items: [FL(830000, 880000, [834000, 849000, 862000, 871000], 1000, by(830000, 880000, 10000)), FL(390000, 395000, [390600, 391900, 393300, 394700], 100, by(390000, 395000, 1000))] },
   ], more: "zs2" },
 /* S. 9 */
 { t: "Kleiner, größer oder gleich?",
   tip: { l: ["Hat eine Zahl mehr Stellen, ist sie größer.", "Sonst vergleiche ich von links."], eq: "67 000 &lt; 670 000<br>542 307 &gt; 541 307" },
   tasks: [
    { lv: 1, txt: "Vergleiche mit der Stellentafel. Setze ein: <, > oder =.", cols: 1, items: [[608302, 806302], [542307, 541307], [67000, 670000], [483960, 483960]].map(([a, b]) => CMPS(a, b)) },
    { lv: 1, txt: "", cols: 2, items: [[879425, 897452], [108001, 100801], [90219, 90219], [323817, 32817], [172851, 172815], [35202, 35220]].map(([a, b]) => CMP(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[773955, 510546], [266711, 225785], [331131, 962428], [275363, 181040], [237344, 757466], [636888, 811320], [514417, 353299], [341001, 846466]].map(([a, b]) => CMP(a, b)) },
   ], more: "cmp" },
 /* S. 10 */
 { t: "Zahlen ordnen",
   tasks: [
    { lv: 1, txt: "Ordne der Größe nach. Beginne mit der kleinsten Zahl.", cols: 1, items: [ORDN([671523, 854007, 250400]), ORDN([745130, 74513, 7451]), ORDN([231400, 213400, 234100])] },
    { lv: 1, txt: "Ordne der Größe nach. Beginne mit der größten Zahl.", cols: 1, items: [ORDN([487196, 48719, 751203], true), ORDN([300240, 30240, 302400], true)] },
    { lv: 2, txt: "", cols: 1, items: [ORDN([933119, 722878, 611561]), ORDN([384265, 715871, 573641], true), ORDN([507673, 983963, 870107]), ORDN([168030, 802516, 409354], true)] },
   ], more: "ord" },
 /* S. 11 */
 { t: "Nachbarhunderttausender",
   tip: { l: ["120 000 hat die Nachbarhunderttausender", "100 000 und 200 000."], zs: ZS(100000, 200000, ["=120000"], { lab: [100000, 200000], step: 10000 }) },
   tasks: [
    { lv: 1, txt: "Schreibe beide Nachbarhunderttausender (NHT) auf.", tables: [NTAB("NHT", [120000, 340000, 560000, 780000, 910000], NHT, true), NTAB("NHT", [230000, 450000, 670000, 890000, 150000], NHT)] },
    { lv: 1, txt: "Springe zu den Nachbarn.", cols: 2, items: [360000, 430000, 250000, 780000].map(n => SPR(n, NHT)) },
    { lv: 2, txt: "", cols: 2, items: [347676, 887611, 643477, 266980].map(n => SPR(n, NHT)) },
   ], more: "nht" },
 /* S. 12 */
 { t: "Nachbarzehntausender",
   tip: { l: ["212 000 hat die Nachbarzehntausender", "210 000 und 220 000."], zs: ZS(210000, 220000, ["=212000"], { lab: [210000, 220000], step: 1000 }) },
   tasks: [
    { lv: 1, txt: "Schreibe beide Nachbarzehntausender (NZT) auf.", tables: [NTAB("NZT", [212000, 224000, 236000, 249000, 257000], NZT, true), NTAB("NZT", [463000, 518000, 702000, 845000, 391000], NZT)] },
    { lv: 1, txt: "Springe zu den Nachbarn.", cols: 2, items: [154000, 341000, 385000, 526000].map(n => SPR(n, NZT)) },
    { lv: 2, txt: "", cols: 2, items: [650319, 844047, 130869, 162216].map(n => SPR(n, NZT)) },
   ], more: "nzt" },
 /* S. 13 */
 { t: "Nachbartausender",
   tip: { l: ["321 200 hat die Nachbartausender", "321 000 und 322 000."], zs: ZS(321000, 322000, ["=321200"], { lab: [321000, 322000], step: 100 }) },
   tasks: [
    { lv: 1, txt: "Schreibe beide Nachbartausender (NT) auf.", tables: [NTAB("NT", [321200, 322400, 323600, 324500, 325700], NT, true), NTAB("NT", [508300, 640900, 177100, 893600, 240200], NT)] },
    { lv: 1, txt: "Springe zu den Nachbarn.", cols: 2, items: [582900, 828100, 643600, 367800].map(n => SPR(n, NT)) },
    { lv: 2, txt: "", cols: 2, items: [747632, 982823, 353533, 410093].map(n => SPR(n, NT)) },
   ], more: "nt" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [213104, 302021].map(PLL) },
    { lv: 1, txt: "Zerlege.", cols: 1, items: [ZERL(563208)] },
    { lv: 1, txt: "Setze ein: <, > oder =.", cols: 2, items: [CMP(450210, 450120), CMP(99999, 100000)] },
    { lv: 2, txt: "Nachbarhunderttausender.", tables: [NTAB("NHT", [438200, 761900], NHT)] },
    { lv: 2, txt: "Trage ein.", cols: 1, items: [FL(0, 500000, [150000, 320000, 460000], 10000, by(0, 500000, 100000))] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Zahlen bis zur Million.", "Ich lese Zahlen in der Stellentafel.", "Ich vergleiche Zahlen und finde Nachbarzahlen."] },
   ] },
];

const MORE = {
  ht: { cols: 3, n: 3, gen: () => rnd(0, 1) ? ANZ(rnd(1, 10) * 100000, 100000, "HT") : ANZ(rnd(10, 99) * 10000, 10000, "ZT") },
  pll: { cols: 2, n: 2, gen: () => PLL(rnd(1, 5) * 100000 + rnd(0, 5) * 10000 + rnd(0, 5) * 1000 + rnd(0, 5) * 100 + rnd(0, 5) * 10 + rnd(0, 5)) },
  zerl: { cols: 1, n: 2, gen: () => ZERL(R6()) },
  zus: { cols: 1, n: 2, gen: () => ZUS(R6()) },
  null: { cols: 1, n: 2, gen: () => ZUS(rnd(1, 9) * 100000 + rnd(0, 1) * rnd(1, 9) * 10000 + rnd(0, 1) * rnd(1, 9) * 1000 + rnd(0, 1) * rnd(1, 9) * 100 + rnd(1, 9)) },
  zs1: { cols: 1, n: 1, gen: () => { const a = rnd(0, 1) * 500000; return FL(a, a + 500000, [rnd(1, 9), rnd(11, 19), rnd(21, 29), rnd(31, 39), rnd(41, 49)].map(k => a + k * 10000), 10000, by(a, a + 500000, 100000)); } },
  zs2: { cols: 1, n: 1, gen: () => { const a = rnd(10, 94) * 10000; return FL(a, a + 50000, [rnd(1, 9), rnd(11, 19), rnd(21, 29), rnd(31, 39), rnd(41, 49)].map(k => a + k * 1000), 1000, by(a, a + 50000, 10000)); } },
  cmp: { cols: 2, n: 4, gen: () => { const a = R6(), d = [1, 90, 900, 9000, 90000, 0][rnd(0, 5)]; return rnd(0, 1) ? CMP(a, Math.min(a + d, 999999)) : CMP(Math.min(a + d, 999999), a); } },
  ord: { cols: 1, n: 1, gen: () => ORDN([R6(), R6(), R6()], !!rnd(0, 1)) },
  nht: { cols: 2, n: 2, gen: () => SPR(rnd(11, 98) * 10000 + (rnd(1, 9) % 10 ? rnd(1, 9) * 1000 : 0), NHT) },
  nzt: { cols: 2, n: 2, gen: () => SPR(rnd(101, 998) * 1000 + rnd(1, 9) * 100, NZT) },
  nt: { cols: 2, n: 2, gen: () => SPR(rnd(1001, 9989) * 100, NT) },
};
