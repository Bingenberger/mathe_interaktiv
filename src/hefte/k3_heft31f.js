/* Klasse 3 · Heft 31 F · Zeit: Zeitspannen und Fahrpläne (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft31F_Zeit_Zeitspannen_und_Fahrplaene_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   Zeiten intern in Minuten seit 0 Uhr. */
const HEFT = {
  id: "k3heft31f", nr: "31 F", klasse: 3, version: 1,
  title: "Zeit: Zeitspannen und Fahrpläne",
  sub: "Wann? und Wie lange? · Dauer und Ende berechnen · Fahrplan · in kleinen Schritten",
  tool: "uhr", toolLabel: "🕒<br>Lernuhr",
  hint: "Tipp: Springe erst bis zur vollen Stunde, dann weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bei Größen mehr Zeit und mehr Struktur brauchen. Die Lernuhr ist als Werkzeug in der App jederzeit verfügbar."],
    ["Aufbau", "Wann?/Wie lange? → volle Stunden → Minuten → über die volle Stunde (Sprünge) → Ende berechnen → Fahrplan → Sachaufgaben."],
    ["Typische Hürden", "Zeitspannen werden oft wie Dezimalzahlen berechnet (9.40 bis 10.20 = 80). Der Rechenstrich mit Sprung zur vollen Stunde verhindert das."],
    ["Interaktive Umsetzung", "Uhrzeiten werden in zwei Kästchen eingetragen (Stunden und Minuten), Zeitspannen in h und min. Bei „über die volle Stunde“ werden beide Sprünge einzeln eingetragen."],
  ],
};
const mm = m => String(m).padStart(2, "0");
const T = t => `${Math.floor(t / 60)}.${mm(t % 60)}`;
const TB = t => `[${Math.floor(t / 60)}].[${mm(t % 60)}]`;
const DB = d => { const hh = Math.floor(d / 60), m = d % 60; return hh && m ? `[${hh}] h [${m}] min` : hh ? `[${hh}] h` : `[${m}] min`; };
const DS = d => { const hh = Math.floor(d / 60), m = d % 60; return hh && m ? `${hh} h ${m} min` : hh ? `${hh} h` : `${m} min`; };
const BIS = (a, b) => ({ e: [`${T(a)} Uhr bis ${T(b)} Uhr: ${DB(b - a)}`] });
const PL = (a, d) => ({ e: [`${T(a)} Uhr + ${DS(d)} = ${TB(a + d)} Uhr`] });
const MI = (a, d) => ({ e: [`${T(a)} Uhr − ${DS(d)} = ${TB(a - d)} Uhr`] });
const UHRD = (a, b) => ({ multi: [{ uhr: UHR(Math.floor(a / 60) % 12 || 12, a % 60) }, { uhr: UHR(Math.floor(b / 60) % 12 || 12, b % 60) }], ops: ["→"], e: [`${T(a)} Uhr bis ${T(b)} Uhr: ${DB(b - a)}`], small: true, lab: `Dauer ${T(a)}-${T(b)}` });
const SPRUNG = (a, b) => { const v = Math.ceil(a / 60) * 60, w = Math.floor(b / 60) * 60;
  const L = [`${T(a)} → ${T(v)}: [${v - a}] min`]; if (w > v) L.push(`${T(v)} → ${T(w)}: [${(w - v) / 60}] h`); L.push(`${T(w)} → ${T(b)}: [${b - w}] min`); L.push(`zusammen: ${DB(b - a)}`);
  return { e: L, small: true, lab: `Sprünge ${T(a)}-${T(b)}` }; };
