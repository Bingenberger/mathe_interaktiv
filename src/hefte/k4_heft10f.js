/* Klasse 4 · Heft 10 F · Rechnen bis 1 000 000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft10F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   G = fmtN (Dreiergruppen) · UEB: über den Hunderttausender in zwei Schritten (gorder) · SA sechsstellig */
const HEFT = {
  id: "k4heft10f", nr: "10 F", klasse: 4, version: 1,
  title: "Rechnen bis 1 000 000",
  sub: "Kleine Aufgabe, Hunderttausenderfreunde, über den Hunderttausender, schriftlich rechnen, Sachaufgaben · in kleinen Schritten",
  tool: ["stt", "zs"],
  hint: "Tipp: Lies jede große Zahl zuerst laut und prüfe: Wie viele Stellen hat sie?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Kleine Aufgabe hilft (Hunderttausender, Zehntausender) → Hunderttausenderfreunde → über den Hunderttausender mit vorgegebenen Schritten → Stellenwerte → schriftlich addieren und subtrahieren (erst ohne, dann mit Übertrag) → Sachaufgaben mit vorgegebener Rechnung → Tabellen."],
    ["Typische Hürden", "Bei sechsstelligen Zahlen geht leicht eine Stelle verloren. Die Kinder sollen jede Zahl zuerst laut lesen und die Stellenzahl prüfen. · Bei Sachaufgaben die Größen (Zuschauer, Fluggäste) in der Antwort wiederholen lassen."],
    ["Interaktive Umsetzung", "Zahlen dürfen mit oder ohne Leerzeichen eingegeben werden. Schriftliche Aufgaben werden Stelle für Stelle in Kästchen gerechnet. Rechenzeichen in Sachaufgaben werden angetippt, Antwortsätze sind vorgegeben."],
  ],
};
const G = fmtN, B = n => `[${G(n)}]`;
const E6 = (a, o, b, show = "ab") => { const r = calc(a, o, b), p = (v, k) => show.includes(k) ? G(v) : B(v); return `${p(a, "a")} ${M(o)} ${p(b, "b")} = ${p(r, "r")}`; };
const L = list => list.map(([a, o, b]) => ({ e: [E6(a, o, b)] }));
const KL = (a, o, b, u) => ({ e: [`${a / u} ${M(o)} ${b / u} = [${calc(a, o, b) / u}]`, E6(a, o, b)], small: true, lab: `kleine Aufgabe ${a} ${M(o)} ${b}` });
const BIS = (a, z) => ({ e: [`${G(a)} + ${B(z - a)} = ${G(z)}`] });
const ZUR = (a, z) => ({ e: [`${G(a)} − ${B(a - z)} = ${G(z)}`] });
const HT = 100000, up = a => Math.floor(a / HT) * HT + HT, down = a => Math.floor(a / HT) * HT;
const UEB = (a, o, b) => { const f = o === "+" ? up(a) - a : a - down(a), m = calc(a, o, f), r = calc(a, o, b);
  return { e: [`${G(a)} ${M(o)} ${G(b)} = ${B(r)}`, `${G(a)} ${M(o)} ${B(f)} = ${B(m)}`, `${B(m)} ${M(o)} ${B(b - f)} = ${B(r)}`], gorder: [[1, "Rechne erst bis zum Hunderttausender."], [2, "Rechne jetzt den Rest."], [0, "Schreibe das Ergebnis in die Aufgabe."]], small: true, lab: `${a} ${M(o)} ${b} in Schritten` }; };
const STELLE = (a, o, list) => ({ e: list.map(b => E6(a, o, b)), small: true, lab: `Stellen ${a}` });
const A = (a, b, o = {}) => SA([a, b], "+", o);
const AW = (a, b) => ({ ...A(a, b, { write: true }), html: `<b>${G(a)} + ${G(b)}</b>` });
const SU = (a, b, o = {}) => SA([a, b], "-", { method: "ab", ...o });
const SW = (a, b) => ({ ...SU(a, b, { write: true }), html: `<b>${G(a)} − ${G(b)}</b>` });
const KOPF = (a, o, b, kopf) => ({ e: [E6(a, o, b)], choice: { q: "", opts: ["im Kopf", "schriftlich"], ok: kopf ? 0 : 1 }, small: true, lab: `${a} ${o} ${b}` });
const TXT = t => `<div class="sbox">${t}</div>`;
const SACH = (t, a, o, b, ant) => { const r = calc(a, o, b); return { html: TXT(t), e: [`Rechnung: ${G(a)} [${M(o)}] ${G(b)} = ${B(r)}`, `Antwort: ${ant.replace("#", B(r))}`], small: true, lab: t.replace(/<[^>]+>/g, "") }; };
const TAB = `<table class="tabw"><tr><th>Jahr</th><th>Bücher</th><th>Spiele</th></tr><tr><th>2023</th><td>48 236</td><td>14 278</td></tr><tr><th>2024</th><td>51 340</td><td>16 562</td></tr></table>`;
/** Zufallsaufgabe ohne Übertrag (sechsstellig) */
const OHNE = () => { let a = 0, b = 0; for (let k = 0; k < 6; k++) { const x = rnd(k === 5 ? 1 : 0, 7), y = rnd(k === 5 ? 1 : 0, 8 - x); a += x * 10 ** k; b += y * 10 ** k; } return [a, b]; };

