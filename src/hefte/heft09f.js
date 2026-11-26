/* Heft 9 F · Der Hunderter-Rechenrahmen (Förderheft, lila Eule)
   Quelle: Mathe2_Heft09F_Hunderter-Rechenrahmen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   RR(n) = Rechenrahmen zeigen · RRS(Ziel, Start) = selbst einstellen / dazuschieben / wegschieben */
const HEFT = {
  id: "heft9f", nr: "9 F", version: 1,
  title: "Der Hunderter-Rechenrahmen",
  sub: "Zahlen sehen, einstellen und damit rechnen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Stelle die Aufgabe am Rechenrahmen ein. Erst die Reihe voll machen, dann weiter.",
  notes: [
    ["Zielgruppe und Aufbau", "Das Heft richtet sich an Kinder mit Schwierigkeiten beim Rechnen. Es führt in kleinen Schritten vom Zahlenraum bis 10 über 20 und die Zehnerzahlen zu den Zahlen bis 100 und erst danach zum Rechnen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel."],
    ["Nicht zählen, sondern sehen", "Die Fünfer- und Zehnerstruktur („Kraft der Fünf“) wird ausdrücklich geübt (Blitzblick, „5 + 2“). Achten Sie darauf, dass Kugeln in Gruppen geschoben und nicht einzeln abgezählt werden: Im interaktiven Rahmen schiebt ein Tipp auf eine Kugel alle Kugeln davor mit. Wer weiter einzeln zählt, braucht mehr Zeit auf den Seiten 1–3."],
    ["Vom Material zur Vorstellung", "Am Rahmen handeln → Bild beschreiben → im Kopf vorstellen → ohne Hilfe rechnen. Der echte Rechenrahmen bleibt jederzeit erlaubt; die ersten Seiten unbedingt auch am echten Rahmen arbeiten. Lassen Sie die Kinder ihre Handlungen versprachlichen („Ich mache erst die Reihe voll …“)."],
    ["Zehnerübergang", "Vor dem Zehnerübergang werden alle Voraussetzungen einzeln gesichert: Zehnerfreunde, bis zur vollen Reihe ergänzen und zurückgehen, den zweiten Summanden passend zerlegen. Wenn ein Kind beim Übergang scheitert, prüfen Sie zuerst diese Teilschritte."],
    ["Typische Hürden", "Zahlendreher (34/43): Ablesen immer mit Sprache koppeln („3 volle Reihen und 4“). · Einer und Zehner verwechselt (34 + 20 als 36): zurück zu „ganze Reihen dazu“. · Zählendes Rechnen beim Übergang: auf die Zehnerfreunde zurückgehen."],
    ["Interaktive Umsetzung", "Einstellen: eine Kugel antippen schiebt sie und alle davor nach links; eine linke Kugel antippen schiebt zurück. Grün = dazugeschobene Kugeln. Bewertet wird die Darstellung „erst volle Reihen, dann die Einer“. „Streiche durch“ wird als Zurückschieben umgesetzt. Der Blitzblick (Partneraufgabe) ist als Spiel umgesetzt."],
  ],
};
const ZE5 = l => l.map(n => ({ e: [`${n} = 5 + [${n - 5}]`] }));
const L = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const ZEL = n => `[${Math.floor(n / 10)}] Z + [${n % 10}] E = [${n}]`;
const SET = (l, rows) => l.map(n => ({ rr: RRS(n, 0, rows), lab: `Einstellen: ${n}` }));
const ROW = (a, o, b, ex) => ({ rr: RRS(calc(a, o, b), a), e: [E(a, o, b)], ex, lab: `${a} ${M(o)} ${b} am Rahmen` });
const ROW2 = (a, o, b, lvl, ex) => ({ rr: RRS(calc(a, o, b), a), e: STEP(a, o, b, lvl), ex, small: true, lab: `${a} ${M(o)} ${b} am Rahmen` });
const STP = (l, o, lvl) => l.map(([a, b]) => ({ e: STEP(a, o, b, lvl), small: true }));
const KL = (l, o) => l.map(([a, b]) => ({ e: [E(a % 10, o, b), E(a, o, b)] }));
const zer = (q, opts, ok) => ({ choice: { q, opts, ok, hint: "Wie viele fehlen bis zur vollen Reihe? Bzw. wie viele Einer gehen zuerst weg?" } });
const VN = { head: ["V", "Zahl", "N"] }, NZ = { head: ["NZ", "Zahl", "NZ"] };
const CMPS = (a, b) => `${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`;

