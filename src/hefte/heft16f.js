/* Heft 16 F · Aufgabenfamilien und Sachaufgaben (Förderheft, lila Eule)
   Quelle: Mathe2_Heft16F_Aufgabenfamilien_und_Sachaufgaben.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   FAM = Zahlenhaus mit vier Aufgaben · MAUER = Rechenmauer · SACH = Sachaufgabe mit Frage, Lösung, Antwort */
const HEFT = {
  id: "heft16f", nr: "16 F", version: 1,
  title: "Aufgabenfamilien und Sachaufgaben",
  sub: "Zahlenhäuser, Rechenmauern, Rechenzüge und Rechengeschichten · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Lege die Aufgabe mit Material oder spiele die Geschichte nach.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Aufgabenfamilien erst bis 20 mit Plättchen, dann mit Zehnerzahlen, dann mit zweistelligen Zahlen → Rechenmauern mit zwei Steinen (plus, dann fehlender Stein mit minus) → Mauern mit drei Steinen, zuerst mit Hilfe → Rechenzüge mit gleichen Schritten, dann zwei Wagen addieren → vergleichen (erst rechnen) → Sachaufgaben: Frage erkennen, plus oder minus entscheiden, mit Hilfesatz, dann eigene Frage."],
    ["Typische Hürden", "Bei der Aufgabenfamilie wird bei Minus die falsche Zahl zuerst geschrieben (14 − 8 vs. 8 − 14): Die große Zahl unten im Haus ist bei Minus immer vorne. · Bei Rechenmauern wird oben subtrahiert statt addiert: die Regel „zwei Steine zusammen“ mit Plättchen nachlegen. · In Sachaufgaben werden einfach die Zahlen addiert: Geschichte nachspielen oder malen lassen, bevor gerechnet wird."],
    ["Interaktive Umsetzung", "Zahlenhaus: Die Aufgaben stehen in der Reihenfolge Aufgabe, Tauschaufgabe, dann die beiden Minusaufgaben. „Schreibe die Frage selbst auf“ ist als Auswahl passender Fragen umgesetzt. Bei der Lösung der Sachaufgabe wird das Rechenzeichen angetippt."],
  ],
};
const FAM = (a, b, mode = "r") => { const s = a + b, X = v => mode === "all" ? `[${v}]` : String(v), R = v => `[${v}]`;
  return { haus: { top: `${a}\u2003\u2003${b}`, rows: [`Zusammen: ${s}`, `${X(a)} + ${X(b)} = ${R(s)}`, `${X(b)} + ${X(a)} = ${R(s)}`, `${X(s)} − ${X(a)} = ${R(b)}`, `${X(s)} − ${X(b)} = ${R(a)}`] }, lab: `Zahlenhaus ${a}, ${b}` }; };
const TAUSCH = l => l.map(([a, b]) => ({ e: [E(a, "+", b), E(b, "+", a)] }));
const ZUG = (n, op, k = 4) => ({ e: [KETTE(n, Array(k).fill(op))], lab: `Rechenzug ab ${n}` });
const ZUG2 = (n, ops) => ({ e: [KETTE(n, ops)], lab: `Rechenzug ab ${n}` });
const WAGEN = (a, b) => { const l = [a, b]; while (l.length < 5) l.push(l[l.length - 1] + l[l.length - 2]); return { reihe: l.map((v, i) => i < 2 ? String(v) : `[${v}]`), lab: `Wagen ${a}, ${b}` }; };
const JN = (s, q, ok) => ({ e: [s], choice: { q, opts: ["ja", "nein"], ok: ok ? 0 : 1, hint: "Rechne zuerst. Vergleiche dann das Ergebnis." } });
const CMPR = (t, r, c) => ({ e: [`${t} [${r < c ? "<" : r > c ? ">" : "="}] ${c}`] });
const PM = (txt, plus) => ({ e: [txt], choice: { q: "", opts: ["plus +", "minus −"], ok: plus ? 0 : 1, hint: "Kommt etwas dazu oder geht etwas weg?" }, small: true });
const SACH = (txt, frage, a, op, b, antw) => { const r = op === "+" ? a + b : a - b;
  return { e: [txt, `Frage: ${frage}`, `Lösung: [${a}] [${op === "+" ? "+" : "−"}] [${b}] = [${r}]`, `Antwort: ${antw.replace("#", `[${r}]`)}`], small: true, lab: txt.slice(0, 40) }; };

