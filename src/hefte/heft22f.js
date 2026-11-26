/* Heft 22 F · Geteiltaufgaben und Halbieren (Förderheft, lila Eule)
   Quelle: Mathe2_Heft22F_Geteiltaufgaben_und_Halbieren.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft22f", nr: "22 F", version: 1,
  title: "Geteiltaufgaben und Halbieren",
  sub: "Verteilen, aufteilen und die Geteiltaufgabe schreiben · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Lege mit Plättchen und sprich „geteilt durch“.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Verteilen und dazu die Geteiltaufgabe aufschreiben (zuerst auf 2 und 3 Teller) → Halbieren als Verteilen auf 2 → Halbieren mit Hilfe des Verdoppelns → Aufteilen mit Geteiltaufgabe. Zu jedem Bild steht erst ein Satz, dann die Aufgabe."],
    ["Typische Hürden", "Das Zeichen „:“ wird mit „minus“ verwechselt: Sprechweise „geteilt durch“ immer mitsprechen. · Beim Halbieren wird 2 abgezogen (Hälfte von 8 = 6): auf zwei Teller verteilen lassen. · Zahlen über 10 erst halbieren, wenn das Verdoppeln bis 10 sicher ist."],
    ["Interaktive Umsetzung", "Verteilen: mit ＋ unter jedem Teller einen Keks auflegen. Aufteilen: Dinge nacheinander antippen; eine volle Gruppe wird automatisch eingekreist."],
  ],
};
const KEKS = "🍪", APFEL = "🍎", BREZEL = "🥨", EI = "🥚";
const NAME = { [KEKS]: "Kekse", [APFEL]: "Äpfel", [BREZEL]: "Brezeln", [EI]: "Eier" };
let SEED = 2200;
const GT = (a, b, ex) => ex ? `${a} : ${b} = ${a / b}` : `${a} : ${b} = [${a / b}]`;
const VERT = (n, t, it = KEKS, ex) => ({ html: `<span style="font-size:18px">${n} ${NAME[it]} · Verteile gerecht auf ${t} Teller.</span>`, grp: GRPL("teller", it, Array(t).fill(n / t)), e: [`[${n / t}] ${NAME[it]} auf jeden Teller.`, GT(n, t)], ex, lab: `${n} : ${t} verteilen` });
const HALB = (n, ex) => ({ html: `<span style="font-size:18px">${n} Kekse. Halbiere.</span>`, grp: GRPL("teller", KEKS, [n / 2, n / 2]), e: [`Die Hälfte von ${n} ist [${n / 2}].`, GT(n, 2)], ex, lab: `Hälfte von ${n}` });
const AUFT = (n, k, it = BREZEL, ex) => ({ html: `<span style="font-size:18px">${n} ${NAME[it]} · Immer ${k} in eine Tüte.</span>`, bnd: BND(n, SEED++, k, it), e: [`[${n / k}] Tüten`, `[${n}] : [${k}] = [${n / k}]`], ex, lab: `${n} : ${k} aufteilen` });
const GL = l => l.map(([a, b]) => ({ e: [GT(a, b)] }));
const HS = l => l.map(n => ({ e: [`Die Hälfte von ${n} ist [${n / 2}].`], small: true }));

const PAGES = [
 /* S. 2 */
 { t: "Geteiltaufgaben", foot: "Gegebenenfalls Material nutzen.",
   tip: { l: ["6 Kekse auf 2 Teller.", "Jeder Teller bekommt 3."], vis: { grp: GRP("teller", KEKS, [3, 3]) }, eq: "6 : 2 = 3", r: ["Ich sage: 6 geteilt durch 2 ist 3."] },
   merk: "Für „geteilt durch“ schreiben wir zwei Punkte: :",
   tasks: [
    { lv: 1, mat: true, txt: "Verteile. Rechne.", cols: 2, items: [[6, 2], [8, 2], [6, 3], [9, 3]].map(([n, t]) => VERT(n, t)) },
    { lv: 1, txt: "Lege mit Plättchen und rechne.", cols: 3, items: GL([[4, 2], [6, 3], [10, 5]]) },
   ], more: "gt" },
 /* S. 3 */
 { t: "Geteiltaufgaben", foot: "Gegebenenfalls Material nutzen.",
   tasks: [
    { lv: 1, txt: "Verteile. Rechne.", cols: 2, items: [[10, 2], [12, 3], [8, 4], [10, 5]].map(([n, t]) => VERT(n, t)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: GL([[8, 2], [9, 3], [15, 5]]) },
   ], more: "gt" },
 /* S. 4 */
 { t: "Halbieren", foot: "Anzahl der Kekse halbieren. Gegebenenfalls Material nutzen.",
   tip: { l: ["Halbieren heißt: auf 2 Teller verteilen."], vis: { grp: GRP("teller", KEKS, [4, 4]) }, eq: "8 : 2 = 4", r: ["Die Hälfte von 8 ist 4."] },
   tasks: [
    { lv: 1, txt: "Halbiere.", cols: 2, items: [8, 4, 10, 6].map(n => HALB(n)) },
    { lv: 1, txt: "Halbiere.", cols: 2, items: [2, 12].map(n => HALB(n)) },
   ], more: "halb" },
 /* S. 5 */
 { t: "Halbieren",
   tasks: [
    { lv: 2, txt: "Halbiere.", cols: 2, items: [12, 14].map(n => HALB(n)) },
    { lv: 1, txt: "Verdoppeln hilft beim Halbieren.", cols: 2, items: [2, 3, 5, 4, 1, 10].map((n, i) => ({ e: [i ? `${n} + ${n} = [${2 * n}]` : `${n} + ${n} = ${2 * n}`, `Die Hälfte von ${2 * n} ist [${n}].`], ex: i === 0, small: true })) },
    { lv: 1, txt: "Halbiere.", tables: [{ head: ["Zahl", "2", "4", "6", "8", "10", "20"], ex: [], rows: [["Die Hälfte", "[1]", "[2]", "[3]", "[4]", "[5]", "[10]"]] }] },
    { lv: 2, txt: "", cols: 2, items: HS([12, 14, 20, 2]) },
   ], more: "halb" },
 /* S. 6 */
 { t: "Aufteilen und geteilt", foot: "Erst umfahren, dann Aufgabe schreiben.",
   tip: { l: ["8 Brezeln.", "Immer 2 in eine Tüte."], vis: { bnd: BND(8, 2250, 2, BREZEL) }, eq: "8 : 2 = 4", r: ["4 Tüten. 8 geteilt durch 2 ist 4."] },
   tasks: [
    { lv: 1, txt: "Kreise ein: Tippe nacheinander an. Rechne.", cols: 1, items: [[8, 2], [6, 2], [6, 3], [10, 5]].map(([n, k]) => AUFT(n, k)) },
    { lv: 1, txt: "Kreise ein. Wie viele Tüten?", cols: 1, items: [[12, 2], [12, 3]].map(([n, k]) => AUFT(n, k)) },
   ], more: "auft" },
 /* S. 7 */
 { t: "Aufteilen und geteilt", foot: "Erst umfahren, dann Aufgabe schreiben.",
   tasks: [
    { lv: 1, txt: "Kreise ein. Rechne.", cols: 1, items: [[12, 2, APFEL], [12, 3, APFEL], [15, 5, EI], [20, 10, EI]].map(([n, k, it]) => AUFT(n, k, it)) },
    { lv: 1, txt: "Kreise ein. Wie viele Tüten?", cols: 1, items: [[8, 4, EI], [10, 2, EI]].map(([n, k, it]) => AUFT(n, k, it)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: GL([[6, 2], [10, 5], [20, 10]]) },
   ], more: "auft" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [VERT(9, 3), AUFT(10, 2, APFEL)] },
    { lv: 1, txt: "", cols: 2, items: GL([[4, 2], [8, 2], [10, 2], [6, 2]]) },
    { lv: 1, txt: "Rechne.", cols: 2, items: GL([[4, 2], [12, 2]]) },
    { lv: 1, txt: "", cols: 2, items: HS([4, 10]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich schreibe Geteiltaufgaben.", "Ich kann halbieren.", "Ich kreise ein und rechne geteilt."] },
   ] },
];

const MORE = {
  gt: { cols: 3, gen: () => { const t = rnd(2, 5), k = rnd(1, 5); return Math.random() < .3 ? VERT(t * k, t) : { e: [GT(t * k, t)] }; } },
  halb: { cols: 2, gen: () => { const n = 2 * rnd(1, 10); return HS([n])[0]; } },
  auft: { cols: 1, n: 1, gen: () => { const k = pick([2, 3, 5]), t = rnd(2, 4); return AUFT(k * t, k, pick([BREZEL, APFEL, EI])); } },
};
