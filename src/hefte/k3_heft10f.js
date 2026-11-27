/* Klasse 3 · Heft 10 F · Sachrechnen und Zahlenrätsel (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft10F_Sachrechnen_und_Zahlenraetsel_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft10f", nr: "10 F", klasse: 3, version: 1,
  title: "Sachrechnen und Zahlenrätsel",
  sub: "Wichtiges markieren, Rechnung finden, Antwort schreiben · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: 1. Lesen. 2. Wichtiges finden. 3. Rechnen. 4. Antworten.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Texte können mit dem Lautsprecher vorgelesen werden."],
    ["Aufbau", "Rechengeschichten mit Hunderter- und Zehnerzahlen → plus oder minus entscheiden → Tabellen lesen → Zahlenrätsel mit den Begriffen Summe und Differenz → Sportfest → Fragen finden → Zahlenrätsel mit Rechnen."],
    ["Typische Hürden", "Die Rechenart wird geraten: Signalwörter (dazu, weg, mehr, weniger, übrig) sammeln. · Die Antwort fehlt: Frage in einen Antwortsatz umbauen lassen. · Lange Texte überfordern: Text vorlesen, Zahlen unterstreichen lassen."],
    ["Interaktive Umsetzung", "Rechenzeichen werden angetippt. Antwortsätze sind vorgegeben, das Kind ergänzt die Zahl. Wo auf Papier eine Frage selbst geschrieben wird, wählt das Kind die passende Frage aus. Schwierige Zahlen werden in der App schriftlich in Kästchen gerechnet."],
  ],
};
const TXT = t => `<div class="sbox">${t}</div>`;
const PM = (t, f, a, o, b, ant) => { const r = o === "+" ? a + b : a - b; return { html: TXT(t), e: [`Frage: ${f}`, `[${o === "+" ? "+" : "−"}] ${a} ${o === "+" ? "+" : "−"} ${b} = [${r}]`.replace(/^\[[+−]\] /, `plus oder minus? [${o === "+" ? "+" : "−"}]   `), ant.replace("#", `[${r}]`)], small: true, lab: t }; };
const FLA = (t, f, rech, ant) => ({ html: TXT(t), e: [`Frage: ${f}`, `Lösung: ${rech}`, `Antwort: ${ant}`], small: true, lab: t });
const WAHL = (t, a, b, o, first) => { const r = o === "+" ? a + b : a - b, right = `${a} ${o === "+" ? "+" : "−"} ${b}`, wrong = `${a} ${o === "+" ? "−" : "+"} ${b}`;
  return { html: TXT(t), choice: { q: "", opts: first ? [right, wrong] : [wrong, right], ok: first ? 0 : 1 }, e: [`Ergebnis: [${r}]`], small: true, lab: t }; };
const RAT = (t, n) => ({ html: TXT(t), e: [`Lösung: [${n}]`], small: true, lab: t });
const FRAGE = (t, a, b, ok) => ({ html: TXT(t), choice: { q: "", opts: [a, b], ok, hint: "Kann ich die Frage mit den Zahlen ausrechnen?" }, lab: t });
const TAB1 = `<table class="tabw"><tr><th></th><th>Kinder</th><th>Erwachsene</th></tr><tr><th>Freitag</th><td>200</td><td>50</td></tr><tr><th>Samstag</th><td>300</td><td>100</td></tr></table>`;
const TAB2 = `<table class="tabw"><tr><th></th><th>Ines</th><th>Luis</th></tr><tr><th>Laufen</th><td>200</td><td>300</td></tr><tr><th>Springen</th><td>150</td><td>200</td></tr><tr><th>Werfen</th><td>100</td><td>150</td></tr></table>`;

const PAGES = [
 /* S. 2 */
 { t: "Rechengeschichten",
   tip: { l: ["1. Lesen. 2. Wichtiges finden. 3. Rechnen. 4. Antworten."], eq: "Im Zelt sitzen <u>200</u> Kinder. Es kommen <u>50</u> dazu.<br>200 + 50 = 250", r: ["Kommen dazu: plus. Gehen weg: minus."] },
   tasks: [
    { lv: 1, txt: "Plus oder minus? Rechne und antworte.", cols: 1, items: [
      PM("Im Zirkus sitzen 300 Kinder. Es kommen 40 Kinder dazu.", "Wie viele Kinder sind es jetzt?", 300, "+", 40, "Antwort: Es sind jetzt # Kinder."),
      PM("Ein Clown hat 150 Luftballons. 30 Luftballons fliegen weg.", "Wie viele Luftballons hat er noch?", 150, "-", 30, "Antwort: Er hat noch # Luftballons."),
      PM("Am Stand gibt es 500 Brezeln. 200 Brezeln werden verkauft.", "Wie viele Brezeln sind übrig?", 500, "-", 200, "Antwort: Es sind # Brezeln übrig.")] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [FLA("Der Zauberer hat 245 Karten. Er bekommt 30 Karten dazu.", "Wie viele Karten hat er jetzt?", "[245] [+] [30] = [275]", "Er hat jetzt [275] Karten.")] },
   ], more: "pm" },
 /* S. 3 */
 { t: "Plus oder minus?",
   tasks: [
    { lv: 1, txt: "Welche Rechnung passt? Tippe an und rechne.", cols: 2, items: [WAHL("Lina hat 400 Sticker. Sie verschenkt 100.", 400, 100, "-", false), WAHL("Tom hat 250 Murmeln. Er bekommt 50 dazu.", 250, 50, "+", true), WAHL("Im Bus sind 60 Kinder. 20 steigen aus.", 60, 20, "-", false), WAHL("Ein Buch hat 120 Seiten. Mia hat 80 gelesen. Wie viele Seiten fehlen?", 120, 80, "-", false)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("In der Schule sind 320 Kinder. 40 Kinder sind krank.", "Wie viele Kinder sind in der Schule?", "[320] [−] [40] = [280]", "Es sind [280] Kinder in der Schule."),
      FLA("Ein Bauer hat 230 Äpfel und 60 Birnen.", "Wie viel Obst hat er zusammen?", "[230] [+] [60] = [290]", "Er hat [290] Stück Obst."),
      FLA("Mia hat 150 Perlen. Sie kauft 40 Perlen dazu.", "Wie viele Perlen hat Mia jetzt?", "[150] [+] [40] = [190]", "Mia hat jetzt [190] Perlen.")] },
   ], more: "pm" },
 /* S. 4 */
 { t: "Tabellen lesen",
   tasks: [
    { lv: 1, txt: "Lies in der Tabelle ab.", cols: 1, items: [{ html: TAB1 }, { e: ["Wie viele Kinder kommen am Freitag? [200]"], small: true }, { e: ["Wie viele Erwachsene kommen am Samstag? [100]"], small: true }, { e: ["Wie viele Kinder kommen an beiden Tagen? [500]"], small: true }, { e: ["Wie viele Personen kommen am Freitag? [250]"], small: true }] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Am Samstag kommen 100 Erwachsene. Am Freitag sind es 50.", "Wie viele Erwachsene kommen am Samstag mehr?", "[100] [−] [50] = [50]", "Es kommen [50] Erwachsene mehr."),
      FLA("Eine Karte kostet für Kinder 3 €.", "Wie viel kosten 2 Karten für Kinder?", "[3] € [+] [3] € = [6] €", "2 Karten kosten [6] €."),
      FLA("Am Sonntag kommen 400 Kinder.", "Wie viele Kinder kommen am Sonntag mehr als am Samstag?", "[400] [−] [300] = [100]", "Es kommen [100] Kinder mehr.")] },
    { lv: 3, txt: "Wie viele Personen kommen am Samstag?", cols: 1, items: [{ e: ["300 + 100 = [400]"] }] },
   ], more: "pm" },
 /* S. 5 */
 { t: "Zahlenrätsel",
   tip: { l: ["Summe: plus rechnen. Differenz: minus rechnen."], eq: "Summe aus 300 und 200: 500<br>Differenz aus 800 und 300: 500", r: ["Das Ergebnis ist die gesuchte Zahl."] },
   tasks: [
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 2, items: [RAT("Die Zahl ist die Summe aus 300 und 200.", 500), RAT("Die Zahl ist die Differenz aus 800 und 300.", 500), RAT("Addiere 40 zu 250.", 290), RAT("Subtrahiere 20 von 470.", 450), RAT("Ich bin um 1 größer als 399.", 400), RAT("Ich bin um 10 kleiner als 600.", 590)] },
    { lv: 2, txt: "", cols: 2, items: [RAT("Die Zahl ist die Summe aus 450 und 50.", 500), RAT("Subtrahiere 100 von 1000.", 900)] },
    { lv: 3, txt: "Wer bin ich?", cols: 2, items: [RAT("Ich bin um 100 größer als 250.", 350), RAT("Ich bin die Mitte zwischen 100 und 300.", 200), RAT("Addiere 5 zu 495.", 500), RAT("Subtrahiere 9 von 109.", 100)] },
   ], more: "rat" },
 /* S. 6 */
 { t: "Sportfest",
   tip: { l: ["Beim Sportfest gibt es Punkte."], eq: TAB2, r: ["Ich lese in der Tabelle: Zeile und Spalte."] },
   tasks: [
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: TAB2 }, { e: ["Wie viele Punkte bekommt Ines beim Laufen? [200] Punkte"], small: true }, { e: ["Wie viele Punkte bekommt Luis beim Werfen? [150] Punkte"], small: true }, { e: ["Wie viele Punkte bekommt Luis beim Springen? [200] Punkte"], small: true }] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Ines bekommt beim Laufen 200 und beim Springen 150 Punkte.", "Wie viele Punkte sind das zusammen?", "[200] [+] [150] = [350]", "Das sind [350] Punkte."),
      FLA("Luis bekommt beim Laufen 300 Punkte, Ines 200 Punkte.", "Wie viele Punkte hat Luis mehr?", "[300] [−] [200] = [100]", "Luis hat [100] Punkte mehr.")] },
    { lv: 3, txt: "Ab 600 Punkten gibt es eine Urkunde. Luis hat zusammen 650 Punkte. Bekommt Luis eine Urkunde?", cols: 1, items: [{ e: ["650 [>] 600"], choice: { q: "Antwort:", opts: ["Ja, Luis bekommt eine Urkunde.", "Nein, Luis bekommt keine Urkunde."], ok: 0 }, small: true }] },
   ], more: "pm" },
 /* S. 7 */
 { t: "Fragen finden",
   tip: { l: ["Nicht jede Frage kann ich mit Rechnen beantworten."], eq: "❓ ➕ ➖", r: ["Ich suche die Frage, die zu den Zahlen passt."] },
   tasks: [
    { lv: 1, txt: "Welche Frage passt? Tippe an.", cols: 1, items: [FRAGE("Die Klasse 3a sammelt 200 Kastanien. Die 3b sammelt 300 Kastanien.", "Wie viele Kastanien sammeln beide zusammen?", "Wie viele Kinder sind in der 3a?", 0), FRAGE("Im Kino gibt es 500 Plätze. 400 Plätze sind besetzt.", "Wie lange dauert der Film?", "Wie viele Plätze sind frei?", 1)] },
    { lv: 1, txt: "Wähle eine Frage und rechne.", cols: 1, items: [{ html: TXT("Ein Bäcker hat 300 Brötchen. Er verkauft 200 Brötchen."), choice: { q: "Frage:", opts: ["Wie viele Brötchen sind noch übrig?", "Wie heißt der Bäcker?"], ok: 0 }, e: ["Lösung: [300] [−] [200] = [100]", "Antwort: Es sind noch [100] Brötchen übrig."], small: true, lab: "Bäcker" }] },
    { lv: 2, txt: "Welche Frage passt? Tippe an.", cols: 1, items: [FRAGE("Lea hat 120 Sticker. Ihr Bruder hat 30 Sticker weniger.", "Wie viele Sticker hat der Bruder?", "Wie alt ist Lea?", 0)] },
    { lv: 2, txt: "Wähle eine Frage und rechne.", cols: 1, items: [{ html: TXT("Im Bus sitzen 40 Kinder. 20 Kinder steigen aus."), choice: { q: "Frage:", opts: ["Wohin fährt der Bus?", "Wie viele Kinder sitzen noch im Bus?"], ok: 1 }, e: ["Lösung: [40] [−] [20] = [20]", "Antwort: Es sitzen noch [20] Kinder im Bus."], small: true, lab: "Bus" }] },
   ], more: "pm" },
 /* S. 8 */
 { t: "Zahlenrätsel mit Rechnen",
   tip: { l: ["Glatte Zahlen rechne ich im Kopf."], eq: "🧠 300 + 245 · ✏️ 236 + 152", r: ["Schwierige Zahlen rechne ich schriftlich."] },
   tasks: [
    { lv: 1, txt: "Rechne im Kopf oder schriftlich.", cols: 2, items: [{ html: TXT("Addiere 300 und 245."), e: ["300 + 245 = [545]"] }, { html: TXT("Subtrahiere 120 von 480."), e: ["480 − 120 = [360]"] }, { html: TXT("Addiere 236 und 152."), ...SA([236, 152], "+") }, { html: TXT("Subtrahiere 213 von 657."), ...SA([657, 213], "-", { method: "ab" }) }] },
    { lv: 3, txt: "", cols: 2, items: [{ html: TXT("Berechne die Summe aus 400, 200 und 50."), e: ["400 + 200 + 50 = [650]"] }, { html: TXT("Addiere 99 zu der Zahl. Die Summe ist 300."), e: ["300 − 99 = [201]"] }] },
    { lv: 2, txt: "", cols: 2, items: [{ html: TXT("Subtrahiere 50 von 700."), e: ["700 − 50 = [650]"] }, { html: TXT("Addiere 318 und 241."), ...SA([318, 241], "+") }] },
    { lv: 2, txt: "Wie heißt die Zahl?", cols: 2, items: [RAT("Die Summe aus 200 und 600.", 800), RAT("Die Differenz aus 900 und 100.", 800)] },
   ], more: "rat" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [FLA("Im Zirkus gibt es 400 Plätze. 300 Plätze sind besetzt.", "Wie viele Plätze sind frei?", "[400] [−] [300] = [100]", "Es sind [100] Plätze frei.")] },
    { lv: 1, txt: "Wie heißt die Zahl?", cols: 2, items: [RAT("Die Zahl ist die Summe aus 600 und 300.", 900), RAT("Subtrahiere 50 von 250.", 200)] },
    { lv: 1, txt: "Plus oder minus? Rechne.", cols: 1, items: [{ html: TXT("Ben hat 80 Murmeln. Er verliert 30."), e: ["80 [−] 30 = [50]"] }] },
    { lv: 1, txt: "Wer bin ich?", cols: 1, items: [RAT("Ich bin um 1 kleiner als 700.", 699)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde die wichtigen Zahlen.", "Ich weiß, ob ich plus oder minus rechne.", "Ich schreibe eine Antwort.", "Ich löse Zahlenrätsel."] },
   ] },
];

const MORE = {
  pm: { cols: 1, n: 1, gen: () => { const a = rnd(2, 8) * 100, b = rnd(1, 9) * 10, p = Math.random() < .5;
    return p ? PM(`Im Garten blühen ${a} Blumen. Es kommen ${b} dazu.`, "Wie viele Blumen blühen jetzt?", a, "+", b, "Antwort: Es blühen jetzt # Blumen.") : PM(`Im Lager sind ${a} Kisten. ${b} Kisten werden abgeholt.`, "Wie viele Kisten sind noch da?", a, "-", b, "Antwort: Es sind noch # Kisten da."); } },
  rat: { cols: 2, n: 2, gen: () => { const a = rnd(1, 6) * 100, b = rnd(1, 9) * 10; return pick([RAT(`Die Summe aus ${a} und ${b}.`, a + b), RAT(`Die Differenz aus ${a} und ${b}.`, a - b), RAT(`Ich bin um 10 größer als ${a}.`, a + 10), RAT(`Ich bin um 1 kleiner als ${a}.`, a - 1)]); } },
};
