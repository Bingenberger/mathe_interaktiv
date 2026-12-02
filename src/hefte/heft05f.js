/* Heft 5 F · Zahlenstrahl und Ordnen (Förderheft, lila Eule)
   Quelle: Mathe2_Heft05F_Zahlenstrahl_und_Ordnen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   ZS(a, b, Fähnchen, {lab, under, step}) – Zahl = Lücke, "=n" = vorgegeben
   [<] [>] [=] = Vergleichszeichen zum Antippen · [~gt36] = jede Zahl größer als 36 ist richtig */
const HEFT = {
  id: "heft5f", nr: "5 F", version: 1,
  title: "Zahlenstrahl und Ordnen",
  sub: "Zahlen am Zahlenstrahl, Nachbarn, Vergleichen und Ordnen · in kleinen Schritten",
  tool: ["ht", "ze"],
  hint: "Tipp: Tippe auf den Zahlenstrahl und zähle die Striche ab der Zehnerzahl davor.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt (Knopf „Tafel“: Hundertertafel)."],
    ["Aufbau", "Zahlenstrahl bis 20 (Kraft der Fünf an den Strichen) → Zehnerzahlen → Ablesen in kurzen Ausschnitten → längere Ausschnitte → Vorgänger/Nachfolger → Nachbarzehner → näher an … → Vergleichen erst über die Zehner, dann über die Einer → Ordnen mit Zahlenstrahl, dann ohne."],
    ["Typische Hürden", "Beim Ablesen werden die Striche ab 0 statt ab der Zehnerzahl gezählt: immer erst die Zehnerzahl davor bestimmen lassen. · Vergleichen über die Einer (29 > 31, weil 9 > 1): Stellentafel nutzen und „erst die Zehner“ sprechen lassen. · Zeichen < und >: „Die Spitze zeigt zur kleineren Zahl“."],
    ["Interaktive Umsetzung", "Zahlenstrahl: Einen Strich antippen zeigt die Schritte ab der beschrifteten Zahl davor (z. B. 30 + 6). Vergleichszeichen werden angetippt (<, >, =). Bei „Schreibe passende Zahlen“ gilt jede passende Zahl bis 100 als richtig."],
  ],
};
const CMPS = (a, b) => `${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`;
const CMP = pairs => pairs.map(([a, b]) => ({ e: [CMPS(a, b)] }));
const CMPZ = (pairs, exFirst) => pairs.map(([a, b], i) => ({ html: zeStatic(Math.floor(a / 10), a % 10) + zeStatic(Math.floor(b / 10), b % 10), e: [CMPS(a, b)], ex: exFirst && i === 0 }));
const ORDZ = (l, desc, ex) => { const s = [...l].sort((x, y) => desc ? y - x : x - y); return { e: [`${l.join(", ")}:`, s.map(v => `[${v}]`).join(desc ? " > " : " < ")], ex, lab: `Ordnen ${l.join(", ")}` }; };
const VN = { head: ["V", "Zahl", "N"] }, NZ = { head: ["NZ", "Zahl", "NZ"] };
const vnRows = l => l.map(n => [`[${n - 1}]`, String(n), `[${n + 1}]`]);
const nzRows = l => l.map(n => [`[${n - n % 10}]`, String(n), `[${n - n % 10 + 10}]`]);

