/* Heft 3 F · Zahlen bis 100 (Förderheft, lila Eule)
   Quelle: Mathe2_Heft03F_Zahlen_bis_100.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft3f", nr: "3 F", version: 1,
  title: "Zahlen bis 100",
  sub: "Zahlen sehen, lesen, schreiben und zerlegen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Nimm das Material (Knopf unten rechts) und lege die Zahl mit Zehnern und Einern.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Der Weg führt vom Material über das Bild und die Vorstellung zum Rechnen ohne Hilfe. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zahlen bis 20 → bis 50 (höchstens 5 Einer) → bis 100 mit Kraft der Fünf → Zehner und Einer symbolisch → Stellentafel → Geheimschrift lesen und zeichnen → Zahlwörter (Sprechrichtung) → Zahlendreher → Vorstellen ohne Material."],
    ["Typische Hürden", "Zahlendreher durch die Sprechweise („dreiundvierzig“ → 34): immer erst den Zehner schreiben lassen und laut lesen. · Null bei den Einern (60) wird weggelassen: die leere Einerspalte zeigen. · Stellentafel: Gleiche Plättchenzahl, aber andere Zahl (Aufgabe „24 und 42“) besprechen."],
    ["Interaktive Umsetzung", "Punktefelder: Reihen antippen zählt mit (10, 20, 30, 32). Stellentafel: in die Spalte tippen legt ein Plättchen, Plättchen antippen nimmt es weg. Geheimschrift: Knöpfe „＋ Strich“ und „＋ Punkt“, antippen nimmt weg. Lege- und Zeichenaufgaben zählen in der Punktzahl mit. Zahlwörter werden ohne Groß-/Kleinschreibung geprüft."],
  ],
};
const ZEL = (n, ex) => ex ? `${Math.floor(n / 10)} Z + ${n % 10} E = ${n}` : `[${Math.floor(n / 10)}] Z + [${n % 10}] E = [${n}]`;
const ZES = n => `${Math.floor(n / 10)} Z + ${n % 10} E = [${n}]`;
const ZZ = n => `${n} = [${n - n % 10}] + [${n % 10}]`;
const DREH = n => `${n} → [${10 * (n % 10) + Math.floor(n / 10)}]`;

const PAGES = [
 /* S. 2 */
 { t: "Zahlen bis 20",
   tip: { l: ["Eine volle Reihe ist ein Zehner.", "Dann noch 4 Einer."], vis: { f: FS(14, 2) }, eq: "1 Z + 4 E = 14" },
   tasks: [
    { lv: 1, txt: "Wie viele Punkte?", cols: 3, items: [14, 17, 12, 19, 15, 11, 18, 16, 20].map((n, i) => ({ f: FS(n, 2), e: [ZEL(n)], ex: i === 0, lab: `Feld ${n}` })) },
    { lv: 1, mat: true, txt: "Lege mit Plättchen und schreibe.", cols: 3, items: [16, 13, 19, 11, 17, 14].map(n => ({ e: [ZES(n)] })) },
    { lv: 1, txt: "Rechne mit der 10.", cols: 3, items: [E(10, "+", 3), E(16, "-", 6), E(10, "+", 1), E(17, "-", 7), E(10, "+", 8), E(14, "-", 4)].map(s => ({ e: [s] })) },
    { lv: 1, txt: "Übe weiter.", cols: 3, items: [E(13, "+", 3), E(13, "+", 2), E(16, "+", 3), E(18, "-", 6), E(13, "-", 2), E(15, "-", 2)].map(s => ({ e: [s] })) },
   ], more: "ze20" },
 /* S. 3 */
 { t: "Zahlen bis 50",
   tip: { l: ["Erst die vollen Reihen: 3 Zehner.", "Dann die Einer: 2."], vis: { pf: PF(32, 5) }, eq: "3 Z + 2 E = 32" },
   tasks: [
    { lv: 1, txt: "Wie viele Punkte? Tippe die Reihen an und zähle mit.", cols: 3, items: [32, 24, 41, 13, 35, 22, 44, 31, 50].map((n, i) => ({ pf: PF(n, 5), e: [ZEL(n)], ex: i === 0, lab: `Punktefeld ${n}` })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [56, 38, 90, 53, 17, 28].map(n => ({ e: [ZES(n)] })) },
    { lv: 1, txt: "Zerlege.", cols: 3, items: [49, 23, 71, 13, 56, 67].map(n => ({ e: [ZZ(n)] })) },
   ], more: "pf" },
 /* S. 4 */
 { t: "Zahlen bis 100",
   tip: { l: ["6 volle Reihen.", "Dann 5 und 2."], vis: { pf: PF(67, 10) }, eq: "6 Z + 7 E = 67", r: ["Ich sehe die 5. Ich zähle nicht einzeln."] },
   tasks: [
    { lv: 1, txt: "Wie viele Punkte?", cols: 3, items: [58, 76, 83, 69, 47, 95].map(n => ({ pf: { ...PF(n, 10), sm: true }, e: [ZEL(n)], lab: `Punktefeld ${n}` })) },
    { lv: 2, txt: "Stell es dir vor.", cols: 1, items: [["8 volle Reihen und 5 und 1:", 86], ["4 volle Reihen und 5 und 4:", 49]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 1, txt: "Wie siehst du die Zahl? Ergänze.", cols: 3, items: [8, 10, 7, 9, 7, 8].map(n => ({ e: [`${n} = 5 + [${n - 5}]`] })) },
   ], more: "pf" },
 /* S. 5 */
 { t: "Zehner und Einer",
   tip: { l: ["5 Zehner sind 50.", "50 und 8 sind 58."], eq: `${zeStatic(5, 8)}<span style="font-size:26px">58</span><span>50 + 8 = 58</span>` },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [23, 41, 36, 72, 59, 84, 17, 60, 95].map(n => ({ e: [ZES(n)] })) },
    { lv: 1, txt: "", cols: 3, items: [[30, 4], [60, 2], [20, 9], [50, 5], [70, 1], [40, 8]].map(([a, b]) => ({ e: [E(a, "+", b)] })) },
    { lv: 2, txt: "Zerlege.", cols: 3, items: [47, 86, 23, 65, 91, 38].map(n => ({ e: [ZZ(n)] })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [70, 82, 40, 16, 88, 15].map(n => ({ e: [ZES(n)] })) },
    { lv: 1, txt: "Zerlege.", cols: 3, items: [61, 73, 14, 86, 71, 13].map(n => ({ e: [ZZ(n)] })) },
   ], more: "ze" },
 /* S. 6 */
 { t: "Stellentafel",
   tip: { l: ["Plättchen bei Z sind Zehner.", "Plättchen bei E sind Einer."], vis: { st: ST(3, 4) }, eq: "3 Z + 4 E = 34" },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 3, items: [34, 21, 52, 43, 15, 61].map((n, i) => ({ st: ST(Math.floor(n / 10), n % 10), e: [ZEL(n)], ex: i === 0, lab: `Stellentafel ${n}` })) },
    { lv: 1, mat: true, txt: "Lege die Plättchen: Tippe in die Spalte Z oder E. Mit „− weg“ nimmst du eins weg.", cols: 3, items: [23, 41, 35].map(n => ({ st: STL(n) })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [78, 22, 63, 90, 35, 69].map(n => ({ e: [ZES(n)] })) },
    { lv: 1, txt: "Zerlege.", cols: 3, items: [15, 50, 25, 63, 69, 60].map(n => ({ e: [ZZ(n)] })) },
   ], more: "st" },
 /* S. 7 */
 { t: "Stellentafel",
   tasks: [
    { lv: 1, mat: true, txt: "Lege die Plättchen.", cols: 3, items: [56, 72, 38, 64, 47, 80].map(n => ({ st: STL(n) })) },
    { lv: 2, txt: "Gleiche Plättchen, andere Zahl! Schreibe beide Zahlen.", cols: 2,
      items: [[2, 4], [1, 3], [5, 3]].map(([a, b]) => ({ st: [ST(a, b), ST(b, a)], e: [`[${10 * a + b}] und [${10 * b + a}]`], lab: `Plättchen ${a} und ${b}` })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [13, 25, 80, 85, 46, 39].map(n => ({ e: [ZES(n)] })) },
    { lv: 1, txt: "Zerlege.", cols: 3, items: [23, 32, 56, 34, 74, 59].map(n => ({ e: [ZZ(n)] })) },
   ], more: "st" },
 /* S. 8 */
 { t: "Geheimschrift lesen",
   tip: { l: ["Ein Strich ist ein Zehner.", "Ein Punkt ist ein Einer."], vis: { gs: GS(2, 3) }, eq: "2 Z + 3 E = 23" },
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 3, items: [23, 14, 32, 41, 25, 13, 34, 43, 50].map((n, i) => ({ gs: GS(Math.floor(n / 10), n % 10), e: [ZEL(n)], ex: i === 0, lab: `Geheimschrift ${n}` })) },
    { lv: 1, txt: "Welche Zahl ist es?", cols: 4, items: [25, 75, 81, 51].map(n => ({ gs: GS(Math.floor(n / 10), n % 10), e: [`[${n}]`], lab: `Geheimschrift ${n}` })) },
   ], more: "gs" },
 /* S. 9 */
 { t: "Geheimschrift",
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es?", cols: 3, items: [57, 68, 76, 82, 39, 94].map(n => ({ gs: GS(Math.floor(n / 10), n % 10), e: [ZEL(n)], lab: `Geheimschrift ${n}` })) },
    { lv: 1, txt: "Zeichne in Geheimschrift.", cols: 3, items: [21, 34, 43].map(n => ({ gs: GSL(n) })) },
    { lv: 1, txt: "Welche Zahl ist es?", cols: 4, items: [36, 70, 26, 33].map(n => ({ gs: GS(Math.floor(n / 10), n % 10), e: [`[${n}]`], lab: `Geheimschrift ${n}` })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [69, 75, 49, 58, 80, 92].map(n => ({ e: [ZES(n)] })) },
   ], more: "gs" },
 /* S. 10 */
 { t: "Geheimschrift zeichnen",
   tasks: [
    { lv: 1, txt: "Zeichne in Geheimschrift.", cols: 3, items: [52, 65, 17, 76, 48, 83, 29, 91, 60].map(n => ({ gs: GSL(n) })) },
    { lv: 1, txt: "Welche Zahl ist es?", cols: 4, items: [44, 75, 85, 89].map(n => ({ gs: GS(Math.floor(n / 10), n % 10), e: [`[${n}]`], lab: `Geheimschrift ${n}` })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [38, 64, 76, 92, 31, 28].map(n => ({ e: [ZES(n)] })) },
   ], more: "gs" },
 /* S. 11 */
 { t: "Zahlwörter",
   tip: { l: ["Wir sprechen zuerst die Einer: drei-und-vierzig.", "Wir schreiben zuerst die Zehner: 4, dann 3."], eq: `<div style="text-align:center"><div style="font-size:28px">43</div><span style="color:var(--red)">drei</span>und<b>vierzig</b></div>` },
   merk: "Beim Schreiben: Erst den Zehner hören („vierzig“) und schreiben. Dann den Einer dahinter („drei“).",
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl.", cols: 2, items: [24, 36, 52, 47, 63, 85, 71, 98, 19, 44, 57, 82, 69, 33].map(n => ({ e: [`${numberWord(n)} [${n}]`] })), hint: "Tipp: Was hörst du am Ende? Das ist der Zehner. Schreibe ihn zuerst." },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 2, items: [59, 82, 24, 83, 57, 40].map(n => ({ e: [`${numberWord(n)} [${n}]`] })), hint: "Tipp: Was hörst du am Ende? Das ist der Zehner. Schreibe ihn zuerst." },
   ], more: "words" },
 /* S. 12 */
 { t: "Zahlwörter", foot: "Bei Aufgabe 1 und 3 die Zahlen laut lesen lassen.",
   tasks: [
    { lv: 2, txt: "Lies genau. Tippe die richtige Zahl an.", cols: 1, items: [26, 45, 73].map(n => ({ choice: { q: `${numberWord(n)}:`, opts: [String(n), String(10 * (n % 10) + Math.floor(n / 10))], ok: 0, hint: "Lies noch einmal: Der Zehner steht am Ende des Wortes." } })) },
    { lv: 1, txt: "Schreibe das Zahlwort.", cols: 2, items: [32, 57, 81, 49].map(n => ({ e: [`${n} [${numberWord(n)}]`] })) },
    { lv: 1, txt: "Zahlendreher: Tausche Zehner und Einer.", cols: 3, items: [36, 47, 82, 15, 91, 64].map(n => ({ e: [DREH(n)] })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 2, items: [54, 47, 61, 84, 67, 33].map(n => ({ e: [`${numberWord(n)} [${n}]`] })) },
    { lv: 1, txt: "Zahlendreher: Tausche Zehner und Einer.", cols: 3, items: [87, 85, 14, 31, 26, 58].map(n => ({ e: [DREH(n)] })) },
   ], more: "dreh" },
 /* S. 13 */
 { t: "Zahlen im Kopf vorstellen",
   merk: "Stell dir das Punktefeld im Kopf vor. Du kannst die Augen schließen.",
   tasks: [
    { lv: 2, txt: "Stell dir die Zahl vor. Schreibe „ja“ oder „nein“.",
      tables: [{ head: ["Zahl", "volle Reihen", "Einer", "mehr als 5 Einer?"], ex: [0], rows: [46, 72, 38, 91, 55, 63].map(n => [String(n), `[${Math.floor(n / 10)}]`, `[${n % 10}]`, `[${n % 10 > 5 ? "ja" : "nein"}]`]) }] },
    { lv: 1, txt: "Welche Zahl ist es?", cols: 2, items: [["7 Zehner und 4 Einer:", 74], ["2 Zehner und 9 Einer:", 29], ["5 Zehner und keine Einer:", 50], ["9 Zehner und 5 und 1 Einer:", 96]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 1, txt: "Wie viele Zehner? Wie viele Einer?", cols: 3, items: [58, 83, 17, 40, 99, 26].map(n => ({ e: [`${n}: [${Math.floor(n / 10)}] Z, [${n % 10}] E`] })) },
    { lv: 1, txt: "Wer bin ich?", cols: 2, items: [["Ich bin 10 größer als 64.", 74], ["Ich bin 1 kleiner als 77.", 76], ["Ich habe 5 Zehner und 4 Einer.", 54], ["Ich bin der Nachfolger von 81.", 82]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 3, items: [58, 22, 96, 47, 15, 51].map(n => ({ e: [ZES(n)] })) },
   ], more: "kopf" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Zahl ist es? Lege die 26.", cols: 3, items: [
      { pf: PF(37, 4), e: ["[37]"], lab: "Punktefeld 37" },
      { gs: GS(5, 4), e: ["[54]"], lab: "Geheimschrift 54" },
      { st: STL(26) } ] },
    { lv: 1, txt: "", cols: 2, items: [ZES(63), ZES(48), ZZ(75), ZZ(29)].map(s => ({ e: [s] })) },
    { lv: 2, txt: "Schreibe die Zahl.", cols: 2, items: [53, 68].map(n => ({ e: [`${numberWord(n)} [${n}]`] })) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne Zahlen im Punktefeld, ohne einzeln zu zählen.", "Ich lese und schreibe Zahlen mit Zehnern und Einern.", "Ich nutze die Stellentafel und die Geheimschrift.", "Ich lese und schreibe Zahlwörter richtig."] },
   ] },
];

