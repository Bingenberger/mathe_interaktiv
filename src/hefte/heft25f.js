/* Heft 25 F · Einmaleins-Tafel (Förderheft, lila Eule)
   Quelle: Mathe2_Heft25F_Einmaleins-Tafel.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft25f", nr: "25 F", version: 1,
  title: "Einmaleins-Tafel",
  sub: "Tauschaufgaben, Blitzaufgaben, Quadratzahlen und Nachbaraufgaben · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Nutze eine Blitzaufgabe oder die Tauschaufgabe.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Tauschaufgabe am gedrehten Punktefeld sehen → nutzen → kleine Tafel (bis 5 · 5) als Orientierung → große Tafel → Blitzaufgaben einzeln: 1 ·, 2 · (Verdoppeln), 10 · und 5 · (Hälfte) → Quadratzahlen bis 5 · 5, dann bis 10 · 10 → Nachbaraufgaben: eine Reihe mehr, eine Reihe weniger, jeweils am Punktefeld."],
    ["Hinweis zur Tafel", "Im Papierheft wird die große Tafel (Seite 6) über mehrere Seiten gefüllt. Im interaktiven Heft erscheint sie dort, wo sie gefüllt wird (Seiten 5, 7 und 9), jeweils mit den passenden Lücken."],
    ["Typische Hürden", "Kinder zählen beim Punktefeld einzeln: Reihen mit dem Finger zeigen und „2 Reihen mit je 5“ sprechen lassen. · Bei „eine Reihe mehr“ wird 1 statt der ganzen Reihe addiert (6 · 4 = 21): Reihe im Punktefeld zählen lassen. · 5 · als Hälfte von 10 · erst mit Zehnerzahlen sichern, die man halbieren kann."],
  ],
};
const MZ = (a, b, ex) => ex ? `${a} · ${b} = ${a * b}` : `${a} · ${b} = [${a * b}]`;
const TP = (a, b, ex) => ({ e: [MZ(a, b, ex), MZ(b, a, ex)], ex });
const DREH = (a, b, ex) => ({ multi: [{ arr: ARR(a, b) }, { arr: ARR(b, a) }], e: [MZ(a, b, ex), MZ(b, a, ex)], ex, lab: `Drehen ${a} · ${b}` });
const VB = (a, opts, ok) => ({ choice: { q: `${a}  gehört zu`, opts, ok, hint: "Die Tauschaufgabe hat dieselben Zahlen, nur vertauscht." } });
const ZS2 = (z, s) => ({ e: [`Zeile ${z}, Spalte ${s}: [${z}] · [${s}] = [${z * s}]`], small: true });
/** Einmaleins-Tafel: blank(z, s) → true = Lücke */
const TAFEL = (n, blank, given = () => false) => ({ head: ["·", ...range(1, n).map(String)], ex: [], rows: range(1, n).map(z => [String(z), ...range(1, n).map(s => blank(z, s) ? `[${z * s}]` : given(z, s) ? String(z * s) : "")]) });
const BL = [1, 2, 5, 10];
const R = (l, k) => l.map(n => ({ e: [MZ(n, k)] }));
const MEHR = (a, b, base, ex) => ({ arr: ARR(a, b), e: [MZ(base, b, ex), ex ? `${a} · ${b} = ${base * b} ${a > base ? "+" : "−"} ${b} = ${a * b}` : `${a} · ${b} = [${base * b}] ${a > base ? "+" : "−"} [${b}] = [${a * b}]`], ex, lab: `${a} · ${b} über ${base} · ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Aufgabe und Tauschaufgabe",
   tip: { l: ["Ich drehe das Punktefeld."], multi: [{ arr: ARR(2, 5) }, { arr: ARR(5, 2) }], ops: ["→"], r: ["Es sind immer noch 10 Punkte."] },
   merk: "2 · 5 = 10 und 5 · 2 = 10. Die Tauschaufgabe hat dasselbe Ergebnis.",
   tasks: [
    { lv: 1, txt: "Rechne Aufgabe und Tauschaufgabe.", cols: 1, items: [[2, 5], [3, 4], [2, 6], [4, 5]].map(([a, b]) => DREH(a, b)) },
    { lv: 1, txt: "Male das gedrehte Punktefeld. Schreibe die Tauschaufgabe.", cols: 1, items: [{ multi: [{ arr: ARR(2, 4) }, { arr: ARRL(4, 2) }], e: [MZ(2, 4, true), `[4] · [2] = [8]`], lab: "Drehen 2 · 4" }] },
    { lv: 1, txt: "", cols: 2, items: [[3, 5], [2, 9]].map(([a, b]) => TP(a, b)) },
   ], more: "tausch" },
 /* S. 3 */
 { t: "Tauschaufgaben nutzen",
   tip: { l: ["Die Aufgabe kenne ich:"], eq: "2 · 7 = 14", r: ["Dann kenne ich auch 7 · 2 = 14."] },
   tasks: [
    { lv: 1, txt: "Das Ergebnis der Tauschaufgabe ist gleich.", cols: 3, items: [[2, 8], [5, 3], [10, 6], [2, 9], [5, 7], [10, 4]].map(([a, b]) => ({ e: [MZ(a, b, true), MZ(b, a)] })) },
    { lv: 1, txt: "Verbinde Aufgabe und Tauschaufgabe: Tippe die passende an.", cols: 1, items: [VB("2 · 9", ["6 · 2", "3 · 10", "9 · 2", "4 · 5"], 2), VB("5 · 4", ["6 · 2", "3 · 10", "9 · 2", "4 · 5"], 3), VB("10 · 3", ["6 · 2", "3 · 10", "9 · 2", "4 · 5"], 1), VB("2 · 6", ["6 · 2", "3 · 10", "9 · 2", "4 · 5"], 0)] },
    { lv: 1, txt: "Schreibe die Tauschaufgabe dazu.", cols: 3, items: [[2, 4], [5, 9], [10, 7]].map(([a, b]) => ({ e: [MZ(a, b, true), `[${b}] · [${a}] = [${a * b}]`] })) },
    { lv: 2, txt: "Ergänze.", cols: 3, items: [[2, 6], [5, 8], [10, 9]].map(([a, b]) => ({ e: [`${a} · [${b}] = ${a * b}`] })) },
   ], more: "tausch" },
 /* S. 4 */
 { t: "Die kleine Einmaleins-Tafel",
   tip: { l: ["Zeile 3, Spalte 4:"], eq: "3 · 4 = 12", r: ["Dort steht 3 · 4 = 12."] },
   tasks: [
    { lv: 1, txt: "Fülle die kleine Tafel aus. Zeile für Zeile.", tables: [{ ...TAFEL(5, (z, s) => !(z === 1 || (z === 2 && s === 1)), () => true) }] },
    { lv: 1, txt: "Welche Aufgabe steht dort?", cols: 1, items: [[2, 3], [4, 5], [5, 2]].map(([z, s]) => ZS2(z, s)) },
    { lv: 1, txt: "Rechne. Finde die Aufgaben in deiner kleinen Tafel.", cols: 2, items: [[3, 4], [5, 5], [2, 4], [4, 3]].map(([a, b]) => ({ e: [MZ(a, b)] })) },
    { lv: 1, txt: "Welche Aufgabe steht dort?", cols: 1, items: [[3, 3], [1, 5]].map(([z, s]) => ZS2(z, s)) },
   ], more: "tafel" },
 /* S. 5 */
 { t: "Blitzaufgaben",
   merk: "Blitzaufgaben sind: 1 ·, 2 ·, 5 ·, 10 ·, die Quadrataufgaben und ihre Tauschaufgaben. Die lernst du auswendig.",
   tasks: [
    { lv: 1, txt: "Rechne die 1er-Reihe. Was fällt dir auf?", cols: 5, items: R(range(1, 10), 1) },
    { lv: 1, txt: "", cols: 1, items: [{ choice: { q: "Mal 1:", opts: ["Das Ergebnis ist immer die andere Zahl.", "Das Ergebnis ist immer 1."], ok: 0 } }] },
    { lv: 1, txt: "Rechne die 2er-Reihe. Verdopple.", cols: 5, items: R(range(1, 10), 2) },
    { lv: 1, txt: "Rechne die 10er-Reihe.", cols: 5, items: R(range(1, 10), 10) },
    { lv: 1, txt: "Verdopple.", cols: 2, items: [6, 8, 9, 7].map(n => ({ e: [`2 · ${n} = ${n} + ${n} = [${2 * n}]`] })) },
    { lv: 1, txt: "Mal 1: Die Zahl bleibt gleich.", cols: 3, items: [8, 3, 6].map(n => ({ e: [MZ(1, n)] })) },
    { lv: 1, txt: "Meine große Einmaleins-Tafel: Trage die Spalten 2, 5 und 10 ein.", tables: [TAFEL(10, (z, s) => [2, 5, 10].includes(s) && z > 1, (z, s) => s === 1 || z === 1)] },
   ], more: "blitz" },
 /* S. 6 */
 { t: "Blitzaufgaben mit 5 und 10",
   tip: { l: ["10 · 4 = 40", "5 · 4 ist die Hälfte."], vis: { arr: ARR(4, 10) }, eq: "5 · 4 = 20" },
   tasks: [
    { lv: 1, txt: "Erst mal 10, dann die Hälfte.", cols: 3, items: [2, 6, 8, 3, 7, 9].map(n => ({ e: [`⚡ ${MZ(10, n)}`, `⚡ ${MZ(5, n)}`] })) },
    { lv: 1, txt: "Halbiere.", cols: 2, items: [40, 80, 60, 20].map(n => ({ e: [`Die Hälfte von ${n} ist [${n / 2}].`], small: true })) },
    { lv: 1, txt: "Rechne die 5er-Reihe.", cols: 5, items: R(range(1, 10), 5) },
    { lv: 1, txt: "", cols: 3, items: [4, 7, 9, 3, 8, 6].map(n => ({ e: [MZ(5, n)] })) },
    { lv: 2, txt: "Ergänze.", cols: 2, items: [{ e: ["[5] · 6 = 30"] }, { e: ["[10] · 8 = 80"] }] },
   ], more: "blitz" },
 /* S. 7 */
 { t: "Blitzaufgaben in der Tafel",
   tasks: [
    { lv: 1, txt: "Trage die Tauschaufgaben in deine große Einmaleins-Tafel ein: Zeile 2, Zeile 5 und Zeile 10.", tables: [TAFEL(10, (z, s) => [2, 5, 10].includes(z) && s > 1, (z, s) => s === 1 || z === 1 || [2, 5, 10].includes(s))] },
    { lv: 1, txt: "", cols: 3, items: [[2, 3], [5, 8], [10, 7], [2, 9], [5, 6], [10, 4], [2, 7], [5, 3], [10, 9]].map(([a, b]) => ({ e: [MZ(a, b)] })) },
    { lv: 1, txt: "Die Tauschaufgabe hilft.", cols: 3, items: [[2, 7], [5, 9], [10, 3]].map(([a, b]) => ({ e: [MZ(a, b, true), MZ(b, a)] })) },
    { lv: 2, txt: "Welche Aufgaben sind Blitzaufgaben? Tippe sie an.", cols: 1, items: [{ pk: PK(["2 · 7", "6 · 7", "10 · 4", "3 · 8", "5 · 6", "9 · 1"], ["2 · 7", "10 · 4", "5 · 6", "9 · 1"]), lab: "Blitzaufgaben erkennen" }] },
    { lv: 1, txt: "", cols: 3, items: [[7, 5], [9, 2], [4, 10]].map(([a, b]) => ({ e: [MZ(a, b)] })) },
   ], more: "blitz" },
 /* S. 8 */
 { t: "Quadratzahlen",
   tip: { l: ["Gleich viele Reihen wie Punkte in einer Reihe."], vis: { arr: ARR(4, 4) }, eq: "4 · 4 = 16", r: ["Das ist ein Quadrat."] },
   tasks: [
    { lv: 1, txt: "Rechne die Quadrataufgaben bis 5 · 5.", cols: 5, items: [1, 2, 3, 4, 5].map(n => ({ arr: ARR(n, n), e: [MZ(n, n)], lab: `Quadrat ${n}` })) },
    { lv: 1, txt: "Male ein Quadrat mit 9 Punkten.", cols: 1, items: [{ arr: ARRL(3, 3), e: ["[3] · [3] = 9"], lab: "Quadrat 9" }] },
    { lv: 1, txt: "", cols: 3, items: [2, 4, 1, 5, 3].map(n => ({ e: [MZ(n, n)] })) },
    { lv: 1, txt: "Male ein Quadrat mit 16 Punkten.", cols: 1, items: [{ arr: ARRL(4, 4), e: ["[4] · [4] = 16"], lab: "Quadrat 16" }] },
    { lv: 3, txt: "Wie viele Punkte hat ein Quadrat mit 3 Reihen?", cols: 1, items: [{ e: ["[3] · [3] = [9]"] }] },
   ], more: "quad" },
 /* S. 9 */
 { t: "Große Quadratzahlen",
   tip: { l: ["Auch große Quadrate."], vis: { arr: ARR(6, 6) }, eq: "6 · 6 = 36" },
   tasks: [
    { lv: 1, txt: "Rechne die Quadrataufgaben.", cols: 3, items: [6, 7, 8, 9, 10].map(n => ({ e: [MZ(n, n)] })) },
    { lv: 1, txt: "Trage alle Quadrataufgaben in deine große Einmaleins-Tafel ein. Sie liegen auf einer schrägen Linie.", tables: [TAFEL(10, (z, s) => z === s, (z, s) => s === 1 || z === 1 || [2, 5, 10].includes(s) || [2, 5, 10].includes(z))] },
    { lv: 1, txt: "", cols: 3, items: [7, 3, 9, 5, 8, 6].map(n => ({ e: [MZ(n, n)] })) },
    { lv: 2, txt: "Tippe die Quadratzahlen an.", cols: 1, items: [{ pk: PK([16, 20, 36, 45, 49, 60, 64, 81], [16, 36, 49, 64, 81]), lab: "Quadratzahlen erkennen" }] },
   ], more: "quad" },
 /* S. 10 */
 { t: "Eine Reihe mehr",
   tip: { l: ["5 · 4 = 20 weiß ich.", "6 · 4 ist eine Reihe mehr."], vis: { arr: ARR(6, 4) }, eq: "6 · 4 = 20 + 4 = 24" },
   tasks: [
    { lv: 1, txt: "Eine Reihe mehr.", cols: 2, items: [[3, 6, 2], [6, 3, 5], [3, 8, 2], [6, 7, 5]].map(([a, b, base], i) => MEHR(a, b, base, i === 0)) },
    { lv: 2, txt: "Nutze die Blitzaufgabe.", cols: 2, items: [[6, 9, 5], [3, 4, 2], [6, 6, 5], [3, 9, 2]].map(([a, b, base]) => ({ e: [MZ(base, b), `${b} mehr!`, MZ(a, b)], small: true })) },
   ], more: "nach" },
 /* S. 11 */
 { t: "Eine Reihe weniger",
   tip: { l: ["10 · 6 = 60 weiß ich.", "9 · 6 ist eine Reihe weniger."], vis: { arr: ARR(9, 6) }, eq: "9 · 6 = 60 − 6 = 54" },
   tasks: [
    { lv: 1, txt: "Eine Reihe weniger.", cols: 2, items: [[4, 4, 5], [9, 3, 10], [4, 8, 5], [9, 7, 10]].map(([a, b, base], i) => MEHR(a, b, base, i === 0)) },
    { lv: 2, txt: "Nutze die Blitzaufgabe.", cols: 2, items: [[9, 9, 10], [4, 6, 5], [9, 4, 10], [4, 9, 5]].map(([a, b, base]) => ({ e: [MZ(base, b), `${b} weniger!`, MZ(a, b)], small: true })) },
   ], more: "nach" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[2, 7], [5, 3], [10, 8]].map(([a, b]) => TP(a, b)) },
    { lv: 1, txt: "", cols: 3, items: [3, 5, 4, 10, 6, 2].map(n => ({ e: [MZ(n, n)] })) },
    { lv: 2, txt: "", cols: 2, items: [{ e: [MZ(5, 6), "6 mehr!", MZ(6, 6)], small: true }, { e: [MZ(10, 4), "4 weniger!", MZ(9, 4)], small: true }] },
    { lv: 2, txt: "Welche Blitzaufgabe hilft? Rechne.", tables: [{ head: ["Aufgabe", "Blitzaufgabe", "Ergebnis"], ex: [], rows: [["6 · 3", "5 · 3 = [15]", "[18]"], ["9 · 4", "10 · 4 = [40]", "[36]"]] }] },
    { lv: 1, txt: "", cols: 2, items: [7, 8].map(n => ({ e: [MZ(n, n)] })) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich nutze Tauschaufgaben.", "Ich finde Aufgaben in der Einmaleins-Tafel.", "Ich kenne die Quadratzahlen bis 5 · 5.", "Ich rechne eine Reihe mehr oder weniger."] },
   ] },
];

const MORE = {
  tausch: { cols: 3, gen: () => TP(rnd(2, 10), pick(BL)) },
  tafel: { cols: 2, gen: () => ZS2(rnd(1, 5), rnd(1, 5)) },
  blitz: { cols: 3, gen: () => ({ e: [MZ(pick(BL), rnd(1, 10))] }) },
  quad: { cols: 3, gen: () => { const n = rnd(1, 10); return { e: [MZ(n, n)] }; } },
  nach: { cols: 2, n: 2, gen: () => { const b = rnd(3, 9); return Math.random() < .5 ? MEHR(6, b, 5) : MEHR(9, b, 10); } },
};
