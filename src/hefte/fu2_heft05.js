/* Fuchsheft 5 (Klasse 2, Forderheft) · Alle Möglichkeiten und Zufall
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft5_Moeglichkeiten_und_Zufall.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft05", nr: "5", klasse: 2, fuchs: "2", version: 1,
  title: "Alle Möglichkeiten und Zufall",
  sub: "Kombinieren, systematisch zählen und Wahrscheinlichkeiten vergleichen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Die Kinder lösen kombinatorische Aufgaben zunächst handelnd oder zeichnerisch. Ziel ist der Übergang zum systematischen Vorgehen, mit dem sie begründen, dass sie alle Möglichkeiten gefunden haben. Im Bereich Zufall geht es um qualitative Vergleiche, nicht um Brüche."],
    ["Schwerpunkte", "Kombinatorik: alle Möglichkeiten systematisch finden · Zufall: sicher, möglich, unmöglich; qualitativ vergleichen · Darstellen: Tabellen, Baumstrukturen, Wegnetze, Codes · Muster in Anzahlen erkennen und vorhersagen."],
    ["S. 2–6", "Kombinationen mit/ohne Reihenfolge und Wiederholung; Produktregel anbahnen; Permutationen (6) und 2ⁿ (Türme); Jeder gegen jeden: Dreieckszahlen; Wege im Gitter: Zählverfahren an den Kreuzungen (Pascal’sches Dreieck)."],
    ["S. 7–10", "Augensumme: 7 am wahrscheinlichsten – gern mit echtem Würfelexperiment. Fairness bedeutet gleiche Chancen für die Spielenden. Domino 0–n: wieder Dreieckszahlen; Vernetzung mit S. 5."],
    ["Interaktive Umsetzung", "Kombinationen werden als Buchstaben-Codes eingetippt (z. B. VS für Vanille–Schoko), in vorgegebener Reihenfolge. Das Würfelexperiment, Türme bauen und Säckchen füllen bleiben handelnd; im Heft wird jeweils die passende Lösung ausgewählt oder die Anzahl eingetragen."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const NETZ5 = n => { const P = k => [60 + 44 * Math.sin(2 * k * Math.PI / n), 58 - 44 * Math.cos(2 * k * Math.PI / n)]; let s = '<svg viewBox="0 0 120 120" width="140">';
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) s += `<line x1="${P(a)[0]}" y1="${P(a)[1]}" x2="${P(b)[0]}" y2="${P(b)[1]}" stroke="#d0312d" stroke-width="1.3"/>`;
  for (let a = 0; a < n; a++) s += `<circle cx="${P(a)[0]}" cy="${P(a)[1]}" r="9" fill="#e8762c"/><text x="${P(a)[0]}" y="${P(a)[1] + 4}" fill="#fff" font-size="11" text-anchor="middle" font-weight="700">${"ABCDE"[a]}</text>`;
  return s + "</svg>"; };
const KC = { r: "#e06666", b: "#5b9bd5", g: "#7cbf5a", y: "#f2cf4f" };
const SACK = s => `<svg viewBox="0 0 70 62" width="84"><path d="M10 10 q-6 30 4 46 q20 8 42 0 q10 -16 4 -46 z" fill="#f1e2cc" stroke="#8a6d4d" stroke-width="1.6"/>${[...s].map((c, i) => `<circle cx="${21 + (i % 3) * 14}" cy="${48 - Math.floor(i / 3) * 13}" r="6" fill="${KC[c]}" stroke="#333" stroke-width=".8"/>`).join("")}</svg>`;
const SMU = ["sicher", "möglich", "unmöglich"];
const SM = (sack, name, satz, w) => ({ html: SACK(sack), e: [`${name}: ${satz}`], choice: { q: "", opts: SMU, ok: SMU.indexOf(w) }, small: true, lab: `${name} ${satz}` });
const GITTER = (r, c) => { const g = []; for (let i = 0; i < r; i++) { g.push([]); for (let j = 0; j < c; j++) g[i].push(i && j ? g[i - 1][j] + g[i][j - 1] : 1); } return g; };
const GT = (g, lab) => ({ gt: g.flatMap((row, i) => row.map((v, j) => [i, j, i && j ? `[${v}]` : String(v)])), lab });

const PAGES = [
 /* S. 2 */
 { t: "Eisbecher",
   tip: { l: ["Die Eisdiele hat Vanille, Schoko und Erdbeere.", "Schreibe für jede Kugel den Anfangsbuchstaben: V, S, E."], eq: "🍨 V S" },
   tasks: [
    { lv: 2, txt: "Du nimmst zwei Kugeln von verschiedenen Sorten. Welche Becher sind möglich? Finde alle (V zuerst, dann S).", cols: 1, items: [{ e: ["[VS] [VE] [SE]", "Es gibt [3] Becher."], small: true, lab: "Becher V S E" }] },
    { lv: 2, txt: "Jetzt gibt es auch noch Minze (M). Finde wieder alle Becher mit zwei verschiedenen Sorten.", cols: 1, items: [FT("Schreibe zuerst alle Becher mit Vanille auf, dann alle mit Schoko, die noch fehlen …"), { e: ["[VS] [VE] [VM] [SE] [SM] [EM]", "Es gibt [6] Becher."], small: true, lab: "Becher mit Minze" }] },
    { lv: 3, txt: "Bei der Waffel ist wichtig, welche Kugel unten und welche oben ist. Wie viele Waffeln mit zwei verschiedenen Sorten gibt es bei V, S und E?", cols: 1, items: [{ e: ["[VS] [SV] [VE] [EV] [SE] [ES]", "Es gibt [6] Waffeln."], small: true, lab: "Waffeln" }, N("Jeder Becher aus Aufgabe 1 gibt zwei Waffeln, weil man die Kugeln tauschen kann.", "Warum sind es doppelt so viele wie in Aufgabe 1?")] },
    { lv: 3, txt: "Im Becher dürfen jetzt auch zwei Kugeln von derselben Sorte sein (V, S, E). Wie viele Becher gibt es?", cols: 1, items: [{ e: ["Es gibt [6] Becher: die 3 aus Aufgabe 1 und dazu [VV], [SS], [EE]."], small: true }] },
    { lv: 3, txt: "Mit 3 Sorten gibt es 3 Becher, mit 4 Sorten 6 Becher. Vermute: Wie viele sind es mit 5 Sorten? Prüfe.", cols: 1, items: [{ e: ["Mit 5 Sorten: [10] Becher"] }, N("Die neue Sorte passt zu allen 4 alten: 6 + 4 = 10.", "Wie hast du geprüft?")] },
   ] },
 /* S. 3 */
 { t: "Anziehen",
   tip: { l: ["Emma hat 3 T-Shirts (rot, blau, gelb) und 2 Hosen (Jeans, kurze Hose)."] },
   tasks: [
    { lv: 2, txt: "Wie viele verschiedene Möglichkeiten hat Emma, sich anzuziehen? Stelle alle zusammen.", cols: 1, items: [{ kombi: KOMBI([["hemd", "r"], ["hemd", "b"], ["hemd", "y"]], [["hose", "#3f72af"], ["hose", "#a7c4e0"]]), e: ["Es gibt [6] Möglichkeiten."], lab: "Emma anziehen" }] },
    { lv: 3, txt: "Emma hat außerdem 2 Mützen. Wie viele Möglichkeiten sind es jetzt?", cols: 1, items: [{ e: ["Es gibt [12] Möglichkeiten."] }, N("Zu jeder der 6 Möglichkeiten passt jede der 2 Mützen: 6 + 6 = 12.", "Erkläre, ohne alle aufzuschreiben …")] },
    { lv: 3, txt: "Paul hat 4 T-Shirts. Wie viele Hosen braucht er für 12 verschiedene Möglichkeiten? Und für 20?", cols: 1, items: [{ e: ["12 Möglichkeiten: [3] Hosen", "20 Möglichkeiten: [5] Hosen"], small: true }] },
    { lv: 3, txt: "Zum Frühstück gibt es Milch, Kakao oder Saft und ein Brötchen mit Käse, Wurst, Honig oder Marmelade. Wie viele verschiedene Frühstücke sind möglich?", cols: 1, items: [{ e: ["[3] Getränke · [4] Brötchen = [12] Frühstücke"], small: true }] },
   ] },
 /* S. 4 */
 { t: "Türme bauen",
   tasks: [
    { lv: 2, txt: "Baue Türme aus einem roten, einem blauen und einem gelben Stein. Wie viele verschiedene Türme gibt es?", cols: 1, items: [FT("Welcher Stein liegt unten? Für jeden unteren Stein gibt es zwei Türme."), { e: ["unten rot: [2] Türme", "unten blau: [2] Türme", "unten gelb: [2] Türme", "Es gibt [6] Türme."], small: true, lab: "Türme rot blau gelb" }] },
    { lv: 3, txt: "Jetzt hast du nur rote und blaue Steine, aber so viele du willst. Jeder Turm ist 3 Steine hoch.", cols: 1, items: [{ e: ["Es gibt [8] Türme."] }] },
    { lv: 3, txt: "Wie viele Türme aus roten und blauen Steinen gibt es bei 1, 2, 3 oder 4 Steinen Höhe?", tables: [{ head: ["Höhe", "1", "2", "3", "4"], ex: [], rows: [["Türme", "[2]", "[4]", "[8]", "[16]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [{ choice: { q: "Mit jedem Stein mehr wird die Anzahl", opts: ["verdoppelt", "um 2 größer", "gleich"], ok: 0 } }, N("Jeder Turm bekommt oben einen roten oder einen blauen Stein dazu.", "Warum?")] },
    { lv: 3, txt: "Jetzt baust du Türme aus vier verschiedenen Steinen: rot, blau, gelb und grün. Wie viele Türme gibt es?", cols: 1, items: [{ e: ["[4] · [6] = [24] Türme"], small: true }, N("Jeder der 4 Steine kann unten liegen. Darauf passen jedes Mal 6 Türme aus 3 Steinen.", "Erkläre mit Aufgabe 1 …")] },
   ] },
 /* S. 5 */
 { t: "Jeder gegen jeden",
   tasks: [
    { lv: 2, txt: "Anna, Ben, Cem und Dana spielen Tischtennis. Jedes Kind spielt einmal gegen jedes andere.", cols: 1, items: [{ html: NETZ5(4), e: ["[AB] [AC] [AD] [BC] [BD] [CD]", "Es sind [6] Spiele."], small: true, lab: "4 Kinder" }] },
    { lv: 2, txt: "Jetzt spielt auch Emil mit. Wie viele Spiele sind es mit 5 Kindern?", cols: 1, items: [{ html: NETZ5(5), e: ["Es sind [10] Spiele."], small: true, lab: "5 Kinder" }] },
    { lv: 3, txt: "Fülle die Tabelle aus. Setze fort.", tables: [{ head: ["Kinder", "2", "3", "4", "5", "6", "7"], ex: [], rows: [["Spiele", "1", "[3]", "[6]", "[10]", "[15]", "[21]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [N("Es kommen immer 2, 3, 4, 5, 6 dazu. Das neue Kind spielt gegen alle, die schon da sind.", "Was fällt dir auf?")] },
    { lv: 3, txt: "Beim Geburtstag stoßen 8 Kinder mit Saft an. Jedes Kind stößt mit jedem anderen genau einmal an. Wie oft klingen die Gläser?", cols: 1, items: [{ e: ["[28]-mal"] }] },
   ] },
 /* S. 6 */
 { t: "Wege im Gitter",
   tip: { l: ["Du gehst vom Start S zum Ziel Z.", "Du darfst nur nach rechts (→) oder nach unten (↓) gehen."] },
   tasks: [
    { lv: 2, txt: "Kleines Gitter (2 Kästchen breit, 2 Kästchen hoch). Wie viele Wege gibt es?", cols: 1, items: [FT("Jeder Weg hat genau zwei → und zwei ↓."), { e: ["→→↓↓   →↓→↓   →↓↓→   ↓→→↓   ↓→↓→   ↓↓→→", "Es gibt [6] Wege."], small: true, lab: "Gitter 2×2" }] },
    { lv: 3, txt: "Jetzt ist das Gitter breiter (3 Kästchen breit, 2 hoch). Jeder Weg hat drei → und zwei ↓. Wie viele Wege gibt es?", cols: 1, items: [{ e: ["Es gibt [10] Wege."] }] },
    { lv: 3, txt: "Ein Trick: Schreibe an jeden Punkt, auf wie vielen Wegen man ihn erreichen kann. Ein Punkt bekommt die Zahl vom Punkt links plus die Zahl vom Punkt darüber.", cols: 1, items: [GT(GITTER(4, 4), "Wege-Gitter"), { e: ["Zum Ziel unten rechts gibt es [20] Wege."], small: true }, N("In der ersten Reihe und Spalte steht überall 1, weil es dorthin nur einen Weg gibt.", "Warum steht am Rand überall 1?")] },
   ] },
 /* S. 7 */
 { t: "Würfeln mit zwei Würfeln",
   tasks: [
    { lv: 2, txt: "Du würfelst mit zwei Würfeln und rechnest die Augen zusammen. Welche Summen sind möglich? (von klein nach groß)", cols: 1, items: [{ e: [LIST(range(2, 12))], lab: "Summen" }] },
    { lv: 3, txt: "Fülle die Tabelle aus.", tables: [{ head: ["+", "1", "2", "3", "4", "5", "6"], ex: [], rows: range(1, 6).map(a => [String(a), ...range(1, 6).map(b => `[${a + b}]`)]) }] },
    { lv: 3, txt: "Wie oft kommt jede Summe in der Tabelle vor?", cols: 4, items: [[2, 1], [3, 2], [6, 5], [7, 6], [8, 5], [12, 1]].map(([s, n]) => ({ e: [`${s}: [${n}]-mal`], small: true })) },
    { lv: 3, txt: "Tim: „Ich wette auf die 12.“ Ana: „Ich wette auf die 7.“", cols: 1, items: [{ choice: { q: "Wer hat die besseren Chancen?", opts: ["Tim", "Ana", "beide gleich"], ok: 1 } }, N("Die 7 kommt in der Tabelle 6-mal vor (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), die 12 nur einmal (6+6).", "Begründe mit der Tabelle …")] },
    { lv: 3, txt: "Welche Summe würdest du wählen, wenn die 7 schon vergeben ist?", cols: 1, items: [{ choice: { q: "", opts: ["2 oder 12", "6 oder 8", "3 oder 11"], ok: 1 } }] },
    { lv: 2, txt: "Würfle 30-mal mit zwei echten Würfeln. Mache auf Papier eine Strichliste. Passt dein Ergebnis zur Tabelle?", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }, N("Die Ergebnisse sind zufällig. Meist kommen 6, 7 und 8 oft vor, 2 und 12 selten. Eine Abweichung ist kein Fehler.", "Was ist dir aufgefallen?")] },
   ] },
 /* S. 8 */
 { t: "Sicher, möglich, unmöglich",
   tasks: [
    { lv: 2, txt: "Du ziehst mit geschlossenen Augen eine Kugel aus dem Säckchen. Tippe an.", cols: 3, items: [
      SM("rrrrrr", "A", "Die Kugel ist rot.", "sicher"), SM("rrbbyy", "B", "Die Kugel ist rot.", "möglich"), SM("bbbbby", "C", "Die Kugel ist rot.", "unmöglich"),
      SM("rrrrrr", "A", "Die Kugel ist blau.", "unmöglich"), SM("rrbbyy", "B", "Die Kugel ist blau.", "möglich"), SM("bbbbby", "C", "Die Kugel ist blau.", "möglich"),
      SM("rrrrrr", "A", "Die Kugel ist nicht gelb.", "sicher"), SM("rrbbyy", "B", "Die Kugel ist nicht gelb.", "möglich"), SM("bbbbby", "C", "Die Kugel ist nicht gelb.", "möglich")] },
    { lv: 2, txt: "Aus welchem Säckchen ziehst du am ehesten eine blaue Kugel?", cols: 1, items: [{ html: SACK("rrrrrr") + SACK("rrbbyy") + SACK("bbbbby"), choice: { q: "Säckchen", opts: ["A", "B", "C"], ok: 2 }, lab: "am ehesten blau" }] },
    { lv: 3, txt: "6 Kugeln im Säckchen: Rot soll wahrscheinlicher sein als Blau. Gelb soll unmöglich sein. Welches Säckchen passt?", cols: 1, items: [{ choice: { q: "", opts: ["4 rote und 2 blaue", "3 rote und 3 blaue", "4 rote, 1 blaue und 1 gelbe"], ok: 0 } }] },
    { lv: 3, txt: "Rot und Blau sollen gleich wahrscheinlich sein. Gelb soll möglich, aber sehr unwahrscheinlich sein. Welches Säckchen passt?", cols: 1, items: [{ choice: { q: "", opts: ["4 rote und 4 blaue", "4 rote, 4 blaue und 1 gelbe", "3 rote, 3 blaue und 3 gelbe"], ok: 1 } }] },
   ] },
 /* S. 9 */
 { t: "Glücksräder",
   tasks: [
    { lv: 2, txt: "Lisa gewinnt bei Rot, Ben gewinnt bei Blau. Ist das Spiel fair (gerecht)?", cols: 3, items: [[[["r", 3], ["b", 3]], 0], [[["r", 4], ["b", 2]], 1], [[["r", 2], ["b", 2], ["y", 4]], 0]].map(([c, ok], i) => ({ cap: `Rad ${i + 1}`, rad: RAD(c), choice: { q: "", opts: ["fair", "nicht fair"], ok }, lab: `Rad ${i + 1}` })) },
    { lv: 2, txt: "Bei Rad 3 sagt Ben: „Das ist doch unfair, weil meistens Gelb kommt!“", cols: 1, items: [{ choice: { q: "Hat Ben recht?", opts: ["Ja", "Nein"], ok: 1 } }, N("Gelb kommt am häufigsten, aber dann gewinnt keiner. Zwischen Lisa und Ben ist es trotzdem gerecht.", "Erkläre …")] },
    { lv: 3, txt: "Blau soll doppelt so wahrscheinlich sein wie Rot. Grün soll genauso wahrscheinlich sein wie Rot. Das Rad hat 8 Felder.", cols: 1, items: [{ e: ["[4] Felder blau, [2] Felder rot, [2] Felder grün"], small: true }] },
    { lv: 3, txt: "Finn: „Bei Rad 2 kommt bestimmt Rot.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja, Rot ist sicher.", "Nein, Rot ist wahrscheinlicher, aber nicht sicher.", "Nein, Rot ist unmöglich."], ok: 1 } }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Dominosteine",
   tip: { l: ["Ein Dominostein hat zwei Felder mit Augen.", "Der Stein 1|2 ist derselbe wie 2|1. Es gibt auch Steine wie 0|0 oder 2|2."] },
   tasks: [
    { lv: 2, txt: "Ein Spiel hat Steine mit 0, 1 oder 2 Augen auf jedem Feld. Wie viele Steine sind es?", cols: 1, items: [{ e: ["0|0  0|1  0|2  1|1  1|2  2|2", "Es sind [6] Steine."], small: true }] },
    { lv: 3, txt: "Wie viele Steine gibt es mit 0 bis 1 Augen? Und mit 0 bis 3 Augen?", cols: 1, items: [{ e: ["0 bis 1: [3] Steine   0 bis 3: [10] Steine"], small: true }] },
    { lv: 3, txt: "Fülle die Tabelle aus. Woher kennst du diese Zahlen?", tables: [{ head: ["höchste Augenzahl", "1", "2", "3", "4", "5", "6"], ex: [], rows: [["Steine", "[3]", "[6]", "[10]", "[15]", "[21]", "[28]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [{ choice: { q: "Diese Zahlen kenne ich von", opts: ["Jeder gegen jeden (Seite 5)", "den Eisbechern", "der Würfeltabelle"], ok: 0 } }] },
    { lv: 3, txt: "Lege die 6 Steine mit 0 bis 2 Augen zu einer Kette. Gleiche Augenzahlen müssen aneinanderliegen.", cols: 1, items: [{ choice: { q: "Kannst du sogar einen Kreis legen?", opts: ["Ja", "Nein"], ok: 0 } }, N("0|0 0|1 1|1 1|2 2|2 2|0 – das Ende passt wieder an den Anfang.", "Meine Kette: …")] },
    { lv: 3, txt: "Wie viele Augen haben alle 6 Steine zusammen?", cols: 1, items: [{ e: ["0 + 1 + 2 + 2 + 3 + 4 = [12] Augen"], small: true }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Kakao oder Milch (K, M) und Brot, Müsli oder Ei? Wie viele Frühstücke?", cols: 1, items: [{ e: ["[2] · [3] = [6] Frühstücke"], small: true }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich finde alle Möglichkeiten, indem ich ordentlich vorgehe.", "Ich kann erklären, warum ich keine Möglichkeit vergessen habe.", "Ich erkenne Muster in Anzahlen und kann vorhersagen.", "Ich weiß, was sicher, möglich und unmöglich bedeutet.", "Ich kann Chancen vergleichen und begründen.", "Ich kann ein Säckchen oder Glücksrad passend gestalten."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
