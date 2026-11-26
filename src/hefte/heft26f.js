/* Heft 26 F · Einmaleins mit 4 und 8 (Förderheft, lila Eule)
   Quelle: Mathe2_Heft26F_Einmaleins_4_und_8.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Wiederkehrende Seiten kommen aus dem Engine-Baukasten EM (sprich, blitz1, blitz2, mehr, weniger, ganz, uebung). */
const HEFT = {
  id: "heft26f", nr: "26 F", version: 1,
  title: "Einmaleins mit 4 und 8",
  sub: "Blitzaufgaben, eine Reihe mehr oder weniger, 8 ist das Doppelte von 4 · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Welche Blitzaufgabe (⚡) hilft? Dann eine Reihe mehr oder weniger.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Bild und Sprache („2 Kästen mit je 4 Blumen“) → Blitzaufgaben einzeln mit Begründung (1 ·, 2 · verdoppeln, 10 ·, 5 · als Hälfte, Quadrataufgabe) → Blitzaufgaben üben → bei der 8er-Reihe: Verdoppeln der 4er-Reihe und Zerlegen in 5 und 3 → eine Reihe mehr → eine Reihe weniger → die ganze Reihe mit vorgegebenen Blitzaufgaben → Übungen."],
    ["Einmaleins-Tafel", "Im Papierheft tragen die Kinder die Reihen in die große Tafel in Heft 25 F ein. Im interaktiven Heft steht dazu auf der Seite „Die 4er- und die 8er-Reihe“ eine eigene Tabelle."],
    ["Typische Hürden", "Die Reihe wird zählend aufgesagt (4, 8, 12 …) statt über Blitzaufgaben abgeleitet: immer fragen „Welche Blitzaufgabe hilft?“. · Bei „eine Reihe mehr“ wird nur 1 addiert. · Beim Verdoppeln großer Zahlen (2 · 36) Zehner und Einer getrennt verdoppeln."],
  ],
};
const MZ = (n, k) => `${n} · ${k} = [${n * k}]`;

