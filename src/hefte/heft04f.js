/* Heft 4 F · Hundertertafel (Förderheft, lila Eule)
   Quelle: Mathe2_Heft04F_Hundertertafel.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   HTR(n0, Zeilen, Spalten, vorgegeben) · HTA(Zahl, Zeilen, Spalten, Zeile, Spalte der Zahl) · HTX(Zahl) = Kreuz */
const HEFT = {
  id: "heft4f", nr: "4 F", version: 1,
  title: "Hundertertafel",
  sub: "Zeilen, Spalten, Nachbarn, Ausschnitte und Wege · in kleinen Schritten",
  tool: "ht", toolLabel: "🔢<br>Tafel",
  hint: "Tipp: Öffne die Hundertertafel (Knopf unten rechts) und schau nach.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt (Knopf „Tafel“: Hundertertafel mit Spielstein)."],
    ["Aufbau", "Zeilen → Spalten → halbe Tafeln → Nachbarn rechts/links → oben/unten → alle Nachbarn → Ausschnitte → Wege (1, 2, dann 3 Schritte)."],
    ["Typische Hürden", "Zeilenwechsel: Nach 30 kommt 31 in der nächsten Zeile. Das irritiert viele Kinder, weil die Zehnerzahl am Zeilenende steht. · Oben und unten werden mit 1 mehr/weniger verwechselt: an der Tafel zeigen, dass man eine ganze Zeile (10) überspringt. · Für Wege einen Spielstein auf der Tafel benutzen (Knopf „Tafel“: Feld antippen, mit den Pfeilen gehen)."],
    ["Interaktive Umsetzung", "Ausschnitte: Zahlen direkt in die Kästchen tippen. „Finde einen Weg“: Pfeile antippen, das Heft zeigt die aktuelle Zahl. Die Partneraufgabe „Denke dir einen Weg aus“ ist als freies Ausprobieren umgesetzt und wird nicht bewertet."],
  ],
};
const ZW = (a, b, n = 8) => ({ reihe: Array.from({ length: n }, (_, i) => a + i * (b - a)).map((v, i) => i < 2 ? String(v) : `[${v}]`), lab: "Zähle weiter" });
const W = (n, a) => ({ e: [WEG(n, a)], small: true });

