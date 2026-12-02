/* Klasse 4 · Heft 18 F · Schriftlich dividieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft18F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   SD(a, b): Gitter wie im Heft – Kopfzeile Zahl : b = Quotient, darunter je Schritt „− Produkt“ und „Rest mit geholter Ziffer“ (jede Ziffer ein Feld) */
const HEFT = {
  id: "k4heft18f", nr: "18 F", klasse: 4, version: 1,
  title: "Schriftlich dividieren",
  sub: "Rest weitergeben, Stelle für Stelle, erste Ziffer zu klein, Überschlag, Probe, Nullen · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: teilen – malnehmen – abziehen – die nächste Ziffer holen. Dann wieder von vorn.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Rest in die nächste Stelle tauschen → Stelle für Stelle ohne Rest → mit Rest weitergeben (dreistellig) → Tausender → erste Ziffer zu klein → Überschlag → Probe → Nullen im Dividenden und im Quotienten → gemischte Übung."],
    ["Typische Hürden", "Der Ablauf „teilen – malnehmen – abziehen – runterholen“ ist lang. Die Hilfen im Gitter zeigen, wo die Zahlen stehen. · Die häufigsten Fehler: Die Null im Quotienten fehlt, oder es wird mit der zu kleinen ersten Ziffer begonnen (Ergebnis zu groß). Überschlag und Probe decken beides auf."],
    ["Interaktive Umsetzung", "Die schriftliche Division steht in einem Stellen-Gitter: Das Gitter gibt vor, wo jede Ziffer hinkommt (die „Hilfen“ des Papierhefts). Jede Ziffer der Produkte und Reste ist ein eigenes Feld, der Quotient steht in der Kopfzeile. Beim Überschlag und bei der Probe wird die passende Antwort angetippt."],
  ],
};
const PL = ["E", "Z", "H", "T", "ZT"];
const G = fmtN;
/** schriftlich dividieren im Gitter */
const SD = (a, b) => { const d = String(a).split("").map(Number), C = d.length, Q = Math.floor(a / b), R = a % b;
  const row = () => Array(C + 1).fill("");
  const put = (r, n, end, w, minus) => { const s = String(n).padStart(w, "0"); for (let k = 0; k < s.length; k++) { const c = end - s.length + 1 + k; if (c >= 0) r[c] = `${minus && k === 0 ? "−" : ""}[${s[k]}]`; } };
  const rows = [[...d.map(String), `: ${b} = [${Q}]${R ? ` R [${R}]` : ""}`]];
  let i = 0, cur = d[0]; while (cur < b && i < C - 1) { i++; cur = cur * 10 + d[i]; }
  for (;;) { const p = Math.floor(cur / b) * b, r1 = row(); put(r1, p, i, 1, true); rows.push(r1);
    const rem = cur - p; i++;
    if (i >= C) { const rl = row(); put(rl, rem, C - 1, 1); rows.push(rl); break; }
    cur = rem * 10 + d[i]; const r2 = row(); put(r2, cur, i, 2); rows.push(r2); }
  return { head: [...PL.slice(0, C).reverse(), ""], ex: [], rows }; };
const T = list => list.map(([a, b]) => SD(a, b));
const DV = (a, b) => `${G(a)} : ${b} = [${G(a / b)}]`;
const L = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const DR = (a, b) => ({ e: [`${a} : ${b} = [${Math.floor(a / b)}] R [${a % b}]`] });
const TAU = (n, hi, lo) => { const S = { T: "H", H: "Z", Z: "E" }; return { e: [`Rest ${Math.floor(n / 10)} ${hi} und ${n % 10} ${S[hi]} = [${n}] ${S[hi]}`] }; };
const UEW = (a, b, opts, ok) => ({ html: `<b style="font-size:19px">${a} : ${b}</b>`, choice: { q: "", opts: opts.map(x => `Ü: ${x} : ${b}`), ok }, lab: `Überschlag ${a} : ${b}` });
const UE = (z, b) => ({ e: [`Ü: ${z} : ${b} = [${G(z / b)}]`] });
const PROBE = (a, b, Q) => ({ e: [`P: [${Q}] · ${b} = [${Q * b}]`], lab: `Probe ${a} : ${b}` });
const PRF = (a, b, Q) => ({ e: [`${a} : ${b} = ${Q}`, `P: ${Q} · ${b} = [${Q * b}]`], choice: { q: "Stimmt der Quotient?", opts: ["richtig", "falsch"], ok: Q * b === a ? 0 : 1 }, small: true, lab: `Probe ${a} : ${b} = ${Q}` });

