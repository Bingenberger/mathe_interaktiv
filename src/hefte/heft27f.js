/* Heft 27 F · Einmaleins mit 3 und 6 (Förderheft, lila Eule)
   Quelle: Mathe2_Heft27F_Einmaleins_3_und_6.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Wiederkehrende Seiten kommen aus dem Engine-Baukasten EM (sprich, blitz1, blitz2, mehr, weniger, ganz, uebung). */
const HEFT = {
  id: "heft27f", nr: "27 F", version: 1,
  title: "Einmaleins mit 3 und 6",
  sub: "Blitzaufgaben, eine Reihe mehr oder weniger, 6 ist das Doppelte von 3 · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Welche Blitzaufgabe (⚡) hilft? Dann eine Reihe mehr oder weniger.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Bild und Sprache („2 Tüten mit je 3 Äpfeln“) → Blitzaufgaben einzeln mit Begründung (1 ·, 2 · verdoppeln, 10 ·, 5 · als Hälfte, Quadrataufgabe) → Blitzaufgaben üben → bei der 6er-Reihe: Verdoppeln der 3er-Reihe und Zerlegen in 5 und 1 → eine Reihe mehr → eine Reihe weniger → die ganze Reihe mit vorgegebenen Blitzaufgaben → Übungen."],
    ["Einmaleins-Tafel", "Im Papierheft tragen die Kinder die Reihen in die große Tafel in Heft 25 F ein. Im interaktiven Heft steht dazu auf der Seite „Die 3er- und die 6er-Reihe“ eine eigene Tabelle."],
    ["Typische Hürden", "Die Reihe wird zählend aufgesagt (3, 6, 9 …) statt über Blitzaufgaben abgeleitet: immer fragen „Welche Blitzaufgabe hilft?“. · Bei „eine Reihe mehr“ wird nur 1 addiert. · Beim Verdoppeln großer Zahlen (2 · 36) Zehner und Einer getrennt verdoppeln."],
  ],
};
const MZ = (n, k) => `${n} · ${k} = [${n * k}]`;

