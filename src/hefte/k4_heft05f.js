/* Klasse 4 · Heft 5 F · Rechnen bis 10 000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft05F_Rechnen_bis_10_000.pdf (+ Lösung). Seite i = Papierseite i+2.
   step: "t" = erst bis zum Tausender (geführt) · "th" = erst die Tausender, dann die Hunderter · gorder für vier Zeilen */
const HEFT = {
  id: "k4heft05f", nr: "5 F", klasse: 4, version: 1,
  title: "Rechnen bis 10 000",
  sub: "Kleine Aufgabe, Tausenderfreunde, über den Tausender, Tausender und Hunderter · in kleinen Schritten",
  tool: ["stt", "zs"],
  hint: "Tipp: Denk dir die Nullen weg und rechne mit Hundertern. Beim Überschreiten: erst bis zum Tausender, dann weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Kleine Aufgabe (Hunderter als Einheit) → Hunderter dazu und weg → Tausenderfreunde → über den Tausender mit vorgegebenen Teilschritten → Tausender dazu und weg → Tausender und Hunderter → vom vollen Tausender subtrahieren → Stellenwerte."],
    ["Typische Hürden", "Typisch ist 800 + 400 = 1200, aber 1800 + 400 = 1120: Die Stellen werden verwechselt. Hunderterplatten und Tausenderwürfel legen lassen. · Beim Subtrahieren vom Tausender (5000 − 1800) hilft das Ergänzen: 1800 + 200 = 2000, + 3000 = 5000."],
    ["Interaktive Umsetzung", "Aufgaben in Schritten werden Lücke für Lücke in Rechenreihenfolge geführt. „Zeichne einen Rechenstrich“: Zwischenzahl und Sprünge werden in den vorgezeichneten Rechenstrich eingetragen."],
  ],
};
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const FEHLT = list => list.map(([a, o, b]) => ({ e: [E(a, o, b, "ar")] }));
const KL = (a, o, b) => ({ e: [E(a / 100, o, b / 100), E(a, o, b)], small: true, lab: `kleine Aufgabe ${a} ${M(o)} ${b}` });
const ROW3 = (a, o, b) => [0, 1, 2].map(k => ({ e: [E(a, o, b + k * Math.sign(b) * (b >= 100 ? 100 : 1))] }));
const BIS = (a, z) => ({ e: [`${a} + [${z - a}] = ${z}`] });
const ZUR = (a, z) => ({ e: [`${a} − [${a - z}] = ${z}`] });
const ZERL = (a, b) => { const f = 1000 - a % 1000; return { e: [`${a} + ${b}:   ${b} = [${f}] + [${b - f}]`], small: true, lab: `zerlegen ${a} + ${b}` }; };
/** über den Tausender in zwei Schritten; lvl 1 = Schritte vorgegeben, 2 = Lücken */
const UEB = (a, o, b, lvl = 2) => { const f = o === "+" ? 1000 - a % 1000 : a % 1000, m = calc(a, o, f), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, lvl <= 1 ? `${a} ${M(o)} ${f} = [${m}]` : `${a} ${M(o)} [${f}] = [${m}]`, `[${m}] ${M(o)} ${lvl <= 1 ? b - f : `[${b - f}]`} = [${r}]`], step: "t", small: true, lab: `${a} ${M(o)} ${b} in Schritten` }; };
/** Rechenstrich über den Tausender; j "gg" = Sprünge vorgegeben, "bb" = selbst */
const RSU = (a, o, b, j) => { const f = o === "+" ? 1000 - a % 1000 : a % 1000; return { ...(o === "+" ? RSP(a, [f, b - f], { j }) : RSM(a, [f, b - f], { j })), e: [E(a, o, b)] }; };
/** erst Tausender, dann Hunderter */
const TH = (a, o, b) => { const T = b - b % 1000, H = b % 1000, m = calc(a, o, T), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, `${a} ${M(o)} ${T} = [${m}]`, `[${m}] ${M(o)} ${H} = [${r}]`], step: "th", small: true, lab: `${a} ${M(o)} ${b} in Schritten` }; };
/** Tausender, dann Hunderter mit Übergang (vier Zeilen) */
const TH3 = (a, o, b) => { const T = b - b % 1000, H = b % 1000, m1 = calc(a, o, T), f = o === "+" ? 1000 - m1 % 1000 : m1 % 1000, m2 = calc(m1, o, f), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, `${a} ${M(o)} ${T} = [${m1}]`, `[${m1}] ${M(o)} [${f}] = [${m2}]`, `[${m2}] ${M(o)} [${H - f}] = [${r}]`], gorder: [[1, "Erst die Tausender."], [2, "Jetzt bis zum Tausender."], [3, "Jetzt der Rest der Hunderter."], [0, "Schreibe das Ergebnis in die Aufgabe."]], small: true, lab: `${a} ${M(o)} ${b} in Schritten` }; };
/** vom Tausender subtrahieren: erst die Tausender weg, dann die Hunderter */
const VT = (a, b) => { const T = b - b % 1000, H = b % 1000, m = a - T;
  return { e: [`${a} − ${b} = [${a - b}]`, `${a} − ${T} = [${m}]`, `[${m}] − ${H} = [${a - b}]`], step: "th", small: true, lab: `${a} − ${b} in Schritten` }; };
