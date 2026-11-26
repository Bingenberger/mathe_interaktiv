/* Heft 19 F · Tauschaufgaben und Verdoppeln (Förderheft, lila Eule)
   Quelle: Mathe2_Heft19F_Tauschaufgaben_und_Verdoppeln.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   FMIR(n) = Spiegelbild malen · VERB = „Verbinde Aufgabe und Tauschaufgabe“ als Auswahl */
const HEFT = {
  id: "heft19f", nr: "19 F", version: 1,
  title: "Tauschaufgaben und Verdoppeln",
  sub: "Aufgabe und Tauschaufgabe, das Doppelte · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Lege mit Plättchen. Die Tauschaufgabe hat dasselbe Ergebnis.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Punktefeld wirklich drehen → Aufgabe und Tauschaufgabe am Bild → Tauschaufgaben rechnen und zuordnen → Verdoppeln mit Plättchen und Spiegel → Verdoppeln als „2 mal“ → Verdopplungstabelle (erst bis 5 und 10, dann bis 9)."],
    ["Typische Hürden", "Kinder glauben, beim Drehen ändere sich die Anzahl: nachzählen lassen. · Verdoppeln wird mit „plus 2“ verwechselt (Doppelte von 4 = 6): Plättchen legen und spiegeln. · Doppelte über 10 (6–9) erst angehen, wenn 1–5 und 10 sicher sind."],
    ["Interaktive Umsetzung", "„Male das Spiegelbild“ / „Male noch einmal so viele“: in der unteren Reihe genauso viele Felder antippen, direkt unter den oberen. „Verbinde“: zu jeder Aufgabe die passende Tauschaufgabe antippen."],
  ],
};
const APF = "🍎", KEK = "🍪", STE = "⭐";
const MZ = (a, b) => `${a} · ${b} = [${a * b}]`;
const TAU = (a, b, ex) => ({ e: [ex ? `${a} · ${b} = ${a * b}` : MZ(a, b), ex ? `${b} · ${a} = ${a * b}` : `[${b}] · [${a}] = [${a * b}]`], ex });
const TAU2 = (a, b, ex) => ({ e: [ex ? `${a} · ${b} = ${a * b}` : MZ(a, b), ex ? `${b} · ${a} = ${a * b}` : MZ(b, a)], ex });
const DREH = (a, b, ex) => ({ multi: [{ arr: ARR(a, b) }, { arr: ARR(b, a) }], e: [ex ? `${a} · ${b} = ${a * b}` : MZ(a, b), ex ? `${b} · ${a} = ${a * b}` : MZ(b, a)], ex, lab: `Drehen ${a} · ${b}` });
const BILD2 = (c1, n1, c2, n2, it, ex) => ({ multi: [{ grp: GRP(c1, it, n1) }, { grp: GRP(c2, it, n2) }], e: [ex ? `${n1.length} · ${n1[0]} = ${n1.length * n1[0]}` : MZ(n1.length, n1[0]), ex ? `${n2.length} · ${n2[0]} = ${n2.length * n2[0]}` : MZ(n2.length, n2[0])], ex, lab: `Bild ${n1.length} · ${n1[0]}` });
const VERB = (left, right, ok) => left.map((l, i) => ({ choice: { q: `${l}  gehört zu`, opts: right, ok: ok[i], hint: "Die Tauschaufgabe hat dieselben Zahlen, nur vertauscht." } }));
const SPIEG = (n, ex, mal) => ({ f: FMIR(n), e: [ex ? `${n} + ${n} = ${2 * n}` : `${n} + ${n} = [${2 * n}]`, ...(mal ? [ex ? `2 · ${n} = ${2 * n}` : `2 · ${n} = [${2 * n}]`] : [])], ex, lab: `Spiegelbild ${n}` });
const DOP = l => l.map(n => ({ e: [`Das Doppelte von ${n} ist [${2 * n}].`], small: true }));

