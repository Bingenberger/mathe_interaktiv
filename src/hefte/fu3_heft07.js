/* Fuchsheft 7 (Klasse 3, Forderheft) · Raum-Füchse
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft7_Raum-Fuechse.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft07", nr: "7", klasse: 3, fuchs: "3", version: 1,
  title: "Raum-Füchse",
  sub: "Würfel, Gebäude, Spiegelbilder und Flächen erforschen",
  tool: ["netz", "wb", "koe", "karo", "geo"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Steckwürfel, Spiegel und Karopapier helfen dir.",
  notes: [
    ["Leitideen", "Raum und Form (Raumvorstellung, Symmetrie, Körper); Größen und Messen (Umfang und Flächeninhalt)."],
    ["S. 2–5", "Mentales Falten vor dem handelnden Prüfen; Gegenseiten im 4er-Streifen jede zweite. Verdeckte Würfel thematisieren (12, 9, 12). Mehrdeutigkeit von Ansichten: Min-/Max-Gebäude (6 bzw. 11). Doppelte Spiegelung; Achsen bei Buchstaben schriftabhängig – Diskussion zulassen."],
    ["S. 6–10", "Strukturiertes Zählen nach Größen (Quadratzahl- und Dreieckszahlsummen). Fläche und Umfang sind unabhängig. Eulersche Formel E + F − K = 2 entdecken. Kantenmodelle: +8 Stäbe, +4 Kugeln je Würfel. 12 Pentominos, 8 davon Schachtelnetze. 11 Würfelnetze (6 + 4 + 1)."],
    ["Interaktive Umsetzung", "Ansichten und Spiegelbilder werden im Gitter angetippt. „Von rechts“: links im Bild ist vorne, rechts ist hinten. In Bauplänen steht „–“ für ein leeres Feld. Netze ausschneiden, Pentominos und alle Würfelnetze zeichnen bleiben auf Papier. Begründungen ins freie Feld (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const SUMM = rows => rows.flat().reduce((a, b) => a + b, 0);
const PLANB = rows => ({ bau2: BAU2(rows), e: [...rows.map(r => r.map(v => v ? `[${v}]` : "–").join(" | ")), `[${SUMM(rows)}] Würfel`], small: true, lab: `Bauplan ${rows.map(r => r.join("")).join("/")}` });
const ANS = (hs, H, name) => ({ cap: name, gmu: GMU(range(1, H).reverse().map(l => hs.map(x => x >= l ? "1" : "0").join("")), 0, "r"), lab: `Ansicht ${name}` });
const OBEN = rows => ({ cap: "von oben", gmu: GMU(rows.map(r => r.map(v => v ? "1" : "0").join("")), 0, "r"), lab: "Ansicht von oben" });
const views = rows => ({ v: rows[0].map((_, c) => Math.max(...rows.map(r => r[c]))), r: rows.map(r => Math.max(...r)).reverse() });
const mir = h => h + [...h].reverse().join("");
const SPS = (rows, color = "r") => ({ gmu: { ...GMU(rows.map(mir), rows[0].length, color), axis: true }, lab: "Spiegelbild" });
const SPW = (top, color = "r") => ({ gmu: { ...GMU([...top, ...[...top].reverse()], 0, color), gr: top.length }, lab: "Spiegelbild waagerecht" });
const NZ = (cells, ja, name, q = "") => ({ cap: name, netz: NETZ(cells), choice: { q, opts: ["ja", "nein"], ok: ja ? 0 : 1 }, lab: name });
const GITTER = n => { const d = 90 / n; let s = `<svg viewBox="0 0 100 100" width="90"><g stroke="#333" stroke-width="2" fill="none">`; for (let i = 0; i <= n; i++) s += `<line x1="${5 + i * d}" y1="5" x2="${5 + i * d}" y2="95"/><line x1="5" y1="${5 + i * d}" x2="95" y2="${5 + i * d}"/>`; return s + "</g></svg>"; };
const TRI = n => { const A = [55, 3], B = [5, 95], C = [105, 95], L = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t], ln = (p, q) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`;
  let s = `<svg viewBox="0 0 110 100" width="110"><g stroke="#333" stroke-width="1.6" fill="#fdf3e6"><polygon points="55,3 5,95 105,95"/>`;
  for (let i = 1; i < n; i++) s += ln(L(A, B, i / n), L(A, C, i / n)) + ln(L(B, C, i / n), L(A, B, (n - i) / n)) + ln(L(B, C, i / n), L(A, C, i / n));
  return s + "</g></svg>"; };
const PLAN3 = [[1, 2, 0], [2, 3, 1], [1, 1, 1]];

const PAGES = [
 /* S. 2 */
 { t: "Würfelnetze",
   tip: { l: ["Ein Würfelnetz besteht aus 6 Quadraten, die man ohne Überlappung zu einem Würfel falten kann."] },
   tasks: [
    { lv: 2, txt: "Welche Figuren kann man zu einem Würfel falten? Stelle sie dir zuerst nur im Kopf vor, prüfe dann mit Papier.", cols: 3, items: [FT("Wähle ein Quadrat als Boden. Klappe in Gedanken die anderen Quadrate hoch."), { html: "" }, { html: "" },
      NZ([[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], 1, "A"), NZ([[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], 0, "B"), NZ([[0, 0], [1, 0], [1, 1], [1, 2], [2, 2], [2, 3]], 1, "C"),
      NZ([[0, 0], [0, 1], [1, 1], [1, 2], [0, 2], [2, 1]], 0, "D"), NZ([[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [2, 3]], 1, "E"), NZ([[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [1, 4]], 0, "F")] },
    { lv: 3, txt: "Erkläre bei einer Figur, die kein Würfelnetz ist, was beim Falten passiert.", cols: 1, items: [N("B: Vier Quadrate bilden ein großes Quadrat – beim Falten müssten sie alle an einer Ecke zusammenkommen. F: Fünf in einer Reihe – das fünfte Quadrat liegt wieder auf dem ersten.", "Erkläre …")] },
    { lv: 3, txt: "Bei einem Spielwürfel ergeben gegenüberliegende Seiten zusammen immer 7. Trage die fehlenden Augenzahlen ein.", cols: 2, items: [FT("Welche Fläche liegt gegenüber der 1? Sie berührt die 1 beim Falten nicht."), { html: "" },
      { gt: [[0, 1, "2"], [1, 0, "3"], [1, 1, "1"], [1, 2, "[4]"], [1, 3, "[6]"], [2, 1, "[5]"]], lab: "Spielwürfel 1" },
      { gt: [[0, 0, "3"], [1, 0, "1"], [1, 1, "2"], [1, 2, "[6]"], [1, 3, "[5]"], [2, 3, "[4]"]], lab: "Spielwürfel 2" }] },
   ] },
 /* S. 3 */
 { t: "Würfelgebäude und Baupläne",
   tasks: [
    { lv: 2, txt: "Schreibe zu jedem Gebäude den Bauplan (obere Zeile = hinten, – = leer). Wie viele Würfel sind es?", cols: 1, items: [FT("Im Bauplan steht in jedem Feld, wie viele Würfel übereinander stehen. Achtung: Manche Würfel sind versteckt."), PLANB([[1, 2, 1], [3, 1, 0], [2, 1, 1]]), PLANB([[2, 0], [1, 1], [3, 2]]), PLANB([[1, 1, 1], [2, 1, 0], [3, 2, 1]])] },
    { lv: 3, txt: "Max sagt: „Bei Gebäude 1 sehe ich nur 10 Würfel, also sind es 10.“", cols: 1, items: [{ choice: { q: "Was meinst du?", opts: ["Max hat recht.", "Es sind mehr: Manche Würfel sind versteckt."], ok: 1 } }] },
    { lv: 2, txt: "Wie viele Würfel fehlen bei Gebäude 1, damit ein großer Würfel aus 3 · 3 · 3 Würfeln entsteht?", cols: 1, items: [{ e: ["[27] − [12] = [15] Würfel"], small: true }] },
    { lv: 3, txt: "Baue mit 8 Würfeln ein Gebäude, bei dem man von vorne genau so viele Würfelflächen sieht wie von oben.", cols: 1, items: [N("Zum Beispiel ein Bauplan mit 2 · 2 Feldern und je 2 Würfeln: von vorne 4 Quadrate, von oben 4 Quadrate.", "Mein Bauplan: …")] },
   ] },
 /* S. 4 */
 { t: "Ansichten",
   tasks: [
    { lv: 2, txt: "Male die Ansichten dieses Gebäudes in die Kästchen.", cols: 2, items: [{ bau2: BAU2(PLAN3), cap: "Gebäude" }, FT("Von vorne siehst du in jeder Spalte nur den höchsten Turm. Von rechts siehst du in jeder Reihe den höchsten Turm."), ANS(views(PLAN3).v, 3, "von vorne"), ANS(views(PLAN3).r, 3, "von rechts"), OBEN(PLAN3)] },
    { lv: 3, txt: "Ein Gebäude steht auf 2 · 3 Feldern. Von vorne sieht man die Höhen 2, 1, 3. Von rechts sieht man die Höhen 2 (vorne) und 3 (hinten).", cols: 1, items: [{ e: ["a) höchstens [11] Würfel", "b) mindestens [6] Würfel"], small: true, lab: "Min/Max" }, N("Höchstens: in jedes Feld so viel, wie beide Ansichten erlauben (2, 1, 3 / 2, 1, 2) = 11. Mindestens: 3 hinten rechts, 2 vorne links, 1 in der Mitte = 6.", "Wie hast du überlegt?")] },
    { lv: 3, txt: "Warum kann man aus zwei Ansichten nicht immer genau sagen, wie viele Würfel es sind?", cols: 1, items: [N("Würfel hinter anderen Würfeln sieht man in keiner Ansicht. Man weiß nur, wie hoch es in einer Reihe oder Spalte höchstens ist.", "Erkläre …")] },
   ] },
 /* S. 5 */
 { t: "Spiegeln",
   tasks: [
    { lv: 2, txt: "Ergänze die Figuren an der Spiegelachse.", cols: 2, items: [SPS(["0010", "0111", "1110", "0010", "0101"]), SPW(["101101", "011110", "110011"], "b")] },
    { lv: 3, txt: "Diese Figur hat zwei Spiegelachsen. Spiegle erst an der senkrechten Achse, dann alles an der waagerechten.", cols: 2, items: [FT("Spiegle zuerst an einer Achse. Spiegle dann das Ergebnis an der anderen Achse."), { html: "" }, SPS(["110", "011", "001"]), SPW(["110011", "011110", "001100"])] },
    { lv: 2, txt: "Wie viele Spiegelachsen hat jeder Buchstabe?", cols: 3, items: [["A", 1], ["H", 2], ["N", 0], ["X", 2], ["S", 0], ["E", 1]].map(([b, n]) => ({ html: `<b style="font-family:Arial;font-size:30px">${b}</b>`, e: [`[${n}] Achsen`], lab: `Buchstabe ${b}` })) },
    { lv: 3, txt: "Wie viele Spiegelachsen hat …", cols: 3, items: [["ein Quadrat", 4], ["ein Rechteck (kein Quadrat)", 2], ["ein gleichseitiges Dreieck", 3]].map(([t, n]) => ({ e: [`${t}: [${n}]`], small: true })).concat([N("Ein Rechteck hat keine Achse auf der Diagonale: Beim Falten passen die Ecken nicht aufeinander.", "Warum hat das Rechteck keine Achse auf der Diagonale?")]) },
   ] },
 /* S. 6 */
 { t: "Figuren zählen",
   tasks: [
    { lv: 2, txt: "Wie viele Quadrate siehst du? Zähle auch die großen Quadrate.", cols: 3, items: [FT("Ordne nach der Größe: Wie viele 1 · 1-Quadrate, wie viele 2 · 2-Quadrate …?"), { html: "" }, { html: "" }, ...[[2, 5], [3, 14], [4, 30]].map(([n, q]) => ({ html: GITTER(n), e: [`${n} · ${n}: [${q}]`], lab: `Gitter ${n}` }))] },
    { lv: 3, txt: "Sage voraus, wie viele Quadrate es im 5 · 5-Gitter gibt.", cols: 1, items: [{ e: ["25 + 16 + 9 + 4 + 1 = [55]"], small: true }, N("Es kommen immer die Quadratzahlen dazu.", "Begründe mit einem Muster …")] },
    { lv: 3, txt: "Wie viele Dreiecke findest du? Auch auf dem Kopf stehende Dreiecke zählen!", cols: 2, items: [FT("Vergiss die Dreiecke nicht, die auf der Spitze stehen."), { html: "" }, { html: TRI(2), e: ["[5] Dreiecke"], lab: "Dreieck 2" }, { html: TRI(3), e: ["[13] Dreiecke"], lab: "Dreieck 3" }] },
    { lv: 3, txt: "Wie viele Rechtecke gibt es in einem Streifen aus 4 Kästchen? Und aus 5 Kästchen?", cols: 2, items: [{ e: ["4 Kästchen: [10]"] }, { e: ["5 Kästchen: [15]"] }] },
   ] },
 /* S. 7 */
 { t: "Umfang und Fläche",
   tip: { l: ["Flächeninhalt: Anzahl der Kästchen.", "Umfang: Anzahl der Kästchenseiten am Rand."] },
   tasks: [
    { lv: 2, txt: "Bestimme Flächeninhalt und Umfang.", cols: 3, items: [["A", [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], 10], ["B", [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2]], 14], ["C", [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1]], 12]].map(([n, c, u]) => ({ cap: n, netz: NETZ(c), e: ["Fläche [6]", `Umfang [${u}]`], small: true, lab: `Figur ${n}` })) },
    { lv: 3, txt: "Alle drei Figuren haben dieselbe Fläche. Warum ist der Umfang verschieden?", cols: 1, items: [N("Je mehr Kästchen aneinanderstoßen, desto weniger Seiten liegen außen. Die kompakte Figur A hat den kleinsten Umfang.", "Erkläre …")] },
    { lv: 3, txt: "Finde alle Rechtecke aus genau 24 Kästchen.", tables: [{ head: ["Rechteck", "1 · 24", "2 · 12", "3 · 8", "4 · 6"], ex: [], rows: [["Umfang", "[50]", "[28]", "[22]", "[20]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [{ choice: { q: "Den kleinsten Umfang hat", opts: ["1 · 24", "2 · 12", "3 · 8", "4 · 6"], ok: 3 } }] },
    { lv: 3, txt: "Aus einem Rechteck (5 · 4 Kästchen) wird ein Eckkästchen weggeschnitten. Was passiert mit Fläche und Umfang?", cols: 1, items: [{ e: ["Fläche: 20 → [19]", "Umfang: 18 → [18]"], small: true, lab: "Ecke weg" }, N("Zwei Seiten fallen weg, aber zwei neue Seiten kommen in der Ecke dazu.", "Begründe …")] },
   ] },
 /* S. 8 */
 { t: "Körper untersuchen",
   tasks: [
    { lv: 2, txt: "Zähle Ecken, Kanten und Flächen.", cols: 1, items: [FT("Versteckte Kanten hinten nicht vergessen.")] },
    { lv: 2, txt: "", tables: [{ head: ["Körper", "Ecken", "Kanten", "Flächen"], ex: [], rows: [["Würfel", "[8]", "[12]", "[6]"], ["Quader", "[8]", "[12]", "[6]"], ["Pyramide (Grundfläche Quadrat)", "[5]", "[8]", "[5]"], ["Dreiecksprisma", "[6]", "[9]", "[5]"]] }] },
    { lv: 3, txt: "Rechne bei jedem Körper: Ecken + Flächen − Kanten. Was fällt dir auf?", cols: 1, items: [{ e: ["Würfel: 8 + 6 − 12 = [2]", "Pyramide: 5 + 5 − 8 = [2]", "Prisma: 6 + 5 − 9 = [2]"], small: true, lab: "Ecken + Flächen − Kanten" }, { choice: { q: "Es kommt immer", opts: ["2", "0", "6"], ok: 0 } }] },
    { lv: 3, txt: "Tom baut Kantenmodelle aus Stäben und Knetkugeln.", tables: [{ head: ["Modell", "Stäbe", "Kugeln"], ex: [], rows: [["1 Würfel", "[12]", "[8]"], ["2 Würfel aneinander", "[20]", "[12]"], ["3 Würfel in einer Reihe", "[28]", "[16]"], ["10 Würfel in einer Reihe", "[84]", "[44]"]] }] },
    { lv: 3, txt: "Erkläre, wie du die Zahlen für 10 Würfel gefunden hast.", cols: 1, items: [FT("Wenn ein Würfel angebaut wird, kann eine Fläche mitbenutzt werden. Wie viele Stäbe und Kugeln kommen dann neu dazu?"), { e: ["Für jeden neuen Würfel kommen [8] Stäbe und [4] Kugeln dazu."], small: true, lab: "dazu" }] },
   ] },
 /* S. 9 */
 { t: "Pentominos",
   tip: { l: ["Pentominos bestehen aus 5 Quadraten, die mit ganzen Seiten aneinanderliegen.", "Gedrehte und gespiegelte Formen zählen nicht doppelt."] },
   tasks: [
    { lv: 3, txt: "Finde möglichst viele verschiedene Pentominos (auf Karopapier). Wie viele gibt es?", cols: 1, items: [FT("Ordne nach der längsten Reihe: 5 in einer Reihe, dann 4, dann 3 …"), { e: ["Es gibt [12] Pentominos."] }] },
    { lv: 3, txt: "Welche Pentominos kann man zu einer Schachtel ohne Deckel falten?", cols: 2, items: [NZ([[0, 0], [1, 0], [2, 0], [3, 0], [3, 1]], 1, "L", "Schachtel?"), NZ([[0, 0], [0, 2], [1, 0], [1, 1], [1, 2]], 0, "U", "Schachtel?"), NZ([[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]], 1, "X", "Schachtel?"), NZ([[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]], 0, "P", "Schachtel?")] },
    { lv: 3, txt: "An welches Pentomino kann man ein sechstes Quadrat setzen, sodass ein Würfelnetz entsteht?", cols: 1, items: [{ choice: { q: "", opts: ["an das X (Kreuz), an einen Arm", "an das P", "an das U"], ok: 0 } }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Alle Würfelnetze",
   tip: { l: ["Forscherfrage: Wie viele verschiedene Würfelnetze gibt es?", "Gedrehte und gespiegelte Netze zählen nicht doppelt."] },
   tasks: [
    { lv: 3, txt: "Finde möglichst viele Würfelnetze. Zeichne sie auf Karopapier. Wie viele hast du in jeder Gruppe gefunden?", cols: 1, items: [FT("Ordne nach der längsten Reihe: Netze mit 4 Quadraten in einer Reihe, mit 3, mit 2."), { e: ["längste Reihe 4 Quadrate: [6]", "längste Reihe 3 Quadrate: [4]", "längste Reihe 2 Quadrate: [1]", "zusammen: [11]"], small: true, lab: "alle Netze" }] },
    { lv: 3, txt: "Warum kann ein Würfelnetz keine Reihe aus 5 Quadraten haben?", cols: 1, items: [N("Vier Quadrate in einer Reihe bilden schon einen Ring rund um den Würfel. Das fünfte Quadrat läge wieder auf dem ersten.", "Begründe …")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["Rechteck 3 · 5: Fläche [15], Umfang [16]"], small: true }, { e: ["Quadrate im 6 · 6-Gitter: [91]"], small: true }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Würfelnetze erkennen und gegenüberliegende Flächen finden", "Baupläne und Ansichten zeichnen", "Figuren an einer oder zwei Achsen spiegeln", "Figuren systematisch zählen", "Umfang und Fläche vergleichen und begründen", "Körper und Kantenmodelle untersuchen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
