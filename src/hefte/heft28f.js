/* Heft 28 F · Einmaleins mit 9 und 7 (Förderheft, lila Eule)
   Quelle: Mathe2_Heft28F_Einmaleins_9_und_7.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Wiederkehrende Seiten kommen aus dem Engine-Baukasten EM (sprich, blitz1, blitz2, mehr, weniger, ganz, uebung). */
const HEFT = {
  id: "heft28f", nr: "28 F", version: 1,
  title: "Einmaleins mit 9 und 7",
  sub: "Blitzaufgaben, eine Reihe mehr oder weniger, der 9er-Trick und 7 = 5 + 2 · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Welche Blitzaufgabe (⚡) hilft? Dann eine Reihe mehr oder weniger.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Bild und Sprache („2 Kästen mit je 9 Sternen“) → Blitzaufgaben einzeln mit Begründung (1 ·, 2 · verdoppeln, 10 ·, 5 · als Hälfte, Quadrataufgabe) → Blitzaufgaben üben → der 9er-Trick (mal 10, dann einmal die Zahl weg) und bei der 7er-Reihe Zerlegen in 5 und 2 → eine Reihe mehr → eine Reihe weniger → die ganze Reihe mit vorgegebenen Blitzaufgaben → Übungen."],
    ["Einmaleins-Tafel", "Im Papierheft tragen die Kinder die Reihen in die große Tafel in Heft 25 F ein. Im interaktiven Heft wird stattdessen die 9er-Reihe in der Hundertertafel angemalt."],
    ["Typische Hürden", "Die Reihe wird zählend aufgesagt (7, 14, 21 …) statt über Blitzaufgaben abgeleitet: immer fragen „Welche Blitzaufgabe hilft?“. · Bei „eine Reihe mehr“ wird nur 1 addiert. · Beim Verdoppeln großer Zahlen (2 · 36) Zehner und Einer getrennt verdoppeln."],
  ],
};
const MZ = (n, k) => `${n} · ${k} = [${n * k}]`;