const PAGES = [
 /* S. 2 */
 { t: "Aufgabenfamilien", foot: "Die Plusaufgaben zuerst, dann die Minusaufgaben: Die Summe steht im Haus unten.",
   tip: { l: ["8 und 6 sind zusammen 14."], eq: "<div style='text-align:center'>8 + 6 = 14<br>6 + 8 = 14<br>14 − 8 = 6<br>14 − 6 = 8</div>", r: ["Mit drei Zahlen schreibe ich vier Aufgaben."] },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Plättchen. Rechne.", cols: 3, items: [[9, 4], [7, 8], [6, 5]].map(([a, b]) => FAM(a, b)) },
    { lv: 1, txt: "Jetzt mit Zehnerzahlen.", cols: 3, items: [[30, 20], [40, 50], [60, 30]].map(([a, b]) => FAM(a, b)) },
    { lv: 1, txt: "Aufgabe und Tauschaufgabe", cols: 3, items: TAUSCH([[8, 5], [30, 40], [21, 13]]) },
   ], more: "fam" },
 /* S. 3 */
 { t: "Aufgabenfamilien",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[24, 13], [32, 15], [41, 26]].map(([a, b]) => FAM(a, b)) },
    { lv: 2, txt: "Schreibe die vier Aufgaben.", cols: 3, items: [[25, 12], [34, 21], [16, 23]].map(([a, b]) => FAM(a, b, "all")) },
    { lv: 2, txt: "", cols: 3, items: [[20, 14], [43, 31], [15, 52]].map(([a, b]) => FAM(a, b)) },
    { lv: 1, txt: "Aufgabe und Tauschaufgabe", cols: 3, items: TAUSCH([[32, 14], [25, 41], [16, 23]]) },
   ], more: "fam" },
 /* S. 4 */
 { t: "Rechenmauern",
   tip: { l: ["Zwei Steine zusammen", "ergeben den Stein darüber."], tab: null, eq: "5 + 3 = 8", vis: null },
   tasks: [
    { lv: 1, txt: "Rechne plus.", cols: 3, items: [[6, 4], [8, 7], [20, 30], [24, 15], [32, 26], [45, 23]].map(b => MAUER(b, ["b", "gg"])) },
    { lv: 2, txt: "Ein Stein unten fehlt. Rechne minus: oben − unten.", cols: 3, items: [[[7, 5], "gb"], [[30, 20], "gb"], [[14, 25], "bg"]].map(([b, m]) => ({ ...MAUER(b, ["g", m]), e: [] })) },
    { lv: 2, txt: "", cols: 3, items: [[[9, 7], "gb"], [[40, 20], "gb"], [[33, 15], "gb"], [[52, 26], "gb"], [[17, 21], "bg"], [[60, 25], "gb"]].map(([b, m]) => MAUER(b, ["g", m])) },
   ], more: "mauer2" },
 /* S. 5 */
 { t: "Rechenmauern", foot: "In den ersten beiden Mauern ist ein Stein der Mitte als Hilfe vorgegeben.",
   tip: { l: ["Erst die mittlere Reihe,", "dann den Stein oben."], eq: "5 + 3 = 8 · 3 + 4 = 7 · 8 + 7 = 15" },
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [[[5, 3, 4], "gb"], [[10, 20, 10], "gb"], [[12, 5, 11], "bb"], [[21, 13, 14], "bb"], [[15, 10, 22], "bb"], [[11, 16, 12], "bb"]].map(([b, m]) => MAUER(b, ["b", m, "ggg"])) },
    { lv: 1, txt: "", cols: 3, items: [[4, 6, 3], [20, 10, 30], [13, 4, 12]].map(b => MAUER(b, ["b", "bb", "ggg"])) },
    { lv: 2, txt: "", cols: 3, items: [[8, 15, 11], [21, 10, 16], [14, 12, 24]].map(b => MAUER(b, ["b", "bb", "ggg"])) },
    { lv: 1, txt: "", cols: 3, items: [[6, 5, 7], [12, 11, 10], [10, 20, 30]].map(b => MAUER(b, ["b", "bb", "ggg"])) },
   ], more: "mauer3" },
 /* S. 6 */
 { t: "Rechenzüge",
   tip: { l: ["Jeder Wagen: plus 10."], eq: "14 → 24 → 34 → 44" },
   tasks: [
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [ZUG(23, "+10"), ZUG(87, "−10")] },
    { lv: 1, txt: "", cols: 1, items: [ZUG2(31, ["+20", "+5", "+20", "+5"]), ZUG2(96, ["−30", "−2", "−30", "−2"])] },
    { lv: 2, txt: "Zwei Wagen zusammen ergeben den nächsten Wagen.", cols: 1, items: [WAGEN(3, 4), WAGEN(5, 10), WAGEN(10, 12)] },
    { lv: 1, txt: "Rechne immer weiter.", cols: 1, items: [ZUG(12, "+10"), ZUG(68, "−10")] },
    { lv: 1, txt: "", cols: 1, items: [ZUG(25, "+5"), ZUG(50, "−5")] },
   ], more: "zug" },
 /* S. 7 */
 { t: "Vergleichen",
   tip: { l: ["Erst rechnen,", "dann vergleichen."], eq: "<div style='text-align:center'>33 + 10 = 43<br>43 &gt; 40</div>" },
   tasks: [
    { lv: 1, txt: "Ist das Ergebnis größer als 40? Rechne zuerst. Tippe an.", cols: 2, items: [[33, "+", 10], [25, "+", 12], [56, "-", 20], [48, "-", 5], [21, "+", 21], [64, "-", 30]].map(([a, o, b]) => JN(E(a, o, b), "größer als 40?", calc(a, o, b) > 40)) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [["23 + 20", 43, 40], ["35 + 10", 45, 45], ["58 − 20", 38, 30], ["46 + 3", 49, 50], ["77 − 7", 70, 70], ["62 − 30", 32, 40]].map(([t, r, c]) => CMPR(t, r, c)) },
    { lv: 1, txt: "Ist das Ergebnis kleiner als 50? Rechne zuerst. Tippe an.", cols: 2, items: [[30, "+", 15], [42, "+", 10], [59, "-", 20], [64, "-", 10], [26, "+", 23], [77, "-", 30]].map(([a, o, b]) => JN(E(a, o, b), "kleiner als 50?", calc(a, o, b) < 50)) },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [["31 + 20", 51, 50], ["44 + 5", 49, 49], ["68 − 30", 38, 40], ["52 − 2", 50, 51], ["20 + 35", 55, 55], ["83 − 40", 43, 45]].map(([t, r, c]) => CMPR(t, r, c)) },
   ], more: "vgl" },
 /* S. 8 */
 { t: "Rechengeschichten verstehen", foot: "Signalwörter (dazu, weg, zusammen, noch) besprechen, aber immer die ganze Geschichte verstehen lassen.",
   tip: { l: ["1. Lies genau.", "2. Was ist gefragt?"], eq: "Im Bus sitzen 25 Kinder.<br>12 Kinder steigen aus.", r: ["3. Plus oder minus?", "4. Rechne und antworte."] },
   tasks: [
    { lv: 1, txt: "Welche Frage passt? Tippe an.", cols: 1, items: [{ e: ["Im Schwimmbad sind 34 Kinder. 21 Kinder sind im Wasser."], choice: { q: "", opts: ["Wie viele Kinder sind nicht im Wasser?", "Wie alt sind die Kinder?", "Wie tief ist das Wasser?"], ok: 0, hint: "Welche Frage kannst du mit den Zahlen beantworten?" }, small: true }] },
    { lv: 1, txt: "Plus oder minus? Tippe an.", cols: 1, items: [PM("Lea hat 20 Murmeln. Sie bekommt 15 Murmeln dazu. Wie viele hat sie jetzt?", 1), PM("Tom hat 38 Sticker. Er verschenkt 15 Sticker. Wie viele hat er noch?", 0), PM("In der Klasse sind 13 Mädchen und 12 Jungen. Wie viele Kinder sind es?", 1)] },
    { lv: 1, txt: "Plus oder minus? Tippe an.", cols: 1, items: [PM("Auf dem Spielplatz sind 32 Kinder. 10 Kinder gehen nach Hause. Wie viele bleiben?", 0), PM("Ben hat 25 Euro. Er bekommt 20 Euro geschenkt. Wie viel hat er jetzt?", 1)] },
   ], more: "pm" },
 /* S. 9 */
 { t: "Rechnen in Sachsituationen",
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [SACH("Im Bus sitzen 25 Kinder. 12 Kinder steigen aus.", "Wie viele Kinder sitzen noch im Bus?", 25, "-", 12, "Es sitzen noch # Kinder im Bus.")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Lea hat 20 Murmeln. Sie bekommt 15 Murmeln dazu.", "Wie viele Murmeln hat Lea jetzt?", 20, "+", 15, "Lea hat jetzt # Murmeln.")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Im Schwimmbad sind 34 Kinder. 21 Kinder sind im Wasser.", "Wie viele Kinder sind nicht im Wasser?", 34, "-", 21, "# Kinder sind nicht im Wasser.")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("In der Kiste sind 40 Bälle. 15 Bälle sind kaputt.", "Wie viele Bälle sind heil?", 40, "-", 15, "# Bälle sind heil.")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Opa pflanzt 23 rote und 14 gelbe Tulpen.", "Wie viele Tulpen pflanzt Opa?", 23, "+", 14, "Opa pflanzt # Tulpen.")] },
   ], more: "sach" },
 /* S. 10 */
 { t: "Rechnen in Sachsituationen", foot: "Aufgabe 3: Auch andere passende Fragen sind richtig.",
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [SACH("26 Jungen und 18 Mädchen machen einen Schwimmkurs.", "Wie viele Kinder machen einen Schwimmkurs?", 26, "+", 18, "# Kinder machen einen Schwimmkurs.")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Am Sonntag waren 46 Kinder im Schwimmbad. Am Montag waren es 20 Kinder weniger.", "Wie viele Kinder waren am Montag im Schwimmbad?", 46, "-", 20, "Am Montag waren # Kinder im Schwimmbad.")] },
    { lv: 2, txt: "Welche Frage passt? Tippe sie an. Rechne dann.", cols: 1, items: [{ e: ["Der Bademeister hat 32 rote und 26 blaue Bälle.", "Lösung: [32] [+] [26] = [58]", "Antwort: Er hat [58] Bälle."], choice: { q: "Frage:", opts: ["Wie viele Bälle hat der Bademeister?", "Wie groß sind die Bälle?", "Wie heißt der Bademeister?"], ok: 0 }, small: true }] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Im Regal stehen 56 Bücher. Die Kinder leihen 24 Bücher aus.", "Wie viele Bücher stehen noch im Regal?", 56, "-", 24, "Es stehen noch # Bücher im Regal.")] },
    { lv: 3, txt: "", cols: 1, items: [SACH("Paul hat 35 Murmeln. Lina hat 12 Murmeln mehr als Paul.", "Wie viele Murmeln hat Lina?", 35, "+", 12, "Lina hat # Murmeln.")] },
   ], more: "sach" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [FAM(23, 14), MAUER([12, 5, 21], ["b", "bb", "ggg"])] },
    { lv: 1, txt: "", cols: 1, items: [ZUG2(45, ["+10", "−3", "+20", "−2"])] },
    { lv: 1, txt: "", cols: 1, items: [SACH("In der Klasse sind 27 Kinder. 15 Kinder fahren mit dem Rad.", "Wie viele Kinder fahren nicht mit dem Rad?", 27, "-", 15, "# Kinder fahren nicht mit dem Rad.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich schreibe vier Aufgaben zu einem Zahlenhaus.", "Ich rechne Rechenmauern.", "Ich rechne Rechenzüge.", "Ich weiß, ob ich plus oder minus rechnen muss."] },
   ] },
];

