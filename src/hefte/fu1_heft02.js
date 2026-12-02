/* Fuchsheft 2 (Klasse 1, Forderheft) · Rechen-Forscher
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft2_Rechen-Forscher.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu1heft02", nr: "2", klasse: 1, fuchs: "1", version: 1,
  title: "Rechen-Forscher",
  sub: "Plus und Minus bis 20 entdecken",
  tool: ["zf", "rr"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Das Heft bleibt im Zahlenraum bis 20. Der Anspruch entsteht über Zusammenhänge zwischen Aufgaben: Muster in Päckchen, Aufgabenfamilien, Rechenketten, Zahlenketten, Fehler finden und Ableitungsstrategien. Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Zahlen und Operationen: Tausch-, Umkehr- und Nachbaraufgaben, Konstanz der Summe und der Differenz · Leitidee Muster und Strukturen: Gesetzmäßigkeiten in Päckchen und Zahlenketten · Argumentieren, Problemlösen, Kommunizieren."],
    ["Material", "Wendeplättchen, Zwanzigerfeld, Ziffernkarten 0–9."],
    ["S. 2–5", "Operative Entdeckerpäckchen; Begründung mit Wendeplättchen (ein Plättchen umdrehen: Summe bleibt). Aufgabenfamilien sichern den Zusammenhang von Plus und Minus; Aufgabe 4 systematisch über alle Zerlegungen der 12. Ziffernkarten: Gesamtsumme 20 → jede Seite 10."],
    ["S. 6–8", "Rechenketten vorwärts und rückwärts (Umkehroperation). Zahlenketten (Wittmann/Müller): Wirkung der Startzahlen (+1 / +2). Typischer Fehler „kleinere von größerer Ziffer“ (14 − 6 = 12); Mias Weg: gleichsinniges Verändern."],
    ["S. 9–10", "Ableitungsstrategien statt Zählen: Verdoppeln, Kraft der 10, Nachbaraufgaben. Summe dreier Nachbarzahlen = 3 · Mitte, begründet durch Umlegen eines Plättchens."],
    ["Interaktive Umsetzung", "Ergebnisse und fehlende Zahlen eintippen, Antworten antippen. Begründungen schreiben die Kinder in ein freies Feld; danach können sie eine Beispiel-Lösung aufdecken."],
  ],
};
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const P = (a, op, b) => `${a} ${op} ${b} = [${op === "+" ? a + b : a - b}]`;
const PB = (a, op, b) => `[${a}] ${op} [${b}] = [${op === "+" ? a + b : a - b}]`;
const PCK = (rows, lab) => ({ e: rows, small: true, lab });
const RKETTE = (start, ops, g = 1) => { let v = start; const parts = [g ? String(start) : `[${start}]`]; ops.forEach(o => { v += o; parts.push(`[${v}]`); }); return { html: `<div class="k1txt">${ops.map(o => (o > 0 ? "+" : "−") + Math.abs(o)).join(" → ")}</div>`, e: [parts.join(" → ")], lab: `Kette ${start}` }; };
const RUECK = (start, ops) => { let v = start; const vs = [start]; ops.forEach(o => { v += o; vs.push(v); }); return { html: `<div class="k1txt">${ops.map(o => (o > 0 ? "+" : "−") + Math.abs(o)).join(" → ")} → Ziel: <b>${v}</b></div>`, e: [`Start: [${start}]`], lab: `rückwärts ${v}` }; };
const ZKT = (a, b, m = "ggbb") => ({ e: [[a, b, a + b, a + 2 * b].map((v, i) => m[i] === "g" ? v : `[${v}]`).join(" → ")], lab: `Zahlenkette ${a}, ${b}` });
const RF = (a, op, b, r) => { const ok = (op === "+" ? a + b : a - b) === r; return { html: `<div class="k1txt" style="font-size:20px">${a} ${op} ${b} = ${r}</div>`, choice: { q: "", opts: ["richtig", "falsch"], ok: ok ? 0 : 1 }, e: [`Richtiges Ergebnis: [${op === "+" ? a + b : a - b}]`], small: true, lab: `${a} ${op} ${b} = ${r}` }; };
const FAM = (a, b) => PCK([PB(a, "+", b), PB(b, "+", a), `[${a + b}] − [${a}] = [${b}]`, `[${a + b}] − [${b}] = [${a}]`], `Familie ${a} ${b}`);
const ISFAM = (a, b, c) => ({ html: `<div class="k1txt" style="font-size:20px">${a} · ${b} · ${c}</div>`, choice: { q: "Familie?", opts: ["ja", "nein"], ok: a + b === c ? 0 : 1 }, small: true, lab: `${a} ${b} ${c}` });

const PAGES = [
 /* S. 2 */
 { t: "Plus-Päckchen",
   tasks: [
    { lv: 2, txt: "Rechne. Was fällt dir auf? Setze jedes Päckchen um zwei Aufgaben fort.", cols: 3, items: [PCK([P(9, "+", 1), P(8, "+", 2), P(7, "+", 3), P(6, "+", 4), PB(5, "+", 5), PB(4, "+", 6)], "Päckchen 10"), PCK([P(3, "+", 4), P(4, "+", 4), P(5, "+", 4), P(6, "+", 4), PB(7, "+", 4), PB(8, "+", 4)], "Päckchen +4"), PCK([P(10, "+", 2), P(9, "+", 3), P(8, "+", 4), P(7, "+", 5), PB(6, "+", 6), PB(5, "+", 7)], "Päckchen 12")] },
    { lv: 3, txt: "Im ersten und im dritten Päckchen bleibt das Ergebnis gleich. Warum?", cols: 1, items: [FT("Lege die Aufgaben mit roten und blauen Plättchen. Was passiert, wenn du ein Plättchen umdrehst?"), N("", "Die erste Zahl wird 1 kleiner, die zweite wird 1 größer. Es bleiben gleich viele Plättchen.")] },
    { lv: 3, txt: "Erfinde selbst ein Päckchen, bei dem immer 15 herauskommt. Beginne mit 10 + 5.", cols: 1, items: [PCK(["10 + [5] = 15", "[9] + [6] = 15", "[8] + [7] = 15", "[7] + [8] = 15"], "Päckchen 15")] },
    { lv: 2, txt: "Welches Päckchen ist das? Ergänze die fehlenden Zahlen.", cols: 2, items: [PCK(["[2] + 9 = 11", "3 + [9] = 12", "[4] + 9 = [13]", "5 + [9] = [14]"], "Päckchen +9"), PCK(["16 + [2] = 18", "15 + 3 = [18]", "14 + [4] = 18", "13 + 5 = [18]"], "Päckchen 18")] },
   ], more: "pck" },
 /* S. 3 */
 { t: "Minus-Päckchen",
   tasks: [
    { lv: 2, txt: "Rechne. Was fällt dir auf? Setze fort.", cols: 3, items: [PCK([P(12, "−", 2), P(13, "−", 3), P(14, "−", 4), P(15, "−", 5), PB(16, "−", 6)], "Minus 10"), PCK([P(18, "−", 9), P(17, "−", 9), P(16, "−", 9), P(15, "−", 9), PB(14, "−", 9)], "Minus 9"), PCK([P(15, "−", 5), P(15, "−", 6), P(15, "−", 7), P(15, "−", 8), PB(15, "−", 9)], "15 minus")] },
    { lv: 3, txt: "Im ersten Päckchen werden beide Zahlen größer. Trotzdem bleibt das Ergebnis gleich. Erkläre.", cols: 1, items: [N("", "Ich habe 1 mehr und nehme auch 1 mehr weg. Der Unterschied bleibt gleich.")] },
    { lv: 2, txt: "In jedem Päckchen passt eine Aufgabe nicht ins Muster. Welche? Verbessere.", cols: 2, items: [{ html: `<div class="sbox">5 + 6 = 11<br>6 + 6 = 12<br>8 + 6 = 14<br>8 + 6 = 14</div>`, e: ["richtig wäre: [7] + 6 = [13]"], small: true, lab: "Päckchen links" }, { html: `<div class="sbox">11 − 1 = 10<br>12 − 2 = 10<br>13 − 3 = 11<br>14 − 4 = 10</div>`, e: ["richtig wäre: 13 − 3 = [10]"], small: true, lab: "Päckchen rechts" }] },
    { lv: 3, txt: "Erfinde ein Minus-Päckchen, bei dem das Ergebnis immer um 1 kleiner wird. Beginne mit 17 − 7.", cols: 1, items: [PCK(["17 − 7 = [10]", "17 − [8] = [9]", "17 − [9] = [8]", "17 − [10] = [7]"], "Minus-Päckchen")] },
   ], more: "pck" },
 /* S. 4 */
 { t: "Aufgabenfamilien",
   tip: { l: ["Drei Zahlen sind eine Familie.", "Dazu gehören vier Aufgaben."], eq: "3 · 4 · 7" },
   tasks: [
    { lv: 2, txt: "Schreibe alle vier Aufgaben zu jeder Familie.", cols: 3, items: [FAM(7, 8), FAM(6, 7), FAM(9, 11)] },
    { lv: 3, txt: "Mit 5, 5 und 10 findest du nur zwei verschiedene Aufgaben. Warum?", cols: 1, items: [PCK(["[5] + [5] = [10]", "[10] − [5] = [5]"], "5 5 10"), N("", "Die Tauschaufgabe ist dieselbe Aufgabe, weil beide Zahlen gleich sind.")] },
    { lv: 2, txt: "Sind diese drei Zahlen eine Familie? Tippe an.", cols: 2, items: [ISFAM(4, 9, 13), ISFAM(6, 8, 15), ISFAM(2, 7, 9), ISFAM(3, 8, 12)] },
    { lv: 3, txt: "Finde Familien, in denen 12 die größte Zahl ist. Wie viele gibt es (ohne die 0)?", cols: 1, items: [{ e: ["[1] · [11] · 12   [2] · [10] · 12   [3] · [9] · 12", "[4] · [8] · 12   [5] · [7] · 12   [6] · [6] · 12", "Es gibt [6] Familien."], small: true, lab: "Familien mit 12" }] },
   ], more: "fam" },
 /* S. 5 */
 { t: "Ziffern einsetzen",
   tasks: [
    { lv: 2, txt: "Setze 3, 5 und 8 so ein, dass die Aufgaben stimmen.", cols: 2, items: [{ html: ZK(358), e: ["[3] + [5] = [8]"], small: true }, { html: ZK(358), e: ["[8] − [3] = [5]"], small: true }] },
    { lv: 2, txt: "Nimm Karten von 1 bis 6. Jede Karte nur einmal in einer Aufgabe. Finde alle Plusaufgaben ohne Tauschaufgaben (kleine Zahl zuerst).", cols: 1, items: [{ html: ZK(123456), e: ["1 + 2 = [3]   1 + 3 = [4]   1 + 4 = [5]", "1 + 5 = [6]   2 + 3 = [5]   2 + 4 = [6]", "Es gibt [6] Aufgaben."], small: true, lab: "Karten 1 bis 6" }] },
    { lv: 3, txt: "Setze 2, 4, 6 und 8 ein. Beide Seiten sollen gleich viel sein.", cols: 1, items: [{ html: ZK(2468), e: ["2 + [8] = [4] + [6]"], choice: { q: "Gibt es eine ganz andere Lösung?", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "Karten 2 4 6 8" }, N("Warum?", "Zusammen sind es 20, jede Seite muss 10 sein. 10 geht nur mit 2 + 8 und 4 + 6.")] },
    { lv: 3, txt: "Nimm die Karten 2, 5, 7 und 9. Bilde mit zwei Karten …", cols: 2, items: [{ html: ZK(2579), e: ["größtes Ergebnis: [9] + [7] = [16]"], small: true }, { e: ["kleinstes Ergebnis: [2] + [5] = [7]"], small: true }, { e: ["größte Minusaufgabe: [9] − [2] = [7]"], small: true }, { e: ["kleinste: 9 − [7] = [2]"], small: true }] },
   ] },
 /* S. 6 */
 { t: "Rechenketten",
   tasks: [
    { lv: 2, txt: "Rechne die Rechenketten.", cols: 1, items: [RKETTE(5, [4, -2, 8, -5]), RKETTE(13, [-6, 9, -7, 3]), RKETTE(20, [-10, 5, -8, 9])] },
    { lv: 2, txt: "Hier fehlt die Startzahl. Rechne rückwärts.", cols: 1, items: [RUECK(9, [6, -3]), RUECK(14, [-7, 8]), RUECK(6, [5, -9, 10])] },
    { lv: 3, txt: "Erfinde eine Rechenkette, die bei 7 beginnt und bei 7 endet. Mindestens 3 Pfeile.", cols: 1, items: [N("", "Zum Beispiel 7 → +6 → 13 → −4 → 9 → −2 → 7. Was man dazutut, muss man insgesamt wieder wegnehmen.", "Meine Kette: 7 → …")] },
    { lv: 3, txt: "Warum kommt bei 7 → +5 → −5 immer wieder die Startzahl heraus?", cols: 1, items: [N("", "Was ich dazutue, nehme ich wieder weg.")] },
    { lv: 2, txt: "Zahlen-Zauberei: Welche Zahl habe ich mir gedacht?", cols: 1, items: [{ html: `<div class="sbox">Ich denke mir eine Zahl. Ich rechne +8 und dann −3. Ich erhalte 14.</div>`, e: ["[9]"], lab: "Zauberei a" }, { html: `<div class="sbox">Ich denke mir eine Zahl. Ich rechne −6 und dann +9. Ich erhalte 20.</div>`, e: ["[17]"], lab: "Zauberei b" }] },
   ], more: "kette" },
 /* S. 7 */
 { t: "Zahlenketten",
   tip: { l: ["Zwei Startzahlen. Jede neue Zahl ist die Summe", "der zwei Zahlen davor. Die letzte Zahl heißt Zielzahl."], eq: "3 → 4 → 7 → 11" },
   tasks: [
    { lv: 2, txt: "Rechne die Zahlenketten.", cols: 2, items: [ZKT(2, 5), ZKT(4, 3), ZKT(1, 6), ZKT(5, 1)] },
    { lv: 2, txt: "Verändere die Startzahlen. Wie verändert sich die Zielzahl?", cols: 2, items: [{ e: ["2 → 5 → [7] → [12]", "3 → 5 → [8] → [13]", "4 → 5 → [9] → [14]", "1. Startzahl +1 → Zielzahl [+1]"], small: true, lab: "erste Startzahl" }, { e: ["2 → 5 → [7] → [12]", "2 → 6 → [8] → [14]", "2 → 7 → [9] → [16]", "2. Startzahl +1 → Zielzahl [+2]"], small: true, lab: "zweite Startzahl" }] },
    { lv: 3, txt: "Warum wächst die Zielzahl um 2, wenn die zweite Startzahl um 1 wächst?", cols: 1, items: [N("", "Die zweite Startzahl wird zweimal dazugerechnet: in der dritten und in der vierten Zahl.")] },
    { lv: 3, txt: "Finde Startzahlen, sodass die Zielzahl 20 ist. Finde möglichst viele.", cols: 2, items: [ZKT(2, 9, "gbbg"), ZKT(4, 8, "gbbg"), ZKT(6, 7, "gbbg"), ZKT(8, 6, "gbbg")] },
   ], more: "zkt" },
 /* S. 8 */
 { t: "Fehler-Detektive",
   tasks: [
    { lv: 2, txt: "Prüfe: richtig oder falsch? Verbessere die falschen Ergebnisse.", cols: 2, items: [RF(8, "+", 7, 16), RF(14, "−", 6, 8), RF(9, "+", 9, 18), RF(17, "−", 8, 11), RF(6, "+", 7, 13), RF(12, "−", 5, 8)] },
    { lv: 3, txt: "Leo rechnet: 14 − 6 = 12. Welchen Fehler hat er gemacht?", cols: 1, items: [N("", "Er hat 6 − 4 = 2 gerechnet statt 4 − 6. Richtig: 14 − 4 = 10, 10 − 2 = 8.")] },
    { lv: 3, txt: "Paul und Mia rechnen 13 − 5. Paul: 13 − 3 = 10, dann 10 − 2 = 8. Mia: 13 − 5 ist wie 18 − 10. Also 8.", cols: 1, items: [{ choice: { q: "Wer hat recht?", opts: ["Paul", "Mia", "beide"], ok: 2 }, lab: "Paul und Mia" }, N("Wie hat Mia gerechnet?", "Mia hat bei beiden Zahlen 5 dazugetan. Der Unterschied bleibt gleich.")] },
    { lv: 3, txt: "Ohne genau zu rechnen: Welche Ergebnisse sind sicher falsch? Tippe an.", cols: 1, items: [{ bw: BW([{ txt: "9 + 8 = 21" }, { txt: "15 − 7 = 12" }, { txt: "7 + 6 = 13" }], [0, 1]), lab: "sicher falsch" }, N("Begründe.", "9 + 8 ist weniger als 10 + 10 = 20. 15 − 5 ist schon 10, 15 − 7 ist also weniger als 10. 7 + 6 = 13 kann stimmen.")] },
   ], more: "rf" },
 /* S. 9 */
 { t: "Geschickt rechnen",
   tasks: [
    { lv: 2, txt: "Nutze die leichte Aufgabe. Rechne die Nachbaraufgaben.", cols: 3, items: [PCK([P(6, "+", 6), P(6, "+", 7), P(6, "+", 5)], "6+6"), PCK([P(8, "+", 8), P(8, "+", 9), P(7, "+", 8)], "8+8"), PCK([P(10, "+", 5), P(9, "+", 5), P(10, "+", 6)], "10+5")] },
    { lv: 2, txt: "Welche leichte Aufgabe hilft dir? Rechne mit der Hilfe.", cols: 2, items: [{ e: ["9 + 6 = 10 + 6 − 1 = [15]"] }, { e: ["7 + 8 = 7 + 7 + 1 = [15]"] }, { e: ["13 − 4 = 13 − 3 − 1 = [9]"] }, { e: ["15 − 9 = 15 − 10 + 1 = [6]"] }] },
    { lv: 3, txt: "Rechne 9 + 7 auf zwei verschiedene Wege.", cols: 2, items: [{ e: ["9 + 1 = [10]", "10 + 6 = [16]"], small: true, lab: "1. Weg" }, { e: ["10 + 7 = [17]", "17 − 1 = [16]"], small: true, lab: "2. Weg" }] },
    { lv: 3, txt: "Welche Aufgaben sind für dich leicht? 8 + 8, 10 + 7, 9 + 4, 6 + 7, 15 − 5, 12 − 7. Erkläre einem Kind, warum.", cols: 1, items: [N("", "Die Einteilung ist individuell. Zum Beispiel leicht: 10 + 7, 15 − 5, 8 + 8 („Mit 10 ist es leicht“, „Verdoppeln kann ich auswendig“).", "Leicht ist für mich …")] },
   ], more: "nach" },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Was passiert, wenn du", "drei Nachbarzahlen addierst?"] },
   tasks: [
    { lv: 2, txt: "Rechne.", cols: 2, items: [PCK(["0 + 1 + 2 = [3]", "1 + 2 + 3 = [6]", "2 + 3 + 4 = [9]"], "Nachbarzahlen 1"), PCK(["3 + 4 + 5 = [12]", "4 + 5 + 6 = [15]", "5 + 6 + 7 = [18]"], "Nachbarzahlen 2")] },
    { lv: 3, txt: "Was fällt dir bei den Ergebnissen auf?", cols: 1, items: [N("", "Die Ergebnisse werden immer um 3 größer. Das Ergebnis ist 3-mal die mittlere Zahl (z. B. 5 + 5 + 5 = 15).")] },
    { lv: 3, txt: "Kann bei drei Nachbarzahlen 10 herauskommen? Und 12?", cols: 2, items: [{ choice: { q: "10:", opts: ["ja", "nein"], ok: 1 }, lab: "10" }, { choice: { q: "12:", opts: ["ja", "nein"], ok: 0 }, e: ["12 = [3] + [4] + [5]"], small: true, lab: "12" }] },
    { lv: 3, txt: "Lege 4 + 5 + 6 mit Plättchen. Schiebe ein Plättchen von der 6 zur 4. Was siehst du?", cols: 1, items: [N("", "Es entsteht 5 + 5 + 5. Darum ist das Ergebnis dreimal die mittlere Zahl.")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Setze das Päckchen fort.", cols: 1, items: [PCK([P(8, "+", 3), P(7, "+", 4), P(6, "+", 5), PB(5, "+", 6)], "Check")] },
    { lv: 2, txt: "Rechne die Rechenkette.", cols: 1, items: [RKETTE(6, [7, -4, 5])] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich erkenne Muster in Päckchen.", "Ich finde Tausch- und Umkehraufgaben.", "Ich setze Ziffern geschickt ein.", "Ich rechne vorwärts und rückwärts.", "Ich finde und erkläre Fehler.", "Ich nutze leichte Aufgaben zum Rechnen."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  pck: { cols: 2, n: 2, gen: () => { const s = rnd(11, 18), a = rnd(s - 9, 9); return PCK([0, 1, 2, 3].map(k => P(a - k, "+", s - a + k)), `Päckchen ${s}`); } },
  fam: { cols: 2, n: 2, gen: () => FAM(rnd(3, 9), rnd(3, 9)) },
  kette: { cols: 1, n: 1, gen: () => { let v = rnd(3, 12); const ops = []; for (let i = 0; i < 3; i++) { const o = rnd(0, 1) && v > 4 ? -rnd(2, Math.min(9, v - 1)) : rnd(2, Math.min(9, 20 - v)); ops.push(o); v += o; } return RKETTE(v - ops.reduce((a, b) => a + b, 0), ops); } },
  zkt: { cols: 2, n: 2, gen: () => ZKT(rnd(1, 5), rnd(1, 5)) },
  rf: { cols: 2, n: 2, gen: () => { const a = rnd(5, 9), b = rnd(3, 9); return RF(a, "+", b, a + b + (rnd(0, 1) ? 0 : 1)); } },
  nach: { cols: 2, n: 2, gen: () => { const d = rnd(4, 9); return PCK([P(d, "+", d), P(d, "+", d + 1), P(d, "+", d - 1)], `Verdoppeln ${d}`); } },
};
