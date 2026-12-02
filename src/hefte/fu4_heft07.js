/* Fuchsheft 7 (Klasse 4, Forderheft) · Daten und Zufall
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_7_Daten_und_Zufall.pdf (+ _Loesungen). Seite i = Papierseite i+2. */
const HEFT = {
  id: "fu4heft07", nr: "7", klasse: 4, fuchs: "4", version: 1,
  title: "Daten und Zufall",
  sub: "Diagramme lesen und prüfen, Daten darstellen, alle Möglichkeiten, Wege zählen, Augensummen, Glücksräder, faire Spiele",
  tool: ["zf", "wurf"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Daten und Zufall (Daten erfassen und darstellen, Wahrscheinlichkeiten in Zufallsexperimenten vergleichen); Zahlen und Operationen (Kombinatorik)."],
    ["Didaktischer Kern", "Daten werden kritisch gelesen (irreführende Achsen, Skalierung). Kombinatorische Probleme werden systematisch gelöst. Gewinnchancen werden durch vollständiges Auszählen begründet, statt nur vermutet."],
    ["S. 2–6", "Ablesen mit Skalierung 10 000; Summe 254 000; Trend begründet einschätzen. Abgeschnittene Achse (Basis 50 000): Wirkung vs. Daten. Sinnvolle Skalierung bei großen Zahlen. Kombinationen ohne Reihenfolge (10, 45); Variationen mit Wiederholung (10³, 10⁶). Gitterwege = Pascalsches Dreieck (Bezug Zahlenmauern Heft 4); Baustelle."],
    ["S. 7–11", "36 gleich wahrscheinliche Ergebnisse; Fehlvorstellung „11 so oft wie 12“. Anteile vergleichen: C ½, D ⅜, B ⅓, A ¼. Fairness über Auszählen (21:15, 27:9, 24:12). Empirisches Gesetz der großen Zahlen; Spielerfehlschluss. Galileis Würfelproblem: 25 vs. 27 von 216."],
    ["Interaktive Umsetzung", "Diagramme und Glücksräder als Grafik; Ordnen per Antippen; Wege-Gitter mit Lücken an den Kreuzungen. Würfelexperimente mit dem Material „Würfeln“, Ergebnisse in die Tabelle. Begründungen ins freie Feld mit Fuchs-Lösung zum Vergleich."],
  ],
};
const G = fmtN;
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const JN = (ok, q = "") => ({ choice: { q, opts: ["ja", "nein"], ok: ok ? 0 : 1 } });
/* Säulendiagramm: data [[name, wert]], Achse min..max in step, f = Beschriftung */
const SAE = (data, min, max, step, f = G) => { const W = 50 * data.length + 50, y = v => 140 - (v - min) * 120 / (max - min);
  let s = `<svg viewBox="0 0 ${W} 165" width="${W * 1.25}" style="max-width:100%">`;
  for (let v = min; v <= max; v += step) s += `<line x1="40" x2="${W - 5}" y1="${y(v)}" y2="${y(v)}" stroke="#ddd"/><text x="36" y="${y(v) + 4}" text-anchor="end" font-size="9">${f(v)}</text>`;
  data.forEach(([n, v], i) => { const x = 50 + i * 50; s += `<rect x="${x}" y="${y(v)}" width="28" height="${140 - y(v)}" fill="#e8762c" stroke="#a4511a"/><text x="${x + 14}" y="155" text-anchor="middle" font-size="10">${n}</text>`; });
  return s + `<line x1="40" x2="${W - 5}" y1="140" y2="140" stroke="#333"/></svg>`; };
const KC = { r: "#e06666", b: "#5b9bd5", y: "#f2cf4f", w: "#f4f4f4" };
const PIE = (s, w = 90) => { const n = s.length, R = 45, c = 50, pt = a => `${c + R * Math.sin(a)} ${c - R * Math.cos(a)}`;
  return `<svg viewBox="0 0 100 100" width="${w}" aria-hidden="true">${[...s].map((k, i) => { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; return `<path d="M${c} ${c} L${pt(a)} A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${pt(b)} Z" fill="${KC[k]}" stroke="#888" stroke-width="1"/>`; }).join("")}<circle cx="50" cy="50" r="${R}" fill="none" stroke="#333"/><circle cx="50" cy="50" r="4" fill="#333"/></svg>`; };