const STELLE = (a, o, list) => ({ e: list.map(b => E(a, o, b)), small: true, lab: `Stellen ${a}` });
const RH = () => rnd(11, 89) * 100;

const PAGES = [
 /* S. 2 */
 { t: "Die kleine Aufgabe hilft",
   tip: { l: ["Ich denke mir die Nullen weg", "und rechne mit Hundertern."], eq: "12 + 3 = 15<br>1200 + 300 = 1500" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[1200, "+", 300], [2400, "+", 500], [3100, "+", 600], [4700, "-", 200], [5800, "-", 300], [6900, "-", 400]].map(([a, o, b]) => KL(a, o, b)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[3200, "+", 100], [4400, "+", 100], [4100, "+", 600], [4100, "+", 500], [8100, "+", 400], [3700, "+", 100], [8800, "-", 800], [7700, "-", 600], [8200, "-", 100], [3800, "-", 800], [5800, "-", 300], [5900, "-", 500]]) },
    { lv: 2, txt: "", cols: 3, items: [[3200, "+", 200], [7200, "+", 600], [8500, "+", 400], [8800, "-", 300], [8700, "-", 600], [6700, "-", 100]].map(([a, o, b]) => KL(a, o, b)) },
    { lv: 2, txt: "", cols: 3, items: L([[1300, "+", 500], [7800, "-", 100], [9500, "-", 400], [1700, "-", 700], [8200, "+", 700], [7800, "-", 800], [2400, "+", 400], [6200, "+", 100], [2600, "-", 600]]) },
   ], more: "kl" },
 /* S. 3 */
 { t: "Hunderter dazu",
   tip: { l: ["Nur die Hunderter verändern sich.", "Die Tausender bleiben."], eq: "3400 + 500 = 3900" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[4100, "+", 700], [7500, "+", 200], [6100, "+", 600], [7300, "+", 500], [1200, "+", 700], [4100, "+", 400], [3200, "+", 700], [7100, "+", 600], [7300, "+", 300]]) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: FEHLT([[7500, "+", 100], [4500, "+", 200], [1100, "+", 800], [7300, "+", 500], [5300, "+", 500], [4400, "+", 400]]) },
    { lv: 2, txt: "Was fällt dir auf?", cols: 3, items: [2100, 5300, 7200].map(a => ({ e: [1, 2, 3].map(k => E(a, "+", 100 * k)), small: true, lab: `Päckchen ${a}` })) },
    { lv: 2, txt: "", cols: 3, items: L([[7100, "+", 300], [3200, "+", 600], [2100, "+", 300], [4100, "+", 700], [2300, "+", 400], [3200, "+", 500], [2200, "+", 600], [2400, "+", 300], [5300, "+", 400]]) },
   ], more: "hdazu" },
 /* S. 4 */
 { t: "Hunderter weg",
   tip: { l: ["Nur die Hunderter verändern sich.", "Die Tausender bleiben."], eq: "3900 − 500 = 3400" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[6400, "-", 400], [3800, "-", 100], [8900, "-", 900], [4900, "-", 100], [5400, "-", 100], [6700, "-", 100], [8700, "-", 100], [2900, "-", 300], [9800, "-", 300]]) },
    { lv: 1, txt: "Welche Zahl fehlt?", cols: 3, items: FEHLT([[4900, "-", 400], [2900, "-", 800], [3400, "-", 200], [1600, "-", 500], [9900, "-", 400], [7700, "-", 300]]) },
    { lv: 2, txt: "Was fällt dir auf?", cols: 3, items: [2900, 5800, 7600].map(a => ({ e: [1, 2, 3].map(k => E(a, "-", 100 * k)), small: true, lab: `Päckchen ${a}` })) },
    { lv: 2, txt: "", cols: 3, items: L([[8800, "-", 300], [8700, "-", 300], [1600, "-", 100], [2300, "-", 100], [1900, "-", 200], [8900, "-", 800], [8600, "-", 200], [6800, "-", 700], [4600, "-", 100]]) },
   ], more: "hweg" },
 /* S. 5 */
 { t: "Tausenderfreunde",
   tip: { l: ["Bis zum nächsten Tausender:", "Wie viel fehlt?"], eq: "800 + 200 = 1000<br>2300 + 700 = 3000" },
   tasks: [
    { lv: 1, txt: "Bis zum nächsten Tausender.", cols: 3, items: [800, 600, 1300, 2700, 3400, 4900, 5100, 6600, 7800, 8200, 9500, 300].map(a => BIS(a, a - a % 1000 + 1000)) },
    { lv: 1, txt: "Zurück zum Tausender.", cols: 3, items: [1400, 2200, 3700, 4100, 5600, 6300, 7900, 8500, 9200].map(a => ZUR(a, a - a % 1000)) },
    { lv: 2, txt: "Zerlege so, dass du bis zum Tausender kommst.", cols: 2, items: [[6800, 500], [7900, 200], [8900, 600], [2500, 900], [7700, 900], [1800, 600]].map(([a, b]) => ZERL(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [3300, 4800, 2200, 8800, 3500, 2700, 5500, 8900, 5800].map(a => BIS(a, a - a % 1000 + 1000)) },
   ], more: "freunde" },
 /* S. 6 */
 { t: "Über den Tausender: plus",
   tip: { l: ["Erst bis zum Tausender, dann weiter."], rs: RSP(800, [200, 400], { p: "ggg", j: "gg" }), eq: "800 + 600 = 1400" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[1500, 700], [3600, 500], [1400, 800]].map(([a, b]) => UEB(a, "+", b, 1)) },
    { lv: 1, txt: "", cols: 3, items: [[4800, 500], [5700, 500], [8600, 800]].map(([a, b]) => UEB(a, "+", b, 2)) },
    { lv: 2, txt: "Die Sprünge sind schon da.", cols: 2, items: [RSU(3900, "+", 500, "gg"), RSU(5700, "+", 700, "gg")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[5800, "+", 500], [2900, "+", 200], [3700, "+", 500], [1800, "+", 700], [4600, "+", 600], [8800, "+", 800]]) },
    { lv: 3, txt: "Zeichne einen Rechenstrich.", cols: 2, items: [RSU(2300, "+", 800, "bb"), RSU(7400, "+", 800, "bb")] },
   ], more: "uebp" },
 /* S. 7 */
 { t: "Über den Tausender: minus",
   tip: { l: ["Erst zurück zum Tausender, dann weiter."], rs: RSM(1400, [400, 200], { p: "ggg", j: "gg" }), eq: "1400 − 600 = 800" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[9100, 200], [9400, 700], [3700, 800]].map(([a, b]) => UEB(a, "-", b, 1)) },
    { lv: 1, txt: "", cols: 3, items: [[8300, 900], [1300, 900], [9100, 800]].map(([a, b]) => UEB(a, "-", b, 2)) },
    { lv: 2, txt: "Die Sprünge sind schon da.", cols: 2, items: [RSU(8100, "-", 400, "gg"), RSU(7700, "-", 800, "gg")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[3200, "-", 800], [1100, "-", 600], [3400, "-", 500], [1500, "-", 700], [8100, "-", 200], [5100, "-", 900]]) },
    { lv: 3, txt: "Zeichne einen Rechenstrich.", cols: 2, items: [RSU(8100, "-", 300, "bb"), RSU(3500, "-", 700, "bb")] },
   ], more: "uebm" },
 /* S. 8 */
 { t: "Tausender dazu und weg",
   tip: { l: ["Nur die Tausender verändern sich."], eq: "2600 + 3000 = 5600<br>7500 − 2000 = 5500" },
   tasks: [
    { lv: 1, txt: "Tausender dazu.", cols: 3, items: L([[5900, "+", 1000], [5900, "+", 2000], [5500, "+", 1000], [3400, "+", 2000], [6500, "+", 2000], [4800, "+", 2000], [3800, "+", 3000], [4300, "+", 3000], [4900, "+", 3000]]) },
    { lv: 1, txt: "Tausender weg.", cols: 3, items: L([[7500, "-", 2000], [8100, "-", 1000], [4900, "-", 1000], [5900, "-", 1000], [4500, "-", 1000], [5900, "-", 2000], [8500, "-", 3000], [5600, "-", 2000], [7400, "-", 1000]]) },
    { lv: 2, txt: "Gemischt.", cols: 3, items: L([[5100, "-", 3000], [6500, "+", 1000], [6200, "-", 3000], [6900, "+", 2000], [8700, "-", 3000], [3800, "-", 1000], [4600, "+", 1000], [6500, "+", 2000], [5100, "-", 1000], [4800, "+", 1000], [4200, "-", 3000], [1100, "+", 2000]]) },
   ], more: "tdazu" },
 /* S. 9 */
 { t: "Tausender und Hunderter addieren",
   tip: { l: ["Erst die Tausender dazu,", "dann die Hunderter."], rs: RSP(2100, [5000, 700], { p: "ggg", j: "gg" }), eq: "2100 + 5700 = 7800" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[4200, 3300], [1100, 6100], [7500, 1200], [7700, 2100], [4500, 5300], [4500, 5400]].map(([a, b]) => TH(a, "+", b)) },
    { lv: 2, txt: "Mit Übergang: Die Hunderter rechne ich in zwei Schritten.", cols: 3, items: [[3300, 3800], [2300, 2800], [5700, 2400]].map(([a, b]) => TH3(a, "+", b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[3400, "+", 6200], [3700, "+", 3100], [2500, "+", 1100], [5100, "+", 3300], [2100, "+", 6500], [1100, "+", 5300], [3200, "+", 2100], [3200, "+", 1600], [2300, "+", 4600]]) },
    { lv: 3, txt: "", cols: 3, items: L([[3900, "+", 1700], [4400, "+", 2800], [3500, "+", 3900]]) },
   ], more: "thp" },
 /* S. 10 */
 { t: "Tausender und Hunderter subtrahieren",
   tip: { l: ["Erst die Tausender weg,", "dann die Hunderter."], rs: RSM(7600, [2000, 400], { p: "ggg", j: "gg" }), eq: "7600 − 2400 = 5200" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[4700, 1100], [7500, 3300], [8900, 2800], [7500, 2300], [6600, 2300], [3700, 1400]].map(([a, b]) => TH(a, "-", b)) },
    { lv: 2, txt: "Mit Übergang: Die Hunderter rechne ich in zwei Schritten.", cols: 3, items: [[9100, 5400], [8200, 6500], [7600, 5800]].map(([a, b]) => TH3(a, "-", b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[5700, "-", 2600], [8900, "-", 1300], [9300, "-", 3100], [3300, "-", 2200], [3900, "-", 2200], [7900, "-", 6400], [6500, "-", 1300], [8900, "-", 5100], [4300, "-", 3100]]) },
    { lv: 3, txt: "", cols: 3, items: L([[5200, "-", 1600], [9500, "-", 1900], [9500, "-", 3600]]) },
   ], more: "thm" },
 /* S. 11 */
 { t: "Vom Tausender subtrahieren",
   tip: { l: ["Erst die Tausender weg,", "dann die Hunderter."], eq: "8000 − 7500 = 500" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[1000, "-", 100], [2000, "-", 200], [5000, "-", 400], [1000, "-", 300], [2000, "-", 500], [5000, "-", 700], [1000, "-", 600], [2000, "-", 900], [5000, "-", 800]]) },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[4000, 2900], [6000, 2400], [6000, 4100], [4000, 3600], [7000, 2100], [6000, 5900]].map(([a, b]) => VT(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[7000, "-", 3600], [5000, "-", 1400], [7000, "-", 2300], [9000, "-", 2700], [6000, "-", 1500], [9000, "-", 6400], [8000, "-", 1900], [8000, "-", 6300], [7000, "-", 6900]]) },
   ], more: "vt" },
 /* S. 12 */
 { t: "Welche Stelle verändert sich?",
   tip: { l: ["Ich schaue: Welche Stelle verändert sich?"], eq: "3254 + 4000 = 7254<br>3254 + 40 = 3294" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [STELLE(4312, "+", [1000, 100, 10, 1]), STELLE(6524, "+", [2000, 200, 20, 2])] },
    { lv: 1, txt: "", cols: 2, items: [STELLE(8765, "-", [3000, 300, 30, 3]), STELLE(5948, "-", [4000, 400, 40, 4])] },
    { lv: 2, txt: "", cols: 2, items: [STELLE(2137, "+", [5000, 500, 50]), STELLE(9682, "-", [1000, 100, 10]), STELLE(3421, "+", [30, 3000, 300]), STELLE(7759, "-", [5, 500, 5000]), STELLE(1586, "+", [2000, 200, 2]), STELLE(6473, "-", [60, 6000, 600])] },
   ], more: "stelle" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[2400, "+", 300], [5800, "-", 600], [3000, "+", 4000], [7100, "-", 2000]]) },
    { lv: 1, txt: "Tausenderfreunde.", cols: 3, items: [700, 2400, 5900].map(a => BIS(a, a - a % 1000 + 1000)) },
    { lv: 2, txt: "Rechne in Schritten.", cols: 2, items: [UEB(800, "+", 500), UEB(3200, "-", 700)] },
    { lv: 2, txt: "Rechne.", cols: 2, items: L([[4300, "+", 2500], [6000, "-", 1400]]) },
    { lv: 2, txt: "Welche Stelle verändert sich? Rechne.", cols: 2, items: [STELLE(5127, "+", [300, 3000]), STELLE(8462, "-", [40, 4000])] },
    { lv: 2, txt: "", cols: 2, items: L([[5000, "-", 1300], [9000, "-", 2600]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich nutze die kleine Aufgabe.", "Ich kenne die Tausenderfreunde.", "Ich rechne über den Tausender."] },
   ] },
];

