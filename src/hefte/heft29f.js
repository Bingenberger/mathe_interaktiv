/* Heft 29 F · Aufteilen und Verteilen (Förderheft, lila Eule)
   Quelle: Mathe2_Heft29F_Aufteilen_und_Verteilen.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft29f", nr: "29 F", version: 1,
  title: "Aufteilen und Verteilen",
  sub: "Gerecht verteilen, aufteilen und Geteiltaufgaben mit der Malaufgabe lösen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Welche Zahl mal … ergibt …? Die Malaufgabe hilft.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Gerecht verteilen auf 2 → auf mehr Teller (reihum: einer für jeden) → aufteilen in 2er → aufteilen in andere Gruppen → Geteiltaufgabe am Punktefeld mit der Malaufgabe begründen → durch 2 (halbieren), 10 (Zehner) und 5 → alle Reihen über die Umkehraufgabe."],
    ["Material", "Beide Grundvorstellungen (Verteilen und Aufteilen) sollten mit echten Dingen gehandelt werden, bevor am Bildschirm gelegt wird."],
    ["Typische Hürden", "Beim Verteilen bleiben Teller ungleich: reihum verteilen und am Ende vergleichen lassen. · Beim Aufteilen wird die Gruppengröße als Ergebnis notiert (12 : 3 = 3): fragen „Wie viele Tüten?“. · Geteilt und minus werden verwechselt: Sprachmuster „wie oft passt … in …“ nutzen."],
    ["Interaktive Umsetzung", "Verteilen: mit ＋ unter jedem Teller einen Keks auflegen. Aufteilen: Dinge nacheinander antippen; eine volle Gruppe wird automatisch eingekreist."],
  ],
};
const KEKS = "🍪", APFEL = "🍎", STERN = "⭐", EI = "🥚", BALL = "🔵", BLUME = "🌸";
let SEED = 2900;
const VERT = (n, t, satz) => ({ html: `<span style="font-size:18px">${n} Kekse auf ${t} Teller.</span>`, grp: GRPL("teller", KEKS, Array(t).fill(n / t)), e: [satz ? `Auf jedem Teller sind [${n / t}] Kekse.` : `${n} : ${t} = [${n / t}]`], lab: `${n} auf ${t} Teller` });
const AUFT = (n, k, it, mitText) => ({ html: mitText ? `<span style="font-size:17px">Immer ${k} zusammen.</span>` : "", bnd: BND(n, SEED++, k, it), e: mitText ? [`${n} : ${k} = [${n / k}]`] : [`Es sind [${n / k}] Tüten.`, `${n} : 2 = [${n / k}]`], lab: `${n} : ${k}` });
const GT = l => l.map(([a, b]) => ({ e: [`${a} : ${b} = [${a / b}]`] }));
const DENN = (a, b, ex) => ({ e: [ex ? `${a} : ${b} = ${a / b}, denn ${a / b} · ${b} = ${a}` : `${a} : ${b} = [${a / b}], denn [${a / b}] · ${b} = ${a}`], ex, small: true });
const REIHEN = (r, c, ex) => ({ arr: ARR(r, c), e: [ex ? `${r} Reihen mit je ${c} Punkten` : `[${r}] Reihen mit je ${c} Punkten`, ...DENN(r * c, c, ex).e], ex, small: true, lab: `${r * c} : ${c}` });
const VB = (a, opts, ok) => ({ choice: { q: `${a}  gehört zu`, opts, ok, hint: "Welche Malaufgabe hat dasselbe Ergebnis?" } });

const PAGES = [
 /* S. 2 */
 { t: "Gerecht verteilen", foot: "Mit echten Gegenständen oder Plättchen verteilen: einer für dich, einer für mich …",
   tip: { l: ["6 Kekse für 2 Kinder.", "Jedes Kind bekommt gleich viele."], vis: { grp: GRP("teller", KEKS, [3, 3]) }, r: ["Jeder bekommt 3. Das ist gerecht."] },
   tasks: [
    { lv: 1, txt: "Verteile gerecht: Tippe ＋ immer abwechselnd.", cols: 2, items: [8, 10, 4, 12].map(n => VERT(n, 2, true)) },
    { lv: 1, mat: true, txt: "Verteile mit Plättchen: 14 Plättchen auf 2 Kinder.", cols: 1, items: [{ e: ["Jedes Kind bekommt [7] Plättchen."] }] },
    { lv: 1, txt: "Gerecht oder nicht? Tippe an.", cols: 2, items: [[4, 4], [3, 5]].map(n => ({ grp: GRP("teller", KEKS, n), choice: { q: "", opts: ["gerecht", "nicht gerecht"], ok: n[0] === n[1] ? 0 : 1 } })) },
   ], more: "vert" },
 /* S. 3 */
 { t: "Verteilen",
   tip: { l: ["Ich lege immer einen Keks auf jeden Teller.", "Dann wieder von vorn."], vis: { grp: GRP("teller", KEKS, [3, 3, 3]) } },
   merk: "12 : 3 = 4 sprichst du: 12 geteilt durch 3 ist 4.",
   tasks: [
    { lv: 1, txt: "Verteile gerecht. Rechne.", cols: 2, items: [[9, 3], [8, 4], [15, 5], [12, 3]].map(([n, t]) => VERT(n, t)) },
    { lv: 1, txt: "Lege mit Plättchen und rechne.", cols: 3, items: GT([[6, 3], [10, 5], [8, 4]]) },
   ], more: "vert" },
 /* S. 4 */
 { t: "Aufteilen",
   tip: { l: ["Immer 2 Äpfel in eine Tüte.", "Ich kreise immer 2 ein."], vis: { bnd: BND(8, 2950, 2, APFEL) }, eq: "8 : 2 = 4", r: ["Es sind 4 Tüten."] },
   tasks: [
    { lv: 1, txt: "Kreise immer 2 ein: Tippe 2 Äpfel nacheinander an.", cols: 1, items: [6, 10, 12, 16].map(n => AUFT(n, 2, APFEL)) },
    { lv: 1, txt: "Lege mit Plättchen: immer 2 zusammen.", cols: 3, items: GT([[8, 2], [14, 2], [18, 2]]) },
    { lv: 1, txt: "Wie viele Paare sind es?", cols: 2, items: [10, 16].map(n => ({ e: [`${n} Schuhe sind [${n / 2}] Paare.`] })) },
    { lv: 1, txt: "", cols: 2, items: GT([[12, 2], [20, 2]]) },
   ], more: "auft" },
 /* S. 5 */
 { t: "Aufteilen",
   tasks: [
    { lv: 1, txt: "Kreise ein. Rechne.", cols: 1, items: [[12, 3, KEKS], [15, 5, STERN], [16, 4, EI], [20, 10, BALL], [18, 3, APFEL], [20, 4, BLUME]].map(([n, k, it]) => AUFT(n, k, it, true)) },
    { lv: 1, txt: "Wie viele Tüten?", cols: 1, items: [[15, 3], [20, 5]].map(([n, k]) => ({ e: [`${n} Äpfel, immer ${k} in eine Tüte: [${n}] : [${k}] = [${n / k}]`], small: true })) },
    { lv: 1, txt: "", cols: 2, items: GT([[12, 4], [30, 10]]) },
   ], more: "auft" },
 /* S. 6 */
 { t: "Geteilt und mal",
   tip: { l: ["12 Punkte. Immer 3 in einer Reihe.", "Wie viele Reihen?"], vis: { arr: ARR(4, 3) }, eq: "12 : 3 = 4", r: ["4 Reihen. Denn 4 · 3 = 12."] },
   tasks: [
    { lv: 1, txt: "Wie viele Reihen? Schreibe geteilt und mal.", cols: 2, items: [[4, 3], [5, 2], [3, 5], [5, 4], [3, 6], [2, 7]].map(([r, c], i) => REIHEN(r, c, i === 0)) },
    { lv: 2, txt: "Wie viele Reihen? Rechne.", cols: 1, items: [[16, 4], [30, 10], [21, 3]].map(([a, b]) => DENN(a, b)) },
   ], more: "denn" },
 /* S. 7 */
 { t: "Geteilt durch 2 und 10",
   tip: { l: ["Geteilt durch 2 heißt: halbieren.", "Geteilt durch 10: Wie viele Zehner?"], eq: "14 : 2 = 7<br>60 : 10 = 6" },
   tasks: [
    { lv: 1, txt: "Halbiere.", cols: 3, items: [8, 12, 18, 6, 16, 20].map((n, i) => DENN(n, 2, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: GT([[30, 10], [70, 10], [50, 10], [90, 10], [20, 10], [100, 10]]) },
    { lv: 1, mat: true, txt: "Lege mit Zehnerstreifen.", cols: 2, items: [4, 8].map(n => ({ str: STR(n), e: [`In ${10 * n} sind [${n}] Zehner. ${10 * n} : 10 = [${n}]`], small: true })) },
    { lv: 2, txt: "Geteilt-Tabelle", tables: [{ head: [":", "2", "10"], ex: [], rows: [["20", "10", "[2]"], ["40", "[20]", "[4]"]] }] },
    { lv: 1, txt: "Halbiere.", cols: 2, items: [14, 18].map(n => ({ e: [`Die Hälfte von ${n} ist [${n / 2}].`], small: true })) },
   ], more: "zwei" },
 /* S. 8 */
 { t: "Geteilt durch 5",
   tip: { l: ["Wie oft passt die 5 in 35?", "5 · 7 = 35"], vis: { arr: ARR(7, 5) }, eq: "35 : 5 = 7" },
   tasks: [
    { lv: 1, txt: "Die 5er-Reihe hilft.", cols: 2, items: [20, 15, 45, 30, 40, 25].map((n, i) => DENN(n, 5, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: GT([[10, 5], [50, 5], [35, 5], [5, 5], [30, 5], [45, 5]]) },
    { lv: 1, txt: "Zähle in 5er-Schritten. Wie oft passt die 5?", cols: 1, items: [{ reihe: range(1, 10).map(i => [1, 2, 5, 10].includes(i) ? String(5 * i) : `[${5 * i}]`), lab: "5er-Schritte" }] },
    { lv: 2, txt: "Wie viele 5-Cent-Münzen sind es?", cols: 3, items: [20, 35, 50].map(n => ({ e: [`${n} Cent: [${n / 5}] Münzen`], small: true })) },
    { lv: 1, txt: "", cols: 2, items: [35, 50].map(n => DENN(n, 5)) },
   ], more: "fuenf" },
 /* S. 9 */
 { t: "Geteilt mit allen Reihen",
   merk: "Suche die passende Malaufgabe. Frage: Welche Zahl mal … ergibt …?",
   tasks: [
    { lv: 2, txt: "", cols: 2, items: [[12, 4], [21, 3], [24, 6], [32, 8], [28, 7], [27, 9], [16, 4], [36, 6]].map(([a, b], i) => DENN(a, b, i === 0)) },
    { lv: 2, txt: "Verbinde die Geteiltaufgabe mit der passenden Malaufgabe.", cols: 1, items: [["24 : 4", 1], ["18 : 3", 3], ["35 : 7", 0], ["16 : 8", 2]].map(([a, ok]) => VB(a, ["5 · 7", "6 · 4", "2 · 8", "6 · 3"], ok)) },
    { lv: 2, txt: "Welche Malaufgabe hilft bei 32 : 4? Tippe an.", cols: 1, items: [{ choice: { q: "", opts: ["8 · 4 = 32", "4 · 4 = 16", "3 · 4 = 12"], ok: 0 } }] },
    { lv: 1, txt: "", cols: 2, items: GT([[18, 3], [24, 6], [14, 7], [40, 8]]) },
    { lv: 2, txt: "", cols: 2, items: GT([[21, 3], [36, 4]]) },
   ], more: "alle" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [AUFT(12, 3, KEKS, true), AUFT(10, 2, APFEL, true)] },
    { lv: 1, txt: "", cols: 2, items: GT([[14, 2], [40, 10], [25, 5], [18, 2]]) },
    { lv: 2, txt: "", cols: 1, items: [[24, 4], [21, 7]].map(([a, b]) => DENN(a, b)) },
    { lv: 1, txt: "Verteile gerecht auf 3 Teller.", cols: 1, items: [VERT(9, 3)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann gerecht verteilen.", "Ich kann aufteilen: immer gleich viele.", "Ich löse Geteiltaufgaben mit der Malaufgabe."] },
   ] },
];

const MORE = {
  vert: { cols: 2, n: 2, gen: () => { const t = rnd(2, 5), k = rnd(1, 4); return VERT(t * k, t); } },
  auft: { cols: 1, n: 1, gen: () => { const k = pick([2, 3, 4, 5]), t = rnd(2, 5); return AUFT(k * t, k, pick([APFEL, KEKS, STERN]), true); } },
  denn: { cols: 2, n: 4, gen: () => REIHEN(rnd(2, 6), rnd(2, 7)) },
  zwei: { cols: 3, gen: () => { const b = pick([2, 10]); return DENN(b * rnd(1, 10), b); } },
  fuenf: { cols: 2, gen: () => DENN(5 * rnd(1, 10), 5) },
  alle: { cols: 2, gen: () => { const b = rnd(2, 10); return DENN(b * rnd(1, 10), b); } },
};
