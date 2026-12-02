/* Klasse 4 · Heft 28 F · Uhrzeit und Zeitspannen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft28F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Zeiten intern in Minuten ab 0.00 Uhr; Helfer wie K3 30F/31F */
const HEFT = {
  id: "k4heft28f", nr: "28 F", klasse: 4, version: 1,
  title: "Uhrzeit und Zeitspannen",
  sub: "Uhr lesen, Zeiger stellen, Stunden und Minuten, bis zur vollen Stunde, Zeitspannen in Schritten, Ende berechnen · in kleinen Schritten",
  tool: "uhr",
  hint: "Tipp: Zeit rechnet nicht mit 100. Ich gehe immer über die volle Stunde.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Die Lernuhr ist als Werkzeug in der App jederzeit verfügbar."],
    ["Aufbau", "Volle, halbe und Viertelstunden → Minuten in Fünferschritten → Zeiger zeichnen → Stunden in Minuten → Minuten bis zur vollen Stunde → Zeitspannen an der Uhr → in zwei Schritten → Ende berechnen → Sachaufgaben."],
    ["Typische Hürden", "Zeit wird nicht im Zehnersystem gerechnet: 9.45 Uhr + 30 min ist nicht 9.75 Uhr. Der Weg über die volle Stunde ist die wichtigste Hilfe. Eine Lernuhr zum Drehen sollte immer bereitliegen."],
    ["Interaktive Umsetzung", "Uhrzeiten werden als Stunde und Minuten in zwei Felder eingetragen. Zeiger werden direkt an der Uhr gestellt. Zeitspannen werden in zwei Schritten über die volle Stunde gerechnet. Die eigene Aufstehzeit bleibt eine freie Aufgabe für das Heft."],
  ],
};
const mm = m => String(m).padStart(2, "0");
const T = t => `${Math.floor(t / 60) % 24}.${mm(t % 60)}`;
const TB = t => `[${Math.floor(t / 60) % 24}].[${mm(t % 60)}]`;
const DS = d => { const hh = Math.floor(d / 60), m = d % 60; return hh && m ? `${hh} h ${m} min` : hh ? `${hh} h` : `${m} min`; };
const DB = d => { const hh = Math.floor(d / 60), m = d % 60; return hh && m ? `[${hh}] h [${m}] min` : hh ? `[${hh}] h` : `[${m}] min`; };
const Z = (h, m = 0) => 60 * h + m;
const U = t => UHR(Math.floor(t / 60) % 12 || 12, t % 60);
const LIES2 = (h, m) => ({ uhr: UHR(h % 12 || 12, m), e: [`[${h % 12 === 0 && h ? 12 : h % 12}].[${mm(m)}] Uhr`, `oder [${h % 12 === 0 && h ? 0 : h % 12 + 12}].[${mm(m)}] Uhr`], small: true, lab: `Uhr ${h}.${mm(m)}` });
const STELL = (h, m) => ({ html: `<b>${h}.${mm(m)} Uhr</b>`, uhr: UHRL(h, m, "beide"), lab: `Stellen ${h}.${mm(m)}` });
const HTAB = { head: ["Stunden", "Minuten"], ex: [], rows: [1, 2, 3, 4, 5, 10].map(h => [`${h} h`, `[${60 * h}] min`]) };
const HM = (h, m) => ({ e: [`${h} h ${m} min = ${60 * h} min + ${m} min = [${60 * h + m}] min`] });
const MH = n => ({ e: [n % 60 ? `${n} min = [${Math.floor(n / 60)}] h [${n % 60}] min` : `${n} min = [${n / 60}] h`] });
const BIS = t => ({ e: [`${T(t)} Uhr → ${T(Math.ceil(t / 60) * 60)} Uhr: [${Math.ceil(t / 60) * 60 - t}] min`] });
const NACH = t => ({ e: [`${T(Math.floor(t / 60) * 60)} Uhr → ${T(t)} Uhr: [${t % 60}] min`] });
const UHRD = (a, b) => ({ multi: [{ uhr: U(a) }, { uhr: U(b) }], ops: ["→"], e: [`[${b - a}] min`], small: true, lab: `Dauer ${T(a)}-${T(b)}` });
const SCHRITT = (a, b) => { const v = Math.ceil(a / 60) * 60;
  return { e: [`${T(a)} Uhr bis ${T(b)} Uhr`, `${T(a)} → ${T(v)}: [${v - a}] min`, `${T(v)} → ${T(b)}: [${b - v}] min`, `zusammen: ${DB(b - a)}`], small: true, lab: `Schritte ${T(a)}-${T(b)}`, gorder: [[1, "Erst bis zur vollen Stunde."], [2, "Dann weiter."], [3, "Zähle zusammen."]] }; };
