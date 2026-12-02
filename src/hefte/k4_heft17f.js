/* Klasse 4 · Heft 17 F · Halbschriftlich dividieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft17F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   HDN(a, b, Teile, frei): Teilaufgaben untereinander, der letzte Teil darf einen Rest lassen; frei = Teile selbst finden */
const HEFT = {
  id: "k4heft17f", nr: "17 F", klasse: 4, version: 1,
  title: "Halbschriftlich dividieren",
  sub: "Hilfsaufgaben, geschickt zerlegen, Teilaufgaben, Rest, Muster · in kleinen Schritten",
  tool: ["hze"],
  hint: "Tipp: Welche Zahl in der Nähe kann ich gut teilen? Die teile ich zuerst.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Hilfsaufgaben aus dem Einmaleins → geschickt zerlegen in durch den Divisor teilbare Teile → halbschriftlich mit vorgegebenen Teilaufgaben (Hunderter, Tausender, Einer) → Rest → Muster im Kopf → Übung ohne Hilfe."],
    ["Typische Hürden", "Kinder zerlegen nach Stellenwerten (3900 = 3000 + 900) statt nach Teilbarkeit. Die Frage „Welche Zahl in der Nähe kann ich gut teilen?“ hilft. · Beim Zusammensetzen werden Teilergebnisse falsch addiert oder der Rest vergessen. Probe mit der Multiplikation anregen."],
    ["Interaktive Umsetzung", "Beim Zerlegen ist der zweite Teil vorgegeben, das Kind sucht die gut teilbare Zahl. Bei den Teilaufgaben führt die geführte Reihenfolge: erst die Teile, dann das Zusammensetzen. Bei den Mustern wird die passende Beschreibung angetippt."],
  ],
};
const G = fmtN, B = n => `[${G(n)}]`;
const q = (a, b) => Math.floor(a / b), rr = (a, b) => a % b;
const DV = (a, b) => `${G(a)} : ${b} = ${B(a / b)}`;
const L = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const HILF = (a, b, m) => ({ e: [`${a} : ${b} = [${a / b}] → ${G(a * m)} : ${b} = ${B(a * m / b)}`] });
const ZER = (n, b, a1) => ({ e: [`${n} = [${a1}] + ${n - a1}`], lab: `${n} zerlegen, durch ${b} teilbar`, html: `<span class="small" style="color:#666">Teile durch ${b} teilbar</span>` });
/** halbschriftlich mit Teilaufgaben */
const HDN = (a, b, parts, frei = false) => { const Q = q(a, b), R = rr(a, b), n = parts.length;
  const lines = parts.map((p, i) => { const last = i === n - 1, rest = last && R ? ` R [${R}]` : "";
    return `${frei ? B(p) : G(p)} : ${b} = [${q(p, b)}]${rest}`; });
  return { e: [`${G(a)} : ${b} = [${Q}]${R ? ` R [${R}]` : ""}`, ...lines, `${parts.map(p => `[${q(p, b)}]`).join(" + ")} = [${Q}]`], small: true, lab: `${a} : ${b} in Teilaufgaben`,
    gorder: [...parts.map((p, i) => [i + 1, frei ? (i ? "Teile den nächsten Teil." : `Spalte eine gute Zahl ab, die sich durch ${b} teilen lässt.`) : `Rechne ${G(p)} : ${b}.`]), [n + 1, [...parts.map((_, i) => `Schreibe das ${i + 1}. Teilergebnis ab.`), "Addiere."]], [0, "Schreibe das Ergebnis in die Aufgabe."]] }; };
const BESCHR = ["Der Quotient wird immer um 100 größer.", "Der Quotient bleibt gleich.", "Der Quotient wird immer um 1 größer."];
const PAK = (list, ok) => ({ e: list.map(([a, b]) => DV(a, b)), choice: { q: "", opts: BESCHR, ok }, small: true, lab: `Päckchen ${list[0].join(" : ")}` });
/** gute Zerlegung für MORE: größte durch b teilbare „runde“ Zahl */
const split = (a, b) => { const u = a >= 1000 ? 100 : 10; let f = Math.floor(a / (b * u)) * b * u; return f > 0 && f < a ? f : null; };

