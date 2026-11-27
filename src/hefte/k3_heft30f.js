/* Klasse 3 · Heft 30 F · Zeit: Uhrzeiten, Stunden, Minuten, Sekunden (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft30F_Zeit_Uhrzeiten_Stunden_Minuten_Sekunden_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft30f", nr: "30 F", klasse: 3, version: 1,
  title: "Zeit: Uhrzeiten, Stunden, Minuten, Sekunden",
  sub: "Volle, halbe und Viertelstunden · Minuten genau · Umwandeln · in kleinen Schritten",
  tool: "uhr", toolLabel: "🕒<br>Lernuhr",
  hint: "Tipp: Kurzer Zeiger = Stunden, langer Zeiger = Minuten. Von Zahl zu Zahl sind es 5 Minuten.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bei Größen mehr Zeit und mehr Struktur brauchen. Die Lernuhr ist als Werkzeug in der App jederzeit verfügbar."],
    ["Aufbau", "Volle und halbe Stunden → Viertelstunden → Fünferschritte → Zeiger einzeichnen → 24 Stunden → Stunden und Minuten → Minuten und Sekunden. Jede Seite wiederholt Umwandlungen."],
    ["Typische Hürden", "Kinder verwechseln Stunden- und Minutenzeiger und lesen bei halben Stunden die falsche Stunde (halb 4 = 3.30 Uhr). Die Lernuhr sollte durchgehend verfügbar sein."],
    ["Interaktive Umsetzung", "Uhrzeiten werden in zwei Kästchen eingetragen (Stunden und Minuten). Zeiger einzeichnen: Zeiger wählen und die Zahl antippen. Die passende Einheit wird angetippt."],
  ],
};
const mm = m => String(m).padStart(2, "0");
const LIES = (h, m) => ({ uhr: UHR(h, m), e: [`[${h}].[${mm(m)}] Uhr`], lab: `Uhr ${h}.${mm(m)}` });
const STELL = (h, m) => ({ html: `<b>${h}.${mm(m)} Uhr</b>`, uhr: UHRL(h, m, "beide"), lab: `Stellen ${h}.${mm(m)}` });
const HM = (h, m) => ({ e: [`${h ? h + " h" : ""}${h && m ? " " : ""}${m ? m + " min" : ""} = [${60 * h + m}] min`] });
const MH = n => ({ e: [n % 60 ? `${n} min = [${Math.floor(n / 60)}] h [${n % 60}] min` : `${n} min = [${n / 60}] h`] });
const SEK = n => ({ e: [`${n} min = [${60 * n}] s`] });
const H24 = (t, h, m) => ({ e: [`${t} = [${h}].[${mm(m)}] Uhr`], small: true });
const UMW = list => list.map(([t, a, b]) => t === "hm" ? HM(a, b) : t === "mh" ? MH(a) : SEK(a));

const PAGES = [
 /* S. 2 */
 { t: "Volle und halbe Stunden", foot: "Lernuhr: Minutenzeiger zuerst auf 12 und 6 stellen.",
   tip: { l: ["Kurzer Zeiger: Stunden.", "Langer Zeiger: Minuten."], vis: { uhr: UHR(3, 30) }, eq: "halb 4 = 3.30 Uhr" },
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [[2, 0], [7, 30], [10, 0], [5, 30], [12, 0], [9, 30]].map(([h, m]) => LIES(h, m)) },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: UMW([["hm", 3, 30], ["hm", 2, 30], ["hm", 2, 0], ["s", 3], ["s", 2], ["mh", 120]]) },
    { lv: 2, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [H24("Viertel vor 8 abends", 19, 45), H24("Viertel vor 3 nachmittags", 14, 45)] },
   ], more: "umw" },
 /* S. 3 */
 { t: "Viertelstunden", foot: "Ein Viertel der Uhr einfärben.",
   tip: { l: ["Viertel nach 4 = 4.15 Uhr", "Viertel vor 5 = 4.45 Uhr"], multi: [{ uhr: UHR(4, 15) }, { uhr: UHR(4, 45) }] },
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [[1, 15], [6, 45], [8, 15], [11, 45], [3, 45], [10, 15]].map(([h, m]) => LIES(h, m)) },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: UMW([["mh", 90], ["hm", 1, 30], ["hm", 3, 30], ["mh", 120], ["s", 3], ["s", 2]]) },
    { lv: 2, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [H24("halb 4 nachmittags", 15, 30), H24("Viertel nach 4 nachmittags", 16, 15)] },
   ], more: "umw" },
 /* S. 4 */
 { t: "In Fünferschritten", foot: "Die Minuten außen an die Lernuhr schreiben.",
   tip: { l: ["Von Zahl zu Zahl sind es 5 Minuten. Ich zähle: 5, 10, 15 …"], vis: { uhr: UHR(2, 25) }, eq: "2.25 Uhr" },
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [[4, 10], [7, 35], [9, 50], [1, 20], [11, 5], [6, 40]].map(([h, m]) => LIES(h, m)) },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: UMW([["s", 2], ["hm", 3, 30], ["hm", 2, 30], ["mh", 180], ["s", 3], ["hm", 4, 0]]) },
    { lv: 2, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [H24("7 Uhr abends", 19, 0), H24("Viertel vor 7 abends", 18, 45)] },
   ], more: "lies" },
 /* S. 5 */
 { t: "Zeiger einzeichnen", foot: "Bei halben Stunden steht der kurze Zeiger zwischen zwei Zahlen.",
   tip: { l: ["Zuerst der lange Zeiger, dann der kurze Zeiger."], vis: { uhr: UHR(5, 0) } },
   tasks: [
    { lv: 1, txt: "Stelle die Zeiger ein.", cols: 3, items: [[5, 0], [2, 30], [9, 15], [11, 45], [3, 20], [7, 50]].map(([h, m]) => STELL(h, m)) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: UMW([["hm", 3, 30], ["hm", 1, 30], ["s", 2], ["mh", 60], ["hm", 3, 0], ["hm", 2, 30]]) },
    { lv: 2, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [H24("Viertel vor 2 nachmittags", 13, 45), H24("Viertel nach 4 nachmittags", 16, 15)] },
   ], more: "lies" },
 /* S. 6 */
 { t: "Vormittags und nachmittags", foot: "Tagesablauf mit Bildkarten legen.",
   tip: { l: ["Nach 12 Uhr zähle ich weiter."], eq: "1 Uhr nachmittags = 13 Uhr" },
   tasks: [
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [{ head: ["nachmittags", "1 Uhr", "2 Uhr", "3 Uhr", "5 Uhr", "7 Uhr", "9 Uhr"], ex: [], rows: [["24 Stunden", "13 Uhr", "[14] Uhr", "[15] Uhr", "[17] Uhr", "[19] Uhr", "[21] Uhr"]] }] },
    { lv: 1, txt: "Wann machst du das am Nachmittag? Schreibe beide Uhrzeiten auf.", cols: 3, items: [[4, 0], [6, 30], [8, 15]].map(([h, m]) => ({ uhr: UHR(h, m), e: [`[${h}].[${mm(m)}] Uhr`, `[${h + 12}].[${mm(m)}] Uhr`], small: true })) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: UMW([["hm", 3, 30], ["hm", 4, 0], ["mh", 90]]) },
    { lv: 2, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [H24("Viertel nach 11 abends", 23, 15), H24("Viertel nach 4 nachmittags", 16, 15)] },
   ], more: "h24" },
 /* S. 7 */
 { t: "Stunden und Minuten", foot: "Halbe Uhrscheibe als Bild für 30 Minuten nutzen.",
   tip: { l: ["1 h = 60 min", "½ h = 30 min", "¼ h = 15 min"] },
   tasks: [
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [{ head: ["Stunden", "1 h", "2 h", "3 h", "4 h"], ex: [], rows: [["Minuten", "60 min", "[120] min", "[180] min", "[240] min"]] }] },
    { lv: 1, txt: "Schreibe in Minuten.", cols: 2, items: UMW([["hm", 1, 30], ["hm", 2, 15], ["hm", 1, 10], ["hm", 2, 30]]) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: UMW([["mh", 120], ["s", 1], ["hm", 2, 30], ["mh", 150], ["hm", 3, 0], ["mh", 180]]) },
    { lv: 2, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [H24("Viertel vor 4 nachmittags", 15, 45), H24("Viertel vor 6 abends", 17, 45)] },
   ], more: "umw" },
 /* S. 8 */
 { t: "Minuten und Sekunden", foot: "Mit der Stoppuhr eine Minute erleben.",
   tip: { l: ["1 min = 60 s"], r: ["Einundzwanzig dauert 1 Sekunde."], eq: "⏱️" },
   tasks: [
    { lv: 1, txt: "Schreibe in Sekunden.", cols: 2, items: [SEK(1), SEK(2), { e: ["1 min 10 s = [70] s"] }, { e: ["1 min 30 s = [90] s"] }] },
    { lv: 1, txt: "Welche Einheit passt? Tippe an.", cols: 3, items: [["Zähne putzen: 3 …", 1], ["Schlafen: 10 …", 2], ["Klatschen: 1 …", 0]].map(([t, k]) => ({ e: [t], choice: { q: "", opts: ["s", "min", "h"], ok: k }, small: true, lab: t })) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: UMW([["mh", 90], ["hm", 1, 0], ["hm", 4, 0], ["s", 3], ["hm", 2, 30], ["mh", 150]]) },
    { lv: 2, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [H24("halb 2 nachmittags", 13, 30), H24("Viertel nach 5 nachmittags", 17, 15)] },
   ], more: "umw" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [[6, 30], [9, 15], [2, 40]].map(([h, m]) => LIES(h, m)) },
    { lv: 1, txt: "Schreibe mit 24 Stunden.", cols: 2, items: [{ e: ["3 Uhr nachmittags = [15] Uhr"] }, { e: ["8 Uhr abends = [20] Uhr"] }] },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: UMW([["hm", 2, 0], ["s", 1], ["mh", 90]]) },
    { lv: 1, txt: "Stelle die Zeiger ein.", cols: 3, items: [[4, 30], [10, 15], [7, 45]].map(([h, m]) => STELL(h, m)) },
    { lv: 1, txt: "Schreibe in Minuten.", cols: 3, items: [HM(1, 30), { e: ["½ h = [30] min"] }, { e: ["¼ h = [15] min"] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese volle, halbe und Viertelstunden ab.", "Ich lese Uhrzeiten auf 5 Minuten genau ab.", "Ich kenne Stunden, Minuten und Sekunden."] },
   ] },
];

const MORE = {
  umw: { cols: 3, n: 3, gen: () => pick([HM(rnd(1, 4), pick([0, 15, 30, 45])), MH(60 * rnd(1, 3) + pick([0, 15, 30])), SEK(rnd(1, 5))]) },
  lies: { cols: 3, n: 3, gen: () => LIES(rnd(1, 12), 5 * rnd(0, 11)) },
  h24: { cols: 2, n: 2, gen: () => { const h = rnd(1, 11), m = pick([0, 15, 30, 45]); return { e: [`${h}.${mm(m)} Uhr nachmittags = [${h + 12}].[${mm(m)}] Uhr`] }; } },
};