const PAGES = [
 /* S. 2 */
 { t: "Den Rechenrahmen kennenlernen", foot: "Arbeiten Sie die ersten Seiten unbedingt am echten Rechenrahmen.",
   tip: { l: ["Das ist der Rechenrahmen.", "In jeder Reihe sind 10 Kugeln."], vis: { rr: RR(0, 10) }, r: ["Wir schieben die Kugeln nach links. Nur die Kugeln links zählen."] },
   merk: "Wörter: Eine volle Reihe hat 10 Kugeln. Das ist 1 Zehner. Einzelne Kugeln sind Einer.",
   tasks: [
    { lv: 1, txt: "Schau genau hin und ergänze.", cols: 1, items: [{ e: ["In einer Reihe sind [5] blaue und [5] gelbe Kugeln.", "Zusammen sind es [10] Kugeln. Der Rahmen hat [10] Reihen.", "Ab der [6]. Reihe sind die Farben getauscht."], small: true }] },
    { lv: 1, txt: "Wie viele Kugeln sind links? Wie viele sind rechts?", cols: 2, items: [3, 6, 8, 4, 9, 5].map((n, i) => ({ rr: RR(n, 1), e: [`links [${n}]   rechts [${10 - n}]`], ex: i === 0, lab: `Rahmen ${n}` })) },
    { lv: 1, txt: "Wie siehst du die Zahl? Ergänze.", cols: 3, items: ZE5([7, 9, 6, 10, 8, 9]) },
   ], more: "r10" },
 /* S. 3 */
 { t: "Zahlen bis 10 sehen", foot: "Kraft der Fünf: Anzahlen strukturiert erfassen statt einzeln abzählen.",
   tip: { l: ["5 blaue und 2 gelbe. Das sind 7."], vis: { rr: RR(7, 1) }, eq: "5 + 2 = 7", r: ["Ich zähle nicht einzeln. Ich sehe die 5 auf einen Blick!"] },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es? Schau auf die Farben.", cols: 3, items: [7, 4, 9, 6, 10, 3, 8, 5, 2].map((n, i) => ({ rr: RR(n, 1), e: [`[${n}]`], ex: i === 0, lab: `Rahmen ${n}` })) },
    { lv: 1, txt: "Wie siehst du die Zahl? Ergänze.", cols: 3, items: ZE5([6, 8, 9, 7, 10, 6]) },
    { lv: 1, txt: "Blitzblick: Die Kugeln erscheinen nur ganz kurz. Welche Zahl war es? Erkläre: Wie hast du sie gesehen?", blitz: { rounds: 6, max: 10, min: 2, rows: 1, rr: true } },
    { lv: 1, txt: "Wie siehst du die Zahl? Ergänze.", cols: 3, items: ZE5([8, 7, 9, 10, 8, 9]) },
   ], more: "r10" },
 /* S. 4 */
 { t: "Zahlen bis 10 einstellen",
   tasks: [
    { lv: 1, mat: true, txt: "Stelle die Zahl ein: Tippe die Kugel an, bis zu der geschoben werden soll.", cols: 3, items: [4, 7, 9, 6, 3, 8].map(n => ({ e: [], rr: RRS(n, 0, 1), lab: `Einstellen: ${n}`, cap: n })) },
    { lv: 1, txt: "Wie viele Kugeln fehlen bis zur vollen Reihe?", cols: 3, items: [7, 4, 9, 2, 6, 8].map(n => ({ rr: RR(n, 1), e: [E(n, "+", 10 - n, "ar")], lab: `Rahmen ${n}` })) },
    { lv: 1, txt: "Wie siehst du die Zahl? Ergänze.", cols: 3, items: ZE5([7, 6, 9, 10, 7, 9]) },
    { lv: 1, txt: "Zehnerfreunde", cols: 3, items: [2, 3, 1, 9, 7, 5].map(a => ({ e: [E(a, "+", 10 - a, "ar")] })) },
    { lv: 1, txt: "Wie siehst du die Zahl? Ergänze.", cols: 3, items: ZE5([8, 10, 9, 7, 7, 8]) },
   ], more: "r10" },
 /* S. 5 */
 { t: "Zehnerfreunde", foot: "Die Zerlegungen der 10 sind die wichtigste Grundlage für den Zehnerübergang.",
   tip: { l: ["6 links, 4 rechts.", "6 und 4 sind Zehnerfreunde."], vis: { rr: RR(6, 1) }, eq: "6 + 4 = 10" },
   tasks: [
    { lv: 1, txt: "Finde den Zehnerfreund.", tables: [{ head: ["links", "rechts"], ex: [0], rows: range(0, 10).map(n => [String(n), `[${10 - n}]`]) }] },
    { lv: 1, txt: "", cols: 2, items: [7, 2, 5, 9, 3, 6, 1, 8, 4].map(a => ({ e: [E(a, "+", 10 - a, "ar")] })) },
    { lv: 1, txt: "", cols: 3, items: L([[10, "-", 3], [10, "-", 8], [10, "-", 5], [10, "-", 1], [10, "-", 6], [10, "-", 9]]) },
    { lv: 1, txt: "Zehnerfreunde", cols: 3, items: [1, 3, 7, 5, 8, 2].map(a => ({ e: [E(a, "+", 10 - a, "ar")] })) },
   ], more: "zf" },
 /* S. 6 */
 { t: "Zahlen bis 20",
   tip: { l: ["1 volle Reihe und 3 Kugeln."], vis: { rr: RR(13, 2) }, eq: "10 + 3 = 13" },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 3, items: [12, 16, 18, 11, 15, 19, 14, 17, 20].map((n, i) => ({ rr: RR(n, 2), e: [`10 + [${n - 10}] = [${n}]`], ex: i === 0, lab: `Rahmen ${n}` })) },
    { lv: 2, txt: "Stell es dir vor. Welche Zahl ist es?", cols: 1, items: [["1 volle Reihe und 5 Kugeln. Das sind", 15], ["1 volle Reihe und 5 und 3 Kugeln. Das sind", 18], ["2 volle Reihen. Das sind", 20]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 1, txt: "Rechne mit der 10.", cols: 3, items: L([[10, "+", 2], [15, "-", 5], [10, "+", 7], [14, "-", 4], [10, "+", 3], [18, "-", 8]]) },
   ], more: "r20" },
 /* S. 7 */
 { t: "Zahlen bis 20",
   tasks: [
    { lv: 1, mat: true, txt: "Stelle ein. Zuerst die volle Reihe.", cols: 3, items: [12, 17, 15, 19, 14, 20].map(n => ({ rr: RRS(n, 0, 2), lab: `Einstellen: ${n}`, cap: n })) },
    { lv: 1, txt: "Wie viele fehlen bis 20?", cols: 3, items: [16, 13, 18].map(n => ({ rr: RR(n, 2), e: [E(n, "+", 20 - n, "ar")], lab: `Rahmen ${n}` })) },
    { lv: 1, txt: "", cols: 3, items: L([[10, "+", 6], [10, "+", 9], [10, "+", 2], [16, "-", 6], [18, "-", 8], [15, "-", 5]]) },
    { lv: 2, txt: "", cols: 3, items: [14, 11, 17, 15, 19, 12].map(a => ({ e: [E(a, "+", 20 - a, "ar")] })) },
    { lv: 1, txt: "Rechne mit der 10.", cols: 3, items: L([[10, "+", 3], [14, "-", 4], [10, "+", 8], [19, "-", 9], [10, "+", 7], [12, "-", 2]]) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[15, "+", 4], [12, "+", 7], [12, "+", 4], [13, "-", 1], [16, "-", 5], [14, "-", 3]]) },
   ], more: "r20" },
 /* S. 8 */
 { t: "Volle Reihen: Zehnerzahlen",
   tip: { l: ["3 volle Reihen sind 3 Zehner."], vis: { rr: RR(30, 10) }, eq: "3 Z = 30", r: ["Ich zähle die Reihen, nicht die Kugeln!"] },
   merk: "Bei der 50 wechseln die Farben. 5 volle Reihen sind die Hälfte vom Rahmen. Das hilft beim Ablesen: 7 Reihen sind 5 Reihen und 2 Reihen.",
   tasks: [
    { lv: 1, txt: "Wie viele volle Reihen? Welche Zahl?", cols: 3, items: [2, 4, 5, 6, 8, 7].map((n, i) => ({ rr: RR(10 * n, 10), e: [`[${n}] Z = [${10 * n}]`], ex: i === 0, lab: `Rahmen ${10 * n}` })) },
    { lv: 1, txt: "", cols: 4, items: ["4 Z = [40]", "9 Z = [90]", "2 Z = [20]", "6 Z = [60]", "50 = [5] Z", "30 = [3] Z", "80 = [8] Z", "100 = [10] Z"].map(s => ({ e: [s] })) },
   ], more: "rz" },
 /* S. 9 */
 { t: "Volle Reihen: Zehnerzahlen",
   tasks: [
    { lv: 1, mat: true, txt: "Stelle ein. Schiebe ganze Reihen.", cols: 3, items: SET([30, 60, 90], 10).map((it, i) => ({ ...it, cap: [30, 60, 90][i] })) },
    { lv: 1, txt: "Wie viele fehlen bis 100?", cols: 3, items: [70, 40, 90].map(n => ({ rr: RR(n, 10), e: [E(n, "+", 100 - n, "ar")], lab: `Rahmen ${n}` })) },
    { lv: 1, txt: "Zähle in Zehnerschritten.", cols: 1, items: [{ reihe: range(1, 10).map(k => [1, 2, 5, 8].includes(k) ? String(10 * k) : `[${10 * k}]`), lab: "Zehnerschritte" }] },
    { lv: 1, txt: "Welche Zahl ist eingestellt?", cols: 4, items: [20, 60, 40, 70].map(n => ({ rr: RR(n, 10), e: [`[${n}]`], lab: `Rahmen ${n}` })) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[40, "+", 20], [30, "+", 40], [70, "+", 30], [60, "-", 30], [100, "-", 20], [40, "-", 30]]) },
   ], more: "rz" },
 /* S. 10 */
 { t: "Zahlen bis 100 ablesen",
   tip: { l: ["Erst die vollen Reihen: 4 Zehner.", "Dann die Kugeln: 3 Einer."], vis: { rr: RR(43, 10) }, eq: "4 Z + 3 E = 43" },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist eingestellt?", cols: 3, items: [43, 21, 32, 54, 63, 15, 81, 72, 94].map((n, i) => ({ rr: RR(n, 10), e: [ZEL(n)], ex: i === 0, lab: `Rahmen ${n}` })) },
   ], more: "r100" },
 /* S. 11 */
 { t: "Zahlen bis 100 ablesen",
   tip: { l: ["3 volle Reihen. Dann 5 und 2 Kugeln."], vis: { rr: RR(37, 10) }, eq: "3 Z + 7 E = 37", r: ["Auch hier hilft die 5!"] },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist eingestellt?", cols: 3, items: [28, 46, 57, 69, 76, 88, 39, 17, 96].map(n => ({ rr: RR(n, 10), e: [ZEL(n)], lab: `Rahmen ${n}` })) },
   ], more: "r100" },
 /* S. 12 */
 { t: "Zahlen bis 100 einstellen",
   tip: { l: ["Erst die vollen Reihen.", "Dann die Einer einzeln."], vis: { rr: RR(34, 10) }, r: ["So geht es schnell, und ich verzähle mich nicht."] },
   tasks: [
    { lv: 1, mat: true, txt: "Stelle die Zahl ein.", cols: 3, items: [24, 36, 52, 47, 63, 78].map(n => ({ rr: RRS(n, 0, 10), lab: `Einstellen: ${n}`, cap: n })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [56, 29, 81, 40, 75, 18].map(n => ({ e: [`${Math.floor(n / 10)} Z + ${n % 10} E = [${n}]`] })) },
    { lv: 1, txt: "Wie siehst du die Zahl? Ergänze.", cols: 3, items: ZE5([6, 10, 9, 7, 6, 9]) },
   ], more: "set" },
 /* S. 13 */
 { t: "Zahl, Bild und Sprache", foot: "Zahlendreher (34/43) sind bei Kindern mit Rechenschwierigkeiten häufig: Ablesen immer mit Sprache verbinden.",
   tasks: [
    { lv: 2, txt: "Was gehört zusammen? Schreibe den Buchstaben dazu. Achtung, Zahlendreher!", cols: 4, items: [[34, "A"], [43, "B"], [53, "C"], [35, "D"]].map(([n, b]) => ({ rr: RR(n, 10), e: [`${b}`], lab: `Bild ${b}` })) },
    { lv: 2, txt: "", cols: 2, items: [["43 →", "B"], ["35 →", "D"], ["34 →", "A"], ["53 →", "C"], ["3 volle Reihen und 5 Kugeln →", "D"], ["5 volle Reihen und 3 Kugeln →", "C"], ["4 volle Reihen und 3 Kugeln →", "B"], ["3 volle Reihen und 4 Kugeln →", "A"]].map(([t, b]) => ({ e: [`${t} [${b}]`], small: true })) },
    { lv: 2, txt: "Tim hat abgelesen. Stimmt das?", cols: 3, items: [[62, 26, 0], [48, 48, 1], [71, 17, 0]].map(([n, t, ok]) => ({ rr: RR(n, 10), choice: { q: `Tim sagt: ${t}`, opts: ["stimmt", "stimmt nicht"], ok: ok ? 0 : 1, hint: "Zähle zuerst die vollen Reihen." }, e: [`Die Zahl ist [${n}].`], lab: `Tim ${t}` })) },
    { lv: 1, txt: "Sprich und schreibe.", cols: 1, items: [{ rr: RR(56, 10), e: ["Ich sehe [5] volle Reihen und [6] Kugeln. Das ist die Zahl [56]."], row: true, lab: "Rahmen 56" }] },
    { lv: 1, txt: "Wer bin ich?", cols: 2, items: [["Ich bin 10 größer als 12.", 22], ["Ich bin 1 kleiner als 47.", 46], ["Ich habe 3 Zehner und 9 Einer.", 39], ["Ich bin der Nachfolger von 49.", 50]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
   ], more: "r100" },
 /* S. 14 */
 { t: "Zahlen im Kopf vorstellen",
   merk: "Stell dir den Rechenrahmen im Kopf vor. Du kannst die Augen schließen. Prüfe danach mit dem echten Rechenrahmen.",
   tasks: [
    { lv: 2, txt: "Stell dir die Zahl vor. Schreibe „ja“ oder „nein“.", tables: [{ head: ["Zahl", "volle Reihen", "Kugeln in der nächsten Reihe", "mehr als 5 Kugeln?"], ex: [0], rows: [46, 72, 38, 91, 55, 63, 87].map(n => [String(n), `[${Math.floor(n / 10)}]`, `[${n % 10}]`, `[${n % 10 > 5 ? "ja" : "nein"}]`]) }] },
    { lv: 2, txt: "Welche Zahl ist es?", cols: 1, items: [["6 volle Reihen und 3 Kugeln:", 63], ["8 volle Reihen und 5 und 2 Kugeln:", 87], ["4 volle Reihen und keine Kugel:", 40], ["9 volle Reihen und 5 Kugeln:", 95]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 2, txt: "Stell dir die Zahl vor. Ergänze.", cols: 2, items: [74, 29, 50, 83].map(n => ({ e: [`${n}: [${Math.floor(n / 10)}] volle Reihen und [${n % 10}] Kugeln`], small: true })) },
   ], more: "kopf" },
 /* S. 15 */
 { t: "Eine Kugel mehr, eine Kugel weniger",
   tip: { l: ["1 Kugel weniger: 44"], vis: { rr: RR(45, 10) }, r: ["1 Kugel mehr: 46"] },
   tasks: [
    { lv: 1, mat: true, txt: "Schreibe Vorgänger (V) und Nachfolger (N).", cols: 3, items: [45, 58, 81].map((n, i) => ({ rr: RR(n, 10), e: [`V [${n - 1}]   ${n}   N [${n + 1}]`], ex: i === 0, lab: `Rahmen ${n}` })) },
    { lv: 1, txt: "Achtung, hier wird eine Reihe voll oder leer!", cols: 3, items: [40, 59, 30].map(n => ({ rr: RR(n, 10), e: [`V [${n - 1}]   ${n}   N [${n + 1}]`], lab: `Rahmen ${n}` })) },
    { lv: 2, txt: "Wer bin ich?", cols: 2, items: [["Ich bin 10 größer als 23.", 33], ["Ich bin 1 kleiner als 31.", 30], ["Ich habe 1 Zehner und 2 Einer.", 12], ["Ich bin der Nachfolger von 28.", 29]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
   ], more: "vn" },
 /* S. 16 */
 { t: "Nachbarzehner",
   tip: { l: ["34 hat 3 volle Reihen: 30."], vis: { rr: RR(34, 10) }, r: ["Mit 4 vollen Reihen sind es 40."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Nachbarzehner (NZ) auf.", cols: 3, items: [34, 67, 82].map((n, i) => ({ rr: RR(n, 10), e: [`NZ [${n - n % 10}]   ${n}   NZ [${n - n % 10 + 10}]`], ex: i === 0, lab: `Rahmen ${n}` })) },
    { lv: 2, txt: "Mehr als 5 Kugeln in der Reihe? Dann liegt die Zahl näher am größeren Nachbarzehner.", cols: 2, items: [34, 67, 82, 19, 53, 76].map(n => ({ e: [`${n} liegt näher an [${n % 10 < 5 ? n - n % 10 : n - n % 10 + 10}]`], small: true })) },
    { lv: 1, txt: "Schreibe die Nachbarzehner (NZ).", tables: [{ ...NZ, ex: [], rows: [57, 87, 29].map(n => [`[${n - n % 10}]`, String(n), `[${n - n % 10 + 10}]`]) }, { ...NZ, ex: [], rows: [43, 26, 19].map(n => [`[${n - n % 10}]`, String(n), `[${n - n % 10 + 10}]`]) }] },
   ], more: "vn" },
 /* S. 17 */
 { t: "Vergleichen",
   tip: { l: ["36 hat 3 volle Reihen. 42 hat 4 volle Reihen."], multi: [{ rr: RR(36, 10) }, { rr: RR(42, 10) }], r: ["Also ist 42 größer: 36 < 42"] },
   tasks: [
    { lv: 1, txt: "Vergleiche: Tippe <, > oder = an.", cols: 2, items: [[25, 52], [47, 43], [60, 59], [38, 38]].map(([a, b]) => ({ multi: [{ rr: RR(a, 10) }, { rr: RR(b, 10) }], e: [CMPS(a, b)], lab: `${a} und ${b}` })) },
    { lv: 2, txt: "", cols: 3, items: [[29, 31], [74, 47], [50, 50], [66, 69], [81, 18], [45, 54]].map(([a, b]) => ({ e: [CMPS(a, b)] })) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [[77, 77], [31, 31], [39, 49], [90, 100], [53, 53], [20, 20]].map(([a, b]) => ({ e: [CMPS(a, b)] })) },
   ], more: "cmp" },
 /* S. 18 */
 { t: "Zehner dazu",
   tip: { l: ["Ich schiebe 2 volle Reihen dazu."], vis: { rr: RR(54, 10) }, eq: "34 + 20 = 54", r: ["Nur die Zehner ändern sich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Schiebe ganze Reihen dazu und rechne.", cols: 3, items: [[23, 30], [41, 20], [15, 40], [52, 30], [36, 10], [64, 20]].map(([a, b], i) => ROW(a, "+", b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[26, "+", 30], [47, "+", 20], [12, "+", 50], [58, "+", 40], [33, "+", 60], [71, "+", 10]]) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[63, "+", 10], [39, "+", 50], [56, "+", 30], [19, "+", 80], [36, "+", 40], [40, "+", 40]]) },
   ], more: "zehner" },
 /* S. 19 */
 { t: "Zehner weg",
   tip: { l: ["Ich schiebe 2 volle Reihen weg."], vis: { rr: RR(37, 10) }, eq: "57 − 20 = 37", r: ["Ich streiche ganze Reihen durch."] },
   tasks: [
    { lv: 1, txt: "Schiebe ganze Reihen zurück und rechne.", cols: 3, items: [[57, 20], [82, 40], [66, 30], [49, 20], [95, 60], [73, 50]].map(([a, b], i) => ROW(a, "-", b, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: L([[68, "-", 30], [84, "-", 20], [39, "-", 10], [97, "-", 50], [76, "-", 40], [55, "-", 30]]) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[44, "-", 10], [83, "-", 60], [50, "-", 10], [49, "-", 30], [99, "-", 60], [61, "-", 20]]) },
   ], more: "zehner" },
 /* S. 20 */
 { t: "Einer dazu",
   tip: { l: ["Die Reihe wird nicht voll."], vis: { rr: RR(47, 10) }, eq: "42 + 5 = 47", r: ["Nur die Einer ändern sich."] },
   tasks: [
    { lv: 1, mat: true, txt: "Stelle ein, schiebe dazu und rechne.", cols: 3, items: [[42, 5], [31, 6], [73, 2], [24, 5], [60, 7], [85, 3]].map(([a, b], i) => ROW(a, "+", b, i === 0)) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: KL([[23, 4], [51, 7], [66, 3]], "+") },
    { lv: 1, txt: "", cols: 3, items: L([[34, "+", 5], [52, "+", 6], [71, "+", 8], [13, "+", 4], [86, "+", 2], [45, "+", 3]]) },
   ], more: "einer" },
 /* S. 21 */
 { t: "Einer weg",
   tip: { l: ["Ich schiebe 4 Kugeln weg."], vis: { rr: RR(44, 10) }, eq: "48 − 4 = 44", r: ["Die Reihe wird nicht leer."] },
   tasks: [
    { lv: 1, txt: "Schiebe zurück und rechne.", cols: 3, items: [[48, 4], [67, 4], [39, 6], [56, 3], [78, 7], [95, 2]].map(([a, b], i) => ROW(a, "-", b, i === 0)) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: KL([[29, 5], [87, 3], [58, 6]], "-") },
    { lv: 1, txt: "", cols: 3, items: L([[57, "-", 4], [89, "-", 6], [36, "-", 5], [68, "-", 7], [94, "-", 3], [75, "-", 2]]) },
   ], more: "einer" },
 /* S. 22 */
 { t: "Bis zur vollen Reihe",
   tip: { l: ["Bis zur vollen Reihe fehlen 4.", "6 und 4 sind Zehnerfreunde."], vis: { rr: RR(50, 10) }, eq: "46 + 4 = 50" },
   tasks: [
    { lv: 1, mat: true, txt: "Mache die Reihe voll.", cols: 3, items: [23, 58, 81, 37, 64, 19].map(a => ({ rr: RRS(a - a % 10 + 10, a), e: [E(a, "+", 10 - a % 10, "ar")], lab: `${a} bis zur vollen Reihe` })) },
    { lv: 1, txt: "", cols: 3, items: [42, 77, 15, 69, 33, 86].map(a => ({ e: [E(a, "+", 10 - a % 10, "ar")] })) },
    { lv: 1, txt: "Die Zehnerfreunde helfen.", cols: 3, items: KL([[37, 3], [52, 8], [89, 1]], "+") },
   ], more: "voll" },
 /* S. 23 */
 { t: "Zurück bis zur vollen Reihe",
   tip: { l: ["Ich schiebe die 3 Einer weg."], vis: { rr: RR(50, 10) }, eq: "53 − 3 = 50", r: ["Jetzt sind nur noch volle Reihen da."] },
   tasks: [
    { lv: 1, txt: "Schiebe zurück bis zur vollen Reihe.", cols: 3, items: [34, 72, 58, 91, 46, 67].map(a => ({ rr: RRS(a - a % 10, a), e: [E(a, "-", a % 10, "ar")], lab: `${a} zurück zur vollen Reihe` })) },
    { lv: 1, txt: "", cols: 3, items: [25, 63, 88, 41, 99, 17].map(a => ({ e: [E(a, "-", a % 10, "ar")] })) },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: KL([[64, 4], [28, 8], [93, 3]], "-") },
   ], more: "voll" },
 /* S. 24 */
 { t: "Plus über den Zehner vorbereiten",
   tip: { l: ["38 + 5: Bis zur vollen Reihe fehlen 2.", "Also zerlege ich die 5 in 2 und 3."], vis: { rr: RR(38, 10) }, eq: "5 = 2 + 3" },
   tasks: [
    { lv: 2, txt: "Wie zerlegst du?", tables: [{ head: ["Aufgabe", "bis zur vollen Reihe", "dann noch"], ex: [0], rows: [[38, 5], [47, 6], [59, 4], [26, 7], [65, 8], [77, 5], [18, 6]].map(([a, b]) => [`${a} + ${b}`, `[${10 - a % 10}]`, `[${b - 10 + a % 10}]`]) }] },
    { lv: 2, txt: "Welche Zerlegung hilft? Tippe sie an.", cols: 1, items: [zer("47 + 5", ["5 = 1 + 4", "5 = 2 + 3", "5 = 3 + 2"], 2), zer("68 + 4", ["4 = 1 + 3", "4 = 2 + 2", "4 = 3 + 1"], 1), zer("29 + 7", ["7 = 1 + 6", "7 = 2 + 5", "7 = 3 + 4"], 0)] },
    { lv: 1, txt: "Ergänze bis zum nächsten Zehner.", cols: 3, items: [58, 79, 11, 55].map(a => ({ e: [E(a, "+", 10 - a % 10, "ar")] })) },
   ], more: "plus" },
 /* S. 25 */
 { t: "Plus über den Zehner",
   tip: { l: ["Erst die Reihe voll machen: 38 + 2 = 40."], vis: { rr: RR(43, 10) }, eq: "38 + 5 = 43", r: ["Dann in der nächsten Reihe weiter: 40 + 3 = 43."] },
   tasks: [
    { lv: 1, mat: true, txt: "Stelle ein, schiebe dazu und rechne in zwei Schritten.", cols: 2, items: [[38, 5], [27, 5], [46, 7], [58, 4]].map(([a, b], i) => ROW2(a, "+", b, 1, i === 0)) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[56, "+", 3], [85, "+", 3], [66, "+", 20]]) },
   ], more: "plus" },
 /* S. 26 */
 { t: "Plus über den Zehner",
   tasks: [
    { lv: 1, txt: "Stelle ein, schiebe dazu und rechne in zwei Schritten.", cols: 2, items: [[35, 8], [19, 4], [67, 6], [76, 5]].map(([a, b]) => ROW2(a, "+", b, 1)) },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 2, items: [[48, 9], [29, 7]].map(([a, b]) => ROW2(a, "+", b, 2)) },
   ], more: "plus" },
 /* S. 27 */
 { t: "Plus über den Zehner im Kopf",
   merk: "Stell dir den Rechenrahmen vor: Erst die Reihe voll machen, dann weiter. Wenn du unsicher bist, nimm den Rechenrahmen.",
   tasks: [
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[85, 8], [56, 7], [39, 3], [64, 9], [17, 6], [73, 8]], "+", 2) },
    { lv: 2, txt: "", cols: 3, items: L([[28, "+", 5], [46, "+", 6], [59, "+", 8], [37, "+", 4], [68, "+", 7], [15, "+", 9], [77, "+", 6], [49, "+", 3], [86, "+", 5]]) },
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[75, 8], [19, 7], [86, 8]], "+", 1) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[87, "+", 8], [83, "+", 8], [55, "+", 6], [53, "+", 8], [25, "+", 7], [26, "+", 8]]) },
   ], more: "plus" },
 /* S. 28 */
 { t: "Minus über den Zehner vorbereiten",
   tip: { l: ["43 − 5: Erst die 3 Einer weg.", "Also zerlege ich die 5 in 3 und 2."], vis: { rr: RR(43, 10) }, eq: "5 = 3 + 2" },
   tasks: [
    { lv: 2, txt: "Wie zerlegst du?", tables: [{ head: ["Aufgabe", "bis zur vollen Reihe zurück", "dann noch"], ex: [0], rows: [[43, 5], [52, 6], [71, 4], [34, 7], [65, 8], [86, 9], [23, 5]].map(([a, b]) => [`${a} − ${b}`, `[${a % 10}]`, `[${b - a % 10}]`]) }] },
    { lv: 2, txt: "Welche Zerlegung hilft? Tippe sie an.", cols: 1, items: [zer("62 − 5", ["5 = 1 + 4", "5 = 2 + 3", "5 = 3 + 2"], 1), zer("44 − 7", ["7 = 1 + 6", "7 = 2 + 5", "7 = 4 + 3"], 2), zer("91 − 3", ["3 = 1 + 2", "3 = 2 + 1"], 0)] },
    { lv: 1, txt: "Zurück bis zum Zehner.", cols: 3, items: [48, 79, 87, 73, 98, 76].map(a => ({ e: [E(a, "-", a % 10, "ar")] })) },
   ], more: "minus" },
 /* S. 29 */
 { t: "Minus über den Zehner",
   tip: { l: ["Erst die Reihe leer machen: 43 − 3 = 40."], vis: { rr: RR(38, 10) }, eq: "43 − 5 = 38", r: ["Dann in der Reihe davor weiter: 40 − 2 = 38."] },
   tasks: [
    { lv: 1, txt: "Schiebe zurück und rechne in zwei Schritten.", cols: 2, items: [[43, 5], [32, 5], [54, 7], [71, 4]].map(([a, b], i) => ROW2(a, "-", b, 1, i === 0)) },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[79, "-", 20], [69, "+", 9], [40, "+", 40]]) },
   ], more: "minus" },
 /* S. 30 */
 { t: "Minus über den Zehner",
   tasks: [
    { lv: 1, txt: "Schiebe zurück und rechne in zwei Schritten.", cols: 2, items: [[63, 8], [25, 7], [83, 6], [42, 9]].map(([a, b]) => ROW2(a, "-", b, 1)) },
    { lv: 2, txt: "Jetzt ohne Hilfe.", cols: 2, items: [[61, 3], [94, 8]].map(([a, b]) => ROW2(a, "-", b, 2)) },
   ], more: "minus" },
 /* S. 31 */
 { t: "Minus über den Zehner im Kopf",
   merk: "Stell dir den Rechenrahmen vor: Erst die Reihe leer machen, dann weiter. Wenn du unsicher bist, nimm den Rechenrahmen.",
   tasks: [
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[56, 9], [72, 4], [31, 6], [85, 7], [44, 8], [93, 5]], "-", 2) },
    { lv: 2, txt: "", cols: 3, items: L([[52, "-", 6], [81, "-", 3], [34, "-", 9], [66, "-", 8], [23, "-", 5], [75, "-", 7], [91, "-", 4], [47, "-", 9], [62, "-", 5]]) },
    { lv: 2, txt: "Rechne in zwei Schritten.", cols: 3, items: STP([[33, 8], [54, 9], [71, 6]], "-", 1) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: L([[27, "-", 8], [65, "-", 6], [77, "-", 8], [64, "-", 7], [92, "-", 6], [53, "-", 5]]) },
   ], more: "minus" },
 /* S. 32 */
 { t: "Ergänzen bis 100",
   tip: { l: ["Bis 100 fehlen 3 volle Reihen."], vis: { rr: RR(100, 10) }, eq: "70 + 30 = 100" },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele fehlen bis 100? Schiebe dazu.", cols: 2, items: [90, 40, 75, 85].map(a => ({ rr: RRS(100, a), e: [E(a, "+", 100 - a, "ar")], lab: `${a} bis 100` })) },
    { lv: 2, txt: "", cols: 3, items: [80, 20, 60, 95, 55, 35].map(a => ({ e: [E(a, "+", 100 - a, "ar")] })) },
    { lv: 3, txt: "Erst bis zur vollen Reihe, dann volle Reihen.", cols: 3, items: [48, 73, 91].map(a => ({ e: [E(a, "+", 100 - a, "ar")] })) },
    { lv: 1, txt: "Ergänze bis 100.", cols: 3, items: [30, 10, 90, 40, 60, 80].map(a => ({ e: [E(a, "+", 100 - a, "ar")] })) },
    { lv: 2, txt: "", cols: 3, items: [75, 45, 85, 95, 65, 25].map(a => ({ e: [E(a, "+", 100 - a, "ar")] })) },
   ], more: "e100" },
 /* S. 33 */
 { t: "Gemischte Übungen", foot: "Aufgabe 3 ist ein freiwilliges Zusatzangebot.",
   tasks: [
    { lv: 2, txt: "Schau genau: Plus oder minus? Zehner oder Einer?", cols: 3, items: L([[36, "+", 20], [36, "+", 2], [36, "+", 7], [54, "-", 30], [54, "-", 3], [54, "-", 8], [67, "+", 30], [67, "+", 5], [82, "-", 40], [82, "-", 6], [45, "+", 9], [71, "-", 5]]) },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [{ e: [KETTE(24, ["+30", "+6", "−20", "+5"])], lab: "Rechenkette ab 24" }, { e: [KETTE(83, ["−3", "−40", "+8", "−6"])], lab: "Rechenkette ab 83" }] },
    { lv: 3, txt: "Für Profis: Lisa stellt 46 ein. Sie schiebt 1 Reihe dazu. Dann schiebt sie 8 Kugeln dazu. Welche Zahl ist jetzt eingestellt?", cols: 1, items: [{ rr: RRS(64, 46), e: ["[64]"], lab: "Lisa" }] },
    { lv: 1, txt: "Schau genau.", cols: 3, items: L([[57, "-", 2], [74, "-", 10], [85, "+", 7], [97, "-", 9], [65, "+", 1], [42, "+", 40]]) },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [{ e: [KETTE(54, ["+10", "+3", "−7"])], lab: "Rechenkette ab 54" }] },
    { lv: 1, txt: "Gemischt: Schau genau, was du rechnen musst.", cols: 3, items: L([[75, "+", 2], [84, "+", 7], [75, "+", 9], [53, "-", 1], [82, "-", 20], [25, "+", 1]]) },
   ], more: "mix" },
 /* S. 34 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Zahl ist eingestellt? Stelle 62 ein.", cols: 2, items: [{ rr: RRS(62, 0, 10), lab: "Einstellen: 62", cap: 62 }, ...[39, 54, 86].map(n => ({ rr: RR(n, 10), e: [`[${n}]`], lab: `Rahmen ${n}` }))] },
    { lv: 1, txt: "", cols: 2, items: L([[46, "+", 30], [78, "-", 5], [63, "+", 4], [90, "-", 40]]) },
    { lv: 2, txt: "", cols: 2, items: L([[57, "+", 6], [83, "-", 7], [28, "+", 5], [64, "-", 9]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich sehe Zahlen am Rechenrahmen, ohne einzeln zu zählen.", "Ich kenne die Zehnerfreunde.", "Ich kann Zahlen bis 100 ablesen und einstellen.", "Ich schiebe Zehner und Einer dazu oder weg.", "Ich rechne über den Zehner: erst die Reihe voll oder leer machen, dann weiter."] },
   ] },
];

const UP = () => { for (;;) { const a = rnd(12, 88), b = rnd(3, 9); if (a % 10 + b > 10 && a % 10) return [a, b]; } };
const UM = () => { for (;;) { const a = rnd(21, 98), b = rnd(3, 9); if (a % 10 < b && a % 10) return [a, b]; } };
const MORE = {
  r10: { cols: 3, gen: () => { const n = rnd(2, 10); return { rr: RR(n, 1), e: [`[${n}]`] }; } },
  zf: { cols: 3, gen: () => { const a = rnd(1, 9); return { e: [E(a, "+", 10 - a, "ar")] }; } },
  r20: { cols: 3, gen: () => { const n = rnd(11, 20); return { rr: RR(n, 2), e: [`10 + [${n - 10}] = [${n}]`] }; } },
  rz: { cols: 3, gen: () => { const n = rnd(1, 10); return { rr: RR(10 * n, 10), e: [`[${n}] Z = [${10 * n}]`] }; } },
  r100: { cols: 3, gen: () => { const n = rnd(11, 99); return { rr: RR(n, 10), e: [ZEL(n)] }; } },
  set: { cols: 3, n: 3, gen: () => { const n = rnd(11, 99); return { rr: RRS(n, 0, 10), cap: n }; } },
  kopf: { cols: 2, gen: () => { const n = rnd(11, 99); return { e: [`${n}: [${Math.floor(n / 10)}] volle Reihen und [${n % 10}] Kugeln`], small: true }; } },
  vn: { cols: 3, gen: () => { const n = rnd(11, 98); return { e: [`V [${n - 1}]   ${n}   N [${n + 1}]`] }; } },
  cmp: { cols: 3, gen: () => { const a = rnd(10, 99), b = pick([10 * (a % 10) + Math.floor(a / 10), a + rnd(-3, 3), a + 10 * rnd(-2, 2), a]); return { e: [CMPS(a, Math.max(1, Math.min(100, b)))] }; } },
  zehner: { cols: 3, gen: () => { const a = rnd(11, 69), b = 10 * rnd(1, 9 - Math.floor(a / 10)); return Math.random() < .5 ? { rr: RRS(a + b, a), e: [E(a, "+", b)] } : { rr: RRS(a, a + b), e: [E(a + b, "-", b)] }; } },
  einer: { cols: 3, gen: () => { for (;;) { const a = rnd(11, 98), b = rnd(1, 8); if (a % 10 + b < 10) return Math.random() < .5 ? { rr: RRS(a + b, a), e: [E(a, "+", b)] } : { rr: RRS(a, a + b), e: [E(a + b, "-", b)] }; } } },
  voll: { cols: 3, gen: () => { let a; do a = rnd(11, 99); while (!(a % 10)); return Math.random() < .5 ? { e: [E(a, "+", 10 - a % 10, "ar")] } : { e: [E(a, "-", a % 10, "ar")] }; } },
  plus: { cols: 2, n: 4, gen: () => { const [a, b] = UP(); return { rr: RRS(a + b, a), e: STEP(a, "+", b, 2), small: true }; } },
  minus: { cols: 2, n: 4, gen: () => { const [a, b] = UM(); return { rr: RRS(a - b, a), e: STEP(a, "-", b, 2), small: true }; } },
  e100: { cols: 3, gen: () => { const a = Math.random() < .5 ? 10 * rnd(1, 9) : rnd(11, 99); return { e: [E(a, "+", 100 - a, "ar")] }; } },
  mix: { cols: 3, gen: () => Math.random() < .5 ? (([a, b]) => ({ e: [E(a, "+", b)] }))(UP()) : (([a, b]) => ({ e: [E(a, "-", b)] }))(UM()) },
};