const PAGES = [
 /* S. 2 */
 { t: "Mit Hunderttausendern rechnen",
   tip: { l: ["Ich rechne mit Hunderttausendern wie mit Einern."], eq: "4 + 2 = 6<br>400 000 + 200 000 = 600 000" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 2, items: [[400000, "+", 200000], [300000, "+", 500000], [100000, "+", 700000], [600000, "+", 400000], [900000, "-", 300000], [800000, "-", 600000], [700000, "-", 500000], [1000000, "-", 200000]].map(([a, o, b]) => KL(a, o, b, HT)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[100000, "+", 600000], [100000, "+", 200000], [100000, "+", 300000], [100000, "+", 500000], [700000, "-", 200000], [600000, "-", 500000], [600000, "-", 200000], [700000, "-", 600000]]) },
    { lv: 2, txt: "", cols: 2, items: L([[1000000, "-", 100000], [300000, "-", 200000], [500000, "-", 200000], [900000, "-", 500000], [300000, "+", 600000], [200000, "+", 400000], [300000, "+", 700000], [500000, "+", 500000]]) },
   ], more: "ht" },
 /* S. 3 */
 { t: "Zehntausender dazu und weg",
   tip: { l: ["Die kleine Aufgabe hilft."], eq: "12 + 5 = 17<br>120 000 + 50 000 = 170 000" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 2, items: [[120000, "+", 50000], [340000, "+", 30000], [560000, "+", 20000], [710000, "+", 80000], [480000, "-", 60000], [950000, "-", 40000], [670000, "-", 50000], [290000, "-", 70000]].map(([a, o, b]) => KL(a, o, b, 10000)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[420000, "+", 50000], [320000, "+", 50000], [130000, "+", 50000], [150000, "+", 10000], [570000, "-", 40000], [530000, "-", 10000], [760000, "-", 50000], [640000, "-", 40000]]) },
    { lv: 2, txt: "", cols: 2, items: L([[330000, "+", 60000], [410000, "+", 40000], [870000, "+", 10000], [370000, "-", 70000], [140000, "-", 10000], [570000, "-", 70000], [620000, "+", 60000], [810000, "+", 50000]]) },
   ], more: "zt" },
 /* S. 4 */
 { t: "Hunderttausenderfreunde",
   tip: { l: ["Bis zum nächsten Hunderttausender: Wie viel fehlt?"], eq: "370 000 + 30 000 = 400 000" },
   tasks: [
    { lv: 1, txt: "Bis zum nächsten Hunderttausender.", cols: 2, items: [370000, 520000, 690000, 140000, 850000, 210000, 760000, 430000].map(a => BIS(a, up(a))) },
    { lv: 1, txt: "Zurück zum Hunderttausender.", cols: 2, items: [420000, 710000, 560000, 930000, 380000, 640000].map(a => ZUR(a, down(a))) },
    { lv: 2, txt: "Ergänze bis 1 000 000.", cols: 2, items: [700000, 400000, 750000, 250000].map(a => BIS(a, 1000000)) },
    { lv: 2, txt: "", cols: 2, items: [620000, 910000, 790000, 470000, 680000, 510000].map(a => BIS(a, up(a))) },
   ], more: "freunde" },
 /* S. 5 */
 { t: "Über den Hunderttausender: plus",
   tip: { l: ["Erst bis zum Hunderttausender, dann weiter."], eq: "370 000 + 30 000 = 400 000<br>400 000 + 50 000 = 450 000" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 2, items: [[470000, 80000], [660000, 80000], [270000, 60000], [180000, 50000]].map(([a, b]) => UEB(a, "+", b)) },
    { lv: 2, txt: "", cols: 2, items: [[770000, 80000], [740000, 90000]].map(([a, b]) => UEB(a, "+", b)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: L([[580000, "+", 60000], [690000, "+", 90000], [390000, "+", 90000], [470000, "+", 80000], [150000, "+", 90000], [260000, "+", 90000], [160000, "+", 50000], [690000, "+", 40000]]) },
   ], more: "uebp" },
 /* S. 6 */
 { t: "Über den Hunderttausender: minus",
   tip: { l: ["Erst zurück zum Hunderttausender, dann weiter."], eq: "420 000 − 20 000 = 400 000<br>400 000 − 50 000 = 350 000" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 2, items: [[840000, 90000], [730000, 80000], [760000, 70000], [310000, 40000]].map(([a, b]) => UEB(a, "-", b)) },
    { lv: 2, txt: "", cols: 2, items: [[220000, 70000], [560000, 70000]].map(([a, b]) => UEB(a, "-", b)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: L([[160000, "-", 90000], [270000, "-", 90000], [420000, "-", 30000], [820000, "-", 40000], [530000, "-", 50000], [110000, "-", 30000], [420000, "-", 90000], [180000, "-", 90000]]) },
   ], more: "uebm" },
 /* S. 7 */
 { t: "Stellenwerte dazu",
   tip: { l: ["Ich schreibe die Ziffer an die richtige Stelle."], eq: "700 000 + 8 = 700 008<br>700 000 + 8000 = 708 000" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [STELLE(700000, "+", [8, 80, 800, 8000, 80000]), STELLE(600000, "+", [5, 50, 500, 5000])] },
    { lv: 1, txt: "", cols: 2, items: [STELLE(300000, "+", [40000, 400, 4])] },
    { lv: 2, txt: "Welche Stelle verändert sich?", cols: 2, items: [STELLE(254316, "+", [1000, 100, 10]), STELLE(687452, "-", [10000, 1000, 100])] },
    { lv: 2, txt: "", cols: 2, items: [STELLE(800000, "+", [9, 900, 90000]), STELLE(543210, "-", [3000, 30000, 300]), STELLE(100000, "+", [60, 6000, 600]), STELLE(975318, "-", [70000, 7000, 10])] },
   ], more: "stelle" },
 /* S. 8 */
 { t: "Schriftlich addieren",
   tip: { l: ["Auch große Zahlen: Stelle unter Stelle,", "bei den Einern beginnen."], eq: "231 204 + 145 362 = 376 566" },
   tasks: [
    { lv: 1, txt: "Ohne Übertrag.", cols: 3, items: [[500316, 160022], [617227, 172102], [144111, 114043]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Mit Übertrag.", cols: 3, items: [[120673, 129046], [443652, 132843], [690085, 155204]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Schreibe untereinander und addiere.", cols: 3, items: [[241651, 126053], [404843, 137102], [620315, 177129]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[490720, 121000], [653890, 131063], [641545, 121446]].map(([a, b]) => A(a, b)) },
   ], more: "add" },
 /* S. 9 */
 { t: "Schriftlich subtrahieren",
   tip: { l: ["Geht es nicht, wechsle ich 1 von der nächsten Stelle."], eq: "574 362 − 231 245 = 343 117" },
   tasks: [
    { lv: 1, txt: "Ohne Wechseln.", cols: 3, items: [[825278, 204100], [677549, 206309], [974737, 151005]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "Mit Wechseln.", cols: 3, items: [[435469, 181454], [992797, 127057], [486198, 141956]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Schreibe untereinander und subtrahiere.", cols: 3, items: [[368699, 155845], [449679, 165423], [369317, 223308]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[772196, 220376], [517563, 182363], [777588, 260706]].map(([a, b]) => SU(a, b)) },
   ], more: "sub" },
 /* S. 10 */
 { t: "Im Kopf oder schriftlich",
   tip: { l: ["300 000 + 200 000 rechne ich im Kopf.", "345 678 + 123 456 rechne ich schriftlich."] },
   tasks: [
    { lv: 1, txt: "Wie rechnest du? Tippe an und rechne.", cols: 2, items: [KOPF(300000, "+", 200000, 1), KOPF(345678, "+", 123456, 0), KOPF(800000, "-", 50000, 1), KOPF(726514, "-", 381290, 0), KOPF(450000, "+", 50000, 1), KOPF(612380, "+", 204795, 0)] },
    { lv: 2, txt: "Rechne.", cols: 1, items: [{ e: [`Addiere 400 000 und 250 000: ${B(650000)}`] }, { e: [`Subtrahiere 123 456 von 500 000: ${B(376544)}`] }] },
   ] },
 /* S. 11 */
 { t: "Sachaufgaben Schritt für Schritt",
   tip: { l: ["Was weiß ich? Was soll ich herausfinden?", "Rechnung und Antwort nicht vergessen!"] },
   tasks: [
    { lv: 1, txt: "Tippe das Rechenzeichen an. Rechne und antworte.", cols: 1, items: [
      SACH("Ein Fußballverein hatte in der Hinrunde 184 350 Zuschauer und in der Rückrunde 203 875 Zuschauer.<br><b>Wie viele Zuschauer waren es zusammen?</b>", 184350, "+", 203875, "Es waren # Zuschauer.") ] },
    { lv: 2, txt: "", cols: 1, items: [
      SACH("Ein Flughafen zählt im Juli 642 180 Fluggäste. Im Januar sind es 251 960 weniger.<br><b>Wie viele Fluggäste sind es im Januar?</b>", 642180, "-", 251960, "Im Januar sind es # Fluggäste."),
      SACH("Ein Wald hat 236 500 Bäume. 18 700 Bäume werden gefällt.<br><b>Wie viele Bäume bleiben?</b>", 236500, "-", 18700, "Es bleiben # Bäume.") ] },
   ] },
 /* S. 12 */
 { t: "Sachaufgaben mit Tabellen",
   tip: { l: ["So viele Bücher und Spiele wurden in der Stadtbibliothek ausgeliehen."], eq: TAB },
   tasks: [
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: TAB, e: [`Bücher im Jahr 2024: ${B(51340)}`, `Spiele im Jahr 2023: ${B(14278)}`], small: true, lab: "Tabelle ablesen" }] },
    { lv: 1, txt: "", cols: 1, items: [SACH("<b>Wie viele Medien wurden 2023 insgesamt ausgeliehen?</b>", 48236, "+", 14278, "2023 wurden # Medien ausgeliehen.")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("<b>Wie viele Bücher wurden 2024 mehr ausgeliehen als 2023?</b>", 51340, "-", 48236, "2024 wurden # Bücher mehr ausgeliehen."), SACH("<b>Wie viele Spiele wurden in beiden Jahren zusammen ausgeliehen?</b>", 14278, "+", 16562, "Es wurden # Spiele ausgeliehen.")] },
   ] },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[300000, "+", 400000], [800000, "-", 500000], [240000, "+", 30000], [370000, "+", 30000]]) },
    { lv: 1, txt: "Addiere schriftlich.", cols: 2, items: [[241306, 135482], [458127, 236345]].map(([a, b]) => A(a, b)) },
    { lv: 2, txt: "Subtrahiere schriftlich.", cols: 2, items: [[786543, 352121], [642815, 318472]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Rechne in Schritten.", cols: 2, items: [UEB(370000, "+", 80000), UEB(420000, "-", 70000)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich rechne mit großen Zahlen im Kopf.", "Ich rechne über den Hunderttausender.", "Ich addiere und subtrahiere schriftlich."] },
   ] },
];

