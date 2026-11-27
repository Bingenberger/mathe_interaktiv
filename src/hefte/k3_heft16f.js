/* Klasse 3 · Heft 16 F · Halbschriftlich multiplizieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft16F_Halbschriftlich_multiplizieren_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   HS(a, b, lvl) = geführte Rechnung: erst Zehner mal, dann Einer mal, dann addieren (gorder) */
const HEFT = {
  id: "k3heft16f", nr: "16 F", klasse: 3, version: 1,
  title: "Halbschriftlich multiplizieren",
  sub: "Zerlegen, Zehner mal, Einer mal, addieren · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst die Zehner mal, dann die Einer mal. Dann addieren.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Zerlegen in Zehner und Einer → mit Material (Zehnerstangen, Einerwürfel) → Schritte vorgegeben, nur Ergebnisse → Schritte selbst notieren → Ergebnisse über 100 → große Zahl vorne → dreistellige Zahlen → Klecksaufgaben → Sachaufgaben."],
    ["Typische Hürden", "Häufig wird nur der Zehner multipliziert und der Einer vergessen (3 · 14 = 34) oder die Teilergebnisse werden nicht addiert. Bestehen Sie auf dem vollständigen Notieren aller Schritte. Das Material zeigt: Jede Reihe hat Zehner und Einer."],
    ["Interaktive Umsetzung", "Die Rechnung in Schritten wird geführt: erst Zehner mal, dann Einer mal, dann die Teilergebnisse addieren, zuletzt das Ergebnis in die Aufgabe. Auf Stufe 2 trägt das Kind auch die zerlegten Zahlen selbst ein."],
  ],
};
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
/** a · b, die zweistellige (oder dreistellige) Zahl wird zerlegt; front = große Zahl vorne */
const HS = (a, b, lvl = 1, ex) => { const big = Math.max(a, b), k = Math.min(a, b), front = a > b, T = big >= 100 ? Math.floor(big / 100) * 100 : big - big % 10, U = big - T;
  const f = (x, y, s) => front ? MU(y, x, s) : MU(x, y, s);
  const st = lvl <= 1 ? "ab" : "";
  return { e: [f(k, big, "ab").replace(`= ${k * big}`, `= [${k * big}]`).replace(/\[\[/g, "["), f(k, T, st), f(k, U, st), `[${k * T}] + [${k * U}] = [${k * big}]`].map(x => ex ? x.replace(/\[([^\]]+)\]/g, "$1") : x),
    ex, small: true, lab: `${a} · ${b} in Schritten`, gorder: ex ? null : [[1, U ? `Rechne erst mit ${T >= 100 ? "den Hundertern" : "den Zehnern"}: ${front ? T + " · " + k : k + " · " + T}.` : "Rechne."], [2, "Rechne jetzt den Rest mal."], [3, ["Schreibe das erste Teilergebnis ab.", "Schreibe das zweite Teilergebnis ab.", "Addiere beide Teilergebnisse."]], [0, "Schreibe das Ergebnis in die Aufgabe."]] }; };
const ZERL = n => ({ e: [`${n} = [${n - n % 10}] + [${n % 10}]`] });
const TXT = t => `<div class="sbox">${t}</div>`;
const SACH = (t, f, a, b, ant, u = "") => ({ html: TXT(t), e: [`Frage: ${f}`, `Lösung: ${a} · ${b}${u} = [${a * b}]${u}`, ant.replace("#", `[${a * b}]`)], small: true, lab: t });
const KLECKS = (a, b) => ({ e: [`${a} · [${Math.floor(b / 10)}][${b % 10}] = ${a * b}`, `${a} · ${b - b % 10} = ${a * (b - b % 10)}`, `${a} · ${b % 10} = ${a * (b % 10)}`], small: true, lab: `Klecks ${a} · ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Zerlegen",
   tip: { l: ["14 zerlege ich in Zehner und Einer."], eq: "14 = 10 + 4<br>23 = 20 + 3", r: ["10 und 4. Zehner und Einer."] },
   tasks: [
    { lv: 1, txt: "Zerlege in Zehner und Einer.", cols: 3, items: [14, 23, 17, 36, 45, 52, 68, 71, 99].map(ZERL) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[3, 10], [5, 10], [7, 10], [2, 20], [3, 30], [4, 20]]) },
    { lv: 2, txt: "", cols: 3, items: L([[10, 5], [8, 10], [2, 4], [2, 1], [4, 1], [4, 10], [2, 5], [10, 8], [1, 5]]) },
   ], more: "einfach" },
 /* S. 3 */
 { t: "Mit Material",
   tip: { l: ["3 · 14: 3 Zehner und 3-mal 4 Einer."], vis: { zeb: ZEB(30, 0, 12) }, eq: "3 · 10 = 30<br>3 · 4 = 12<br>30 + 12 = 42" },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Material. Rechne in Schritten.", cols: 2, items: [[3, 14], [2, 13], [4, 12], [2, 16]].map(([a, b], i) => ({ ...HS(a, b, 1, i === 0), zeb: ZEB(a * (b - b % 10), 0, a * (b % 10)), lab: `Material ${a} · ${b}` })) },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[3, 12], [2, 17], [4, 11]].map(([a, b]) => HS(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[9, 1], [10, 4], [10, 1], [3, 10], [1, 5], [5, 8]]) },
   ], more: "hs1" },
 /* S. 4 */
 { t: "Zehner und Einer",
   tip: { l: ["Erst Zehner mal, dann Einer mal. Dann addieren."], eq: "5 · 13 = 65<br>5 · 10 = 50<br>5 · 3 = 15<br>50 + 15 = 65" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[5, 13], [6, 12], [4, 13], [3, 15], [5, 14], [6, 13]].map(([a, b], i) => HS(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[4, 21], [3, 23], [2, 34], [5, 21], [4, 22], [3, 31]].map(([a, b]) => HS(a, b)) },
   ], more: "hs1" },
 /* S. 5 */
 { t: "Üben in Schritten",
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[4, 33], [3, 42], [6, 23], [5, 24], [7, 21], [8, 12]].map(([a, b]) => HS(a, b)) },
    { lv: 2, txt: "Schreibe die Schritte selbst.", cols: 3, items: [[3, 27], [4, 26], [5, 18], [6, 16], [7, 14], [2, 48]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs2" },
 /* S. 6 */
 { t: "Größere Zahlen",
   tip: { l: ["Das Ergebnis wird größer als 100."], eq: "4 · 32 = 128<br>4 · 30 = 120<br>4 · 2 = 8<br>120 + 8 = 128" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[4, 32], [3, 52], [5, 41], [6, 32], [7, 31], [8, 21]].map(([a, b], i) => HS(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[5, 63], [4, 74], [6, 45], [8, 37], [9, 24], [7, 56]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs2" },
 /* S. 7 */
 { t: "Die große Zahl vorne",
   tip: { l: ["64 · 3: Die große Zahl steht vorne."], eq: "64 · 3 = 192<br>60 · 3 = 180<br>4 · 3 = 12<br>180 + 12 = 192" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[64, 3], [23, 4], [32, 5], [41, 6], [52, 3], [71, 4]].map(([a, b], i) => HS(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[38, 2], [47, 3], [56, 4], [29, 5], [63, 6], [84, 7]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs2" },
 /* S. 8 */
 { t: "Dreistellige Zahlen",
   tip: { l: ["3 · 213: erst 3 · 200, dann 3 · 13."], eq: "3 · 213 = 639<br>3 · 200 = 600<br>3 · 13 = 39<br>600 + 39 = 639" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[3, 213], [2, 312], [4, 102], [2, 405], [3, 301], [4, 201]].map(([a, b], i) => HS(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[2, 409], [3, 108], [5, 106], [2, 307], [4, 105], [3, 205]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hs3" },
 /* S. 9 */
 { t: "Klecksaufgaben",
   tasks: [
    { lv: 1, txt: "Welche Ziffern sind unter dem Klecks?", cols: 3, items: [[7, 14], [3, 26], [4, 21], [5, 18], [6, 15], [8, 12]].map(([a, b]) => KLECKS(a, b)) },
    { lv: 2, txt: "Rechne in Schritten.", cols: 2, items: [[3, 46], [5, 37], [7, 28], [9, 19]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[18, 6], [97, 5], [88, 6], [66, 5], [75, 2], [13, 4]]) },
   ], more: "hs2" },
 /* S. 10 */
 { t: "Ausflug ins Kino",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      SACH("Der kleine Kinosaal hat 6 Reihen mit je 15 Sitzen.", "Wie viele Sitze gibt es?", 6, 15, "Antwort: Es gibt # Sitze."),
      SACH("Eine Kinokarte kostet 13 €. Herr Yilmaz kauft 4 Karten.", "Wie viel bezahlt er?", 4, 13, "Antwort: Er bezahlt # €.", " €"),
      SACH("Der große Kinosaal hat 7 Reihen mit je 18 Sitzen.", "Wie viele Sitze sind es?", 7, 18, "Antwort: Es sind # Sitze.")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[95, 9], [84, 7], [54, 8], [76, 6], [65, 6], [15, 5]]) },
   ], more: "hs2" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Zerlege.", cols: 3, items: [27, 46, 83].map(ZERL) },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[4, 23], [6, 32], [3, 45]].map(([a, b]) => HS(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [[5, 46], [7, 38], [56, 3]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 1, txt: "", cols: 2, items: [[3, 212], [4, 205]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [SACH("Ein Zugwagen hat 46 Plätze. 3 Wagen sind voll besetzt.", "Wie viele Kinder fahren mit?", 3, 46, "Antwort: Es fahren # Kinder mit.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zerlege in Zehner und Einer.", "Ich multipliziere in Schritten.", "Ich rechne mit großen Zahlen."] },
   ] },
];

const MORE = {
  einfach: { cols: 3, gen: () => ZERL(rnd(11, 99)) },
  hs1: { cols: 3, n: 3, gen: () => HS(rnd(2, 6), rnd(11, 19)) },
  hs2: { cols: 3, n: 3, gen: () => HS(rnd(2, 9), rnd(12, 98), 2) },
  hs3: { cols: 3, n: 3, gen: () => HS(rnd(2, 4), rnd(1, 2) * 100 + rnd(1, 15), 2) },
};
