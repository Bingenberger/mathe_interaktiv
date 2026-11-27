/* Fuchsheft 1 (Klasse 3, Forderheft) · Zahlen-Detektive
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft1_Zahlen-Detektive.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft01", nr: "1", klasse: 3, fuchs: "3", version: 1,
  title: "Zahlen-Detektive",
  sub: "Zahlen bis 1000 entdecken, ordnen und begründen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Zahlen und Operationen (Zahldarstellungen und Zahlbeziehungen verstehen); Muster und Strukturen."],
    ["Didaktischer Kern", "Stellenwertverständnis wird nicht über größere Zahlen, sondern über operative Variation (Plättchen verschieben, Ziffern tauschen) und systematisches Vorgehen vertieft."],
    ["S. 2–5", "Systematisches Zählen; Dreieckszahlen 3, 6, 10, 15, 21. Impuls: „Woran erkennst du, dass du fertig bist?“ Unterschiede 9/90/99 (Vorbereitung Teilbarkeit durch 9). Zählprinzip 3 · 3 · 2; 3c einzige Lösung 412 − 365 = 47. Rätsel mit 1, 4 und 0 Lösungen."],
    ["S. 6–10", "Tausenderbuch: Ausgleichsargument (±1, ±10) – gilt es auch für ein X-Kreuz? Zahlenstrahl ohne 0; Pia hat recht (98 < 102). Rundungsintervalle; 5▢3 < 52▢: 26 Möglichkeiten. Ziffernsumme +9 (Ausnahme beim Hunderterübergang). Plättchen-Spiegel: k ↔ 27 − k."],
    ["Interaktive Umsetzung", "Bei „Finde alle“ ist die Reihenfolge vorgegeben (ordentlich von groß nach klein bzw. klein nach groß). Begründungen schreiben die Kinder ins freie Feld und vergleichen danach mit der Fuchs-Erklärung (nicht bewertet). Eigene Rätsel für andere Kinder bleiben Partneraufgaben."],
  ],
};
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const RA = (t, e, lab) => ({ html: `<div class="sbox">${t}</div>`, e, small: true, lab: lab || t.slice(0, 30) });
const QS = n => [...String(n)].reduce((a, d) => a + +d, 0);
const MINI = rows => `<table class="h100 mini">${rows.map(r => `<tr>${r.map(x => `<td${x ? "" : ' class="leer"'}>${x || ""}</td>`).join("")}</tr>`).join("")}</table>`;
const P4 = [400, 310, 301, 220, 211, 202, 130, 121, 112, 103, 40, 31, 22, 13, 4];

const PAGES = [
 /* S. 2 */
 { t: "Plättchen-Zahlen",
   tip: { l: ["Detektive arbeiten ordentlich. Wer geschickt ordnet, findet alle Lösungen.", "2 Hunderter, 1 Zehner, 1 Einer = 211"], vis: { sth: STH(211, "HZE") } },
   tasks: [
    { lv: 2, txt: "Lena hat genau 4 Plättchen. Finde alle Zahlen, die sie damit in der Stellenwerttafel legen kann (von groß nach klein).", cols: 1, items: [FT("Lege zuerst alle Plättchen zu den Hundertern. Schiebe dann immer ein Plättchen weiter. So vergisst du keine Zahl."), { e: [LIST(P4.slice(0, 8)), LIST(P4.slice(8)), "Lena hat [15] Zahlen gefunden."], small: true, lab: "4 Plättchen" }] },
    { lv: 2, txt: "Wie hast du sichergestellt, dass du keine Zahl vergessen hast?", cols: 1, items: [N("Ich habe geordnet: erst 4 H, dann 3 H (310, 301), dann 2 H (220, 211, 202) … So sieht man, dass keine Zahl fehlt.", "Erkläre …")] },
    { lv: 3, txt: "Wie viele Zahlen kann man mit 1, 2, 3, 4, 5 oder 6 Plättchen legen?", tables: [{ head: ["Plättchen", "1", "2", "3", "4", "5", "6"], ex: [], rows: [["Anzahl Zahlen", "[3]", "[6]", "[10]", "[15]", "[21]", "[28]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [FT("Rechne den Unterschied von einer Anzahl zur nächsten aus."), { e: ["Die Abstände: +[3], +[4], +[5], +[6]. Für 6 Plättchen: 21 + [7] = [28]."], small: true, lab: "Abstände" }] },
   ], more: "pl" },
 /* S. 3 */
 { t: "Plättchen verschieben",
   tasks: [
    { lv: 2, txt: "Ole legt die Zahl 342. Dann verschiebt er genau ein Plättchen in eine andere Spalte.", cols: 1, items: [{ sth: STH(342, "HZE") }] },
    { lv: 2, txt: "", tables: [{ head: ["Plättchen von … nach …", "neue Zahl", "Unterschied zu 342"], ex: [], rows: [["H → Z", "[252]", "− [90]"], ["H → E", "[243]", "− [99]"], ["Z → H", "[432]", "+ [90]"], ["Z → E", "[333]", "− [9]"], ["E → H", "[441]", "+ [99]"], ["E → Z", "[351]", "+ [9]"]] }] },
    { lv: 3, txt: "Schau dir die Unterschiede an. Was fällt dir auf? Erkläre, warum das so ist.", cols: 1, items: [{ choice: { q: "Es gibt nur die Unterschiede", opts: ["9, 90 oder 99", "1, 10 oder 100", "jeden Unterschied"], ok: 0 } }, N("Von H nach Z: 100 weg, 10 dazu → 90 weniger. Von Z nach E: 10 weg, 1 dazu → 9 weniger. Von H nach E: 100 weg, 1 dazu → 99 weniger.", "Warum?")] },
    { lv: 2, txt: "Gilt das auch für andere Zahlen? Wähle eine eigene Zahl und prüfe.", cols: 1, items: [N("Es entstehen immer die Unterschiede 9, 90 oder 99.", "Meine Zahl: …")] },
    { lv: 2, txt: "Mia hat ein Plättchen verschoben. Vorher war es 518, nachher 428. Was hat sie gemacht?", cols: 1, items: [{ e: ["518 − 428 = [90]"], choice: { q: "Mia hat ein Plättchen geschoben von", opts: ["H nach Z", "Z nach E", "H nach E"], ok: 0 }, small: true, lab: "Mia" }] },
    { lv: 3, txt: "Kann man aus 605 durch Verschieben eines Plättchens die Zahl 600 machen?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 } }, N("605 − 600 = 5. Beim Verschieben ändert sich die Zahl immer um 9, 90 oder 99.", "Begründe …")] },
   ] },
 /* S. 4 */
 { t: "Ziffernkarten",
   tasks: [
    { lv: 2, txt: "Bilde dreistellige Zahlen mit drei der vier Ziffernkarten. Jede Karte darf nur einmal vorkommen.", cols: 2, items: [{ html: ZK(4072), cols: 2 }, ...[["die größte Zahl", 742], ["die kleinste Zahl", 204], ["die größte ungerade Zahl", 427], ["die kleinste gerade Zahl", 204], ["am nächsten an 500", 472], ["am nächsten an 300", 274]].map(([t, n]) => ({ e: [`${t}: [${n}]`], small: true, lab: t }))] },
    { lv: 3, txt: "Wie viele verschiedene dreistellige Zahlen kannst du mit den Karten 4, 0, 7, 2 bilden?", cols: 1, items: [FT("Wie viele Karten dürfen vorne stehen? Wie viele bleiben dann für die Mitte übrig?"), { e: ["[3] · [3] · [2] = [18] Zahlen"], small: true }, N("Vorne: 3 Möglichkeiten (nicht 0). Dann 3 Karten für die Mitte, dann 2 für hinten.", "Erkläre deinen Weg …")] },
    { lv: 3, txt: "Bilde mit allen sechs Karten 1, 2, 3, 4, 5, 6 zwei dreistellige Zahlen.", cols: 1, items: [{ html: ZK(123456) }, { e: ["a) Summe möglichst klein: 135 + 246 = [381]", "b) Differenz möglichst groß: [654] − [123] = [531]", "c) Differenz möglichst klein: [412] − [365] = [47]"], small: true, lab: "sechs Karten" }, FT("Bei c) sollen die Hunderter nah beieinander liegen. Was muss dann bei Zehnern und Einern passieren?")] },
    { lv: 3, txt: "Bei a) gibt es mehrere Lösungen. Warum?", cols: 1, items: [N("Man darf Ziffern derselben Stelle tauschen, z. B. 145 + 236 oder 136 + 245. Die Summe bleibt 381.", "Erkläre …")] },
   ] },
 /* S. 5 */
 { t: "Zahlenrätsel",
   tip: { l: ["Ein gutes Rätsel hat genau so viele Hinweise wie nötig, nicht mehr und nicht weniger."] },
   tasks: [
    { lv: 2, txt: "Wer bin ich?", cols: 1, items: [RA("Ich bin dreistellig. Meine Zehnerziffer ist 0. Meine Hunderterziffer ist doppelt so groß wie meine Einerziffer. Meine Ziffernsumme ist 9.", ["Ich bin [603]."], "Rätsel 603")] },
    { lv: 2, txt: "Finde alle Lösungen (von klein nach groß).", cols: 1, items: [FT("Die Hunderterziffer steht schon fest. Wie viel bleibt dann für Zehner und Einer?"), RA("Ich liege zwischen 300 und 400. Meine Ziffernsumme ist 10. Meine Einerziffer ist größer als meine Zehnerziffer.", [LIST([307, 316, 325, 334])], "Rätsel 300–400")] },
    { lv: 3, txt: "Finde alle Lösungen (von klein nach groß).", cols: 1, items: [RA("Ich bin eine dreistellige Schnapszahl (z. B. 555). Wenn man mich halbiert, entsteht wieder eine Schnapszahl.", [LIST([222, 444, 666, 888])], "Schnapszahl"), { choice: { q: "Warum funktioniert 555 nicht?", opts: ["555 ist ungerade.", "555 ist zu groß.", "555 ist keine Schnapszahl."], ok: 0 } }] },
    { lv: 3, txt: "Tim hat ein Rätsel geschrieben: „Ich bin dreistellig und gerade. Meine Einerziffer ist 5.“", cols: 1, items: [{ choice: { q: "Was stimmt nicht?", opts: ["Das Rätsel hat keine Lösung: Gerade Zahlen enden nie auf 5.", "Das Rätsel hat zu viele Lösungen.", "Alles stimmt."], ok: 0 } }] },
    { lv: 3, txt: "Schreibe selbst ein Rätsel, das genau eine Lösung hat. Lass es von einem anderen Kind lösen.", cols: 1, items: [N("Zum Beispiel: „Ich bin dreistellig. Alle meine Ziffern sind gleich. Meine Ziffernsumme ist 12.“ → 444", "Mein Rätsel: …")] },
    { lv: 2, txt: "Welches Rätsel hat mehr Lösungen? Schätze zuerst, dann prüfe.", cols: 1, items: [RA("A: Ich liege zwischen 200 und 300, meine Ziffernsumme ist 4.", [LIST([202, 211, 220])], "Rätsel A"), RA("B: Ich liege zwischen 600 und 700, meine Ziffernsumme ist 10.", [LIST([604, 613, 622, 631, 640])], "Rätsel B"), { choice: { q: "Mehr Lösungen hat", opts: ["A", "B"], ok: 1 } }] },
   ], more: "raet" },
 /* S. 6 */
 { t: "Tausenderbuch-Ausschnitte",
   tip: { l: ["Im Tausenderbuch geht es nach rechts immer +1 und nach unten immer +10."] },
   tasks: [
    { lv: 2, txt: "Fülle die Ausschnitte.", cols: 2, items: [FT("Bei manchen Ausschnitten musst du rückwärts rechnen: nach oben −10, nach links −1."), HTX(448, [448]), HTC(681, [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [703]), HTR(255, 2, 3, [266]), HTC(904, [[0, 1], [1, 0], [1, 1], [2, 1], [2, 2]], [905])] },
    { lv: 2, txt: "Jonas hat einen Ausschnitt gefüllt. Jonas sagt: „Ich habe einfach immer +1 gerechnet und unten +10.“ Findest du seine Fehler?", cols: 1, items: [{ html: MINI([[573, 574, 575], [583, 585, 585], [593, 594, 959]]), e: ["In der Mitte muss [584] stehen.", "Unten rechts muss [595] stehen."], small: true, lab: "Jonas" }, { choice: { q: "Unten rechts hat Jonas", opts: ["die Ziffern vertauscht", "+10 gerechnet", "−1 gerechnet"], ok: 0 } }] },
    { lv: 2, txt: "Lege ein Plus-Kreuz auf das Tausenderbuch. Addiere alle fünf Zahlen.", cols: 1, items: [{ html: MINI([[0, 146, 0], [155, 156, 157], [0, 166, 0]]), e: ["146 + 155 + 156 + 157 + 166 = [780]", "156 · 5 = [780]", "Kreuz mit der Mitte 172: [162] + [171] + 172 + [173] + [182] = [860]"], small: true, lab: "Plus-Kreuz" }] },
    { lv: 3, txt: "Erkläre, warum die Summe der fünf Zahlen immer 5-mal die Mittelzahl ist.", cols: 1, items: [FT("Vergleiche jede Zahl mit der Mittelzahl. Was gleicht sich aus?"), N("Die Zahl links ist 1 kleiner, die rechts 1 größer – das gleicht sich aus. Oben ist 10 kleiner, unten 10 größer – das gleicht sich auch aus. Also sind es 5 Mittelzahlen.", "Erkläre …")] },
   ], more: "tb" },
 /* S. 7 */
 { t: "Am Zahlenstrahl",
   tasks: [
    { lv: 2, txt: "Welche Zahlen zeigen die Pfeile?", cols: 1, items: [FT("Finde zuerst heraus, wie groß ein kleiner Schritt ist."), ZS(0, 1000, [150, 350, 650, 950], { step: 50, lab: [0, 500, 1000] }), ZS(400, 500, [406, 424, 462, 488], { step: 2, lab: [400, 450, 500] }), ZS(700, 720, [703, 709, 716], { lab: [700, 710, 720] })] },
    { lv: 2, txt: "Welche Zahl liegt genau in der Mitte?", cols: 2, items: [[380, 620], [270, 330], [455, 475], [199, 801]].map(([a, b]) => ({ e: [`zwischen ${a} und ${b}: [${(a + b) / 2}]`], small: true })) },
    { lv: 3, txt: "Auf einem Zahlenstrahl stehen nur die Zahlen 200 und 350 (3 große Schritte auseinander). Wo liegt die 0?", cols: 1, items: [{ e: ["Ein großer Schritt ist [50]. Von 200 bis 0 sind es [4] große Schritte zurück."], small: true }] },
    { lv: 3, txt: "Pia sagt: „Die Zahl 498 liegt näher an 400 als an 600.“", cols: 1, items: [{ choice: { q: "Hat sie recht?", opts: ["Ja", "Nein"], ok: 0 }, e: ["Von 400 bis 498: [98]   von 498 bis 600: [102]"], small: true, lab: "Pia" }] },
    { lv: 3, txt: "Zwei Zahlen liegen 150 auseinander. Genau in ihrer Mitte liegt 400. Welche Zahlen sind es?", cols: 1, items: [{ e: ["[325] und [475]"] }] },
   ], more: "zs" },
 /* S. 8 */
 { t: "Runden und Ziffernlücken",
   tasks: [
    { lv: 2, txt: "Eine Zahl wird auf Zehner gerundet. Das Ergebnis ist 480. Welche Zahlen können es gewesen sein? Finde alle.", cols: 1, items: [FT("Bis zu welcher Zahl wird abgerundet, ab welcher aufgerundet?"), { e: [LIST(range(475, 484))], small: true, lab: "gerundet 480" }] },
    { lv: 3, txt: "Auf Hunderter gerundet ergibt die Zahl 300. Auf Zehner gerundet ergibt sie 350. Welche Zahlen sind möglich?", cols: 1, items: [{ e: [LIST(range(345, 349))], small: true, lab: "300 und 350" }] },
    { lv: 2, txt: "Setze für ▢ Ziffern ein. In einer Aufgabe steht für jedes ▢ dieselbe Ziffer. Wie viele Möglichkeiten gibt es?", cols: 1, items: [{ e: ["6▢4 < 625   ▢: [0], [1], [2]   Anzahl: [3]"], small: true }, { e: ["39▢ > 3▢7   ▢: [0] bis [9]   Anzahl: [10]"], small: true }, { e: ["7▢5 < 7▢5   Anzahl: [0]"], small: true }] },
    { lv: 3, txt: "Für jedes ▢ darfst du eine eigene Ziffer wählen: 5▢3 < 52▢. Wie viele Möglichkeiten gibt es?", cols: 1, items: [FT("Überlege zuerst, welche Ziffern für das erste ▢ überhaupt gehen."), { e: ["erstes ▢ = 0 oder 1: [2] · [10] = [20]", "erstes ▢ = 2: zweites ▢ von [4] bis [9]: [6]", "zusammen: [26] Möglichkeiten"], small: true, lab: "5▢3 < 52▢" }] },
    { lv: 3, txt: "Erfinde eine Aufgabe wie Nr. 3, die genau fünf Möglichkeiten hat.", cols: 1, items: [N("Zum Beispiel 8▢1 < 851 (▢ = 0, 1, 2, 3, 4).", "Meine Aufgabe: …")] },
    { lv: 3, txt: "Auf Hunderter gerundet ergibt eine Zahl 700, auf Zehner gerundet 650. Welche Zahlen sind möglich?", cols: 1, items: [{ e: [LIST(range(650, 654))], small: true, lab: "700 und 650" }, N("Die 650 wird auf Hunderter schon aufgerundet, die 345 in Nr. 2 noch abgerundet.", "Vergleiche mit Nr. 2 …")] },
   ], more: "rund" },
 /* S. 9 */
 { t: "Ziffernsummen-Detektive",
   tip: { l: ["Die Ziffernsumme von 314 ist 3 + 1 + 4 = 8."] },
   tasks: [
    { lv: 2, txt: "Finde alle Zahlen mit der Ziffernsumme 5 (von klein nach groß).", cols: 1, items: [[100, 199], [200, 299], [300, 399]].map(([a, b]) => { const l = range(a, b).filter(n => QS(n) === 5); return { e: [`${a}–${b}: ${LIST(l)}   Anzahl: [${l.length}]`], small: true, lab: `Ziffernsumme 5 ab ${a}` }; }) },
    { lv: 3, txt: "Wie viele dreistellige Zahlen mit der Ziffernsumme 5 gibt es insgesamt?", cols: 1, items: [{ e: ["5 + 4 + 3 + [2] + [1] = [15]"], small: true }, N("Bei 400–499 gibt es 2 Zahlen, bei 500–599 nur 500. Ab 600 ist die Ziffernsumme zu groß.", "Begründe …")] },
    { lv: 2, txt: "Welche Zahl hat die größte Ziffernsumme?", cols: 2, items: [{ e: ["zwischen 1 und 1000: [999]"], small: true }, { e: ["zwischen 500 und 600: [599]"], small: true }] },
    { lv: 3, txt: "Addiere 9 zu einer Zahl. Was passiert mit der Ziffernsumme?", tables: [{ head: ["Zahl", "Ziffernsumme", "Zahl + 9", "Ziffernsumme"], ex: [], rows: [124, 356, 471, 208, 395].map(n => [String(n), `[${QS(n)}]`, `[${n + 9}]`, `[${QS(n + 9)}]`]) }] },
    { lv: 3, txt: "", cols: 1, items: [FT("+ 9 kannst du auch rechnen als + 10 − 1."), N("Meist bleibt sie gleich: +9 ist wie +10 und −1. Bei 395 + 9 = 404 wird gebündelt, dann ist sie um 9 kleiner.", "Das fällt mir auf: …")] },
    { lv: 3, txt: "Wie viele Zahlen zwischen 400 und 500 haben die Ziffernsumme 20? Finde alle.", cols: 1, items: [{ e: [LIST([479, 488, 497]) + "   Anzahl: [3]"], small: true }] },
   ], more: "qs" },
 /* S. 10 */
 { t: "Forscherseite: Der Plättchen-Spiegel",
   tip: { l: ["Forscherfrage: Wie viele Zahlen bis 999 brauchen genau 1, 2, 3 … Plättchen?", "Und wie viele brauchen 26, 25, 24 Plättchen?"] },
   tasks: [
    { lv: 2, txt: "Wie viele Plättchen braucht man höchstens für eine Zahl bis 999? Für welche Zahl?", cols: 1, items: [{ e: ["[27] Plättchen für die Zahl [999]"], small: true }] },
    { lv: 3, txt: "Finde alle Zahlen, die genau 26 Plättchen brauchen. Dann alle mit 25 Plättchen (jeweils von groß nach klein).", cols: 1, items: [FT("Bei 26 Plättchen fehlt nur ein Plättchen bis zur 999. Wo kann es fehlen?"), { e: ["26 Plättchen: " + LIST([998, 989, 899]), "25 Plättchen: " + LIST([997, 988, 979, 898, 889, 799])], small: true, lab: "26 und 25" }] },
    { lv: 3, txt: "Vergleiche mit Seite 2. Fülle die Tabelle.", tables: [{ head: ["Plättchen", "1", "2", "3", "24", "25", "26", "27"], ex: [], rows: [["Anzahl Zahlen", "3", "6", "10", "[10]", "[6]", "[3]", "[1]"]] }] },
    { lv: 3, txt: "Was entdeckst du? Erkläre, warum 2 Plättchen und 25 Plättchen gleich viele Zahlen ergeben.", cols: 1, items: [FT("Denke an die Lücken: Wie viele Plättchen fehlen bis zu 9 H, 9 Z, 9 E?"), N("Die Tabelle ist gespiegelt. Bei 25 Plättchen fehlen bis 999 genau 2 Plättchen. Die 2 fehlenden Plättchen kann man genauso verteilen wie 2 Plättchen in eine leere Tafel: 6 Möglichkeiten.", "Erkläre …")] },
    { lv: 3, txt: "Fuchs-Frage: Wie viele Zahlen brauchen genau 24 Plättchen?", cols: 1, items: [{ e: ["[10] Zahlen"] }, N("3 Plättchen fehlen – mit 3 Plättchen kann man 10 Zahlen legen.", "Begründe, ohne alle aufzuschreiben …")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["Ole schiebt bei 253 ein Plättchen von Z nach E: [244]"], small: true }, { e: ["Auf Zehner gerundet 620: kleinste Zahl [615]"], small: true }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Zahlen in der Stellenwerttafel legen und verändern", "alle Lösungen systematisch finden", "Ziffernkarten geschickt einsetzen", "Zahlenrätsel lösen und selbst erfinden", "mich im Tausenderbuch und am Zahlenstrahl orientieren", "Entdeckungen erklären und begründen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  pl: { cols: 1, n: 1, gen: () => { const k = rnd(2, 3); const l = []; for (let h = k; h >= 0; h--) for (let z = k - h; z >= 0; z--) l.push(100 * h + 10 * z + (k - h - z)); return { e: [`${k} Plättchen: ${LIST(l)}`], small: true }; } },
  raet: { cols: 1, n: 1, gen: () => { const h = rnd(1, 9), z = rnd(0, 9), e = rnd(0, 9); return { html: `<div class="sbox">Meine Hunderterziffer ist ${h}, meine Zehnerziffer ist ${z}. Meine Ziffernsumme ist ${h + z + e}.</div>`, e: [`[${100 * h + 10 * z + e}]`] }; } },
  tb: { cols: 2, n: 2, gen: () => HTX(rnd(12, 98) * 10 + rnd(2, 8)) },
  zs: { cols: 1, n: 1, gen: () => ZS(0, 1000, [50 * rnd(1, 9), 50 * rnd(11, 19)], { step: 50, lab: [0, 500, 1000] }) },
  rund: { cols: 3, n: 3, gen: () => { const n = rnd(101, 989); return { e: [`${n} ≈ [${Math.round(n / 10) * 10}]`] }; } },
  qs: { cols: 3, n: 3, gen: () => { const n = rnd(100, 999); return { e: [`QS(${n}) = [${QS(n)}]`.replace("QS", "Ziffernsumme")] }; } },
};
