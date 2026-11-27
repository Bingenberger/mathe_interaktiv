/* Fuchsheft 8 (Klasse 2, Forderheft) · Größen und Sachsituationen
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft8_Groessen_und_Sachsituationen.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft08", nr: "8", klasse: 2, fuchs: "2", version: 1,
  title: "Größen und Sachsituationen",
  sub: "Geld, Zeit, Längen, Waagen, Diagramme und Schätzaufgaben",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Die Aufgaben verlangen weniger Rechenfertigkeit als das Erschließen von Sachsituationen: Was ist gefragt? Was brauche ich dazu? Gibt es mehrere Lösungen? Die Fermi-Aufgaben sind offen und sollten in Partnerarbeit mit anschließendem Vergleich der Annahmen bearbeitet werden."],
    ["Schwerpunkte", "Größenvorstellungen: Geld, Zeitspannen, Längen · Modellieren: fehlende und überflüssige Angaben, Fermi-Aufgaben · Daten: Diagramme lesen und darstellen · Probleme lösen: alle Möglichkeiten, Gleichgewichte (Waagen)."],
    ["S. 2–6", "50 ct mit 5/10/20 ct: 12 Möglichkeiten; 1 € mit 4 Münzen ist eindeutig. Kombinationen von Preisen. Überflüssige/fehlende Angaben. Zeitspannen über volle Stunden in Etappen (Lernuhr). Schneckenaufgabe: Falle „10 Tage“ ansprechen."],
    ["S. 7–10", "Gleichgewicht als Gleichheit, Ersetzen gleichwertiger Objekte (frühe Algebra). Strichliste ins Diagramm übertragen. Fermi: Annahmen treffen, begründen, vergleichen. Wochenrhythmus (Vorform Rest); fünf Sonntage nur in Monaten mit 29–31 Tagen."],
    ["Interaktive Umsetzung", "Wo es mehrere Lösungen gibt, ist eine Reihenfolge vorgegeben (z. B. nach der Anzahl der 20-ct-Münzen). Wochentage werden als Wort eingetippt. Fermi-Aufgaben, eigene Rechengeschichten und Fragen bleiben offen: Kinder schreiben ins freie Feld und vergleichen mit der Fuchs-Idee (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const TXT = s => `<div class="sbox">${s}</div>`;
const LADEN = '<table class="tabw"><tr><th>⚽ Ball</th><th>📕 Buch</th><th>🧩 Puzzle</th><th>🎨 Malkasten</th><th>🎲 Spiel</th></tr><tr><td>12 €</td><td>9 €</td><td>15 €</td><td>7 €</td><td>24 €</td></tr></table>';
const WAAGE = (l, r) => `<div style="display:inline-flex;align-items:center;gap:8px;font-size:22px;border:2px solid #8a6d4d;border-radius:10px;padding:4px 12px;margin:3px;background:#fff8ee"><b>${l}</b> <span style="font-size:18px">⚖️</span> <b>${r}</b></div>`;
const SAEULE = (data, max = 8) => { const W = 55 * data.length + 40, y = v => 140 - v * 120 / max;
  let s = `<svg viewBox="0 0 ${W} 170" width="${W * 1.4}" style="max-width:100%">`;
  for (let v = 0; v <= max; v += 2) s += `<line x1="30" x2="${W - 5}" y1="${y(v)}" y2="${y(v)}" stroke="#ddd"/><text x="24" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`;
  data.forEach(([n, v], i) => { const x = 40 + i * 55; s += `<rect x="${x}" y="${y(v)}" width="30" height="${140 - y(v)}" fill="#e8762c" stroke="#a4511a"/><text x="${x + 15}" y="156" text-anchor="middle" font-size="11">${n}</text>`; });
  return s + `<line x1="30" x2="${W - 5}" y1="140" y2="140" stroke="#333"/></svg>`; };
const TALLY = n => "<s>||||</s> ".repeat(Math.floor(n / 5)) + "|".repeat(n % 5);
const BAR = (name, n) => ({ html: `<b style="min-width:110px;display:inline-block">${name}</b> <span style="font-family:monospace;font-size:18px;letter-spacing:1px">${TALLY(n)}</span>`, gmu: GMU(["1".repeat(n) + "0".repeat(10 - n)], 0, "r"), row: true, lab: `Balken ${name}` });
const COINS = [[0, 0, 10], [0, 1, 8], [0, 2, 6], [0, 3, 4], [0, 4, 2], [0, 5, 0], [1, 0, 6], [1, 1, 4], [1, 2, 2], [1, 3, 0], [2, 0, 2], [2, 1, 0]];

const PAGES = [
 /* S. 2 */
 { t: "Mit Münzen bezahlen",
   tasks: [
    { lv: 2, txt: "Bezahle genau 50 ct nur mit 10-ct- und 20-ct-Münzen. Finde alle Möglichkeiten.", tables: [{ head: ["20 ct", "10 ct"], ex: [], rows: [["2", "[1]"], ["1", "[3]"], ["0", "[5]"]] }] },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Es gibt [3] Möglichkeiten."] }] },
    { lv: 3, txt: "Jetzt darfst du auch 5-ct-Münzen nehmen. Wie viele Möglichkeiten gibt es für 50 ct?", cols: 1, items: [FT("Ordne nach der Anzahl der 20-ct-Münzen: zuerst keine, dann eine, dann zwei.")] },
    { lv: 3, txt: "", tables: [{ head: ["20 ct", "10 ct", "5 ct"], ex: [], rows: COINS.map(([a, b, c]) => [String(a), String(b), `[${c}]`]) }] },
    { lv: 3, txt: "", cols: 1, items: [{ e: ["Es gibt [12] Möglichkeiten."] }] },
    { lv: 3, txt: "Bezahle 1 € mit genau 4 Münzen. Gibt es mehr als eine Möglichkeit?", cols: 1, items: [{ e: ["[50] ct + [20] ct + [20] ct + [10] ct (große Münzen zuerst)"], choice: { q: "Mehr als eine Möglichkeit?", opts: ["Ja", "Nein"], ok: 1 }, small: true, lab: "1 € mit 4 Münzen" }, N("Ohne 50 ct schafft man mit 4 Münzen höchstens 80 ct. Mit zwei 50ern bleiben zwei Münzen für 0 ct.", "Begründe …")] },
    { lv: 3, txt: "Bezahle 88 ct mit möglichst wenigen Münzen.", cols: 1, items: [{ e: ["[50] + [20] + [10] + [5] + [2] + [1]   Das sind [6] Münzen."], small: true }] },
   ] },
 /* S. 3 */
 { t: "Einkaufen",
   tip: { l: ["Im Spielzeugladen"], eq: LADEN },
   tasks: [
    { lv: 2, txt: "Lea hat 30 €. Sie kauft zwei verschiedene Dinge. Wie viel kostet das, wie viel Geld bleibt übrig?", tables: [{ head: ["Das kauft Lea", "Preis", "übrig"], ex: [], rows: [["Ball + Buch", "[21] €", "[9] €"], ["Ball + Puzzle", "[27] €", "[3] €"], ["Ball + Malkasten", "[19] €", "[11] €"], ["Buch + Puzzle", "[24] €", "[6] €"], ["Buch + Malkasten", "[16] €", "[14] €"], ["Puzzle + Malkasten", "[22] €", "[8] €"]] }] },
    { lv: 3, txt: "Tom möchte genau 31 € ausgeben. Welche Einkäufe passen?", cols: 2, items: [["Spiel + Malkasten", 1], ["Ball + Puzzle", 0], ["Buch + Puzzle + Malkasten", 1], ["Ball + Buch + Malkasten", 0]].map(([t, j]) => ({ e: [t], choice: { q: "", opts: ["31 €", "nicht 31 €"], ok: j ? 0 : 1 }, small: true, lab: t })) },
    { lv: 3, txt: "Kann man mit 25 € drei verschiedene Dinge kaufen?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 }, e: ["Die drei billigsten kosten schon 7 € + 9 € + 12 € = [28] €."], small: true, lab: "25 €" }] },
    { lv: 3, txt: "Welche zwei Dinge sind zusammen am teuersten, wenn man nur 30 € hat?", cols: 1, items: [{ choice: { q: "", opts: ["Ball + Puzzle", "Spiel + Malkasten", "Buch + Puzzle"], ok: 0 }, e: ["für [27] €"], small: true, lab: "am teuersten" }, N("Das Spiel geht mit nichts zusammen: schon 24 € + 7 € = 31 €.", "Warum nicht das Spiel?")] },
    { lv: 3, txt: "Lea kauft Ball und Buch und bezahlt mit 30 €. Sie bekommt 9 € zurück. Mit welchen Münzen und Scheinen geht das mit möglichst wenigen Stücken?", cols: 1, items: [{ e: ["[5] € + [2] € + [2] €   Das sind [3] Stücke."], small: true }] },
   ] },
 /* S. 4 */
 { t: "Sachaufgaben untersuchen",
   tasks: [
    { lv: 2, txt: "Was brauchst du nicht? Rechne dann.", cols: 1, items: [{ html: TXT("Im Bus sitzen 23 Kinder und 2 Lehrerinnen. Der Bus ist 12 m lang. An der Haltestelle steigen 8 Kinder aus. Wie viele Kinder sind jetzt im Bus?"), choice: { q: "Überflüssig ist:", opts: ["23 Kinder und 8 Kinder", "2 Lehrerinnen und 12 m", "8 Kinder und 12 m"], ok: 1 }, e: ["Rechnung: [23] − [8] = [15]", "Antwort: [15] Kinder"], small: true, lab: "Bus" }] },
    { lv: 3, txt: "Kann man diese Frage beantworten?", cols: 1, items: [{ html: TXT("Mia kauft 3 Hefte. Sie bezahlt mit einem 10-€-Schein. Wie viel Geld bekommt sie zurück?"), choice: { q: "", opts: ["Ja", "Nein, man weiß nicht, was ein Heft kostet.", "Nein, man weiß nicht, wie alt Mia ist."], ok: 1 }, lab: "Mia" }] },
    { lv: 3, txt: "Auf dem Schulhof spielen 35 Kinder. 12 Kinder spielen Fußball. Welche Frage passt zur Rechnung?", cols: 1, items: [{ e: ["35 − 12"], choice: { q: "", opts: ["Wie viele Kinder spielen nicht Fußball?", "Es kommen 12 Kinder dazu. Wie viele sind es jetzt?"], ok: 0 }, small: true, lab: "35 − 12" }, { e: ["35 + 12"], choice: { q: "", opts: ["Wie viele Kinder spielen nicht Fußball?", "Es kommen 12 Kinder dazu. Wie viele sind es jetzt?"], ok: 1 }, small: true, lab: "35 + 12" }] },
    { lv: 3, txt: "Erfinde eine Rechengeschichte zu 4 · 6. Sie soll eine überflüssige Angabe enthalten.", cols: 1, items: [N("Zum Beispiel: In 4 Kisten liegen je 6 Äpfel. Die Kisten sind braun. Wie viele Äpfel sind es?", "Meine Geschichte: …")] },
   ] },
 /* S. 5 */
 { t: "Uhrzeit und Zeitspannen",
   tasks: [
    { lv: 2, txt: "Wie viel Zeit vergeht von der ersten bis zur zweiten Uhr?", cols: 1, items: [{ multi: [{ uhr: UHR(2, 15) }, { uhr: UHR(3, 0) }], ops: ["→"], e: ["[45] min"], lab: "2:15 bis 3:00" }, { multi: [{ uhr: UHR(10, 45) }, { uhr: UHR(12, 0) }], ops: ["→"], e: ["[1] h [15] min"], lab: "10:45 bis 12:00" }] },
    { lv: 3, txt: "Der Film beginnt um 15:45 Uhr und dauert 1 Stunde und 30 Minuten. Wann ist er zu Ende? Stelle die Uhr ein.", cols: 1, items: [{ uhr: UHRL(5, 15, "beide"), e: ["Der Film endet um [17]:[15] Uhr."], lab: "Film-Ende" }] },
    { lv: 3, txt: "Uhrzeit-Rätsel: Welche Uhrzeit ist gemeint? (Es ist Nachmittag.)", cols: 1, items: [{ e: ["Der kleine Zeiger steht zwischen 3 und 4. Der große Zeiger zeigt auf die 9: [15]:[45] Uhr"], small: true }, { e: ["In einer halben Stunde ist es 17 Uhr: [16]:[30] Uhr"], small: true }, { e: ["Vor einer Viertelstunde war es 14:50 Uhr: [15]:[05] Uhr"], small: true }] },
    { lv: 3, txt: "Jonas schläft von 20:00 Uhr bis 6:45 Uhr. Wie lange schläft er?", cols: 1, items: [{ e: ["[10] h [45] min"], small: true }, N("Bis 24 Uhr sind es 4 Stunden, dann bis 6 Uhr 6 Stunden, dann noch 45 Minuten.", "Erkläre, wie du gerechnet hast …")] },
    { lv: 3, txt: "Omas Küchenuhr geht jeden Tag 5 Minuten nach. Am Montagmorgen wird sie richtig gestellt. An welchem Tag ist sie eine halbe Stunde hinterher?", cols: 1, items: [{ e: ["am [Sonntag]"] }] },
   ] },
 /* S. 6 */
 { t: "Längen",
   tip: { l: ["1 m = 100 cm"] },
   tasks: [
    { lv: 2, txt: "Ergänze.", cols: 2, items: [{ e: ["1 m 20 cm = [120] cm"] }, { e: ["85 cm + [15] cm = 1 m"] }, { e: ["150 cm = [1] m [50] cm"] }, { e: ["1 m − 37 cm = [63] cm"] }] },
    { lv: 3, txt: "Anna ist größer als Ben. Cem ist kleiner als Ben. Dana ist größer als Anna. Ordne die Kinder.", cols: 1, items: [FT("Zeichne für jedes Kind einen Strich, der so lang ist wie das Kind."), { e: ["größtes Kind: [Dana] > [Anna] > [Ben] > [Cem]"], small: true, lab: "Kinder ordnen" }] },
    { lv: 3, txt: "Ein Seil ist 1 m lang. Max schneidet es in drei Stücke. Ein Stück ist 50 cm lang, die anderen beiden sind gleich lang. Wie lang sind sie?", cols: 1, items: [{ e: ["Jedes ist [25] cm lang."] }] },
    { lv: 3, txt: "Eine Schnecke will eine 10 m hohe Mauer hinauf. Am Tag kriecht sie 3 m nach oben, in der Nacht rutscht sie 2 m hinunter. Nach wie vielen Tagen ist sie oben?", cols: 1, items: [FT("Zeichne die Mauer und die Schnecke Tag für Tag."), { e: ["Am [8]. Tag ist sie oben."] }, N("Jeden ganzen Tag kommt sie 1 m höher. Nach 7 Tagen und Nächten ist sie bei 7 m. Am 8. Tag kriecht sie 3 m und ist oben, bevor sie rutscht.", "Wie hast du überlegt?")] },
   ] },
 /* S. 7 */
 { t: "Waagen-Rätsel",
   tip: { l: ["Die Waagen sind im Gleichgewicht: Links ist es genauso schwer wie rechts."], r: ["🍉 Melone · 🍎 Apfel · 🟣 Pflaume"] },
   tasks: [
    { lv: 2, txt: "Wie viele Pflaumen wiegt eine Melone?", cols: 1, items: [{ html: WAAGE("🍉", "🍎🍎🍎") + WAAGE("🍎", "🟣🟣"), e: ["Eine Melone wiegt so viel wie [6] Pflaumen."], small: true, lab: "Melone" }] },
    { lv: 3, txt: "Wie schwer ist ein ▲?", cols: 1, items: [{ html: WAAGE("● ●", "10 g") + WAAGE("● ▲", "9 g"), e: ["● = [5] g   ▲ = [4] g"], small: true, lab: "Dreieck" }] },
    { lv: 3, txt: "Finde heraus, wie schwer ■ ist.", cols: 1, items: [{ html: WAAGE("▲ ▲ ▲", "12 kg") + WAAGE("■", "▲ ▲"), e: ["▲ = [4] kg   ■ = [8] kg"], small: true, lab: "Quadrat" }] },
    { lv: 3, txt: "Es gilt ● = 5 g und ▲ = 4 g. Eine Waage ist falsch gezeichnet. Welche?", cols: 1, items: [{ html: WAAGE("● ● ▲", "14 g") + WAAGE("▲ ▲ ▲", "● ●") + WAAGE("● ▲ ▲", "13 g"), choice: { q: "Falsch ist", opts: ["die linke Waage", "die mittlere Waage", "die rechte Waage"], ok: 1 }, small: true, lab: "falsche Waage" }] },
   ] },
 /* S. 8 */
 { t: "Daten und Diagramme",
   tasks: [
    { lv: 2, txt: "Die Klasse 2b hat nach ihren Lieblingstieren gefragt. Beantworte die Fragen.", cols: 1, items: [{ html: SAEULE([["Hund", 7], ["Katze", 5], ["Pferd", 4], ["Hase", 3], ["Fisch", 1]]), e: ["Wie viele Kinder wurden gefragt? [20]", "Wie viele Kinder mögen Hunde mehr als Hasen? [4]"], small: true, lab: "Lieblingstiere" }, { choice: { q: "Welche zwei Tiere zusammen sind so beliebt wie der Hund?", opts: ["Pferd + Hase", "Katze + Fisch", "Katze + Hase"], ok: 0 } }, { choice: { q: "3 Kinder wechseln vom Hund zur Katze. Welches Tier ist jetzt vorne?", opts: ["Hund", "Katze", "Pferd"], ok: 1 } }] },
    { lv: 3, txt: "Ben: „Mehr als die Hälfte der Klasse mag Hunde oder Katzen.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja", "Nein"], ok: 0 }, e: ["Hund und Katze: [12] Kinder. Die Hälfte von 20 ist [10]."], small: true, lab: "Ben" }] },
    { lv: 3, txt: "In der Pause spielen Kinder. Male die Balken nach der Strichliste.", cols: 1, items: [BAR("Fangen", 6), BAR("Fußball", 8), BAR("Seilspringen", 3), BAR("Verstecken", 5)] },
    { lv: 3, txt: "Schreibe eine Frage, die man mit dem Diagramm beantworten kann.", cols: 1, items: [N("Zum Beispiel: Wie viele Kinder spielen mehr Fußball als Seilspringen? (5)", "Meine Frage: …")] },
   ] },
 /* S. 9 */
 { t: "Schätzen und Überschlagen",
   tip: { l: ["Bei diesen Aufgaben gibt es keine genaue Lösung. Wichtig ist, wie du vorgehst.", "Vergleiche danach mit einem anderen Kind."] },
   tasks: [
    { lv: 3, txt: "Wie viele Kinder können auf allen Turnbänken in eurer Turnhalle nebeneinander sitzen?", cols: 1, items: [N("So kann man vorgehen: In der Halle stehen 6 Bänke. Eine Bank ist etwa 3 m lang, ein Kind braucht etwa 30 cm. Auf 1 m passen 3 Kinder, auf eine Bank etwa 10. 6 · 10 = 60 Kinder.", "Das weiß ich / das messe ich … Das schätze ich … So rechne ich …")] },
    { lv: 3, txt: "Wie viele Schritte brauchst du von deinem Platz bis zur Turnhalle? Schätze zuerst, dann überlege und zähle nach.", cols: 1, items: [N("Zum Beispiel: Bis zur Tür sind es 10 Schritte. Der Flur ist etwa 5-mal so lang: 10 + 50 + …", "Geschätzt: …   Gezählt: …")] },
    { lv: 3, txt: "Vergleicht eure Ergebnisse. Warum habt ihr verschiedene Zahlen?", cols: 1, items: [N("Wir haben verschieden geschätzt (Länge der Bank, Breite eines Kindes). Genauer wird es, wenn man misst.", "Warum? Wessen Ergebnis ist am genauesten?")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Kalender",
   tasks: [
    { lv: 2, txt: "Heute ist Montag. Welcher Wochentag ist …", cols: 2, items: [FT("Nach 7 Tagen ist wieder derselbe Wochentag."), ...[[7, "Montag"], [14, "Montag"], [10, "Donnerstag"], [20, "Sonntag"]].map(([n, w]) => ({ e: [`in ${n} Tagen? [${w}]`], small: true }))] },
    { lv: 3, txt: "Lena hat am 3. Mai Geburtstag. Das ist ein Freitag. (Der Mai hat 31 Tage.)", cols: 1, items: [{ e: ["24. Mai: [Freitag]", "1. Juni: [Samstag]"], small: true, lab: "Mai" }] },
    { lv: 3, txt: "Wie viele Wochen und Tage sind 100 Tage?", cols: 1, items: [{ e: ["[14] Wochen und [2] Tage", "Heute ist Montag. In 100 Tagen ist [Mittwoch].", "Vor 10 Tagen war [Freitag]."], small: true, lab: "100 Tage" }] },
    { lv: 3, txt: "Kann ein Monat fünf Sonntage haben? Kann ein Monat sechs Sonntage haben?", cols: 1, items: [{ choice: { q: "Fünf Sonntage:", opts: ["geht", "geht nicht"], ok: 0 } }, { choice: { q: "Sechs Sonntage:", opts: ["geht", "geht nicht"], ok: 1 } }, N("Fünf ja, zum Beispiel wenn der 1. ein Sonntag ist: 1., 8., 15., 22., 29. Sechs nicht: Dafür bräuchte man mindestens 36 Tage.", "Begründe …")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["2 m 5 cm = [205] cm"] }, { e: ["von 7:40 bis 8:15: [35] min"] }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich finde alle Möglichkeiten, einen Betrag zu bezahlen.", "Ich erkenne, welche Angaben ich brauche und welche nicht.", "Ich rechne mit Uhrzeiten und Zeitspannen.", "Ich rechne mit Metern und Zentimetern und löse Längenrätsel.", "Ich lese Diagramme und zeichne selbst eins.", "Ich kann bei Schätzaufgaben erklären, wie ich vorgegangen bin."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