const MORE = {
  kl: { cols: 3, n: 3, gen: () => { const a = rnd(11, 89) * 100, b = rnd(1, 9 - Math.floor(a / 100) % 10 || 1) * 100; return rnd(0, 1) || a % 1000 < b ? KL(a, "+", Math.min(b, 1000 - a % 1000 - 100 || 100)) : KL(a, "-", b); } },
  hdazu: { cols: 3, n: 3, gen: () => { const a = rnd(1, 8) * 1000 + rnd(1, 5) * 100; return { e: [E(a, "+", rnd(1, 9 - Math.floor(a / 100) % 10) * 100)] }; } },
  hweg: { cols: 3, n: 3, gen: () => { const a = rnd(1, 9) * 1000 + rnd(4, 9) * 100; return { e: [E(a, "-", rnd(1, Math.floor(a / 100) % 10) * 100)] }; } },
  freunde: { cols: 3, n: 3, gen: () => { const a = RH(); return a % 1000 ? BIS(a, a - a % 1000 + 1000) : BIS(a + 300, a + 1000); } },
  uebp: { cols: 3, n: 3, gen: () => { const a = rnd(1, 8) * 1000 + rnd(5, 9) * 100; return UEB(a, "+", rnd(11 - Math.floor(a / 100) % 10, 9) * 100); } },
  uebm: { cols: 3, n: 3, gen: () => { const a = rnd(2, 9) * 1000 + rnd(1, 4) * 100; return UEB(a, "-", rnd(Math.floor(a / 100) % 10 + 1, 9) * 100); } },
  tdazu: { cols: 3, n: 3, gen: () => { const a = rnd(2, 6) * 1000 + rnd(1, 9) * 100; return { e: [E(a, rnd(0, 1) ? "+" : "-", rnd(1, 2) * 1000)] }; } },
  thp: { cols: 3, n: 3, gen: () => TH(rnd(1, 4) * 1000 + rnd(1, 4) * 100, "+", rnd(1, 4) * 1000 + rnd(1, 4) * 100) },
  thm: { cols: 3, n: 3, gen: () => TH(rnd(6, 9) * 1000 + rnd(5, 9) * 100, "-", rnd(1, 4) * 1000 + rnd(1, 4) * 100) },
  vt: { cols: 3, n: 3, gen: () => { const a = rnd(4, 9) * 1000; return VT(a, rnd(1, a / 1000 - 1) * 1000 + rnd(1, 9) * 100); } },
  stelle: { cols: 2, n: 2, gen: () => { const a = rnd(1, 5) * 1000 + rnd(1, 5) * 100 + rnd(1, 5) * 10 + rnd(1, 5), d = rnd(1, 4); return STELLE(a, "+", [1000 * d, 100 * d, 10 * d, d]); } },
};
