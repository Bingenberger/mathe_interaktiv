/* Klasse 4 · Heft 1 F · Wiederholung: Rechnen bis 1000 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft01F_Wiederholung_Rechnen_bis_1000.pdf (+ Lösung). Seite i = Papierseite i+2.
   step: true = über den Zehner, "h" = über den Hunderter, "hz" = erst die Hunderter, dann die Zehner (geführt) */
const HEFT = {
  id: "k4heft01f", nr: "1 F", klasse: 4, version: 1,
  title: "Wiederholung: Rechnen bis 1000",
  sub: "Eine Stelle verändern, Zehner- und Hunderterfreunde, über den Zehner und den Hunderter · in kleinen Schritten",
  tool: ["hze", "stt", "tb"],
  hint: "Tipp: Schau zuerst, welche Stelle sich verändert. Beim Überschreiten: erst bis zum Zehner (Hunderter), dann weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Der Weg führt vom Material über das Bild zum Rechnen ohne Hilfe; Material bleibt erlaubt. Lassen Sie die Kinder ihre Rechenwege laut beschreiben."],
    ["Aufbau", "Erst verändert sich nur eine Stelle (Einer, Zehner, Hunderter). Dann Zehner- und Hunderterfreunde. Erst danach über den Zehner und den Hunderter: zuerst mit vorgegebenen Teilschritten, dann am Rechenstrich, zuletzt ohne Hilfe. Am Ende Hunderter und Zehner addieren/subtrahieren und Ergänzen."],
    ["Typische Hürden", "Beim Rechnen über den Zehner zählen manche Kinder einzeln weiter: den Zehnerfreund laut nennen lassen. · Bei 340 + 180 wird oft 340 + 100 + 8 gerechnet: Stellenwertplan (H, Z, E) nutzen."],
    ["Interaktive Umsetzung", "Aufgaben in zwei Schritten und am Rechenstrich führen Lücke für Lücke in Rechenreihenfolge. „Zeichne einen Rechenstrich“: Zwischenzahl und Sprünge werden in den vorgezeichneten Rechenstrich eingetragen. Material-Knopf: Hunderter/Zehner/Einer, Stellentafel und Tausenderbuch."],
  ],
};
const PL = list => list.map(([a, o, b]) => ({ e: [E(a, o, b)] }));
const FEHLT = list => list.map(([a, o, b]) => ({ e: [E(a, o, b, "ar")] }));
const BIS = (a, o, unit, show) => { const f = o === "+" ? unit - a % unit : a % unit; return { e: [`${a} ${M(o)} ${show ? f : `[${f}]`} = ${calc(a, o, f)}`] }; };
const ZERL = (a, b, unit, show) => { const f = unit - a % unit; return { e: [`${a} + ${b}:   ${b} = ${show ? f : `[${f}]`} + ${show ? b - f : `[${b - f}]`}`], small: true }; };
const UEB = (a, o, b, unit, lvl) => { const f = o === "+" ? unit - a % unit : a % unit, m = calc(a, o, f), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, lvl <= 1 ? `${a} ${M(o)} ${f} = [${m}]` : `${a} ${M(o)} [${f}] = [${m}]`, `[${m}] ${M(o)} ${lvl <= 1 ? b - f : `[${b - f}]`} = [${r}]`], step: unit === 100 ? "h" : true, small: true, lab: `${a} ${M(o)} ${b} in Schritten` }; };
const HZ = (a, o, b) => { const T = b - b % 100, U = b % 100, m = calc(a, o, T), r = calc(a, o, b);
  return { e: [`${a} ${M(o)} ${b} = [${r}]`, `${a} ${M(o)} ${T} = [${m}]`, `[${m}] ${M(o)} ${U} = [${r}]`], step: "hz", small: true, lab: `${a} ${M(o)} ${b} in Schritten` }; };
/** Rechenstrich über den Zehner/Hunderter; j "gg" = Sprünge vorgegeben, "bb" = selbst eintragen */
const RSU = (a, o, b, unit, j) => { const f = o === "+" ? unit - a % unit : a % unit; return { ...(o === "+" ? RSP(a, [f, b - f], { j }) : RSM(a, [f, b - f], { j })), e: [E(a, o, b)] }; };
const DACH = (top, list) => ({ haus: { top: String(top), rows: list.map(a => `${a} + [${top - a}]`) }, lab: `Dach ${top}` });

