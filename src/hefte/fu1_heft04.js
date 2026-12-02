/* Fuchsheft 4 (Klasse 1, Forderheft) · Mauern & Dreiecke
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft4_Mauern_und_Dreiecke.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). MAUER(Grundsteine, Maske von oben) · RDREI([oben, links, rechts], Maske innen/außen). */
const HEFT = {
  id: "fu1heft04", nr: "4", klasse: 1, fuchs: "1", version: 1,
  title: "Mauern & Dreiecke",
  sub: "Zahlenmauern und Rechendreiecke erforschen",
  tool: ["zf", "rr"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Zahlenmauern und Rechendreiecke sind substanzielle Aufgabenformate (Wittmann/Müller). Der Zahlenraum bleibt bis 20; der Anspruch entsteht über Gesetzmäßigkeiten: Welcher Stein zählt wie oft? Wie ändert sich der Deckstein? Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Muster und Strukturen: Gesetzmäßigkeiten erkennen, beschreiben, begründen; Auswirkungen von Veränderungen vorhersagen · Leitidee Zahlen und Operationen: Addition und Ergänzen flexibel nutzen · Problemlösen (Umkehrung, systematisches Probieren), Argumentieren (Gewichtung der Steine)."],
    ["Material", "Wendeplättchen, Mauersteine aus Pappe zum Legen, leere Mauern und Dreiecke als Folie."],
    ["S. 2–5", "Aufgabe 2 auf S. 2 hat viele Lösungen. Kerneinsicht: Der mittlere Grundstein zählt doppelt (1-2-1). Operative Variation: funktionaler Zusammenhang zwischen Grund- und Deckstein. Alle Lösungen systematisch finden; Unmöglichkeit begründen (Vielfache von 4)."],
    ["S. 6–8", "Rechendreiecke: Umkehraufgaben, gleiche Außenzahlen, Unmöglichkeit bei ungeraden Außenzahlen; außen zusammen = doppelt so viel wie innen. Vier Grundsteine: Gewichtung 1-3-3-1; bei gleichen Steinen ist der Deckstein 8-mal der Grundstein."],
    ["S. 9–10", "Eigenproduktionen als AB III, im Partnertausch prüfen. Nachbarzahlen: Deckstein = 4 · Mitte; Begründung durch Umlegen (Ausgleichen)."],
    ["Interaktive Umsetzung", "Zahlen in Steine und Felder eintippen, Antworten antippen. Wo es mehrere Lösungen gibt, ist ein Stein vorgegeben. Begründungen schreiben die Kinder in ein freies Feld; danach können sie eine Beispiel-Lösung aufdecken."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const VOR = ["b", "bb", "ggg"], VOR4 = ["b", "bb", "bbb", "gggg"];

const PAGES = [
 /* S. 2 */
 { t: "Zahlenmauern",
   tip: { l: ["Auf jedem Stein steht die Summe der beiden Steine darunter.", "Der oberste Stein heißt Deckstein."], eq: '<div class="mauer">' + [[12], [5, 7], [2, 3, 4]].map(r => `<div class="mr">${r.map(v => `<span class="ms gv">${v}</span>`).join("")}</div>`).join("") + "</div>" },
   tasks: [
    { lv: 2, txt: "Fülle die Mauern aus. Manchmal musst du rückwärts rechnen.", cols: 3, items: [MAUER([5, 1, 3], VOR), MAUER([4, 4, 2], ["g", "bb", "gbg"]), MAUER([1, 6, 2], ["b", "gb", "gbg"]), MAUER([3, 2, 7], ["g", "bg", "bgg"]), MAUER([2, 5, 1], ["b", "gg", "bgb"]), MAUER([6, 0, 4], ["g", "bb", "gbg"])] },
    { lv: 3, txt: "Eine Zahlenmauer hat in der Mitte 9 und 7 und oben 16. Finde drei verschiedene Grundreihen. Der linke Stein ist vorgegeben.", cols: 3, items: [MAUER([5, 4, 3], ["g", "gg", "gbb"]), MAUER([4, 5, 2], ["g", "gg", "gbb"]), MAUER([6, 3, 4], ["g", "gg", "gbb"])] },
    { lv: 3, txt: "Die Grundsteine sind 1, 2 und 3 in beliebiger Reihenfolge. Welche Decksteine sind möglich?", cols: 1, items: [{ e: ["Decksteine: [7] [8] [9]"], lab: "Decksteine" }, N("Was entscheidet?", "Nur der mittlere Stein entscheidet: Mitte 1 → 7, Mitte 2 → 8, Mitte 3 → 9.")] },
   ], more: "mauer" },
 /* S. 3 */
 { t: "Steine vertauschen",
   tasks: [
    { lv: 2, txt: "Die Grundsteine sind immer 1, 2 und 6. Nur die Reihenfolge ist anders. Rechne.", cols: 3, items: [[1, 2, 6], [2, 1, 6], [1, 6, 2], [6, 1, 2], [2, 6, 1], [6, 2, 1]].map(b => MAUER(b, VOR)) },
    { lv: 2, txt: "Bei welcher Reihenfolge ist der Deckstein am größten? Am kleinsten?", cols: 2, items: [{ choice: { q: "am größten:", opts: ["1 | 2 | 6", "1 | 6 | 2", "6 | 1 | 2"], ok: 1 }, lab: "am größten" }, { choice: { q: "am kleinsten:", opts: ["2 | 1 | 6", "2 | 6 | 1", "1 | 6 | 2"], ok: 0 }, lab: "am kleinsten" }] },
    { lv: 3, txt: "Warum ist der Deckstein am größten, wenn die größte Zahl in der Mitte liegt?", cols: 1, items: [FT("Schau, wie oft jeder Grundstein im Deckstein steckt. Male Pfeile nach oben."), N("", "Der mittlere Stein wird zweimal gezählt, die äußeren nur einmal. Also kommt die größte Zahl in die Mitte.")] },
    { lv: 3, txt: "Lege 3, 4 und 5 so, dass der Deckstein genau 16 ist. Die 3 liegt links.", cols: 1, items: [MAUER([3, 4, 5], ["g", "bb", "gbb"])] },
   ], more: "mauer" },
 /* S. 4 */
 { t: "Was passiert, wenn …?",
   tasks: [
    { lv: 2, txt: "Der linke Grundstein wird immer um 1 größer. Rechne.", cols: 3, items: [MAUER([2, 3, 4], VOR), MAUER([3, 3, 4], VOR), MAUER([4, 3, 4], VOR)] },
    { lv: 2, txt: "Was fällt dir auf?", cols: 1, items: [{ e: ["Der Deckstein wird immer um [1] größer."], lab: "links +1" }] },
    { lv: 2, txt: "Der mittlere Grundstein wird immer um 1 größer. Rechne.", cols: 3, items: [MAUER([2, 3, 4], VOR), MAUER([2, 4, 4], VOR), MAUER([2, 5, 4], VOR)] },
    { lv: 2, txt: "Was fällt dir auf?", cols: 1, items: [{ e: ["Der Deckstein wird immer um [2] größer."], lab: "Mitte +1" }] },
    { lv: 3, txt: "Warum wächst der Deckstein um 2, wenn der mittlere Stein um 1 wächst?", cols: 1, items: [N("", "Der mittlere Stein steckt in beiden Steinen darüber. So kommt die 1 zweimal im Deckstein an.")] },
    { lv: 3, txt: "Sage voraus, ohne zu rechnen: Alle drei Grundsteine von 2 | 3 | 4 werden um 1 größer. Wie ändert sich der Deckstein? Prüfe dann.", cols: 2, items: [{ e: ["Der Deckstein wird um [4] größer."], lab: "Vorhersage" }, MAUER([3, 4, 5], VOR)] },
   ] },
 /* S. 5 */
 { t: "Deckstein gesucht",
   tasks: [
    { lv: 3, txt: "Der Deckstein ist 12. In der Mitte unten liegt 3. Finde möglichst viele Mauern. Der linke Stein ist vorgegeben.", cols: 4, items: [0, 1, 2, 3].map(a => MAUER([a, 3, 6 - a], ["g", "bb", "ggb"])) },
    { lv: 3, txt: "Wie viele solche Mauern gibt es (die 0 darf vorkommen)?", cols: 1, items: [{ e: ["Es gibt [7] Mauern."], lab: "Anzahl" }] },
    { lv: 3, txt: "Alle drei Grundsteine sind gleich. Der Deckstein ist 20.", cols: 1, items: [MAUER([5, 5, 5], ["g", "bb", "bbb"])] },
    { lv: 3, txt: "Alle drei Grundsteine sind gleich. Kann der Deckstein 15 sein?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "15" }, N("Erkläre.", "Der Deckstein ist 4-mal der Grundstein: 4, 8, 12, 16, 20. 15 kommt nicht vor.")] },
    { lv: 3, txt: "Der Deckstein ist 10. Alle drei Grundsteine sind verschieden. Finde zwei Mauern.", cols: 2, items: [MAUER([1, 2, 5], ["g", "bb", "ggb"]), MAUER([0, 3, 4], ["g", "bb", "ggb"])] },
   ], more: "mauer" },
 /* S. 6 */
 { t: "Rechendreiecke",
   tip: { l: ["Innen stehen drei Zahlen. Außen an jeder Seite steht", "die Summe der beiden Innenzahlen an dieser Seite."], tab: RDREI([3, 5, 2], "gggggg") },
   tasks: [
    { lv: 2, txt: "Fülle die Rechendreiecke aus.", cols: 3, items: [RDREI([4, 6, 1], "gggbbb"), RDREI([6, 2, 4], "gggbbb"), RDREI([2, 7, 5], "gggbbb")] },
    { lv: 3, txt: "Hier sind nur die Außenzahlen bekannt. Finde die Innenzahlen. Tipp: Probiere eine Zahl oben aus. Passen dann die anderen?", cols: 3, items: [RDREI([5, 3, 7], "bbbggg"), RDREI([4, 4, 4], "bbbggg"), RDREI([5, 4, 6], "bbbggg")] },
   ], more: "drei" },
 /* S. 7 */
 { t: "Dreiecke erforschen",
   tasks: [
    { lv: 3, txt: "Alle Außenzahlen sind gleich. Finde die Innenzahlen.", cols: 3, items: [RDREI([5, 5, 5], "bbbggg"), RDREI([4, 4, 4], "bbbggg"), RDREI([8, 8, 8], "bbbggg")] },
    { lv: 3, txt: "Kann man ein Dreieck finden, bei dem außen 7, 7 und 7 steht?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "7 7 7" }, N("Erkläre.", "Dann müssten innen drei gleiche Zahlen stehen. Aber 7 kann man nicht in zwei gleiche Zahlen zerlegen.")] },
    { lv: 2, txt: "Die Zahl oben innen wird um 1 größer. Was passiert außen?", cols: 2, items: [RDREI([2, 3, 4], "gggbbb"), RDREI([3, 3, 4], "gggbbb")] },
    { lv: 2, txt: "Was hat sich geändert?", cols: 1, items: [N("", "Die beiden Außenzahlen links und rechts werden um 1 größer, unten bleibt gleich.")] },
    { lv: 3, txt: "Rechne beim Dreieck 3, 5, 2 alle Außenzahlen zusammen und alle Innenzahlen zusammen.", cols: 1, items: [{ e: ["außen zusammen: [20]", "innen zusammen: [10]"], small: true, lab: "Summen" }, N("Was fällt dir auf?", "Außen ist es doppelt so viel wie innen. Jede Innenzahl wird für zwei Außenzahlen gebraucht.")] },
   ], more: "drei" },
 /* S. 8 */
 { t: "Große Mauern",
   tasks: [
    { lv: 2, txt: "Große Mauern mit 4 Grundsteinen. Fülle aus.", cols: 2, items: [MAUER([1, 2, 1, 2], VOR4), MAUER([2, 1, 1, 3], VOR4), MAUER([0, 2, 1, 1], ["b", "bb", "bbb", "bggg"].map((r, i) => i === 3 ? "gggg" : r)), MAUER([1, 1, 1, 1], ["g", "bb", "bbb", "bbbb"])] },
    { lv: 3, txt: "Alle vier Grundsteine sind gleich. Kann der Deckstein 20 sein?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "20" }, N("Erkläre.", "Mit 1 kommt 8 heraus, mit 2 kommt 16 heraus, mit 3 schon 24. 20 ist nicht dabei.")] },
    { lv: 3, txt: "Nur ein Grundstein ist 1, alle anderen sind 0. Wie oft zählt dieser Stein im Deckstein?", cols: 2, items: [MAUER([1, 0, 0, 0], VOR4), MAUER([0, 1, 0, 0], VOR4)] },
    { lv: 3, txt: "Was fällt dir auf?", cols: 1, items: [{ e: ["Außen zählt ein Stein [1]-mal, innen zählt er [3]-mal."], lab: "Gewichte" }] },
   ], more: "mauer4" },
 /* S. 9 */
 { t: "Selbst erfinden",
   tasks: [
    { lv: 3, txt: "Erfinde eine Mauer mit dem Deckstein 15.", cols: 1, items: [N("", "Zum Beispiel 3 | 4 | 4 → 7 | 8 → 15 oder 5 | 2 | 6 → 7 | 8 → 15.", "Meine Grundsteine: …")] },
    { lv: 3, txt: "Erfinde ein Rechendreieck, bei dem außen 6, 8 und 10 steht. Innen oben steht 2.", cols: 1, items: [RDREI([2, 4, 6], "gbbggg")] },
    { lv: 2, txt: "Fehler-Detektiv: In der Mauer 3 | 4 | 2 → 7 | 7 → 14 ist ein Fehler. Verbessere.", cols: 1, items: [MAUER([3, 4, 2], ["b", "gb", "ggg"]), N("Was war falsch?", "4 + 2 ist 6, nicht 7. Dann ist oben 13.")] },
    { lv: 3, txt: "Schreibe ein Rätsel zu einer Mauer oder einem Dreieck. Ein anderes Kind löst es.", cols: 1, items: [N("", "Eigenes Rätsel – im Partnertausch prüfen.", "Mein Rätsel: …")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Was passiert bei Mauern", "mit Nachbarzahlen als Grundsteinen?"] },
   tasks: [
    { lv: 2, txt: "Rechne.", cols: 4, items: [[1, 2, 3], [2, 3, 4], [3, 4, 5], [4, 5, 6]].map(b => MAUER(b, VOR)) },
    { lv: 3, txt: "Was fällt dir bei den Decksteinen auf?", cols: 1, items: [N("", "Die Decksteine sind 8, 12, 16, 20 – immer 4 mehr. Der Deckstein ist 4-mal die mittlere Zahl.")] },
    { lv: 3, txt: "Sage voraus: Grundsteine 0 | 1 | 2. Prüfe dann.", cols: 2, items: [{ e: ["Deckstein: [4]"], lab: "Vorhersage" }, MAUER([0, 1, 2], VOR)] },
    { lv: 3, txt: "Warum ist der Deckstein 4-mal die mittlere Zahl? Lege mit Plättchen.", cols: 1, items: [FT("Bei 1 | 2 | 3 – nimm 1 von der 3 und lege sie zur 1."), N("", "Dann liegen 2 | 2 | 2 unten. Die Mitte zählt doppelt: 2 + 2 + 2 + 2 = 8. Das geht bei allen Nachbarzahlen.")] },
    { lv: 3, txt: "Gilt die Regel auch für 2 | 4 | 6? Prüfe.", cols: 2, items: [MAUER([2, 4, 6], VOR), { choice: { q: "Deckstein = 4-mal die Mitte?", opts: ["ja", "nein"], ok: 0 }, lab: "2 4 6" }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Fülle aus.", cols: 2, items: [MAUER([2, 5, 3], VOR), RDREI([3, 4, 2], "gggbbb")] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich rechne Zahlenmauern vorwärts und rückwärts.", "Ich weiß, welcher Stein am meisten zählt.", "Ich sage voraus, wie sich der Deckstein ändert.", "Ich löse Rechendreiecke.", "Ich finde alle Lösungen.", "Ich erfinde eigene Mauern und Dreiecke."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  mauer: { cols: 3, n: 3, gen: () => { const b = [rnd(0, 6), rnd(0, 5), rnd(0, 6)]; return MAUER(b, [["b", "bb", "ggg"], ["g", "bg", "bgg"], ["g", "gb", "ggb"]][rnd(0, 2)]); } },
  drei: { cols: 3, n: 3, gen: () => RDREI([rnd(1, 8), rnd(1, 8), rnd(1, 8)], rnd(0, 1) ? "gggbbb" : "gbbggg") },
  mauer4: { cols: 2, n: 2, gen: () => MAUER([rnd(0, 3), rnd(0, 2), rnd(0, 2), rnd(0, 3)], VOR4) },
};
