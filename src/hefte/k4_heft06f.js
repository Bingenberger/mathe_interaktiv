/* Klasse 4 · Heft 6 F · Schriftlich rechnen bis 10 000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft06F_Schriftlich_rechnen_bis_10_000.pdf (+ Lösung). Seite i = Papierseite i+2.
   SA([a, b], "+") schriftlich addieren · SA([a, b], "-", { method: "ab" }) Abziehen mit Wechseln · write: true = selbst untereinander schreiben */
const HEFT = {
  id: "k4heft06f", nr: "6 F", klasse: 4, version: 1,
  title: "Schriftlich rechnen bis 10 000",
  sub: "Stellengerecht schreiben, Übertrag, Wechseln, Überschlag, Sachaufgaben · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Tausender unter Tausender, Hunderter unter Hunderter, Zehner unter Zehner, Einer unter Einer. Fang immer bei den Einern an.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Stellentafel zum Untereinanderschreiben → addieren ohne, dann mit Übertrag → subtrahieren ohne, dann mit Wechseln → Nullen → Runden und Überschlag → im Kopf oder schriftlich → Sachaufgaben mit vorgegebenem Rechenweg → Tabellen lesen."],
    ["Typische Hürden", "Vierstellige und dreistellige Zahlen werden linksbündig untereinandergeschrieben. Die Stellentafel (T H Z E) hilft. · Bei Sachaufgaben fehlt oft die Antwort. Die vier Schritte (wissen, fragen, rechnen, antworten) laut durchgehen."],
    ["Interaktive Umsetzung", "Schriftliche Aufgaben werden Stelle für Stelle in Kästchen gerechnet, die App führt von den Einern zu den Tausendern. Beim Untereinanderschreiben tippt das Kind die Ziffern selbst in die richtigen Spalten. Antwortsätze sind vorgegeben, das Kind ergänzt die Zahl."],
  ],
};
const A = (a, b, o = {}) => SA([a, b], "+", o);
const AW = (a, b) => ({ ...A(a, b, { write: true }), html: `<b>${a} + ${b}</b>` });
const SU = (a, b, o = {}) => SA([a, b], "-", { method: "ab", ...o });
const SW = (a, b) => ({ ...SU(a, b, { write: true }), html: `<b>${a} − ${b}</b>` });
const r1000 = n => Math.round(n / 1000) * 1000;
const RU = n => ({ e: [`${n} ≈ [${r1000(n)}]`] });
const UE = (a, o, b) => ({ e: [`${a} ${M(o)} ${b}`, `Ü: [${r1000(a)}] ${M(o)} [${r1000(b)}] = [${calc(r1000(a), o, r1000(b))}]`], small: true, lab: `Überschlag ${a} ${o} ${b}` });
const UEG = (a, o, b) => ({ ...(o === "+" ? A(a, b) : SU(a, b)), html: `<b>${a} ${M(o)} ${b}</b>`, e: [`Ü: [${r1000(a)}] ${M(o)} [${r1000(b)}] = [${calc(r1000(a), o, r1000(b))}]`], lab: `Überschlag und genau ${a} ${o} ${b}` });
const KOPF = (a, o, b, kopf) => ({ e: [E(a, o, b)], choice: { q: "", opts: ["im Kopf", "schriftlich"], ok: kopf ? 0 : 1 }, small: true, lab: `${a} ${o} ${b}` });
const TXT = t => `<div class="sbox">${t}</div>`;
/** Sachaufgabe: Rechenzeichen antippen, Ergebnis, Antwortsatz mit Lücke (#) */
const SACH = (t, a, o, b, ant) => { const r = calc(a, o, b); return { html: TXT(t), e: [`Rechnung: ${a} [${M(o)}] ${b} = [${r}]`, `Antwort: ${ant.replace("#", `[${r}]`)}`], small: true, lab: t.replace(/<[^>]+>/g, "") }; };
const TAB = `<table class="tabw"><tr><th>Tag</th><th>Erwachsene</th><th>Kinder</th></tr><tr><th>Samstag</th><td>2185</td><td>1360</td></tr><tr><th>Sonntag</th><td>2740</td><td>1915</td></tr></table>`;
const R4 = (lo, hi) => rnd(lo, hi);
/** Zufallsaufgabe ohne Übertrag: Ziffernsummen < 10 */
const OHNE = () => { let a = 0, b = 0; for (let k = 0; k < 4; k++) { const x = rnd(k === 3 ? 1 : 0, 7), y = rnd(k === 3 ? 1 : 0, 8 - x); a += x * 10 ** k; b += y * 10 ** k; } return [a, b]; };