const PAGES = [
 EM.sprich(9, "schachtel", "⭐", "Kästen", "Sternen"),
 EM.blitz1(9),
 EM.blitz2(9),
 EM.mehr(9),
 EM.weniger(9),
 EM.ganz(9, [[3, 2], [4, 5], [6, 5], [7, 5], [8, 9]], [52, 18, 63, 36, 54, 12, 90, 47, 48, 13]),
 EM.uebung(9, ["In einer Kiste sind 9 Flaschen. Es sind 5 Kisten.", 5, "Flaschen"]),
 /* S. 9 */
 { t: "Der 9er-Trick",
   tip: { l: ["9 ist 1 weniger als 10."], vis: { arr: { ...ARR(4, 10), hi: 0 } }, eq: "4 · 10 = 40<br>4 · 9 = 40 − 4 = 36", r: ["Von jeder Reihe nehme ich 1 weg."] },
   tasks: [
    { lv: 1, txt: "Rechne erst mal 10. Nimm dann einmal die Zahl weg.", cols: 2, items: [4, 3, 6, 7, 8, 9].map(n => ({ e: [MZ(n, 10), `${n} · 9 = [${10 * n}] − [${n}] = [${9 * n}]`] })) },
    { lv: 1, txt: "Tippe die Ergebnisse der 9er-Reihe an.", cols: 1, items: [{ pk: { ...PK(range(1, 100), range(1, 10).map(n => 9 * n)), grid: true }, lab: "9er-Reihe in der Hundertertafel" }] },
    { lv: 2, txt: "Rechne mit dem 9er-Trick.", cols: 2, items: [5, 2].map(n => ({ e: [`${n} · 9 = [${10 * n}] − [${n}] = [${9 * n}]`] })) },
   ], more: "em9" },
 EM.sprich(7, "schachtel", "🐞", "Kästen", "Käfern"),
 EM.blitz1(7),
 EM.blitz2(7),
 /* S. 13 */
 { t: "Einmaleins der 7: 5 und 2",
   tip: { l: ["7 = 5 + 2"], vis: { arr: ARR(4, 7) }, eq: "4 · 7 = 4 · 5 + 4 · 2<br>= 20 + 8 = 28", r: ["Die Lücke im Punktefeld hilft."] },
   tasks: [
    { lv: 1, txt: "Teile das Punktefeld: erst die 5, dann die 2.", cols: 2, items: [3, 6, 7, 8].map((n, i) => ({ arr: ARR(n, 7), e: [i ? MZ(n, 5) : `${n} · 5 = ${5 * n}`, i ? MZ(n, 2) : `${n} · 2 = ${2 * n}`, i ? MZ(n, 7) : `${n} · 7 = ${7 * n}`], ex: i === 0, lab: `${n} · 7 zerlegen` })) },
    { lv: 2, txt: "Rechne genauso.", cols: 2, items: [4, 9, 2, 5].map(n => ({ e: [`${n} · 7 = [${5 * n}] + [${2 * n}] = [${7 * n}]`] })) },
    { lv: 3, txt: "Finde einen anderen Weg für 7 · 7.", cols: 1, items: [{ e: ["7 · 7 = 10 · 7 − 3 · 7 = [70] − [21] = [49]"] }] },
    { lv: 1, txt: "", cols: 3, items: [3, 6, 8, 4, 7, 9].map(n => ({ e: [MZ(n, 7)] })) },
   ], more: "em7" },
 EM.mehr(7),
 EM.weniger(7),
 EM.ganz(7, [[3, 2], [4, 5], [6, 5], [8, 7], [9, 10]], [49, 18, 70, 14, 61, 41, 38, 56, 44, 42]),
 EM.uebung(7, ["Eine Woche hat 7 Tage. Lena hat 3 Wochen Ferien.", 3, "Tage"]),
 /* S. 18 */
 { t: "Übungen zur 9 und 7", foot: "Aufgabe 2: Auch andere passende Blitzaufgaben sind richtig.",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[2, 7], [5, 9], [10, 7], [9, 9], [7, 7], [3, 9], [6, 7], [4, 9], [8, 7]].map(([n, k]) => ({ e: [EM.mz(n, k)] })) },
    { lv: 1, txt: "Welche Blitzaufgabe hilft?", tables: [{ head: ["Aufgabe", "Blitzaufgabe", "Ergebnis"], ex: [], rows: [[4, 7, 5], [9, 7, 10], [6, 9, 5], [8, 9, 9]].map(([n, k, b]) => [`${n} · ${k}`, `${b} · ${k} = [${b * k}]`, `[${n * k}]`]) }] },
    { lv: 2, txt: "Nutze die Blitzaufgabe.", cols: 2, items: [[5, 6, 9], [5, 4, 7], [10, 9, 7], [2, 3, 9]].map(([b, a, k]) => ({ e: [EM.mz(b, k), `${k} ${a > b ? "mehr" : "weniger"}!`, MZ(a, k)], small: true })) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["In einer Kiste sind 9 Flaschen. Es sind 5 Kisten.", "Frage: Wie viele Flaschen sind es?", "Lösung: [5] · [9] = [45]", "Antwort: Es sind [45] Flaschen."], small: true }] },
    { lv: 1, txt: "Ergänze.", cols: 3, items: [[7, 7], [3, 9], [8, 7]].map(([n, k]) => ({ e: [`[${n}] · ${k} = ${n * k}`] })) },
   ], more: "em7" },
 /* S. 19 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [[2, 9], [5, 7], [10, 9], [7, 7]].map(([n, k]) => ({ e: [EM.mz(n, k)] })) },
    { lv: 1, txt: "", cols: 2, items: [{ e: ["6 · 9 = [60] − [6] = [54]"] }, { e: [MZ(6, 7)] }, { e: [MZ(9, 7)] }, { e: [MZ(4, 9)] }] },
    { lv: 2, txt: "", cols: 2, items: [{ e: [EM.mz(5, 7), "7 mehr!", MZ(6, 7)], small: true }, { e: [EM.mz(10, 9), "9 weniger!", MZ(9, 9)], small: true }] },
    { lv: 1, txt: "Ergänze.", cols: 2, items: [[6, 9], [7, 7], [9, 9], [3, 7]].map(([n, k]) => ({ e: [`[${n}] · ${k} = ${n * k}`] })) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Eine Woche hat 7 Tage. Lena hat 3 Wochen Ferien.", "Frage: Wie viele Tage sind es?", "Lösung: [3] · [7] = [21]", "Antwort: Es sind [21] Tage."], small: true }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann die Blitzaufgaben der 9er- und der 7er-Reihe.", "Ich nutze den 9er-Trick.", "Ich rechne die 7er-Reihe mit 5 und 2."] },
   ] },
];

const MORE = {
  em9: { cols: 3, gen: () => ({ e: [EM.mz(rnd(1, 10), 9)] }) },
  em7: { cols: 3, gen: () => ({ e: [EM.mz(rnd(1, 10), 7)] }) },
};