const PAGES = [
 /* S. 2 */
 { t: "Die Zeilen der Hundertertafel",
   tip: { l: ["In jeder Zeile stehen 10 Zahlen.", "Die nächste Zeile beginnt nach der Zehnerzahl."], vis: null, eq: "" , tab: HTR(1, 2, 10, range(1, 20)) },
   tasks: [
    { lv: 1, mat: true, txt: "Trage die fehlenden Zahlen ein.", cols: 1, items: [HTR(1, 2, 10, [1, 2, 3, 5, 8, 10, 11, 12, 15, 20])] },
    { lv: 1, txt: "", cols: 1, items: [HTR(21, 2, 10, [21, 22, 25, 30, 31, 35, 40])] },
    { lv: 1, txt: "", cols: 1, items: [HTR(41, 2, 10, [41, 45, 50, 51, 60])] },
    { lv: 2, txt: "Was fällt dir auf?", cols: 1, items: [{ choice: { q: "Am Ende jeder Zeile steht immer …", opts: ["eine Zahl mit 5 Einern", "eine Zehnerzahl", "eine Zahl mit 1 Einer"], ok: 1, hint: "Schau auf die letzte Zahl jeder Zeile: 10, 20, 30 …" } }] },
    { lv: 2, txt: "", cols: 1, items: [HTR(11, 2, 10, [11, 30])] },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTX(82), HTA(14, 2, 3, 1, 1), HTA(18, 3, 2, 1, 1)] },
   ], more: "zeile" },
 /* S. 3 */
 { t: "Die Zeilen der Hundertertafel",
   tasks: [
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 1, items: [HTR(61, 2, 10, [61, 62, 65, 69, 70, 71, 75, 80])] },
    { lv: 1, txt: "", cols: 1, items: [HTR(81, 2, 10, [81, 85, 90, 91, 95, 100])] },
    { lv: 2, txt: "", cols: 1, items: [HTR(51, 2, 10, [51, 60, 70])] },
    { lv: 2, txt: "", cols: 1, items: [HTR(31, 2, 10, [31, 35, 45])] },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(28, 2, 3, 1, 1), HTA(39, 2, 3, 1, 1), HTA(44, 3, 2, 1, 1)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(60, 61), ZW(3, 13)] },
   ], more: "aus" },
 /* S. 4 */
 { t: "Die Spalten der Hundertertafel",
   tip: { l: ["In einer Spalte haben alle Zahlen gleich viele Einer.", "Nach unten wird es immer 10 mehr."], tab: HTR(3, 4, 1, [3, 13, 23, 33]) },
   tasks: [
    { lv: 1, txt: "Schreibe die Spalten weiter.", cols: 6, items: [[5, [5, 15]], [8, [8]], [2, [2]], [10, [10]], [7, [7]], [4, [4]]].map(([n, g]) => HTR(n, 10, 1, g)) },
    { lv: 2, txt: "Welche Zahlen haben 6 Einer? Schreibe sie der Reihe nach.", cols: 1, items: [{ reihe: range(0, 9).map(k => `[${10 * k + 6}]`), lab: "6 Einer" }] },
    { lv: 2, txt: "Welche Zahlen haben 0 Einer? Schreibe sie der Reihe nach.", cols: 1, items: [{ reihe: range(1, 10).map(k => `[${10 * k}]`), lab: "0 Einer" }] },
   ], more: "spalte" },
 /* S. 5 */
 { t: "Die Hundertertafel bis 50",
   tasks: [
    { lv: 1, mat: true, txt: "Welche Zahlen fehlen? Trage sie ein.", cols: 1, items: [HTR(1, 5, 10, [1, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 17, 20, 23, 24, 26, 27, 28, 30, 31, 32, 33, 34, 38, 39, 40, 41, 42, 43, 44, 47, 48, 49])] },
    { lv: 1, txt: "Schreibe die Zeile.", cols: 1, items: [HTR(31, 1, 10, [31]), HTR(11, 1, 10, [11, 20])] },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(17, 3, 2, 1, 1), HTA(29, 3, 2, 1, 1), HTX(32)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(28, 29), ZW(4, 14)] },
   ], merk: "Tipp: Schau in der Zeile nach links und rechts. Oder schau in der Spalte nach oben und unten.", more: "aus" },
 /* S. 6 */
 { t: "Die Hundertertafel bis 100",
   tasks: [
    { lv: 1, mat: true, txt: "Welche Zahlen fehlen? Trage sie ein.", cols: 1, items: [HTR(51, 5, 10, [51, 57, 60, 62, 63, 65, 66, 68, 70, 71, 72, 75, 76, 77, 79, 82, 83, 84, 85, 86, 89, 91, 96, 98, 99, 100])] },
    { lv: 1, txt: "Schreibe die Zeile.", cols: 1, items: [HTR(71, 1, 10, [71]), HTR(91, 1, 10, [91, 100])] },
    { lv: 2, txt: "Schreibe die Spalte.", cols: 2, items: [{ reihe: ["54", "[64]", "[74]", "[84]", "[94]"], lab: "Spalte 54" }, { reihe: ["[59]", "[69]", "[79]", "[89]", "99"], lab: "Spalte 99" }] },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(72, 2, 3, 1, 1), HTX(47), HTA(56, 3, 2, 1, 1)] },
   ], more: "aus" },
 /* S. 7 */
 { t: "Nachbarn: rechts und links", foot: "Achtung bei Zehnerzahlen: Der Nachbar steht dann in der nächsten oder vorigen Zeile.",
   tip: { l: ["Rechts daneben steht 1 mehr."], tab: HTR(33, 1, 3, [33, 34, 35]), r: ["Links daneben steht 1 weniger."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Nachbarn links und rechts.", cols: 3, items: [26, 47, 58, 72, 15, 83, 64, 39, 91].map(n => HTA(n, 1, 3, 0, 1)) },
    { lv: 2, txt: "", cols: 2, items: [["Rechts neben 49 steht", 50], ["Links neben 61 steht", 60], ["Rechts neben 80 steht", 81], ["Links neben 71 steht", 70]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 2, txt: "Längere Stücke", cols: 2, items: [44, 77, 23, 86].map(n => HTA(n, 1, 5, 0, 2)) },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(25, 3, 2, 1, 1), HTA(14, 2, 3, 1, 1), HTX(13)] },
   ], more: "nachbar" },
 /* S. 8 */
 { t: "Nachbarn: oben und unten",
   tip: { l: ["Darunter steht 10 mehr."], tab: HTR(24, 3, 1, [24, 34, 44]), r: ["Darüber steht 10 weniger."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen darüber und darunter.", cols: 8, items: [25, 46, 37, 58, 63, 74, 82, 19].map(n => HTA(n, 3, 1, 1, 0)) },
    { lv: 2, txt: "", cols: 2, items: [["Unter 56 steht", 66], ["Über 42 steht", 32], ["Unter 90 steht", 100], ["Über 17 steht", 7]].map(([t, v]) => ({ e: [`${t} [${v}]`], small: true })) },
    { lv: 2, txt: "Längere Stücke", cols: 6, items: [3, 25, 41, 18, 52, 9].map(n => HTR(n, 5, 1, [n])) },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(77, 3, 2, 1, 1), HTA(57, 2, 3, 1, 1), HTX(63)] },
   ], more: "nachbar" },
 /* S. 9 */
 { t: "Alle Nachbarn",
   tip: { l: ["Die Zahl in der Mitte hat 4 Nachbarn."], tab: HTX(45, [35, 44, 45, 46, 55]) },
   tasks: [
    { lv: 1, txt: "Trage alle Nachbarn ein.", cols: 3, items: [24, 57, 36, 68, 43, 75].map(n => HTX(n)) },
    { lv: 2, txt: "", tables: [{ head: ["darüber", "links", "Zahl", "rechts", "darunter"], ex: [0], rows: [34, 57, 72, 88].map(n => [`[${n - 10}]`, `[${n - 1}]`, String(n), `[${n + 1}]`, `[${n + 10}]`]) }] },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(87, 3, 2, 1, 1), HTA(23, 3, 2, 1, 1), HTA(25, 2, 3, 1, 1)] },
   ], more: "kreuz" },
 /* S. 10 */
 { t: "Ausschnitte",
   tasks: [
    { lv: 1, txt: "Trage die fehlenden Zahlen ein. Die erste Zahl hilft dir.", cols: 3, items: [12, 34, 56, 23, 45, 67].map(n => HTA(n, 2, 3, 0, 0)) },
    { lv: 2, txt: "Hier ist die bekannte Zahl an einer anderen Stelle.", cols: 3, items: [36, 58, 74].map(n => HTA(n, 2, 3, 1, 2)) },
    { lv: 2, txt: "", cols: 3, items: [42, 65, 87].map(n => HTA(n, 2, 3, 1, 0)) },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(36, 3, 2, 1, 1), HTA(19, 3, 2, 1, 1), HTA(24, 2, 3, 1, 1)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(62, 63), ZW(3, 13)] },
   ], more: "aus" },
 /* S. 11 */
 { t: "Ausschnitte", foot: "Aufgabe 2 ist ein freiwilliges Zusatzangebot.",
   tasks: [
    { lv: 2, txt: "Die Zahl steht in der Mitte.", cols: 3, items: [25, 47, 63, 82, 36, 54].map(n => HTA(n, 3, 3, 1, 1)) },
    { lv: 3, txt: "Für Profis: Hier ist es schwieriger.", cols: 2, items: [HTC(34, [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]], [34]), HTC(35, [[0, 0], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], [57])] },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTA(13, 3, 2, 1, 1), HTA(15, 2, 3, 1, 1), HTA(73, 2, 3, 1, 1)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(60, 61), ZW(2, 12)] },
   ], more: "aus" },
 /* S. 12 */
 { t: "Wege auf der Hundertertafel", foot: "Mit der Hundertertafel und einem Spielstein nachgehen (Knopf „Tafel“).",
   merk: "→ 1 weiter   ← 1 zurück   ↓ 10 weiter   ↑ 10 zurück",
   tasks: [
    { lv: 1, mat: true, txt: "Gehe einen Schritt.", cols: 2, items: [[34, "→"], [34, "↓"], [57, "←"], [57, "↑"], [72, "↓"], [49, "→"], [81, "↑"], [60, "←"]].map(([n, a]) => W(n, a)) },
    { lv: 1, txt: "Gehe zwei Schritte.", cols: 2, items: [[23, "→→"], [45, "↓↓"], [68, "↑↑"], [36, "→↓"], [52, "←↑"], [71, "↓→"]].map(([n, a]) => W(n, a)) },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTX(65), HTA(39, 2, 3, 1, 1), HTA(86, 2, 3, 1, 1)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(37, 38), ZW(3, 13)] },
   ], more: "weg" },
 /* S. 13 */
 { t: "Wege auf der Hundertertafel",
   tasks: [
    { lv: 2, mat: true, txt: "Gehe drei Schritte.", cols: 2, items: [[34, "→→↓"], [56, "↓↓←"], [18, "↓↓↓"], [72, "↑→→"], [45, "→↓→"], [93, "↑↑←"]].map(([n, a]) => W(n, a)) },
    { lv: 3, txt: "Für Profis: Finde einen Weg von 23 nach 45. Tippe die Pfeile.", cols: 1, items: [{ weg: WEGL(23, 45), lab: "Weg von 23 nach 45" }] },
    { lv: 2, txt: "Denke dir einen Weg aus. Starte bei 55. Wo kommst du an? (Mit einem Partner: Er geht deinen Weg auf der Tafel nach.)", cols: 1, items: [{ weg: { from: 55, free: true, mode: "show" } }] },
    { lv: 2, txt: "Gehe vier Schritte.", cols: 2, items: [[22, "→→↓↓"], [67, "↑↑←←"], [41, "↓→↓→"], [88, "←↑←↑"]].map(([n, a]) => W(n, a)) },
    { lv: 1, txt: "Trage die fehlenden Zahlen ein.", cols: 3, items: [HTX(26), HTA(87, 2, 3, 1, 1), HTA(36, 2, 3, 1, 1)] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [ZW(25, 26), ZW(6, 16)] },
   ], more: "weg" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [HTR(41, 1, 10, [41, 43, 46, 50])] },
    { lv: 1, txt: "", cols: 2, items: [HTX(56), HTA(24, 2, 3, 0, 0)] },
    { lv: 2, txt: "", cols: 2, items: [W(37, "→↓"), W(62, "↑↑")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne den Aufbau der Hundertertafel.", "Ich finde die Nachbarn: rechts, links, darüber, darunter.", "Ich ergänze Ausschnitte.", "Ich gehe Wege auf der Hundertertafel."] },
   ] },
];

