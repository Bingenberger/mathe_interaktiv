/* Klasse 4 · Heft 4 F · Zahlenstrahl und Nachbarzahlen bis 10 000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft04F_Zahlenstrahl_und_Nachbarzahlen_bis_10_000.pdf (+ Lösung). Seite i = Papierseite i+2.
   ZS(a, b, Fähnchen, { step, lab, under }) Zahlenstrahl (Engine); VN/NTAB Tabellen wie K3 Heft 4 F */
const HEFT = {
  id: "k4heft04f", nr: "4 F", klasse: 4, version: 1,
  title: "Zahlenstrahl und Nachbarzahlen bis 10 000",
  sub: "Zählen in Schritten, Fähnchen, Mitte, Vergleichen, Nachbarzahlen · in kleinen Schritten",
  tool: ["stt", "zs"],
  hint: "Tipp: Sag immer zuerst: „Von Strich zu Strich sind es …“. Beim Vergleichen schaust du von links nach rechts.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zählen in Schritten → Zahlenstrahl mit fehlenden Zahlen → Fähnchen erst bei Tausendern, dann Hunderter, Zehner, Einer → Mitte → Vergleichen mit Stellentafel → Ordnen → Vorgänger und Nachfolger → Nachbarzehner, -hunderter, -tausender."],
    ["Typische Hürden", "Am Zahlenstrahl wird der Wert eines kleinen Strichs oft falsch bestimmt: immer zuerst sagen lassen „Von Strich zu Strich sind es …“. · Beim Vergleichen wird oft nur die letzte Ziffer betrachtet: Stellentafel und die Regel „von links nach rechts vergleichen“ helfen."],
    ["Interaktive Umsetzung", "Fähnchen- und Strichzahlen am Zahlenstrahl eintippen, Vergleichszeichen eintippen, Ordnen in Lücken. Beim „näheren Nachbarn“ wird die Zahl eingetragen statt eingekreist."],
  ],
};
const REIHE = (start, step, given = 3, n = 7) => ({ e: [Array.from({ length: n }, (_, i) => i < given ? String(start + i * step) : `[${start + i * step}]`).join(", ")] });
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const LUECK = (a, step, giv, n = 6) => ZS(a, a + (n - 1) * step, [], { step, lab: [], under: Array.from({ length: n }, (_, i) => giv.includes(i) ? `=${a + i * step}` : a + i * step), name: `Zahlenstrahl ab ${a}` });
const THS = [0, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];
const FL = (a, b, fl, step, lab) => ZS(a, b, fl, { step, lab: lab || [a, b] });
const MITTE = (a, b) => ZS(a, b, [], { under: [`=${a}`, (a + b) / 2, `=${b}`], lab: [], step: (b - a) / 2, name: `Mitte ${a} ${b}` });
const CMP = (a, b) => ({ e: [`${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`] });
const CMPS = (a, b) => ({ multi: [{ sth: STH(a, "THZE") }, { sth: STH(b, "THZE") }], e: [`${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`], lab: `${a} ? ${b}` });
const ORDN = (l, desc) => { const s = [...l].sort((a, b) => desc ? b - a : a - b); return { e: [`${l.join(", ")}:`, s.map(x => `[${x}]`).join(desc ? " > " : " < ")], small: true }; };
const VN = (list, ex) => ({ head: ["V", "Zahl", "N"], ex: ex ? [0] : [], rows: list.map(n => [`[${n - 1}]`, String(n), `[${n + 1}]`]) });
const NB = u => n => [Math.floor(n / u) * u, Math.floor(n / u) * u + u];
const NZ = NB(10), NH = NB(100), NT = NB(1000);
const NTAB = (head, list, f, ex) => ({ head: [head, "Zahl", head], ex: ex ? [0] : [], rows: list.map(n => { const [a, b] = f(n); return [`[${a}]`, String(n), `[${b}]`]; }) });
const SPR = (n, f) => { const [a, b] = f(n); return { e: [`${n} + [${b - n}] = ${b}`, `${n} − [${n - a}] = ${a}`], small: true, lab: `Nachbarn ${n}` }; };
const NAEH = (n, f) => { const [a, b] = f(n); return { e: [`${n}: näher an [${n - a < b - n ? a : b}]`] }; };
const BIS = (a, z) => ({ e: [`${a} + [${z - a}] = ${z}`] });
const ZUR = (a, z) => ({ e: [`${a} − [${a - z}] = ${z}`] });
const DACH = (top, list) => ({ haus: { top: String(top), rows: list.map(a => `${a} + [${top - a}]`) }, lab: `Dach ${top}` });
const R4 = () => rnd(1001, 9989);