const zz = () => rnd(11, 99);
const MORE = {
  ze20: { cols: 3, gen: () => { const n = rnd(11, 20); return Math.random() < .5 ? { f: FS(n, 2), e: [ZEL(n)] } : [ZES(n)]; } },
  pf: { cols: 3, gen: () => { const n = rnd(12, 99); return { pf: { ...PF(n, 10), sm: true }, e: [ZEL(n)] }; } },
  ze: { cols: 3, gen: () => { const n = zz(); return [pick([ZES(n), ZZ(n), E(n - n % 10, "+", n % 10)])]; } },
  st: { cols: 3, gen: () => { const n = zz(); return Math.random() < .5 ? { st: ST(Math.floor(n / 10), n % 10), e: [ZEL(n)] } : { st: STL(n) }; } },
  gs: { cols: 3, gen: () => { const n = zz(); return Math.random() < .5 ? { gs: GS(Math.floor(n / 10), n % 10), e: [`[${n}]`] } : { gs: GSL(n) }; } },
  words: { cols: 2, gen: () => { const n = rnd(21, 99); return { e: [`${numberWord(n)} [${n}]`] }; } },
  dreh: { cols: 3, gen: () => { let n; do n = rnd(12, 98); while (n % 10 === 0 || n % 11 === 0); return Math.random() < .5 ? [DREH(n)] : { e: [`${numberWord(n)} [${n}]`] }; } },
  kopf: { cols: 2, gen: () => { const n = zz(); return pick([[`${n}: [${Math.floor(n / 10)}] Z, [${n % 10}] E`], [`Ich bin 10 größer als ${n - 10}. [${n}]`], [`Ich bin der Nachfolger von ${n - 1}. [${n}]`], [`${Math.floor(n / 10)} Zehner und ${n % 10} Einer: [${n}]`]]); } },
};