const PAGES = [
 /* S. 2 */
 { t: "Zahlenstrahl bis 20",
   tip: { l: ["Jeder kleine Strich ist 1 weiter.", "Der lange Strich in der Mitte ist die 5."], wide: true, eq: "", zs: ZS(0, 10, ["=7"]), r: ["5 und 2 Striche: 7"] },
   tasks: [
    { lv: 1, txt: "Welche Zahlen sind es? Tippe auf einen Strich, dann zählt das Heft mit.", cols: 1, items: [ZS(0, 20, ["=3", 8, 12, 17])] },
    { lv: 1, txt: "", cols: 1, items: [ZS(0, 20, [6, 9, 14, 19])] },
    { lv: 1, txt: "Trage ein: 4, 10, 15, 18", cols: 1, items: [ZS(0, 20, [4, 10, 15, 18], { lab: [0, 10, 20] })] },
    { lv: 2, txt: "Trage ein: 2, 7, 11, 16", cols: 1, items: [ZS(0, 20, [2, 7, 11, 16], { lab: [0, 10, 20] })] },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [72, 63, 81, 47, 86, 13].map(n => ({ e: [`${Math.floor(n / 10)} Z + ${n % 10} E = [${n}]`] })) },
   ], more: "zs20" },
 /* S. 3 */
 { t: "Zehnerzahlen am Zahlenstrahl",
   tip: { l: ["Von einem langen Strich zum nächsten sind es 10."], wide: true, zs: ZS(0, 50, [], { step: 10 }) },
   tasks: [
    { lv: 1, txt: "Trage die Zehnerzahlen ein.", cols: 1, items: [ZS(0, 100, [], { step: 10, lab: [], under: ["=0", "=10", "=20", 30, 40, "=50", 60, 70, 80, 90, "=100"] })] },
    { lv: 1, txt: "", cols: 1, items: [ZS(0, 100, [], { step: 10, lab: [], under: ["=0", 10, 20, 30, 40, "=50", 60, 70, 80, 90, 100] })] },
    { lv: 2, txt: "In der Mitte zwischen zwei Zehnerzahlen liegt die Zahl mit 5 Einern.", cols: 2, items: [20, 60, 40, 80].map(a => ({ e: [`Zwischen ${a} und ${a + 10} liegt [${a + 5}]`], small: true })) },
    { lv: 1, txt: "Wie viele Zehner? Welche Zahl?", cols: 3, items: [3, 6, 7].map(n => ({ str: STR(n), e: [`[${n}] Z = [${10 * n}]`], lab: `${n} Streifen` })) },
    { lv: 1, txt: "10 mehr, 10 weniger", cols: 2, items: [[80, 1], [30, 0], [40, 1], [20, 0], [60, 1], [50, 0]].map(([n, m]) => ({ e: [`10 ${m ? "mehr" : "weniger"} als ${n} ist [${m ? n + 10 : n - 10}]`], small: true })) },
   ], more: "z10" },
 /* S. 4 */
 { t: "Zahlen ablesen",
   tip: { l: ["Erst die Zehnerzahl davor: 30.", "Dann die Striche: 5 und 1."], wide: true, zs: ZS(30, 40, ["=36"]), r: ["Die Zahl ist 36."] },
   tasks: [
    { lv: 1, txt: "Welche Zahlen sind es?", cols: 1, items: [ZS(20, 40, ["=23", 28, 31, 37])] },
    { lv: 1, txt: "", cols: 1, items: [ZS(40, 60, [44, 49, 52, 58])] },
    { lv: 1, txt: "", cols: 1, items: [ZS(60, 80, [62, 67, 73, 79])] },
    { lv: 1, txt: "Welche Zahlen sind es?", cols: 1, items: [ZS(80, 100, [84, 87, 93, 98])] },
    { lv: 1, txt: "Trage ein: 21, 27, 33, 39", cols: 1, items: [ZS(20, 40, [21, 27, 33, 39], { lab: [20, 30, 40] })] },
   ], more: "zs100" },
 /* S. 5 */
 { t: "Zahlen ablesen und eintragen",
   tasks: [
    { lv: 2, txt: "Welche Zahlen sind es?", cols: 1, items: [ZS(0, 50, [5, 13, 18, 26, 34, 41, 47])] },
    { lv: 2, txt: "", cols: 1, items: [ZS(50, 100, [53, 59, 64, 72, 81, 88, 96])] },
    { lv: 1, txt: "Trage ein: 33, 38, 42, 47", cols: 1, items: [ZS(30, 50, [33, 38, 42, 47], { lab: [30, 40, 50] })] },
    { lv: 1, txt: "Trage ein: 71, 75, 84, 89", cols: 1, items: [ZS(70, 90, [71, 75, 84, 89], { lab: [70, 80, 90] })] },
    { lv: 1, txt: "Welche Zahlen sind es?", cols: 1, items: [ZS(70, 90, [73, 76, 82, 86])] },
    { lv: 1, txt: "Trage ein: 11, 16, 22, 28", cols: 1, items: [ZS(10, 30, [11, 16, 22, 28], { lab: [10, 20, 30] })] },
   ], more: "zs100" },
 /* S. 6 */
 { t: "Vorgänger und Nachfolger",
   tip: { l: ["Der Vorgänger kommt direkt davor."], wide: true, zs: ZS(30, 40, ["=34"]), r: ["Der Nachfolger kommt direkt danach."] },
   tasks: [
    { lv: 1, mat: true, txt: "Schreibe Vorgänger (V) und Nachfolger (N).", tables: [{ ...VN, ex: [0], rows: vnRows([34, 18, 52, 67]) }, { ...VN, ex: [], rows: vnRows([85, 43, 76, 91]) }] },
    { lv: 2, txt: "Achtung, Zehnerzahl!", tables: [{ ...VN, ex: [], rows: vnRows([40, 59, 70, 99]) }] },
    { lv: 1, txt: "", cols: 2, items: [["Der Nachfolger von 26 ist", 27], ["Der Vorgänger von 54 ist", 53], ["Der Nachfolger von 69 ist", 70], ["Der Vorgänger von 81 ist", 80], ["Der Nachfolger von 45 ist", 46], ["Der Vorgänger von 30 ist", 29]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 2, txt: "Wer bin ich?", cols: 2, items: [["Ich bin 10 größer als 44.", 54], ["Ich bin 1 kleiner als 82.", 81], ["Ich habe 4 Zehner und 0 Einer.", 40], ["Ich bin der Nachfolger von 88.", 89]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
   ], more: "vn" },
 /* S. 7 */
 { t: "Nachbarzehner",
   tip: { l: ["34 liegt zwischen 30 und 40."], wide: true, zs: ZS(30, 40, ["=34"]), r: ["30 und 40 sind die Nachbarzehner."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Nachbarzehner (NZ).", cols: 3, items: [34, 62, 17, 85, 46, 73].map((n, i) => ({ ...ZS(n - n % 10, n - n % 10 + 10, [`=${n}`]), e: [`NZ [${n - n % 10}]   ${n}   NZ [${n - n % 10 + 10}]`], ex: i === 0 })) },
    { lv: 1, txt: "Schreibe die Nachbarzehner (NZ).", tables: [{ ...NZ, ex: [], rows: nzRows([31, 97, 45]) }, { ...NZ, ex: [], rows: nzRows([49, 33, 94]) }] },
    { lv: 1, txt: "Ergänze bis zum nächsten Zehner.", cols: 3, items: [54, 37, 53, 75, 65, 43].map(n => ({ e: [E(n, "+", 10 - n % 10, "ar")] })) },
   ], more: "nz" },
 /* S. 8 */
 { t: "Näher an welchem Zehner?",
   tip: { l: ["Bis 30 sind es 4 Schritte, bis 40 sind es 6."], wide: true, zs: ZS(30, 40, ["=34"]), r: ["Also liegt 34 näher an 30."] },
   merk: "Hat die Zahl weniger als 5 Einer, liegt sie näher am kleineren Nachbarzehner. Hat sie mehr als 5 Einer, liegt sie näher am größeren.",
   tasks: [
    { lv: 2, txt: "Welcher Nachbarzehner liegt näher?", cols: 3, items: [23, 58, 71, 86, 42, 97].map(n => ({ ...ZS(n - n % 10, n - n % 10 + 10, [`=${n}`]), e: [`näher an [${n % 10 < 5 ? n - n % 10 : n - n % 10 + 10}]`] })) },
    { lv: 2, txt: "", cols: 2, items: [64, 39, 12, 88, 51, 77].map(n => ({ e: [`${n} liegt näher an [${n % 10 < 5 ? n - n % 10 : n - n % 10 + 10}]`], small: true })) },
    { lv: 1, txt: "Schreibe die Nachbarzehner (NZ).", tables: [{ ...NZ, ex: [], rows: nzRows([29, 11, 33]) }, { ...NZ, ex: [], rows: nzRows([87, 34, 15]) }] },
   ], more: "naeher" },
 /* S. 9 */
 { t: "Vergleichen: verschiedene Zehner",
   tip: { l: ["Erst die Zehner vergleichen: 3 Z und 4 Z.", "4 Zehner sind mehr."], eq: `${zeStatic(3, 6)}${zeStatic(4, 2)}<span style="font-size:24px">36 &lt; 42</span>`, r: ["Die Spitze zeigt zur kleineren Zahl."] },
   tasks: [
    { lv: 1, txt: "Vergleiche zuerst die Zehner. Tippe an: < oder >", cols: 3, items: CMPZ([[36, 42], [71, 58], [25, 52], [63, 49], [18, 81], [94, 39]], true) },
    { lv: 1, txt: "", cols: 3, items: CMP([[27, 52], [64, 46], [39, 71], [85, 58], [13, 31], [90, 69]]) },
    { lv: 2, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[27, 17], [19, 25], [83, 73], [77, 76], [95, 59], [32, 22]]) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[48, 84], [15, 5], [50, 51], [91, 91], [65, 69], [53, 53]]) },
   ], more: "cmp" },
 /* S. 10 */
 { t: "Vergleichen: gleiche Zehner",
   tip: { l: ["Gleich viele Zehner?", "Dann vergleiche die Einer."], eq: `${zeStatic(4, 3)}${zeStatic(4, 7)}<span style="font-size:24px">43 &lt; 47</span>` },
   tasks: [
    { lv: 1, txt: "Tippe an: < oder >", cols: 3, items: CMPZ([[43, 47], [68, 62], [25, 29], [81, 84], [56, 53], [90, 91]], true) },
    { lv: 2, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[34, 43], [57, 57], [72, 27], [66, 69], [19, 91], [80, 79]]) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[82, 28], [86, 85], [36, 26], [47, 42], [36, 63], [15, 15]]) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[98, 98], [71, 61], [84, 48], [94, 94], [11, 11], [15, 51]]) },
   ], more: "cmp" },
 /* S. 11 */
 { t: "Vergleichen",
   tasks: [
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[23, 32], [45, 41], [60, 60], [38, 83], [77, 74], [12, 21], [59, 95], [86, 68], [40, 39], [71, 17], [99, 100], [54, 54]]) },
    { lv: 2, txt: "Schreibe passende Zahlen. Es gibt viele Lösungen.", cols: 3, items: ["36 < [~gt36]", "58 < [~gt58]", "71 < [~gt71]", "45 > [~lt45]", "90 > [~lt90]", "23 > [~lt23]"].map(s => ({ e: [s] })) },
    { lv: 2, txt: "Welche Zahl ist größer? Schreibe sie auf.", cols: 2, items: [[48, 84], [63, 59], [27, 72], [90, 89], [35, 53], [71, 70]].map(([a, b]) => ({ e: [`${a} oder ${b}: [${Math.max(a, b)}]`], small: true })) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[79, 79], [54, 45], [62, 52], [30, 31], [13, 23], [24, 24]]) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[57, 57], [74, 47], [64, 54], [36, 46], [90, 90], [46, 36]]) },
   ], more: "cmp" },
 /* S. 12 */
 { t: "Zahlen ordnen",
   tip: { l: ["Am Zahlenstrahl ist die kleinste Zahl links."], wide: true, zs: ZS(0, 50, ["=12", "=27", "=41"]), eq: "12 < 27 < 41" },
   tasks: [
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl. Der Zahlenstrahl hilft.", cols: 2, items: [ZS(0, 50, []), { e: [] }, ORDZ([27, 12, 41], false, true), ORDZ([35, 18, 46]), ORDZ([8, 33, 21]), ORDZ([44, 29, 15])] },
    { lv: 1, txt: "", cols: 2, items: [ZS(50, 100, []), { e: [] }, ORDZ([73, 58, 91]), ORDZ([66, 52, 87])] },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORDZ([35, 14, 84]), ORDZ([94, 55, 62])] },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORDZ([76, 27, 83]), ORDZ([56, 43, 65])] },
   ], more: "ord" },
 /* S. 13 */
 { t: "Zahlen ordnen",
   tasks: [
    { lv: 2, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [[63, 36, 51], [82, 28, 75], [47, 74, 70], [99, 19, 91], [56, 65, 60, 50]].map(l => ORDZ(l)) },
    { lv: 2, txt: "Jetzt mit der größten Zahl beginnen.", cols: 2, items: [[34, 58, 21], [67, 76, 70], [45, 54, 50], [12, 92, 29]].map(l => ORDZ(l, true)) },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [[38, 91, 34], [89, 90, 18]].map(l => ORDZ(l)) },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [[33, 38, 55], [64, 61, 31]].map(l => ORDZ(l)) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[11, 13], [93, 94], [54, 44], [43, 43], [46, 46], [98, 98]]) },
   ], more: "ord" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [ZS(30, 50, [33, 41, 48], { lab: [30, 40, 50] })] },
    { lv: 1, txt: "", tables: [{ ...VN, ex: [], rows: vnRows([57]) }, { ...NZ, ex: [], rows: nzRows([74]) }] },
    { lv: 1, txt: "", cols: 3, items: CMP([[46, 64], [82, 79], [35, 35]]) },
    { lv: 2, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 1, items: [ORDZ([52, 25, 38])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde Zahlen am Zahlenstrahl.", "Ich kenne Vorgänger, Nachfolger und Nachbarzehner.", "Ich vergleiche Zahlen: erst die Zehner, dann die Einer.", "Ich ordne Zahlen der Größe nach."] },
   ] },
];

