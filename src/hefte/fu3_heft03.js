/* Fuchsheft 3 (Klasse 3, Forderheft) · Mauern, Dreiecke und Ketten
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft3_Mauern_Dreiecke_Ketten.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft03", nr: "3", klasse: 3, fuchs: "3", version: 1,
  title: "Mauern, Dreiecke und Ketten",
  sub: "Zahlenmauern, Rechendreiecke und Zahlenketten erforschen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Muster und Strukturen (Gesetzmäßigkeiten erkennen, beschreiben und darstellen); Zahlen und Operationen."],
    ["Didaktischer Kern", "Substanzielle Aufgabenformate: Zahlenmauern (Gewichte 1-3-3-1), Rechendreiecke (Außensumme = 2 · Innensumme), Zahlenketten (Ziel = 2a + 3b bei fünf Gliedern). Operative Veränderungen vorhersagen und begründen."],
    ["Hinweise", "Mauern knacken: Zählzahlen statt Probieren. Parität in Mauern: Deckstein ungerade ⇔ ungerade Anzahl ungerader Basissteine (bei 1-3-3-1). Forscherseite: Pascal’sches Dreieck als „Zählzahlen“."],
    ["Interaktive Umsetzung", "Mauern und Rechendreiecke werden direkt ausgefüllt. Wo es mehrere Lösungen gibt, ist ein Stein vorgegeben. Begründungen ins freie Feld, danach mit der Fuchs-Erklärung vergleichen (nicht bewertet). Gelb anmalen der ungeraden Zahlen entfällt – stattdessen wird gezählt und entschieden."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const GROUND = b => MAUER(b, b.length === 3 ? ["b", "bb", "ggg"] : b.length === 4 ? ["b", "bb", "bbb", "gggg"] : ["b", "bb", "bbb", "bbbb", "ggggg"]);
const TOP = b => { let r = b; while (r.length > 1) r = r.slice(1).map((v, i) => v + r[i]); return r[0]; };
const KT5 = (a, b, m) => { const v = [a, b, a + b, a + 2 * b, 2 * a + 3 * b]; return { e: [v.map((x, i) => m[i] === "g" ? x : `[${x}]`).join(" → ")], lab: `Kette ${a}, ${b}` }; };
const UG = b => b.filter(x => x % 2).length;
const GU = (b, i) => ({ ...GROUND(b), cap: `Mauer ${i}`, e: [`ungerade Basissteine: [${UG(b)}]`], choice: { q: "Deckstein:", opts: ["gerade", "ungerade"], ok: TOP(b) % 2 }, lab: `Mauer ${i}` });

const PAGES = [
 /* S. 2 */
 { t: "Zahlenmauern bauen",
   tip: { l: ["Ein Stein ist immer die Summe der beiden Steine, auf denen er steht."] },
   tasks: [
    { lv: 2, txt: "Fülle die Zahlenmauern.", cols: 1, items: [FT("Bei der rechten Mauer musst du von oben nach unten rechnen: Was fehlt bis zum oberen Stein?"), MAUER([45, 120, 85, 60], ["b", "bb", "bbb", "gggg"]), MAUER([70, 130, 90, 110], ["g", "bb", "ggb", "gbbg"]), MAUER([100, 150, 50, 200], ["g", "gb", "gbb", "gbbb"])] },
    { lv: 2, txt: "Beide Mauern haben dieselben Basissteine, nur anders angeordnet. Schätze zuerst: Welche hat den größeren Deckstein?", cols: 2, items: [{ choice: { q: "Meine Schätzung:", opts: ["die linke", "die rechte", "gleich"], ok: 0, any: true } }, { html: "" }, GROUND([100, 50, 50, 100]), GROUND([50, 100, 100, 50]), { choice: { q: "Größer ist", opts: ["die linke Mauer", "die rechte Mauer"], ok: 1 } }] },
    { lv: 3, txt: "Erkläre, warum die rechte Mauer den größeren Deckstein hat, obwohl die Basissteine zusammen gleich viel sind.", cols: 1, items: [FT("Verfolge einen mittleren Stein nach oben. In wie viele Steine rechnet er mit hinein?"), N("Die mittleren Steine werden öfter mitgezählt als die Randsteine. Rechts liegen die großen Steine (100) in der Mitte, deshalb wird der Deckstein größer.", "Erkläre …")] },
   ], more: "mauer" },
 /* S. 3 */
 { t: "Was passiert, wenn …?",
   tasks: [
    { lv: 2, txt: "Die Mauer hat den Deckstein 700. Mache einen Basisstein um 10 größer. Wie verändert sich der Deckstein?", cols: 1, items: [FT("Du musst nicht immer die ganze Mauer neu bauen. Überlege, welche Steine sich ändern."), MAUER([40, 90, 110, 60], ["g", "gg", "ggg", "gggg"])] },
    { lv: 2, txt: "", tables: [{ head: ["Ich verändere …", "neuer Deckstein"], ex: [], rows: [["1. Stein + 10", "[710]"], ["2. Stein + 10", "[730]"], ["3. Stein + 10", "[730]"], ["4. Stein + 10", "[710]"]] }] },
    { lv: 3, txt: "Was fällt dir auf?", cols: 1, items: [{ e: ["Ein Randstein zählt [1]-mal, ein mittlerer Stein [3]-mal."], small: true }, N("Ein Randstein verändert den Deckstein um 10, ein mittlerer Stein um 30.", "Erkläre …")] },
    { lv: 3, txt: "Lege die vier Basissteine 20, 50, 80, 110 immer anders. Finde den größten und den kleinsten möglichen Deckstein.", cols: 1, items: [{ e: ["größter Deckstein: [640]   kleinster Deckstein: [400]"], small: true }, N("Größte Steine in die Mitte: 50, 110, 80, 20 → 640. Kleinste in die Mitte: 110, 20, 50, 80 → 400.", "Wie hast du die Steine gelegt?")] },
    { lv: 3, txt: "Fuchs-Frage: Wie viele verschiedene Decksteine kann man mit diesen vier Steinen bauen?", cols: 1, items: [FT("Es kommt nur darauf an, welche beiden Steine in der Mitte liegen."), { e: ["[5] verschiedene: [400], [460], [520], [580], [640]"], small: true }] },
   ], more: "mauer" },
 /* S. 4 */
 { t: "Rechendreiecke",
   tip: { l: ["Die Zahl außen an einer Seite ist die Summe der beiden Innenfelder an dieser Seite."], tab: RDREI([120, 250, 75], "gggggg") },
   tasks: [
    { lv: 2, txt: "Fülle aus.", cols: 3, items: [RDREI([120, 250, 75], "gbbgbg"), RDREI([300, 140, 260], "gbbbgg"), RDREI([180, 95, 325], "gbbggb")] },
    { lv: 2, txt: "Mache im linken Dreieck ein Innenfeld um 50 größer. Was passiert mit den Außenzahlen?", cols: 1, items: [{ choice: { q: "", opts: ["Die zwei Außenzahlen neben diesem Feld werden um 50 größer, die dritte bleibt gleich.", "Alle drei Außenzahlen werden um 50 größer.", "Nur eine Außenzahl wird größer."], ok: 0 } }] },
    { lv: 3, txt: "Addiere alle drei Außenzahlen und alle drei Innenzahlen. (Hier darf die Summe größer als 1000 sein.)", tables: [{ head: ["", "Summe außen", "Summe innen"], ex: [], rows: [["links", "[890]", "[445]"], ["Mitte", "[1400]", "[700]"], ["rechts", "[1200]", "[600]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [FT("In wie vielen Außenzahlen steckt jede Innenzahl?"), { choice: { q: "Die Summe außen ist immer", opts: ["doppelt so groß wie innen", "genauso groß wie innen", "100 größer als innen"], ok: 0 } }, N("Jede Innenzahl steckt in zwei Außenzahlen.", "Warum?")] },
   ], more: "drei" },
 /* S. 5 */
 { t: "Rechendreiecke rückwärts",
   tasks: [
    { lv: 3, txt: "Jetzt sind nur die Außenzahlen bekannt. Finde die Innenzahlen.", cols: 2, items: [FT("Nutze deine Entdeckung von Seite 4: Wie groß ist die Summe aller Innenzahlen?"), { html: "" }, RDREI([200, 300, 400], "bbbggg"), RDREI([200, 250, 100], "bbbggg")] },
    { lv: 3, txt: "Beschreibe deinen Lösungsweg so, dass ein anderes Kind ihn nachmachen kann.", cols: 1, items: [N("1. Alle Außenzahlen addieren und halbieren, das ist die Summe innen. 2. Davon die gegenüberliegende Außenzahl abziehen, dann hat man ein Innenfeld. 3. Die anderen ausrechnen.", "Mein Weg: …")] },
    { lv: 3, txt: "Lina sagt: „Für die Außenzahlen 200, 300 und 401 finde ich keine Innenzahlen.“", cols: 1, items: [{ choice: { q: "Hat sie recht?", opts: ["Ja", "Nein"], ok: 0 }, e: ["200 + 300 + 401 = [901]"], small: true, lab: "Lina" }, N("901 ist ungerade, man kann es nicht in zwei gleiche Hälften teilen.", "Begründe …")] },
    { lv: 3, txt: "Alle drei Außenzahlen sind gleich: 500. Was weißt du dann über die Innenzahlen?", cols: 2, items: [RDREI([250, 250, 250], "bbbggg"), { choice: { q: "Die Innenzahlen sind", opts: ["alle gleich", "alle verschieden"], ok: 0 } }] },
   ], more: "drei" },
 /* S. 6 */
 { t: "Zahlenketten",
   tip: { l: ["Du wählst zwei Startzahlen. Jede weitere Zahl ist die Summe der beiden Zahlen davor."], eq: "50 → 80 → 130 → 210 → 340" },
   tasks: [
    { lv: 2, txt: "Fülle die Zahlenketten aus.", cols: 1, items: [FT("Bei den unteren Ketten musst du rückwärts rechnen."), KT5(50, 80, "ggbbb"), KT5(120, 35, "ggbbb"), KT5(75, 150, "gbgbb"), KT5(60, 110, "gbgbg")] },
    { lv: 3, txt: "Mache die erste Startzahl um 10 größer. Wie verändert sich die Zielzahl? Und wenn du die zweite Startzahl um 10 vergrößerst?", cols: 1, items: [KT5(60, 80, "ggbbb"), KT5(50, 90, "ggbbb"), { e: ["1. Startzahl + 10 → Zielzahl + [20]", "2. Startzahl + 10 → Zielzahl + [30]"], small: true, lab: "Veränderung" }] },
    { lv: 3, txt: "Finde Startzahlen, sodass die Zielzahl genau 500 ist.", cols: 1, items: [FT("Nutze Nr. 2: Wie viel zählt die erste, wie viel die zweite Startzahl für das Ziel?"), KT5(100, 100, "gbbbg"), KT5(40, 140, "gbbbg"), KT5(160, 60, "gbbbg")] },
    { lv: 3, txt: "Ole behauptet: „Bei Zielzahl 500 muss die zweite Startzahl immer gerade sein.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja", "Nein"], ok: 0 } }, N("Die Zielzahl ist 2-mal die 1. Startzahl plus 3-mal die 2. Startzahl. 2-mal etwas ist gerade. Damit 500 herauskommt, muss auch 3-mal die 2. Zahl gerade sein.", "Begründe …")] },
   ], more: "kette" },
 /* S. 7 */
 { t: "Mauern knacken",
   tasks: [
    { lv: 3, txt: "Knacke die Mauer. Hier reicht Rechnen von unten oder oben nicht. Du brauchst eine Idee.", cols: 1, items: [FT("Denke an Seite 3: Wie oft zählt jeder Basisstein im Deckstein?"), MAUER([80, 150, 100, 90], ["g", "bb", "gbb", "bgbg"])] },
    { lv: 3, txt: "Alle vier Basissteine sind gleich. Der Deckstein ist 600. Wie groß ist ein Basisstein?", cols: 1, items: [{ e: ["Jeder Stein zählt 1 + 3 + 3 + 1 = [8]-mal.", "600 : 8 = [75]"], small: true, lab: "gleiche Steine" }] },
    { lv: 3, txt: "Dreistöckige Mauer: Die Randsteine sind 150 und 250. Der Deckstein ist 800.", cols: 1, items: [MAUER([150, 200, 250], ["g", "bb", "gbg"])] },
    { lv: 3, txt: "Jana zeigt ihre Mauer: Basis außen 50 und 70, in der zweiten Reihe in der Mitte 260, Deckstein 1000. Kann das stimmen?", cols: 1, items: [FT("Der Stein 260 besteht aus den beiden mittleren Basissteinen."), { choice: { q: "", opts: ["Ja", "Nein"], ok: 1 }, e: ["3 · 260 + 50 + 70 = [900]"], small: true, lab: "Jana" }, N("Die beiden Mittelsteine sind zusammen 260 und zählen je 3-mal. Der Deckstein muss 900 sein, nicht 1000.", "Begründe …")] },
   ] },
 /* S. 8 */
 { t: "Gerade und ungerade in Mauern",
   tasks: [
    { lv: 2, txt: "Fülle die Mauern. Zähle die ungeraden Basissteine. Ist der Deckstein gerade oder ungerade?", cols: 2, items: [[13, 25, 31, 47], [12, 25, 30, 41], [15, 20, 34, 26], [11, 23, 35, 40]].map((b, i) => GU(b, i + 1)) },
    { lv: 3, txt: "Wann ist der Deckstein ungerade?", cols: 1, items: [FT("Gerade + gerade = gerade, ungerade + ungerade = gerade, gerade + ungerade = ungerade."), { choice: { q: "", opts: ["wenn die Anzahl der ungeraden Basissteine ungerade ist (1 oder 3)", "wenn alle Basissteine ungerade sind", "wenn der linke Stein ungerade ist"], ok: 0 } }] },
    { lv: 3, txt: "Kann eine vierstöckige Mauer nur aus ungeraden Zahlen bestehen?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 } }, N("Zwei ungerade Zahlen ergeben zusammen immer eine gerade Zahl. Spätestens in der zweiten Reihe entsteht eine gerade Zahl.", "Begründe …")] },
   ] },
 /* S. 9 */
 { t: "Ziel 1000",
   tasks: [
    { lv: 2, txt: "Baue eine vierstöckige Mauer mit dem Deckstein 1000, bei der alle Basissteine gleich sind.", cols: 1, items: [MAUER([125, 125, 125, 125], ["g", "bb", "bbb", "bbbb"])] },
    { lv: 3, txt: "Die Randsteine sind 200 und 200. Die beiden mittleren Steine sind gleich. Der Deckstein soll 1000 sein.", cols: 1, items: [MAUER([200, 100, 100, 200], ["g", "bb", "bbb", "gbbg"])] },
    { lv: 3, txt: "Und mit den Randsteinen 100 und 100?", cols: 1, items: [{ choice: { q: "Geht das?", opts: ["Ja", "Nein"], ok: 1 } }, N("1000 − 200 = 800, und 800 kann man nicht in 6 gleiche ganze Zahlen teilen (6 · 133 = 798, 6 · 134 = 804).", "Begründe …")] },
    { lv: 3, txt: "Dreistöckige Mauer mit Deckstein 1000: Wie groß kann der mittlere Stein höchstens sein, wenn jeder Stein mindestens 1 ist?", cols: 1, items: [{ e: ["Mittlerer Stein höchstens: [499]"], small: true }] },
    { lv: 3, txt: "Erfinde eine eigene Mauer-Knobelaufgabe mit nur drei vorgegebenen Steinen. Prüfe, ob sie eindeutig lösbar ist.", cols: 1, items: [N("Zum Beispiel: Deckstein 600, Randsteine 100 und 200 → Mitte 150.", "Meine Aufgabe: …")] },
   ], more: "mauer" },
 /* S. 10 */
 { t: "Forscherseite: Das Geheimnis der Zählzahlen",
   tip: { l: ["Forscherfrage: Wie oft zählt jeder Basisstein im Deckstein mit?", "Gibt es dafür ein Muster, auch bei größeren Mauern?"] },
   tasks: [
    { lv: 2, txt: "Lege in die Basis eine 1 und sonst nur Nullen. Was steht oben?", cols: 2, items: [GROUND([0, 1, 0]), GROUND([0, 0, 1, 0]), GROUND([0, 0, 1, 0, 0]), GROUND([0, 1, 0, 0, 0])] },
    { lv: 3, txt: "Trage die „Zählzahlen“ ein.", tables: [{ head: ["", "", "", "", "", ""], ex: [], rows: [["3 Steine unten", "1", "[2]", "[1]", "", ""], ["4 Steine unten", "1", "[3]", "[3]", "[1]", ""], ["5 Steine unten", "1", "[4]", "[6]", "[4]", "[1]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [FT("Schau dir an, wie die Zahlen in einer Zeile aus der Zeile darüber entstehen.")] },
    { lv: 3, txt: "Berechne den Deckstein mit den Zählzahlen, ohne die Mauer zu bauen: Basis 10, 20, 30, 20, 10.", cols: 1, items: [{ e: ["10 · 1 + 20 · 4 + 30 · 6 + 20 · 4 + 10 · 1 = [360]"], small: true }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [MAUER([150, 50, 100], ["g", "bb", "gbg"]), RDREI([150, 100, 200], "bbbggg")] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Zahlenmauern von unten und von oben füllen", "vorhersagen, wie sich der Deckstein verändert", "Rechendreiecke auch rückwärts lösen", "Zahlenketten mit einer Zielzahl finden", "Regeln zu gerade und ungerade begründen", "eigene Knobelaufgaben erfinden"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  mauer: { cols: 1, n: 1, gen: () => MAUER([10 * rnd(2, 15), 10 * rnd(2, 15), 10 * rnd(2, 15), 10 * rnd(2, 15)], pick([["b", "bb", "bbb", "gggg"], ["g", "bb", "gbb", "gbbg"]])) },
  drei: { cols: 2, n: 2, gen: () => RDREI([10 * rnd(5, 30), 10 * rnd(5, 30), 10 * rnd(5, 30)], pick(["gggbbb", "bbbggg", "gbgbgb"])) },
  kette: { cols: 1, n: 2, gen: () => KT5(10 * rnd(2, 12), 10 * rnd(2, 12), pick(["ggbbb", "gbgbb"])) },
};
