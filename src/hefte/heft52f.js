/* Heft 52 F · Sachaufgaben mit Infotafeln (Förderheft Sachrechnen, lila Eule)
   Quelle: Mathe2_Heft52F_Sachaufgaben_mit_Infotafeln.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft52f", nr: "52 F", version: 1,
  title: "Sachaufgaben mit Infotafeln",
  sub: "Angaben auf einer Tafel finden, passende Fragen, Frage – Lösung – Antwort · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Was will ich wissen? Zeige die Angabe auf der Tafel mit dem Finger.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen und bei den Größen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Texte können mit dem Lautsprecher vorgelesen werden: Das Sachrechnen soll nicht am Lesen scheitern."],
    ["Aufbau", "Angaben von der Tafel ablesen → passende Frage aus zwei auswählen → Rechnung und Antwortsatz ergänzen → Frage, Lösung, Antwort mit vorgegebener Frage."],
    ["Typische Hürden", "Das Kind rechnet mit allen Zahlen, die es sieht: Was will ich wissen? zuerst klären. · Die Antwort besteht nur aus der Zahl: Fragewörter in den Antwortsatz übernehmen. · Lesehürden: Texte vorlesen."],
    ["Interaktive Umsetzung", "Antwortsätze sind vorgegeben; das Kind ergänzt die Zahl. Den ganzen Satz sollte es dazu laut sprechen. Wo auf Papier die Frage selbst geschrieben wird, wählt das Kind sie in der App aus."],
  ],
};
const ZOO = `<div class="ztafel"><b style="letter-spacing:3px">ZOO 🦁</b><div class="zt">
<div><b>Öffnungszeiten</b><br>täglich 9 – 18 Uhr</div>
<div><b>Eintrittspreise</b><br>1 Kind: 9 €<br>1 Erwachsener: 17 €</div>
<div><b>Kiosk</b><br>Eis: 1 €<br>Limonade: 2 €<br>Pommes: 3 €<br>Bratwurst: 3 €</div>
<div><b>Zooführung</b><br>Beginn: 10 Uhr<br>Dauer: 2 Stunden</div>
<div><b>Seelöwenschau</b><br>Beginn: 11 Uhr</div></div></div>`;
const TXT = t => `<div class="sbox">${t}</div>`;
const FRAGE = (t, a, b, ok) => ({ html: TXT(t), choice: { q: "", opts: [a, b], ok, hint: "Kann ich die Frage mit den Zahlen ausrechnen?" }, lab: t });
const FLA = (t, f, rech, ant) => ({ html: TXT(t), e: [`Frage: ${f}`, `Lösung: ${rech}`, `Antwort: ${ant}`], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Angaben finden", foot: "Gefundene Angaben auf der Tafel mit dem Finger zeigen.",
   tasks: [
    { lv: 1, txt: "Lies auf der Tafel ab.", cols: 1, items: [{ html: ZOO }, { e: ["Wie viel kostet der Eintritt für 1 Kind? [9] €"], small: true }, { e: ["Wie viel kostet der Eintritt für 1 Erwachsenen? [17] €"], small: true }, { e: ["Wie viel kostet ein Eis? [1] €"], small: true }, { e: ["Wann beginnt die Zooführung? [10] Uhr"], small: true }, { e: ["Wann schließt der Zoo? [18] Uhr"], small: true }, { e: ["Wie lange dauert die Zooführung? [2] Stunden"], small: true }] },
    { lv: 2, txt: "Rechne mit den Angaben von der Tafel.", cols: 1, items: [{ e: ["Ein Eis und eine Limonade kosten zusammen [3] €."], small: true }, { e: ["Zwei Kinder zahlen [18] € Eintritt."], small: true }, { e: ["Ein Kind und ein Erwachsener zahlen [26] € Eintritt."], small: true }, { e: ["Die Zooführung endet um [12] Uhr."], small: true }] },
   ], more: "tafel" },
 /* S. 3 */
 { t: "Die passende Frage",
   tip: { l: ["Die Frage muss zur Geschichte passen.", "Ich muss sie mit den Zahlen rechnen können."] },
   tasks: [
    { lv: 1, txt: "Welche Frage passt? Tippe an.", cols: 1, items: [FRAGE("Tom hat 20 €. Er kauft ein Buch für 9 €.", "Wie viel Geld hat Tom noch?", "Wie alt ist Tom?", 0), FRAGE("Im Bus sitzen 12 Kinder. 6 Kinder steigen ein.", "Wie viele Kinder sind jetzt im Bus?", "Wohin fährt der Bus?", 0), FRAGE("Eine Tafel Schokolade kostet 2 €. Lina kauft 3 Tafeln.", "Wie viel wiegt die Schokolade?", "Wie viel muss Lina bezahlen?", 1), FRAGE("Auf dem Spielplatz sind 15 Kinder. 5 Kinder gehen nach Hause.", "Wie viele Kinder sind noch da?", "Wie viele Schaukeln gibt es?", 0), FRAGE("Ein Heft kostet 2 €. Ina kauft 2 Hefte.", "Wie viel muss Ina bezahlen?", "Welche Farbe haben die Hefte?", 0)] },
   ], more: "frage" },
 /* S. 4 */
 { t: "Rechnen und antworten", foot: "Antwortsätze laut sprechen, bevor sie geschrieben werden.",
   tip: { l: ["Erst rechnen, dann den Antwortsatz fertig schreiben."], eq: ZOO },
   tasks: [
    { lv: 1, txt: "Rechne mit den Angaben von der Zootafel.", cols: 1, items: [
      FLA("Jonas geht mit seinem Vater in den Zoo.", "Wie viel kostet der Eintritt für beide?", "9 € + 17 € = [26] €", "Der Eintritt kostet [26] €."),
      FLA("Mia kauft ein Eis und Pommes.", "Wie viel muss sie bezahlen?", "[1] € + [3] € = [4] €", "Mia muss [4] € bezahlen."),
      FLA("Herr Aras hat 50 €. Er bezahlt 17 € Eintritt.", "Wie viel Geld hat er noch?", "50 € − 17 € = [33] €", "Er hat noch [33] €."),
      FLA("Im Streichelzoo sind 25 Ziegen. 10 Ziegen sind im Stall.", "Wie viele Ziegen sind draußen?", "[25] − [10] = [15]", "Draußen sind [15] Ziegen.")] },
   ], more: "fla" },
 /* S. 5 */
 { t: "Frage, Lösung, Antwort",
   tip: { l: ["Frage: Was will ich wissen?", "Lösung: Ich rechne."], r: ["Antwort: ein ganzer Satz."] },
   tasks: [
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Tim kauft Pommes für 3 € und eine Bratwurst für 3 €.", "Wie viel muss Tim bezahlen?", "[3] € [+] [3] € = [6] €", "Tim muss [6] € bezahlen."),
      FLA("Bei der Seelöwenschau gibt es 50 Plätze. 20 Plätze sind besetzt.", "Wie viele Plätze sind noch frei?", "[50] [−] [20] = [30]", "Es sind noch [30] Plätze frei."),
      { html: TXT("Ein Pfleger hat 3 Körbe. In jedem Korb sind 10 Bananen."), choice: { q: "Frage:", opts: ["Wie viele Bananen sind es?", "Wie heißt der Pfleger?"], ok: 0 }, e: ["Lösung: [10] + [10] + [10] = [30]", "Antwort: Es sind [30] Bananen."], small: true, lab: "Bananen" },
      FLA("Ina hat 10 €. Sie kauft ein Eis für 1 €.", "Wie viel Geld hat Ina noch?", "[10] € [−] [1] € = [9] €", "Ina hat noch [9] €.")] },
   ], more: "fla" },
 /* S. 6 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Frage passt?", cols: 1, items: [FRAGE("Ali hat 10 €. Er kauft ein Heft für 2 €.", "Wie viel Geld hat Ali noch?", "Wie heißt das Heft?", 0)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [FLA("Im Zoo sind 14 Affen. 5 Affen schlafen.", "Wie viele Affen sind wach?", "[14] [−] [5] = [9]", "Es sind [9] Affen wach."), FLA("Ben hat 8 Murmeln. Er bekommt 5 Murmeln dazu.", "Wie viele Murmeln hat Ben jetzt?", "[8] [+] [5] = [13]", "Ben hat jetzt [13] Murmeln.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde Angaben auf einer Tafel.", "Ich finde die passende Frage.", "Ich rechne und schreibe eine Antwort."] },
   ] },
];

const KIOSK = { Eis: 1, Limonade: 2, Pommes: 3, Bratwurst: 3 };
const MORE = {
  tafel: { cols: 1, n: 2, gen: () => { const a = pick(Object.keys(KIOSK)), b = pick(Object.keys(KIOSK)); return { e: [`${a} und ${b} kosten zusammen [${KIOSK[a] + KIOSK[b]}] €.`], small: true }; } },
  frage: { cols: 1, n: 1, gen: () => { const a = rnd(8, 20), b = rnd(2, 6), f = Math.random() < .5; return FRAGE(`Lea hat ${a} Sticker. Sie verschenkt ${b}.`, f ? "Wie viele Sticker hat Lea noch?" : "Wie alt ist Lea?", f ? "Wie alt ist Lea?" : "Wie viele Sticker hat Lea noch?", f ? 0 : 1); } },
  fla: { cols: 1, n: 1, gen: () => { const a = rnd(10, 30), b = rnd(2, 9); return FLA(`Im Zoo sind ${a} Vögel. ${b} fliegen weg.`, "Wie viele Vögel sind noch da?", `[${a}] [−] [${b}] = [${a - b}]`, `Es sind noch [${a - b}] Vögel da.`); } },
};