const MORE = {
  fam: { cols: 3, n: 3, gen: () => { const a = rnd(11, 45), b = rnd(11, 45); return FAM(a, b); } },
  mauer2: { cols: 3, gen: () => { const a = rnd(5, 40), b = rnd(5, 40); return Math.random() < .5 ? MAUER([a, b], ["b", "gg"]) : MAUER([a, b], ["g", "gb"]); } },
  mauer3: { cols: 3, n: 3, gen: () => MAUER([rnd(3, 25), rnd(3, 20), rnd(3, 25)], ["b", "bb", "ggg"]) },
  zug: { cols: 1, n: 2, gen: () => { const s = pick([5, 10, 20]), up = Math.random() < .5, n = up ? rnd(5, 99 - 4 * s) : rnd(4 * s + 1, 99); return ZUG(n, (up ? "+" : "−") + s); } },
  vgl: { cols: 2, gen: () => { const a = rnd(20, 70), b = rnd(5, 25), c = 10 * rnd(3, 9); return JN(E(a, "+", b), `größer als ${c}?`, a + b > c); } },
  pm: { cols: 1, n: 3, gen: () => pick([PM(`Mia hat ${rnd(20, 40)} Perlen. Sie bekommt ${rnd(5, 20)} Perlen dazu.`, 1), PM(`Im Zug sitzen ${rnd(40, 80)} Leute. ${rnd(5, 30)} steigen aus.`, 0), PM(`Ein Baum hat ${rnd(30, 60)} Äpfel. ${rnd(5, 20)} fallen herunter.`, 0), PM(`Jonas hat ${rnd(10, 40)} Karten. Er kauft ${rnd(5, 20)} neue Karten.`, 1)]) },
  sach: { cols: 1, n: 1, gen: () => { const a = rnd(30, 60), b = rnd(10, 25); return Math.random() < .5 ? SACH(`Im Garten sind ${a} Blumen. ${b} Blumen werden gepflückt.`, "Wie viele Blumen sind noch im Garten?", a, "-", b, "Es sind noch # Blumen im Garten.") : SACH(`Im Korb sind ${a} Nüsse. Oma legt ${b} Nüsse dazu.`, "Wie viele Nüsse sind jetzt im Korb?", a, "+", b, "Jetzt sind # Nüsse im Korb."); } },
};