const PAGES = [
 /* S. 2 */
 { t: "Zählen in Einer- und Zehnerschritten",
   tip: { l: ["Welche Stelle verändert sich?", "Nur die eine Stelle zählt weiter."], eq: "1160, 1170, 1180, 1190, 1200" },
   tasks: [
    { lv: 1, txt: "Zähle in Einerschritten.", cols: 1, items: [REIHE(996, 1), REIHE(2097, 1), REIHE(5004, -1), REIHE(8999, 1)] },
    { lv: 1, txt: "Zähle in Zehnerschritten.", cols: 1, items: [REIHE(1160, 10), REIHE(3970, 10), REIHE(6030, -10), REIHE(4980, 10)] },
    { lv: 2, txt: "Setze fort.", cols: 1, items: [REIHE(1205, 1, 2), REIHE(6390, 10, 2), REIHE(7008, -1, 2), REIHE(4100, 1, 2)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[8732, "+", 1], [1456, "+", 1], [5666, "+", 1], [5745, "-", 1], [5844, "-", 1], [2833, "-", 1], [7914, "+", 10], [2138, "+", 10], [6491, "+", 10]]) },
   ], more: "zaehl" },
 /* S. 3 */
 { t: "Zählen in Hunderter- und Tausenderschritten",
   tip: { l: ["Welche Stelle verändert sich?", "Bei Hunderterschritten zählt die Hunderterstelle weiter."], eq: "1600, 1700, 1800, 1900, 2000" },
   tasks: [
    { lv: 1, txt: "Zähle in Hunderterschritten.", cols: 1, items: [REIHE(1600, 100), REIHE(4800, 100), REIHE(7300, -100), REIHE(9500, 100)] },
    { lv: 1, txt: "Zähle in Tausenderschritten.", cols: 1, items: [REIHE(1000, 1000), REIHE(2500, 1000), REIHE(10000, -1000), REIHE(3070, 1000)] },
    { lv: 2, txt: "Setze fort.", cols: 1, items: [REIHE(1205, 100, 2), REIHE(6390, 1000, 2), REIHE(7008, -100, 2), REIHE(4100, 100, 2)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[4007, "+", 100], [7439, "+", 100], [9269, "+", 100], [5877, "-", 100], [6743, "-", 100], [3252, "-", 100], [5470, "+", 1000], [6879, "+", 1000], [3445, "+", 1000]]) },
   ], more: "zaehl" },
 /* S. 4 */
 { t: "Zahlenstrahl: Einer und Zehner",
   tip: { l: ["Von Strich zu Strich: immer 1 mehr."] },
   tasks: [
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 1, items: [LUECK(2401, 1, [0]), LUECK(5996, 1, [0]), LUECK(9995, 1, [0])] },
    { lv: 1, txt: "Trage die fehlenden Zehnerzahlen ein.", cols: 1, items: [LUECK(1000, 10, [0]), LUECK(4970, 10, [0])] },
    { lv: 2, txt: "", cols: 1, items: [LUECK(7298, 1, [2]), LUECK(3150, 10, [3])] },
   ] },
 /* S. 5 */
 { t: "Zahlenstrahl: Hunderter und Tausender",
   tip: { l: ["Von Strich zu Strich: immer 100 mehr."] },
   tasks: [
    { lv: 1, txt: "Trage die fehlenden Hunderterzahlen ein.", cols: 1, items: [LUECK(2000, 100, [0]), LUECK(6700, 100, [0]), LUECK(9500, 100, [0])] },
    { lv: 1, txt: "Trage die fehlenden Tausenderzahlen ein.", cols: 1, items: [LUECK(0, 1000, [0]), LUECK(5000, 1000, [0])] },
    { lv: 2, txt: "", cols: 1, items: [LUECK(3400, 100, [1]), LUECK(1000, 1000, [2])] },
   ] },
 /* S. 6 */
 { t: "Fähnchen: Tausender",
   tip: { l: ["Von großem Strich zu großem Strich: 1000."] },
   tasks: [
    { lv: 1, txt: "Bei welchen Zahlen stehen die Fähnchen?", cols: 1, items: [FL(0, 10000, [2000, 4000, 5000, 7000, 9000], 1000)] },
    { lv: 2, txt: "Jetzt sind auch die Hunderter da. Ein kleiner Strich: 100.", cols: 1, items: [FL(0, 10000, [500, 2500, 4500, 6500, 8500], 100, THS), FL(0, 10000, [1200, 3700, 5100, 7800, 9300], 100, THS)] },
    { lv: 2, txt: "", cols: 1, items: [FL(0, 10000, [800, 2300, 4900, 6100, 9700], 100, THS), FL(0, 10000, [1600, 3300, 5400, 7200, 8800], 100, THS)] },
   ], more: "flt" },
 /* S. 7 */
 { t: "Fähnchen: Hunderter und Zehner",
   tip: { l: ["Hier ist ein kleiner Strich 100."], zs: ZS(3000, 4000, ["=3400"], { step: 100, lab: [3000, 4000] }) },
   tasks: [
    { lv: 1, txt: "Bei welchen Zahlen stehen die Fähnchen?", cols: 1, items: [FL(1000, 2000, [1300, 1600, 1800], 100), FL(4000, 5000, [4200, 4500, 4900], 100), FL(6000, 7000, [6100, 6400, 6700], 100)] },
    { lv: 2, txt: "Hier ist ein kleiner Strich 10.", cols: 1, items: [FL(2500, 2600, [2520, 2550, 2590], 10), FL(7100, 7200, [7130, 7160, 7180], 10), FL(4800, 4900, [4810, 4840, 4870], 10)] },
    { lv: 2, txt: "", cols: 1, items: [FL(3300, 3400, [3310, 3350, 3380], 10), FL(1200, 1300, [1220, 1270, 1290], 10)] },
   ], more: "flz" },
 /* S. 8 */
 { t: "Fähnchen: Einer",
   tip: { l: ["Hier ist ein kleiner Strich 1."], zs: ZS(5250, 5260, ["=5253"], { lab: [5250, 5260] }) },
   tasks: [
    { lv: 1, txt: "Bei welchen Zahlen stehen die Fähnchen?", cols: 1, items: [FL(1100, 1110, [1102, 1105, 1108], 1), FL(4350, 4360, [4351, 4354, 4359], 1), FL(6730, 6740, [6733, 6736, 6737], 1)] },
    { lv: 2, txt: "Hier geht der Strahl über einen Zehner.", cols: 1, items: [FL(2370, 2390, [2374, 2381, 2387], 1, [2370, 2380, 2390]), FL(8590, 8610, [8596, 8599, 8603], 1, [8590, 8600, 8610])] },
    { lv: 2, txt: "", cols: 1, items: [FL(3000, 3020, [3002, 3008, 3015], 1, [3000, 3010, 3020]), FL(1390, 1410, [1394, 1398, 1402], 1, [1390, 1400, 1410])] },
   ], more: "fle" },
 /* S. 9 */
 { t: "Die Mitte finden",
   tip: { l: ["Die Mitte von 0 und 2000 ist 1000.", "Das ist die Hälfte."], zs: ZS(0, 2000, [], { under: ["=0", "=1000", "=2000"], lab: [], step: 1000 }) },
   tasks: [
    { lv: 1, txt: "Welche Zahl liegt genau in der Mitte?", cols: 2, items: [[0, 4000], [0, 6000], [0, 8000], [0, 10000], [2000, 4000], [4000, 8000]].map(([a, b]) => MITTE(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[1000, 2000], [3000, 4000], [5000, 7000], [6000, 10000]].map(([a, b]) => MITTE(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[2000, 2200], [7000, 7400], [8000, 9000], [1500, 2500], [3000, 5000], [6000, 6200]].map(([a, b]) => MITTE(a, b)) },
   ], more: "mitte" },
 /* S. 10 */
 { t: "Kleiner, größer oder gleich?",
   tip: { l: ["Ich vergleiche zuerst die Tausender.", "Sind sie gleich, dann die Hunderter."], eq: "3480 &lt; 4120<br>5730 &gt; 5370" },
   tasks: [
    { lv: 1, txt: "Vergleiche mit der Stellentafel. Setze ein: <, > oder =.", cols: 2, items: [[3480, 4120], [5730, 5370], [2615, 2615], [8091, 8019]].map(([a, b]) => CMPS(a, b)) },
    { lv: 1, txt: "", cols: 4, items: [[4999, 5000], [7100, 7010], [3333, 3330], [6080, 6800], [9001, 9001], [1234, 2134], [5555, 5545], [8700, 8070]].map(([a, b]) => CMP(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[2468, 2486], [7300, 7030], [5100, 5010], [9990, 9909], [1001, 1010], [4444, 4440], [6200, 6020], [3800, 3880]].map(([a, b]) => CMP(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[1978, 9623], [3944, 3743], [4197, 6484], [5373, 8991], [4489, 8838], [8768, 2119], [8227, 5994], [8535, 3458]].map(([a, b]) => CMP(a, b)) },
   ], more: "cmp" },
 /* S. 11 */
 { t: "Zahlen ordnen",
   tasks: [
    { lv: 1, txt: "Ordne der Größe nach. Beginne mit der kleinsten Zahl.", cols: 1, items: [ORDN([4191, 7526, 2368]), ORDN([3750, 3915, 3286]), ORDN([6057, 6750, 6507])] },
    { lv: 1, txt: "Ordne der Größe nach. Beginne mit der größten Zahl.", cols: 1, items: [ORDN([6471, 2912, 7043], true), ORDN([3894, 3957, 3759], true)] },
    { lv: 2, txt: "Ordne mit vier Zahlen.", cols: 1, items: [ORDN([5081, 5810, 5018, 5108])] },
    { lv: 2, txt: "", cols: 1, items: [ORDN([8300, 3800, 8030]), ORDN([1999, 2001, 1990], true), ORDN([4567, 4657, 4576]), ORDN([7020, 7200, 7002], true)] },
   ], more: "ord" },
 /* S. 12 */
 { t: "Vorgänger und Nachfolger",
   tip: { l: ["Vorgänger: 1 weniger.", "Nachfolger: 1 mehr."], eq: "6004 · 6005 · 6006" },
   tasks: [
    { lv: 1, txt: "Vorgänger (V) und Nachfolger (N).", tables: [VN([2345, 4718, 6062, 8433], true), VN([1250, 5609, 7091, 3300])] },
    { lv: 2, txt: "Achtung bei den Nullen!", tables: [VN([2000, 4100, 6010]), VN([3999, 7099, 5009])] },
    { lv: 2, txt: "", tables: [VN([8242, 1717, 3622, 1000]), VN([1371, 9273, 1688, 2999])] },
   ], more: "vn" },
 /* S. 13 */
 { t: "Nachbarzehner",
   tip: { l: ["5253 hat die Nachbarzehner 5250 und 5260."], zs: ZS(5250, 5260, ["=5253"], { lab: [5250, 5260] }) },
   tasks: [
    { lv: 1, txt: "Schreibe beide Nachbarzehner (NZ) auf.", tables: [NTAB("NZ", [5253, 1238, 4612, 7085, 9341], NZ, true), NTAB("NZ", [2876, 6157, 3524, 8409, 1993], NZ)] },
    { lv: 1, txt: "Springe zu den Nachbarn.", cols: 2, items: [4523, 7368, 2911, 8085].map(n => SPR(n, NZ)) },
    { lv: 2, txt: "Welcher Nachbarzehner liegt näher?", cols: 3, items: [5253, 2876, 1238, 6157, 4612, 3524].map(n => NAEH(n, NZ)) },
    { lv: 2, txt: "", cols: 2, items: [6263, 5077].map(n => SPR(n, NZ)) },
   ], more: "nz" },
 /* S. 14 */
 { t: "Nachbarhunderter",
   tip: { l: ["3820 hat die Nachbarhunderter 3800 und 3900."], zs: ZS(3800, 3900, ["=3820"], { lab: [3800, 3900], step: 10 }) },
   tasks: [
    { lv: 1, txt: "Schreibe beide Nachbarhunderter (NH) auf.", tables: [NTAB("NH", [3820, 1450, 6730, 2190, 8310], NH, true), NTAB("NH", [4560, 7280, 9640, 5310, 1870], NH)] },
    { lv: 1, txt: "Springe zu den Nachbarn.", cols: 2, items: [4280, 6140, 2370, 7510].map(n => SPR(n, NH)) },
    { lv: 2, txt: "Welcher Nachbarhunderter liegt näher?", cols: 3, items: [3820, 4560, 1430, 7280, 6730, 9640].map(n => NAEH(n, NH)) },
    { lv: 2, txt: "", cols: 2, items: [6355, 6938].map(n => SPR(n, NH)) },
   ], more: "nh" },
 /* S. 15 */
 { t: "Nachbartausender",
   tip: { l: ["5200 hat die Nachbartausender 5000 und 6000."], zs: ZS(5000, 6000, ["=5200"], { lab: [5000, 6000], step: 100 }) },
   tasks: [
    { lv: 1, txt: "Schreibe beide Nachbartausender (NT) auf.", tables: [NTAB("NT", [5200, 1800, 3400, 6700, 8100], NT, true), NTAB("NT", [2500, 7300, 4900, 9600, 1100], NT)] },
    { lv: 1, txt: "Springe zu den Nachbarn.", cols: 2, items: [8400, 6800, 2700, 5900].map(n => SPR(n, NT)) },
    { lv: 2, txt: "Welcher Nachbartausender liegt näher?", cols: 3, items: [5200, 2300, 1800, 7300, 3400, 4900].map(n => NAEH(n, NT)) },
    { lv: 2, txt: "", cols: 2, items: [7169, 5300].map(n => SPR(n, NT)) },
   ], more: "nt" },
 /* S. 16 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Ergänze bis zum nächsten Tausender.", cols: 3, items: [1300, 2500, 3800, 4100, 5600, 6900, 7200, 8400, 9700].map(a => BIS(a, NT(a)[1])) },
    { lv: 1, txt: "Ergänze bis zum nächsten Hunderter.", cols: 3, items: [1230, 2570, 3810, 4460, 5690, 6920].map(a => BIS(a, NH(a)[1])) },
    { lv: 1, txt: "Zurück zum Tausender.", cols: 3, items: [1300, 2500, 3800, 4100, 5600, 6900].map(a => ZUR(a, NT(a)[0])) },
    { lv: 2, txt: "Ergänze zur Zahl auf dem Dach.", cols: 3, items: [DACH(1000, [300, 500, 800, 900]), DACH(2000, [1400, 1600, 1900, 1200]), DACH(5000, [4200, 4500, 4700, 4900])] },
    { lv: 2, txt: "", cols: 3, items: [DACH(7000, [6200, 6800, 6500]), DACH(9000, [8100, 8600, 8300]), DACH(10000, [9400, 9900, 9100])] },
   ], more: "bis" },
 /* S. 17 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Setze fort.", cols: 1, items: [REIHE(2997, 1), REIHE(4600, 100)] },
    { lv: 1, txt: "Trage ein.", cols: 1, items: [FL(3000, 4000, [3200, 3500, 3900], 100)] },
    { lv: 1, txt: "Setze ein: <, > oder =.", cols: 2, items: [CMP(4512, 4521), CMP(8090, 8009)] },
    { lv: 2, txt: "Vorgänger, Nachfolger und Nachbarhunderter.", tables: [VN([3600]), NTAB("NH", [3640], NH)] },
    { lv: 2, txt: "Welche Zahl liegt in der Mitte?", cols: 2, items: [MITTE(4000, 6000), MITTE(2000, 2200)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zähle in Schritten.", "Ich finde Zahlen am Zahlenstrahl.", "Ich vergleiche Zahlen.", "Ich finde Nachbarzahlen."] },
   ] },
];

const MORE = {
  zaehl: { cols: 1, n: 2, gen: () => { const s = [1, 10, 100, 1000][rnd(0, 3)]; return REIHE(rnd(1, 8) * 1000 + rnd(0, 9) * 100 + (s < 100 ? rnd(0, 9) * 10 : 0) + (s === 1 ? rnd(0, 9) : 0), rnd(0, 1) ? s : -s); } },
  flt: { cols: 1, n: 1, gen: () => FL(0, 10000, [1, 2, 3].map(() => rnd(1, 99) * 100).sort((a, b) => a - b).filter((v, i, a) => a.indexOf(v) === i), 100, THS) },
  flz: { cols: 1, n: 1, gen: () => { const a = rnd(10, 98) * 100; return FL(a, a + 100, [rnd(1, 3), rnd(4, 6), rnd(7, 9)].map(k => a + 10 * k), 10); } },
  fle: { cols: 1, n: 1, gen: () => { const a = rnd(100, 998) * 10; return FL(a, a + 10, [rnd(1, 3), rnd(4, 6), rnd(7, 9)].map(k => a + k), 1); } },
  mitte: { cols: 2, n: 2, gen: () => { const a = rnd(1, 8) * 1000, d = [200, 400, 1000, 2000][rnd(0, 3)]; return MITTE(a, a + d); } },
  cmp: { cols: 4, n: 4, gen: () => { const a = R4(), d = [1, 9, 90, 900, 0][rnd(0, 4)]; return rnd(0, 1) ? CMP(a, a + d) : CMP(a + d, a); } },
  ord: { cols: 1, n: 1, gen: () => ORDN([R4(), R4(), R4()]) },
  vn: { cols: 3, n: 3, gen: () => { const n = R4(); return { e: [`[${n - 1}] | ${n} | [${n + 1}]`] }; } },
  nz: { cols: 2, n: 2, gen: () => SPR(R4(), NZ) },
  nh: { cols: 2, n: 2, gen: () => SPR(rnd(101, 998) * 10, NH) },
  nt: { cols: 2, n: 2, gen: () => SPR(rnd(11, 98) * 100, NT) },
  bis: { cols: 3, n: 3, gen: () => { const a = rnd(11, 98) * 100; return BIS(a, NT(a)[1]); } },
};