const PAGES = [
 EM.sprich(3, "tuete", "🍎", "Tüten", "Äpfeln"),
 EM.blitz1(3),
 EM.blitz2(3),
 EM.mehr(3),
 EM.weniger(3),
 EM.ganz(3, [[4, 3], [6, 5], [7, 5], [8, 10], [9, 10]], [5, 8, 28, 20, 9, 24, 6, 27, 4, 12]),
 EM.uebung(3, ["Ein Dreirad hat 3 Räder. Im Kindergarten stehen 7 Dreiräder.", 7, "Räder"]),
 EM.sprich(6, "schachtel", "🥚", "Kartons", "Eiern"),
 EM.blitz1(6),
 EM.blitz2(6),
 /* S. 12 */
 { t: "6 ist das Doppelte von 3",
   tip: { l: ["6 ist das Doppelte von 3."], eq: "3 · 3 = 9<br>3 · 6 = 9 + 9 = 18" },
   tasks: [
    { lv: 1, txt: "Rechne erst mal 3. Verdopple dann.", cols: 2, items: [3, 4, 6, 7, 8, 9].map(n => ({ e: [MZ(n, 3), `${n} · 6 = [${3 * n}] + [${3 * n}] = [${6 * n}]`] })) },
    { lv: 1, txt: "Verdopple.", cols: 3, items: [12, 16, 24, 14, 18, 20].map(n => ({ e: [`${n} + ${n} = [${2 * n}]`] })) },
    { lv: 1, txt: "Erst 3, dann 6.", cols: 3, items: [5, 10, 2].map(n => ({ e: [MZ(n, 3), MZ(n, 6)] })) },
   ], more: "em6" },
 /* S. 13 */
 { t: "Einmaleins der 6: 5 und 1",
   tip: { l: ["6 = 5 + 1"], vis: { arr: ARR(4, 6) }, eq: "4 · 6 = 4 · 5 + 4 · 1<br>= 20 + 4 = 24", r: ["Die Lücke im Punktefeld hilft."] },
   tasks: [
    { lv: 1, txt: "Teile das Punktefeld: erst die 5, dann die 1.", cols: 2, items: [3, 6, 7, 8].map((n, i) => ({ arr: ARR(n, 6), e: [i ? MZ(n, 5) : `${n} · 5 = ${5 * n}`, i ? MZ(n, 1) : `${n} · 1 = ${n}`, i ? MZ(n, 6) : `${n} · 6 = ${6 * n}`], ex: i === 0, lab: `${n} · 6 zerlegen` })) },
    { lv: 2, txt: "Rechne genauso.", cols: 2, items: [4, 9, 2, 5].map(n => ({ e: [`${n} · 6 = [${5 * n}] + [${n}] = [${6 * n}]`] })) },
    { lv: 3, txt: "Finde einen anderen Weg für 7 · 6.", cols: 1, items: [{ e: ["7 · 6 = 10 · 6 − 3 · 6 = [60] − [18] = [42]"] }] },
    { lv: 1, txt: "", cols: 3, items: [3, 6, 8, 4, 7, 9].map(n => ({ e: [MZ(n, 6)] })) },
   ], more: "em6" },
 EM.mehr(6),
 EM.weniger(6),
 EM.ganz(6, [[3, 2], [4, 5], [7, 6], [8, 6], [9, 10]], [18, 53, 38, 60, 36, 51, 16, 24, 22, 54]),
 EM.uebung(6, ["Ein Käfer hat 6 Beine. Auf dem Blatt sitzen 4 Käfer.", 4, "Beine"]),
 /* S. 18 */
 { t: "Die 3er- und die 6er-Reihe",
   tip: { l: ["Die 6er-Reihe ist das Doppelte der 3er-Reihe."], eq: "3 · 3 = 9<br>3 · 6 = 18", r: ["9 + 9 = 18"] },
   tasks: [
    { lv: 1, txt: "Rechne. Was fällt dir auf?", tables: [{ head: ["·", ...range(1, 10).map(String)], ex: [], rows: [3, 6].map(k => [String(k), ...range(1, 10).map(n => `[${n * k}]`)]) }] },
    { lv: 2, txt: "", cols: 1, items: [{ choice: { q: "Die 6er-Ergebnisse sind …", opts: ["doppelt so groß wie die 3er-Ergebnisse.", "3 mehr als die 3er-Ergebnisse."], ok: 0 } }] },
    { lv: 1, txt: "Tippe die Ergebnisse der 6er-Reihe an. Die 3er-Reihe ist schon grau.", cols: 1, items: [{ pk: { ...PK(range(1, 100), range(1, 10).map(n => 6 * n)), grid: true, grey: range(1, 10).map(n => 3 * n) }, lab: "6er-Reihe in der Hundertertafel" }] },
    { lv: 2, txt: "Halbiere: von der 6er-Reihe zur 3er-Reihe.", cols: 2, items: [4, 7].map(n => ({ e: [`${n} · 6 = ${6 * n}, also ${n} · 3 = [${3 * n}]`] })) },
   ], more: "em6" },
 /* S. 19 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[2, 3], [5, 3], [10, 6], [2, 6], [3, 3], [6, 6]].map(([n, k]) => ({ e: [EM.mz(n, k)] })) },
    { lv: 1, txt: "", cols: 2, items: [[4, 3], [7, 3], [9, 6], [4, 6]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 2, txt: "", cols: 2, items: [{ e: [EM.mz(5, 3), "3 mehr!", MZ(6, 3)], small: true }, { e: [EM.mz(10, 6), "6 weniger!", MZ(9, 6)], small: true }] },
    { lv: 1, txt: "Ergänze.", cols: 2, items: [[6, 3], [7, 6], [9, 3], [3, 6]].map(([n, k]) => ({ e: [`[${n}] · ${k} = ${n * k}`] })) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Ein Käfer hat 6 Beine. Auf dem Blatt sitzen 4 Käfer.", "Frage: Wie viele Beine sind es?", "Lösung: [4] · [6] = [24]", "Antwort: Es sind [24] Beine."], small: true }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann die Blitzaufgaben der 3er- und der 6er-Reihe.", "Ich rechne eine Reihe mehr oder weniger.", "Ich verdopple die 3er-Reihe zur 6er-Reihe."] },
   ] },
];

const MORE = {
  em3: { cols: 3, gen: () => ({ e: [EM.mz(rnd(1, 10), 3)] }) },
  em6: { cols: 3, gen: () => ({ e: [EM.mz(rnd(1, 10), 6)] }) },
};
