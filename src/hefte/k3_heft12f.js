/* Klasse 3 · Heft 12 F · Dividieren wiederholen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft12F_Dividieren_wiederholen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft12f", nr: "12 F", klasse: 3, version: 1,
  title: "Dividieren wiederholen",
  sub: "Aufteilen, Punktefeld, Umkehraufgabe, Probe · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Frage dich: Wie oft passt die Zahl hinein? Welche Malaufgabe kennst du?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Aufteilen mit Bildern → Reihen im Punktefeld → Kernaufgaben geteilt durch 2, 5, 10 → Geteilt, denn mal → Umkehraufgabe → Aufgabenfamilie mit Beispiel → Zahlenhäuser → Probe → gemischt üben."],
    ["Typische Hürden", "Viele Kinder raten beim Teilen. Fragen Sie konsequent: Wie oft passt 4 in 20? Welche Malaufgabe kennst du? Bei der Aufgabenfamilie werden oft Teiler und Ergebnis vertauscht; das Punktefeld (Reihen und Spalten) hilft, die beiden Geteiltaufgaben zu unterscheiden."],
    ["Interaktive Umsetzung", "Beim Aufteilen sind die Gruppen schon eingekreist (auf Tellern); das Kind zählt und rechnet. „Richtig oder falsch“ wird angetippt."],
  ],
};
const DV = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} : ${p(b, "b")} = ${p(a / b, "r")}`; };
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const TEIL = (n, g, ex) => ({ grp: GRP("teller", "🍎", Array(n / g).fill(g)), e: [ex ? DV(n, g, "abr") : DV(n, g)], ex, lab: `Aufteilen ${n} : ${g}` });
const REIH = (n, g, ex) => ({ arr: ARR(n / g, g), e: [ex ? DV(n, g, "abr") : DV(n, g)], ex, lab: `Reihen ${n} : ${g}` });
const DENN = (a, b, ex) => ({ e: [ex ? `${a} : ${b} = ${a / b}, denn ${a / b} · ${b} = ${a}` : `${a} : ${b} = [${a / b}], denn [${a / b}] · ${b} = ${a}`], ex });
const UMK = (a, b, ex) => ({ e: [MU(a, b, ex ? "abr" : "ab"), ex ? DV(a * b, b, "abr") : `[${a * b}] : [${b}] = [${a}]`], ex, small: true, lab: `Umkehr ${a} · ${b}` });
const HAUS4 = (a, b, given = "all") => ({ haus: { top: given === "all" ? `${a} · ${b} = ${a * b}` : given === "roof" ? `${a} und ${b} → ?` : "", rows: [MU(a, b), MU(b, a), DV(a * b, a), DV(a * b, b)] }, lab: `Zahlenhaus ${a} ${b}` });
const PROBE = (a, b, ex) => ({ e: [ex ? `${DV(a, b, "abr")}   P: ${a / b} · ${b} = ${a}` : `${DV(a, b)}   P: [${a / b}] · ${b} = [${a}]`], ex, small: true });
const RF = (a, b, r) => ({ e: [`${a} : ${b} = ${r}`, `P: ${r} · ${b} = [${r * b}]`], choice: { q: "", opts: ["richtig", "falsch"], ok: r * b === a ? 0 : 1 }, small: true, lab: `Prüfe ${a} : ${b} = ${r}` });
const TAB = (k, list) => ({ head: [":", String(k)], ex: [], rows: list.map(n => [String(n), `[${n / k}]`]) });

const PAGES = [
 /* S. 2 */
 { t: "Aufteilen",
   tip: { l: ["12 Äpfel. Immer 3 auf einen Teller."], vis: { grp: GRP("teller", "🍎", [3, 3, 3, 3]) }, r: ["12 : 3 = 4. Es sind 4 Teller."] },
   tasks: [
    { lv: 1, mat: true, txt: "Immer gleich viele auf einen Teller. Rechne.", cols: 2, items: [[10, 2], [15, 5], [12, 4], [18, 3]].map(([n, g], i) => TEIL(n, g, i === 0)) },
    { lv: 1, txt: "", cols: 2, items: [[14, 2], [20, 5]].map(([n, g]) => TEIL(n, g)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[10, 2], [30, 5], [35, 5], [18, 2], [4, 2], [12, 2], [20, 2], [15, 5], [6, 2]]) },
    { lv: 2, txt: "", cols: 3, items: L([[16, 2], [40, 10], [90, 10], [12, 2], [18, 2], [60, 10]]) },
   ], more: "blitz" },
 /* S. 3 */
 { t: "Teilen im Punktefeld",
   tip: { l: ["15 : 5 — Wie viele Reihen mit 5 Punkten?"], vis: { arr: ARR(3, 5) }, eq: "15 : 5 = 3", r: ["3 Reihen. Also 15 : 5 = 3."] },
   tasks: [
    { lv: 1, txt: "Wie viele Reihen?", cols: 3, items: [[10, 5], [20, 5], [6, 2], [10, 2], [20, 10], [40, 10]].map(([n, g], i) => REIH(n, g, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: [[15, 5], [12, 2], [30, 10]].map(([n, g]) => REIH(n, g)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[60, 10], [45, 5], [25, 5], [20, 5], [6, 2], [15, 5], [70, 10], [4, 2], [35, 5]]) },
   ], more: "blitz" },
 /* S. 4 */
 { t: "Geteilt durch 2, 5 und 10",
   tip: { l: ["Geteilt durch 2, 5 und 10 sind Blitzaufgaben."], eq: "20 : 10 = 2<br>20 : 5 = 4<br>20 : 2 = 10", r: ["Ich denke an die Malaufgabe."] },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: [2, 4, 6, 8, 10].flatMap(r => [[2 * r, 2], [5 * r, 5], [10 * r, 10]]).map(([a, b]) => ({ e: [DV(a, b)] })) },
    { lv: 1, txt: "", cols: 3, items: L([[14, 2], [35, 5], [70, 10], [18, 2], [45, 5], [90, 10]]) },
    { lv: 2, txt: "Gemischt.", cols: 3, items: L([[16, 2], [45, 5], [15, 5], [10, 2], [5, 5], [20, 5], [40, 5], [6, 2], [25, 5]]) },
   ], more: "blitz" },
 /* S. 5 */
 { t: "Geteilt, denn mal",
   tip: { l: ["12 : 4 = ? Ich frage: Wie oft passt 4 in 12?"], eq: "12 : 4 = 3<br>denn 3 · 4 = 12", r: ["3 · 4 = 12. Also 3."] },
   tasks: [
    { lv: 1, txt: "Rechne und schreibe die Malaufgabe.", cols: 2, items: [[12, 4], [20, 5], [14, 2], [18, 3], [24, 4], [30, 5], [16, 2], [21, 3]].map(([a, b], i) => DENN(a, b, i === 0)) },
    { lv: 2, txt: "", cols: 2, items: [[35, 7], [24, 6], [40, 8], [27, 9], [28, 7], [36, 6]].map(([a, b]) => DENN(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[48, 8], [63, 9], [42, 7], [54, 6]].map(([a, b]) => DENN(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[60, 10], [8, 2], [14, 7], [12, 3], [24, 8], [9, 3]]) },
   ], more: "alle" },
 /* S. 6 */
 { t: "Umkehraufgaben",
   tip: { l: ["Aus der Malaufgabe wird die Umkehraufgabe."], eq: "4 · 5 = 20<br>20 : 5 = 4", r: ["Die Zahlen bleiben gleich, nur andersherum."] },
   tasks: [
    { lv: 1, txt: "Schreibe immer die Umkehraufgabe.", cols: 3, items: [[4, 5], [3, 2], [6, 5], [2, 10], [7, 2], [5, 5], [8, 10], [9, 2], [3, 5]].map(([a, b], i) => UMK(a, b, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[6, 3], [4, 7], [8, 4], [3, 9], [7, 6], [9, 8]].map(([a, b]) => UMK(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[10, 2], [40, 5], [42, 7], [100, 10], [45, 9], [36, 6]]) },
   ], more: "alle" },
 /* S. 7 */
 { t: "Aufgabenfamilien",
   tip: { l: ["4 Aufgaben gehören zusammen."], vis: { arr: ARR(2, 5) }, eq: "2 · 5 = 10 · 5 · 2 = 10<br>10 : 5 = 2 · 10 : 2 = 5", r: ["Das ist eine Aufgabenfamilie."] },
   tasks: [
    { lv: 1, txt: "Rechne die Aufgaben im Zahlenhaus.", cols: 2, items: [[2, 5], [3, 5], [2, 7], [4, 10]].map(([a, b]) => HAUS4(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [[3, 4], [6, 2]].map(([a, b]) => HAUS4(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[56, 8], [9, 3], [27, 3], [40, 8], [20, 5], [10, 5], [24, 6], [56, 7], [42, 6]]) },
   ], more: "alle" },
 /* S. 8 */
 { t: "Zahlenhäuser",
   tasks: [
    { lv: 1, txt: "Schreibe die vier Aufgaben selbst.", cols: 2, items: [[5, 4], [3, 6], [4, 8], [7, 3]].map(([a, b]) => HAUS4(a, b)) },
    { lv: 2, txt: "Eine Zahl fehlt im Dach.", cols: 2, items: [[6, 5], [9, 3]].map(([a, b]) => HAUS4(a, b, "roof")) },
    { lv: 3, txt: "", cols: 2, items: [[6, 7], [8, 8]].map(([a, b]) => HAUS4(a, b, "roof")) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[42, 7], [56, 7], [6, 2], [21, 7], [12, 6], [8, 4]]) },
   ], more: "alle" },
 /* S. 9 */
 { t: "Probe",
   tip: { l: ["20 : 4 = 5. Stimmt das?"], eq: "20 : 4 = 5<br>P: 5 · 4 = 20", r: ["Ich rechne mal. Kommt 20 heraus, stimmt es."] },
   tasks: [
    { lv: 1, txt: "Rechne und mache die Probe.", cols: 2, items: [[20, 4], [10, 2], [30, 5], [40, 10], [18, 2], [25, 5], [12, 3], [24, 6], [28, 4], [36, 9]].map(([a, b], i) => PROBE(a, b, i === 0)) },
    { lv: 1, txt: "Richtig oder falsch? Prüfe mit der Probe.", cols: 2, items: [RF(15, 3, 5), RF(24, 4, 8), RF(35, 7, 5), RF(42, 6, 6)] },
    { lv: 2, txt: "Rechne und mache die Probe.", cols: 2, items: [[48, 8], [63, 7], [56, 7], [54, 9]].map(([a, b]) => PROBE(a, b)) },
   ], more: "alle" },
 /* S. 10 */
 { t: "Dividieren",
   tip: { l: ["dividieren = geteilt rechnen"], eq: "18 : 3 = 6", r: ["Ich dividiere 18 durch 3."] },
   tasks: [
    { lv: 1, txt: "Dividiere. Welche Zahl bleibt übrig? 2 · 3 · 3 · 4 · 4 · 6 · 6 · 7 · 8 · 9", cols: 3, items: L([[8, 2], [15, 5], [30, 10], [12, 2], [40, 5], [60, 10], [6, 3], [16, 4], [21, 3]]) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [9]"] }] },
    { lv: 2, txt: "Dividiere.", cols: 3, items: L([[24, 3], [32, 4], [30, 6], [28, 4], [27, 3], [42, 6], [35, 7], [81, 9], [27, 9]]) },
   ], more: "alle" },
 /* S. 11 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Fülle die Tabellen aus.", tables: [TAB(2, [10, 20, 40]), TAB(5, [15, 25, 45]), TAB(10, [30, 60, 90])] },
    { lv: 2, txt: "", tables: [TAB(4, [12, 24, 36]), TAB(6, [18, 30, 42]), TAB(7, [21, 35, 49])] },
    { lv: 2, txt: "Welche Zahl fehlt?", cols: 3, items: [[24, 3], [27, 3], [56, 7], [63, 9], [36, 9], [54, 9]].map(([a, r]) => ({ e: [`${a} : [${a / r}] = ${r}`] })) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[28, 4], [63, 9], [24, 3], [40, 10], [56, 8], [30, 5]]) },
   ], more: "alle" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[14, 2], [35, 5], [60, 10], [24, 4], [18, 3], [42, 6]]) },
    { lv: 1, txt: "Geteilt, denn mal.", cols: 2, items: [DENN(28, 7), DENN(32, 8)] },
    { lv: 1, txt: "Schreibe die Umkehraufgabe.", cols: 3, items: [[5, 7], [6, 4], [8, 3]].map(([a, b]) => UMK(a, b)) },
    { lv: 1, txt: "Zahlenhäuser.", cols: 2, items: [HAUS4(4, 6), HAUS4(3, 7)] },
    { lv: 1, txt: "Probe.", cols: 2, items: [PROBE(36, 4), PROBE(45, 9)] },
    { lv: 1, txt: "Aufteilen.", cols: 2, items: [TEIL(16, 4), TEIL(15, 3)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich teile im Punktefeld.", "Ich nutze die Malaufgabe.", "Ich mache die Probe."] },
   ] },
];

const MORE = {
  blitz: { cols: 3, gen: () => { const b = pick([2, 5, 10]); return { e: [DV(b * rnd(1, 10), b)] }; } },
  alle: { cols: 3, gen: () => { const b = rnd(2, 9); return { e: [DV(b * rnd(2, 10), b)] }; } },
};
