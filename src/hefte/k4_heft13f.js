/* Klasse 4 · Heft 13 F · Mit Stufenzahlen rechnen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft13F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   STT(a, op, k): Stellentafel M…E als Tabelle, Zeile 1 Zahl (vorgegeben), Zeile 2 Ergebnis (Ziffern eintragen) */
const HEFT = {
  id: "k4heft13f", nr: "13 F", klasse: 4, version: 1,
  title: "Mit Stufenzahlen rechnen",
  sub: "Mal und durch 10, 100, 1000, kleine Aufgabe, Zehner mal Zehner, große Zahlen · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Rechne immer zuerst die kleine Aufgabe. Dann zählst du die Nullen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Mal und durch 10 mit der Stellentafel → 100 und 1000 → kleine Aufgabe mit einer Stufenzahl → Zehner mal Zehner → durch 10, 100, 1000 → kleine Aufgabe beim Teilen → große Stufenzahlen."],
    ["Typische Hürden", "Die Regel „Nullen anhängen“ wird ohne Verständnis angewendet und versagt bei 5 · 20 = 100 (eine Null mehr). Die kleine Aufgabe immer zuerst ausrechnen lassen. · Beim Teilen werden Nullen ungleich weggenommen. Die Probe mit der Umkehraufgabe zeigt Fehler."],
    ["Interaktive Umsetzung", "In der Stellentafel trägt das Kind die Ziffern des Ergebnisses in die richtigen Spalten ein; leere Spalten bleiben leer."],
  ],
};
const G = fmtN, B = n => `[${G(n)}]`;
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? G(v) : B(v); return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const DV = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? G(v) : B(v); return `${p(a, "a")} : ${p(b, "b")} = ${p(a / b, "r")}`; };
const LM = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
const LD = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const COLS = ["M", "HT", "ZT", "T", "H", "Z", "E"];
const digs = n => { const s = String(n).padStart(7, " ").split(""); return s.map(c => c === " " ? "" : c); };
const STT = (a, op, k) => { const r = op === "·" ? a * k : a / k, top = digs(a), bot = digs(r);
  return { head: ["", ...COLS], ex: [], rows: [[G(a), ...top], [`${op} ${G(k)} =`, ...bot.map(d => d === "" ? "" : `[${d}]`)]] }; };
const PKM = (a, ks) => ({ e: ks.map(k => MU(a, k)), small: true, lab: `Päckchen ${a}` });
const PKD = (a, ks) => ({ e: ks.map(k => DV(a, k)), small: true, lab: `Päckchen ${a}` });
const KLM = (a, b, f1, f2 = 1) => ({ e: [MU(a, b), MU(a * f1, b * f2)], small: true, lab: `kleine Aufgabe ${a * f1} · ${b * f2}` });
const KLM4 = (a, b) => ({ e: [MU(a, b), MU(a, b * 10), MU(a, b * 100), MU(a, b * 1000)], small: true, lab: `kleine Aufgabe ${a} · ${b}` });
const KLD = (a, b, f1, f2) => ({ e: [DV(a, b), DV(a * f1, b * f2)], small: true, lab: `kleine Aufgabe ${a * f1} : ${b * f2}` });
const DENN = (a, k) => ({ e: [`${G(a)} : ${G(k)} = ${B(a / k)}, denn ${B(a / k)} · ${G(k)} = ${G(a)}`] });
const PROBE = (a, b) => ({ e: [`${DV(a, b)}`, `P: ${B(a / b)} · ${G(b)} = ${B(a)}`], small: true, lab: `Probe ${a} : ${b}` });
/** gemischte Kopfrechen-Aufgaben */
const MIX = list => list.map(([a, o, b]) => ({ e: [o === "·" ? MU(a, b) : DV(a, b)] }));

