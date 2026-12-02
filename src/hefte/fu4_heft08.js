/* Fuchsheft 8 (Klasse 4, Forderheft) · Knobel-Füchse
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_8_Knobel-Fuechse.pdf (+ _Loesungen). Seite i = Papierseite i+2. */
const HEFT = {
  id: "fu4heft08", nr: "8", klasse: 4, fuchs: "4", version: 1,
  title: "Knobel-Füchse",
  sub: "Rückwärts arbeiten, Probieren mit System, Skizzen, Logicals, Unmöglichkeit beweisen, Zeichen-Rätsel, Wiegen, Zählen in Teilen, Türme von Hanoi",
  tool: ["stt"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Prozessbezogene Kompetenz Probleme lösen (Strategien entwickeln und nutzen); Zahlen und Operationen; Muster und Strukturen."],
    ["Didaktischer Kern", "Heuristische Strategien werden explizit eingeführt (Rückwärtsarbeiten, systematisches Probieren, Skizze, logisches Schließen, Invarianzprinzip, Zerlegen) und am Ende reflektiert und auf eigene Aufgaben übertragen."],
    ["S. 2–6", "Rückwärtsarbeiten mit Umkehroperationen; Anteile (drei Viertel des Rests). Tabellenstrategie und „Austausch“-Denken (Hühner/Kaninchen). Zaunpfahlproblem, Schnecke im Brunnen (Falle: 10 Tage). Kombinatorische Logik; Widerspruchsbeweis (Lügner). Invarianzprinzip/Parität – Material: Becher."],
    ["S. 7–11", "Vorformale Gleichungen; Lo-Shu-Quadrat · 1 000. Dreiteilung beim Wiegen (3ⁿ); Schubfachprinzip (Socken). Ziffernzählen durch Zerlegen (792; 370; 20; 729). Metakognition: Strategien benennen und übertragen. Rekursion 2n + 1 und explizite Form 2ⁿ − 1 (Bezug Heft 6)."],
    ["Interaktive Umsetzung", "Ergebnisse und Zwischenschritte werden eingetragen, Logical und Strategien per Antippen. Begründungen und eigene Knobelaufgaben ins freie Feld mit Fuchs-Lösung zum Vergleich (nicht bewertet). Hanoi mit Münzen oder Pappscheiben."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const KNOBS = s => ({ html: `<div class="sbox">🧭 <b>Strategie:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const JN = (ok, q = "") => ({ choice: { q, opts: ["ja", "nein"], ok: ok ? 0 : 1 } });
const TIER = ["Hund", "Katze", "Hase", "Fisch"];
const STRAT = ["rückwärts", "Tabelle", "Skizze", "logisch", "Unveränderliches"];

const PAGES = [
 /* S. 2 */
 { t: "Rückwärts arbeiten",
   tip: { l: ["Knobel-Füchse kennen viele Strategien.", "Auf jeder Seite lernst du eine neue kennen."] },
   tasks: [
    { lv: 2, txt: "Ein Händler verkauft am Montag die Hälfte seiner Eier und noch 10 dazu. Am Dienstag wieder die Hälfte der restlichen und noch 10. Jetzt hat er noch 20 Eier.", cols: 1, items: [KNOBS("Wenn du das Ende kennst, gehe Schritt für Schritt zurück. Aus + wird −, aus · wird :."), FT("Zeichne einen Pfeilweg von hinten nach vorne."), { e: ["Dienstag-Start: 20 + 10 = [30], · 2 = [60]", "Montag-Start: 60 + 10 = [70], · 2 = [140]"] }] },
    { lv: 2, txt: "Opa: „Verdopple mein Alter, ziehe 50 ab und teile durch 3. Dann erhältst du 30.“", cols: 1, items: [{ e: ["30 · 3 = [90], + 50 = [140], : 2 = [70]", "Opa ist [70] Jahre alt."] }] },
    { lv: 3, txt: "Ina gibt die Hälfte ihres Geldes für ein Buch aus, vom Rest ein Viertel für Eis. Dann bleiben 18 € übrig.", cols: 1, items: [FT("Wenn ein Viertel weg ist, wie viele Viertel bleiben übrig?"), { e: ["Rest nach dem Buch: [24] €", "am Anfang: [48] €"] }] },
    { lv: 3, txt: "Erfinde eine eigene Rückwärts-Aufgabe mit mindestens drei Schritten.", cols: 1, items: [N("", "Meine Aufgabe …")] },
   ] },
 /* S. 3 */
 { t: "Probieren mit System",
   tasks: [
    { lv: 2, txt: "Hühner und Kaninchen haben zusammen 35 Köpfe und 94 Beine.", cols: 1, items: [KNOBS("Systematisch probieren mit einer Tabelle. Beginne mit einer Vermutung und verändere sie geschickt."), FT("Was passiert mit der Anzahl der Beine, wenn du ein Huhn gegen ein Kaninchen tauschst?")] },
    { lv: 2, txt: "", tables: [{ head: ["Hühner", "Kaninchen", "Beine"], ex: [], rows: [[35, 0], [30, 5], [25, 10], [24, 11], [23, 12]].map(([h, k], i) => [String(h), String(k), i ? `[${2 * h + 4 * k}]` : "70"]) }] },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["[23] Hühner und [12] Kaninchen"] }] },
    { lv: 3, txt: "Wie kommt man ohne Tabelle schneller zur Lösung?", cols: 1, items: [{ e: ["Alles Hühner: [70] Beine, es fehlen [24].", "Jedes Kaninchen bringt [2] Beine mehr."] }] },
    { lv: 3, txt: "Lukas hat 15 Münzen, nur 1-€- und 2-€-Münzen, zusammen 23 €.", cols: 1, items: [{ e: ["[8] Zwei-Euro-Münzen", "[7] Ein-Euro-Münzen"] }] },
    { lv: 3, txt: "Erfinde eine Aufgabe mit Fahrrädern und Dreirädern.", cols: 1, items: [N("z. B. 20 Fahrzeuge, 47 Räder → 13 Fahrräder, 7 Dreiräder", "Meine Aufgabe …")] },
   ] },
 /* S. 4 */
 { t: "Skizzen helfen",
   tasks: [
    { lv: 2, txt: "Ein Zaun ist 100 m lang. Alle 5 m steht ein Pfahl, auch am Anfang und am Ende.", cols: 1, items: [KNOBS("Eine Skizze zeichnen. Viele Aufgaben werden leicht, wenn man sie aufmalt."), { e: ["[20] Abstände, [21] Pfähle"] }] },
    { lv: 2, txt: "Ein Baumstamm wird in 6 Teile zersägt. Jeder Schnitt dauert 4 Minuten.", cols: 1, items: [{ e: ["[5] Schnitte, [20] min"] }] },
    { lv: 3, txt: "Eine Schnecke sitzt unten in einem 10 m tiefen Brunnen. Am Tag kriecht sie 3 m hoch, nachts rutscht sie 2 m zurück.", cols: 1, items: [FT("Zeichne den Brunnen und markiere jeden Tag."), { e: ["nach 7 Tagen und Nächten bei [7] m", "oben am [8]. Tag"] }] },
    { lv: 3, txt: "Emma ist in einer Reihe die 7. von vorne und die 12. von hinten.", cols: 1, items: [{ e: ["[18] Kinder"] }] },
    { lv: 3, txt: "Ein Zug ist 200 m lang und fährt durch einen 800 m langen Tunnel. Welche Strecke fährt die Lok, bis der letzte Wagen draußen ist?", cols: 1, items: [FT("Zeichne den Tunnel und den Zug zu Beginn und am Ende."), { e: ["[1000] m"] }] },
   ] },
 /* S. 5 */
 { t: "Logicals",
   tip: { l: ["Trage jede sichere Information ein:", "✓ für ja, ✗ für nein."] },
   tasks: [
    { lv: 2, txt: "Vier Kinder haben je ein anderes Haustier. 1. Bea hat keinen Hund und keine Katze. 2. Das Kind mit dem Fisch ist ein Junge. 3. Cem hat Angst vor Hunden. 4. Dana hat die Katze. 5. Ali hat keinen Fisch.", cols: 1, items: [FT("Beginne mit dem Hinweis, der am meisten verrät."), ...[["Ali", 0], ["Bea", 2], ["Cem", 3], ["Dana", 1]].map(([n, k]) => ({ e: [`${n} hat:`], choice: { q: "", opts: TIER, ok: k }, small: true, lab: n }))] },
    { lv: 3, txt: "Ein Hinweis ist überflüssig. Welcher?", cols: 1, items: [{ choice: { q: "", opts: ["Hinweis 1", "Hinweis 2", "Hinweis 3", "Hinweis 4", "Hinweis 5"], ok: 2 } }, N("Aus 2 und 5 folgt schon, dass Cem den Fisch hat. Dann kann er keinen Hund haben.", "Begründe …")] },
    { lv: 3, txt: "Einer lügt immer, die anderen sagen die Wahrheit. Max: „Nils lügt.“ Nils: „Ich lüge nicht.“ Ole: „Max sagt die Wahrheit.“", cols: 1, items: [FT("Nimm an, Max lügt. Was folgt daraus? Gibt es einen Widerspruch?"), { choice: { q: "Wer lügt?", opts: ["Max", "Nils", "Ole"], ok: 1 } }, N("Wenn Max lügen würde, wären Nils und Ole ehrlich – aber Ole sagt, Max sei ehrlich: Widerspruch.", "Begründe …")] },
   ] },
 /* S. 6 */
 { t: "Unmöglich? Beweise es!",
   tip: { l: ["Suche nach etwas, das sich nie ändert.", "So kann man beweisen, dass etwas unmöglich ist."] },
   tasks: [
    { lv: 3, txt: "7 Becher stehen mit der Öffnung nach oben. Bei jedem Zug drehst du genau 2 Becher um. Können am Ende alle 7 nach unten zeigen?", cols: 1, items: [FT("Probiere mit echten Bechern. Zähle nach jedem Zug, wie viele nach unten zeigen."), JN(false), N("Die Anzahl der umgedrehten Becher ändert sich immer um 2 oder 0, sie bleibt gerade. 7 ist ungerade.", "Begründe …")] },
    { lv: 3, txt: "7 Kinder geben sich die Hand. Kann jedes genau 3 anderen die Hand gegeben haben?", cols: 1, items: [JN(false), { e: ["7 · 3 = [21] ist ungerade."] }, N("Zählt man die Händedrücke aller Kinder zusammen, ist jeder doppelt gezählt. Die Summe muss gerade sein.", "Begründe …")] },
    { lv: 3, txt: "An der Tafel stehen 1 bis 10. Wische immer zwei Zahlen weg und schreibe ihre Summe hin. Welche Zahl steht am Ende?", cols: 1, items: [{ e: ["[55]"] }] },
    { lv: 3, txt: "Und wenn du statt der Summe den Unterschied hinschreibst? Kann am Ende 0 stehen?", cols: 1, items: [JN(false), N("Summe und Unterschied zweier Zahlen sind beide gerade oder beide ungerade. Die Gesamtsumme bleibt ungerade.", "Begründe …")] },
   ] },
 /* S. 7 */
 { t: "Zeichen-Rätsel",
   tip: { l: ["Gleiche Zeichen stehen", "für gleiche Zahlen."] },
   tasks: [
    { lv: 2, txt: "Finde die Zahlen.", cols: 1, items: [FT("Vergleiche die beiden Gleichungen: Was ist bei der ersten mehr?"), { e: ["★ + ★ + ● = 25 000", "★ + ● = 15 000", "★ = [10000], ● = [5000]"] }, { e: ["▲ + ▲ + ▲ = ■ + 300", "■ = 900", "▲ = [400]"] }, { e: ["♦ + ♦ = ♥", "♥ + ♦ = 36 000", "♦ = [12000], ♥ = [24000]"] }] },
    { lv: 3, txt: "Zauberquadrat mit 1 000, 2 000, … 9 000: Jede Zeile, Spalte und Diagonale hat dieselbe Summe.", cols: 1, items: [FT("Rechne zuerst alle neun Zahlen zusammen. Wie viele Zeilen gibt es?"), { e: ["alle zusammen: [45000]", "Zaubersumme: [15000]"] }] },
    { lv: 3, txt: "", tables: [{ head: ["", "", ""], ex: [], rows: [["2000", "7000", "[6000]"], ["[9000]", "5000", "[1000]"], ["4000", "[3000]", "[8000]"]] }] },
    { lv: 3, txt: "Warum muss in der Mitte die 5 000 stehen?", cols: 1, items: [N("Die Mitte gehört zu vier Linien. Gegenüberliegende Zahlen müssen sich zu 10 000 ergänzen, dafür muss die Mitte 5 000 sein.", "Erkläre …")] },
    { lv: 3, txt: "● + ● + ● + ★ = 1 000 und ★ = ● + 200", cols: 1, items: [{ e: ["● = [200], ★ = [400]"] }] },
   ] },
 /* S. 8 */
 { t: "Wiegen und Teilen",
   tip: { l: ["In Gruppen aufteilen:", "Man muss nicht jedes Teil einzeln prüfen."] },
   tasks: [
    { lv: 3, txt: "9 gleich aussehende Kugeln, eine ist schwerer. Finde sie mit nur 2 Wägungen auf der Balkenwaage.", cols: 1, items: [FT("Teile die Kugeln in drei Gruppen."), { e: ["1. Wägung: [3] gegen [3]", "2. Wägung: [1] gegen [1]"] }, N("Ist eine Seite schwerer, ist die Kugel dort, sonst bei den 3 übrigen. Dann 1 gegen 1: Die schwerere ist es – oder bei Gleichgewicht die dritte.", "Beschreibe …")] },
    { lv: 3, txt: "Wie viele Kugeln kannst du mit 3 Wägungen höchstens prüfen?", cols: 1, items: [{ e: ["3 · 3 · 3 = [27]"] }] },
    { lv: 3, txt: "10 rote und 10 blaue Socken, es ist dunkel. Wie viele musst du mindestens herausnehmen …", cols: 1, items: [{ e: ["für sicher zwei gleichfarbige: [3]", "für sicher zwei rote: [12]"] }] },
    { lv: 3, txt: "Unter 12 Münzen ist eine leichtere. Wie viele Wägungen brauchst du mindestens?", cols: 1, items: [{ e: ["[3]"] }, N("Mit 2 Wägungen schafft man nur 9 Münzen. 1. Wägung 4 gegen 4, dann aus 4: 1 gegen 1 und 1 gegen 1.", "Beschreibe …")] },
   ] },
 /* S. 9 */
 { t: "Zählen in Teilen",
   tip: { l: ["Zerlege ein Problem in Teile."] },
   tasks: [
    { lv: 2, txt: "Wie viele Ziffern braucht man für die Seitenzahlen eines Buches mit 300 Seiten?", cols: 1, items: [FT("Wie viele Seiten haben eine, zwei, drei Ziffern?")] },
    { lv: 2, txt: "", tables: [{ head: ["Seiten", "Ziffern"], ex: [], rows: [["1 – 9", "[9]"], ["10 – 99", "[180]"], ["100 – 300", "[603]"], ["zusammen", "[792]"]] }] },
    { lv: 3, txt: "Für ein anderes Buch hat man 1 002 Ziffern gebraucht.", cols: 1, items: [{ e: ["bis Seite 99: [189] Ziffern", "dreistellige Seiten: [271]", "Das Buch hat [370] Seiten."] }] },
    { lv: 3, txt: "Wie oft kommt die Ziffer 7 vor, wenn man 1 bis 100 aufschreibt?", cols: 1, items: [{ e: ["als Einer: [10]-mal, als Zehner: [10]-mal", "zusammen: [20]-mal"] }] },
    { lv: 3, txt: "Wie viele Zahlen von 1 bis 1 000 enthalten keine 7?", cols: 1, items: [{ e: ["9 · 9 · 9 = [729]"] }] },
   ] },
 /* S. 10 */
 { t: "Strategien vergleichen",
   tasks: [
    { lv: 2, txt: "Welche Strategie hilft hier?", cols: 1, items: [["Ein Frosch springt 5 Stufen hoch und 2 zurück. Wann ist er auf Stufe 20?", 2], ["Ich denke mir eine Zahl, nehme sie mal 6 und ziehe 12 ab: 1 200.", 0], ["Drei Kinder, drei Lieblingsfarben, drei Hinweise …", 3], ["Fahrräder und Autos: 30 Fahrzeuge, 86 Räder.", 1], ["Ein Springer soll nach 7 Zügen wieder auf seiner Farbe stehen.", 4]].map(([s, k], i) => ({ e: [s], choice: { q: "", opts: STRAT, ok: k }, small: true, lab: `Strategie ${i + 1}` })) },
    { lv: 3, txt: "Löse die Aufgaben.", cols: 1, items: [{ e: ["Frosch: mit dem [6]. Sprung nach oben"] }, { e: ["Zahl: [202]"] }, { e: ["[13] Autos, [17] Fahrräder"] }, { e: ["Springer:"], ...JN(false, "möglich?"), small: true, lab: "Springer" }] },
    { lv: 3, txt: "Welche Strategie gefällt dir am besten? Schreibe eine eigene Knobelaufgabe dazu.", cols: 1, items: [N("", "Meine Knobelaufgabe …")] },
   ] },
 /* S. 11 */
 { t: "Forscherseite: Die Türme von Hanoi",
   tip: { l: ["Bewege immer nur eine Scheibe von A nach C.", "Nie eine große auf eine kleinere!"] },
   tasks: [
    { lv: 3, txt: "Probiere mit Münzen oder Pappscheiben aus.", cols: 1, items: [FT("Um 3 Scheiben zu bewegen, musst du zuerst die oberen 2 aus dem Weg räumen.")] },
    { lv: 3, txt: "", tables: [{ head: ["Scheiben", "Züge"], ex: [], rows: [1, 2, 3, 4, 5].map((n, i) => [String(n), i ? `[${2 ** n - 1}]` : "1"]) }] },
    { lv: 3, txt: "Wie hängen die Zahlen zusammen?", cols: 1, items: [{ e: ["15 · [2] + [1] = 31"] }, N("Regel 1: verdoppeln und 1 dazu. Regel 2: immer 1 weniger als eine Verdopplungszahl (2, 4, 8, 16, 32).", "Zwei Regeln …")] },
    { lv: 3, txt: "Erkläre „verdoppeln und 1 dazu“ mit den Scheiben.", cols: 1, items: [N("Erst den kleineren Turm nach B (n Züge), dann die größte Scheibe nach C (1 Zug), dann den kleineren Turm wieder auf C (n Züge): n + 1 + n.", "Erkläre …")] },
    { lv: 3, txt: "Fuchs-Frage: Ab wie vielen Scheiben braucht man mehr als eine Million Züge?", cols: 1, items: [{ e: ["[20] Scheiben"] }] },
   ] },
 /* S. 12 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 1, items: [{ e: ["Zahl · 4 + 20 = 100", "Zahl: [20]"] }, { e: ["Zaun 30 m, alle 3 m ein Pfahl:", "[11] Pfähle"] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["rückwärts arbeiten", "systematisch mit einer Tabelle probieren", "eine Skizze zur Lösung nutzen", "Logicals lösen", "begründen, warum etwas unmöglich ist", "Rätsel mit Zeichen lösen", "die passende Strategie auswählen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
