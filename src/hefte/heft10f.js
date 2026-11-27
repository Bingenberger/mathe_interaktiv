/* Heft 10 F · Wiederholung Zehner und Einer (Förderheft, lila Eule)
   Quelle: Mathe2_Heft10F_Wiederholung_Zehner_und_Einer.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   ANY([...]) = Lücken mit mehreren möglichen Lösungen (keine doppelt) · PK(Auswahl, richtige) = Zahlen anmalen */
const HEFT = {
  id: "heft10f", nr: "10 F", version: 1,
  title: "Wiederholung Zehner und Einer",
  sub: "Zahlen bis 100 sehen, ordnen und mit Zehnern und Einern rechnen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Lege die Zahl mit Zehnern und Einern (Knopf „Material“).",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zehner und Einer sehen und schreiben → Hundertertafel (Reihen, Spalten, Nachbarfelder) → Zahlenstrahl → vergleichen (erst Zehner, dann Einer) → Nachbarzahlen → Zehnerzahlen (kleine Aufgabe hilft) → Zehner dazu/weg → Einer dazu/weg → bis zum Zehner → über den Zehner → Ziffernkarten → Ungleichungen (erst rechnen, dann vergleichen)."],
    ["Typische Hürden", "Zahlendreher (27/72): Zahl mit Material legen und laut als „2 Zehner, 7 Einer“ sprechen lassen. · Beim Vergleichen nur auf die Einer schauen (38 > 42): Regel „erst die Zehner“ mit dem Zahlenstrahl zeigen. · Zehner und Einer vermischen (34 + 20 = 36): mit Zehnerstreifen legen. · Bei Ungleichungen wird geraten: erst das Ergebnis ausrechnen lassen."],
    ["Interaktive Umsetzung", "Ziffernkarten: Die Zahlen dürfen in beliebiger Reihenfolge stehen, jede nur einmal. „Male an“: alle passenden Zahlen antippen. „Kreuze an“: ja oder nein antippen."],
  ],
};
const Zf = n => Math.floor(n / 10), Ef = n => n % 10;
const ZEBT = n => `[${Zf(n)}] Z [${Ef(n)}] E = [${n}]`;
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const CMPS = (a, b) => `${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`;
const CMP = l => l.map(([a, b]) => ({ e: [CMPS(a, b)] }));
const ORD = l => { const s = [...l].sort((x, y) => x - y); return { e: [`${l.join(", ")}:`, s.map(v => `[${v}]`).join(" < ")] }; };
const VN = { head: ["V", "Zahl", "N"] };
const vnRows = l => l.map(n => [`[${n - 1}]`, String(n), `[${n + 1}]`]);
const KZ2 = (a, o, b) => ({ e: [E(a, o, b), E(10 * a, o, 10 * b)] });
const STP = (l, o) => l.map(([a, b], i) => ({ e: STEP(a, o, b, 1), small: true }));
const karten = (a, b) => ({ html: `<span class="zk">${a}</span><span class="zk">${b}</span>`, e: [ANY([`${10 * a + b}`, `${10 * b + a}`]).join(" und ")], lab: `Karten ${a} ${b}` });
const sechs = (a, b, c, given) => { const all = [[a, b], [a, c], [b, a], [b, c], [c, a], [c, b]].map(([x, y]) => String(10 * x + y)); const rest = all.filter(x => !given.includes(x));
  return { html: [a, b, c].map(x => `<span class="zk">${x}</span>`).join(""), e: [[...given, ...ANY(rest)].join("  ")], lab: `Karten ${a} ${b} ${c}` }; };
const JN = (s, q, ok) => ({ e: [s], choice: { q, opts: ["ja", "nein"], ok: ok ? 0 : 1, hint: "Rechne zuerst. Vergleiche dann das Ergebnis." } });