const PAGES = [
 /* S. 2 */
 { t: "Mit Hilfsaufgaben",
   tip: { l: ["36 : 6 = 6.", "Dann ist 3600 : 6 = 600."], eq: "36 : 6 = 6 → 3600 : 6 = 600" },
   tasks: [
    { lv: 1, txt: "Nutze die Hilfsaufgabe.", cols: 2, items: [[28, 4, 100], [45, 5, 100], [24, 3, 10], [56, 7, 100], [18, 2, 1000], [63, 9, 10], [32, 8, 100]].map(x => HILF(...x)) },
    { lv: 2, txt: "", cols: 2, items: [[72, 8, 10], [81, 9, 100], [15, 5, 1000], [8, 2, 10], [20, 4, 100], [48, 8, 1000], [20, 5, 10], [30, 5, 100], [27, 9, 1000], [24, 6, 10]].map(x => HILF(...x)) },
   ], more: "hilf" },
 /* S. 3 */
 { t: "Geschickt zerlegen",
   tip: { l: ["3900 : 6. Welche Zahl in der Nähe kann ich gut durch 6 teilen?", "3600!"], eq: "3900 = 3600 + 300" },
   tasks: [
    { lv: 1, txt: "Zerlege geschickt. Der erste Teil lässt sich gut teilen.", cols: 3, items: [[2600, 4, 2400], [4700, 5, 4500], [3600, 8, 3200], [1100, 2, 1000], [6800, 8, 6400], [2900, 5, 2500], [3000, 4, 2800]].map(x => ZER(...x)) },
    { lv: 2, txt: "", cols: 3, items: [[4380, 6, 4200], [2370, 3, 2100], [2340, 6, 1800], [6930, 9, 6300], [1320, 4, 1200], [2850, 5, 2500], [760, 2, 600], [4740, 6, 4200], [3850, 7, 3500]].map(x => ZER(...x)) },
    { lv: 2, txt: "Dividiere im Kopf.", cols: 3, items: L([[1040, 8], [5460, 7], [2490, 3], [840, 2], [2000, 5], [2550, 5]]) },
   ], more: "zer" },
 /* S. 4 */
 { t: "Teilaufgaben mit Hundertern",
   tip: { l: ["Erst 3600 : 6 = 600, dann 300 : 6 = 50.", "Danach addiere ich."], eq: "3900 : 6 = 650" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben helfen dir.", cols: 2, items: [[2600, 4, [2400, 200]], [4700, 5, [4500, 200]], [3600, 8, [3200, 400]], [1100, 2, [1000, 100]]].map(([a, b, p]) => HDN(a, b, p)) },
    { lv: 2, txt: "", cols: 2, items: [[4480, 8, [4000, 480]], [2340, 6, [1800, 540]], [3420, 9, [2700, 720]], [6230, 7, [5600, 630]]].map(([a, b, p]) => HDN(a, b, p)) },
   ], more: "hd" },
 /* S. 5 */
 { t: "Mit Tausendern",
   tip: { l: ["4200 : 2: erst 4000 : 2, dann 200 : 2."], eq: "2000 + 100 = 2100" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben helfen dir.", cols: 2, items: [[4200, 2, [4000, 200]], [6300, 3, [6000, 300]], [8400, 4, [8000, 400]], [5500, 5, [5000, 500]]].map(([a, b, p]) => HDN(a, b, p)) },
    { lv: 2, txt: "", cols: 2, items: [[8600, 2, [8000, 600]], [6000, 4, [4000, 2000]], [7200, 3, [6000, 1200]], [9600, 3, [9000, 600]]].map(([a, b, p]) => HDN(a, b, p)) },
   ], more: "hd" },
 /* S. 6 */
 { t: "Mit Einern",
   tip: { l: ["2010 : 2: Ich zerlege in 2000 und 10."], eq: "1000 + 5 = 1005" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben helfen dir.", cols: 2, items: [[2010, 2, [2000, 10]], [1040, 4, [800, 240]], [3060, 6, [3000, 60]], [4040, 5, [4000, 40]], [3021, 3, [3000, 21]], [8036, 4, [8000, 36]]].map(([a, b, p]) => HDN(a, b, p)) },
    { lv: 2, txt: "", cols: 2, items: [[5725, 5, [5000, 500, 200, 25]], [5820, 3, [3000, 2700, 120]], [8208, 6, [6000, 1800, 360, 48]], [3009, 3, [3000, 9]]].map(([a, b, p]) => HDN(a, b, p)) },
   ], more: "hd" },
 /* S. 7 */
 { t: "Mit Rest",
   tip: { l: ["Am Ende bleibt etwas übrig.", "Das ist der Rest."], eq: "2347 : 5 = 469 R 2" },
   tasks: [
    { lv: 1, txt: "Dividiere mit Rest.", cols: 2, items: [[2347, 5, [2000, 300, 47]], [1630, 7, [1400, 210, 20]], [2605, 4, [2400, 200, 5]], [1283, 6, [1200, 60, 23]]].map(([a, b, p]) => HDN(a, b, p)) },
    { lv: 2, txt: "", cols: 2, items: [[1768, 3, [1500, 240, 28]], [5429, 9, [5400, 29]], [1091, 3, [900, 180, 11]], [4021, 9, [3600, 360, 61]], [388, 3, [300, 60, 28]], [1755, 7, [1400, 355]]].map(([a, b, p]) => HDN(a, b, p)) },
   ], more: "hdr" },
 /* S. 8 */
 { t: "Im Kopf dividieren",
   tip: { l: ["Ich vergleiche die Aufgaben.", "Was fällt mir auf?"] },
   tasks: [
    { lv: 1, txt: "Dividiere im Kopf. Welche Beschreibung passt? Tippe an.", cols: 3, items: [PAK([[2100, 3], [2400, 3], [2700, 3]], 0), PAK([[1200, 4], [1500, 5], [1800, 6]], 1), PAK([[2000, 2], [2002, 2], [2004, 2]], 2)] },
    { lv: 1, txt: "Dividiere im Kopf.", cols: 3, items: L([[4800, 8], [3600, 4], [6300, 9], [2500, 5], [4200, 6], [5600, 7]]) },
    { lv: 2, txt: "", cols: 3, items: L([[1600, 4], [5400, 9], [2000, 5], [900, 3], [2400, 6], [6300, 7], [6400, 8], [2800, 7], [7200, 9]]) },
    { lv: 2, txt: "Dividiere im Kopf.", cols: 3, items: L([[1620, 6], [5200, 8], [1230, 3]]) },
   ], more: "kopf" },
 /* S. 9 */
 { t: "Üben",
   tip: { l: ["Erst die Teile teilen,", "dann die Teilergebnisse addieren."] },
   tasks: [
    { lv: 1, txt: "Dividiere halbschriftlich.", cols: 2, items: [[1512, 7, [1400, 70, 42]], [1728, 4, [1600, 120, 8]], [2464, 4, [2400, 40, 24]], [3605, 7, [3500, 70, 35]]].map(([a, b, p]) => HDN(a, b, p)) },
    { lv: 2, txt: "", cols: 2, items: [[862, 2, [800, 60, 2]], [1866, 6, [1800, 60, 6]], [1595, 5, [1500, 50, 45]], [2384, 4, [2000, 360, 24]]].map(([a, b, p]) => HDN(a, b, p)) },
    { lv: 2, txt: "Dividiere im Kopf.", cols: 3, items: L([[8460, 9], [4920, 6], [2520, 6]]) },
   ], more: "hdf" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Nutze die Hilfsaufgabe.", cols: 2, items: [HILF(42, 6, 100), HILF(35, 5, 100)] },
    { lv: 1, txt: "Zerlege geschickt.", cols: 3, items: [ZER(2600, 4, 2400), ZER(4700, 5, 4500), ZER(3900, 3, 3000)] },
    { lv: 2, txt: "Dividiere halbschriftlich.", cols: 2, items: [HDN(1848, 4, [1600, 240, 8]), HDN(3624, 6, [3600, 24])] },
    { lv: 2, txt: "Mit Rest.", cols: 2, items: [HDN(2347, 5, [2000, 300, 47]), HDN(1630, 7, [1400, 210, 20])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich nutze Hilfsaufgaben.", "Ich zerlege geschickt.", "Ich dividiere halbschriftlich, auch mit Rest."] },
   ] },
];

const MORE = {
  hilf: { cols: 2, n: 2, gen: () => { const b = rnd(2, 9), k = rnd(2, 9); return HILF(b * k, b, [10, 100, 1000][rnd(0, 2)]); } },
  zer: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9), f = b * rnd(2, 9) * 100, r = b * rnd(1, 4) * 10; return ZER(f + r, b, f); } },
  hd: { cols: 2, n: 2, gen: () => { const b = rnd(2, 9), f = b * rnd(2, 9) * 100, r = b * rnd(1, 9) * 10; return HDN(f + r, b, [f, r]); } },
  hdr: { cols: 2, n: 2, gen: () => { const b = rnd(3, 9), f = b * rnd(2, 9) * 100, r = b * rnd(1, 9) + rnd(1, b - 1); return HDN(f + r, b, [f, r]); } },
  kopf: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9); return { e: [DV(b * rnd(2, 9) * 100, b)] }; } },
  hdf: { cols: 2, n: 2, gen: () => { const b = rnd(2, 9), f = b * rnd(2, 9) * 100, r = b * rnd(1, 9) * 10; return HDN(f + r, b, [f, r]); } },
};
