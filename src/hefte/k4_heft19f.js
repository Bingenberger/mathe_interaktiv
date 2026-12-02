/* Klasse 4 · Heft 19 F · Schriftlich dividieren mit Rest und großen Zahlen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft19F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   SD(a, b) wie in 18 F, erweitert um Rest und zweistellige Divisoren (Zehnerzahlen) */
const HEFT = {
  id: "k4heft19f", nr: "19 F", klasse: 4, version: 1,
  title: "Dividieren mit Rest und großen Zahlen",
  sub: "Rest, Probe mit Rest, große Zahlen, durch Zehnerzahlen, Sachaufgaben · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Der Rest muss kleiner sein als die Zahl, durch die ich teile.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Rest bei dreistelligen Zahlen → Probe mit Rest (mal, dann plus) → vierstellig mit Rest → Sachaufgaben mit vorgegebener Rechnung → fünfstellige Zahlen mit Hilfen → durch Zehnerzahlen über Hilfsaufgaben → schriftlich durch Zehnerzahlen → Sachaufgaben → Übung."],
    ["Typische Hürden", "Der Rest ist größer als der Divisor: Dann wurde zu wenig geteilt. · Bei der Probe wird der Rest nicht addiert. · Bei Zehnerzahlen hilft die Hilfsaufgabe aus dem Einmaleins. Große Zahlen können mit dem Rechner kontrolliert werden."],
    ["Interaktive Umsetzung", "Die schriftliche Division steht in einem Stellen-Gitter, jede Ziffer der Produkte und Reste ist ein eigenes Feld. Quotient und Rest stehen in der Kopfzeile. Die Probe mit Rest ist in zwei Schritte geteilt: erst mal, dann plus den Rest."],
  ],
};
const PL = ["E", "Z", "H", "T", "ZT", "HT"];
const G = fmtN;
const SD = (a, b) => { const d = String(a).split("").map(Number), C = d.length, Q = Math.floor(a / b), R = a % b;
  const row = () => Array(C + 1).fill("");
  const put = (r, n, end, w, minus) => { const s = String(n).padStart(w, "0"); for (let k = 0; k < s.length; k++) { const c = end - s.length + 1 + k; if (c >= 0) r[c] = `${minus && k === 0 ? "−" : ""}[${s[k]}]`; } };
  const rows = [[...d.map(String), `: ${b} = [${Q}]${R ? ` R [${R}]` : ""}`]];
  let i = 0, cur = d[0]; while (cur < b && i < C - 1) { i++; cur = cur * 10 + d[i]; }
  for (;;) { const p = Math.floor(cur / b) * b, r1 = row(); put(r1, p, i, 1, true); rows.push(r1);
    const rem = cur - p; i++;
    if (i >= C) { const rl = row(); put(rl, rem, C - 1, 1); rows.push(rl); break; }
    cur = rem * 10 + d[i]; const r2 = row(); put(r2, cur, i, String(rem).length + 1); rows.push(r2); }
  return { head: [...PL.slice(0, C).reverse(), ""], ex: [], rows }; };
const T = list => list.map(([a, b]) => SD(a, b));
const DV = (a, b) => `${G(a)} : ${b} = [${G(a / b)}]`;
const L = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const q = (a, b) => Math.floor(a / b);
const PR = (a, b, show = false) => { const Q = q(a, b), R = a % b;
  return { e: [show ? `${a} : ${b} = ${Q} R ${R}` : `${a} : ${b} = [${Q}] R [${R}]`, `P: [${Q}] · ${b} + [${R}] = [${a}]`], small: true, lab: `Probe ${a} : ${b}`,
    gorder: show ? undefined : [[0, `Rechne ${a} : ${b}. Vergiss den Rest nicht.`], [1, "Probe: Quotient mal Divisor, dann plus den Rest."]] }; };
const HILF = (a, b) => ({ e: [`${a} : ${b} = [${a / b}] → ${a * 10} : ${b * 10} = [${a / b}]`] });
const TAB = `<table class="tabw"><tr><th>Kletterhalle</th><th>Erwachsene</th><th>Kinder</th></tr><tr><th>Einzelkarte</th><td>9 €</td><td>6 €</td></tr><tr><th>Jahreskarte</th><td>240 €</td><td>150 €</td></tr></table>`;
const SACH = (t, rech, erg, ant) => ({ html: `<div class="sbox">${t}</div>`, e: [`Rechnung: ${rech} = [${erg}]`, `Antwort: ${ant.replace("#", `[${erg}]`)}`], small: true, lab: t.replace(/<[^>]+>/g, "").slice(0, 60) });