const PAGES = [
 /* S. 2 */
 { t: "Zehner und Einer", foot: "Mit Zehnerstreifen und Plättchen nachlegen lassen.",
   tip: { l: ["Eine volle Reihe ist ein Zehner.", "Die einzelnen Punkte sind Einer."], vis: { pf: PF(34, 4) }, eq: "3 Z 4 E = 34" },
   tasks: [
    { lv: 1, txt: "Wie viele Zehner? Wie viele Einer? Tippe die Reihen an und zähle mit.", cols: 2, items: [34, 21, 17, 45, 38, 52].map((n, i) => ({ pf: PF(n), e: [ZEBT(n)], ex: i === 0, lab: `Punktefeld ${n}` })) },
    { lv: 1, txt: "", cols: 2, items: [27, 41, 13, 56].map(n => ({ pf: PF(n), e: [ZEBT(n)], lab: `Punktefeld ${n}` })) },
   ], more: "pf" },
 /* S. 3 */
 { t: "Zahlen schreiben", foot: "Achtung bei Zahlendrehern: 27 und 72 mit Material vergleichen.",
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [46, 72, 39, 80, 55, 91].map((n, i) => ({ html: i < 2 ? zeStatic(Zf(n), Ef(n)) : "", e: [`${Zf(n)} Z ${Ef(n)} E = [${n}]`] })) },
    { lv: 1, txt: "Wie viele Zehner, wie viele Einer?", cols: 3, items: [56, 83, 27, 40, 91, 68].map(n => ({ e: [`${n} = [${Zf(n)}] Z [${Ef(n)}] E`] })) },
    { lv: 2, txt: "Schreibe als Plusaufgabe.", cols: 3, items: [47, 62, 35, 89, 14, 73].map(n => ({ e: [`${n} = [${n - Ef(n)}] + [${Ef(n)}]`] })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [28, 63, 15, 94, 40, 77].map(n => ({ e: [`${Zf(n)} Z ${Ef(n)} E = [${n}]`] })) },
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 3, items: L([[50, "+", 2], [30, "+", 6], [80, "+", 1], [20, "+", 9], [60, "+", 5], [40, "+", 4]]) },
    { lv: 1, mat: true, txt: "Zahlendreher: Lege beide Zahlen. Welche ist größer? Tippe an: < oder >", cols: 3, items: CMP([[26, 62], [81, 18], [43, 34], [59, 95], [17, 71], [38, 83]]) },
   ], more: "ze" },
 /* S. 4 */
 { t: "Die Hundertertafel",
   tip: { l: ["Nach rechts: immer 1 mehr.", "Nach unten: immer 10 mehr."], tab: HTX(44, [34, 43, 44, 45, 54]) },
   tasks: [
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 1, items: [HTR(41, 1, 10, [41, 44, 47, 50]), HTR(71, 1, 10, [71, 76])] },
    { lv: 1, txt: "", cols: 2, items: [HTR(3, 10, 1, [3, 43]), HTR(8, 10, 1, [8, 58])] },
    { lv: 1, txt: "", cols: 1, items: [HTR(21, 1, 10, [21, 25, 29]), HTR(91, 1, 10, [92, 97])] },
   ], more: "ht" },
 /* S. 5 */
 { t: "Die Hundertertafel",
   merk: "links: 1 weniger · rechts: 1 mehr · oben: 10 weniger · unten: 10 mehr",
   tasks: [
    { lv: 1, txt: "Die Zahl in der Mitte steht da. Trage die Nachbarn ein.", cols: 3, items: [35, 62, 27, 84, 56, 43].map(n => HTX(n)) },
    { lv: 2, txt: "", cols: 3, items: [23, 66, 48].map(n => HTA(n, 2, 2, 0, 0)) },
    { lv: 1, txt: "", cols: 3, items: [72, 18, 49].map(n => HTX(n)) },
    { lv: 2, txt: "", cols: 3, items: [41, 87, 35].map(n => HTA(n, 2, 2, 0, 0)) },
    { lv: 2, txt: "", cols: 3, items: [25, 66, 93].map(n => HTX(n)) },
   ], more: "ht" },
 /* S. 6 */
 { t: "Am Zahlenstrahl",
   tasks: [
    { lv: 1, txt: "Welche Zahlen sind es? Zähle von der Zehnerzahl aus.", cols: 1, items: [ZS(20, 50, ["=22", 25, 31, 38, 44, 49])] },
    { lv: 1, txt: "", cols: 1, items: [ZS(50, 80, [53, 57, 60, 66, 72, 79])] },
    { lv: 1, txt: "Trage die Zahlen ein: 35, 41, 47, 50.", cols: 1, items: [ZS(30, 60, [35, 41, 47, 50])] },
    { lv: 1, txt: "Welche Zahlen sind es?", cols: 1, items: [ZS(60, 90, [62, 65, 70, 74, 81, 88])] },
    { lv: 1, txt: "Trage die Zahlen ein: 73, 78, 84, 90.", cols: 1, items: [ZS(70, 100, [73, 78, 84, 90])] },
    { lv: 1, txt: "", cols: 1, items: [ZS(0, 30, [4, 9, 12, 17, 25, 29])] },
   ], more: "zs" },
 /* S. 7 */
 { t: "Vergleichen und ordnen",
   tip: { l: ["Erst die Zehner vergleichen.", "Sind sie gleich, dann die Einer."], eq: "<div style='text-align:center'>42 &gt; 38<br><small>4 Zehner sind mehr als 3 Zehner.</small><br>54 &lt; 57<br><small>Gleiche Zehner: 4 Einer sind weniger als 7 Einer.</small></div>" },
   tasks: [
    { lv: 1, txt: "Andere Zehner. Tippe an: < oder >", cols: 3, items: CMP([[42, 38], [61, 59], [27, 72], [85, 49], [33, 50], [90, 19]]) },
    { lv: 1, txt: "Gleiche Zehner. Tippe an: <, > oder =", cols: 3, items: CMP([[54, 57], [68, 63], [21, 29], [45, 45], [96, 92], [73, 78]]) },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORD([45, 23, 61]), ORD([38, 83, 58])] },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: CMP([[36, 63], [58, 52], [70, 69], [44, 44], [91, 99], [27, 37]]) },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORD([72, 27, 70]), ORD([15, 51, 50])] },
   ], more: "cmp" },
 /* S. 8 */
 { t: "Nachbarzahlen",
   tasks: [
    { lv: 1, txt: "Vorgänger und Nachfolger: 1 weniger, 1 mehr.", tables: [{ ...VN, ex: [0], rows: vnRows([25, 47, 70]) }, { ...VN, ex: [], rows: vnRows([33, 89, 60]) }] },
    { lv: 1, txt: "Nachbarzehner: Zwischen welchen Zehnerzahlen liegt die Zahl?", cols: 3, items: [34, 57, 81, 26, 68, 43].map((n, i) => ({ ...ZS(n - Ef(n), n - Ef(n) + 10, [`=${n}`]), e: [`[${n - Ef(n)}] < ${n} < [${n - Ef(n) + 10}]`], ex: i === 0 })) },
    { lv: 1, txt: "Vorgänger und Nachfolger", tables: [{ ...VN, ex: [], rows: vnRows([56, 20, 99]) }, { ...VN, ex: [], rows: vnRows([74, 40, 12]) }] },
    { lv: 1, txt: "Nachbarzehner", cols: 2, items: [52, 17, 89, 64, 35, 76].map(n => ({ e: [`[${n - Ef(n)}] < ${n} < [${n - Ef(n) + 10}]`] })) },
   ], more: "vn" },
 /* S. 9 */
 { t: "Mit Zehnerzahlen rechnen",
   tip: { l: ["3 Zehner plus 4 Zehner sind 7 Zehner."], eq: "<div style='text-align:center'>3 + 4 = 7<br>30 + 40 = 70</div>" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [KZ2(3, "+", 4), KZ2(5, "+", 2), KZ2(2, "+", 6), KZ2(7, "-", 3), KZ2(9, "-", 5), KZ2(6, "-", 4)] },
    { lv: 1, txt: "", cols: 3, items: L([[20, "+", 50], [40, "+", 40], [60, "+", 30], [80, "-", 50], [90, "-", 20], [70, "-", 40]]) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [KZ2(4, "+", 5), KZ2(1, "+", 8), KZ2(3, "+", 3), KZ2(8, "-", 2), KZ2(5, "-", 4), KZ2(9, "-", 6)] },
    { lv: 1, txt: "", cols: 3, items: L([[30, "+", 30], [10, "+", 80], [50, "+", 40], [70, "-", 20], [80, "-", 60], [100, "-", 50]]) },
   ], more: "zz" },
 /* S. 10 */
 { t: "Zehner dazu und weg",
   tip: { l: ["Nur die Zehner ändern sich."], eq: "<div style='text-align:center'>34 + 20 = 54<br>56 − 30 = 26</div>", r: ["Die Einer bleiben gleich."] },
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[34, "+", 20], [52, "+", 30], [17, "+", 40], [63, "+", 10], [25, "+", 50], [41, "+", 30]]) },
    { lv: 1, txt: "", cols: 3, items: L([[56, "-", 30], [78, "-", 20], [94, "-", 50], [45, "-", 10], [87, "-", 40], [69, "-", 60]]) },
    { lv: 2, txt: "Plus oder minus? Schau genau.", cols: 2, items: L([[47, "+", 20], [47, "-", 20], [63, "+", 30], [63, "-", 30], [85, "-", 40], [15, "+", 40]]) },
    { lv: 1, txt: "Zehner dazu", cols: 3, items: L([[28, "+", 30], [44, "+", 50], [13, "+", 60], [71, "+", 20], [56, "+", 40], [32, "+", 10]]) },
    { lv: 1, txt: "Zehner weg", cols: 3, items: L([[68, "-", 40], [95, "-", 30], [47, "-", 20], [82, "-", 70], [59, "-", 10], [76, "-", 50]]) },
   ], more: "zehner" },
 /* S. 11 */
 { t: "Einer dazu und weg",
   tip: { l: ["Jetzt ändern sich nur die Einer."], eq: "<div style='text-align:center'>34 + 5 = 39<br>57 − 4 = 53</div>" },
   tasks: [
    { lv: 1, txt: "", cols: 3, items: L([[34, "+", 5], [62, "+", 3], [41, "+", 7], [83, "+", 6], [25, "+", 4], [70, "+", 8]]) },
    { lv: 1, txt: "", cols: 3, items: L([[57, "-", 4], [89, "-", 6], [36, "-", 5], [78, "-", 7], [99, "-", 3], [44, "-", 4]]) },
    { lv: 1, txt: "Einer dazu", cols: 3, items: L([[53, "+", 4], [21, "+", 8], [66, "+", 3], [42, "+", 5], [90, "+", 9], [14, "+", 2]]) },
    { lv: 1, txt: "Einer weg", cols: 3, items: L([[48, "-", 6], [75, "-", 3], [29, "-", 7], [66, "-", 5], [97, "-", 4], [38, "-", 8]]) },
    { lv: 2, txt: "Plus oder minus? Schau genau.", cols: 3, items: L([[52, "+", 6], [52, "-", 1], [83, "+", 4], [83, "-", 2], [17, "+", 2], [17, "-", 6]]) },
    { lv: 1, txt: "Wie viele Einer?", cols: 3, items: [E(43, "+", 5, "ar"), E(68, "-", 4, "ar"), E(31, "+", 7, "ar")].map(s => ({ e: [s] })) },
   ], more: "einer" },
 /* S. 12 */
 { t: "Bis zum Zehner",
   tip: { l: ["6 und 4 sind Zehnerfreunde.", "Also: 36 + 4 = 40."], eq: "<div style='text-align:center'>6 + 4 = 10<br>36 + 4 = 40</div>" },
   tasks: [
    { lv: 1, txt: "Zehnerfreunde", cols: 3, items: [7, 3, 8, 1, 6, 9].map(a => ({ e: [E(a, "+", 10 - a, "ar")] })) },
    { lv: 1, txt: "Bis zum nächsten Zehner.", cols: 3, items: [36, 52, 74, 28, 81, 65].map(a => ({ e: [E(a, "+", 10 - Ef(a), "ar")] })) },
    { lv: 1, txt: "Zurück zum Zehner.", cols: 3, items: [43, 67, 29, 85, 51, 96].map(a => ({ e: [E(a, "-", Ef(a), "ar")] })) },
    { lv: 1, txt: "Bis zum nächsten Zehner.", cols: 3, items: [43, 27, 89, 14, 56, 72].map(a => ({ e: [E(a, "+", 10 - Ef(a), "ar")] })) },
    { lv: 1, txt: "Zurück zum Zehner.", cols: 3, items: [38, 64, 91, 25, 77, 52].map(a => ({ e: [E(a, "-", Ef(a), "ar")] })) },
   ], more: "bis" },
 /* S. 13 */
 { t: "Über den Zehner", foot: "Der erste Teilschritt ist vorgegeben. Material ist erlaubt.",
   tip: { l: ["Erst bis zum Zehner,", "dann weiter."], eq: "<div style='text-align:center'>38 + 5 = 43<br><small>38 + 2 = 40 · 40 + 3 = 43</small></div>" },
   tasks: [
    { lv: 1, txt: "Plus über den Zehner", cols: 3, items: STP([[38, 5], [47, 6], [56, 7], [29, 4], [65, 8], [74, 9]], "+").map((it, i) => ({ ...it, ex: i === 0 })) },
    { lv: 1, txt: "Minus über den Zehner", cols: 3, items: STP([[43, 5], [62, 4], [81, 6]], "-") },
    { lv: 1, txt: "Plus über den Zehner", cols: 3, items: STP([[57, 6], [28, 5], [46, 8]], "+") },
   ], more: "ueber" },
 /* S. 14 */
 { t: "Ziffernkarten",
   tip: { l: ["Mit 3 und 5 lege ich zwei Zahlen."], eq: "<div style='text-align:center'><span class='zk'>3</span><span class='zk'>5</span><br>35 und 53</div>" },
   tasks: [
    { lv: 1, mat: true, txt: "Lege zwei Zahlen und schreibe sie auf.", cols: 3, items: [[3, 5], [7, 2], [4, 8], [1, 6], [9, 3], [5, 2]].map(([a, b]) => karten(a, b)) },
    { lv: 1, txt: "Mit drei Karten 7, 6, 5: Bilde alle sechs Zahlen. Jede Zahl nur einmal.", cols: 1, items: [sechs(7, 6, 5, ["76", "75"])] },
    { lv: 1, txt: "Welche Zahl ist am größten? Welche am kleinsten?", cols: 2, items: [{ e: ["am größten: [76]"] }, { e: ["am kleinsten: [56]"] }] },
    { lv: 1, txt: "Lege zwei Zahlen und schreibe sie auf.", cols: 3, items: [[2, 9], [6, 4], [8, 3]].map(([a, b]) => karten(a, b)) },
    { lv: 1, txt: "Mit drei Karten 1, 4, 8: Bilde alle sechs Zahlen.", cols: 1, items: [sechs(1, 4, 8, ["14"])] },
   ], more: "karten" },
 /* S. 15 */
 { t: "Ungleichungen", foot: "Aufgabe 3: Die Kinder setzen jede Zahl ein und prüfen. Systematisches Probieren besprechen.",
   tasks: [
    { lv: 1, txt: "Ist das Ergebnis kleiner als 50? Rechne zuerst. Tippe an.", cols: 2, items: [[30, "+", 15], [42, "+", 20], [36, "+", 3], [68, "-", 20], [45, "+", 4], [57, "-", 4]].map(([a, o, b]) => JN(E(a, o, b), "kleiner als 50?", calc(a, o, b) < 50)) },
    { lv: 1, txt: "Rechne zuerst. Tippe dann an: <, > oder =", cols: 3, items: [[28, 3, 0, 32], [28, 4, 0, 32], [40, 20, 0, 50], [65, -10, 0, 50], [50, -5, 0, 50], [33, 30, 0, 60]].map(([a, b, , c]) => { const r = a + b; return { e: [`${a} ${b < 0 ? "−" : "+"} ${Math.abs(b)} [${r < c ? "<" : r > c ? ">" : "="}] ${c}`] }; }) },
    { lv: 1, txt: "Welche Zahlen passen? Male sie an.", cols: 2, items: [{ html: "<span style='font-size:22px'>26 + ___ &lt; 32</span>", pk: PK(range(0, 10), range(0, 5)), lab: "26 + ? < 32" }, { html: "<span style='font-size:22px'>45 − ___ &gt; 40</span>", pk: PK(range(0, 10), range(0, 4)), lab: "45 − ? > 40" }] },
    { lv: 1, txt: "Ist das Ergebnis größer als 60? Rechne zuerst. Tippe an.", cols: 2, items: [[50, "+", 20], [35, "+", 20], [67, "-", 3], [72, "-", 30], [58, "+", 4], [61, "-", 1]].map(([a, o, b]) => JN(E(a, o, b), "größer als 60?", calc(a, o, b) > 60)) },
    { lv: 1, txt: "Rechne zuerst. Tippe dann an: <, > oder =", cols: 3, items: [["45 + 10", 55, 55], ["38 + 4", 42, 40], ["70 − 30", 40, 50]].map(([t, r, c]) => ({ e: [`${t} [${r < c ? "<" : r > c ? ">" : "="}] ${c}`] })) },
   ], more: "ungl" },
 /* S. 16 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [46, 63].map(n => ({ pf: PF(n), e: [ZEBT(n)], lab: `Punktefeld ${n}` })) },
    { lv: 1, txt: "", cols: 3, items: CMP([[52, 49], [37, 39], [81, 18]]) },
    { lv: 1, txt: "", cols: 3, items: L([[40, "+", 30], [56, "+", 20], [78, "-", 30], [43, "+", 5], [36, "+", 4], [52, "-", 2]]) },
    { lv: 1, txt: "", cols: 2, items: [HTX(37), HTX(74)] },
    { lv: 1, txt: "", cols: 3, items: L([[36, "+", 30], [85, "-", 4], [47, "+", 3]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Zehner und Einer.", "Ich finde Zahlen in der Hundertertafel und am Zahlenstrahl.", "Ich vergleiche Zahlen.", "Ich rechne mit Zehnern und bis zum Zehner."] },
   ] },
];

const UP = () => { for (;;) { const a = rnd(12, 88), b = rnd(3, 9); if (a % 10 + b > 10 && a % 10) return [a, b]; } };
const MORE = {
  pf: { cols: 2, n: 4, gen: () => { const n = rnd(11, 59); return { pf: PF(n), e: [ZEBT(n)] }; } },
  ze: { cols: 3, gen: () => { const n = rnd(11, 99); return pick([[`${Zf(n)} Z ${Ef(n)} E = [${n}]`], [`${n} = [${Zf(n)}] Z [${Ef(n)}] E`], [`${n} = [${n - Ef(n)}] + [${Ef(n)}]`]]); } },
  ht: { cols: 3, gen: () => { let c; do c = rnd(12, 89); while (c % 10 < 2); return HTX(c); } },
  zs: { cols: 1, n: 2, gen: () => { const a = 10 * rnd(0, 7); const l = []; while (l.length < 4) { const x = rnd(a + 1, a + 29); if (x % 10 && !l.includes(x)) l.push(x); } return ZS(a, a + 30, l.sort((x, y) => x - y)); } },
  cmp: { cols: 3, gen: () => { const a = rnd(10, 99), b = pick([10 * (a % 10) + Zf(a), a + rnd(-4, 4), a + 10 * rnd(-2, 2)]); return { e: [CMPS(a, Math.max(1, Math.min(100, b)))] }; } },
  vn: { cols: 2, gen: () => { let n; do n = rnd(11, 98); while (!Ef(n)); return { e: [`[${n - Ef(n)}] < ${n} < [${n - Ef(n) + 10}]`] }; } },
  zz: { cols: 3, gen: () => { const a = rnd(1, 8), b = rnd(1, 9 - a); return Math.random() < .5 ? KZ2(a, "+", b) : KZ2(a + b, "-", b); } },
  zehner: { cols: 3, gen: () => { const a = rnd(11, 69), b = 10 * rnd(1, 9 - Zf(a)); return Math.random() < .5 ? [E(a, "+", b)] : [E(a + b, "-", b)]; } },
  einer: { cols: 3, gen: () => { for (;;) { const a = rnd(11, 98), b = rnd(1, 8); if (Ef(a) + b < 10) return Math.random() < .5 ? [E(a, "+", b)] : [E(a + b, "-", b)]; } } },
  bis: { cols: 3, gen: () => { let a; do a = rnd(11, 99); while (!Ef(a)); return Math.random() < .5 ? [E(a, "+", 10 - Ef(a), "ar")] : [E(a, "-", Ef(a), "ar")]; } },
  ueber: { cols: 3, gen: () => { const [a, b] = UP(); return { e: STEP(a, "+", b, 1), small: true }; } },
  karten: { cols: 3, n: 3, gen: () => { const a = rnd(1, 9); let b; do b = rnd(1, 9); while (b === a); return karten(a, b); } },
  ungl: { cols: 2, gen: () => { const a = rnd(20, 70), b = rnd(1, 30), c = 10 * rnd(3, 9); return JN(E(a, "+", b), `kleiner als ${c}?`, a + b < c); } },
};
