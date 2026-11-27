/* Klasse 3 · Heft 18 F · Halbschriftlich dividieren mit Rest (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft18F_Halbschriftlich_dividieren_mit_Rest_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft18f", nr: "18 F", klasse: 3, version: 1,
  title: "Halbschriftlich dividieren mit Rest",
  sub: "Zehner teilen, Rest bestimmen, Probe · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Erst die gute Zehnerzahl teilen, dann den Rest. Der Rest entsteht im letzten Schritt.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Einmaleins mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede Seite beginnt mit einem gelösten Beispiel."],
    ["Aufbau", "Rest wiederholen (mit Bild) → durch 2 → durch 3 und 4 → durch 5 bis 9 → Muster beim Rest → dreistellige Zahlen → Probe mit Rest → Sachaufgaben."],
    ["Typische Hürden", "Der Rest entsteht immer im letzten Schritt. Kinder vergessen ihn beim Zusammenfassen oder addieren ihn zum Ergebnis (12 R 1 wird zu 13). Die Probe mit Rest (12 · 2 + 1) zeigt, wohin der Rest gehört."],
    ["Interaktive Umsetzung", "Die Rechnung in Schritten wird geführt: erst die gute Zahl teilen, dann den Rest mit Rest teilen, zuletzt Ergebnis und Rest in die Aufgabe. Ergebnis und Rest stehen in getrennten Kästchen (Rest 0, wenn es aufgeht)."],
  ],
};
const q = (a, b) => Math.floor(a / b), rr = (a, b) => a % b;
const DR = (a, b) => ({ e: [`${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`] });
const L = list => list.map(([a, b]) => DR(a, b));
const HDR = (a, b, lvl = 1, ex) => { const T = a >= 100 ? Math.floor(a / 100) * 100 : Math.floor(a / (10 * b)) * 10 * b, R = a - T, s = lvl <= 1;
  const lines = [`${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`, s ? `${T} : ${b} = [${T / b}]` : `[${T}] : [${b}] = [${T / b}]`, s ? `${R} : ${b} = [${q(R, b)}] R [${rr(R, b)}]` : `[${R}] : [${b}] = [${q(R, b)}] R [${rr(R, b)}]`];
  return { e: ex ? lines.map(x => x.replace(/\[([^\]]+)\]/g, "$1")) : lines, ex, small: true, lab: `${a} : ${b} mit Rest`,
    gorder: ex ? null : [[1, s ? [`Teile die gute Zahl: ${T} : ${b}.`] : [`Spalte eine gute Zahl ab, die sich durch ${b} teilen lässt.`, "Schreibe die Zahl auf, durch die du teilst.", "Teile die gute Zahl."]],
      [2, s ? ["Teile jetzt den Rest: Wie oft passt es?", "Was bleibt übrig?"] : ["Was ist noch übrig? Schreibe es auf.", "Schreibe die Zahl auf, durch die du teilst.", "Wie oft passt es?", "Was bleibt übrig?"]], [0, ["Zähle die Teilergebnisse zusammen.", "Schreibe den Rest dazu."]]] }; };
const BILD = (a, b, ex) => ({ grp: GRP("tuete", "🍪", Array(q(a, b)).fill(b)), html: rr(a, b) ? `<div style="font-size:22px">übrig: ${"🍪".repeat(rr(a, b))}</div>` : "", e: [ex ? `${a} : ${b} = ${q(a, b)} Rest ${rr(a, b)}` : `${a} : ${b} = [${q(a, b)}] Rest [${rr(a, b)}]`], ex, lab: `Tüten ${a} : ${b}` });
const PROBE = (a, b, ex) => ({ e: [ex ? `${a} : ${b} = ${q(a, b)} R ${rr(a, b)}   P: ${q(a, b)} · ${b} + ${rr(a, b)} = ${a}` : `${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]   P: [${q(a, b)}] · ${b} + [${rr(a, b)}] = [${a}]`], ex, small: true });
const RF = (a, b, qq, r) => ({ e: [`${a} : ${b} = ${qq} R ${r}`, `P: ${qq} · ${b} + ${r} = [${qq * b + r}]`], choice: { q: "", opts: ["richtig", "falsch"], ok: qq * b + r === a && r < b ? 0 : 1, hint: "Ist der Rest kleiner als die Zahl, durch die du teilst?" }, small: true, lab: `Prüfe ${a} : ${b}` });
const TXT = t => `<div class="sbox">${t}</div>`;
const SACH = (t, f, a, b, ant, n) => ({ html: TXT(t), e: [`Frage: ${f}`, `Lösung: ${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`, ant.replace("#", `[${n}]`)], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Rest wiederholen",
   tip: { l: ["Erinnerst du dich? 7 : 2 = 3 R 1"], vis: { grp: GRP("tuete", "🍪", [2, 2, 2]) }, eq: "7 : 2 = 3 Rest 1", r: ["1 bleibt übrig. Das ist der Rest."] },
   tasks: [
    { lv: 1, txt: "Immer 2 in eine Tüte.", cols: 2, items: [5, 9, 11, 13].map((a, i) => BILD(a, 2, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[7, 2], [9, 2], [13, 5], [17, 5], [7, 3], [10, 3], [9, 4], [14, 4], [13, 6]]) },
    { lv: 2, txt: "", cols: 3, items: L([[36, 10], [18, 10], [12, 10], [13, 5], [19, 10], [19, 2]]) },
   ], more: "einf" },
 /* S. 3 */
 { t: "Geteilt durch 2",
   tip: { l: ["25 : 2: Erst 20 : 2, dann 5 : 2."], eq: "25 : 2 = 12 R 1<br>20 : 2 = 10<br>5 : 2 = 2 R 1", r: ["Zusammen: 12 R 1"] },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [25, 27, 23, 29, 45, 47].map((a, i) => HDR(a, 2, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [65, 83, 61].map(a => HDR(a, 2)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[62, 5], [81, 8], [61, 5], [92, 6], [41, 4], [99, 7]]) },
   ], more: "hd" },
 /* S. 4 */
 { t: "Geteilt durch 3 und 4",
   tip: { l: ["37 : 3: Erst 30 : 3, dann 7 : 3."], eq: "37 : 3 = 12 R 1<br>30 : 3 = 10<br>7 : 3 = 2 R 1" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[37, 3], [34, 3], [38, 3], [45, 4], [46, 4], [47, 4]].map(([a, b], i) => HDR(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[64, 3], [95, 3], [87, 4]].map(([a, b]) => HDR(a, b)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[67, 3], [91, 4], [76, 5], [86, 3], [58, 4], [91, 8]]) },
   ], more: "hd" },
 /* S. 5 */
 { t: "Geteilt durch 5 bis 9",
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[57, 5], [59, 5], [63, 5], [67, 6], [69, 6], [75, 6]].map(([a, b]) => HDR(a, b)) },
    { lv: 2, txt: "Schreibe die Schritte selbst.", cols: 3, items: [[79, 7], [89, 8], [73, 7], [85, 8], [94, 9], [97, 9]].map(([a, b]) => HDR(a, b, 2)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[97, 5], [58, 3], [43, 2], [35, 3], [69, 6], [72, 5]]) },
   ], more: "hd2" },
 /* S. 6 */
 { t: "Den Rest beobachten",
   tasks: [
    { lv: 1, txt: "Was fällt dir auf?", cols: 3, items: [[24, 25, 26, 27].map(a => [a, 2]), [36, 37, 38, 39].map(a => [a, 3]), [48, 49, 50, 51].map(a => [a, 4])].map(l => ({ e: l.map(([a, b]) => `${a} : ${b} = [${q(a, b)}] R [${rr(a, b)}]`), small: true })) },
    { lv: 1, txt: "", cols: 1, items: [{ choice: { q: "", opts: ["Die erste Zahl wird um 1 größer, der Rest auch – bis es wieder aufgeht.", "Der Rest bleibt immer gleich."], ok: 0 } }] },
    { lv: 2, txt: "Schreibe die Schritte selbst.", cols: 3, items: [[73, 3], [98, 4], [63, 5], [86, 6], [83, 7], [99, 8]].map(([a, b]) => HDR(a, b, 2)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[95, 4], [93, 7], [77, 4], [63, 6], [56, 5], [54, 5]]) },
   ], more: "hd2" },
 /* S. 7 */
 { t: "Dreistellige Zahlen",
   tip: { l: ["316 : 3: Erst 300 : 3, dann 16 : 3."], eq: "316 : 3 = 105 R 1<br>300 : 3 = 100<br>16 : 3 = 5 R 1" },
   tasks: [
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[316, 3], [205, 2], [409, 4], [517, 5], [613, 6], [209, 2]].map(([a, b], i) => HDR(a, b, 1, i === 0)) },
    { lv: 2, txt: "", cols: 3, items: [[323, 3], [418, 4], [727, 7]].map(([a, b]) => HDR(a, b, 2)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[83, 6], [79, 4], [99, 7], [65, 2], [73, 7], [65, 4]]) },
   ], more: "hd2" },
 /* S. 8 */
 { t: "Probe mit Rest",
   tip: { l: ["25 : 2 = 12 R 1. Stimmt das?"], eq: "P: 12 · 2 = 24<br>24 + 1 = 25 ✓", r: ["Ich rechne mal und addiere den Rest."] },
   tasks: [
    { lv: 1, txt: "Rechne und mache die Probe.", cols: 1, items: [[25, 2], [37, 3], [46, 4], [59, 5], [65, 6], [78, 7], [89, 8], [95, 9]].map(([a, b], i) => PROBE(a, b, i === 0)) },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[83, 2], [97, 8], [84, 5], [91, 6], [81, 6], [69, 4]]) },
   ], more: "hd2" },
 /* S. 9 */
 { t: "Sachaufgaben mit Rest",
   tip: { l: ["Was mache ich mit dem Rest?"], eq: "📦 Volle Schachteln? · 🎡 Noch eine Gondel?", r: ["Brauche ich noch eine Schachtel mehr?"] },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      SACH("Beim Waffelverkauf gibt es 45 Waffeln. Immer 4 Waffeln kommen in eine Schachtel.", "Wie viele Schachteln werden voll?", 45, 4, "Antwort: # Schachteln werden voll. 1 Waffel bleibt übrig.", 11),
      SACH("57 Kinder fahren mit dem Riesenrad. In eine Gondel passen 5 Kinder.", "Wie viele Gondeln brauchen sie?", 57, 5, "Antwort: Sie brauchen # Gondeln.", 12),
      SACH("Tom hat 67 Sammelkarten. Auf eine Ordnerseite passen 6 Karten.", "Wie viele Seiten braucht er?", 67, 6, "Antwort: Er braucht # Seiten.", 12)] },
    { lv: 2, txt: "Rechne.", cols: 3, items: L([[97, 7], [94, 7], [86, 3], [27, 2], [88, 3], [95, 2]]) },
   ], more: "hd2" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 3, items: L([[9, 2], [17, 5], [22, 4]]) },
    { lv: 1, txt: "Rechne in Schritten.", cols: 3, items: [[27, 2], [35, 3], [49, 4]].map(([a, b]) => HDR(a, b)) },
    { lv: 1, txt: "", cols: 2, items: [[67, 6], [215, 2]].map(([a, b]) => HDR(a, b, 2)) },
    { lv: 1, txt: "Probe.", cols: 1, items: [PROBE(47, 4), PROBE(58, 5)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [SACH("38 Kinder machen eine Radtour in Gruppen. Eine Gruppe hat höchstens 3 Kinder.", "Wie viele Gruppen braucht man?", 38, 3, "Antwort: Man braucht # Gruppen.", 13)] },
    { lv: 1, txt: "Richtig oder falsch? Prüfe mit der Probe.", cols: 2, items: [RF(29, 2, 14, 1), RF(35, 4, 7, 7), RF(53, 5, 10, 3), RF(44, 3, 13, 5)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich dividiere in Schritten mit Rest.", "Ich mache die Probe mit Rest."] },
   ] },
];

const MORE = {
  einf: { cols: 3, gen: () => { const b = rnd(2, 9); return DR(rnd(b + 1, 9 * b), b); } },
  hd: { cols: 3, n: 3, gen: () => { const b = rnd(2, 4); let a = rnd(21, 99); if (a % b === 0) a++; return HDR(a, b); } },
  hd2: { cols: 3, n: 3, gen: () => { const b = rnd(3, 9); let a = rnd(10 * b + 1, 99); if (a % b === 0) a++; return HDR(a, b, 2); } },
};
