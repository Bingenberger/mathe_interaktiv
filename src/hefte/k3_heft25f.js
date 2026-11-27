/* Klasse 3 · Heft 25 F · Sachaufgaben: Frage, Lösung, Antwort (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft25F_Sachaufgaben_Frage_Loesung_Antwort_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft25f", nr: "25 F", klasse: 3, version: 1,
  title: "Sachaufgaben: Frage, Lösung, Antwort",
  sub: "Fragen erkennen, Rechnung wählen, Antwort schreiben · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Lies den Text zweimal. Was will ich wissen? Kommt etwas dazu oder geht etwas weg?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen mehr Zeit und mehr Struktur brauchen. Texte können mit dem Lautsprecher vorgelesen werden: Das Sachrechnen soll nicht am Lesen scheitern."],
    ["Aufbau", "Fragen erkennen → beantwortbare Fragen finden → Rechnung aus zwei wählen → Frage, Lösung, Antwort mit vorgegebener Frage → Frage selbst finden → Antwortsätze → Angaben prüfen (überflüssig, fehlend)."],
    ["Typische Hürden", "Viele Kinder rechnen mit allen Zahlen im Text, ohne die Situation zu verstehen. Lassen Sie die Geschichte nacherzählen oder nachspielen. Antwortsätze gelingen leichter, wenn die Wörter aus der Frage übernommen werden."],
    ["Interaktive Umsetzung", "Antwortsätze sind vorgegeben, das Kind ergänzt die Zahlen. Wo auf Papier die Frage selbst geschrieben wird, wählt das Kind sie aus. Rechenzeichen werden angetippt."],
  ],
};
const TXT = t => `<div class="sbox">${t}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });
const FLA = (t, f, rech, ant) => ({ html: TXT(t), e: [`Frage: ${f}`, `Lösung: ${rech}`, `Antwort: ${ant}`], small: true, lab: t });
const FWAHL = (t, opts, ok, rech, ant) => ({ html: TXT(t), choice: { q: "Frage:", opts, ok }, e: [`Lösung: ${rech}`, `Antwort: ${ant}`], small: true, lab: t });
const FRAGE = (t, opts, ok) => ({ html: TXT(t), choice: { q: "", opts, ok, hint: "Kann ich die Frage mit den Zahlen ausrechnen?" }, lab: t });
const RW = (t, right, wrong, first, r) => ({ html: TXT(t), choice: { q: "", opts: first ? [right, wrong] : [wrong, right], ok: first ? 0 : 1, hint: "Kommt etwas dazu? Geht etwas weg? Gleich viele mehrmals?" }, e: [`Ergebnis: [${r}]`], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Fragen erkennen",
   tip: { l: ["Eine Frage endet mit einem Fragezeichen: ?"], r: ["Fragen beginnen oft mit W: Wie viele …? Wie viel …?"], eq: "❓" },
   tasks: [
    { lv: 1, txt: "Welche Sätze sind Fragen? Tippe an.", cols: 1, items: [{ pk: PK(["Tim hat 12 Murmeln.", "Wie viele Murmeln hat Tim?", "Tim spielt gern.", "Wie viel kostet das Eis?", "Das Eis kostet 2 €.", "Wie alt ist Oma?"], ["Wie viele Murmeln hat Tim?", "Wie viel kostet das Eis?", "Wie alt ist Oma?"]), lab: "Fragen" }] },
    { lv: 1, txt: "Welcher Satz ist die Frage? Tippe an.", cols: 1, items: [{ html: TXT("Lisa hat 20 €. Sie kauft ein Buch für 8 €. Wie viel Geld hat sie noch?"), choice: { q: "", opts: ["Lisa hat 20 €.", "Sie kauft ein Buch für 8 €.", "Wie viel Geld hat sie noch?"], ok: 2 } }] },
    { lv: 1, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Im Zug sitzen 38 Leute. 12 Leute steigen ein.", "38 + 12 = [50]", "Jetzt sitzen [50] Leute im Zug."), RA("Sara hat 40 €. Sara kauft ein Spiel für 15 €.", "40 € − 15 € = [25] €", "Sara hat noch [25] €.")] },
   ], more: "ra" },
 /* S. 3 */
 { t: "Fragen, die passen",
   tip: { l: ["Ich lese den Text zweimal."], r: ["Dann frage ich: Was kann ich ausrechnen?"] },
   tasks: [
    { lv: 1, txt: "Welche Frage kannst du beantworten? Tippe an.", cols: 1, items: [FRAGE("Ben hat 15 Sticker. Er bekommt 10 Sticker dazu.", ["Wie viele Sticker hat Ben jetzt?", "Wie alt ist Ben?"], 0), FRAGE("Im Bus sitzen 30 Kinder. 8 Kinder steigen aus.", ["Wohin fährt der Bus?", "Wie viele Kinder sitzen noch im Bus?"], 1)] },
    { lv: 2, txt: "Mia kauft 3 Hefte. Ein Heft kostet 2 €. Welche Fragen kannst du beantworten?", cols: 1, items: [{ pk: PK(["Wie viel bezahlt Mia?", "Welche Farbe haben die Hefte?", "Wie viele Hefte kauft Mia?"], ["Wie viel bezahlt Mia?", "Wie viele Hefte kauft Mia?"]), lab: "Hefte" }] },
    { lv: 1, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Nele hat 62 €. Nele kauft ein Spiel für 28 €.", "62 € − 28 € = [34] €", "Nele hat noch [34] €.")] },
   ], more: "ra" },
 /* S. 4 */
 { t: "Die passende Rechnung",
   tip: { l: ["Kommt etwas dazu? Dann rechne ich plus."], r: ["Geht etwas weg? Dann rechne ich minus."], eq: "➕ ➖" },
   tasks: [
    { lv: 1, txt: "Welche Rechnung passt? Tippe an und rechne.", cols: 1, items: [RW("Im Glas sind 25 Kekse. Papa legt 10 Kekse dazu. Wie viele Kekse sind im Glas?", "25 + 10", "25 − 10", true, 35), RW("Auf dem Spielplatz sind 18 Kinder. 6 Kinder gehen nach Hause. Wie viele Kinder sind noch da?", "18 − 6", "18 + 6", false, 12), RW("Oma hat 40 €. Sie kauft Blumen für 15 €. Wie viel Geld hat sie noch?", "40 € − 15 €", "40 € + 15 €", false, 25), RW("Ein Bauer hat 4 Kisten mit je 10 Äpfeln. Wie viele Äpfel sind es?", "4 · 10", "4 + 10", true, 40)] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Jonas hat 64 €. Jonas kauft ein Spiel für 19 €.", "64 € − 19 € = [45] €", "Jonas hat noch [45] €.")] },
   ], more: "rw" },
 /* S. 5 */
 { t: "Frage, Lösung, Antwort",
   tip: { l: ["F: Frage · L: Lösung · A: Antwort"], r: ["Ich schreibe die Antwort als Satz."] },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Nils kauft einen Ball für 12 € und eine Pumpe für 5 €.", "Wie viel bezahlt Nils?", "[12] € [+] [5] € = [17] €", "Nils bezahlt [17] €."),
      FLA("Clara hat 30 €. Sie kauft ein Spiel für 14 €.", "Wie viel Geld hat Clara noch?", "[30] € [−] [14] € = [16] €", "Clara hat noch [16] €."),
      FLA("In der Klasse sind 24 Kinder. 11 Kinder sind Mädchen.", "Wie viele Jungen sind in der Klasse?", "[24] [−] [11] = [13]", "In der Klasse sind [13] Jungen.")] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Lina hat 28 €. Lina kauft ein Spiel für 6 €.", "28 € − 6 € = [22] €", "Lina hat noch [22] €.")] },
   ], more: "ra" },
 /* S. 6 */
 { t: "Die Frage finden",
   tip: { l: ["Jetzt finde ich auch die Frage selbst."] },
   tasks: [
    { lv: 1, txt: "Wähle die Frage. Rechne und antworte.", cols: 1, items: [
      FWAHL("Max hat 45 Murmeln. Er gewinnt 20 Murmeln dazu.", ["Wie viele Murmeln hat Max jetzt?", "Wo spielt Max?"], 0, "[45] [+] [20] = [65]", "Max hat jetzt [65] Murmeln."),
      FWAHL("Ein Buch kostet 9 €. Lea bezahlt mit einem 20-€-Schein.", ["Wie heißt das Buch?", "Wie viel Geld bekommt Lea zurück?"], 1, "[20] € [−] [9] € = [11] €", "Lea bekommt [11] € zurück."),
      FWAHL("Ein Karton hat 6 Fächer. In jedem Fach liegen 5 Eier.", ["Wie viele Eier sind im Karton?", "Wie groß ist der Karton?"], 0, "[6] · [5] = [30]", "Im Karton sind [30] Eier.")] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Im Zug sitzen 16 Leute. 16 Leute steigen ein.", "16 + 16 = [32]", "Jetzt sitzen [32] Leute im Zug.")] },
   ], more: "ra" },
 /* S. 7 */
 { t: "Antwortsätze",
   tip: { l: ["Die Antwort nimmt die Wörter aus der Frage."], eq: "Wie viele Kinder sind da?<br>→ Es sind 23 Kinder da." },
   tasks: [
    { lv: 1, txt: "Welcher Antwortsatz passt? Tippe an.", cols: 1, items: [["Wie viele Bonbons hat Ida? Ergebnis: 15", ["Ida hat 15 Bonbons.", "Das sind 15."]], ["Wie viel kostet die Mütze? Ergebnis: 8 €", ["8 €.", "Die Mütze kostet 8 €."]], ["Wie viele Bücher stehen im Regal? Ergebnis: 42", ["Im Regal stehen 42 Bücher.", "Es sind viele Bücher."]], ["Wie viel Geld bekommt Ole zurück? Ergebnis: 6 €", ["Ole hat 6 €.", "Ole bekommt 6 € zurück."]]].map(([q, o], i) => ({ e: [q], choice: { q: "", opts: o, ok: [0, 1, 0, 1][i], hint: "Nimm die Wörter aus der Frage." }, small: true, lab: q })) },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Auf dem Hof stehen 56 Fahrräder. 13 Kinder fahren weg.", "56 − 13 = [43]", "Es stehen noch [43] Fahrräder da."), RA("Auf dem Hof stehen 44 Fahrräder. 23 Kinder fahren weg.", "44 − 23 = [21]", "Es stehen noch [21] Fahrräder da.")] },
   ], more: "ra" },
 /* S. 8 */
 { t: "Zu viele Zahlen",
   tip: { l: ["Eine Zahl brauche ich nicht."], r: ["Ich streiche sie durch."] },
   tasks: [
    { lv: 1, txt: "Welche Angabe brauchst du nicht? Tippe an.", cols: 1, items: [{ html: TXT("Pia ist 8 Jahre alt. Sie hat 30 €. Sie kauft ein Buch für 12 €. Wie viel Geld hat Pia noch?"), choice: { q: "", opts: ["Pia ist 8 Jahre alt.", "Sie hat 30 €.", "Das Buch kostet 12 €."], ok: 0 } }, { html: TXT("Im Zoo leben 14 Affen und 6 Löwen. Der Zoo öffnet um 9 Uhr. Wie viele Affen und Löwen leben im Zoo?"), choice: { q: "", opts: ["14 Affen", "6 Löwen", "um 9 Uhr"], ok: 2 } }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Can hat 56 Karten und bekommt 7 Karten dazu.", "56 + 7 = [63]", "Can hat jetzt [63] Karten."), RA("Im Korb liegen 60 Äpfel. 6 Äpfel werden gegessen.", "60 − 6 = [54]", "Es liegen noch [54] Äpfel im Korb.")] },
   ], more: "ra" },
 /* S. 9 */
 { t: "Eine Zahl fehlt",
   tip: { l: ["Manchmal fehlt eine Zahl."], r: ["Dann kann ich nicht rechnen."] },
   tasks: [
    { lv: 1, txt: "Welche Angabe fehlt? Tippe an und rechne.", cols: 1, items: [
      { html: TXT("Paul kauft 5 Brezeln. Wie viel bezahlt er?"), choice: { q: "", opts: ["Eine Brezel kostet 1 €.", "Paul ist 9 Jahre alt."], ok: 0 }, e: ["R: 5 · 1 € = [5] €"], small: true },
      { html: TXT("Im Glas sind rote und blaue Kugeln. 12 sind rot. Wie viele Kugeln sind im Glas?"), choice: { q: "", opts: ["Das Glas ist groß.", "8 Kugeln sind blau."], ok: 1 }, e: ["R: 12 + 8 = [20]"], small: true },
      { html: TXT("Emil hat 25 €. Er kauft einen Ball. Wie viel Geld hat er noch?"), choice: { q: "", opts: ["Der Ball kostet 9 €.", "Der Ball ist rot."], ok: 0 }, e: ["R: 25 € − 9 € = [16] €"], small: true }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Im Zug sitzen 56 Leute. 12 Leute steigen ein.", "56 + 12 = [68]", "Jetzt sitzen [68] Leute im Zug."), RA("Im Zug sitzen 33 Leute. 10 Leute steigen ein.", "33 + 10 = [43]", "Jetzt sitzen [43] Leute im Zug.")] },
   ], more: "ra" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Frage kannst du beantworten?", cols: 1, items: [FRAGE("Ella hat 20 Stifte. Sie verschenkt 5 Stifte.", ["Wie viele Stifte hat Ella noch?", "Wie heißt Ellas Freundin?"], 0)] },
    { lv: 1, txt: "Welche Rechnung passt?", cols: 1, items: [RW("Im Bus sind 22 Leute. 9 steigen ein.", "22 + 9", "22 − 9", true, 31)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [FLA("Marie kauft eine Tasche für 15 € und einen Schal für 7 €.", "Wie viel bezahlt Marie?", "[15] € [+] [7] € = [22] €", "Marie bezahlt [22] €.")] },
    { lv: 1, txt: "Welche Angabe fehlt?", cols: 1, items: [{ html: TXT("Lotta kauft 4 Hefte. Wie viel bezahlt sie?"), choice: { q: "", opts: ["Ein Heft kostet 2 €.", "Lotta mag Hefte."], ok: 0 } }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne Fragen.", "Ich wähle die passende Rechnung.", "Ich schreibe einen Antwortsatz."] },
   ] },
];

const NAMEN = ["Tom", "Ida", "Ben", "Ela", "Kai"];
const MORE = {
  ra: { cols: 1, n: 1, gen: () => { const n = pick(NAMEN), a = rnd(30, 90), b = rnd(5, a - 10); return Math.random() < .5 ? RA(`${n} hat ${a} €. ${n} kauft ein Spiel für ${b} €.`, `${a} € − ${b} € = [${a - b}] €`, `${n} hat noch [${a - b}] €.`) : RA(`Im Zug sitzen ${a} Leute. ${b} Leute steigen ein.`, `${a} + ${b} = [${a + b}]`, `Jetzt sitzen [${a + b}] Leute im Zug.`); } },
  rw: { cols: 1, n: 1, gen: () => { const a = rnd(20, 60), b = rnd(3, 15), p = Math.random() < .5; return p ? RW(`Im Korb sind ${a} Nüsse. Es kommen ${b} dazu. Wie viele sind es?`, `${a} + ${b}`, `${a} − ${b}`, a % 2 === 0, a + b) : RW(`Im Korb sind ${a} Nüsse. ${b} werden gegessen. Wie viele sind noch da?`, `${a} − ${b}`, `${a} + ${b}`, a % 2 === 0, a - b); } },
};