const PAGES = [
 /* S. 2 */
 { t: "Mal 10",
   tip: { l: ["Mal 10: Jede Ziffer rückt eine Stelle nach links.", "Ich hänge eine Null an."], eq: "34 · 10 = 340" },
   tasks: [
    { lv: 1, txt: "Rechne mit der Stellentafel.", tables: [STT(34, "·", 10), STT(7, "·", 10), STT(56, "·", 10)] },
    { lv: 1, txt: "", tables: [STT(120, "·", 10), STT(403, "·", 10)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[223, 10], [200, 10], [224, 10], [179, 10], [468, 10], [82, 10], [442, 10], [826, 10], [491, 10], [606, 10], [992, 10], [66, 10]]) },
    { lv: 2, txt: "Rechne mit der kleinen Aufgabe.", cols: 2, items: MIX([[60, "·", 50], [1200, ":", 40], [2400, ":", 80], [80, "·", 30]]) },
   ], more: "m10" },
 /* S. 3 */
 { t: "Mal 100 und mal 1000",
   tip: { l: ["Mal 100: zwei Nullen anhängen.", "Mal 1000: drei Nullen anhängen."], eq: "6 · 1000 = 6000" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: [2, 5, 8, 3, 9, 7].map(a => PKM(a, [10, 100, 1000])) },
    { lv: 1, txt: "Rechne mit der Stellentafel.", tables: [STT(4, "·", 100), STT(25, "·", 100), STT(7, "·", 1000)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[32, 100], [17, 1000], [81, 100], [5, 1000], [86, 100], [29, 1000], [71, 100], [84, 1000], [13, 100], [24, 1000], [35, 100], [80, 1000]]) },
   ], more: "m100" },
 /* S. 4 */
 { t: "Mit Zehnern, Hundertern, Tausendern",
   tip: { l: ["Die kleine Aufgabe hilft."], eq: "4 · 2 = 8<br>4 · 20 = 80 · 4 · 200 = 800 · 4 · 2000 = 8000" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[2, 3], [8, 3], [4, 6], [6, 9], [7, 7], [6, 3]].map(([a, b]) => KLM4(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[5, 200], [8, 800], [6, 700], [5, 700], [3, 500], [6, 500], [7, 700], [4, 500], [8, 900], [8, 700], [7, 800], [4, 400]]) },
    { lv: 2, txt: "Rechne mit der kleinen Aufgabe.", cols: 2, items: MIX([[600, ":", 20], [1200, ":", 40], [70, "·", 50], [30, "·", 40], [1500, ":", 50], [5400, ":", 60]]) },
   ], more: "klm" },
 /* S. 5 */
 { t: "Zehner mal Zehner",
   tip: { l: ["Ich zähle alle Nullen und hänge sie an."], eq: "5 · 3 = 15<br>50 · 30 = 1500" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[5, 4], [6, 7], [3, 6], [9, 3], [2, 6], [9, 4], [3, 8], [9, 2], [9, 6]].map(([a, b]) => KLM(a, b, 10, 10)) },
    { lv: 2, txt: "", cols: 3, items: [[3, 9], [4, 7], [6, 2], [8, 6], [2, 6], [8, 7]].map(([a, b]) => KLM(a, b, 10, 100)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[40, 40], [50, 90], [20, 70], [30, 20], [60, 70], [40, 30], [70, 20], [50, 20], [70, 40]]) },
   ], more: "zz" },
 /* S. 6 */
 { t: "Durch 10",
   tip: { l: ["Durch 10: Jede Ziffer rückt eine Stelle nach rechts.", "Ich nehme eine Null weg."], eq: "340 : 10 = 34" },
   tasks: [
    { lv: 1, txt: "Rechne mit der Stellentafel.", tables: [STT(340, ":", 10), STT(70, ":", 10), STT(560, ":", 10)] },
    { lv: 1, txt: "", tables: [STT(1200, ":", 10), STT(4030, ":", 10)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LD([[7590, 10], [2090, 10], [1700, 10], [1250, 10], [6580, 10], [9920, 10], [2740, 10], [5380, 10], [6300, 10], [4100, 10], [790, 10], [8410, 10]]) },
    { lv: 2, txt: "Rechne mit der kleinen Aufgabe.", cols: 2, items: MIX([[6300, ":", 70], [80, "·", 90], [3200, ":", 80], [2500, ":", 50]]) },
   ], more: "d10" },
 /* S. 7 */
 { t: "Durch 100 und durch 1000",
   tip: { l: ["Durch 100: zwei Nullen weg.", "Durch 1000: drei Nullen weg."], eq: "6000 : 1000 = 6" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: [2000, 5000, 8000, 3000, 9000, 7000].map(a => PKD(a, [10, 100, 1000])) },
    { lv: 1, txt: "Schreibe die Umkehraufgabe dazu.", cols: 1, items: [[400, 100], [2500, 100], [7000, 100]].map(([a, k]) => DENN(a, k)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: LD([[5800, 100], [60000, 1000], [6900, 100], [11000, 1000], [4900, 100], [25000, 1000], [5400, 100], [81000, 1000], [4100, 100], [99000, 1000], [1800, 100], [70000, 1000]]) },
   ], more: "d100" },
 /* S. 8 */
 { t: "Die kleine Aufgabe beim Teilen",
   tip: { l: ["Bei beiden Zahlen nehme ich gleich viele Nullen weg."], eq: "15 : 3 = 5<br>1500 : 300 = 5" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[54, 9], [18, 6], [56, 7], [45, 5], [16, 8], [36, 4], [40, 5], [56, 8], [14, 7]].map(([a, b]) => KLD(a, b, 100, 100)) },
    { lv: 2, txt: "", cols: 3, items: [[32, 8], [30, 5], [12, 4], [45, 5], [64, 8], [10, 2]].map(([a, b]) => KLD(a, b, 100, 10)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: LD([[600, 300], [3000, 600], [4800, 600], [2700, 300], [900, 300], [3600, 600], [2500, 500], [400, 200], [1500, 300]]) },
   ], more: "kld" },
 /* S. 9 */
 { t: "Mal 10 000 und 100 000",
   tip: { l: ["Mal 10 000: vier Nullen anhängen.", "Mal 100 000: fünf Nullen anhängen."], eq: "3 · 100 000 = 300 000" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: [3, 7, 4, 9, 2, 6].map(a => PKM(a, [1000, 10000, 100000])) },
    { lv: 2, txt: "", cols: 2, items: LM([[2, 10000], [3, 100000], [4, 1000], [5, 10000], [6, 100000], [7, 1000], [8, 10000], [9, 100000]]) },
    { lv: 2, txt: "Rechne mit der kleinen Aufgabe.", cols: 2, items: MIX([[6300, ":", 70], [3000, ":", 60], [50, "·", 30], [4000, ":", 50], [8100, ":", 90], [90, "·", 80]]) },
   ], more: "m1e4" },
 /* S. 10 */
 { t: "Große Zahlen multiplizieren",
   tip: { l: ["Die kleine Aufgabe hilft."], eq: "5 · 3 = 15<br>5 · 3000 = 15 000<br>50 · 3000 = 150 000" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [[4, 7], [6, 6], [2, 9], [8, 8], [3, 7], [3, 5]].map(([a, b]) => KLM(a, b, 1, 1000)) },
    { lv: 2, txt: "", cols: 3, items: [[8, 7], [9, 4], [5, 2], [2, 3], [7, 2], [5, 8]].map(([a, b]) => KLM(a, b, 10, 1000)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: LM([[70, 8000], [70, 2000], [60, 2000], [50, 3000], [30, 2000], [50, 2000], [50, 4000], [20, 5000]]) },
   ], more: "gm" },
 /* S. 11 */
 { t: "Durch 1000, 10 000 und 100 000",
   tip: { l: ["200 000 : 1000: drei Nullen weg."], eq: "200 000 : 1000 = 200" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [200000, 800000, 500000, 300000].map(a => PKD(a, [1000, 10000, 100000])) },
    { lv: 1, txt: "Schreibe die Umkehraufgabe dazu.", cols: 1, items: [[14000, 1000], [23000, 1000], [55000, 1000]].map(([a, k]) => DENN(a, k)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: LD([[57000, 1000], [99000, 100], [51000, 1000], [64000, 100], [42000, 1000], [54000, 100], [16000, 1000], [70000, 100]]) },
   ], more: "gd" },
 /* S. 12 */
 { t: "Große Zahlen dividieren",
   tip: { l: ["Bei beiden Zahlen zwei Nullen weg."], eq: "150 : 3 = 50<br>15 000 : 300 = 50" },
   tasks: [
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 2, items: [[560, 7], [490, 7], [60, 2], [160, 4], [140, 2], [450, 9]].map(([a, b]) => KLD(a, b, 100, 100)) },
    { lv: 2, txt: "Dividiere. Rechne die Probe.", cols: 3, items: [[2400, 600], [36000, 400], [240000, 600]].map(([a, b]) => PROBE(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: LD([[49000, 700], [54000, 900], [30000, 600], [4000, 200], [12000, 600], [24000, 300], [72000, 800], [32000, 800]]) },
   ], more: "gd2" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: MIX([[7, "·", 100], [40, "·", 30], [6000, ":", 100], [2400, ":", 300]]) },
    { lv: 2, txt: "", cols: 2, items: MIX([[3, "·", 20000], [50, "·", 400], [80000, ":", 1000], [35000, ":", 500]]) },
    { lv: 1, txt: "Rechne mit der Stellentafel.", tables: [STT(52, "·", 100)] },
    { lv: 1, txt: "Die kleine Aufgabe hilft.", cols: 3, items: [KLM(6, 4, 10, 10), KLD(28, 7, 100, 100), KLM(3, 8, 1, 1000)] },
    { lv: 2, txt: "Schreibe die Umkehraufgabe dazu.", cols: 1, items: [DENN(4500, 100)] },
    { lv: 2, txt: "", cols: 2, items: [PKM(9, [10, 100, 1000]), PKD(7000, [10, 100, 1000])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich hänge Nullen an und nehme Nullen weg.", "Ich nutze die kleine Aufgabe.", "Ich prüfe mit der Umkehraufgabe."] },
   ] },
];

