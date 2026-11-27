/* Fuchsheft 8 (Klasse 3, Forderheft) · Größen und Sachsituationen
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft8_Groessen_und_Sachsituationen.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft08", nr: "8", klasse: 3, fuchs: "3", version: 1,
  title: "Größen und Sachsituationen",
  sub: "Geld, Zeit, Längen, Gewichte und knifflige Sachaufgaben",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Gute Mathe-Füchse lesen genau und fragen sich: Was weiß ich? Was will ich wissen? Was brauche ich dafür?",
  notes: [
    ["Leitideen", "Größen und Messen; Daten und Zufall; Modellieren (Sachsituationen mathematisieren, Fermi-Aufgaben)."],
    ["S. 2–5", "Überflüssige/fehlende Angaben; Kapitänsaufgabe als Anlass, sinnloses Rechnen zu reflektieren. Kommaschreibweise bei Geld; Angebote kritisch prüfen (3 Bleistifte teurer!). Zeitspannen über die volle Stunde; typischer Fehler: Zeit dezimal rechnen. Zaunpfahlproblem (n + 1), Schneckenaufgabe (Tag 8)."],
    ["S. 6–10", "Waagen als Vorstufe zum Gleichungsdenken. Säulendiagramm selbst zeichnen; Grenzen der Information. Fermi-Aufgaben: Bewertung über Plausibilität und Begründung. Terme ↔ Situationen. Klassenfest: Planungsproblem mit Packungsgrößen (Aufrunden!), viele Pläne sind richtig."],
    ["Interaktive Umsetzung", "Geldbeträge werden mit Komma eingetippt (z. B. 4,70), Uhrzeiten in zwei Kästchen. Wo mehrere Lösungen möglich sind, wird eine passende ausgewählt oder ein Teil ist vorgegeben. Fermi-Aufgaben, eigene Fragen und Rechengeschichten schreiben die Kinder ins freie Feld und vergleichen mit der Fuchs-Idee (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const TXT = s => `<div class="sbox">${s}</div>`;
const LADEN = '<table class="tabw"><tr><th>Ware</th><th>Preis</th></tr><tr><td>Heft</td><td>1,20 €</td></tr><tr><td>Bleistift</td><td>0,80 €</td></tr><tr><td>Radiergummi</td><td>0,60 €</td></tr><tr><td>Lineal</td><td>1,50 €</td></tr><tr><td>Malkasten</td><td>6,40 €</td></tr></table>';
const FAHR = '<table class="tabw"><tr><th>Schule ab</th><td>7:12</td><td>7:42</td><td>8:12</td><td>8:42</td></tr><tr><th>Bahnhof an</th><td>7:38</td><td>8:08</td><td>8:38</td><td>9:08</td></tr></table>';
const FEST = '<table class="tabw"><tr><th>Einkaufsliste</th><th>Preis</th></tr><tr><td>Saft (1 Liter, reicht für 4 Becher)</td><td>1,50 €</td></tr><tr><td>Becher (10 Stück)</td><td>1,20 €</td></tr><tr><td>Brezel (1 Stück)</td><td>0,60 €</td></tr><tr><td>Würstchen (6 Stück)</td><td>3,00 €</td></tr><tr><td>Luftballons (20 Stück)</td><td>2,50 €</td></tr><tr><td>Preis für ein Spiel (1 Stück)</td><td>1,00 €</td></tr></table>';
const WAAGE = (l, r) => `<div style="display:inline-flex;align-items:center;gap:8px;font-size:22px;border:2px solid #8a6d4d;border-radius:10px;padding:4px 12px;margin:3px;background:#fff8ee"><b>${l}</b> <span style="font-size:18px">⚖️</span> <b>${r}</b></div>`;
const BAR = (name, km) => ({ html: `<b style="min-width:40px;display:inline-block">${name}</b> <small>${km} km</small>`, gmu: GMU(["1".repeat(km / 5) + "0".repeat(14 - km / 5)], 0, "r"), row: true, lab: `Balken ${name}` });

const PAGES = [
 /* S. 2 */
 { t: "Sachaufgaben untersuchen",
   tip: { l: ["Gute Mathe-Füchse lesen genau und fragen sich:", "Was weiß ich? Was will ich wissen? Was brauche ich dafür?"] },
   tasks: [
    { lv: 2, txt: "Lies genau. Was brauchst du zum Rechnen nicht? Rechne dann.", cols: 1, items: [{ html: TXT("Die Klasse 3a macht einen Ausflug in den Zoo. Es fahren 24 Kinder und 3 Erwachsene mit. Der Bus fährt um 8:30 Uhr ab. Der Eintritt kostet für Kinder 6 € und für Erwachsene 11 €. Im Zoo gibt es 450 Tierarten. <b>Wie viel Eintritt muss die Klasse bezahlen?</b>"), choice: { q: "Nicht nötig:", opts: ["8:30 Uhr und 450 Tierarten", "24 Kinder und 6 €", "3 Erwachsene und 11 €"], ok: 0 }, e: ["24 · 6 € = [144] €", "3 · 11 € = [33] €", "zusammen: [177] €"], small: true, lab: "Zoo" }] },
    { lv: 2, txt: "Hier fehlt eine Angabe.", cols: 1, items: [{ html: TXT("Frau Kim kauft im Hofladen Äpfel für 3 €. Wie viel kostet ein Apfel?"), choice: { q: "Es fehlt:", opts: ["wie viele Äpfel sie kauft", "wie spät es ist", "wie alt Frau Kim ist"], ok: 0 }, e: ["Wenn sie 6 Äpfel kauft: 3 € : 6 = [50] ct"], small: true, lab: "Frau Kim" }] },
    { lv: 3, txt: "Was meinst du zu dieser Aufgabe?", cols: 1, items: [FT("Nicht jede Aufgabe mit Zahlen kann man ausrechnen."), { html: TXT("Auf einem Schiff sind 26 Schafe und 10 Ziegen. Wie alt ist der Kapitän?"), choice: { q: "", opts: ["36 Jahre", "16 Jahre", "Das kann man nicht ausrechnen."], ok: 2 }, lab: "Kapitän" }] },
    { lv: 3, txt: "Im Schwimmbad kostet eine Einzelkarte 4 €. Eine 10er-Karte kostet 32 €. Familie Öz geht im Sommer 12-mal schwimmen. Beantworte die Fragen.", cols: 1, items: [{ e: ["Wie viel kostet ein Besuch mit der 10er-Karte? [3,20] €", "Wie viel spart man mit der 10er-Karte gegenüber 10 Einzelkarten? [8] €", "Was kosten 12 Besuche am günstigsten? [40] €"], small: true, lab: "Schwimmbad" }, N("Noch eine Frage: Wie viel kosten 12 Einzelkarten? (48 €)", "Meine eigene Frage: …")] },
   ] },
 /* S. 3 */
 { t: "Rechnen mit Geld",
   tip: { l: ["Im Schreibwarenladen"], eq: LADEN },
   tasks: [
    { lv: 2, txt: "Ben kauft 2 Hefte, 1 Bleistift und 1 Lineal. Er bezahlt mit 10 €.", cols: 1, items: [{ e: ["2,40 € + 0,80 € + 1,50 € = [4,70] €", "Rückgeld: 10 € − 4,70 € = [5,30] €", "möglichst wenige Stücke: 5 € + [20] ct + [10] ct"], small: true, lab: "Ben" }] },
    { lv: 3, txt: "Lina möchte für genau 5 € einkaufen (ohne Malkasten). Welche Einkäufe passen?", cols: 1, items: [FT("Beginne mit dem teuersten Teil, das du kaufen möchtest. Wie viel bleibt dann übrig?"), ...[["1 Heft, 1 Bleistift, 2 Lineale", 1], ["3 Hefte, 1 Bleistift, 1 Radiergummi", 1], ["2 Hefte, 2 Lineale", 0], ["4 Bleistifte, 3 Radiergummis", 1]].map(([t, j]) => ({ e: [t], choice: { q: "", opts: ["genau 5 €", "nicht 5 €"], ok: j ? 0 : 1 }, small: true, lab: t }))] },
    { lv: 3, txt: "Sonderangebote: Lohnt sich das?", cols: 1, items: [{ e: ["5 Hefte im Paket: 5,00 € (einzeln: [6,00] €)"], choice: { q: "", opts: ["lohnt sich", "lohnt sich nicht"], ok: 0 }, small: true, lab: "5 Hefte" }, { e: ["3 Bleistifte: 2,70 € (einzeln: [2,40] €)"], choice: { q: "", opts: ["lohnt sich", "lohnt sich nicht"], ok: 1 }, small: true, lab: "3 Bleistifte" }, N("Malkasten mit Pinsel für 6,90 €: Kommt darauf an – der Pinsel kostet nur 50 ct mehr. Wer einen Pinsel braucht, spart.", "Malkasten mit Pinsel: 6,90 € – was meinst du?")] },
    { lv: 2, txt: "Wie viele Bleistifte kann man für 10 € höchstens kaufen? Wie viel Geld bleibt übrig?", cols: 1, items: [{ e: ["[12] Bleistifte, es bleiben [40] ct übrig."], small: true }] },
   ] },
 /* S. 4 */
 { t: "Zeitspannen",
   tasks: [
    { lv: 2, txt: "Fahrplan der Buslinie 5.", cols: 1, items: [{ html: FAHR, e: ["a) Eine Fahrt dauert [26] min.", "b) Lea muss um 8:15 Uhr am Bahnhof sein. Sie nimmt den Bus um [7]:[42] Uhr und wartet [7] min.", "c) Erster Bus nach 10 Uhr: [10]:[12] Uhr"], small: true, lab: "Fahrplan" }] },
    { lv: 3, txt: "Rechne die Zeitspannen aus.", cols: 1, items: [FT("Rechne in Schritten bis zur vollen Stunde."), { e: ["Der Film beginnt um 15:45 Uhr und dauert 1 h 50 min. Ende: [17]:[35] Uhr"], small: true }, { e: ["Das Training dauert von 16:40 Uhr bis 18:05 Uhr. Dauer: [1] h [25] min"], small: true }, { e: ["Oma kommt um 12:20 Uhr an. Die Fahrt hat 2 h 45 min gedauert. Abfahrt: [9]:[35] Uhr"], small: true }] },
    { lv: 2, txt: "Wie viele Sekunden hat eine Viertelstunde? Wie viele Minuten haben 5 Stunden?", cols: 2, items: [{ e: ["15 · 60 s = [900] s"] }, { e: ["5 · 60 min = [300] min"] }] },
    { lv: 3, txt: "Tim sagt: „Von 9:50 Uhr bis 10:10 Uhr sind es 60 Minuten, denn 1010 − 950 = 60.“", cols: 1, items: [{ choice: { q: "Was ist sein Fehler?", opts: ["Eine Stunde hat 60 Minuten, nicht 100.", "Er hat sich nur verrechnet.", "Tim hat recht."], ok: 0 }, e: ["Richtig: [20] min"], small: true, lab: "Tim" }] },
   ] },
 /* S. 5 */
 { t: "Längen und knifflige Strecken",
   tasks: [
    { lv: 2, txt: "Gleich lang? Schreibe die passende Länge daneben.", cols: 2, items: ["2 m 5 cm = [205] cm", "3 m 50 cm = [350] cm", "7 cm 3 mm = [73] mm", "einen halben Kilometer = [500] m", "ein Viertel Meter = [25] cm"].map(t => ({ e: [t], small: true })) },
    { lv: 2, txt: "Ordne die Längen: 1 m 9 cm, 190 cm, 1 m 90 mm, 91 cm, 1 m. Schreibe alle in Zentimetern, beginne mit der kürzesten.", cols: 1, items: [FT("Schreibe zuerst alle Längen in Zentimetern."), { e: ["[91] cm < [100] cm < [109] cm = [109] cm < [190] cm"], small: true, lab: "ordnen" }] },
    { lv: 3, txt: "Ein Zaun ist 20 m lang. Alle 4 m steht ein Pfahl, auch am Anfang und am Ende. Wie viele Pfähle sind es?", cols: 1, items: [{ html: '<div style="font-family:monospace;font-size:20px">|—|—|—|—|—|</div>', e: ["[5] Abschnitte, [6] Pfähle"], small: true, lab: "Zaun" }] },
    { lv: 3, txt: "Eine Schnecke sitzt unten in einem 10 m tiefen Brunnen. Tagsüber kriecht sie 3 m hoch, nachts rutscht sie 2 m zurück. An welchem Tag ist sie oben?", cols: 1, items: [FT("Schreibe für jeden Tag auf, wie hoch sie abends und morgens ist."), { e: ["abends: Tag 1: 3 m, Tag 2: [4] m, Tag 3: [5] m …", "Am [8]. Tag ist sie oben."], small: true, lab: "Schnecke" }] },
   ] },
 /* S. 6 */
 { t: "Waagen-Rätsel",
   tip: { l: ["Die Waagen sind im Gleichgewicht.", "Gleiche Teile sind gleich schwer."] },
   tasks: [
    { lv: 3, txt: "Wie schwer ist ein Teil?", cols: 1, items: [FT("Vergleiche die beiden Waagen. Was liegt links mehr?"), { html: WAAGE("🍎🍎🍐", "400 g") + WAAGE("🍎🍐", "250 g"), e: ["Apfel: [150] g   Birne: [100] g"], small: true, lab: "Apfel und Birne" }] },
    { lv: 3, txt: "Eine Kugel wiegt so viel wie zwei Würfel. Würfel und Kugel wiegen zusammen 450 g.", cols: 1, items: [{ html: WAAGE("⚪", "🟦🟦"), e: ["Würfel: [150] g   Kugel: [300] g"], small: true, lab: "Kugel und Würfel" }] },
    { lv: 2, txt: "Wie viel Gramm?", cols: 4, items: [["1 kg", 1000], ["½ kg", 500], ["¼ kg", 250], ["¾ kg", 750]].map(([t, g]) => ({ e: [`${t} = [${g}] g`] })) },
    { lv: 2, txt: "Maja sagt: „Ein Kilogramm Federn ist leichter als ein Kilogramm Steine.“", cols: 1, items: [{ choice: { q: "Was meinst du?", opts: ["Maja hat recht.", "Beide wiegen gleich viel: 1 kg.", "Die Federn sind schwerer."], ok: 1 } }] },
   ] },
 /* S. 7 */
 { t: "Daten darstellen",
   tasks: [
    { lv: 2, txt: "Familie Berg macht eine Radtour: Mo 35 km, Di 50 km, Mi 20 km, Do 45 km, Fr 60 km. Male die Balken (1 Kästchen = 5 km).", cols: 1, items: [["Mo", 35], ["Di", 50], ["Mi", 20], ["Do", 45], ["Fr", 60]].map(([n, k]) => BAR(n, k)) },
    { lv: 2, txt: "Beantworte mit dem Diagramm.", cols: 1, items: [{ e: ["Wie viele km sind sie insgesamt gefahren? [210] km", "Um wie viele km war die längste Etappe länger als die kürzeste? [40] km"], small: true, lab: "Radtour" }, { choice: { q: "An welchen zwei Tagen zusammen sind es genau 80 km?", opts: ["Mo + Do und Mi + Fr", "Mo + Di", "Di + Mi"], ok: 0 } }] },
    { lv: 3, txt: "Schreibe eine Frage auf, die man mit dem Diagramm beantworten kann, und eine, die man nicht beantworten kann.", cols: 1, items: [N("Kann man: An welchem Tag sind sie am wenigsten gefahren? Kann man nicht: Wie lange haben sie am Dienstag gebraucht?", "Meine Fragen: …")] },
    { lv: 2, txt: "Am Samstag fahren sie noch einmal. Danach sind es insgesamt 250 km.", cols: 1, items: [{ e: ["Samstag: [40] km"] }] },
   ] },
 /* S. 8 */
 { t: "Fermi-Aufgaben: Schätzen mit Köpfchen",
   tip: { l: ["Es gibt keine genaue Lösung.", "Wichtig ist, dass du erklärst, wie du schätzt."] },
   tasks: [
    { lv: 3, txt: "Wie viele Kinder passen auf euren Schulhof, wenn alle nebeneinander stehen?", cols: 1, items: [N("Was weiß ich? Länge und Breite des Schulhofs (abschreiten). Was nehme ich an? 1 Schritt ≈ 60 cm; 1 Kind braucht ca. 50 cm · 50 cm. Rechnung: z. B. 40 m · 25 m, pro m² 4 Kinder → über 1000 Kinder.", "Was weiß ich? Was nehme ich an? Meine Rechnung … Mein Ergebnis: ungefähr … Kinder")] },
    { lv: 3, txt: "Wie viele Blätter Papier braucht eure Klasse in einer Schulwoche?", cols: 1, items: [N("Zum Beispiel: 24 Kinder · 2 Blätter · 5 Tage = 240 Blätter.", "Was weiß ich? Was nehme ich an? Meine Rechnung … Mein Ergebnis: ungefähr … Blätter")] },
    { lv: 3, txt: "Vergleicht eure Ergebnisse in der Gruppe. Warum sind sie verschieden?", cols: 1, items: [N("Wir haben verschiedene Annahmen gemacht (z. B. Platz pro Kind, Blätter pro Tag).", "Warum?")] },
   ] },
 /* S. 9 */
 { t: "Rechengeschichten",
   tasks: [
    { lv: 2, txt: "Welche Rechnung passt zu welcher Geschichte?", cols: 1, items: [["Tom hat 30 €. Er kauft 4 Bücher zu je 6 €. Wie viel Geld hat er noch?", 0], ["4 Kinder teilen 30 € gerecht.", 1], ["Ein Buch kostet 6 €. Tom kauft 4 Stück und noch ein Heft für 30 ct.", 2]].map(([t, k], i) => ({ html: TXT(`${"ABC"[i]}: ${t}`), choice: { q: "", opts: ["30 − 4 · 6", "30 : 4", "4 · 6 € + 30 ct"], ok: k }, lab: `Geschichte ${"ABC"[i]}` })) },
    { lv: 3, txt: "Schreibe eine Rechengeschichte zu 4 · 25 + 30. Stelle eine Frage dazu.", cols: 1, items: [{ e: ["4 · 25 + 30 = [130]"] }, N("Zum Beispiel: Eine Klasse bestellt 4 Kartons mit je 25 Stiften und noch 30 einzelne Stifte. Wie viele Stifte sind es?", "Meine Geschichte: …")] },
    { lv: 3, txt: "Schreibe eine Rechengeschichte, bei der man zuerst teilen und dann subtrahieren muss.", cols: 1, items: [N("Zum Beispiel: 3 Freunde teilen 90 Murmeln. Jeder verliert 5. Wie viele hat jeder noch? (90 : 3 − 5 = 25)", "Meine Geschichte: …")] },
    { lv: 3, txt: "Tausche mit einem Partnerkind. Löst die Geschichten gegenseitig und prüft: Passt die Rechnung?", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Wir planen ein Klassenfest",
   tip: { l: ["Eure Klasse (24 Kinder) plant ein Fest. Ihr habt 100 €.", "Plant den Einkauf so, dass alle genug bekommen und das Geld reicht."], eq: FEST },
   tasks: [
    { lv: 3, txt: "Plan: Jedes Kind bekommt 2 Becher Saft, 1 Brezel, 2 Würstchen und 1 Luftballon. Rechne den Einkauf aus.", cols: 1, items: [FT("Achtung: Becher und Würstchen gibt es nur in Packungen. Wie viele Packungen brauchst du?")] },
    { lv: 3, txt: "", tables: [{ head: ["Was?", "Wie viel?", "Kosten"], ex: [], rows: [["Saft", "[12] Flaschen", "[18,00] €"], ["Becher", "[3] Packungen", "[3,60] €"], ["Brezeln", "24 Stück", "[14,40] €"], ["Würstchen", "[8] Packungen", "[24,00] €"], ["Luftballons", "[2] Packungen", "[5,00] €"], ["zusammen", "", "[65,00] €"]] }] },
    { lv: 3, txt: "Wie viel Geld bleibt übrig? Was würdest du davon noch kaufen?", cols: 1, items: [{ e: ["100 € − 65 € = [35] €"] }, N("Zum Beispiel 24 Spielpreise für 24 €, dann bleiben 11 €.", "Ich würde noch kaufen: …")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["von 8:45 bis 10:10: [1] h [25] min"], small: true }, { e: ["Zaun 30 m, alle 5 m ein Pfahl: [7] Pfähle"], small: true }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["wichtige und unwichtige Angaben unterscheiden", "Fragen zu Sachsituationen finden", "mit Geld und Angeboten rechnen", "Zeitspannen berechnen und Fehler erklären", "knifflige Längen- und Waagenrätsel lösen", "Fermi-Aufgaben mit Annahmen lösen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
