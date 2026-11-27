/* Fuchsheft 5 (Klasse 3, Forderheft) · Alle Möglichkeiten und Zufall
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft5_Moeglichkeiten_und_Zufall.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft05", nr: "5", klasse: 3, fuchs: "3", version: 1,
  title: "Alle Möglichkeiten und Zufall",
  sub: "Systematisch zählen, Chancen vergleichen, Daten prüfen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Daten und Zufall; Zahlen und Operationen (Kombinatorik als Anwendung der Multiplikation); Muster und Strukturen."],
    ["S. 2–5", "Baumdiagramm/Tabelle; 30 in Faktoren zerlegen; multiplikative statt additive Veränderung. Mit/ohne Wiederholung: 3 · 3 · 3 vs. 3 · 2 · 1; 1000 Codes. Wege im Gitter: Pascal-Struktur (Vernetzung mit Heft 3). 10 Möglichkeiten für 1 €."],
    ["S. 6–10", "36 gleichwahrscheinliche Kombinationen; Fairness 16 : 20. Qualitativer Chancenvergleich über Verhältnisse (D: 3 : 1, E: 6 : 4) ohne Brüche. Zufallsschwankungen; irreführende Achse (beginnt bei 10). Permutationen 4 · 3 · 2 · 1 = 24. Händeschütteln: Dreieckszahlen."],
    ["Interaktive Umsetzung", "Codes und Sitzordnungen werden in vorgegebener Reihenfolge eingetippt. Baumdiagramme und das Einzeichnen von Wegen bleiben auf Papier; im Heft wird die Anzahl eingetragen. Begründungen ins freie Feld, danach mit der Fuchs-Erklärung vergleichen (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const KC = { r: "#e06666", b: "#5b9bd5", g: "#7cbf5a", y: "#f2cf4f" };
const BEUTEL = (s, name) => `<svg viewBox="0 0 90 74" width="96"><path d="M12 10 q-8 34 6 52 q27 9 54 0 q14 -18 6 -52 z" fill="#f1e2cc" stroke="#8a6d4d" stroke-width="1.6"/>${[...s].map((c, i) => `<circle cx="${22 + (i % 5) * 11}" cy="${54 - Math.floor(i / 5) * 11}" r="5" fill="${KC[c]}" stroke="#333" stroke-width=".7"/>`).join("")}<text x="45" y="73" font-size="10" text-anchor="middle" font-weight="700">${name}</text></svg>`;
const SMU = ["sicher", "möglich", "unmöglich"];
const SAEULE = (data, min, max, step) => { const W = 50 * data.length + 40, y = v => 140 - (v - min) * 120 / (max - min);
  let s = `<svg viewBox="0 0 ${W} 165" width="${W * 1.3}" style="max-width:100%">`;
  for (let v = min; v <= max; v += step) s += `<line x1="30" x2="${W - 5}" y1="${y(v)}" y2="${y(v)}" stroke="#ddd"/><text x="24" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`;
  data.forEach(([n, v], i) => { const x = 40 + i * 50; s += `<rect x="${x}" y="${y(v)}" width="28" height="${140 - y(v)}" fill="#e8762c" stroke="#a4511a"/><text x="${x + 14}" y="155" text-anchor="middle" font-size="11">${n}</text>`; });
  return s + `<line x1="30" x2="${W - 5}" y1="140" y2="140" stroke="#333"/></svg>`; };
const WEGE = n => { const g = []; for (let i = 0; i <= n; i++) { g.push([]); for (let j = 0; j <= n; j++) g[i].push(i && j ? g[i - 1][j] + g[i][j - 1] : 1); } return g; };
const MUENZ = [[2, 0, 0], [1, 2, 1], [1, 1, 3], [1, 0, 5], [0, 5, 0], [0, 4, 2], [0, 3, 4], [0, 2, 6], [0, 1, 8], [0, 0, 10]];

const PAGES = [
 /* S. 2 */
 { t: "Alle Kombinationen finden",
   tip: { l: ["Wer systematisch vorgeht, vergisst keine Möglichkeit und weiß, wann er fertig ist."] },
   tasks: [
    { lv: 2, txt: "Mila hat 3 T-Shirts (rot, gelb, grün) und 4 Hosen (blau, schwarz, grau, weiß). Wie viele verschiedene Kombinationen kann sie anziehen?", cols: 1, items: [FT("Beginne mit dem roten T-Shirt. Welche Hosen passen dazu? Dann das gelbe T-Shirt …"), { e: ["Zu jedem T-Shirt passen [4] Hosen: [3] · [4] = [12] Kombinationen"], small: true, lab: "Mila" }] },
    { lv: 3, txt: "Nun bekommt Mila noch 2 Mützen dazu. Wie viele Möglichkeiten hat sie jetzt?", cols: 1, items: [{ e: ["[12] · [2] = [24] Möglichkeiten"], small: true }] },
    { lv: 3, txt: "Mila möchte genau 30 verschiedene Kombinationen aus T-Shirts und Hosen. Wie viele Hosen braucht sie?", tables: [{ head: ["T-Shirts", "1", "2", "3", "5", "6"], ex: [], rows: [["Hosen", "[30]", "[15]", "[10]", "[6]", "[5]"]] }] },
    { lv: 3, txt: "Ben sagt: „Wenn ich ein T-Shirt mehr bekomme, habe ich immer genau eine Möglichkeit mehr.“ (Ben hat 4 Hosen.)", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja", "Nein"], ok: 1 }, e: ["Mit 4 Hosen sind es [4] Möglichkeiten mehr."], small: true, lab: "Ben" }, N("Ein neues T-Shirt passt zu allen Hosen.", "Begründe …")] },
   ] },
 /* S. 3 */
 { t: "Codes und Türme",
   tasks: [
    { lv: 2, txt: "Ein Zahlenschloss hat 3 Rädchen. Auf jedem Rädchen stehen nur die Ziffern 1, 2 und 3. Schreibe alle Codes auf, die mit 1 beginnen (von klein nach groß).", cols: 1, items: [{ e: [LIST([111, 112, 113, 121, 122, 123, 131, 132, 133])], small: true, lab: "Codes mit 1" }] },
    { lv: 3, txt: "Wie viele Codes gibt es insgesamt?", cols: 1, items: [{ e: ["[3] · [9] = [27] Codes"], small: true }, N("Mit 1, 2 oder 3 vorne gibt es je 9 Codes (3 · 3 · 3).", "Begründe, ohne alle aufzuschreiben …")] },
    { lv: 3, txt: "Ein echtes Fahrradschloss hat 3 Rädchen mit den Ziffern 0 bis 9. Wie viele Codes gibt es?", cols: 1, items: [{ e: ["[1000] Codes"] }, N("000 bis 999: So viele Zahlen gibt es von 0 bis 999.", "Woher kennst du diese Zahl?")] },
    { lv: 2, txt: "Jana baut Türme aus 3 Würfeln: rot (r), blau (b), gelb (g). Jeder Würfel kommt genau einmal vor. Schreibe die Türme von unten nach oben als Code (alphabetisch).", cols: 1, items: [{ e: ["[bgr] [brg] [gbr] [grb] [rbg] [rgb]", "Es sind [6] Türme."], small: true, lab: "Türme" }] },
    { lv: 3, txt: "Warum sind es bei den Türmen viel weniger als beim Schloss?", cols: 1, items: [{ e: ["Türme: 3 · [2] · [1] = 6   Schloss: 3 · [3] · [3] = 27"], small: true }, N("Bei den Türmen darf jede Farbe nur einmal vorkommen. Beim Schloss darf jede Ziffer mehrmals vorkommen.", "Erkläre …")] },
   ] },
 /* S. 4 */
 { t: "Wege des Fuchses",
   tip: { l: ["Der Fuchs läuft von S (unten links) nach Z (oben rechts).", "Er geht immer nur nach rechts oder nach oben."] },
   tasks: [
    { lv: 2, txt: "Wie viele Wege gibt es? (Gitter mit 1 · 1, 2 · 1, 2 · 2 und 3 · 2 Kästchen)", cols: 4, items: [[1, 1, 2], [2, 1, 3], [2, 2, 6], [3, 2, 10]].map(([a, b, w]) => ({ e: [`${a} · ${b}: [${w}] Wege`], small: true })) },
    { lv: 3, txt: "Schreibe an jede Kreuzung, auf wie vielen Wegen der Fuchs dorthin kommt. S ist unten links.", cols: 1, items: [FT("Zu einer Kreuzung kommt man nur von links oder von unten."), { gt: WEGE(3).flatMap((row, i) => row.map((v, j) => [3 - i, j, i && j ? `[${v}]` : String(v)])), e: ["Bis Z sind es [20] Wege."], lab: "Wege-Gitter" }] },
    { lv: 3, txt: "Was entdeckst du?", cols: 1, items: [{ choice: { q: "An jeder Kreuzung steht", opts: ["die Summe aus der Zahl links daneben und der Zahl darunter", "immer eine Zahl mehr", "das Doppelte der Zahl darunter"], ok: 0 } }] },
    { lv: 3, txt: "Vergleiche die Zahlen an den Kreuzungen mit den „Zählzahlen“ aus Fuchsheft 3.", cols: 1, items: [N("Es sind dieselben Zahlen: 1, 2, 1 / 1, 3, 3, 1 / 1, 4, 6, 4, 1 – nur schräg angeordnet.", "Was fällt dir auf?")] },
   ] },
 /* S. 5 */
 { t: "Geldbeträge legen",
   tasks: [
    { lv: 2, txt: "Lege genau 1 € nur mit 50-ct-, 20-ct- und 10-ct-Münzen. Finde alle Möglichkeiten.", cols: 1, items: [FT("Beginne mit möglichst vielen 50-ct-Münzen. Nimm dann immer eine weniger.")] },
    { lv: 2, txt: "", tables: [{ head: ["50 ct", "20 ct", "10 ct"], ex: [], rows: MUENZ.map(([a, b, c]) => [String(a), String(b), `[${c}]`]) }] },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Es gibt [10] Möglichkeiten."] }] },
    { lv: 3, txt: "Wie hast du gearbeitet, damit du keine Möglichkeit vergisst?", cols: 1, items: [N("Ich habe nach der Anzahl der 50-ct-Münzen geordnet (2, 1, 0) und dann die 20-ct-Münzen immer um eins verringert.", "Erkläre …")] },
    { lv: 2, txt: "Welche Möglichkeit braucht die wenigsten Münzen? Welche die meisten?", cols: 2, items: [{ e: ["wenigste: [2] Münzen"] }, { e: ["meiste: [10] Münzen"] }] },
    { lv: 3, txt: "Kann man 1 € mit genau 7 Münzen legen? Und mit genau 9 Münzen?", cols: 2, items: [{ choice: { q: "7 Münzen:", opts: ["ja", "nein"], ok: 0 }, e: ["[0] · 50 ct, [3] · 20 ct, [4] · 10 ct"], small: true, lab: "7 Münzen" }, { choice: { q: "9 Münzen:", opts: ["ja", "nein"], ok: 0 }, e: ["[0] · 50 ct, [1] · 20 ct, [8] · 10 ct"], small: true, lab: "9 Münzen" }] },
   ] },
 /* S. 6 */
 { t: "Würfelsummen",
   tasks: [
    { lv: 2, txt: "Mit zwei Würfeln wird gewürfelt. Die Augen werden addiert. Fülle die Tabelle.", tables: [{ head: ["+", "1", "2", "3", "4", "5", "6"], ex: [], rows: range(1, 6).map(a => [String(a), ...range(1, 6).map(b => `[${a + b}]`)]) }] },
    { lv: 2, txt: "Wie oft kommt jede Summe vor?", tables: [{ head: ["Summe", ...range(2, 12).map(String)], ex: [], rows: [["Anzahl", ...range(2, 12).map(s => `[${6 - Math.abs(7 - s)}]`)]] }] },
    { lv: 2, txt: "Welche Summe kommt am häufigsten vor? Welche am seltensten?", cols: 2, items: [{ e: ["am häufigsten: [7]"] }, { e: ["am seltensten: [2] und [12]"] }] },
    { lv: 3, txt: "Ein Spiel: Kind A gewinnt bei der Summe 6, 7 oder 8. Kind B gewinnt bei allen anderen Summen.", cols: 1, items: [{ e: ["A gewinnt in [16] Fällen, B in [20] Fällen."], choice: { q: "Ist das Spiel fair?", opts: ["Ja", "Nein"], ok: 1 }, small: true, lab: "Fair?" }, N("B hat trotzdem bessere Chancen, obwohl A die häufigsten Summen hat.", "Begründe mit der Tabelle …")] },
   ] },
 /* S. 7 */
 { t: "Wie wahrscheinlich?",
   tasks: [
    { lv: 2, txt: "Du ziehst ohne hinzusehen eine Kugel. Ordne zu: sicher, möglich, unmöglich.", cols: 1, items: [{ html: BEUTEL("rrrr", "A") + BEUTEL("rrbbb", "B") + BEUTEL("bbbbb", "C") }, ...[["Aus A ziehe ich eine rote Kugel.", 0], ["Aus B ziehe ich eine blaue Kugel.", 1], ["Aus C ziehe ich eine rote Kugel.", 2], ["Aus B ziehe ich eine gelbe Kugel.", 2], ["Aus B ziehe ich eine rote oder eine blaue Kugel.", 0]].map(([t, k]) => ({ e: [t], choice: { q: "", opts: SMU, ok: k }, small: true, lab: t }))] },
    { lv: 3, txt: "Du gewinnst, wenn du eine rote Kugel ziehst. Aus welchem Beutel ziehst du lieber?", cols: 1, items: [FT("Es kommt nicht nur auf die Anzahl der roten Kugeln an. Vergleiche rote und blaue Kugeln."), { html: BEUTEL("rrrb", "D") + BEUTEL("rrrrrrbbbb", "E"), choice: { q: "", opts: ["aus D", "aus E"], ok: 0 }, lab: "D oder E" }, N("In D kommen auf 1 blaue Kugel 3 rote. In E kommen auf 2 blaue nur 3 rote. In D ist Rot wahrscheinlicher, obwohl in E mehr rote Kugeln sind.", "Begründe …")] },
    { lv: 3, txt: "Rot soll wahrscheinlicher sein als Blau, Gelb unmöglich, und es sind genau 7 Kugeln. Wie viele rote und blaue?", cols: 1, items: [{ choice: { q: "", opts: ["4 rote und 3 blaue", "3 rote und 4 blaue", "4 rote, 2 blaue, 1 gelbe"], ok: 0 } }] },
   ] },
 /* S. 8 */
 { t: "Daten lesen und prüfen",
   tasks: [
    { lv: 2, txt: "Die Klasse 3b hat 60-mal gewürfelt und die Ergebnisse in ein Säulendiagramm eingetragen.", cols: 1, items: [{ html: SAEULE([[1, 9], [2, 11], [3, 10], [4, 8], [5, 12], [6, 10]], 0, 14, 2), e: ["Wie oft kam die 5? [12]", "Welche Zahl kam am seltensten? [4]", "Wie oft kam eine gerade Zahl? [29]"], small: true, lab: "Würfeldiagramm" }] },
    { lv: 3, txt: "Lars sagt: „Die 5 kommt bei diesem Würfel öfter, darum wette ich beim nächsten Wurf auf die 5.“", cols: 1, items: [{ choice: { q: "Was meinst du?", opts: ["Lars hat recht.", "Jede Zahl hat die gleiche Chance. Die Unterschiede sind Zufall."], ok: 1 } }] },
    { lv: 3, txt: "Dieses Diagramm zeigt die Lieblingsfarbe Blau in zwei Klassen. Maja sagt: „In Klasse A mögen dreimal so viele Kinder Blau.“", cols: 1, items: [FT("Schau dir an, bei welcher Zahl die senkrechte Achse beginnt."), { html: SAEULE([["Klasse A", 13], ["Klasse B", 11]], 10, 13, 1), e: ["Klasse A: [13] Kinder, Klasse B: [11] Kinder"], choice: { q: "Hat Maja recht?", opts: ["Ja", "Nein"], ok: 1 }, small: true, lab: "Maja" }, N("Die Säule A ist dreimal so hoch, aber die Achse beginnt bei 10, nicht bei 0. In A sind es nur 2 Kinder mehr.", "Erkläre …")] },
   ] },
 /* S. 9 */
 { t: "Sitzordnungen und Turniere",
   tasks: [
    { lv: 2, txt: "Anna, Ben und Can (A, B, C) setzen sich nebeneinander auf drei Stühle. Schreibe alle Sitzordnungen auf (alphabetisch).", cols: 1, items: [FT("Kürze die Namen mit A, B und C ab."), { e: ["[ABC] [ACB] [BAC] [BCA] [CAB] [CBA]"], small: true, lab: "Sitzordnungen" }] },
    { lv: 3, txt: "Anna möchte nicht neben Ben sitzen. Wie viele Sitzordnungen bleiben übrig?", cols: 1, items: [{ e: ["[2] Sitzordnungen: [ACB] und [BCA]"], small: true }, { choice: { q: "Begründung:", opts: ["Can muss in der Mitte sitzen.", "Anna muss links sitzen."], ok: 0 } }] },
    { lv: 3, txt: "Jetzt kommt Dana dazu. Wie viele Sitzordnungen gibt es für vier Kinder?", cols: 1, items: [{ e: ["4 · 3 · 2 · 1 = [24]"], small: true }, N("Für den ersten Stuhl gibt es 4 Kinder, dann 3, dann 2, dann 1. Oder: Jede der 6 Ordnungen mit drei Kindern, Dana kann an 4 Stellen dazu: 6 · 4 = 24.", "Begründe, ohne alle aufzuschreiben …")] },
    { lv: 2, txt: "Beim Fußballturnier spielt jede Mannschaft genau einmal gegen jede andere. Schreibe die 6 Spiele bei 4 Mannschaften auf (alphabetisch).", cols: 1, items: [{ e: ["[AB] [AC] [AD] [BC] [BD] [CD]"], small: true }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Händeschütteln",
   tip: { l: ["Forscherfrage: Bei einer Feier gibt sich jedes Kind mit jedem anderen genau einmal die Hand.", "Wie oft werden Hände geschüttelt?"] },
   tasks: [
    { lv: 2, txt: "Zeichne für jede Anzahl Punkte und verbinde jeden Punkt mit jedem anderen. Zähle die Linien.", tables: [{ head: ["Kinder", "2", "3", "4", "5", "6"], ex: [], rows: [["Handschläge", "[1]", "[3]", "[6]", "[10]", "[15]"]] }] },
    { lv: 3, txt: "Wie wächst die Anzahl?", cols: 1, items: [{ e: ["+[2], +[3], +[4], +[5] …"] }, N("Ein neues Kind gibt allen Kindern, die schon da sind, die Hand.", "Beschreibe das Muster …")] },
    { lv: 3, txt: "Wie viele Handschläge gibt es bei 10 Kindern? Und bei 24 Kindern?", cols: 1, items: [FT("Jedes der 10 Kinder gibt 9 Kindern die Hand. Aber dann hast du jeden Handschlag doppelt gezählt."), { e: ["10 Kinder: [45] Handschläge", "24 Kinder: [276] Handschläge"], small: true }] },
    { lv: 3, txt: "Vergleiche mit dem Turnier auf Seite 9.", cols: 1, items: [N("Ein Spiel ist wie ein Handschlag: Jede Mannschaft gegen jede einmal. 4 Mannschaften – 6 Spiele, wie bei 4 Kindern.", "Was ist gleich?")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["5 T-Shirts, 3 Hosen: [15] Kombinationen"], small: true }, { e: ["7 Kinder: [21] Handschläge"], small: true }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["alle Möglichkeiten systematisch finden", "begründen, warum ich keine Möglichkeit vergessen habe", "Wege im Gitter zählen", "Chancen vergleichen und Spiele auf Fairness prüfen", "Diagramme lesen und kritisch prüfen", "Muster bei Anzahlen erklären"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