/* Zufällige Ausschnitte, die nicht über den Rand der Tafel gehen */
const okHT = (c, rows, cols, ar, ac) => { const n0 = c - 10 * ar - ac; return n0 >= 1 && (n0 - 1) % 10 + cols <= 10 && n0 + 10 * (rows - 1) + cols - 1 <= 100; };
function rndHT(rows, cols, ar, ac) { let c; do c = rnd(1, 100); while (!okHT(c, rows, cols, ar, ac)); return HTA(c, rows, cols, ar, ac); }
const MORE = {
  zeile: { cols: 1, n: 2, gen: () => { const z = 10 * rnd(0, 8) + 1; const g = [z, z + 10 * rnd(0, 1) + rnd(1, 9)]; return HTR(z, 2, 10, [...new Set([z, z + 9, ...g])]); } },
  spalte: { cols: 6, gen: () => { const n = rnd(1, 10); return HTR(n, 6, 1, [n]); } },
  aus: { cols: 3, gen: () => pick([() => rndHT(2, 3, 1, 1), () => rndHT(3, 2, 1, 1), () => rndHT(2, 3, 0, 0), () => { let c; do c = rnd(12, 89); while (c % 10 < 2 || c % 10 === 0); return HTX(c); }])() },
  nachbar: { cols: 3, gen: () => Math.random() < .5 ? rndHT(1, 3, 0, 1) : rndHT(3, 1, 1, 0) },
  kreuz: { cols: 3, gen: () => { let c; do c = rnd(12, 89); while (c % 10 < 2); return HTX(c); } },
  weg: { cols: 2, gen: () => { for (;;) { const n = rnd(1, 100), a = Array.from({ length: rnd(2, 4) }, () => pick(["→", "←", "↓", "↑"])).join(""); let x = n, ok = true; for (const c of a) { x += ARW[c]; if (x < 1 || x > 100) ok = false; } if (ok) return W(n, a); } } },
};