const MIX = l => l.map(([t, a, b]) => t === "bis" ? BIS(a, b) : t === "+" ? PL(a, b) : MI(a, b));
const ZT = (x, m = 0) => 60 * x + m;
const TXT = s => `<div class="sbox">${s}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });
const FAHR = `<table class="tabw"><tr><th>Haltestelle</th><th>Bus 1</th><th>Bus 2</th></tr><tr><td>Bahnhof</td><td>7.10</td><td>8.10</td></tr><tr><td>Marktplatz</td><td>7.15</td><td>8.15</td></tr><tr><td>Schule</td><td>7.25</td><td>8.25</td></tr><tr><td>Waldweg</td><td>7.40</td><td>8.40</td></tr></table>`;

const PAGES = [
 /* S. 2 */
 { t: "Zeitpunkt und Zeitspanne",
   tip: { l: ["Wann? Das ist ein Zeitpunkt.", "Wie lange? Das ist eine Zeitspanne."], multi: [{ uhr: UHR(9, 0) }, { uhr: UHR(9, 30) }], ops: ["→ 30 min →"] },
   tasks: [
    { lv: 1, txt: "Wann? oder Wie lange? Tippe an.", cols: 2, items: [["Um 8 Uhr beginnt die Schule.", 0], ["Die Pause dauert 15 Minuten.", 1], ["Um 12 Uhr gibt es Essen.", 0], ["Wir spielen 1 Stunde.", 1]].map(([t, k]) => ({ e: [t], choice: { q: "", opts: ["Wann?", "Wie lange?"], ok: k }, small: true, lab: t })) },
    { lv: 1, txt: "Rechne mit Zeiten.", cols: 2, items: MIX([["+", ZT(9, 15), 45], ["+", ZT(15, 30), 120], ["bis", ZT(9, 15), ZT(11, 15)], ["bis", ZT(15), ZT(15, 45)]]) },
    { lv: 2, txt: "", cols: 2, items: MIX([["bis", ZT(16, 30), ZT(17)], ["+", ZT(8, 30), 45]]) },
   ], more: "mix" },
 /* S. 3 */
 { t: "Volle Stunden",
   tip: { l: ["Von 9 Uhr bis 11 Uhr sind es 2 Stunden."], multi: [{ uhr: UHR(9) }, { uhr: UHR(11) }], ops: ["→ 2 h →"] },
   tasks: [
    { lv: 1, txt: "Wie lange dauert es?", cols: 2, items: [[ZT(8), ZT(10)], [ZT(14), ZT(17)], [ZT(10), ZT(11)], [ZT(15), ZT(19)]].map(([a, b]) => UHRD(a, b)) },
    { lv: 1, txt: "Rechne mit Zeiten.", cols: 2, items: MIX([["bis", ZT(11), ZT(11, 15)], ["bis", ZT(8, 15), ZT(8, 30)]]) },
    { lv: 2, txt: "", cols: 2, items: MIX([["-", ZT(11, 15), 120], ["-", ZT(11), 90], ["+", ZT(15), 90], ["-", ZT(15, 15), 15]]) },
   ], more: "mix" },
 /* S. 4 */
 { t: "Minuten",
   tip: { l: ["Von 9.00 Uhr bis 9.20 Uhr sind es 20 Minuten."], multi: [{ uhr: UHR(9) }, { uhr: UHR(9, 20) }], ops: ["→ 20 min →"] },
   tasks: [
    { lv: 1, txt: "Wie lange dauert es?", cols: 2, items: [[ZT(10), ZT(10, 30)], [ZT(7, 15), ZT(7, 45)], [ZT(16), ZT(16, 45)], [ZT(11, 30), ZT(12)]].map(([a, b]) => UHRD(a, b)) },
    { lv: 2, txt: "Rechne mit Zeiten.", cols: 2, items: MIX([["bis", ZT(8), ZT(9)], ["-", ZT(14, 15), 60], ["bis", ZT(12), ZT(12, 30)], ["bis", ZT(12, 15), ZT(12, 45)], ["-", ZT(11, 45), 30]]) },
   ], more: "mix" },
 /* S. 5 */
 { t: "Über die volle Stunde",
   tip: { l: ["Ich springe erst bis zur vollen Stunde."], eq: "9.40 → 10.00 → 10.20<br>20 min + 20 min = 40 min" },
   tasks: [
    { lv: 1, txt: "Wie lange dauert es? Springe.", cols: 1, items: [SPRUNG(ZT(8, 45), ZT(9, 15)), SPRUNG(ZT(13, 30), ZT(14, 10))] },
    { lv: 2, txt: "", cols: 1, items: [SPRUNG(ZT(10, 50), ZT(12, 20))] },
    { lv: 2, txt: "Rechne mit Zeiten.", cols: 2, items: MIX([["-", ZT(14, 45), 30], ["+", ZT(10), 60], ["-", ZT(9, 30), 15], ["-", ZT(11, 30), 60]]) },
   ], more: "sprung" },
 /* S. 6 */
 { t: "Das Ende berechnen",
   tip: { l: ["Beginn 10 Uhr, Dauer 30 Minuten."], eq: "Ende: 10.30 Uhr" },
   tasks: [
    { lv: 1, txt: "Wann ist es zu Ende?", tables: [{ head: ["Anfang", "Dauer", "Ende"], ex: [], rows: [[ZT(9), 30], [ZT(14), 60], [ZT(15, 15), 30], [ZT(11), 45], [ZT(16, 30), 90]].map(([a, d]) => [`${T(a)} Uhr`, DS(d), `${TB(a + d)} Uhr`]) }] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [RA("Der Film beginnt um 17 Uhr. Er dauert 1 h 30 min. Wann ist er zu Ende?", "17 Uhr + 1 h 30 min = [18].[30] Uhr", "Der Film ist um [18].[30] Uhr zu Ende.")] },
    { lv: 2, txt: "Rechne mit Zeiten.", cols: 2, items: MIX([["+", ZT(13), 15], ["-", ZT(13, 15), 60], ["bis", ZT(16, 15), ZT(16, 45)], ["+", ZT(10), 90]]) },
   ], more: "mix" },
 /* S. 7 */
 { t: "Fahrplan",
   tip: { l: ["In der Zeile steht die Haltestelle.", "In der Spalte steht der Bus."], eq: FAHR },
   tasks: [
    { lv: 1, txt: "Lies im Fahrplan ab.", cols: 1, items: [{ html: FAHR, e: ["Wann fährt Bus 1 am Bahnhof ab? [7].[10] Uhr", "Wann ist Bus 2 an der Schule? [8].[25] Uhr", "Wie lange fährt Bus 1 vom Bahnhof zum Waldweg? [30] min"], small: true }] },
    { lv: 2, txt: "Rechne mit Zeiten.", cols: 2, items: MIX([["bis", ZT(8, 15), ZT(9)], ["+", ZT(15, 30), 15], ["-", ZT(13, 45), 45], ["-", ZT(11, 45), 90]]) },
   ], more: "mix" },
 /* S. 8 */
 { t: "Sachaufgaben",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Die Schule beginnt um 8 Uhr und endet um 12 Uhr. Wie lange dauert der Schultag?", "8 Uhr bis 12 Uhr = [4] h", "Der Schultag dauert [4] Stunden."), RA("Ella spielt von 15 Uhr bis 15.45 Uhr Fußball. Wie lange spielt sie?", "15 Uhr bis 15.45 Uhr = [45] min", "Sie spielt [45] Minuten."), RA("Der Kuchen kommt um 14 Uhr in den Ofen. Er backt 40 Minuten. Wann ist er fertig?", "14 Uhr + 40 min = [14].[40] Uhr", "Er ist um [14].[40] Uhr fertig.")] },
    { lv: 2, txt: "Rechne mit Zeiten.", cols: 2, items: MIX([["+", ZT(11), 15], ["+", ZT(9, 30), 45], ["bis", ZT(12, 30), ZT(12, 45)], ["-", ZT(12), 45]]) },
   ], more: "mix" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie lange dauert es?", cols: 2, items: [UHRD(ZT(9), ZT(11)), UHRD(ZT(15), ZT(15, 30))] },
    { lv: 1, txt: "Wann ist es zu Ende?", cols: 2, items: MIX([["+", ZT(10), 45], ["+", ZT(14, 30), 60]]) },
    { lv: 1, txt: "Wie lange dauert es? Springe.", cols: 1, items: [SPRUNG(ZT(9, 50), ZT(10, 10))] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Der Bus fährt um 7.10 Uhr ab und kommt um 7.40 Uhr an. Wie lange fährt er?", "7.10 Uhr bis 7.40 Uhr = [30] min", "Er fährt [30] Minuten.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich unterscheide Wann? und Wie lange?", "Ich berechne, wie lange etwas dauert.", "Ich berechne das Ende.", "Ich lese einen Fahrplan."] },
   ] },
];

const MORE = {
  mix: { cols: 2, n: 2, gen: () => { const a = ZT(rnd(7, 17), pick([0, 15, 30, 45])), d = pick([15, 30, 45, 60, 90, 120]); return pick([PL(a, d), BIS(a, a + d), MI(a + d, d)]); } },
  sprung: { cols: 1, n: 1, gen: () => { const a = ZT(rnd(8, 15), pick([40, 45, 50])), d = pick([30, 40, 50, 80]); return SPRUNG(a, a + d); } },
};