const PL = (a, d) => ({ e: [`${T(a)} Uhr + ${DS(d)} = ${TB(a + d)} Uhr`] });
const ETAB = { head: ["Beginn", "Dauer", "Ende"], ex: [], rows: [[Z(9), 45], [Z(13, 30), 30], [Z(15, 10), 50], [Z(17, 40), 35]].map(([a, d], i) => i ? [`${T(a)} Uhr`, `${d} min`, `${TB(a + d)} Uhr`] : [`${T(a)} Uhr`, `${d} min`, `${T(a + d)} Uhr`]) };
const BOX = t => `<div class="sbox">${t}</div>`;
const FLA = (t, frage, rows, ant, tipp) => ({ html: BOX(`${t}<br><b>Frage:</b> ${frage}${tipp ? `<br><small>Tipp: ${tipp}</small>` : ""}`), e: [...rows.map((r, i) => `${i ? "" : "Lösung: "}${r}`), `Antwort: ${ant}`], small: true, lab: frage });

const PAGES = [
 /* S. 2 */
 { t: "Volle, halbe und Viertelstunden",
   tip: { l: ["Der kurze Zeiger zeigt die Stunde.", "Der lange Zeiger zeigt die Minuten."], vis: { uhr: UHR(3, 30) }, eq: "3.30 Uhr oder 15.30 Uhr" },
   tasks: [
    { lv: 1, txt: "Wie spät ist es? Schreibe beide Uhrzeiten.", cols: 2, items: [[3, 30], [9, 0], [6, 15], [11, 45]].map(([h, m]) => LIES2(h, m)) },
    { lv: 2, txt: "", cols: 2, items: [[2, 0], [7, 30], [4, 15], [10, 45]].map(([h, m]) => LIES2(h, m)) },
    { lv: 2, txt: "Stelle die Zeiger ein.", cols: 2, items: [[5, 0], [8, 30], [1, 15], [6, 45]].map(([h, m]) => STELL(h, m)) },
   ], more: "lies" },
 /* S. 3 */
 { t: "Minuten ablesen",
   tip: { l: ["Von Zahl zu Zahl sind es 5 Minuten.", "Ich zähle: 5, 10, 15 …"], vis: { uhr: UHR(8, 25) }, eq: "8.25 Uhr" },
   tasks: [
    { lv: 1, txt: "Wie spät ist es? Schreibe beide Uhrzeiten.", cols: 2, items: [[8, 25], [1, 10], [5, 40], [3, 55]].map(([h, m]) => LIES2(h, m)) },
    { lv: 2, txt: "", cols: 2, items: [[6, 35], [9, 20], [4, 50], [2, 5], [7, 55], [11, 10]].map(([h, m]) => LIES2(h, m)) },
   ], more: "lies5" },
 /* S. 4 */
 { t: "Zeiger zeichnen",
   tip: { l: ["Den langen Zeiger stelle ich zuerst.", "Der kurze Zeiger steht zwischen den Stunden,", "wenn es nicht volle Stunde ist."] },
   tasks: [
    { lv: 1, txt: "Stelle die Zeiger ein.", cols: 2, items: [[4, 0], [7, 30], [2, 15], [10, 45]].map(([h, m]) => STELL(h, m)) },
    { lv: 2, txt: "", cols: 2, items: [[5, 10], [11, 25], [8, 50], [1, 35], [3, 5], [9, 55]].map(([h, m]) => STELL(h, m)) },
    { lv: 2, mat: true, txt: "Zu welcher Uhrzeit stehst du auf? Stelle sie an der Lernuhr ein.", cols: 1, items: [{ e: ["Ich stehe auf um ___ Uhr."] }] },
   ], more: "stell" },
 /* S. 5 */
 { t: "Stunden und Minuten",
   tip: { l: ["1 h = 60 min"], eq: "2 h = 60 min + 60 min = 120 min" },
   tasks: [
    { lv: 1, txt: "Ergänze.", tables: [HTAB] },
    { lv: 1, txt: "Wie viele Minuten sind es?", cols: 1, items: [[1, 20], [2, 15], [1, 45], [3, 10]].map(([h, m]) => HM(h, m)) },
    { lv: 2, txt: "Bruchteile und Sekunden.", cols: 3, items: [{ e: ["½ h = [30] min"] }, { e: ["¼ h = [15] min"] }, { e: ["¾ h = [45] min"] }, { e: ["2 min = [120] s"] }, { e: ["1 min 10 s = [70] s"] }, { e: ["½ min = [30] s"] }] },
    { lv: 2, txt: "Wie viele Stunden und Minuten?", cols: 3, items: [70, 90, 120, 65, 150, 100, 135, 80, 180].map(MH) },
   ], more: "hm" },
 /* S. 6 */
 { t: "Bis zur vollen Stunde",
   tip: { l: ["Wie viele Minuten fehlen bis zur vollen Stunde?"], eq: "8.40 Uhr → 9.00 Uhr: 20 min" },
   tasks: [
    { lv: 1, txt: "Wie viele Minuten bis zur vollen Stunde?", cols: 2, items: [Z(8, 40), Z(10, 15), Z(6, 50), Z(13, 30), Z(7, 5), Z(15, 45)].map(BIS) },
    { lv: 1, txt: "Wie viele Minuten nach der vollen Stunde?", cols: 2, items: [Z(9, 25), Z(14, 10), Z(7, 45), Z(18, 35)].map(NACH) },
    { lv: 2, txt: "Wie viele Minuten bis zur vollen Stunde?", cols: 2, items: [Z(12, 35), Z(16, 25), Z(19, 50), Z(8, 5), Z(21, 15), Z(5, 40)].map(BIS) },
   ], more: "bis" },
 /* S. 7 */
 { t: "Zeitspannen an der Uhr",
   tip: { l: ["Ich schaue, wie weit der lange Zeiger gewandert ist."], multi: [{ uhr: UHR(3, 0) }, { uhr: UHR(3, 20) }] },
   tasks: [
    { lv: 1, txt: "Wie viel Zeit ist vergangen?", cols: 2, items: [[Z(3), Z(3, 20)], [Z(8), Z(8, 30)], [Z(5, 15), Z(6)], [Z(10, 10), Z(10, 45)]].map(([a, b]) => UHRD(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[Z(1, 30), Z(2)], [Z(6, 45), Z(7, 15)], [Z(9), Z(9, 45)], [Z(11, 30), Z(12, 15)]].map(([a, b]) => UHRD(a, b)) },
   ], more: "uhrd" },
 /* S. 8 */
 { t: "Zeitspannen in Schritten",
   tip: { l: ["Ich rechne in zwei Schritten:", "erst bis zur vollen Stunde, dann weiter."], eq: "9.45 → 10.00: 15 min<br>10.00 → 10.30: 30 min<br>zusammen: 45 min" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 2, items: [[Z(8, 40), Z(9, 15)], [Z(13, 50), Z(14, 20)], [Z(7, 30), Z(8, 45)], [Z(16, 35), Z(17, 10)]].map(([a, b]) => SCHRITT(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[Z(11, 45), Z(12, 20)], [Z(18, 20), Z(19, 5)], [Z(6, 55), Z(7, 35)], [Z(10, 15), Z(11, 40)]].map(([a, b]) => SCHRITT(a, b)) },
   ], more: "schritt" },
 /* S. 9 */
 { t: "Wann ist es zu Ende?",
   tip: { l: ["Beginn + Dauer = Ende"], eq: "9.00 Uhr + 45 min = 9.45 Uhr" },
   tasks: [
    { lv: 1, txt: "Wann ist es zu Ende?", cols: 2, items: [[Z(8), 30], [Z(10, 15), 45], [Z(14), 90], [Z(16, 30), 60], [Z(7, 45), 30], [Z(12, 20), 25]].map(([a, d]) => PL(a, d)) },
    { lv: 2, txt: "Ergänze die Tabelle.", tables: [ETAB] },
    { lv: 2, txt: "Wann ist es zu Ende?", cols: 2, items: [[Z(6, 30), 45], [Z(11), 120], [Z(18, 45), 30], [Z(13, 10), 50], [Z(8, 40), 35], [Z(14, 25), 40]].map(([a, d]) => PL(a, d)) },
   ], more: "pl" },
 /* S. 10 */
 { t: "Sachaufgaben mit Zeit",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Der Film beginnt um 15.30 Uhr. Er dauert 1 h 30 min.", "Wann ist der Film zu Ende?", ["15.30 Uhr + 1 h = [16].[30] Uhr", "16.30 Uhr + 30 min = [17].[00] Uhr"], "Der Film ist um [17].[00] Uhr zu Ende.", "erst 1 h, dann 30 min"),
      FLA("Ben fährt um 7.40 Uhr los. Er kommt um 8.05 Uhr in der Schule an.", "Wie lange ist Ben unterwegs?", ["7.40 → 8.00: [20] min", "8.00 → 8.05: [5] min"], "Ben ist [25] min unterwegs.", "bis zur vollen Stunde")] },
    { lv: 2, txt: "", cols: 1, items: [
      FLA("Mia übt jeden Tag 20 Minuten Flöte. Sie übt 6 Tage.", "Wie lange übt sie insgesamt?", ["6 · 20 min = [120] min = [2] h"], "Sie übt [2] Stunden.", "6-mal 20 min"),
      FLA("Lena schläft um 20.30 Uhr ein und wacht um 6.30 Uhr auf.", "Wie lange schläft Lena?", ["20.30 → 24.00: [3] h [30] min", "24.00 → 6.30: [6] h [30] min"], "Lena schläft [10] Stunden.", "bis Mitternacht, dann weiter"),
      FLA("Die Pause beginnt um 9.35 Uhr. Sie dauert 20 Minuten.", "Wann ist die Pause zu Ende?", ["9.35 Uhr + 20 min = [9].[55] Uhr"], "Die Pause ist um [9].[55] Uhr zu Ende.")] },
   ] },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 2, items: [LIES2(5, 15), LIES2(9, 40)] },
    { lv: 1, txt: "Wandle um.", cols: 3, items: [{ e: ["2 h = [120] min"] }, { e: ["½ h = [30] min"] }, { e: ["1 h 15 min = [75] min"] }] },
    { lv: 2, txt: "Wie viel Zeit ist vergangen?", cols: 1, items: [SCHRITT(Z(8, 45), Z(9, 20))] },
    { lv: 2, txt: "Wann ist es zu Ende?", cols: 1, items: [PL(Z(10, 15), 30)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese die Uhr.", "Ich rechne Stunden in Minuten um.", "Ich berechne Zeitspannen."] },
   ] },
];

const MORE = {
  lies: { cols: 2, n: 2, gen: () => LIES2(rnd(1, 11), pick([0, 15, 30, 45])) },
  lies5: { cols: 2, n: 2, gen: () => LIES2(rnd(1, 11), rnd(1, 11) * 5) },
  stell: { cols: 2, n: 2, gen: () => STELL(rnd(1, 12), rnd(0, 11) * 5) },
  hm: { cols: 3, n: 3, gen: () => MH(rnd(61, 239)) },
  bis: { cols: 2, n: 2, gen: () => BIS(Z(rnd(1, 22), rnd(1, 11) * 5)) },
  uhrd: { cols: 2, n: 2, gen: () => { const a = Z(rnd(1, 10), rnd(0, 6) * 5); return UHRD(a, a + rnd(2, 9) * 5); } },
  schritt: { cols: 2, n: 2, gen: () => { const a = Z(rnd(6, 20), rnd(7, 11) * 5); return SCHRITT(a, Z(Math.floor(a / 60) + 1, rnd(1, 9) * 5)); } },
  pl: { cols: 2, n: 2, gen: () => PL(Z(rnd(6, 20), rnd(0, 11) * 5), rnd(1, 11) * 5) },
};