const MORE = {
  m10: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(11, 999), 10)] }) },
  m100: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(2, 99), [100, 1000][rnd(0, 1)])] }) },
  klm: { cols: 3, n: 3, gen: () => KLM4(rnd(2, 9), rnd(2, 9)) },
  zz: { cols: 3, n: 3, gen: () => KLM(rnd(2, 9), rnd(2, 9), 10, 10) },
  d10: { cols: 3, n: 3, gen: () => ({ e: [DV(rnd(11, 999) * 10, 10)] }) },
  d100: { cols: 3, n: 3, gen: () => { const k = [100, 1000][rnd(0, 1)]; return { e: [DV(rnd(2, 99) * k, k)] }; } },
  kld: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9), r = rnd(2, 9); return KLD(b * r, b, 100, 100); } },
  m1e4: { cols: 2, n: 2, gen: () => ({ e: [MU(rnd(2, 9), [1000, 10000, 100000][rnd(0, 2)])] }) },
  gm: { cols: 3, n: 3, gen: () => KLM(rnd(2, 9), rnd(2, 9), 10, 1000) },
  gd: { cols: 2, n: 2, gen: () => { const k = [1000, 10000, 100000][rnd(0, 2)]; return { e: [DV(rnd(1, 9) * k * (k < 100000 ? 10 : 1), k)] }; } },
  gd2: { cols: 2, n: 2, gen: () => { const b = rnd(2, 9), r = rnd(2, 9); return KLD(b * r * 10, b, 100, 100); } },
};