const PAGES = [
 /* S. 2 */
 { t: "Punktefelder drehen", foot: "Ein Punktefeld auf Papier legen und wirklich drehen.",
   tip: { l: ["Ich drehe das Blatt."], multi: [{ arr: ARR(2, 3) }, { arr: ARR(3, 2) }], r: ["Es sind immer noch 6 Punkte."] },
   tasks: [
    { lv: 1, mat: true, txt: "Schreibe die Aufgabe und die Tauschaufgabe.", cols: 1, items: [DREH(2, 3, true), DREH(2, 4), DREH(2, 5)] },
    { lv: 1, txt: "Rechne. Schreibe die Tauschaufgabe.", cols: 2, items: [TAU(2, 2), TAU(3, 5)] },
   ], more: "tausch" },
 /* S. 3 */
 { t: "Aufgabe und Tauschaufgabe",
   merk: "Aufgabe und Tauschaufgabe haben dasselbe Ergebnis.",
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabe und die Tauschaufgabe.", cols: 1, items: [BILD2("teller", [3, 3], "teller", [2, 2, 2], APF, true), BILD2("tuete", [4, 4, 4], "tuete", [3, 3, 3, 3], KEK), BILD2("glas", [5, 5], "glas", [2, 2, 2, 2, 2], STE)] },
    { lv: 1, txt: "Rechne. Schreibe die Tauschaufgabe.", cols: 2, items: [TAU(2, 6), TAU(4, 5)] },
    { lv: 1, txt: "Verbinde Aufgabe und Tauschaufgabe: Tippe die passende an.", cols: 1, items: VERB(["2 · 4", "5 · 2", "3 · 10"], ["2 · 5", "10 · 3", "4 · 2"], [2, 0, 1]) },
   ], more: "tausch" },
 /* S. 4 */
 { t: "Tauschaufgaben",
   tasks: [
    { lv: 1, txt: "Rechne. Die Tauschaufgabe hat dasselbe Ergebnis.", cols: 3, items: [[2, 3], [5, 2], [3, 4], [10, 2], [2, 4], [3, 5]].map(([a, b], i) => TAU2(a, b, i === 0)) },
    { lv: 1, txt: "Verbinde Aufgabe und Tauschaufgabe.", cols: 1, items: VERB(["2 · 3", "4 · 2", "5 · 2"], ["2 · 5", "3 · 2", "2 · 4"], [1, 2, 0]) },
    { lv: 2, txt: "Verbinde Aufgabe und Tauschaufgabe.", cols: 1, items: VERB(["2 · 10", "3 · 5", "4 · 2"], ["5 · 3", "2 · 4", "10 · 2"], [2, 0, 1]) },
    { lv: 1, txt: "Rechne. Schreibe die Tauschaufgabe.", cols: 3, items: [TAU(5, 3), TAU(2, 7), TAU(10, 4)] },
   ], more: "tausch" },
 /* S. 5 */
 { t: "Verdoppeln", foot: "Rechenstreifen mit Wendeplättchen und Spiegel nutzen.",
   tip: { l: ["Ich lege 3 Plättchen.", "Dann lege ich noch einmal 3."], vis: { f: FMIR(3) }, eq: "3 + 3 = 6", r: ["Das Doppelte von 3 ist 6."] },
   tasks: [
    { lv: 1, mat: true, txt: "Male noch einmal so viele: Tippe in der unteren Reihe. Rechne.", cols: 2, items: [SPIEG(3, true), SPIEG(2), SPIEG(4), SPIEG(5)] },
    { lv: 1, txt: "Male das Spiegelbild. Rechne.", cols: 2, items: [SPIEG(1, false, true), SPIEG(2, false, true)] },
    { lv: 1, txt: "", cols: 2, items: DOP([2, 4, 5, 3]) },
    { lv: 1, txt: "", cols: 2, items: DOP([1, 3]) },
   ], more: "dop" },
 /* S. 6 */
 { t: "Verdoppeln",
   tip: { l: ["4 + 4 = 8"], eq: "2 · 4 = 8", r: ["Verdoppeln heißt: 2 mal."] },
   tasks: [
    { lv: 1, txt: "Male das Spiegelbild. Rechne plus und mal.", cols: 2, items: [SPIEG(4, true, true), SPIEG(1, false, true), SPIEG(6, false, true), SPIEG(5, false, true)] },
    { lv: 1, txt: "Male das Spiegelbild. Rechne.", cols: 2, items: [SPIEG(3, false, true), SPIEG(5, false, true)] },
    { lv: 1, txt: "Verdopple.", cols: 3, items: [1, 2, 10].map(n => ({ e: [`${n} + ${n} = [${2 * n}]`, `2 · ${n} = [${2 * n}]`] })) },
   ], more: "dop" },
 /* S. 7 */
 { t: "Verdoppeln üben",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [1, 2, 3, 4, 5, 10].map((n, i) => ({ e: [i ? `${n} + ${n} = [${2 * n}]` : `${n} + ${n} = ${2 * n}`, i ? `2 · ${n} = [${2 * n}]` : `2 · ${n} = ${2 * n}`], ex: i === 0 })) },
    { lv: 1, txt: "Verdopple.", tables: [{ head: ["Zahl", "1", "2", "3", "4", "5", "10"], ex: [], rows: [["Das Doppelte", "2", "[4]", "[6]", "[8]", "[10]", "[20]"]] }] },
    { lv: 2, txt: "Verdopple.", tables: [{ head: ["Zahl", "0", "6", "7", "8", "9"], ex: [], rows: [["Das Doppelte", "[0]", "[12]", "[14]", "[16]", "[18]"]] }] },
    { lv: 1, txt: "", cols: 2, items: DOP([5, 3, 10, 4]) },
    { lv: 1, txt: "Male das Spiegelbild. Rechne.", cols: 2, items: [SPIEG(6, false, true), SPIEG(7, false, true)] },
    { lv: 1, txt: "Rechne. Schreibe die Tauschaufgabe.", cols: 2, items: [TAU(2, 8), TAU(10, 3)] },
   ], more: "dop" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [DREH(2, 4)] },
    { lv: 1, txt: "", cols: 2, items: [TAU2(5, 2), TAU2(3, 10)] },
    { lv: 1, txt: "", cols: 3, items: [3, 5, 4].map(n => ({ e: [`${n} + ${n} = [${2 * n}]`, `2 · ${n} = [${2 * n}]`] })) },
    { lv: 1, txt: "Rechne. Schreibe die Tauschaufgabe.", cols: 2, items: [TAU(2, 3), TAU(5, 2)] },
    { lv: 1, txt: "", cols: 2, items: DOP([4, 2]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde die Tauschaufgabe.", "Ich weiß: Das Ergebnis bleibt gleich.", "Ich kann verdoppeln."] },
   ] },
];

const MORE = {
  tausch: { cols: 3, gen: () => { const a = rnd(2, 10), b = rnd(2, 5); return Math.random() < .5 ? TAU(a, b) : DREH(Math.min(a, 5), b); } },
  dop: { cols: 2, gen: () => { const n = rnd(1, 10); return Math.random() < .5 ? DOP([n])[0] : SPIEG(n, false, true); } },
};
