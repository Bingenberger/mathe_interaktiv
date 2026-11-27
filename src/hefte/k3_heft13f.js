/* Klasse 3 · Heft 13 F · Dividieren mit Rest (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft13F_Dividieren_mit_Rest_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft13f", nr: "13 F", klasse: 3, version: 1,
  title: "Dividieren mit Rest",
  sub: "Verteilen, Rest bestimmen, Rest kontrollieren · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Welche Zahl der Reihe liegt knapp darunter? Der Rest muss kleiner sein als die Zahl, durch die du teilst.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Aufgehen oder nicht (mit Bild) → Rest bei 2 und 5 → Murmeln einpacken mit größeren Teilern → Rest mit Hilfe der Einmaleinsreihe → Muster: Rest wächst um 1 → Rest kontrollieren → Sachaufgaben."],
    ["Typische Hürden", "Häufig ist der Rest größer als der Teiler (14 : 4 = 2 R 6). Lassen Sie die Kinder bei jedem Ergebnis fragen: Passt noch einmal hinein? Bei Sachaufgaben muss der Rest gedeutet werden: Manchmal wird aufgerundet (Gondeln), manchmal bleibt er übrig (Sticker)."],
    ["Interaktive Umsetzung", "Die Gruppen sind schon eingekreist, übrige Dinge liegen daneben. Ergebnis und Rest werden in getrennte Kästchen eingetragen (Rest 0, wenn es aufgeht). „Richtig oder falsch“ wird angetippt."],
  ],
};
const q = (a, b) => Math.floor(a / b), rr = (a, b) => a % b;
const DR = (a, b, ex) => ({ e: [ex ? `${a} : ${b} = ${q(a, b)} R ${rr(a, b)}` : `${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`], ex });
const BILD = (a, b, c, it, ex) => { const g = Array(q(a, b)).fill(b), r = rr(a, b);
  return { grp: GRP(c, it, g), html: r ? `<div style="font-size:22px">übrig: ${it.repeat(r)}</div>` : "", e: [ex ? `${a} : ${b} = ${q(a, b)} Rest ${r}` : `${a} : ${b} = [${q(a, b)}] Rest [${r}]`], ex, lab: `${a} : ${b} mit Rest` }; };
const DENN = (a, b, ex) => ({ e: [ex ? `${a} : ${b} = ${q(a, b)} R ${rr(a, b)}, denn ${a - rr(a, b)} + ${rr(a, b)} = ${a}` : `${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}], denn [${a - rr(a, b)}] + [${rr(a, b)}] = ${a}`], ex, small: true });
const L = list => list.map(([a, b]) => DR(a, b));
const RF = (a, b, qq, r) => ({ e: [`${a} : ${b} = ${qq} R ${r}`], choice: { q: "", opts: ["richtig", "falsch"], ok: qq * b + r === a && r < b ? 0 : 1, hint: "Ist der Rest kleiner als die Zahl, durch die du teilst?" }, small: true, lab: `Prüfe ${a} : ${b}` });
const REIHE = k => ({ e: [`${k}er-Reihe: ` + Array.from({ length: 10 }, (_, i) => k * (i + 1)).join(", ")], small: true, ex: true });
const TXT = t => `<div class="sbox">${t}</div>`;
const SACH = (t, f, a, b, ant, n) => ({ html: TXT(t), e: [`Frage: ${f}`, `Lösung: ${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`, ant.replace("#", `[${n}]`)], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Geht es auf?",
   tip: { l: ["12 Kekse, immer 3 auf einen Teller: Es geht auf."], vis: { grp: GRP("teller", "🍪", [3, 3, 3, 3]) }, eq: "12 : 3 = 4", r: ["13 Kekse: 1 Keks bleibt übrig. 13 : 3 = 4 Rest 1"] },
   tasks: [
    { lv: 1, txt: "Immer 3 auf einen Teller.", cols: 2, items: [12, 13, 14, 15].map((a, i) => BILD(a, 3, "teller", "🍪", i === 0)) },
    { lv: 1, txt: "Immer 4 auf einen Teller.", cols: 2, items: [16, 17, 18, 19].map(a => BILD(a, 4, "teller", "🍪")) },
    { lv: 2, txt: "Rechne. R heißt Rest.", cols: 3, items: L([[13, 5], [88, 10], [13, 10], [31, 5], [18, 5], [45, 10]]) },
    { lv: 3, txt: "", cols: 3, items: L([[17, 2], [26, 10], [44, 5]]) },
   ], more: "r25" },
 /* S. 3 */
 { t: "Rest bei 2 und 5",
   tip: { l: ["Rest, kurz R."], eq: "11 : 2 = 5 R 1", r: ["Bei 2 bleibt höchstens 1 übrig."] },
   tasks: [
    { lv: 1, txt: "Immer 2 Kekse in eine Dose.", cols: 2, items: [7, 9, 11, 13].map((a, i) => BILD(a, 2, "glas", "🍪", i === 0)) },
    { lv: 1, txt: "Immer 5 Kekse in eine Dose.", cols: 2, items: [12, 18, 21, 24].map(a => BILD(a, 5, "glas", "🍪")) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[11, 2], [9, 2], [27, 5], [13, 2], [19, 10], [32, 5]]) },
    { lv: 2, txt: "", cols: 3, items: L([[52, 10], [64, 10], [65, 10], [71, 10], [44, 5], [16, 5]]) },
   ], more: "r25" },
 /* S. 4 */
 { t: "Murmeln einpacken",
   tasks: [
    { lv: 1, txt: "Immer 6 Murmeln in ein Säckchen.", cols: 2, items: [14, 20, 27, 32].map(a => BILD(a, 6, "tuete", "🔵")) },
    { lv: 2, txt: "Immer 7 Murmeln.", cols: 2, items: [16, 25].map(a => BILD(a, 7, "tuete", "🔵")) },
    { lv: 2, txt: "Immer 9 Murmeln.", cols: 2, items: [22, 30].map(a => BILD(a, 9, "tuete", "🔵")) },
   ], more: "rall" },
 /* S. 5 */
 { t: "Die Reihe hilft",
   tip: { l: ["17 : 5. Welche Zahl der 5er-Reihe liegt knapp darunter?"], eq: "15 ist knapp unter 17.<br>17 : 5 = 3 R 2", r: ["15 + 2 = 17. Der Rest ist 2."] },
   tasks: [
    { lv: 1, txt: "Die Reihen helfen dir.", cols: 1, items: [REIHE(5), REIHE(2), REIHE(10)] },
    { lv: 1, txt: "", cols: 2, items: [[17, 5], [13, 5], [24, 5], [36, 5], [11, 2], [15, 2], [23, 10], [47, 10]].map(([a, b], i) => DENN(a, b, i === 0)) },
    { lv: 2, txt: "", cols: 1, items: [REIHE(3), REIHE(4)] },
    { lv: 2, txt: "", cols: 2, items: [[14, 3], [22, 3], [19, 4], [30, 4]].map(([a, b]) => DENN(a, b)) },
    { lv: 3, txt: "", cols: 2, items: [[26, 6], [38, 6], [33, 8], [50, 8]].map(([a, b]) => DENN(a, b)) },
   ], more: "rall" },
 /* S. 6 */
 { t: "Den Rest bestimmen",
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [[29, 3], [38, 6], [45, 7], [52, 8], [61, 9], [35, 4], [44, 6], [58, 7]].map(([a, b]) => DENN(a, b)) },
    { lv: 2, txt: "Was fällt dir auf?", cols: 3, items: [[10, 11, 12, 13].map(a => [a, 2]), [20, 21, 22, 23].map(a => [a, 5]), [30, 31, 32, 33].map(a => [a, 10])].map(l => ({ e: l.map(([a, b]) => `${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`), small: true })) },
    { lv: 2, txt: "", cols: 1, items: [{ choice: { q: "", opts: ["Die erste Zahl wird um 1 größer, der Rest auch.", "Der Rest bleibt immer gleich."], ok: 0 } }] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[69, 9], [14, 6], [43, 7], [54, 7], [13, 4], [6, 5]]) },
   ], more: "rall" },
 /* S. 7 */
 { t: "Übungen mit Rest",
   tasks: [
    { lv: 1, txt: "Rechne. Welches Ergebnis bleibt übrig? 3R1 · 3R2 · 3R2 · 3R3 · 3R4 · 4R1 · 4R2 · 5R6 · 6R1 · 6R2", cols: 3, items: L([[9, 2], [13, 2], [17, 5], [22, 5], [34, 10], [56, 10], [10, 3], [14, 4], [26, 4]]) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Eine Zahl bleibt übrig: [3] R [3]"] }] },
    { lv: 1, txt: "Mal mit, mal ohne Rest.", cols: 3, items: L([[16, 4], [17, 4], [18, 4], [30, 6], [31, 6], [33, 6]]) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[19, 7], [36, 8], [12, 7], [38, 6], [23, 6], [32, 5], [28, 5], [82, 9], [60, 7]]) },
   ], more: "rall" },
 /* S. 8 */
 { t: "Rest kontrollieren",
   tip: { l: ["Der Rest muss kleiner sein als die Zahl, durch die ich teile."], eq: "14 : 4 = 2 R 6 ✗<br>14 : 4 = 3 R 2 ✓", r: ["Rest 6 ist zu groß. Da passt noch eine 4 hinein."] },
   tasks: [
    { lv: 1, txt: "Richtig oder falsch? Tippe an.", cols: 2, items: [RF(14, 4, 2, 6), RF(11, 2, 5, 1), RF(23, 5, 3, 8), RF(19, 3, 6, 1)] },
    { lv: 1, txt: "Verbessere die falschen Aufgaben.", cols: 2, items: L([[14, 4], [23, 5]]) },
    { lv: 2, txt: "Welche Reste sind möglich? Tippe an.", cols: 2, items: [[2, "0 oder 1"], [3, "0, 1 oder 2"], [4, "0, 1, 2 oder 3"], [5, "0, 1, 2, 3 oder 4"]].map(([b, ok]) => { const o = ["0 oder 1", "0, 1 oder 2", "0, 1, 2 oder 3", "0, 1, 2, 3 oder 4"]; return { e: [`geteilt durch ${b} → Rest`], choice: { q: "", opts: o, ok: o.indexOf(ok) }, small: true, lab: `Reste bei ${b}` }; }) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[23, 5], [11, 3], [8, 3], [51, 8], [14, 8], [49, 5]]) },
   ], more: "rall" },
 /* S. 9 */
 { t: "Sachaufgaben mit Rest",
   tip: { l: ["Was mache ich mit dem Rest?"], eq: "🚡 17 : 4 = 4 R 1 → 5 Gondeln", r: ["Bleiben Kinder übrig, brauche ich noch eine Gondel mehr."] },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      SACH("17 Kinder fahren mit der Seilbahn. In eine Gondel passen 4 Kinder.", "Wie viele Gondeln brauchen sie?", 17, 4, "Antwort: Sie brauchen # Gondeln.", 5),
      SACH("Ben hat 22 Murmeln. Er verteilt sie gerecht an 5 Kinder.", "Wie viele Murmeln bekommt jedes Kind?", 22, 5, "Antwort: Jedes Kind bekommt # Murmeln. 2 bleiben übrig.", 4),
      SACH("15 Kinder übernachten im Zeltlager. In ein Zelt passen 4 Kinder.", "Wie viele Zelte braucht man?", 15, 4, "Antwort: Man braucht # Zelte.", 4)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[20, 3], [22, 4], [17, 2], [25, 4], [11, 4], [74, 9]]) },
   ], more: "rall" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Immer 4 in eine Dose.", cols: 1, items: [BILD(18, 4, "glas", "🍪")] },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[11, 2], [23, 5], [37, 10], [14, 3], [22, 4], [29, 6]]) },
    { lv: 1, txt: "Die Reihe hilft.", cols: 2, items: [DENN(17, 4), DENN(26, 5)] },
    { lv: 1, txt: "Richtig oder falsch?", cols: 2, items: [RF(19, 4, 3, 7), RF(19, 4, 4, 3)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [SACH("13 Kinder klettern in Gruppen. Eine Gruppe hat höchstens 4 Kinder.", "Wie viele Gruppen braucht man?", 13, 4, "Antwort: Man braucht # Gruppen.", 4)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich teile mit Rest.", "Der Rest ist kleiner als der Teiler.", "Ich löse Sachaufgaben mit Rest."] },
   ] },
];

const MORE = {
  r25: { cols: 3, gen: () => { const b = pick([2, 5, 10]); return DR(rnd(b + 1, 9 * b + b - 1), b); } },
  rall: { cols: 3, gen: () => { const b = rnd(3, 9); return DR(rnd(b + 1, 10 * b - 1), b); } },
};