const pickN = (k, a, b, gap = 3) => { for (;;) { const l = Array.from({ length: k }, () => rnd(a, b)).sort((x, y) => x - y); if (l.every((v, i) => !i || v - l[i - 1] >= gap)) return l; } };
const MORE = {
  zs20: { cols: 1, n: 2, gen: () => ZS(0, 20, pickN(4, 1, 19).filter(n => n % 5)) },
  z10: { cols: 1, n: 1, gen: () => { const g = pickN(3, 1, 9, 1).map(k => 10 * k); return ZS(0, 100, [], { step: 10, lab: [], under: range(0, 10).map(k => g.includes(10 * k) ? 10 * k : `=${10 * k}`) }); } },
  zs100: { cols: 1, n: 2, gen: () => { const a = 10 * rnd(0, 8); return ZS(a, a + 20, pickN(4, a + 1, a + 19).filter(n => n % 5)); } },
  vn: { cols: 2, gen: () => { const n = rnd(2, 98); return Math.random() < .5 ? { e: [`Der Nachfolger von ${n} ist [${n + 1}]`], small: true } : { e: [`Der Vorgänger von ${n} ist [${n - 1}]`], small: true }; } },
  nz: { cols: 3, gen: () => { let n; do n = rnd(11, 99); while (n % 10 === 0); return { e: [`NZ [${n - n % 10}]   ${n}   NZ [${n - n % 10 + 10}]`] }; } },
  naeher: { cols: 2, gen: () => { let n; do n = rnd(11, 99); while (n % 10 === 0 || n % 10 === 5); return { e: [`${n} liegt näher an [${n % 10 < 5 ? n - n % 10 : n - n % 10 + 10}]`], small: true }; } },
  cmp: { cols: 3, gen: () => { const a = rnd(10, 99); const b = pick([10 * (a % 10) + Math.floor(a / 10), a + rnd(-3, 3), a + 10 * rnd(-2, 2), a]); return { e: [CMPS(a, Math.max(1, Math.min(100, b)))] }; } },
  ord: { cols: 2, n: 4, gen: () => { const l = pickN(3, 10, 99, 2); for (let i = l.length - 1; i > 0; i--) { const j = rnd(0, i); [l[i], l[j]] = [l[j], l[i]]; } return ORDZ(l, Math.random() < .3); } },
};
