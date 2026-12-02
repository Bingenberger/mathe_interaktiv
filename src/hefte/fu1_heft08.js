/* Fuchsheft 8 (Klasse 1, Forderheft) · Größen & Sachsituationen
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft8_Groessen_und_Sachsituationen.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). Geld in Cent (GELD, GELDL), Uhr (UHR, UHRL), LINEAL Strich am Lineal (SVG). */
const HEFT = {
  id: "fu1heft08", nr: "8", klasse: 1, fuchs: "1", version: 1,
  title: "Größen & Sachsituationen",
  sub: "Geld, Zeit, Längen und Sachaufgaben",
  tool: ["geld", "uhr"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Größen in Sachsituationen: Geld legen und einkaufen, volle Stunden und Zeitspannen, Wochentage, Längen messen, wichtige und fehlende Angaben, eigene Fragen und Rechengeschichten, Knobel-Sachaufgaben. Zahlenraum bis 20; Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Größen und Messen: Größenvorstellungen (Geld, Zeit, Länge), mit Größen in Sachsituationen umgehen, Messen mit nichtstandardisierten und standardisierten Einheiten · Modellieren: relevante Informationen entnehmen, fehlende oder überflüssige Angaben erkennen, Fragen und Rechengeschichten entwickeln · Problemlösen durch Zeichnen und Probieren."],
    ["Material", "Spielgeld (1 €, 2 €, Scheine), Lernuhr, Lineal, Büroklammern, Kalender."],
    ["S. 2–3", "Geldwerte bündeln; Grenzen begründen (mit 3 Stück mindestens 3 €). Mehrschrittige Einkaufsaufgaben, Aufgabe 3 rückwärts. Spielgeld bereitstellen."],
    ["S. 4–6", "Volle Stunden und Zeitspannen; kleiner Zeiger = Stunde, ein Tag hat 2-mal 12 Stunden. Zyklische Struktur der Woche (Rest beim Teilen durch 7 ohne Fachbegriff); S. 5 Aufgabe 4 ist bewusst offen: Zählweise diskutieren. Messen: Einheit und Maßzahl (umgekehrte Proportionalität)."],
    ["S. 7–10", "Modellierungskreislauf: Relevanz, fehlende Informationen, Fragen formulieren, Geschichten erfinden. Klassische Knobelaufgaben – Zeichnungen einfordern; typische Fehler: 5 statt 3 Tage, 5 statt 4 Schnitte. Zerlegen mit 1 und 2: Anzahl = Hälfte (abgerundet) + 1; Muster 1, 2, 2, 3, 3, …"],
    ["Interaktive Umsetzung", "Münzen und Scheine antippen, bis der Betrag stimmt (teils mit vorgegebener Stückzahl). Zeiger einstellen, Antworten antippen, Zahlen eintippen. Die Striche werden an einem abgebildeten Lineal abgelesen, da Bildschirmgrößen verschieden sind; das Messen mit dem echten Lineal geschieht auf Papier."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const GA = [2000, 1000, 500, 200, 100];
const LEG3 = (t, n) => ({ html: `<div class="k1txt">Lege <b>${t / 100} €</b> mit <b>${n}</b> Stück.</div>`, geld: GELDL(t, GA, null, n), lab: `${t / 100} € mit ${n}` });
const JN = (q, ok) => ({ choice: { q, opts: ["ja", "nein"], ok: ok ? 0 : 1 }, small: true, lab: q });
const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const TAG = (q, d) => ({ choice: { q, opts: TAGE, ok: d }, small: true, lab: q });
const AB2 = h => ({ uhr: UHR(h, 0), e: [`[${h}] Uhr`, `2 Stunden später: [${(h + 1) % 12 + 1}] Uhr`], small: true, lab: `${h} Uhr` });
const STZ = (t, h) => ({ html: `<div class="k1txt"><b>${t}</b></div>`, uhr: UHRL(h, 0, "beide"), small: true, lab: t });
const LINEAL = (L, name) => { const u = 30; let s = `<rect x="10" y="30" width="${15 * u + 10}" height="30" fill="#fff3c4" stroke="#8d6e63"/>`;
  for (let k = 0; k <= 15; k++) s += `<line x1="${15 + k * u}" y1="30" x2="${15 + k * u}" y2="${k % 5 ? 40 : 46}" stroke="#555"/><text x="${15 + k * u}" y="56" text-anchor="middle" font-size="12" fill="#333">${k}</text>`;
  s += `<line x1="15" y1="20" x2="${15 + L * u}" y2="20" stroke="#e0524f" stroke-width="5" stroke-linecap="butt"/><text x="2" y="24" font-size="13" font-weight="700" fill="#333">${name}</text>`;
  return `<svg viewBox="0 0 ${15 * u + 30} 64" style="width:min(${15 * u + 30}px,100%);height:auto" role="img" aria-label="Strich ${name} an einem Lineal">${s}</svg>`; };
const WAREN = `<table class="tabw" style="width:auto"><tr><th>⚽ Ball</th><th>📘 Buch</th><th>✏️ Stift</th><th>🧩 Puzzle</th><th>🚗 Auto</th></tr><tr><td>7 €</td><td>9 €</td><td>2 €</td><td>12 €</td><td>5 €</td></tr></table>`;

const PAGES = [
 /* S. 2 */
 { t: "Geld legen",
   tip: { l: ["Unser Geld: 1 €, 2 €, 5 €, 10 €, 20 €."] },
   tasks: [
    { lv: 2, txt: "Lege 8 € auf verschiedene Arten. Die Anzahl der Stücke ist jedes Mal anders.", cols: 2, items: [LEG3(800, 3), LEG3(800, 4), LEG3(800, 5), LEG3(800, 6)] },
    { lv: 2, txt: "Lege mit möglichst wenigen Münzen und Scheinen.", cols: 3, items: [LEG3(1300, 3), LEG3(1700, 3), LEG3(1900, 4)] },
    { lv: 3, txt: "Kannst du den Betrag mit genau 3 Münzen oder Scheinen legen?", cols: 2, items: [JN("4 €:", 1), JN("9 €:", 1), JN("20 €:", 1), JN("2 €:", 0)] },
    { lv: 3, txt: "Welche Beträge bis 20 € kann man nicht mit genau 3 Stück legen? Erkläre.", cols: 1, items: [N("", "1 € und 2 €: Drei Münzen sind mindestens 1 + 1 + 1 = 3 €. Auch 10 €, 18 € und 19 € gehen nicht.")] },
    { lv: 2, txt: "Wie viel Geld ist das?", cols: 2, items: [{ geld: GELD([1000, 500, 200, 100]), e: ["[18] €"], small: true, lab: "Geld 1" }, { geld: GELD([500, 500, 200, 200, 200]), e: ["[16] €"], small: true, lab: "Geld 2" }] },
    { lv: 2, txt: "Wie viele 2-€-Münzen bekommst du für einen 10-€-Schein?", cols: 1, items: [{ e: ["[5] Münzen"], lab: "Wechseln" }] },
   ], more: "geld" },
 /* S. 3 */
 { t: "Einkaufen",
   tasks: [
    { lv: 2, txt: "Lena hat 15 €. Sie kauft zwei Sachen. Was kann sie kaufen? Tippe alle passenden an.", cols: 1, items: [{ html: WAREN, bw: BW([{ txt: "Ball + Auto" }, { txt: "Puzzle + Stift" }, { txt: "Ball + Buch" }, { txt: "Buch + Auto" }, { txt: "Puzzle + Auto" }], [0, 1, 3]), lab: "Lena kauft" }] },
    { lv: 2, txt: "Tom kauft einen Ball und ein Auto. Er bezahlt mit einem 20-€-Schein. Wie viel Geld bekommt er zurück?", cols: 1, items: [{ e: ["7 + 5 = [12]", "20 − [12] = [8]", "Rückgeld: [8] €"], small: true, lab: "Tom" }] },
    { lv: 3, txt: "Mia kauft zwei Sachen. Sie bezahlt mit 20 € und bekommt genau 4 € zurück. Was hat sie gekauft?", cols: 1, items: [{ choice: { q: "", opts: ["Ball und Buch", "Puzzle und Auto", "Buch und Auto"], ok: 0 }, lab: "Mia" }, N("Wie hast du es herausgefunden?", "Sie gibt 16 € aus. Nur 7 + 9 = 16.")] },
    { lv: 3, txt: "Was ist teurer: 3 Stifte oder 1 Auto? Wie viel teurer?", cols: 1, items: [{ choice: { q: "teurer:", opts: ["3 Stifte", "1 Auto"], ok: 0 }, e: ["um [1] € teurer"], lab: "Stifte Auto" }] },
    { lv: 2, txt: "Paul hat 10 €. Er möchte das Puzzle kaufen. Jede Woche bekommt er 1 € dazu. Nach wie vielen Wochen kann er es kaufen?", cols: 1, items: [{ e: ["Es fehlen [2] €. Nach [2] Wochen."], lab: "Paul" }] },
    { lv: 3, txt: "Erfinde eine eigene Einkaufsaufgabe mit diesen Preisen.", cols: 1, items: [N("", "Eigene Aufgabe – ein anderes Kind rechnet.", "Meine Aufgabe: …")] },
   ] },
 /* S. 4 */
 { t: "Die Uhr",
   tasks: [
    { lv: 2, txt: "Wie spät ist es? Und wie spät ist es 2 Stunden später?", cols: 2, items: [AB2(3), AB2(7), AB2(11), AB2(12)] },
    { lv: 2, txt: "Stelle die Zeiger ein.", cols: 3, items: [STZ("1 Stunde vor 9 Uhr", 8), STZ("3 Stunden nach 11 Uhr", 2), STZ("genau zwischen 4 und 8 Uhr", 6)] },
    { lv: 3, txt: "Der Film beginnt um 4 Uhr und dauert 2 Stunden. Der Heimweg dauert 1 Stunde. Lena soll um 7 Uhr zu Hause sein. Schafft sie es?", cols: 1, items: [JN("", 1), N("Erkläre.", "Der Film ist um 6 Uhr zu Ende, zu Hause ist sie um 7 Uhr – genau pünktlich.")] },
    { lv: 3, txt: "Wie oft zeigt der kleine Zeiger an einem ganzen Tag (Tag und Nacht) genau auf die 3?", cols: 1, items: [{ e: ["[2]-mal"], lab: "kleiner Zeiger" }, N("Wann?", "Um 3 Uhr nachts und um 15 Uhr (3 Uhr nachmittags).")] },
    { lv: 2, txt: "Lea ist von 8 Uhr bis 12 Uhr in der Schule. Am Dienstag bleibt sie bis 1 Uhr. Wie viele Stunden sind es?", cols: 1, items: [{ e: ["Montag: [4] Stunden   Dienstag: [5] Stunden"], lab: "Schulstunden" }] },
   ], more: "uhr" },
 /* S. 5 */
 { t: "Tage und Wochen",
   tip: { l: ["Montag – Dienstag – Mittwoch – Donnerstag –", "Freitag – Samstag – Sonntag"] },
   tasks: [
    { lv: 2, txt: "Heute ist Montag. Welcher Tag ist …", cols: 2, items: [TAG("in 3 Tagen?", 3), TAG("in 7 Tagen?", 0), TAG("vor 2 Tagen?", 5), TAG("in 9 Tagen?", 2)] },
    { lv: 3, txt: "Ben hat in 10 Tagen Geburtstag. Heute ist Mittwoch. An welchem Wochentag hat er Geburtstag?", cols: 1, items: [TAG("", 5)] },
    { lv: 3, txt: "Warum ist nach 7 Tagen immer wieder derselbe Wochentag?", cols: 1, items: [N("", "Eine Woche hat 7 Tage. Dann fängt sie von vorne an.")] },
    { lv: 2, txt: "Die Ferien beginnen an einem Samstag und dauern 2 Wochen. Wie viele Tage sind das? An welchem Tag ist der letzte Ferientag?", cols: 1, items: [{ e: ["[14] Tage"], small: true, lab: "Ferientage" }, TAG("letzter Ferientag:", 4)] },
    { lv: 2, txt: "Heute ist Freitag. Wie viele Tage sind es bis Dienstag? Wie viele Schultage (Montag bis Freitag) haben 2 Wochen?", cols: 1, items: [{ e: ["bis Dienstag: [4] Tage", "Schultage: [10]"], small: true, lab: "Tage zählen" }] },
    { lv: 3, txt: "Ein Monat hat 30 Tage. Wie viele Sonntage kann er höchstens haben?", cols: 1, items: [{ e: ["[5] Sonntage"], lab: "Sonntage" }, N("Erkläre.", "4 Wochen sind 28 Tage. Es bleiben 2 Tage – einer davon kann ein Sonntag sein.")] },
   ], more: "tag" },
 /* S. 6 */
 { t: "Längen",
   tasks: [
    { lv: 2, txt: "Lies am Lineal ab. Wie lang sind die Striche?", cols: 1, items: [{ html: LINEAL(5, "A"), e: ["A: [5] cm"], small: true, lab: "Strich A" }, { html: LINEAL(12, "B"), e: ["B: [12] cm"], small: true, lab: "Strich B" }, { html: LINEAL(8, "C"), e: ["C: [8] cm"], small: true, lab: "Strich C" }] },
    { lv: 2, txt: "Wie viel länger ist B als A? Wie lang sind A und C zusammen?", cols: 1, items: [{ e: ["B ist [7] cm länger.", "A und C zusammen: [13] cm"], small: true, lab: "vergleichen" }] },
    { lv: 3, txt: "Tim misst den Tisch mit Büroklammern: 8 Klammern. Ana misst mit Stiften: 2 Stifte. Wer hat recht?", cols: 1, items: [{ choice: { q: "", opts: ["Tim", "Ana", "beide"], ok: 2 }, lab: "Tim und Ana" }, N("Erkläre.", "Ein Stift ist so lang wie 4 Klammern. Mit kleineren Dingen braucht man mehr davon.")] },
    { lv: 3, txt: "Ein Strich soll 3 cm länger sein als Strich C. Wie lang ist er?", cols: 1, items: [{ e: ["[11] cm"], lab: "länger als C" }] },
    { lv: 2, txt: "Schätze zuerst. Miss dann mit dem Lineal: deinen Daumen, deine Hand, deinen Bleistift.", cols: 1, items: [N("", "Eigene Werte – vergleiche Schätzung und Messung.", "Daumen: geschätzt … cm, gemessen … cm")] },
   ] },
 /* S. 7 */
 { t: "Was ist wichtig?",
   tasks: [
    { lv: 2, txt: "Im gelben Bus sitzen 12 Kinder. Der Busfahrer heißt Herr Kurz. An der Haltestelle steigen 5 Kinder aus und 3 Kinder ein. Wie viele Kinder sitzen jetzt im Bus?", cols: 1, items: [{ bw: BW([{ txt: "gelber Bus" }, { txt: "12 Kinder" }, { txt: "Herr Kurz" }, { txt: "5 steigen aus" }, { txt: "3 steigen ein" }], [0, 2]), lab: "unwichtig" }, { e: ["12 − [5] + [3] = [10]", "Es sitzen [10] Kinder im Bus."], small: true, lab: "Bus rechnen" }] },
    { lv: 3, txt: "Lisa kauft Äpfel. Sie bezahlt mit einem 10-€-Schein. Wie viel Geld bekommt sie zurück? Was musst du noch wissen?", cols: 1, items: [N("", "Wie viel die Äpfel kosten (Preis und Anzahl).")] },
    { lv: 3, txt: "Auf dem Spielplatz spielen 9 Jungen und 7 Mädchen. Kann man diese Fragen beantworten?", cols: 2, items: [JN("Wie viele Kinder spielen dort?", 1), JN("Wie alt sind die Kinder?", 0), JN("Wie viele Jungen mehr als Mädchen sind es?", 1), JN("Wie lange spielen sie?", 0)] },
    { lv: 3, txt: "Im Korb sind 9 Äpfel und 4 Birnen. Frage: Wie viele Äpfel mehr als Birnen sind es? Tim rechnet 9 + 4 = 13. Was ist falsch?", cols: 1, items: [N("", "Er hat zusammengezählt. Gefragt ist der Unterschied."), { e: ["Richtig: 9 − 4 = [5]. Es sind [5] Äpfel mehr."], lab: "Unterschied" }] },
   ] },
 /* S. 8 */
 { t: "Fragen und Geschichten",
   tasks: [
    { lv: 3, txt: "Im Hasenstall sind 6 weiße und 8 braune Hasen. 4 Hasen schlafen. Beantworte die Fragen mit Rechnen.", cols: 1, items: [{ e: ["Wie viele Hasen sind es? 6 + 8 = [14]", "Wie viele sind wach? [14] − 4 = [10]", "Braune mehr als weiße? 8 − 6 = [2]"], small: true, lab: "Hasen" }, N("Eigene Frage:", "Zum Beispiel: Wie viele weiße Hasen sind wach, wenn 2 weiße schlafen?", "Meine Frage: …")] },
    { lv: 2, txt: "Ole hat 15 Murmeln. Er verliert 6. Dann findet er 2 wieder. Welche Rechnung passt?", cols: 1, items: [{ choice: { q: "", opts: ["15 + 6 + 2", "15 − 6 + 2", "15 − 6 − 2"], ok: 1 }, lab: "Ole" }] },
    { lv: 3, txt: "Erfinde eine Rechengeschichte zu 13 − 5.", cols: 1, items: [N("", "Zum Beispiel: Auf dem Ast sitzen 13 Vögel. 5 fliegen weg. Wie viele sitzen noch dort?", "Meine Geschichte: …")] },
    { lv: 3, txt: "Erfinde eine Rechengeschichte, zu der 8 + 4 und 4 + 8 passen. Warum passen beide?", cols: 1, items: [N("", "Es ist egal, welche Zahl man zuerst nimmt – Tauschaufgabe.", "Meine Geschichte: …")] },
   ] },
 /* S. 9 */
 { t: "Knobel-Sachaufgaben",
   tasks: [
    { lv: 3, txt: "Auf dem Bauernhof sind Hühner und Kühe. Es sind 5 Tiere mit zusammen 14 Beinen. Wie viele Hühner und Kühe sind es?", cols: 1, items: [FT("Male 5 Tiere mit je 2 Beinen. Wie viele Beine fehlen noch?"), { e: ["[3] Hühner und [2] Kühe"], lab: "Bauernhof" }] },
    { lv: 3, txt: "Eine Schnecke will auf eine 5 m hohe Mauer. Am Tag kriecht sie 3 m hoch, in der Nacht rutscht sie 2 m runter. An welchem Tag ist sie oben?", cols: 1, items: [{ e: ["Am [3]. Tag"], lab: "Schnecke" }, N("Wie hast du es herausgefunden?", "Tag 1: 3 m, Nacht: 1 m. Tag 2: 4 m, Nacht: 2 m. Tag 3: 5 m – oben!")] },
    { lv: 2, txt: "Tom steht auf der 7. Stufe einer Treppe. Er geht 4 Stufen hoch und dann 6 Stufen runter. Auf welcher Stufe steht er?", cols: 1, items: [{ e: ["7 + 4 − 6 = [5]", "Stufe [5]"], small: true, lab: "Treppe" }] },
    { lv: 3, txt: "Ein Brett ist 10 m lang. Wie oft musst du sägen, damit du 5 gleiche Stücke bekommst?", cols: 1, items: [{ e: ["[4]-mal"], lab: "Sägen" }, N("Erkläre.", "Für 5 Stücke braucht man nur 4 Schnitte. Zeichnen hilft!")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Auf wie viele Arten kannst du Beträge", "nur mit 1-€- und 2-€-Münzen legen?"], eq: "4 € = 2 + 2 = 2 + 1 + 1 = 1 + 1 + 1 + 1 → 3 Arten" },
   tasks: [
    { lv: 2, txt: "Lege mit Münzen und zähle die Möglichkeiten.", cols: 2, items: [{ e: ["1 €: [1] Art", "2 €: [2] Arten", "3 €: [2] Arten", "4 €: [3] Arten"], small: true, lab: "Tabelle 1" }, { e: ["5 €: [3] Arten", "6 €: [4] Arten", "7 €: [4] Arten", "8 €: [5] Arten"], small: true, lab: "Tabelle 2" }] },
    { lv: 3, txt: "Was fällt dir in der Tabelle auf?", cols: 1, items: [N("", "Jede Zahl kommt zweimal vor: 1, 2, 2, 3, 3, 4, 4, 5. Bei geraden Beträgen kommt eine Art dazu.")] },
    { lv: 3, txt: "Sage voraus, ohne zu legen:", cols: 3, items: [{ e: ["10 €: [6]"], small: true }, { e: ["11 €: [6]"], small: true }, { e: ["20 €: [11]"], small: true }] },
    { lv: 3, txt: "Warum kommt bei 4 € eine neue Art dazu, bei 5 € aber nicht?", cols: 1, items: [N("", "Bei 4 € kann man eine 2-€-Münze mehr nehmen (2 + 2). Bei 5 € bleibt immer 1 € übrig – es geht nicht mit einer 2 mehr.")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Lege 14 € mit 3 Stück. Wie spät ist es 2 Stunden später?", cols: 2, items: [LEG3(1400, 3), AB2(5)] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich lege Geldbeträge auf verschiedene Arten.", "Ich rechne beim Einkaufen.", "Ich lese die Uhr und rechne mit Stunden.", "Ich rechne mit Wochentagen.", "Ich messe und vergleiche Längen.", "Ich finde wichtige Angaben und eigene Fragen."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  geld: { cols: 2, n: 2, gen: () => { const t = rnd(6, 19) * 100; return { html: `<div class="k1txt">Lege <b>${t / 100} €</b>.</div>`, geld: GELDL(t, GA, 6), lab: `Lege ${t / 100} €` }; } },
  uhr: { cols: 2, n: 2, gen: () => AB2(rnd(1, 12)) },
  tag: { cols: 2, n: 2, gen: () => { const h = rnd(0, 6), d = rnd(2, 12); return TAG(`Heute ist ${TAGE[h]}. In ${d} Tagen ist …`, (h + d) % 7); } },
};