/* Wege-Gitter: c Schritte nach rechts, r nach oben, Sperre [x, y] */
const WG = (c, r, sperr) => { const g = []; for (let y = 0; y <= r; y++) { g.push([]); for (let x = 0; x <= c; x++) g[y].push(sperr && x === sperr[0] && y === sperr[1] ? 0 : x && y ? g[y - 1][x] + g[y][x - 1] : x ? g[y][x - 1] : y ? g[y - 1][x] : 1); } return g; };
const WEGZ = (c, r, sperr, lab) => { const g = WG(c, r, sperr);
  return { gt: g.flatMap((row, y) => row.map((v, x) => [r - y, x, sperr && x === sperr[0] && y === sperr[1] ? "✖" : x && y ? `[${v}]` : String(v)])), e: [`Bis Z: [${g[r][c]}] Wege`], lab }; };
const FAIR = (s, fair, a, b) => ({ e: [s, `Lea : Ben = [${a}] : [${b}]`], choice: { q: "", opts: ["fair", "unfair"], ok: fair ? 0 : 1 }, small: true, lab: s.slice(0, 30) });
const SMU = ["sicher", "möglich", "unmöglich"];

const PAGES = [
 /* S. 2 */
 { t: "Diagramme lesen",
   tip: { l: ["Diagramme machen Zahlen sichtbar.", "Fuchs-Forscher schauen aber genau hin."] },
   tasks: [
    { lv: 2, txt: "So viele Menschen besuchten den Zoo in Fuchsstadt.", cols: 1, items: [{ html: SAE([["2019", 42000], ["2020", 18000], ["2021", 26000], ["2022", 51000], ["2023", 57000], ["2024", 60000]], 0, 70000, 10000) }, FT("Wie viel ist ein Kästchen zwischen zwei Linien wert?")] },
    { lv: 2, txt: "Lies ab.", cols: 3, items: [["2019", 42000], ["2020", 18000], ["2021", 26000], ["2022", 51000], ["2023", 57000], ["2024", 60000]].map(([j, v]) => ({ e: [`${j}: [${v}]`] })) },
    { lv: 2, txt: "Beantworte mit dem Diagramm.", cols: 1, items: [{ e: ["am wenigsten Besucher: [2020]", "Anstieg von 2020 bis 2024: [42000]", "alle sechs Jahre zusammen: [254000]"] }] },
    { lv: 3, txt: "Was könnte im Jahr 2020 passiert sein?", cols: 1, items: [N("z. B. Der Zoo war wegen Corona (oder Umbau) lange geschlossen.", "Meine Vermutung …")] },
    { lv: 3, txt: "Der Zoo möchte im nächsten Jahr 70 000 Besucher. Ist das realistisch?", cols: 1, items: [N("Von 2022 bis 2024 kamen jedes Jahr 3 000 bis 6 000 mehr. 70 000 wären 10 000 mehr – ein großer Sprung.", "Begründe mit den Daten …")] },
   ] },
 /* S. 3 */
 { t: "Vorsicht, Diagramm!",
   tip: { l: ["Schau, bei welcher Zahl", "die senkrechte Achse beginnt."] },
   tasks: [
    { lv: 2, txt: "Zwei Zeitungen zeigen dieselben Zahlen: So viele Menschen nutzten den Bus.", cols: 2, items: [{ html: "<b>Zeitung A</b><br>" + SAE([["Jan", 50200], ["Feb", 50700], ["Mär", 51300], ["Apr", 51800]], 50000, 52000, 500) }, { html: "<b>Zeitung B</b><br>" + SAE([["Jan", 50200], ["Feb", 50700], ["Mär", 51300], ["Apr", 51800]], 0, 60000, 10000) }] },
    { lv: 3, txt: "Zeitung A: „Busfahren boomt: Die Zahl hat sich fast verfünffacht!“", cols: 1, items: [JN(false, "Stimmt das?"), { e: ["Januar bis April: nur [1600] mehr"] }, N("Die Säulen sehen verschieden hoch aus, weil die Achse bei 50 000 beginnt. In Wirklichkeit stieg die Zahl nur von 50 200 auf 51 800.", "Begründe …")] },
    { lv: 3, txt: "Warum könnte eine Zeitung oder Firma die Achse so wählen wie Zeitung A?", cols: 1, items: [N("Damit eine kleine Veränderung groß und spektakulär aussieht (z. B. für Werbung).", "Weil …")] },
    { lv: 3, txt: "Ist Diagramm A deshalb „falsch“? Wann ist eine Achse, die nicht bei 0 beginnt, sinnvoll?", cols: 1, items: [N("Nicht falsch, aber irreführend, wenn man nicht genau hinsieht. Sinnvoll, wenn man kleine Unterschiede genau ablesen will – dann muss es deutlich gekennzeichnet sein.", "Meine Meinung …")] },
   ] },
 /* S. 4 */
 { t: "Daten darstellen",
   tip: { l: ["Die größte Zahl muss", "noch auf das Blatt passen."] },
   tasks: [
    { lv: 2, txt: "Einwohner von fünf Städten (gerundet): Ahausen 120 000, Bedorf 450 000, Celle-Nord 80 000, Deststadt 310 000, Emmering 600 000. Dein Blatt hat 30 Kästchen Höhe.", cols: 1, items: [{ choice: { q: "1 Kästchen soll sein:", opts: ["1 000 Einwohner", "20 000 Einwohner", "100 000 Einwohner"], ok: 1 } }, { e: ["Dann ist Emmering [30] Kästchen hoch,", "Ahausen [6] Kästchen hoch."] }] },
    { lv: 2, txt: "Warum ist „1 Kästchen = 1 000 Einwohner“ ungeschickt?", cols: 1, items: [{ e: ["Emmering bräuchte [600] Kästchen."] }] },
    { lv: 2, txt: "Zeichne das Säulendiagramm auf Karopapier.", cols: 1, items: [N("", "Fertig? Schreibe eine Aussage zu deinem Diagramm …")] },
    { lv: 3, txt: "Lilly: „Bedorf hat ungefähr viermal so viele Einwohner wie Ahausen.“", cols: 1, items: [{ e: ["4 · 120 000 = [480000]"], choice: { q: "Bedorf hat …", opts: ["etwas mehr", "etwas weniger"], ok: 1 }, small: true, lab: "viermal" }] },
    { lv: 3, txt: "Mache eine Umfrage in deiner Klasse. Stelle das Ergebnis dar. Schreibe eine wahre und eine falsche Aussage dazu.", cols: 1, items: [N("", "Meine Frage und meine Aussagen …")] },
   ] },
 /* S. 5 */
 { t: "Alle Möglichkeiten",
   tasks: [
    { lv: 2, txt: "5 Eissorten: Vanille, Schoko, Erdbeer, Mango, Zitrone. Ein Becher hat 3 verschiedene Kugeln, die Reihenfolge ist egal.", cols: 1, items: [FT("Kürze die Sorten mit Buchstaben ab. Beginne mit allen Bechern, die Vanille enthalten."), { e: ["Becher mit Vanille: [6]", "alle Becher: [10]"] }] },
    { lv: 3, txt: "Warum gibt es genauso viele Becher mit 3 Kugeln wie mit 2 Kugeln?", cols: 1, items: [N("Bei 3 von 5 Sorten bleiben immer 2 übrig. Zu jedem 3er-Becher gehört genau ein 2er-Becher aus den übrigen Sorten.", "Weil …")] },
    { lv: 2, txt: "Turnier mit 10 Kindern: Jedes spielt genau einmal gegen jedes andere.", cols: 1, items: [{ e: ["10 · [9] = [90]", "jedes Spiel doppelt gezählt: [45] Spiele"] }] },
    { lv: 3, txt: "Zahlenschloss mit Rädchen (Ziffern 0 bis 9), 1 Code pro Sekunde.", cols: 1, items: [{ e: ["3 Rädchen: [1000] Codes", "= [16] min [40] s"] }, { e: ["6 Rädchen: [1000000] Codes"], choice: { q: "Das dauert …", opts: ["etwa 1 Tag", "über 11 Tage", "über 1 Jahr"], ok: 1 }, small: true, lab: "6 Rädchen" }] },
    { lv: 3, txt: "Auf wie viele Arten können sich Kinder in einer Reihe aufstellen?", cols: 2, items: [FT("Wie viele Kinder können ganz vorne stehen? Wie viele dann an zweiter Stelle?"), { e: ["4 Kinder: [24]"] }, { e: ["5 Kinder: [120]"] }] },
   ] },
 /* S. 6 */
 { t: "Wege zählen",
   tip: { l: ["Der Fuchs läuft von S (unten links) nach Z (oben rechts).", "Er geht immer nur nach rechts oder nach oben."] },
   tasks: [
    { lv: 2, txt: "Schreibe an jede Kreuzung, wie viele Wege dorthin führen.", cols: 1, items: [FT("Schreibe an jeden Kreuzungspunkt, wie viele Wege dorthin führen."), WEGZ(2, 2, null, "Gitter 2·2"), WEGZ(3, 2, null, "Gitter 3·2")] },
    { lv: 3, txt: "Wie hängen die Zahlen an den Kreuzungen zusammen?", cols: 1, items: [N("Jede Zahl ist die Summe aus der Zahl links und der Zahl darunter, denn man kommt nur von links oder von unten.", "Erkläre …")] },
    { lv: 3, txt: "Im 4 · 3-Gitter. Rechts: An der Kreuzung ✖ ist eine Baustelle.", cols: 1, items: [WEGZ(4, 3, null, "Gitter 4·3"), WEGZ(4, 3, [1, 1], "Baustelle")] },
    { lv: 3, txt: "Im 4 · 4-Gitter.", cols: 1, items: [FT("Zähle zuerst die Wege bis zur Mitte. Wie viele führen von dort weiter?"), { e: ["alle Wege: [70]", "bis zur Mitte: [6], von der Mitte bis Z: [6]", "durch die Mitte: [36]"] }] },
   ] },
 /* S. 7 */
 { t: "Augensummen",
   tip: { l: ["Stell dir einen roten und", "einen blauen Würfel vor."] },
   tasks: [
    { lv: 2, txt: "Zwei Würfel, die Augen werden addiert. Fülle die Tabelle.", tables: [{ head: ["+", "1", "2", "3", "4", "5", "6"], ex: [], rows: [1, 2, 3, 4, 5, 6].map(a => [String(a), ...[1, 2, 3, 4, 5, 6].map(b => a < 3 ? String(a + b) : `[${a + b}]`)]) }] },
    { lv: 2, txt: "Wie oft kommt jede Summe vor?", tables: [{ head: ["Summe", "Anzahl"], ex: [], rows: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((s, i) => [String(s), i < 1 ? "1" : `[${6 - Math.abs(7 - s)}]`]) }] },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["am häufigsten: [7]"] }, { e: ["am seltensten: [2] und [12]"] }] },
    { lv: 3, txt: "Tim wettet auf die 12, Pia auf die 7.", cols: 1, items: [{ choice: { q: "Wer hat die besseren Chancen?", opts: ["Tim", "Pia", "gleich"], ok: 1 }, e: ["[6]-mal so groß"], small: true, lab: "Wette" }] },
    { lv: 3, txt: "Emil: „Die 11 ist genauso wahrscheinlich wie die 12, man wirft beide nur mit 5 + 6 oder 6 + 6.“", cols: 1, items: [{ e: ["Die 11 fällt auf [2] Arten, die 12 auf [1] Art."] }, N("Die 11 kann als 5 + 6 und als 6 + 5 fallen (zwei verschiedene Würfel), die 12 nur als 6 + 6.", "Was übersieht Emil?")] },
   ] },
 /* S. 8 */
 { t: "Glücksräder",
   tip: { l: ["Wie groß ist der rote Teil", "im Vergleich zum ganzen Rad?"] },
   tasks: [
    { lv: 2, txt: "Vier Glücksräder.", cols: 4, items: [["A", "rwww"], ["B", "rwwrww"], ["C", "rw"], ["D", "rwrwrwww"]].map(([n, s]) => ({ html: `<b>${n}</b><br>${PIE(s, 80)}` })) },
    { lv: 2, txt: "Ordne: größte Chance für Rot zuerst.", cols: 1, items: [{ ord: ORD(["C", "D", "B", "A"], 0, 4), lab: "Räder ordnen" }] },
    { lv: 3, txt: "Ben: „B ist besser als A, weil B zwei rote Felder hat.“", cols: 1, items: [{ e: ["rot bei A: 1 von [4]", "rot bei B: 2 von [6]"], choice: { q: "Stimmt Bens Begründung?", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "Ben" }, N("B ist besser, aber nicht wegen der Anzahl: Bei B ist ein Drittel rot, bei A nur ein Viertel. Es kommt auf den Anteil an.", "Erkläre …")] },
    { lv: 3, txt: "Rot soll doppelt so wahrscheinlich sein wie Blau, Gelb so wahrscheinlich wie Blau. Tippe das passende Rad an.", cols: 1, items: [{ bw: BW(["rrby", "rbyy", "rrbbyy", "rby"].map(s => ({ html: PIE(s, 76) })), [0]), lab: "Rad gestalten" }] },
    { lv: 2, txt: "Sicher, möglich oder unmöglich?", cols: 1, items: [["Mit einem Würfel eine Zahl kleiner als 7 werfen", 0], ["Mit zwei Würfeln die Summe 13 werfen", 2], ["Bei Rad D Rot drehen", 1]].map(([s, k]) => ({ e: [s], choice: { q: "", opts: SMU, ok: k }, small: true, lab: s })) },
   ] },
 /* S. 9 */
 { t: "Faire Spiele",
   tip: { l: ["Fair heißt: Beide haben dieselbe Gewinnchance.", "Zähle in der 6 · 6-Tabelle von Seite 7."] },
   tasks: [
    { lv: 3, txt: "Sind diese Spiele fair? Zähle die günstigen Würfe.", cols: 1, items: [FAIR("Ein Würfel: Lea gewinnt bei gerader Zahl, Ben bei ungerader.", true, 3, 3), FAIR("Zwei Würfel: Lea bei Summe 7 oder mehr, Ben bei weniger als 7.", false, 21, 15), FAIR("Zwei Würfel: Lea bei geradem Produkt, Ben bei ungeradem.", false, 27, 9), FAIR("Zwei Würfel: Lea bei Unterschied 0, 1 oder 2, Ben bei 3, 4 oder 5.", false, 24, 12)] },
    { lv: 3, txt: "Mache das Spiel mit dem Produkt fair. Ändere die Regel.", cols: 1, items: [N("z. B. Ben bekommt bei ungeradem Produkt 3 Punkte, Lea bei geradem nur 1 Punkt (27 · 1 = 9 · 3).", "Meine Regel …")] },
    { lv: 3, txt: "Erfinde selbst ein faires Spiel mit zwei Würfeln.", cols: 1, items: [N("z. B. Lea gewinnt bei gerader Summe, Ben bei ungerader (je 18 Möglichkeiten).", "Mein Spiel …")] },
    { lv: 3, txt: "Anna gewinnt bei Summe 2 bis 5, Ben bei 6 bis 8, Cem bei 9 bis 12.", cols: 1, items: [{ e: ["Anna: [10]", "Ben: [16]", "Cem: [10]"], ...JN(false, "Ist das fair?"), small: true, lab: "drei Kinder" }] },
   ] },
 /* S. 10 */
 { t: "Würfeln und Zählen",
   tasks: [
    { lv: 2, txt: "Würfle 60-mal mit dem Material „Würfeln“ (Knopf „10-mal“). Schreibe deine Anzahlen auf.", cols: 1, items: [N("Jede Augenzahl kommt ungefähr 10-mal, aber selten genau 10-mal.", "1: … 2: … 3: … 4: … 5: … 6: …")] },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["erwartet: jede Zahl ungefähr [10]-mal"] }, N("Der Zufall verteilt nicht genau gleich. Bei wenigen Würfen sind die Abweichungen groß.", "Warum stimmt es nicht genau?")] },
    { lv: 3, txt: "Die ganze Klasse würfelt 1 500-mal.", cols: 1, items: [{ e: ["erwartet: jede Zahl etwa [250]-mal"] }, N("Bei vielen Würfen liegen alle Zahlen näher an einem Sechstel.", "Was beobachtest du?")] },
    { lv: 3, txt: "Jonas hat fünfmal hintereinander eine 6 gewürfelt: „Jetzt kommt bestimmt keine 6 mehr.“", cols: 1, items: [JN(false, "Hat er recht?"), N("Der Würfel hat kein Gedächtnis. Die Chance für eine 6 ist bei jedem Wurf gleich.", "Begründe …")] },
    { lv: 3, txt: "Eine Münze wird zweimal geworfen.", cols: 1, items: [{ choice: { q: "Wahrscheinlicher ist:", opts: ["zweimal Kopf", "einmal Kopf, einmal Zahl", "gleich"], ok: 1 }, e: ["[2]-mal so groß"], small: true, lab: "Münze" }] },
   ] },
 /* S. 11 */
 { t: "Forscherseite: Das Rätsel des Fürsten",
   tip: { l: ["Mit drei Würfeln gibt es für 9 und 10 gleich viele Zerlegungen.", "Trotzdem fällt die 10 öfter. Galilei hat das Rätsel gelöst."] },
   tasks: [
    { lv: 3, txt: "Zerlegungen mit drei Würfeln (ohne Reihenfolge).", cols: 1, items: [{ e: ["Summe 9: [6] Zerlegungen", "Summe 10: [6] Zerlegungen"] }] },
    { lv: 3, txt: "Mit einem roten, blauen und grünen Würfel: Auf wie viele Arten kann es fallen?", cols: 1, items: [FT("Bei drei verschiedenen Zahlen kann jede auf dem roten Würfel liegen …"), { e: ["6+2+1: [6] Arten", "5+2+2: [3] Arten", "3+3+3: [1] Art"] }] },
    { lv: 3, txt: "Zähle alle Würfe.", tables: [{ head: ["Summe 9", "Arten", "Summe 10", "Arten"], ex: [], rows: [["6+2+1", "6", "6+3+1", "6"], ["5+3+1", "[6]", "6+2+2", "[3]"], ["5+2+2", "[3]", "5+4+1", "[6]"], ["4+4+1", "[3]", "5+3+2", "[6]"], ["4+3+2", "[6]", "4+4+2", "[3]"], ["3+3+3", "[1]", "4+3+3", "[3]"], ["zusammen", "[25]", "zusammen", "[27]"]] }] },
    { lv: 3, txt: "Alle Würfe mit drei farbigen Würfeln.", cols: 1, items: [{ e: ["6 · 6 · 6 = [216]", "am häufigsten: [10] und [11]"] }] },
   ] },
 /* S. 12 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 1, items: [WEGZ(3, 1, null, "Check Wege"), { e: ["Summe 8 mit zwei Würfeln: [5] Arten"] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Diagramme genau lesen", "irreführende Diagramme erkennen", "eine passende Einteilung für ein Diagramm wählen", "alle Möglichkeiten systematisch finden", "Wege im Gitter zählen", "Gewinnchancen vergleichen und begründen", "faire Spiele erkennen und erfinden"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