const PAGES = [
 /* S. 2 */
 { t: "Einer dazu und weg", foot: "Nur die Einerziffer ändert sich.",
   tip: { l: ["Nur die Einer", "verändern sich."], eq: "263 + 5 = 268<br>268 − 5 = 263" },
   tasks: [
    { lv: 1, txt: "Plus.", cols: 3, items: PL([[642, "+", 4], [305, "+", 1], [526, "+", 3], [938, "+", 1], [114, "+", 1], [707, "+", 1], [371, "+", 4], [433, "+", 1], [812, "+", 5]]) },
    { lv: 1, txt: "Minus.", cols: 3, items: PL([[508, "-", 1], [385, "-", 4], [996, "-", 3], [155, "-", 3], [626, "-", 3], [959, "-", 7], [915, "-", 2], [689, "-", 2], [169, "-", 4]]) },
    { lv: 2, txt: "Welche Zahl fehlt?", cols: 3, items: FEHLT([[126, "+", 3], [371, "+", 5], [802, "+", 1], [405, "-", 2], [351, "-", 1], [409, "-", 1]]) },
    { lv: 1, txt: "Rechne.", cols: 3, items: PL([[489, "-", 7], [981, "+", 5], [442, "-", 2], [171, "+", 5], [295, "-", 3], [332, "+", 1], [466, "+", 2], [816, "-", 6], [152, "+", 6], [143, "+", 2], [864, "-", 2], [492, "+", 7], [504, "+", 3], [607, "-", 2], [401, "+", 5], [865, "-", 3], [627, "-", 4], [797, "+", 2]]) },
   ], more: "einer" },
 /* S. 3 */
 { t: "Zehner dazu und weg", foot: "Nur die Zehnerziffer ändert sich.",
   tip: { l: ["Nur die Zehner", "verändern sich."], eq: "263 + 30 = 293<br>293 − 30 = 263" },
   tasks: [
    { lv: 1, txt: "Plus.", cols: 3, items: PL([[212, "+", 30], [601, "+", 70], [213, "+", 40], [868, "+", 30], [347, "+", 40], [717, "+", 30], [662, "+", 10], [854, "+", 10], [617, "+", 30]]) },
    { lv: 1, txt: "Minus.", cols: 3, items: PL([[199, "-", 60], [965, "-", 10], [175, "-", 40], [966, "-", 30], [490, "-", 10], [480, "-", 10], [885, "-", 70], [699, "-", 30], [182, "-", 80]]) },
    { lv: 2, txt: "Welche Zahl fehlt?", cols: 3, items: FEHLT([[606, "+", 40], [971, "+", 20], [824, "+", 50], [576, "-", 10], [690, "-", 50], [661, "-", 60]]) },
    { lv: 1, txt: "Rechne.", cols: 3, items: PL([[646, "+", 40], [961, "-", 40], [775, "-", 50], [688, "-", 20], [477, "+", 20], [848, "-", 30], [692, "-", 30], [807, "+", 10], [152, "-", 20], [483, "-", 80], [901, "+", 10], [954, "-", 30], [548, "+", 10], [338, "+", 50], [604, "+", 60], [560, "-", 40], [148, "-", 30], [514, "+", 10]]) },
   ], more: "zehner" },
 /* S. 4 */
 { t: "Hunderter dazu und weg", foot: "Nur die Hunderterziffer ändert sich.",
   tip: { l: ["Nur die Hunderter", "verändern sich."], eq: "263 + 400 = 663<br>663 − 400 = 263" },
   tasks: [
    { lv: 1, txt: "Plus.", cols: 3, items: PL([[139, "+", 300], [436, "+", 500], [178, "+", 200], [140, "+", 500], [279, "+", 700], [370, "+", 400], [689, "+", 100], [254, "+", 300], [177, "+", 200]]) },
    { lv: 1, txt: "Minus.", cols: 3, items: PL([[810, "-", 500], [856, "-", 400], [547, "-", 400], [789, "-", 400], [957, "-", 800], [347, "-", 200], [475, "-", 200], [477, "-", 200], [642, "-", 100]]) },
    { lv: 2, txt: "Welche Zahl fehlt?", cols: 3, items: FEHLT([[132, "+", 600], [355, "+", 600], [337, "+", 600], [730, "-", 200], [612, "-", 500], [788, "-", 200]]) },
    { lv: 1, txt: "Rechne.", cols: 3, items: PL([[375, "+", 400], [703, "-", 600], [846, "-", 200], [310, "+", 200], [799, "+", 200], [971, "-", 200], [285, "+", 100], [502, "-", 400], [840, "-", 600], [715, "-", 600], [403, "+", 500], [477, "+", 200], [669, "+", 100], [801, "-", 300], [768, "-", 100], [573, "+", 300], [671, "+", 100], [541, "-", 300]]) },
   ], more: "hunderter" },
 /* S. 5 */
 { t: "Zehnerfreunde", foot: "Zehnerfreunde: Einerziffer und Ergänzung ergeben zusammen 10.",
   tip: { l: ["Bis zum nächsten Zehner:", "Wie viel fehlt?"], rs: RSP(378, [2], { p: "gg" }), eq: "378 + 2 = 380" },
   tasks: [
    { lv: 1, txt: "Bis zum nächsten Zehner.", cols: 3, items: [{ ...BIS(378, "+", 10, true), ex: true }, ...[541, 623, 495, 806, 257, 932, 164, 719].map(a => BIS(a, "+", 10))] },
    { lv: 1, txt: "Zurück zum Zehner.", cols: 3, items: [{ ...BIS(521, "-", 10, true), ex: true }, ...[296, 743, 615, 838, 407, 152, 964, 389].map(a => BIS(a, "-", 10))] },
    { lv: 2, txt: "Zerlege die Zahl so, dass du bis zum Zehner kommst.", cols: 2, items: [{ ...ZERL(378, 6, 10, true), ex: true }, ZERL(539, 7, 10), ZERL(624, 9, 10), ZERL(495, 8, 10), ZERL(692, 9, 10), ZERL(197, 7, 10)] },
    { lv: 1, txt: "Bis zum nächsten Zehner.", cols: 3, items: [467, 937, 517, 849, 476, 236, 511, 774, 586, 407, 438, 207, 883, 123, 383, 568, 519, 441].map(a => BIS(a, "+", 10)) },
   ], more: "zfreund" },
 /* S. 6 */
 { t: "Plus über den Zehner", foot: "Erst bis zum Zehner, dann den Rest dazu.",
   tip: { l: ["Erst bis zum Zehner,", "dann weiter."], rs: RSP(378, [2, 4], { p: "ggg" }), eq: "378 + 6 = 384" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind schon da.", cols: 2, items: [RSU(589, "+", 4, 10, "gg"), RSU(744, "+", 7, 10, "gg"), RSU(189, "+", 3, 10, "gg"), RSU(857, "+", 6, 10, "gg")] },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [UEB(453, "+", 9, 10, 1), UEB(758, "+", 4, 10, 1), UEB(186, "+", 8, 10, 1)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[389, "+", 3], [844, "+", 7], [628, "+", 3], [789, "+", 3], [238, "+", 3], [125, "+", 9]]) },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[925, "+", 7], [546, "+", 5], [835, "+", 7], [246, "+", 7], [238, "+", 9], [253, "+", 9], [814, "+", 7], [935, "+", 8], [416, "+", 5], [835, "+", 9], [988, "+", 7], [205, "+", 6]]) },
   ], more: "plusz" },
 /* S. 7 */
 { t: "Minus über den Zehner", foot: "Erst zurück zum Zehner, dann den Rest weg.",
   tip: { l: ["Erst zurück zum Zehner,", "dann weiter."], rs: RSM(521, [1, 7], { p: "ggg" }), eq: "521 − 8 = 513" },
   tasks: [
    { lv: 1, txt: "Die Sprünge sind schon da.", cols: 2, items: [RSU(721, "-", 8, 10, "gg"), RSU(291, "-", 7, 10, "gg"), RSU(413, "-", 9, 10, "gg"), RSU(611, "-", 4, 10, "gg")] },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [UEB(793, "-", 7, 10, 1), UEB(791, "-", 8, 10, 1), UEB(181, "-", 3, 10, 1)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[586, "-", 9], [436, "-", 9], [725, "-", 7], [697, "-", 9], [323, "-", 6], [997, "-", 9]]) },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[695, "-", 6], [134, "-", 9], [888, "-", 9], [263, "-", 7], [932, "-", 4], [524, "-", 9], [132, "-", 3], [255, "-", 6], [775, "-", 9], [831, "-", 3], [442, "-", 9], [591, "-", 3]]) },
   ], more: "minusz" },
 /* S. 8 */
 { t: "Hunderterfreunde", foot: "Hunderterfreunde: Zehner und Ergänzung ergeben zusammen 100.",
   tip: { l: ["Bis zum nächsten Hunderter:", "Wie viel fehlt?"], rs: RSP(270, [30], { p: "gg" }), eq: "270 + 30 = 300" },
   tasks: [
    { lv: 1, txt: "Bis zum nächsten Hunderter.", cols: 3, items: [{ ...BIS(270, "+", 100, true), ex: true }, ...[540, 610, 380, 890, 150, 720, 460, 930].map(a => BIS(a, "+", 100))] },
    { lv: 1, txt: "Zurück zum Hunderter.", cols: 3, items: [{ ...BIS(220, "-", 100, true), ex: true }, ...[340, 570, 810, 690, 430, 960, 150, 780].map(a => BIS(a, "-", 100))] },
    { lv: 2, txt: "Zerlege die Zahl so, dass du bis zum Hunderter kommst.", cols: 2, items: [{ ...ZERL(270, 40, 100, true), ex: true }, ZERL(350, 80, 100), ZERL(430, 90, 100), ZERL(880, 30, 100), ZERL(660, 60, 100), ZERL(570, 90, 100)] },
    { lv: 1, txt: "Ergänze zum Hunderter.", cols: 3, items: [[110, 200], [150, 200], [580, 600], [330, 400], [230, 300], [530, 600], [630, 700], [680, 700], [450, 500], [160, 200], [830, 900], [410, 500], [690, 700], [290, 300], [350, 400], [150, 200], [160, 200], [470, 500]].map(([a, z]) => ({ e: [`${a} + [${z - a}] = ${z}`] })) },
   ], more: "hfreund" },
 /* S. 9 */
 { t: "Plus über den Hunderter", foot: "Erst bis zum Hunderter, dann den Rest dazu.",
   tip: { l: ["Erst bis zum Hunderter,", "dann weiter."], rs: RSP(270, [30, 10], { p: "ggg" }), eq: "270 + 40 = 310" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[570, 40], [780, 60], [250, 60], [180, 40], [360, 80], [440, 90]].map(([a, b]) => UEB(a, "+", b, 100, 1)) },
    { lv: 1, txt: "Die Sprünge sind schon da.", cols: 2, items: [RSU(250, "+", 90, 100, "gg"), RSU(170, "+", 90, 100, "gg")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[190, "+", 50], [780, "+", 50], [840, "+", 80], [460, "+", 60], [760, "+", 80], [380, "+", 50]]) },
    { lv: 2, txt: "Zeichne einen Rechenstrich: Trage die Sprünge und die Zahlen ein.", cols: 2, items: [RSU(350, "+", 70, 100, "bb"), RSU(590, "+", 70, 100, "bb")] },
   ], more: "plush" },
 /* S. 10 */
 { t: "Minus über den Hunderter", foot: "Erst zurück zum Hunderter, dann den Rest weg.",
   tip: { l: ["Erst zurück zum Hunderter,", "dann weiter."], rs: RSM(220, [20, 40], { p: "ggg" }), eq: "220 − 60 = 160" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[510, 20], [270, 90], [770, 80], [370, 90], [620, 70], [750, 90]].map(([a, b]) => UEB(a, "-", b, 100, 1)) },
    { lv: 1, txt: "Die Sprünge sind schon da.", cols: 2, items: [RSU(550, "-", 80, 100, "gg"), RSU(210, "-", 60, 100, "gg")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[640, "-", 90], [280, "-", 90], [770, "-", 90], [750, "-", 90], [930, "-", 90], [750, "-", 60]]) },
    { lv: 2, txt: "Zeichne einen Rechenstrich: Trage die Sprünge und die Zahlen ein.", cols: 2, items: [RSU(740, "-", 50, 100, "bb"), RSU(820, "-", 30, 100, "bb")] },
   ], more: "minush" },
 /* S. 11 */
 { t: "Hunderter und Zehner addieren", foot: "Erst die Hunderter, dann die Zehner.",
   tip: { l: ["Erst die Hunderter dazu,", "dann die Zehner."], rs: RSP(340, [100, 80], { p: "ggg" }), eq: "340 + 180 = 520" },
   tasks: [
    { lv: 1, txt: "Erst ohne Übergang.", cols: 3, items: [[580, 110], [230, 550], [440, 250]].map(([a, b]) => HZ(a, "+", b)) },
    { lv: 1, txt: "Jetzt mit Übergang.", cols: 3, items: [[490, 350], [240, 570], [290, 460]].map(([a, b]) => HZ(a, "+", b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[710, "+", 130], [210, "+", 240], [760, "+", 220], [660, "+", 150], [490, "+", 140], [160, "+", 150]]) },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[240, "+", 290], [640, "+", 190], [420, "+", 490], [250, "+", 490], [330, "+", 580], [490, "+", 330], [680, "+", 190], [550, "+", 390], [190, "+", 560], [290, "+", 330], [190, "+", 480], [770, "+", 170], [290, "+", 450], [190, "+", 150], [380, "+", 540], [360, "+", 470], [380, "+", 270], [560, "+", 180], [180, "+", 480], [790, "+", 180], [130, "+", 490], [370, "+", 490], [690, "+", 240], [330, "+", 280]]) },
   ], more: "hzp" },
 /* S. 12 */
 { t: "Hunderter und Zehner subtrahieren", foot: "Erst die Hunderter weg, dann die Zehner.",
   tip: { l: ["Erst die Hunderter weg,", "dann die Zehner."], rs: RSM(420, [100, 40], { p: "ggg" }), eq: "420 − 140 = 280" },
   tasks: [
    { lv: 1, txt: "Erst ohne Übergang.", cols: 3, items: [[360, 210], [480, 250], [860, 150]].map(([a, b]) => HZ(a, "-", b)) },
    { lv: 1, txt: "Jetzt mit Übergang.", cols: 3, items: [[810, 370], [710, 470], [820, 440]].map(([a, b]) => HZ(a, "-", b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[660, "-", 240], [360, "-", 220], [990, "-", 150], [750, "-", 190], [760, "-", 470], [920, "-", 150]]) },
    { lv: 2, txt: "Rechne.", cols: 3, items: PL([[660, "-", 180], [730, "-", 490], [840, "-", 350], [650, "-", 460], [910, "-", 270], [610, "-", 430], [440, "-", 160], [810, "-", 370], [950, "-", 390], [940, "-", 470], [830, "-", 390], [610, "-", 220], [930, "-", 340], [850, "-", 160], [830, "-", 470], [940, "-", 560], [920, "-", 160], [630, "-", 370], [850, "-", 590], [630, "-", 390], [430, "-", 240], [830, "-", 590], [640, "-", 360], [810, "-", 120]]) },
   ], more: "hzm" },
 /* S. 13 */
 { t: "Ergänzen", foot: "Von der kleinen Zahl bis zur großen Zahl zählen oder springen.",
   tip: { l: ["384 + ___ = 389", "Ich zähle von 384 bis 389.", "Es fehlen 5."], rs: RSP(384, [5], { p: "gg" }) },
   tasks: [
    { lv: 1, txt: "Ergänze.", cols: 3, items: FEHLT([[384, "+", 5], [145, "+", 3], [627, "+", 2], [792, "+", 4], [438, "+", 6], [963, "+", 5]]) },
    { lv: 1, txt: "Ergänze Zehner.", cols: 3, items: FEHLT([[230, "+", 40], [860, "+", 30], [480, "+", 20], [710, "+", 80], [190, "+", 50], [540, "+", 60]]) },
    { lv: 2, txt: "Über den Zehner.", cols: 3, items: FEHLT([[145, "+", 7], [438, "+", 9], [963, "+", 8], [627, "+", 6], [279, "+", 5], [856, "+", 7]]) },
    { lv: 2, txt: "Ergänze zur Zahl auf dem Dach.", cols: 3, items: [DACH(380, [371, 375, 378]), DACH(500, [470, 420, 490]), DACH(850, [830, 840, 810])] },
    { lv: 2, txt: "Vermindere.", cols: 3, items: FEHLT([[969, "-", 7], [578, "-", 4], [723, "-", 8]]) },
   ], more: "erg" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: PL([[452, "+", 6], [389, "-", 40], [271, "+", 500], [635, "-", 300]]) },
    { lv: 1, txt: "Zehner- und Hunderterfreunde.", cols: 2, items: [BIS(467, "+", 10), BIS(238, "+", 10), BIS(360, "+", 100), BIS(740, "+", 100)] },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [UEB(457, "+", 8, 10, 1), UEB(532, "-", 7, 10, 1), UEB(280, "+", 60, 100, 1)] },
    { lv: 2, txt: "Rechne.", cols: 2, items: PL([[370, "+", 260], [840, "-", 470], [726, "+", 8], [930, "-", 60]]) },
    { lv: 2, txt: "Ergänze.", cols: 2, items: FEHLT([[384, "+", 6], [450, "+", 50], [725, "-", 8], [612, "-", 40]]) },
    { lv: 2, txt: "Rechne.", cols: 2, items: PL([[560, "+", 70], [430, "-", 60]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Zehner- und Hunderterfreunde.", "Ich rechne über den Zehner und über den Hunderter.", "Ich ergänze bis zu einer Zahl."] },
   ] },
];
const NZ = () => { let a; do a = rnd(101, 989); while (a % 10 === 0); return a; };
const MORE = {
  einer: { cols: 3, n: 6, gen: () => { const a = rnd(10, 99) * 10 + rnd(1, 4), o = rnd(0, 1) ? "+" : "-"; return { e: [E(o === "+" ? a : a + 4, o, rnd(1, 4))] }; } },
  zehner: { cols: 3, n: 6, gen: () => { const h = rnd(1, 9), z = rnd(1, 5), e = rnd(0, 9), k = rnd(1, 4), o = rnd(0, 1) ? "+" : "-"; return { e: [E(o === "+" ? 100 * h + 10 * z + e : 100 * h + 10 * (z + 4) + e, o, 10 * k)] }; } },
  hunderter: { cols: 3, n: 6, gen: () => { const a = rnd(110, 499), k = rnd(1, 4), o = rnd(0, 1) ? "+" : "-"; return { e: [E(o === "+" ? a : a + 400, o, 100 * k)] }; } },
  zfreund: { cols: 3, n: 6, gen: () => BIS(NZ(), rnd(0, 1) ? "+" : "-", 10) },
  plusz: { cols: 3, n: 6, gen: () => { const a = rnd(10, 98) * 10 + rnd(2, 9), b = rnd(11 - a % 10, 9); return { e: [E(a, "+", b)] }; } },
  minusz: { cols: 3, n: 6, gen: () => { const a = rnd(11, 99) * 10 + rnd(1, 8), b = rnd(a % 10 + 1, 9); return { e: [E(a, "-", b)] }; } },
  hfreund: { cols: 3, n: 6, gen: () => { const a = rnd(11, 99) * 10; return a % 100 ? BIS(a, rnd(0, 1) ? "+" : "-", 100) : BIS(a + 30, "+", 100); } },
  plush: { cols: 3, n: 3, gen: () => { const a = rnd(11, 89) * 10, b = 10 * rnd(Math.max(1, 10 - (a % 100) / 10 + 1), 9); return (a % 100) / 10 + b / 10 > 10 ? UEB(a, "+", b, 100, 2) : { e: [E(a, "+", b)] }; } },
  minush: { cols: 3, n: 3, gen: () => { let a; do a = rnd(11, 98) * 10; while (a % 100 === 0 || a % 100 === 90); const b = 10 * rnd((a % 100) / 10 + 1, 9); return UEB(a, "-", b, 100, 2); } },
  hzp: { cols: 3, n: 3, gen: () => { const a = rnd(11, 59) * 10, b = rnd(11, 39) * 10; return HZ(a, "+", b); } },
  hzm: { cols: 3, n: 3, gen: () => { const a = rnd(50, 99) * 10, b = rnd(11, 39) * 10; return HZ(a, "-", b); } },
  erg: { cols: 3, n: 6, gen: () => { const a = NZ(), b = rnd(2, 9); return { e: [E(a, "+", b, "ar")] }; } },
};