const PAGES = [
 /* S. 2 */
 { t: "Stellengerecht untereinander",
   tip: { l: ["Tausender unter Tausender, Hunderter unter Hunderter,", "Zehner unter Zehner, Einer unter Einer.", "764 hat keine Tausender."], eq: "3521 + 764 = 4285" },
   tasks: [
    { lv: 1, txt: "Schreibe stellengerecht untereinander und addiere.", cols: 4, items: [[4213, 352], [2604, 1371], [5032, 47], [812, 6155]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[4221, 502], [3200, 432], [6080, 341], [6227, 321]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[3300, 211], [1255, 551], [3603, 334], [1124, 677]].map(([a, b]) => AW(a, b)) },
   ], more: "ohne" },
 /* S. 3 */
 { t: "Schriftlich addieren",
   tip: { l: ["Ich beginne bei den Einern."], eq: "4213 + 2351 = 6564" },
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[5069, 4430], [4311, 5651], [1303, 6390], [8236, 1130], [6737, 1140], [2201, 7030], [4546, 2431], [4246, 5313]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Schreibe untereinander und addiere.", cols: 4, items: [[8080, 1303], [3841, 5020], [1508, 2110], [5043, 1630]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[6826, 2132], [2366, 5631], [3314, 2624], [6532, 1236], [2340, 1439], [4171, 4512], [4611, 2007], [1835, 7002]].map(([a, b]) => A(a, b)) },
   ], more: "ohne" },
 /* S. 4 */
 { t: "Addieren mit Übertrag",
   tip: { l: ["7 + 5 = 12. Ich schreibe 2 und übertrage 1."], eq: "3247 + 1625 = 4872" },
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 4, items: [[7613, 1954], [1355, 3064], [5572, 1150], [5083, 1473], [3904, 3036], [3305, 1148], [5488, 4209], [1564, 7601]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Schreibe untereinander und addiere.", cols: 4, items: [[3970, 3713], [1308, 3636], [3850, 3948], [3940, 4622]].map(([a, b]) => AW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[1413, 2770], [1805, 5511], [2206, 5724], [1261, 6801], [5705, 3611], [1122, 1728], [5095, 2880], [1565, 6064]].map(([a, b]) => A(a, b)) },
   ], more: "ue" },
 /* S. 5 */
 { t: "Schriftlich subtrahieren",
   tip: { l: ["Ich beginne bei den Einern."], eq: "5768 − 2345 = 3423" },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[3895, 1831], [3496, 1001], [2283, 1062], [4557, 3427], [6775, 5723], [9626, 6306], [5684, 4420], [7783, 5342]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "Schreibe untereinander und subtrahiere.", cols: 4, items: [[5665, 4625], [4657, 2624], [8439, 2132], [9857, 1146]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[4856, 2722], [5719, 3215], [5493, 4273], [8558, 6158], [5749, 2718], [9987, 3301], [9565, 5254], [6476, 1364]].map(([a, b]) => SU(a, b)) },
   ], more: "subo" },
 /* S. 6 */
 { t: "Subtrahieren mit Wechseln",
   tip: { l: ["2 − 5 geht nicht.", "Ich wechsle 1 Z in 10 E."], eq: "6472 − 2135 = 4337" },
   tasks: [
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 4, items: [[7209, 3087], [4827, 3073], [9944, 3138], [9822, 8671], [6819, 4736], [9499, 4551], [6716, 1524], [7178, 6221]].map(([a, b]) => SU(a, b)) },
    { lv: 1, txt: "Schreibe untereinander und subtrahiere.", cols: 4, items: [[7749, 1363], [5044, 4610], [8917, 2266], [6599, 4762]].map(([a, b]) => SW(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[7199, 1232], [6971, 1804], [4588, 3962], [8976, 5047], [6862, 2236], [6316, 4152], [6980, 4736], [6238, 5312]].map(([a, b]) => SU(a, b)) },
   ], more: "sub1" },
 /* S. 7 */
 { t: "Achtung, Null!",
   tip: { l: ["Bei 0 Zehnern wechsle ich zuerst 1 H in 10 Z,", "dann 1 Z in 10 E."], eq: "5304 − 1728 = 3576" },
   tasks: [
    { lv: 1, txt: "Achtung, Null!", cols: 4, items: [[5304, 1728], [7008, 2453], [6020, 3514], [9005, 4386], [4100, 1275], [8070, 3628], [3006, 1549], [5600, 2384]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "", cols: 4, items: [[7503, 6399], [8060, 4843], [3305, 1465], [4109, 3511], [5076, 3649], [7026, 5236], [7503, 6267], [9403, 3197]].map(([a, b]) => SU(a, b)) },
    { lv: 3, txt: "", cols: 4, items: [[7003, 6192], [5021, 1915], [6650, 5565], [9290, 1484]].map(([a, b]) => SU(a, b)) },
   ], more: "sub2" },
 /* S. 8 */
 { t: "Überschlagen",
   tip: { l: ["Ich runde auf Tausender."], eq: "6835 ≈ 7000 · 1974 ≈ 2000<br>Ü: 7000 + 2000 = 9000" },
   tasks: [
    { lv: 1, txt: "Runde auf Tausender.", cols: 3, items: [6835, 1974, 3127, 4890, 5216, 2709, 8350, 1499, 7501].map(RU) },
    { lv: 1, txt: "Rechne den Überschlag.", cols: 3, items: [[6835, "+", 1974], [3127, "+", 4890], [8312, "-", 3975], [7046, "-", 2918], [5216, "+", 2709], [9505, "-", 5880]].map(([a, o, b]) => UE(a, o, b)) },
    { lv: 2, txt: "Überschlage zuerst. Rechne dann genau.", cols: 3, items: [[6022, "+", 3028], [1587, "+", 6290], [1719, "+", 6031]].map(([a, o, b]) => UEG(a, o, b)) },
    { lv: 2, txt: "", cols: 3, items: [[5299, "-", 2883], [6991, "-", 4875], [7195, "-", 1324]].map(([a, o, b]) => UEG(a, o, b)) },
   ], more: "ueb" },
 /* S. 9 */
 { t: "Im Kopf oder schriftlich",
   tip: { l: ["Glatte Zahlen rechne ich im Kopf: 4000 + 300.", "Schwierige Zahlen rechne ich schriftlich: 3765 + 1898."] },
   tasks: [
    { lv: 1, txt: "Wie rechnest du? Tippe an und rechne.", cols: 2, items: [KOPF(4000, "+", 300, 1), KOPF(3765, "+", 1898, 0), KOPF(6500, "-", 500, 1), KOPF(8142, "-", 2786, 0), KOPF(2000, "+", 7000, 1), KOPF(5409, "+", 2687, 0)] },
    { lv: 2, txt: "", cols: 2, items: [KOPF(9000, "-", 4000, 1), KOPF(7314, "-", 2859, 0), KOPF(1200, "+", 800, 1), KOPF(4596, "+", 3718, 0)] },
    { lv: 2, txt: "Rechne.", cols: 2, items: [{ e: ["Addiere 2000 und 3500: [5500]"], small: true }, { e: ["Subtrahiere 1478 von 6253: [4775]"], small: true }] },
   ] },
 /* S. 10 */
 { t: "Sachaufgaben Schritt für Schritt",
   tip: { l: ["1. Was weiß ich?  2. Was soll ich herausfinden?", "3. Ich rechne.  4. Ich schreibe eine Antwort."] },
   tasks: [
    { lv: 1, txt: "Tippe das Rechenzeichen an. Rechne und antworte.", cols: 1, items: [
      SACH("Im Fahrradverleih wurden im Mai 1248 Fahrräder ausgeliehen und im Juni 2375.<br><b>Wie viele Fahrräder waren es zusammen?</b>", 1248, "+", 2375, "Es waren # Fahrräder."),
      SACH("Ein Zug hat 1460 Sitzplätze. 987 Plätze sind besetzt.<br><b>Wie viele Plätze sind frei?</b>", 1460, "-", 987, "Es sind # Plätze frei.") ] },
    { lv: 2, txt: "", cols: 1, items: [
      SACH("In der Bücherei stehen 3215 Kinderbücher und 2780 Sachbücher.<br><b>Wie viele Bücher sind es zusammen?</b>", 3215, "+", 2780, "Es sind # Bücher."),
      SACH("Ein Bus fährt in einer Woche 2846 km. In der nächsten Woche fährt er 1350 km.<br><b>Wie viele Kilometer fährt er in der ersten Woche mehr?</b>", 2846, "-", 1350, "Er fährt # km mehr."),
      SACH("Ein Kino hatte im März 4318 Besucher und im April 2795 Besucher.<br><b>Wie viele Besucher waren es im März mehr?</b>", 4318, "-", 2795, "Im März waren es # Besucher mehr.") ] },
   ] },
 /* S. 11 */
 { t: "Sachaufgaben mit Tabellen",
   tip: { l: ["Im Freizeitbad wurden am Wochenende so viele Eintrittskarten verkauft."], eq: TAB },
   tasks: [
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: TAB, e: ["Kinder am Samstag: [1360]", "Erwachsene am Sonntag: [2740]"], small: true, lab: "Tabelle ablesen" }] },
    { lv: 1, txt: "", cols: 1, items: [SACH("<b>Wie viele Karten wurden am Samstag verkauft?</b>", 2185, "+", 1360, "Am Samstag wurden # Karten verkauft.")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("<b>Wie viele Kinder kamen am Sonntag mehr als am Samstag?</b>", 1915, "-", 1360, "Am Sonntag kamen # Kinder mehr."), SACH("<b>Wie viele Erwachsene kamen an beiden Tagen zusammen?</b>", 2185, "+", 2740, "Es kamen # Erwachsene.")] },
   ] },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Addiere schriftlich.", cols: 3, items: [[3245, 2613], [4568, 2317], [1709, 5486]].map(([a, b]) => A(a, b)) },
    { lv: 1, txt: "Subtrahiere schriftlich.", cols: 3, items: [[7586, 3241], [6352, 2817], [5003, 1648]].map(([a, b]) => SU(a, b)) },
    { lv: 2, txt: "Überschlage.", cols: 2, items: [UE(4210, "+", 1870), UE(7930, "-", 3120)] },
    { lv: 2, txt: "Schreibe untereinander und rechne.", cols: 3, items: [AW(4206, 538), SW(6350, 1784), AW(2817, 3096)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich schreibe Zahlen stellengerecht untereinander.", "Ich addiere und subtrahiere schriftlich.", "Ich löse Sachaufgaben Schritt für Schritt."] },
   ] },
];

const MORE = {
  ohne: { cols: 4, n: 4, gen: () => { const [a, b] = OHNE(); return A(a, b); } },
  ue: { cols: 4, n: 4, gen: () => { const a = R4(1000, 4999), b = R4(1000, 4999); return A(a, b); } },
  subo: { cols: 4, n: 4, gen: () => { const [a, b] = OHNE(); return SU(a + b, b); } },
  sub1: { cols: 4, n: 4, gen: () => { const a = R4(5000, 9999), b = R4(1000, a - 1000); return SU(a, b); } },
  sub2: { cols: 4, n: 4, gen: () => { const a = rnd(3, 9) * 1000 + rnd(0, 9) * (rnd(0, 1) ? 100 : 10), b = R4(1000, a - 500); return SU(a, b); } },
  ueb: { cols: 3, n: 3, gen: () => { const a = R4(1100, 6400), b = R4(1100, 3400); return rnd(0, 1) ? UE(a, "+", b) : UE(a + b, "-", b); } },
};