const PAGES = [
 /* S. 2 */
 { t: "Es bleibt ein Rest",
   tip: { l: ["Am Ende bleibt etwas übrig.", "Der Rest muss kleiner sein als die Zahl, durch die ich teile."], eq: "758 : 3 = 252 R 2" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich. Das Gitter zeigt, wo die Ziffern hinkommen.", tables: T([[758, 3], [707, 3], [883, 4], [501, 4]]) },
    { lv: 2, txt: "", tables: T([[217, 2], [697, 3], [442, 3], [434, 4]]) },
   ], more: "rest" },
 /* S. 3 */
 { t: "Probe mit Rest",
   tip: { l: ["Bei der Probe addiere ich den Rest."], eq: "758 : 3 = 252 R 2<br>P: 252 · 3 + 2 = 758" },
   tasks: [
    { lv: 1, txt: "Rechne die Probe.", cols: 2, items: [[525, 8], [107, 5], [595, 6], [148, 3], [362, 6], [433, 8]].map(([a, b]) => PR(a, b, true)) },
    { lv: 2, txt: "Rechne und mache die Probe.", cols: 2, items: [[221, 8], [461, 8], [198, 7], [283, 7], [758, 9], [461, 5]].map(([a, b]) => PR(a, b)) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[1200, 3], [1600, 4], [2800, 4]]) },
   ], more: "probe" },
 /* S. 4 */
 { t: "Vierstellig mit Rest",
   tip: { l: ["Ich teile wie immer.", "Am Ende schreibe ich R und den Rest."], eq: "3548 : 3 = 1182 R 2" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[3548, 3], [8191, 5], [4430, 3]]) },
    { lv: 2, txt: "", tables: T([[3014, 3], [3103, 3], [4991, 4]]) },
   ], more: "rest4" },
 /* S. 5 */
 { t: "Sachaufgaben Kletterhalle",
   tip: { l: ["Kletterhalle Gipfelglück: Eintrittspreise"], eq: TAB },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [SACH(`${TAB}Am Montag hat die Halle durch Einzelkarten für Kinder 456 € eingenommen.<br><b>Wie viele Kinder waren klettern?</b>`, "456 € : 6 €", 76, "Es waren # Kinder klettern.")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("Am Dienstag hat die Halle durch Einzelkarten für Erwachsene 1953 € eingenommen.<br><b>Wie viele Erwachsene waren klettern?</b>", "1953 € : 9 €", 217, "Es waren # Erwachsene klettern."), SACH("Lina hat eine Jahreskarte für Kinder (150 €).<br><b>Wie oft muss Lina klettern, damit sich die Karte lohnt?</b>", "150 € : 6 €", 25, "Lina muss mindestens #-mal klettern.")] },
   ] },
 /* S. 6 */
 { t: "Große Zahlen",
   tip: { l: ["Bei großen Zahlen beginne ich bei den Zehntausendern.", "Stelle für Stelle."], eq: "69 314 : 2 = 34 657" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[69314, 2], [48642, 2]]) },
    { lv: 2, txt: "", tables: T([[96363, 3], [84488, 4]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[3000, 6], [1400, 2], [1200, 4], [2800, 7], [3600, 9], [2000, 4]]) },
   ], more: "gross" },
 /* S. 7 */
 { t: "Große Zahlen üben",
   tip: { l: ["1 ist kleiner als 4.", "Ich beginne mit 19 T : 4."], eq: "19 784 : 4 = 4946" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich. Kontrolliere mit dem Rechner.", tables: T([[19784, 4], [26925, 3]]) },
    { lv: 2, txt: "", tables: T([[57834, 7], [32275, 5], [45225, 5], [10326, 6]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[1800, 6], [1800, 3], [2100, 3]]) },
   ], more: "gross" },
 /* S. 8 */
 { t: "Durch Zehnerzahlen im Kopf",
   tip: { l: ["48 : 2 = 24.", "Dann ist auch 480 : 20 = 24."], eq: "48 : 2 = 24 → 480 : 20 = 24" },
   tasks: [
    { lv: 1, txt: "Nutze die Hilfsaufgabe.", cols: 2, items: [[63, 3], [84, 4], [72, 6], [56, 7], [45, 5], [96, 8], [81, 9]].map(([a, b]) => HILF(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[65, 5], [80, 5], [30, 2], [24, 2], [72, 4], [33, 3], [45, 3], [36, 2], [48, 3], [44, 4]].map(([a, b]) => HILF(a, b)) },
   ], more: "hilf" },
 /* S. 9 */
 { t: "Durch Zehnerzahlen schriftlich",
   tip: { l: ["4 ist kleiner als 20. Ich nehme die 8 Hunderter dazu:", "48 H : 20 = 2 H Rest 8 H."], eq: "4820 : 20 = 241" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[4820, 20], [6120, 20], [4640, 20], [7740, 30]]) },
    { lv: 2, txt: "", tables: T([[3960, 30], [8190, 30], [3900, 20], [5080, 20]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[3200, 40], [800, 20], [3500, 50]]) },
   ], more: "zehner" },
 /* S. 10 */
 { t: "Sachaufgaben Güterzug",
   tip: { l: ["Ein Güterzug bringt Waren in ein großes Lager am Hafen."] },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [SACH("In 9 Wagen sind zusammen 5841 Fässer. In jedem Wagen sind gleich viele.<br><b>Wie viele Fässer sind in einem Wagen?</b>", "5841 : 9", 649, "In einem Wagen sind # Fässer.")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("Der Zug hat 12 Wagen mit Kisten. In jedem Wagen sind 660 Kisten.<br><b>Wie viele Kisten sind es zusammen?</b> Multipliziere.", "12 · 660", 7920, "Es sind # Kisten."), SACH("Die 7920 Kisten kommen auf Lkw. Ein Lkw fasst 40 Kisten.<br><b>Wie viele Lkw-Fahrten braucht man?</b>", "7920 : 40", 198, "Man braucht # Lkw-Fahrten.")] },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[1200, 4], [8100, 9], [3600, 6], [600, 3], [4200, 7], [2400, 3]]) },
   ] },
 /* S. 11 */
 { t: "Üben",
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[303, 2], [235, 2]]) },
    { lv: 2, txt: "", tables: T([[4946, 3], [5032, 3], [7600, 40], [2860, 20]]) },
    { lv: 2, txt: "", tables: T([[40096, 4], [38361, 3]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[2400, 6], [2400, 8], [3600, 6]]) },
   ], more: "rest4" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[758, 3], [3548, 3]]) },
    { lv: 2, txt: "", tables: T([[48642, 2], [4820, 20]]) },
    { lv: 2, txt: "Rechne die Probe.", cols: 2, items: [PR(437, 5, true)] },
    { lv: 1, txt: "Nutze die Hilfsaufgabe.", cols: 2, items: [HILF(63, 3)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich dividiere mit Rest.", "Ich mache die Probe mit Rest.", "Ich dividiere große Zahlen und durch Zehnerzahlen."] },
   ] },
];

const rq = (b, lo, hi) => { const Q = rnd(lo, hi); return Q * b + rnd(1, b - 1); };
const MORE = {
  rest: { cols: 3, n: 3, gen: () => { const b = rnd(3, 6); const a = rq(b, 101, Math.floor(999 / b)); return { e: [`${a} : ${b} = [${q(a, b)}] R [${a % b}]`] }; } },
  probe: { cols: 2, n: 2, gen: () => { const b = rnd(3, 9); return PR(rq(b, 12, 99), b); } },
  rest4: { cols: 3, n: 3, gen: () => { const b = rnd(3, 6); const a = rq(b, 300, Math.floor(9000 / b)); return { e: [`${a} : ${b} = [${q(a, b)}] R [${a % b}]`] }; } },
  gross: { cols: 3, n: 3, gen: () => { const b = rnd(2, 6); return { e: [DV(b * rnd(2500, Math.floor(99999 / b)), b)] }; } },
  hilf: { cols: 2, n: 2, gen: () => { const b = rnd(2, 9); return HILF(b * rnd(2, 12), b); } },
  zehner: { cols: 3, n: 3, gen: () => { const b = rnd(2, 4) * 10; return { e: [DV(b * rnd(101, Math.floor(9000 / b)), b)] }; } },
};