const PAGES = [
 EM.sprich(4, "schachtel", "🌸", "Kästen", "Blumen"),
 EM.blitz1(4),
 EM.blitz2(4),
 EM.mehr(4),
 EM.weniger(4),
 EM.ganz(4, [[3, 2], [6, 5], [7, 5], [8, 10], [9, 10]], [7, 28, 6, 34, 36, 20, 15, 40, 24, 38]),
 EM.uebung(4, ["Ein Hund hat 4 Beine. Im Park spielen 6 Hunde.", 6, "Beine"]),
 EM.sprich(8, "schachtel", "🍪", "Schachteln", "Keksen"),
 EM.blitz1(8),
 EM.blitz2(8),
 /* S. 12 */
 { t: "8 ist das Doppelte von 4",
   tip: { l: ["8 ist das Doppelte von 4."], eq: "3 · 4 = 12<br>3 · 8 = 12 + 12 = 24" },
   tasks: [
    { lv: 1, txt: "Rechne erst mal 4. Verdopple dann.", cols: 2, items: [3, 4, 6, 7, 8, 9].map(n => ({ e: [MZ(n, 4), `${n} · 8 = [${4 * n}] + [${4 * n}] = [${8 * n}]`] })) },
    { lv: 1, txt: "Verdopple.", cols: 3, items: [12, 16, 24, 14, 18, 20].map(n => ({ e: [`${n} + ${n} = [${2 * n}]`] })) },
    { lv: 1, txt: "Erst 4, dann 8.", cols: 3, items: [5, 10, 2].map(n => ({ e: [MZ(n, 4), MZ(n, 8)] })) },
   ], more: "em8" },
 /* S. 13 */
 { t: "Einmaleins der 8: 5 und 3",
   tip: { l: ["8 = 5 + 3"], vis: { arr: ARR(4, 8) }, eq: "4 · 8 = 4 · 5 + 4 · 3<br>= 20 + 12 = 32", r: ["Die Lücke im Punktefeld hilft."] },
   tasks: [
    { lv: 1, txt: "Teile das Punktefeld: erst die 5, dann die 3.", cols: 2, items: [3, 6, 7, 8].map((n, i) => ({ arr: ARR(n, 8), e: [i ? MZ(n, 5) : `${n} · 5 = ${5 * n}`, i ? MZ(n, 3) : `${n} · 3 = ${3 * n}`, i ? MZ(n, 8) : `${n} · 8 = ${8 * n}`], ex: i === 0, lab: `${n} · 8 zerlegen` })) },
    { lv: 2, txt: "Rechne genauso.", cols: 2, items: [4, 9, 2, 5].map(n => ({ e: [`${n} · 8 = [${5 * n}] + [${3 * n}] = [${8 * n}]`] })) },
    { lv: 3, txt: "Finde einen anderen Weg für 7 · 8.", cols: 1, items: [{ e: ["7 · 8 = 10 · 8 − 3 · 8 = [80] − [24] = [56]"] }] },
    { lv: 1, txt: "", cols: 3, items: [3, 6, 8, 4, 7, 9].map(n => ({ e: [MZ(n, 8)] })) },
   ], more: "em8" },
 EM.mehr(8),
 EM.weniger(8),
 EM.ganz(8, [[3, 2], [4, 5], [6, 5], [7, 8], [9, 8]], [56, 29, 51, 48, 32, 53, 30, 46, 24, 16]),
 EM.uebung(8, ["Eine Spinne hat 8 Beine. Im Netz sitzen 3 Spinnen.", 3, "Beine"]),
 /* S. 18 */
 { t: "Die 4er- und die 8er-Reihe",
   tip: { l: ["Die 8er-Reihe ist das Doppelte der 4er-Reihe."], eq: "3 · 4 = 12<br>3 · 8 = 24", r: ["12 + 12 = 24"] },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", tables: [{ head: ["·", ...range(1, 10).map(String)], ex: [], rows: [4, 8].map(k => [String(k), ...range(1, 10).map(n => `[${n * k}]`)]) }] },
    { lv: 2, txt: "", cols: 1, items: [{ choice: { q: "Die 8er-Ergebnisse sind …", opts: ["doppelt so groß wie die 4er-Ergebnisse.", "4 mehr als die 4er-Ergebnisse."], ok: 0 } }] },
    { lv: 1, txt: "Tippe die Ergebnisse der 8er-Reihe an. Die 4er-Reihe ist schon grau.", cols: 1, items: [{ pk: { ...PK(range(1, 100), range(1, 10).map(n => 8 * n)), grid: true, grey: range(1, 10).map(n => 4 * n) }, lab: "8er-Reihe in der Hundertertafel" }] },
    { lv: 2, txt: "Halbiere: von der 8er-Reihe zur 4er-Reihe.", cols: 2, items: [4, 7].map(n => ({ e: [`${n} · 8 = ${8 * n}, also ${n} · 4 = [${4 * n}]`] })) },
   ], more: "em8" },
 /* S. 19 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[2, 4], [5, 4], [10, 8], [2, 8], [4, 4], [5, 8]].map(([n, k]) => ({ e: [EM.mz(n, k)] })) },
    { lv: 1, txt: "", cols: 2, items: [[3, 4], [6, 4], [9, 8], [4, 8]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 2, txt: "", cols: 2, items: [{ e: [EM.mz(5, 4), "4 mehr!", MZ(6, 4)], small: true }, { e: [EM.mz(10, 8), "8 weniger!", MZ(9, 8)], small: true }] },
    { lv: 1, txt: "Ergänze.", cols: 2, items: [[6, 4], [7, 8], [9, 4], [3, 8]].map(([n, k]) => ({ e: [`[${n}] · ${k} = ${n * k}`] })) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Eine Spinne hat 8 Beine. Im Netz sitzen 3 Spinnen.", "Frage: Wie viele Beine sind es?", "Lösung: [3] · [8] = [24]", "Antwort: Es sind [24] Beine."], small: true }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann die Blitzaufgaben der 4er- und der 8er-Reihe.", "Ich rechne eine Reihe mehr oder weniger.", "Ich verdopple die 4er-Reihe zur 8er-Reihe."] },
   ] },
];

const MORE = {
  em4: { cols: 3, gen: () => ({ e: [EM.mz(rnd(1, 10), 4)] }) },
  em8: { cols: 3, gen: () => ({ e: [EM.mz(rnd(1, 10), 8)] }) },
};