const PAGES = [
 /* S. 2 */
 { t: "Den Rest weitergeben",
   tip: { l: ["Bleibt ein Rest, tausche ich ihn in die nächste Stelle: 2 H = 20 Z.", "Dazu kommen die Zehner der Zahl."], eq: "Rest 2 H und 8 Z = 28 Z" },
   tasks: [
    { lv: 1, txt: "Tausche den Rest.", cols: 2, items: [[15, "H"], [32, "Z"], [46, "Z"], [10, "T"], [24, "T"], [30, "H"], [51, "Z"]].map(([n, u]) => TAU(n, u)) },
    { lv: 1, txt: "Dividiere mit Rest.", cols: 3, items: [[7, 5], [9, 4], [8, 3], [13, 6], [29, 5], [17, 3]].map(([a, b]) => DR(a, b)) },
    { lv: 2, txt: "", cols: 3, items: [[41, 8], [65, 7], [21, 4], [18, 5], [64, 9], [28, 3], [34, 5], [57, 6], [38, 4]].map(([a, b]) => DR(a, b)) },
    { lv: 2, txt: "Tausche den Rest.", cols: 2, items: [[16, "H"], [23, "Z"], [34, "T"], [42, "Z"]].map(([n, u]) => TAU(n, u)) },
   ], more: "dr" },
 /* S. 3 */
 { t: "Stelle für Stelle teilen",
   tip: { l: ["Ich teile jede Stelle einzeln. Ich beginne links.", "6 H : 2 = 3 H, 4 Z : 2 = 2 Z, 8 E : 2 = 4 E"], eq: "648 : 2 = 324" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich. Das Gitter zeigt, wo die Ziffern hinkommen.", tables: T([[648, 2], [936, 3], [484, 4], [842, 2]]) },
    { lv: 2, txt: "", tables: T([[669, 3], [886, 2], [363, 3], [993, 3]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[2100, 7], [6300, 7], [1800, 6]]) },
   ], more: "ohne" },
 /* S. 4 */
 { t: "Mit Rest weitergeben",
   tip: { l: ["7 H : 5 = 1 H Rest 2 H.", "28 Z : 5 = 5 Z Rest 3 Z. 35 E : 5 = 7 E."], eq: "785 : 5 = 157" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[785, 5], [665, 5], [635, 5], [865, 5]]) },
    { lv: 2, txt: "", tables: T([[612, 4], [655, 5], [556, 4], [381, 3]]) },
   ], more: "mit" },
 /* S. 5 */
 { t: "Dreistellig üben",
   tip: { l: ["Ich teile, ich multipliziere zurück, ich ziehe ab,", "ich hole die nächste Ziffer."] },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[544, 4], [612, 4], [676, 4], [578, 2]]) },
    { lv: 2, txt: "", tables: T([[531, 3], [564, 4], [452, 4], [636, 4], [486, 3], [596, 4]]) },
   ], more: "mit" },
 /* S. 6 */
 { t: "Mit Tausendern",
   tip: { l: ["Jetzt beginne ich mit den Tausendern:", "4 T : 3 = 1 T Rest 1 T."], eq: "4128 : 3 = 1376" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[4128, 3], [5272, 4], [8775, 5]]) },
    { lv: 2, txt: "", tables: T([[7344, 6], [6276, 3], [9165, 5]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[1500, 5], [900, 3], [5600, 8]]) },
   ], more: "taus" },
 /* S. 7 */
 { t: "Die erste Ziffer ist zu klein",
   tip: { l: ["4 ist kleiner als 5. Darum nehme ich die 3 H dazu:", "43 H : 5 = 8 H Rest 3 H."], eq: "4365 : 5 = 873" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[4365, 5], [1335, 3], [2655, 9]]) },
    { lv: 2, txt: "", tables: T([[4872, 7], [1544, 4], [2155, 5]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[600, 2], [3200, 8], [2100, 7], [1200, 6], [5600, 8], [7200, 9]]) },
   ], more: "klein" },
 /* S. 8 */
 { t: "Überschlagen",
   tip: { l: ["Ich suche eine Zahl in der Nähe, die ich leicht teilen kann."], eq: "2000 : 4 = 500 oder 1600 : 4 = 400" },
   tasks: [
    { lv: 1, txt: "Welcher Überschlag passt? Tippe an.", cols: 3, items: [UEW(2724, 4, [400, 2800], 1), UEW(1548, 4, [1600, 3600], 0), UEW(2356, 4, [3200, 2400], 1)] },
    { lv: 1, txt: "Rechne den Überschlag. Die Zahl ist schon da.", cols: 3, items: [[2400, 6], [3500, 7], [5000, 5], [6300, 9], [1600, 4], [7200, 8]].map(([z, b]) => UE(z, b)) },
    { lv: 2, txt: "", cols: 3, items: [[4900, 7], [3200, 4], [5400, 6], [8100, 9], [2700, 3], [6400, 8], [1800, 6], [2500, 5], [6300, 7]].map(([z, b]) => UE(z, b)) },
    { lv: 2, txt: "Überschlage zuerst. Dividiere dann schriftlich.", cols: 2, items: [UE(2400, 6), UE(5000, 5)], tables: T([[2412, 6], [4815, 5]]) },
   ], more: "ue" },
 /* S. 9 */
 { t: "Die Probe",
   tip: { l: ["Als Probe multipliziere ich: Quotient · Divisor.", "565 · 3 = 1695. Es stimmt."], eq: "1695 : 3 = 565" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich. Mache die Probe (P).", tables: T([[1695, 3], [1544, 4]]), cols: 2, items: [PROBE(1695, 3, 565), PROBE(1544, 4, 386)] },
    { lv: 2, txt: "", tables: T([[2155, 5], [3678, 6]]), cols: 2, items: [PROBE(2155, 5, 431), PROBE(3678, 6, 613)] },
    { lv: 2, txt: "Ein Quotient ist falsch. Finde ihn mit der Probe.", cols: 3, items: [PRF(6496, 8, 812), PRF(3948, 7, 532), PRF(1116, 9, 124)] },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[2000, 4], [7200, 8], [4200, 6]]) },
   ], more: "probe" },
 /* S. 10 */
 { t: "Nullen teilen",
   tip: { l: ["Die Null muss ich auch teilen:", "0 : 7 = 0."], eq: "2450 : 7 = 350" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[2450, 7], [1440, 3], [4150, 5]]) },
    { lv: 2, txt: "", tables: T([[3120, 8], [1380, 6], [2160, 4]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[4500, 9], [2000, 5], [4000, 8], [800, 4], [3500, 5], [1500, 5]]) },
   ], more: "null" },
 /* S. 11 */
 { t: "Null im Quotienten",
   tip: { l: ["2 H : 5 = 0 H Rest 2 H.", "Die 0 schreibe ich ins Ergebnis!"], eq: "5285 : 5 = 1057" },
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[5285, 5], [5115, 5], [3132, 3]]) },
    { lv: 2, txt: "", tables: T([[2126, 2], [4248, 4], [8088, 8]]) },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[2400, 4], [2000, 4], [4800, 8]]) },
   ], more: "nullq" },
 /* S. 12 */
 { t: "Üben",
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[556, 4], [663, 3], [398, 2]]) },
    { lv: 2, txt: "", tables: T([[6576, 4], [3446, 2], [6355, 5]]) },
    { lv: 2, txt: "Mache die Probe.", tables: T([[3577, 7], [1590, 5]]), cols: 2, items: [PROBE(3577, 7, 511), PROBE(1590, 5, 318)] },
    { lv: 2, txt: "Rechne im Kopf.", cols: 3, items: L([[1800, 9], [2500, 5], [1000, 5]]) },
   ], more: "taus" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Dividiere schriftlich.", tables: T([[648, 2], [785, 5], [936, 3]]) },
    { lv: 2, txt: "", tables: T([[4128, 3], [4365, 5], [2450, 7], [5285, 5]]) },
    { lv: 1, txt: "Tausche den Rest.", cols: 2, items: [TAU(28, "H"), TAU(34, "Z")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich teile Stelle für Stelle.", "Ich gebe den Rest weiter.", "Ich mache die Probe."] },
   ] },
];

