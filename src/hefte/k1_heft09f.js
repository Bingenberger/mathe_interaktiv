/* Klasse 1 · Heft 9 F · Subtrahieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft09F_Subtrahieren.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   XP(Ding, n, weg) Bild mit durchgestrichenen Dingen · XS(Ding, n, weg) selbst durchstreichen · XRS(n, weg) Rechenstreifen durchgestrichen */
const HEFT = {
  id: "k1heft09f", nr: "9 F", klasse: 1, version: 1,
  title: "Subtrahieren",
  sub: "Wegnehmen, Minusgeschichten, Rechenstreifen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Alle zählen – die durchgestrichenen zählen – die übrigen zählen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die das Minus-Zeichen noch nicht mit einer Handlung verbinden. Wegnehmen wird durch Durchstreichen sichtbar gemacht: Was weggeht, wird gestrichen; gezählt wird, was bleibt."],
    ["Aufbau", "Minusaufgabe zum Bild → Minusgeschichten (es gehen welche weg) → selbst durchstreichen → Rechenstreifen mit durchgestrichenen Plättchen → von hinten durchstreichen → Rechnen mit Hilfe des Streifens."],
    ["Typische Hürden", "Es wird die Anzahl der gestrichenen statt der übrigen eingetragen: drei Fragen stellen – wie viele sind es, wie viele gehen weg, wie viele bleiben? · Am Streifen wird vorne gestrichen und dann falsch gezählt: von hinten streichen. · Bei 3 − 3 fehlt die 0: leeren Streifen zeigen."],
    ["Interaktive Umsetzung", "Durchstreichen: die Dinge oder Plättchen antippen, die weggehen. Zahlen eintippen. „Welche Aufgabe passt?“: die passende Aufgabe antippen."],
  ],
};
const XPH = (x, n, k) => `<span class="xp" role="img" aria-label="${n} ${x}, ${k} durchgestrichen">${Array.from({ length: n }, (_, i) => `<span class="${i >= n - k ? "x" : ""}">${x}</span>`).join("")}</span>`;
const XP = (x, n, k) => ({ html: XPH(x, n, k), e: [`[${n}] − [${k}] = [${n - k}]`], lab: `${n} − ${k} im Bild` });
const XSI = (x, n, k) => ({ xs: XS(x, n, k), e: [`${n} − ${k} = [${n - k}]`], lab: `${n} − ${k} durchstreichen` });
const XRSH = (n, k) => `<span class="rbs" role="img" aria-label="${n} Plättchen, ${k} durchgestrichen">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n - k ? "b" : i < n ? "x" : ""}"></i>`).join("")}</span>`;
const XRS = (n, k, given) => ({ html: XRSH(n, k), e: [given ? `${n} − ${k} = [${n - k}]` : `[${n}] − [${k}] = [${n - k}]`], lab: `Streifen ${n} − ${k}` });
const FX = (n, k) => ({ f: FSTR(n, k, 1), e: [`${n} − ${k} = [${n - k}]`], lab: `${n} − ${k} durchstreichen` });
const RM = (n, k) => ({ e: [`${n} − ${k} = [${n - k}]`] });
const WAHL = (x, n, k, falsch) => { const r = `${n} − ${k} = ${n - k}`, f = `${n} − ${falsch} = ${n - falsch}`, ok = (n + k) % 2;
  return { html: XPH(x, n, k), choice: { q: "Welche Aufgabe passt?", opts: ok ? [f, r] : [r, f], ok }, lab: `Bild ${n} − ${k}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Subtrahieren – Bild und Aufgabe", foot: "Alle zählen, die durchgestrichenen zählen, die übrigen zählen.",
   tip: { l: ["5 Äpfel. 2 werden gegessen.", "Es bleiben 3."], vis: { html: XPH("🍎", 5, 2) }, eq: "5 − 2 = 3" },
   tasks: [
    { lv: 1, txt: "Welche Aufgabe passt? Tippe an.", cols: 1, items: [WAHL("🧁", 3, 1, 2), WAHL("🍐", 4, 2, 1), WAHL("⭐", 5, 1, 2)] },
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 3, items: [XP("🐱", 6, 2), XP("🐟", 2, 1), XP("🐱", 4, 3)] },
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 3, items: [XP("🧁", 4, 2), XP("❤️", 4, 2), XP("🌸", 2, 1)] },
   ], more: "xp" },
 /* S. 3 */
 { t: "Subtraktionsgeschichten", foot: "Erzählen: Wie viele sind es? Wie viele gehen weg? Wie viele bleiben? Dann die Minusaufgabe schreiben.",
   tip: { l: ["Erst sind es 6.", "2 gehen weg.", "Dann sind es 4."], vis: { html: XPH("🐟", 6, 2) } },
   tasks: [
    { lv: 1, txt: "Erzähle die Geschichte. Schreibe die Minusaufgabe.", cols: 2, items: [XP("🐟", 3, 1), XP("🚗", 4, 1), XP("🐑", 5, 2), XP("🐞", 4, 3)] },
    { lv: 1, txt: "Streiche durch. Rechne.", cols: 3, items: [XSI("🐑", 3, 2), XSI("❤️", 4, 3), XSI("🐑", 6, 3)] },
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 3, items: [XP("❤️", 5, 2), XP("🐟", 2, 1), XP("🐑", 5, 2)] },
   ], more: "xs" },
 /* S. 4 */
 { t: "Subtraktionsgeschichten", foot: "Die abzuziehende Zahl durchstreichen, dann die übrigen zählen.",
   tip: { l: ["Ich streiche weg,", "was weggeht."], vis: { html: XPH("🧁", 4, 1) } },
   tasks: [
    { lv: 1, txt: "Streiche durch. Rechne.", cols: 2, items: [XSI("🐱", 3, 2), XSI("🍎", 4, 1), XSI("⚽", 5, 3), XSI("⭐", 6, 2)] },
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 3, items: [XP("🧁", 4, 2), XP("🐑", 2, 1), XP("🧁", 3, 1)] },
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 3, items: [XP("⭐", 2, 1), XP("🍎", 2, 1), XP("⚽", 6, 3)] },
   ], more: "xs" },
 /* S. 5 */
 { t: "Subtrahieren mit dem Rechenstreifen", foot: "Alle Plättchen, die durchgestrichenen, die übrigen: Die Fünfermarke hilft.",
   tip: { l: ["7 Plättchen.", "4 streiche ich durch."], vis: { html: XRSH(7, 4) }, eq: "7 − 4 = 3" },
   tasks: [
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 2, items: [[3, 1], [4, 2], [5, 1], [5, 3], [6, 2], [4, 3]].map(([n, k]) => XRS(n, k)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(6, 3), XRS(2, 1, true)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(2, 1), XRS(3, 2)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(5, 1), XRS(4, 3)] },
   ], more: "xrs" },
 /* S. 6 */
 { t: "Subtrahieren mit dem Rechenstreifen", foot: "Von hinten durchstreichen. Bei Bedarf am Streifen legen.",
   tasks: [
    { lv: 1, mat: "zf", txt: "Streiche durch. Rechne.", cols: 2, items: [[4, 1], [5, 2], [3, 2], [6, 3], [5, 4], [4, 3]].map(([n, k]) => FX(n, k)) },
    { lv: 1, txt: "Rechne. Lege am Rechenstreifen.", cols: 2, items: [[3, 1], [5, 2], [4, 2], [6, 1]].map(([n, k]) => RM(n, k)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(3, 1), XRS(4, 2)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(2, 1, true), XRS(6, 3)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(4, 3, true), XRS(5, 2, true)] },
   ], more: "fx" },
 /* S. 7 */
 { t: "Subtrahieren mit dem Rechenstreifen", foot: "Von hinten durchstreichen. Die durchgestrichenen zählen.",
   tasks: [
    { lv: 1, txt: "Streiche die zweite Zahl durch. Rechne.", cols: 2, items: [[4, 2], [5, 1], [6, 3], [3, 1]].map(([n, k]) => FX(n, k)) },
    { lv: 2, txt: "Wie viele sind weggegangen?", cols: 2, items: [{ html: XPH("🐱", 4, 2), e: ["4 − [2] = 2"] }, { html: XPH("⭐", 5, 1), e: ["5 − [1] = 4"] }] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(2, 1, true), XRS(5, 4, true)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(3, 1), XRS(3, 2, true)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(3, 2, true), XRS(6, 1)] },
   ], more: "fx" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 2, items: [XP("🐑", 4, 1), XP("🍎", 3, 2)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [XRS(5, 3), XRS(6, 2, true)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [[4, 1], [3, 3], [5, 3], [6, 2]].map(([n, k]) => RM(n, k)) },
    { lv: 1, txt: "Streiche durch. Rechne.", cols: 2, items: [XSI("🐱", 4, 2), XSI("❤️", 5, 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Minusgeschichten erzählen und aufschreiben.", "Ich kann am Rechenstreifen subtrahieren.", "Ich kann Minusaufgaben rechnen."] },
   ] },
];
const DINGE = ["🍎", "🐟", "⭐", "🌸", "🐱", "🚗", "⚽", "🐑", "🧁", "❤️", "🐞"];
const pickD = () => DINGE[rnd(0, DINGE.length - 1)];
const NK = (max = 6) => { const n = rnd(2, max); return [n, rnd(1, n - 1)]; };
const MORE = {
  xp: { cols: 2, n: 2, gen: () => XP(pickD(), ...NK()) },
  xs: { cols: 2, n: 2, gen: () => XSI(pickD(), ...NK()) },
  xrs: { cols: 2, n: 2, gen: () => XRS(...NK(10)) },
  fx: { cols: 2, n: 2, gen: () => FX(...NK(10)) },
};
