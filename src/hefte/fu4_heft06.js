/* Fuchsheft 6 (Klasse 4, Forderheft) · Größen und Sachrechnen
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_6_Groessen-Profis.pdf (+ _Loesungen). Seite i = Papierseite i+2. */
const HEFT = {
  id: "fu4heft06", nr: "6", klasse: 4, fuchs: "4", version: 1,
  title: "Größen und Sachrechnen",
  sub: "Maßstab, Längen, Zeit, Gewichte und Waagen, Umfüllen, Je mehr – desto, Sachaufgaben, Angebote, Fermi-Aufgaben, Verdoppeln",
  tool: ["stt", "uhr"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Größen und Messen; Zahlen und Operationen in Sachsituationen; Muster und funktionaler Zusammenhang (Proportionalität)."],
    ["Didaktischer Kern", "Größenvorstellungen und Umrechnungen werden in komplexen Sachsituationen genutzt. Schwerpunkt ist das Modellieren: Angaben bewerten, Annahmen treffen, Proportionalität prüfen, Ergebnisse deuten."],
    ["S. 2–6", "Maßstab als Verhältnis; Fehlvorstellung „größere Zahl = genauer“. Umrechnen in eine gemeinsame Einheit; Schnecke 200 h. Zeitspannen über Mitternacht; Wochentag mit Rest. Waage als Gleichungssystem; Bachet'sches Wägeproblem mit 1, 3, 9 kg. Umfüllproblem, Lösungsweg nicht eindeutig."],
    ["S. 7–11", "Proportionale und nicht proportionale Zusammenhänge unterscheiden. Überflüssige/fehlende Angaben; Fragen selbst entwickeln. Lineare Tarife mit/ohne Grundpreis, Schnittpunkt bei 150 km. Fermi-Aufgaben: bewertet wird die Plausibilität. Exponentielles Wachstum, 2¹⁰ = 1 024 ≈ 1 000."],
    ["Interaktive Umsetzung", "Größen werden in Teilfelder (km | m, h | min, € mit Komma) eingetragen. Ordnen per Antippen. Fermi-Aufgaben, Begründungen und eigene Sachaufgaben ins freie Feld mit Beispiel-Lösung zum Vergleich (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const JN = (ok, q = "") => ({ choice: { q, opts: ["ja", "nein"], ok: ok ? 0 : 1 } });

const PAGES = [
 /* S. 2 */
 { t: "Maßstab",
   tip: { l: ["Pläne und Karten verkleinern die Wirklichkeit.", "Der Maßstab verrät, wie stark."] },
   tasks: [
    { lv: 2, txt: "Schulhof-Plan im Maßstab 1 : 1 000: 1 cm auf dem Plan sind 1 000 cm in Wirklichkeit.", cols: 1, items: [FT("1 000 cm sind 10 m.")] },
    { lv: 2, txt: "", tables: [{ head: ["auf dem Plan", "in Wirklichkeit"], ex: [], rows: [["1 cm", "10 m"], ["6 cm", "[60] m"], ["4 cm 5 mm", "[45] m"], ["12 cm", "[120] m"], ["2 mm", "[2] m"]] }] },
    { lv: 2, txt: "Wanderkarte 1 : 50 000: Ein Weg ist auf der Karte 9 cm lang.", cols: 1, items: [{ e: ["wirklich: [4] km [500] m"] }] },
    { lv: 2, txt: "Ein Klassenzimmer (9 m lang, 7 m breit) im Maßstab 1 : 100.", cols: 1, items: [{ e: ["Zeichnung: [9] cm lang, [7] cm breit"] }] },
    { lv: 3, txt: "Ein Modellauto ist 10 cm lang, das echte Auto 4 m 30 cm.", cols: 1, items: [{ e: ["Maßstab 1 : [43]"] }, N("4 m 30 cm = 430 cm. 430 cm : 10 cm = 43. Das echte Auto ist 43-mal so lang.", "Begründe …")] },
    { lv: 3, txt: "Mia: „Bei 1 : 100 000 ist die Karte genauer als bei 1 : 25 000.“", cols: 1, items: [JN(false, "Stimmt das?"), N("Bei 1 : 25 000 ist 1 cm nur 250 m, bei 1 : 100 000 schon 1 km. Mit 1 : 25 000 sieht man mehr Einzelheiten.", "Begründe …")] },
   ] },
 /* S. 3 */
 { t: "Längen",
   tasks: [
    { lv: 2, txt: "Ordne der Größe nach. Beginne mit der kürzesten Länge.", cols: 1, items: [FT("Wandle alle Längen in Meter um."), { ord: ORD(["3 km 5 m", "3 040 000 mm", "3 km 50 m", "320 000 cm", "3 500 m"], 0, 5), lab: "Längen ordnen" }] },
    { lv: 2, txt: "Wie viele Millimeter sind 1 km?", cols: 1, items: [{ e: ["1 000 · 100 · 10 = [1000000] mm"] }] },
    { lv: 2, txt: "Fehler gesucht! Stimmt die Umrechnung? Wenn nicht: Verbessere.", cols: 1, items: [{ e: ["4 km 7 m = 4 700 m"], choice: { q: "", opts: ["richtig", "falsch"], ok: 1 }, small: true, lab: "4 km 7 m" }, { e: ["richtig: 4 km 7 m = [4007] m"] }, { e: ["2 m 5 cm = 205 cm"], choice: { q: "", opts: ["richtig", "falsch"], ok: 0 }, small: true, lab: "2 m 5 cm" }, { e: ["12 500 m = 12 km 5 m"], choice: { q: "", opts: ["richtig", "falsch"], ok: 1 }, small: true, lab: "12500 m" }, { e: ["richtig: 12 500 m = [12] km [500] m"] }, { e: ["60 mm = 60 cm"], choice: { q: "", opts: ["richtig", "falsch"], ok: 1 }, small: true, lab: "60 mm" }, { e: ["richtig: 60 mm = [6] cm"] }] },
    { lv: 2, txt: "Ein Schritt ist etwa 50 cm lang.", cols: 2, items: [{ e: ["1 km: [2000] Schritte"] }, { e: ["42 km: [84000] Schritte"] }] },
    { lv: 3, txt: "Eine Schnecke kriecht in einer Stunde 5 m. Wie lange braucht sie ohne Pause für 1 km?", cols: 1, items: [FT("Wie viele 5-m-Stücke passen in 1 000 m?"), { e: ["[200] Stunden", "= [8] Tage [8] Stunden"] }] },
    { lv: 3, txt: "Eine Schnur von 1 km wird in Stücke zu je 25 cm geschnitten.", cols: 1, items: [{ e: ["[4000] Stücke", "[3999] Schnitte"] }, N("Beim letzten Stück muss man nicht mehr schneiden: immer ein Schnitt weniger als Stücke.", "Warum nicht gleich viele?")] },
   ] },
 /* S. 4 */
 { t: "Zeit",
   tasks: [
    { lv: 2, txt: "Ein Nachtzug fährt um 22:47 Uhr ab. Die Fahrt dauert 5 h 38 min.", cols: 1, items: [FT("Rechne bis zur nächsten vollen Stunde und dann über Mitternacht."), { e: ["Ankunft: [4]:[25] Uhr"] }] },
    { lv: 2, txt: "Wie lange dauert es?", cols: 1, items: [{ e: ["7:45 bis 13:10 Uhr:", "[5] h [25] min"] }, { e: ["19:30 bis 6:15 Uhr:", "[10] h [45] min"] }, { e: ["Mo 8 Uhr bis Do 20 Uhr:", "[3] Tage [12] h"] }] },
    { lv: 3, txt: "Eine Million Sekunden.", cols: 1, items: [{ e: ["[16666] min und [40] s", "ungefähr [278] h"] }] },
    { lv: 3, txt: "Der 1. Januar 2027 ist ein Freitag. Welcher Wochentag ist der 1. März 2027? (Januar 31 Tage, Februar 28 Tage)", cols: 1, items: [FT("Nach 7 Tagen ist wieder derselbe Wochentag."), { e: ["[59] Tage später = 8 · 7 + [3]"], choice: { q: "", opts: ["Freitag", "Sonntag", "Montag", "Dienstag"], ok: 2 }, small: true, lab: "1. März" }] },
    { lv: 3, txt: "Lars ist am 4. 3. 2016 geboren. Kommt er bis zu seinem 10. Geburtstag auf über 5 000 Tage?", cols: 1, items: [{ e: ["10 Jahre mit 2 Schalttagen: [3652] Tage"] }, JN(false)] },
   ] },
 /* S. 5 */
 { t: "Gewichte und Waagen",
   tasks: [
    { lv: 2, txt: "Die Waagen sind im Gleichgewicht: 3 Äpfel + 1 Birne = 650 g und 1 Apfel + 1 Birne = 350 g.", cols: 1, items: [FT("Vergleiche die beiden Waagen. Was ist bei der ersten Waage mehr?"), { e: ["Apfel: [150] g", "Birne: [200] g"] }] },
    { lv: 2, txt: "Ordne. Beginne mit dem Leichtesten. (Zwei Angaben sind gleich schwer.)", cols: 1, items: [{ ord: ORD(["250 000 g", "2 t 5 kg", "2 t 50 kg", "2 500 kg"], 0, 4), lab: "Gewichte ordnen" }, { e: ["Gleich schwer wie 2 t 5 kg sind [2005000] g."] }] },
    { lv: 3, txt: "Ein Lastwagen darf höchstens 7 t 500 kg wiegen. Leer wiegt er 3 t 200 kg. Wie viele Säcke Zement zu je 25 kg darf er laden?", cols: 1, items: [{ e: ["[4300] kg : 25 kg = [172] Säcke"] }] },
    { lv: 3, txt: "Balkenwaage mit 1 kg, 3 kg und 9 kg. Du darfst Gewichte auf beide Seiten legen.", cols: 1, items: [FT("Liegt das 1-kg-Stück neben der Ware, wird es abgezogen."), { e: ["2 kg = 3 − [1]", "5 kg = 9 − 3 − [1]", "7 kg = 9 + 1 − [3]", "11 kg = 9 + 3 − [1]"] }, JN(true, "Gehen alle Gewichte von 1 kg bis 13 kg?")] },
   ] },
 /* S. 6 */
 { t: "Hohlmaße und Umfüllen",
   tasks: [
    { lv: 2, txt: "3-Liter-Kanne und 5-Liter-Kanne, ohne Markierungen. Wie bekommst du genau 4 Liter?", cols: 1, items: [FT("Fülle die große Kanne und gieße so viel in die kleine, wie hineinpasst. Was bleibt übrig?")] },
    { lv: 2, txt: "", tables: [{ head: ["Schritt", "3-l-Kanne", "5-l-Kanne"], ex: [], rows: [["Start", "0", "0"], ["1: 5-l füllen", "0", "5"], ["2: umfüllen", "3", "[2]"], ["3: 3-l ausgießen", "[0]", "2"], ["4: umfüllen", "[2]", "[0]"], ["5: 5-l füllen", "2", "[5]"], ["6: umfüllen", "3", "[4]"]] }] },
    { lv: 3, txt: "Kannst du auch genau 1 Liter abmessen?", cols: 1, items: [JN(true), N("3-l-Kanne zweimal in die 5-l-Kanne füllen. Beim zweiten Mal passen nur noch 2 l hinein, 1 l bleibt in der kleinen Kanne.", "Beschreibe …")] },
    { lv: 2, txt: "Rechne um.", cols: 2, items: [{ e: ["3 l 250 ml = [3250] ml"] }, { e: ["7 500 ml = [7] l [500] ml"] }, { e: ["1 000 000 ml = [1000] l"] }, { e: ["¼ l = [250] ml"] }] },
    { lv: 3, txt: "Ein Wasserhahn tropft 2 ml pro Minute. Wie viel Wasser geht in einem Jahr verloren?", cols: 1, items: [{ e: ["1 Tag = [1440] min → [2880] ml", "1 Jahr: ungefähr [1000] l"] }] },
    { lv: 3, txt: "4-l-Kanne und 9-l-Kanne: Wie misst du genau 1 l ab? Und genau 6 l?", cols: 1, items: [N("1 l: 9-l-Kanne füllen, zweimal die 4-l-Kanne daraus füllen und ausgießen → 1 l bleibt. 6 l: diesen 1 l in die leere 4-l-Kanne, 9-l-Kanne neu füllen, 4-l-Kanne auffüllen (3 l) → 6 l bleiben.", "So geht es …")] },
   ] },
 /* S. 7 */
 { t: "Je mehr, desto …?",
   tip: { l: ["Nicht immer gilt: doppelt so viel – doppelt so teuer.", "Prüfe genau!"] },
   tasks: [
    { lv: 2, txt: "Ergänze die Tabellen.", tables: [{ head: ["Hefte", "Preis"], ex: [], rows: [["1", "1,20 €"], ["3", "[3,60] €"], ["5", "[6,00] €"], ["8", "[9,60] €"], ["12", "[14,40] €"]] }, { head: ["Liter Benzin", "Strecke"], ex: [], rows: [["10", "125 km"], ["5", "[62] km [500] m"], ["40", "[500] km"], ["100", "[1250] km"]] }] },
    { lv: 3, txt: "Vorsicht, Falle! Darf man einfach so weiterrechnen?", cols: 1, items: [["3 T-Shirts trocknen in 2 h. Wie lange brauchen 6?", false], ["3 Brötchen kosten 1,50 €. Was kosten 6?", true], ["Ein Kind ist mit 8 Jahren 1,30 m groß. Wie groß mit 16?", false], ["4 Kinder brauchen für ein Puzzle 1 h. Wie lange 1 Kind?", false]].map(([s, ok], i) => ({ e: [s], ...JN(ok), small: true, lab: `Falle ${i + 1}` })) },
    { lv: 3, txt: "30 Musiker spielen eine Sinfonie in 40 Minuten. Wie lange brauchen 60 Musiker?", cols: 1, items: [{ e: ["[40] Minuten"] }, N("Die Musik wird nicht schneller, wenn mehr Leute mitspielen.", "Warum ist das ein Scherz?")] },
    { lv: 3, txt: "Rezept für 4 Personen: 300 g Mehl, 2 Eier, 500 ml Milch.", cols: 1, items: [FT("Rechne zuerst für 2 Personen oder für 1 Person.")] },
    { lv: 3, txt: "", tables: [{ head: ["Personen", "Mehl", "Eier", "Milch"], ex: [], rows: [["4", "300 g", "2", "500 ml"], ["10", "[750] g", "[5]", "[1250] ml"], ["6", "[450] g", "[3]", "[750] ml"], ["3", "[225] g", "1½ ?", "[375] ml"]] }] },
   ] },
 /* S. 8 */
 { t: "Sachaufgaben untersuchen",
   tasks: [
    { lv: 2, txt: "Die Klasse 4b fährt mit 26 Kindern und 3 Erwachsenen in den Kletterpark. Der Bus fährt um 8:15 Uhr ab und braucht 45 Minuten. Eintritt: Kinder 14 €, Erwachsene 19 €. Der Park hat 120 Bäume. Wie viel Eintritt bezahlt die Klasse?", cols: 1, items: [{ html: "<b>Tippe die Angaben an, die du nicht brauchst.</b>", bw: BW(["26 Kinder", "3 Erwachsene", "8:15 Uhr", "45 Minuten", "14 €", "19 €", "120 Bäume"].map(c => ({ html: `<b style="font-size:17px">${c}</b>` })), [2, 3, 6]), lab: "Nicht nötige Angaben" }, { e: ["26 · 14 € = [364] €", "3 · 19 € = [57] €", "zusammen: [421] €"] }] },
    { lv: 3, txt: "Familie Kaya fährt 840 km in den Urlaub und macht 2 Pausen. Wann kommen sie an?", cols: 1, items: [N("Es fehlen Abfahrtszeit, Geschwindigkeit (oder Fahrzeit) und die Länge der Pausen. z. B. Abfahrt 6 Uhr, 100 km pro Stunde, Pausen je 30 min …", "Was fehlt? Erfinde es und löse.")] },
    { lv: 3, txt: "Ein Kino hat 12 Reihen mit je 18 Plätzen. Eine Karte kostet 9 €. Am Samstag sind 187 Karten verkauft.", cols: 1, items: [{ e: ["Plätze im Kino: [216]", "frei geblieben: [29]", "fehlendes Geld bis ausverkauft: [261] €"] }, N("Nicht lösbar ist z. B.: Wie lange dauert der Film?", "Eine Frage, die man nicht beantworten kann …")] },
    { lv: 3, txt: "Schreibe selbst eine Sachaufgabe mit einer überflüssigen Angabe. Ein anderes Kind findet sie.", cols: 1, items: [N("", "Meine Sachaufgabe …")] },
   ] },
 /* S. 9 */
 { t: "Angebote vergleichen",
   tip: { l: ["Bus Blitz: 150 € Grundpreis und 2 € pro km.", "Bus Komfort: kein Grundpreis, 3 € pro km."] },
   tasks: [
    { lv: 2, txt: "Fülle die Tabelle (Preise in €).", tables: [{ head: ["Strecke", "Blitz", "Komfort"], ex: [], rows: [50, 100, 150, 200, 300].map(k => [`${k} km`, `[${150 + 2 * k}]`, `[${3 * k}]`]) }] },
    { lv: 3, txt: "Wann lohnt sich welches Angebot?", cols: 1, items: [{ e: ["Gleich teuer bei [150] km."], choice: { q: "Bei langen Strecken ist günstiger:", opts: ["Blitz", "Komfort"], ok: 0 }, small: true, lab: "Angebot" }, N("Bis 150 km ist Komfort günstiger. Ab dann ist Blitz günstiger, weil jeder km nur 2 € statt 3 € kostet.", "Begründe …")] },
    { lv: 3, txt: "Die Klasse hat 1 000 € für Bus und Eintritt (28 Kinder zu je 12 €). Wie weit darf der Ausflug höchstens gehen?", cols: 1, items: [{ e: ["Eintritt: [336] €, für den Bus: [664] €", "Blitz: höchstens [257] km", "Komfort: höchstens [221] km"] }] },
    { lv: 3, txt: "Bus Spar: 300 € Grundpreis und 1 € pro km.", cols: 1, items: [FT("Rechne Bus Spar für die Strecken aus der Tabelle."), { e: ["Bei 150 km kosten alle drei [450] €."] }, N("Darüber ist Spar am günstigsten, weil er pro km am wenigsten kostet.", "Ab wann ist Spar am günstigsten?")] },
   ] },
 /* S. 10 */
 { t: "Fermi-Aufgaben",
   tip: { l: ["Niemand kennt die genaue Antwort.", "Schätze klug und schreibe deinen Weg auf."] },
   tasks: [
    { lv: 3, txt: "Wie viele Liter Wasser trinken alle Kinder deiner Schule in einem Schuljahr in der Schule?", cols: 1, items: [FT("Was musst du wissen? Schreibe zuerst deine Annahmen auf."), N("z. B. 250 Kinder · ½ l pro Tag = 125 l pro Tag; 190 Schultage → etwa 24 000 l.", "Meine Annahmen und mein Weg …")] },
    { lv: 3, txt: "Herzschläge: 80 Schläge pro Minute.", cols: 1, items: [{ e: ["an einem Tag: [115200]"] }, JN(false, "Schon eine Million in einer Woche?")] },
    { lv: 3, txt: "Vergleiche mit einem anderen Kind. Warum sind die Ergebnisse verschieden?", cols: 1, items: [N("Unterschiedliche Annahmen (Anzahl Kinder, Menge pro Tag, Puls) führen zu unterschiedlichen, aber sinnvollen Ergebnissen.", "Weil …")] },
    { lv: 3, txt: "Wie viele Schritte gehst du an einem Tag? Wann hast du eine Million erreicht?", cols: 1, items: [N("z. B. 8 000 Schritte pro Tag → 1 000 000 : 8 000 = 125 Tage, also nach etwa 4 Monaten.", "Mein Weg …")] },
   ] },
 /* S. 11 */
 { t: "Forscherseite: Falten bis zum Himmel",
   tip: { l: ["Ein Blatt wird immer wieder in der Mitte gefaltet.", "Etwa 100 Blatt sind 1 cm dick."] },
   tasks: [
    { lv: 2, txt: "Fülle die Tabelle.", cols: 1, items: [FT("Bei jeder Faltung verdoppelt sich die Anzahl der Lagen.")] },
    { lv: 2, txt: "", tables: [{ head: ["Faltungen", "Lagen"], ex: [], rows: [[0, 1], [1, 2], [2, 4], [3, 8], [4, 16], [5, 32], [10, 1024], [20, 1048576]].map(([f, n], i) => [String(f), i < 2 ? String(n) : `[${n}]`]) }] },
    { lv: 3, txt: "Wie dick ist der Stapel ungefähr?", cols: 1, items: [{ e: ["10 Faltungen: etwa [10] cm", "20 Faltungen: etwa [100] m"] }] },
    { lv: 3, txt: "Wie oft kannst du ein Blatt wirklich falten? Warum geht es nicht beliebig oft?", cols: 1, items: [N("Meist 6- oder 7-mal. Der Stapel wird zu dick und gleichzeitig immer kleiner.", "Ich habe herausgefunden …")] },
    { lv: 3, txt: "Fuchs-Frage: Nach wie vielen Faltungen wäre der Stapel höher als der Kölner Dom (157 m)?", cols: 1, items: [{ e: ["nach [21] Faltungen"] }] },
    { lv: 3, txt: "Reiskörner auf dem Spielbrett: 1, 2, 4, … Auf welchem Feld liegen zum ersten Mal mehr als eine Million Körner?", cols: 1, items: [{ e: ["Feld [21]"] }] },
   ] },
 /* S. 12 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 1, items: [{ e: ["Maßstab 1 : 1 000: 3 cm sind [30] m."] }, { e: ["21:50 Uhr bis 1:20 Uhr: [3] h [30] min"] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["mit dem Maßstab rechnen", "Längen, Gewichte und Hohlmaße umrechnen und vergleichen", "Zeitspannen bestimmen, auch über Mitternacht", "Waage-Rätsel und Umfüllaufgaben lösen", "erkennen, wann man proportional rechnen darf", "Sachaufgaben prüfen und eigene Fragen stellen", "Fermi-Aufgaben lösen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
