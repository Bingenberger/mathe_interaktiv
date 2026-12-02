/* Fuchsheft 5 (Klasse 4, Forderheft) · Raum-Füchse
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_5_Raum-Fuechse.pdf (+ _Loesungen). Seite i = Papierseite i+2.
   Würfelgebäude über BAU2 (Engine), Netze/Pentominos als BW-net-Karten ([Zeile, Spalte]), FEHLT (NETZL) wie K4 20F. */
const HEFT = {
  id: "fu4heft05", nr: "5", klasse: 4, fuchs: "4", version: 1,
  title: "Raum-Füchse",
  sub: "Würfelgebäude, Ansichten, Würfelnetze, Spielwürfel, angemalte Würfel, Symmetrie, Pentominos, Umfang und Fläche",
  tool: ["geo", "karo"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Raum und Form (sich im Raum orientieren, geometrische Figuren erkennen und darstellen, Symmetrie, Flächen- und Rauminhalte vergleichen)."],
    ["Didaktischer Kern", "Räumliches Vorstellungsvermögen durch mentales Operieren (Ansichten, Falten, Spiegeln). Systematisches Vorgehen und Begründen (alle Pentominos, angemalte Würfel, Umfang vs. Fläche). Steckwürfel bereitlegen."],
    ["S. 2–6", "Isometrische Darstellung ↔ Bauplan. Mehrdeutigkeit der Ansichten: Minimum 7, Maximum 10. Würfelnetze: Deckel an verschiedenen Gürtelfeldern (4 Lösungen). Gegenüberliegende Felder im Netz mit genau einem Feld dazwischen; 3 + 14 = 17. Angemalte Würfel: 3³: 8/12/6/1, 4³: 8/24/24/8, Ecken immer 8."],
    ["S. 7–11", "Achsensymmetrie; Buchstaben sortieren. 8 Pentominos (F, L, N, T, W, X, Y, Z) bilden offene Schachteln. Umfang und Fläche sind unabhängig: 12 Kästchen 14 bis 26 cm; Rechtecke mit U = 20 cm. Ergänzungs- und Zerlegungsstrategien, schräge Quadrate. Summe der Quadratzahlen bis 64 = 204; Rechtecke im 2 · 2-Gitter: 9."],
    ["Interaktive Umsetzung", "Baupläne werden eingetragen, Netze und Pentominos angetippt, ein fehlendes Quadrat ins Netz gesetzt. Zeichnen (Ansichten, Spiegeln, eigene Netze, schräge Quadrate) und Würfelnetze beschriften bleiben Aufgaben für Karopapier und Steckwürfel; die Ergebnisse werden hier eingetragen."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const sum = rows => rows.flat().reduce((a, b) => a + b, 0);
const PLANI = rows => ({ bau2: BAU2(rows), e: [...rows.map(r => r.map(v => `[${v}]`).join(" | ")), `[${sum(rows)}] Würfel`], small: true, lab: `Bauplan ${rows.map(r => r.join("")).join("/")}` });
const KREUZ = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], T2 = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]], TREPPE = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], L141 = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0]];
const BLOCK = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], LANG5 = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 2]], HAKEN = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1]];
const FEHLT = (c0, top) => ({ netz: NETZL(3, 6, [[0, c0 + top], ...[0, 1, 2, 3].map(i => [1, c0 + i])], [0, 1, 2, 3].map(i => [2, c0 + i])), lab: "Ein Quadrat fehlt" });
const PENT = { F: [[0, 1], [0, 2], [1, 0], [1, 1], [2, 1]], I: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], L: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1]], N: [[0, 1], [1, 1], [2, 0], [2, 1], [3, 0]], P: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]], T: [[0, 0], [0, 1], [0, 2], [1, 1], [2, 1]], U: [[0, 0], [0, 2], [1, 0], [1, 1], [1, 2]], V: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], W: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2]], X: [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]], Y: [[0, 1], [1, 0], [1, 1], [2, 1], [3, 1]], Z: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2]] };
const PN = ["F", "I", "L", "N", "P", "T", "U", "V", "W", "X", "Y", "Z"], SCH = ["F", "L", "N", "T", "W", "X", "Y", "Z"];
const ACH = (s, n) => ({ e: [`${s}: [${n}] Achsen`] });
const BU = ["nur senkrecht", "nur waagerecht", "beides"];
const BUCH = (b, k) => ({ html: `<b style="font-size:28px">${b}</b>`, choice: { q: "", opts: BU, ok: k }, small: true, lab: `Buchstabe ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Würfelgebäude und Baupläne",
   tip: { l: ["Raum-Füchse können Gebäude im Kopf drehen", "und von allen Seiten betrachten."] },
   tasks: [
    { lv: 2, txt: "Wie viele Würfel sind es? Schreibe den Bauplan (wie viele Würfel übereinander stehen). Es gibt keine versteckten Lücken.", cols: 1, items: [FT("Zähle Säule für Säule. Schreibe die Zahl auf das passende Feld im Bauplan."), PLANI([[3, 1], [1, 1]]), PLANI([[3, 2, 1], [1, 1, 1], [1, 0, 0]]), PLANI([[1, 3, 1], [0, 2, 1]])] },
    { lv: 2, txt: "Beim mittleren Gebäude sind nicht alle Würfel zu sehen. Warum kannst du trotzdem sicher sein?", cols: 1, items: [N("Würfel können nicht schweben. Wenn oben ein Würfel zu sehen ist, müssen darunter Würfel stehen.", "Erkläre …")] },
    { lv: 3, txt: "Wie viele Würfel musst du dazubauen, damit ein Quader wird?", cols: 2, items: [{ e: ["erstes Gebäude:", "Quader 3 · 2 · 2: [6] dazu"], small: true, lab: "Quader 1" }, { e: ["mittleres Gebäude:", "Würfel 3 · 3 · 3: [17] dazu"], small: true, lab: "Quader 2" }] },
    { lv: 3, txt: "Baue mit 8 Würfeln ein Gebäude, das von vorne aussieht wie das rechte, aber einen anderen Bauplan hat.", cols: 1, items: [N("z. B. 1 3 1 / 0 1 0 / 0 2 0 – die Spalten müssen nur dieselbe größte Höhe haben (1, 3, 1).", "Mein Bauplan …")] },
   ] },
 /* S. 3 */
 { t: "Ansichten",
   tip: { l: ["Von vorne siehst du in jeder Spalte", "nur den höchsten Turm."] },
   tasks: [
    { lv: 2, txt: "Wie hoch ist jede Spalte von vorne gesehen? (von links nach rechts)", cols: 1, items: [{ bau2: BAU2([[2, 3], [1, 2]]), e: ["Bauplan: 2 3 / 1 2", "von vorne: [2] | [3]", "von oben: [4] Felder"], small: true, lab: "Ansicht 1" }, { bau2: BAU2([[1, 1, 2], [3, 1, 1]]), e: ["Bauplan: 1 1 2 / 3 1 1", "von vorne: [3] | [1] | [2]", "von oben: [6] Felder"], small: true, lab: "Ansicht 2" }] },
    { lv: 3, txt: "Von vorne: links 2, rechts 3 hoch. Von oben: ein Quadrat aus 2 · 2 Feldern.", cols: 1, items: [FT("Zeichne Baupläne. Jedes Feld von oben muss mindestens einen Würfel haben."), { e: ["mindestens [7] Würfel", "höchstens [10] Würfel"] }] },
    { lv: 3, txt: "Lea: „Kenne ich die Ansicht von vorne und von oben, weiß ich immer, wie viele Würfel es sind.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["ja", "nein"], ok: 1 } }, N("Bei der Aufgabe oben passen verschiedene Gebäude zu denselben Ansichten (7 bis 10 Würfel).", "Begründe …")] },
   ] },
 /* S. 4 */
 { t: "Würfelnetze",
   tip: { l: ["Wähle ein Feld als Boden.", "Klappe die anderen Felder in Gedanken hoch."] },
   tasks: [
    { lv: 2, txt: "Welche Figuren lassen sich zu einem Würfel falten? Tippe alle an.", cols: 1, items: [{ bw: BW([KREUZ, BLOCK, T2, LANG5, TREPPE, HAKEN, L141].map(c => ({ net: c })), [0, 2, 4, 6]), lab: "Würfelnetze" }] },
    { lv: 3, txt: "Bei einem Netz, das nicht klappt: Was passiert beim Falten?", cols: 1, items: [N("z. B. beim 2 · 3-Block: Felder liegen nach dem Falten übereinander, eine Seite bleibt offen.", "Erkläre …")] },
    { lv: 2, txt: "Ergänze ein Feld, sodass ein Würfelnetz entsteht.", cols: 1, items: [FT("Vier Felder in einer Reihe bilden den „Gürtel“. Wo darf der Deckel hin?"), FEHLT(1, 1), { e: ["Wie viele Möglichkeiten gibt es? [4]"] }] },
    { lv: 3, txt: "Wie viele verschiedene Würfelnetze gibt es wohl insgesamt?", cols: 1, items: [{ e: ["[11] Würfelnetze"] }] },
   ] },
 /* S. 5 */
 { t: "Spielwürfel",
   tip: { l: ["Gegenüberliegende Augenzahlen", "ergeben zusammen immer 7."] },
   tasks: [
    { lv: 2, txt: "Was liegt gegenüber?", cols: 3, items: [1, 2, 3, 4, 5, 6].map(n => ({ e: [`${n} ↔ [${7 - n}]`] })) },
    { lv: 2, txt: "Wie viele Augen hat ein Spielwürfel insgesamt?", cols: 1, items: [{ e: ["[3] · 7 = [21]"] }] },
    { lv: 3, txt: "Drei Würfel werden gestapelt, oben liegt eine 4. Wie viele Augen sind an den Flächen, die man nicht sieht (Auflageflächen und Boden)?", cols: 1, items: [FT("Ober- und Unterseite eines Würfels sind gegenüber. Was ergeben sie zusammen?"), { e: ["Unterseite oberster Würfel: [3]", "die beiden anderen: 2 · 7 = [14]", "zusammen: [17]"] }] },
    { lv: 2, txt: "Kann die 1 direkt neben der 6 liegen?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 } }, N("1 + 6 = 7, also liegen sie immer gegenüber, nie nebeneinander.", "Begründe …")] },
    { lv: 3, txt: "Beschrifte ein Würfelnetz auf Papier auf zwei verschiedene Arten als Spielwürfel.", cols: 1, items: [FT("Finde zuerst die drei Paare gegenüberliegender Felder. Zwischen ihnen liegt im Netz genau ein Feld."), N("", "So habe ich es gemacht …")] },
   ] },
 /* S. 6 */
 { t: "Angemalte Würfel",
   tip: { l: ["Ein großer Würfel wird außen rot angemalt", "und dann zerlegt."] },
   tasks: [
    { lv: 2, txt: "Würfel aus 3 · 3 · 3 kleinen Würfeln.", cols: 1, items: [FT("Ecken, Kanten, Flächenmitten – und ganz innen.")] },
    { lv: 2, txt: "", tables: [{ head: ["kleine Würfel mit …", "3 · 3 · 3", "4 · 4 · 4"], ex: [], rows: [["3 roten Seiten", "[8]", "[8]"], ["2 roten Seiten", "[12]", "[24]"], ["1 roten Seite", "[6]", "[24]"], ["keiner roten Seite", "[1]", "[8]"], ["zusammen", "[27]", "[64]"]] }] },
    { lv: 3, txt: "Welche Anzahl bleibt immer gleich, egal wie groß der Würfel ist?", cols: 1, items: [{ choice: { q: "", opts: ["3 rote Seiten", "2 rote Seiten", "keine rote Seite"], ok: 0 } }, N("Immer 8 Würfel mit 3 roten Seiten – die 8 Ecken des großen Würfels.", "Warum?")] },
    { lv: 3, txt: "Ein Quader ist 5 Würfel lang, 3 breit und 2 hoch.", cols: 1, items: [{ e: ["kleine Würfel: [30]", "mit genau 3 roten Seiten: [8]"] }] },
    { lv: 3, txt: "Genau 8 kleine Würfel haben keine rote Seite.", cols: 1, items: [{ e: ["Der Würfel war [4] · [4] · [4] = [64]."] }] },
    { lv: 3, txt: "Würfel aus 5 · 5 · 5: Wie viele haben genau eine rote Seite?", cols: 1, items: [{ e: ["6 · [9] = [54]"] }] },
   ] },
 /* S. 7 */
 { t: "Spiegeln und Symmetrie",
   tip: { l: ["Ein Quadrat hat auch schräge Achsen."] },
   tasks: [
    { lv: 2, txt: "Wie viele Symmetrieachsen hat jede Figur?", cols: 2, items: [["Quadrat", 4], ["Herz", 1], ["Parallelogramm", 0], ["Pluszeichen +", 4], ["Rechteck", 2]].map(([s, n]) => ACH(s, n)) },
    { lv: 3, txt: "Färbe auf Karopapier in einem 4 · 4-Quadrat genau 4 Felder, sodass das Bild genau zwei Symmetrieachsen hat.", cols: 1, items: [FT("Eine waagerechte und eine senkrechte Achse – aber nicht die schrägen!"), N("", "Meine Lösung …")] },
    { lv: 2, txt: "Sortiere die Buchstaben nach ihren Symmetrieachsen.", cols: 3, items: [["A", 0], ["B", 1], ["C", 1], ["E", 1], ["H", 2], ["M", 0], ["O", 2], ["T", 0], ["X", 2]].map(([b, k]) => BUCH(b, k)) },
    { lv: 3, txt: "DECKE sieht an einer waagerechten Achse gespiegelt genauso aus. Finde ein weiteres Wort.", cols: 1, items: [N("z. B. BOB, KOCH, ICH, BEI, DICKE (nur Buchstaben mit waagerechter Achse)", "Mein Wort …")] },
   ] },
 /* S. 8 */
 { t: "Pentominos und Schachteln",
   tip: { l: ["Pentominos bestehen aus je 5 Quadraten.", "Es gibt genau 12."] },
   tasks: [
    { lv: 2, txt: "Welche lassen sich zu einer offenen Schachtel (Würfel ohne Deckel) falten? Tippe alle an.", cols: 1, items: [FT("Suche den Boden. Die vier Seitenwände müssen rundherum hochgeklappt werden können."), { bw: BW(PN.map(p => ({ net: PENT[p] })), PN.map((p, i) => SCH.includes(p) ? i : -1).filter(i => i >= 0)), lab: "Pentomino-Schachteln" }] },
    { lv: 2, txt: "Wie viele Pentominos falten sich zu einer Schachtel?", cols: 1, items: [{ e: ["[8]"] }, N("I, U, V und P: Entweder liegen zu viele Quadrate in einer Reihe (I) oder zwei Wände klappen auf dieselbe Seite (U, V, P).", "Was haben die anderen gemeinsam?")] },
    { lv: 3, txt: "Lukas: „Es gibt mehr als 12 Pentominos, denn ich kann das L auch umdrehen.“", cols: 1, items: [N("Gedrehte oder gespiegelte Figuren zählen als dieselbe Figur, weil man sie durch Umlegen deckungsgleich machen kann.", "Was meinst du?")] },
    { lv: 3, txt: "Ergänze beim T und beim X auf Karopapier einen Deckel zu einem Würfelnetz.", cols: 1, items: [N("z. B. am Ende der langen Reihe, gegenüber vom Boden.", "Wo kann der Deckel hin?")] },
   ] },
 /* S. 9 */
 { t: "Umfang und Fläche",
   tip: { l: ["Eine Kästchenseite ist 1 cm."] },
   tasks: [
    { lv: 2, txt: "Alle Figuren haben 6 Kästchen. Bestimme den Umfang.", cols: 2, items: [{ bw: BW([{ net: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]] }], 0), e: ["Umfang: [10] cm"], small: true, lab: "Figur 1" }, { bw: BW([{ net: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0]] }], 0), e: ["Umfang: [14] cm"], small: true, lab: "Figur 2" }, { bw: BW([{ net: TREPPE }], 0), e: ["Umfang: [14] cm"], small: true, lab: "Figur 3" }, { bw: BW([{ net: KREUZ }], 0), e: ["Umfang: [14] cm"], small: true, lab: "Figur 4" }] },
    { lv: 3, txt: "Figuren aus 12 Kästchen: Welchen Umfang kannst du erreichen?", cols: 1, items: [FT("Wann teilen sich viele Kästchen Seiten? Wann nur wenige?"), { e: ["höchstens: [26] cm", "mindestens: [14] cm"] }] },
    { lv: 3, txt: "Rechtecke mit dem Umfang 20 cm (nur ganze cm).", tables: [{ head: ["Länge", "Breite", "Fläche (cm²)"], ex: [], rows: [1, 2, 3, 4, 5].map(l => [`${l} cm`, `[${10 - l}] cm`, `[${l * (10 - l)}]`]) }] },
    { lv: 3, txt: "", cols: 1, items: [{ e: ["Die größte Fläche hat", "[5] cm · [5] cm."] }] },
    { lv: 3, txt: "Ben: „Größerer Umfang heißt größere Fläche.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["ja", "nein"], ok: 1 } }, N("Oben haben alle Figuren 6 Kästchen, aber verschiedene Umfänge (10 cm bis 14 cm).", "Widerlege mit einem Beispiel …")] },
   ] },
 /* S. 10 */
 { t: "Flächen geschickt bestimmen",
   tip: { l: ["Ergänze ein schräges Dreieck zu einem Rechteck.", "Es ist die Hälfte davon."] },
   tasks: [
    { lv: 2, txt: "Zwei halbe Kästchen ergeben ein ganzes.", cols: 1, items: [{ e: ["Dreieck (halb 3 · 4):", "[6] Kästchen"] }, { e: ["Dreieck (halb 2 · 3):", "[3] Kästchen"] }, { e: ["schräges Quadrat (in 4 · 4):", "[8] Kästchen"] }] },
    { lv: 3, txt: "Erkläre beim Quadrat auf der Spitze, wie du gerechnet hast.", cols: 1, items: [{ e: ["16 − 4 · [2] = [8]"] }, N("Es passt in ein 4 · 4-Quadrat (16 Kästchen). Die vier Ecken außen sind Dreiecke, je halb so groß wie 2 · 2.", "Erkläre …")] },
    { lv: 3, txt: "Zeichne auf Karopapier ein Quadrat mit genau 2 Kästchen und eines mit 5 Kästchen.", cols: 1, items: [FT("Die Quadrate dürfen schräg liegen."), N("2 Kästchen: Quadrat über die Diagonalen von 2 · 2. 5 Kästchen: Seiten jeweils „2 nach rechts, 1 nach oben“.", "So geht es …")] },
    { lv: 3, txt: "Alle Rechtecke mit 24 Kästchen (kurze Seite zuerst, von klein nach groß).", cols: 1, items: [{ e: ["1 · [24], 2 · [12], 3 · [8], 4 · [6]", "kleinster Umfang: [20] Kästchenseiten"] }] },
   ] },
 /* S. 11 */
 { t: "Forscherseite: Quadrate zählen",
   tip: { l: ["Im 2 · 2-Gitter sind es nicht nur 4, sondern 5 Quadrate:", "vier kleine und ein großes."] },
   tasks: [
    { lv: 2, txt: "Zähle alle Quadrate.", tables: [{ head: ["Gitter", "Quadrate"], ex: [], rows: [[1, 1], [2, 5], [3, 14], [4, 30], [5, 55]].map(([n, q], i) => [`${n} · ${n}`, i < 2 ? String(q) : `[${q}]`]) }] },
    { lv: 2, txt: "Im 4 · 4-Gitter.", cols: 1, items: [FT("Zähle getrennt: Wie viele 1 · 1-Quadrate, wie viele 2 · 2-Quadrate …?")] },
    { lv: 2, txt: "", tables: [{ head: ["Größe", "Anzahl"], ex: [], rows: [1, 2, 3, 4].map(k => [`${k} · ${k}`, `[${(5 - k) ** 2}]`]) }] },
    { lv: 3, txt: "Fuchs-Frage: Wie viele Quadrate gibt es auf einem Schachbrett (8 · 8)?", cols: 1, items: [{ e: ["[204]"] }] },
    { lv: 3, txt: "Wie viele Rechtecke (Quadrate zählen mit) gibt es im 2 · 2-Gitter?", cols: 1, items: [{ e: ["[9]"] }] },
    { lv: 3, txt: "Wie viele Quadrate in einem Rechteck aus …", cols: 2, items: [{ e: ["3 · 2: [8]"] }, { e: ["4 · 3: [20]"] }] },
   ] },
 /* S. 12 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 1, items: [PLANI([[2, 1], [1, 1]]), { e: ["Gegenüber der 2 liegt die [5]."] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Baupläne lesen und schreiben", "Ansichten zeichnen und Gebäude erschließen", "Würfelnetze erkennen und ergänzen", "Spielwürfel-Netze richtig beschriften", "Figuren spiegeln und Symmetrieachsen finden", "Umfang und Flächeninhalt unterscheiden", "Flächen geschickt bestimmen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