const MORE = {
  ht: { cols: 2, n: 2, gen: () => { const a = rnd(1, 8), b = rnd(1, 9 - a); return rnd(0, 1) ? KL(a * HT, "+", b * HT, HT) : KL((a + b) * HT, "-", b * HT, HT); } },
  zt: { cols: 2, n: 2, gen: () => { const a = rnd(10, 89), b = rnd(1, 9 - a % 10 || 1); return rnd(0, 1) && a % 10 + b < 10 ? KL(a * 10000, "+", b * 10000, 10000) : KL((a + 9) * 10000, "-", (a % 10 + 9 >= 10 ? rnd(1, (a + 9) % 10 || 1) : 1) * 10000, 10000); } },
  freunde: { cols: 2, n: 2, gen: () => { const a = rnd(1, 9) * HT + rnd(1, 9) * 10000; return BIS(a, up(a)); } },
  uebp: { cols: 2, n: 2, gen: () => { const a = rnd(1, 8) * HT + rnd(5, 9) * 10000; return UEB(a, "+", rnd(11 - (a / 10000) % 10, 9) * 10000); } },
  uebm: { cols: 2, n: 2, gen: () => { const a = rnd(2, 9) * HT + rnd(1, 4) * 10000; return UEB(a, "-", rnd((a / 10000) % 10 + 1, 9) * 10000); } },
  stelle: { cols: 2, n: 2, gen: () => { const a = rnd(1, 9) * HT, d = rnd(1, 9); return STELLE(a, "+", [d, 100 * d, 10000 * d]); } },
  add: { cols: 3, n: 3, gen: () => { const a = rnd(100000, 499999), b = rnd(100000, 499999); return A(a, b); } },
  sub: { cols: 3, n: 3, gen: () => { const a = rnd(500000, 999999), b = rnd(100000, a - 50000); return SU(a, b); } },
};