const MORE = {
  dr: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9); return DR(b * rnd(1, 9) + rnd(1, b - 1), b); } },
  ohne: { cols: 3, n: 3, gen: () => { const b = rnd(2, 3); return { e: [DV(b * (rnd(1, 3) * 100 + rnd(1, 3) * 10 + rnd(1, 3)), b)] }; } },
  mit: { cols: 3, n: 3, gen: () => { const b = rnd(3, 5); return { e: [DV(b * rnd(110, 199), b)] }; } },
  taus: { cols: 3, n: 3, gen: () => { const b = rnd(2, 6); return { e: [DV(b * rnd(1001, Math.floor(9999 / b)), b)] }; } },
  klein: { cols: 3, n: 3, gen: () => { const b = rnd(5, 9); return { e: [DV(b * rnd(150, Math.floor(999 * 1)) , b)] }; } },
  ue: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9); return UE(b * rnd(2, 9) * 100, b); } },
  probe: { cols: 3, n: 3, gen: () => { const b = rnd(2, 9), Q = rnd(101, 999); return PRF(Q * b, b, rnd(0, 1) ? Q : Q + 10); } },
  null: { cols: 3, n: 3, gen: () => { const b = rnd(3, 9); return { e: [DV(b * rnd(11, 99) * 10, b)] }; } },
  nullq: { cols: 3, n: 3, gen: () => { const b = rnd(2, 5); return { e: [DV(b * (1000 + rnd(1, 9) * 10 + rnd(1, 9)), b)] }; } },
};
