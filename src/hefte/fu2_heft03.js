/* Fuchsheft 3 (Klasse 2, Forderheft) · Mauern und Dreiecke
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft3_Mauern_und_Dreiecke.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft03", nr: "3", klasse: 2, fuchs: "2", version: 1,
  title: "Mauern und Dreiecke",
  sub: "Zahlenmauern und Rechendreiecke erforschen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Zahlenmauern und Rechendreiecke sind substanzielle Aufgabenformate: Sie verbinden Rechenübung mit Entdecken. Die Seiten führen vom Lösen mit Lücken über das operative Verändern („Was passiert, wenn …?“) zum Verallgemeinern (Deckstein = a + 2b + c; Außensumme = 2 · Innensumme)."],
    ["Schwerpunkte", "Muster, Strukturen und funktionaler Zusammenhang · Probleme lösen (Lücken, Zielzahlen, alle Lösungen) · Argumentieren (warum der mittlere Stein doppelt zählt, Paritätsargumente)."],
    ["Hinweise", "Große Mauer: Gewichte 1 – 3 – 3 – 1. Zielzahl-Aufgaben eignen sich für systematisches Probieren mit Tabelle. Rechendreiecke mit nur Außenzahlen: Probieren und Verbessern ist ausdrücklich erlaubt."],
    ["Interaktive Umsetzung", "Wo es mehrere Lösungen gibt, gibt das Heft einen Stein vor, damit automatisch geprüft werden kann. Begründungen schreiben die Kinder in ein freies Feld und vergleichen danach mit der Fuchs-Erklärung (wird nicht bewertet). Knobel-Mauern für andere Kinder bleiben Partneraufgaben."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const M3 = (b, m) => MAUER(b, m);
const GROUND = b => MAUER(b, b.length === 3 ? ["b", "bb", "ggg"] : ["b", "bb", "bbb", "gggg"]);

const PAGES = [
 /* S. 2 */
 { t: "Zahlenmauern",
   tip: { l: ["Zwei Steine nebeneinander ergeben zusammen den Stein darüber.", "Der oberste Stein heißt Deckstein."], eq: '<div class="mauer">' + [[19], [10, 9], [4, 6, 3]].map(r => `<div class="mr">${r.map(v => `<span class="ms gv">${v}</span>`).join("")}</div>`).join("") + "</div>" },
   tasks: [
    { lv: 2, txt: "Fülle die Zahlenmauern aus. Überlege, wo du anfangen kannst.", cols: 2, items: [M3([14, 23, 18], ["b", "gb", "gbg"]), M3([12, 15, 9], ["g", "gb", "bbg"]), M3([16, 7, 22], ["b", "gg", "bgb"]), M3([30, 11, 19], ["g", "bg", "gbb"])] },
    { lv: 3, txt: "Eine große Mauer. Fülle sie aus. Prüfe mit dem Deckstein.", cols: 1, items: [M3([5, 12, 9, 14], ["g", "gb", "gbb", "gbbg"])] },
    { lv: 3, txt: "Hier fehlt der mittlere Grundstein. Finde ihn.", cols: 1, items: [FT("Probiere eine Zahl aus. Ist der Deckstein dann zu groß oder zu klein?"), M3([8, 21, 13], ["g", "bb", "gbg"]), N("Ich probiere 20: 28 und 33 ergeben 61, zu klein. Mit 21: 29 + 34 = 63. Oder: 63 − 8 − 13 = 42, die Hälfte ist 21.", "Wie hast du den Stein gefunden?")] },
   ], more: "mauer" },
 /* S. 3 */
 { t: "Was passiert, wenn …?",
   tasks: [
    { lv: 2, txt: "Rechne die Mauern aus. Vergleiche mit der ersten Mauer.", cols: 2, items: [[10, 20, 30], [11, 20, 30], [10, 21, 30], [10, 20, 31]].map(GROUND) },
    { lv: 3, txt: "Wird ein Grundstein um 1 größer, wird der Deckstein mal um 1, mal um 2 größer. Erkläre, warum.", cols: 1, items: [{ choice: { q: "Um 2 größer wird er, wenn", opts: ["der linke Grundstein größer wird", "der mittlere Grundstein größer wird", "der rechte Grundstein größer wird"], ok: 1 } }, N("Der mittlere Grundstein steckt in beiden Steinen darüber, also zählt er doppelt. Die äußeren Steine zählen nur einmal.", "Erkläre …")] },
    { lv: 3, txt: "Wie kannst du die Grundsteine 10, 20, 30 verändern, damit der Deckstein genau um 10 größer wird (90)? Ein Stein fehlt noch.", cols: 3, items: [M3([20, 20, 30], ["g", "bb", "gbg"]), M3([10, 25, 30], ["g", "bb", "gbg"]), M3([15, 20, 35], ["g", "bb", "bgg"])] },
    { lv: 3, txt: "Lege die Grundsteine 5, 10 und 20 in alle möglichen Reihenfolgen.", cols: 1, items: [{ e: ["Es gibt [3] verschiedene Decksteine: [40], [45], [55] (von klein nach groß).", "Am größten ist er: [55]"], choice: { q: "Am größten ist er, wenn", opts: ["die 20 in der Mitte liegt", "die 5 in der Mitte liegt", "die 20 links liegt"], ok: 0 }, small: true, lab: "Reihenfolgen 5 10 20" }] },
    { lv: 3, txt: "Verändere zwei oder drei Grundsteine von 10, 20, 30 so, dass der Deckstein gleich bleibt (80).", cols: 2, items: [M3([8, 21, 30], ["g", "bb", "gbg"]), M3([15, 15, 35], ["g", "bb", "bgg"]), N("Wird die Mitte 1 größer, muss außen zusammen 2 weniger sein. Oder: Mitte 5 kleiner, dafür beide äußeren Steine 5 größer.", "Mein Trick: …")] },
   ], more: "mauer" },
 /* S. 4 */
 { t: "Zielzahl",
   tasks: [
    { lv: 2, txt: "Finde drei verschiedene Mauern mit dem Deckstein 40.", cols: 3, items: [M3([10, 10, 10], ["g", "bb", "gbg"]), M3([15, 5, 15], ["g", "bb", "gbg"]), M3([2, 13, 12], ["g", "bb", "gbg"])] },
    { lv: 3, txt: "Der mittlere Grundstein ist 10, der Deckstein ist 30. Finde alle Mauern. (Kein Stein ist 0.)", cols: 3, items: [FT("Rechne zuerst aus, wie viel die beiden äußeren Steine zusammen ergeben müssen."), ...range(1, 9).map(l => ({ e: [`links ${l} · rechts [${10 - l}]`], lab: `links ${l}` })), { e: ["Es gibt [9] Mauern."] }] },
    { lv: 3, txt: "Alle drei Grundsteine sind ungerade. Kann der Deckstein ungerade sein?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 } }, N("Nein. Links + rechts: ungerade + ungerade = gerade. Die Mitte zählt doppelt, das ist auch gerade. Zusammen immer gerade.", "Probiere und begründe …")] },
    { lv: 3, txt: "Alle drei Grundsteine sind gleich. Der Deckstein ist 100. Wie heißen die Grundsteine?", cols: 1, items: [{ e: ["Jeder Grundstein ist [25]."] }] },
    { lv: 3, txt: "Links liegt 20, rechts liegt 10. Finde den mittleren Grundstein, wenn der Deckstein 50 ist. Und wenn der Deckstein 51 ist?", cols: 1, items: [{ e: ["Deckstein 50: Mitte [10]"], choice: { q: "Deckstein 51: Geht das?", opts: ["Ja", "Nein"], ok: 1 }, small: true, lab: "Mitte gesucht" }, N("Bei 51 geht es nicht: 51 − 30 = 21. Die Mitte zählt doppelt, 21 kann man nicht gerecht halbieren.", "Warum?")] },
   ], more: "mauer" },
 /* S. 5 */
 { t: "Große Mauern",
   tasks: [
    { lv: 2, txt: "Fülle die Mauern aus.", cols: 1, items: [M3([8, 6, 11, 4], ["b", "bb", "ggb", "gbbg"]), M3([3, 10, 7, 9], ["g", "gb", "gbb", "gbbg"])] },
    { lv: 3, txt: "Lege unten nur eine 1 und sonst Nullen. Wie groß wird der Deckstein? Probiere alle vier Plätze.", cols: 2, items: [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]].map(GROUND) },
    { lv: 3, txt: "", cols: 1, items: [{ e: ["Außen zählt eine Zahl [1]-mal, auf den mittleren Plätzen [3]-mal."], small: true }] },
    { lv: 3, txt: "Lege die Grundsteine 1, 2, 3 und 4. Wie wird der Deckstein am größten, wie am kleinsten?", cols: 1, items: [{ e: ["größter Deckstein: [24]   kleinster Deckstein: [16]"], small: true }, N("Die großen Zahlen in die Mitte, weil sie dort 3-mal zählen – z. B. 1, 3, 4, 2. Für den kleinsten die kleinen Zahlen in die Mitte: 3, 1, 2, 4.", "Begründe mit Aufgabe 2 …")] },
    { lv: 3, txt: "In einer großen Mauer sind alle vier Grundsteine gleich. Der Deckstein ist 80. Wie heißen die Grundsteine?", cols: 1, items: [{ e: ["Jeder Grundstein ist [10]."] }, N("Die Steine zählen 1 + 3 + 3 + 1 = 8-mal. 8 · 10 = 80.", "Warum?")] },
   ], more: "gross" },
 /* S. 6 */
 { t: "Rechendreiecke",
   tip: { l: ["Im Rechendreieck stehen innen Zahlen in den Kreisen.", "Außen steht die Summe der zwei Kreise, die neben dem Kästchen liegen."], tab: RDREI([10, 5, 8], "gggggg"), r: ["Beispiel: 10 + 5 = 15"] },
   tasks: [
    { lv: 2, txt: "Fülle die Rechendreiecke aus.", cols: 3, items: [RDREI([12, 9, 20], "gggbbb"), RDREI([15, 25, 7], "bgbgbg"), RDREI([30, 14, 11], "bbgggb")] },
    { lv: 3, txt: "Jetzt sind nur die Außenzahlen gegeben. Finde die Innenzahlen.", cols: 2, items: [FT("Schreibe in den oberen Kreis eine Zahl und rechne. Passt die untere Außenzahl? Dann verbessere."), RDREI([10, 20, 30], "bbbggg"), RDREI([9, 16, 24], "bbbggg")] },
   ], more: "drei" },
 /* S. 7 */
 { t: "Rechendreiecke erforschen",
   tasks: [
    { lv: 2, txt: "Fülle die beiden Rechendreiecke aus. Was ändert sich?", cols: 2, items: [RDREI([5, 10, 15], "gggbbb"), RDREI([6, 11, 16], "gggbbb"), { e: ["Alle Innenzahlen sind [1] größer, alle Außenzahlen [2] größer."], small: true }] },
    { lv: 3, txt: "Rechne im ersten Dreieck alle Innenzahlen zusammen und alle Außenzahlen zusammen.", cols: 1, items: [{ e: ["innen: 5 + 10 + 15 = [30]", "außen: 15 + 20 + 25 = [60]"], choice: { q: "Die Außenzahlen ergeben zusammen", opts: ["das Doppelte", "genauso viel", "10 mehr"], ok: 0 }, small: true, lab: "Innen und außen" }, N("Jede Innenzahl wird für zwei Außenzahlen benutzt.", "Warum ist das so?")] },
    { lv: 3, txt: "Jonas: „Ich habe ein Rechendreieck mit den Außenzahlen 10, 20 und 31.“", cols: 1, items: [{ choice: { q: "Kann das stimmen?", opts: ["Ja", "Nein"], ok: 1 } }, N("Nein. 10 + 20 + 31 = 61 ist ungerade. Die Außenzahlen ergeben aber immer das Doppelte der Innenzahlen, also eine gerade Zahl.", "Begründe …")] },
    { lv: 3, txt: "Alle Außenzahlen sind gleich groß: 24. Wie heißen die Innenzahlen?", cols: 2, items: [RDREI([12, 12, 12], "bbbggg"), { choice: { q: "Gibt es noch eine andere Lösung?", opts: ["Ja", "Nein"], ok: 1 } }] },
   ], more: "drei" },
 /* S. 8 */
 { t: "Mauern erfinden",
   tasks: [
    { lv: 3, txt: "Baue eine Mauer mit dem Deckstein 100, in der alle sechs Steine verschieden sind. Beginne mit 20 und 25.", cols: 1, items: [M3([20, 25, 30], ["g", "bb", "ggb"]), N("Andere Möglichkeit: 10, 30, 30 geht nicht (zwei gleiche) – aber 15, 30, 25 → 45, 55 → 100.", "Findest du noch eine Mauer?")] },
    { lv: 3, txt: "Der Deckstein soll genau doppelt so groß sein wie der mittlere Grundstein. Geht das?", cols: 1, items: [{ choice: { q: "", opts: ["Nur wenn links und rechts 0 steht", "Ja, immer", "Nein, nie"], ok: 0 } }, N("Die Mitte zählt schon doppelt, da bleibt für außen nichts übrig: 0, 15, 0 → 15, 15 → 30.", "Erkläre …")] },
    { lv: 3, txt: "Baue eine Mauer, in der der Deckstein 60 ist und die Steine in der mittleren Reihe gleich groß sind.", cols: 1, items: [M3([10, 20, 10], ["g", "bb", "ggb"]), { choice: { q: "Links und rechts unten sind dann", opts: ["gleich groß", "verschieden"], ok: 0 } }] },
    { lv: 3, txt: "Erfinde eine Knobel-Mauer für ein anderes Kind: Schreibe nur drei Zahlen hinein. Kann man sie eindeutig lösen?", cols: 1, items: [N("Zum Beispiel: Deckstein 50, links unten 5, rechts unten 15. Dann ist die Mitte 15. Prüfe: Gibt es nur eine Lösung?", "Meine Knobel-Mauer: …")] },
   ], more: "mauer" },
 /* S. 9 */
 { t: "Forscherseite: Nachbarzahlen in der Mauer",
   tasks: [
    { lv: 2, txt: "Lege Nachbarzahlen als Grundsteine. Rechne die Mauern aus.", cols: 2, items: [[1, 2, 3], [2, 3, 4], [3, 4, 5], [10, 11, 12]].map(GROUND) },
    { lv: 3, txt: "Was fällt dir bei den Decksteinen auf?", cols: 1, items: [{ choice: { q: "Der Deckstein ist", opts: ["4-mal so groß wie der mittlere Grundstein", "doppelt so groß wie der mittlere Grundstein", "immer 8"], ok: 0 } }] },
    { lv: 3, txt: "Sage vorher, ohne die Mauer zu bauen: Unten liegen 20, 21, 22.", cols: 1, items: [{ e: ["Deckstein: [84]"] }] },
    { lv: 3, txt: "Kann 50 ein Deckstein sein, wenn unten Nachbarzahlen liegen?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 }, e: ["11, 12, 13 ergibt [48]; 12, 13, 14 ergibt [52]."], small: true, lab: "Deckstein 50" }, N("50 ist nicht in der 4er-Reihe.", "Begründe …")] },
    { lv: 3, txt: "Jetzt eine große Mauer mit 1, 2, 3, 4 und mit 2, 3, 4, 5.", cols: 2, items: [GROUND([1, 2, 3, 4]), GROUND([2, 3, 4, 5]), { e: ["Der Deckstein wächst um [8].", "Bei 5, 6, 7, 8 ist er [52]."], small: true, lab: "Voraussage" }] },
   ] },
 /* S. 10 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Fülle aus.", cols: 2, items: [M3([7, 13, 9], ["g", "bb", "gbg"]), RDREI([8, 12, 20], "bbbggg")] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich fülle Zahlenmauern mit Lücken aus.", "Ich kann vorhersagen, was mit dem Deckstein passiert.", "Ich finde alle Mauern zu einer Zielzahl.", "Ich löse Rechendreiecke, auch wenn nur die Außenzahlen da sind.", "Ich kann erklären, warum der mittlere Stein doppelt zählt.", "Ich erfinde eigene Knobel-Mauern."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  mauer: { cols: 2, n: 2, gen: () => M3([rnd(3, 25), rnd(3, 25), rnd(3, 25)], pick([["b", "gb", "gbg"], ["g", "bb", "gbg"], ["b", "bg", "bgg"]])) },
  gross: { cols: 1, n: 1, gen: () => M3([rnd(2, 12), rnd(2, 12), rnd(2, 12), rnd(2, 12)], ["b", "bb", "bbb", "gggg"]) },
  drei: { cols: 2, n: 2, gen: () => RDREI([rnd(3, 25), rnd(3, 25), rnd(3, 25)], pick(["gggbbb", "gbgbgb", "bbbggg"])) },
};
