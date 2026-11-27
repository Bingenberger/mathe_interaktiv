/* Fuchsheft 2 (Klasse 3, Forderheft) · Rechen-Forscher Plus und Minus
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft2_Rechen-Forscher_Plus_Minus.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft02", nr: "2", klasse: 3, fuchs: "3", version: 1,
  title: "Rechen-Forscher Plus und Minus",
  sub: "Rechenwege vergleichen, Muster entdecken, Ergebnisse begründen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Zahlen und Operationen (Rechenoperationen verstehen, Rechenstrategien flexibel nutzen); Muster und Strukturen."],
    ["Didaktischer Kern", "Operative Beziehungen (Konstanz der Summe/Differenz, Spiegelzahlen) werden entdeckt und begründet; flexible Rechenwege werden reflektiert statt nur angewendet."],
    ["S. 2–6", "Fehler über die Musterstruktur finden, nicht durch Nachrechnen. Konstanz der Differenz am Zahlenstrahl; typische Fehlvorstellung bei Hilfsaufgaben (Korrektur in die falsche Richtung). Spiegelzahldifferenz = 99 · (H − E). Ziffernpuzzle: 8 Lösungen; 999 unmöglich (Paare mit Summe 9). Fehlermuster „kleinere von größerer Ziffer“."],
    ["S. 7–10", "Zauberzahl = 3 · Mittelzahl; +20 je Feld → +60 je Summe. Summe-Differenz-Probleme ohne Algebra (Ausgleich), Paritätsargument. Überschlag und Einerziffer als Kontrolle. Kaprekar-Routine: höchstens 6 Schritte bis 495."],
    ["Interaktive Umsetzung", "Wo es mehrere Lösungen gibt, ist ein Teil vorgegeben, damit geprüft werden kann. Begründungen schreiben die Kinder ins freie Feld und vergleichen danach mit der Fuchs-Erklärung (nicht bewertet). Der Zahlenstrahl-Bogen (S. 3) wird auf Papier gezeichnet."],
  ],
};
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const SHOW = l => `<div class="sbox" style="font-size:19px;line-height:1.6">${l.join("<br>")}</div>`;
const QD = (g, given, lab) => ({ gt: g.flatMap((r, ri) => r.map((v, ci) => [ri, ci, given.includes(v) ? String(v) : `[${v}]`])), lab });
const SPIEGEL = n => +[...String(n)].reverse().join("");
const ML = [[100, 350, 300], [450, 250, 50], [200, 150, 400]], MR = [[360, 220, 320], [260, 300, 340], [280, 380, 240]];
const WEGE = ["Hilfsaufgabe", "Verdoppeln", "Ergänzen", "stellenweise", "schrittweise"];
const KAP = n => { const d = [...String(n).padStart(3, "0")].sort(), k = +d.join(""), g = +[...d].reverse().join(""); return [g, k, g - k]; };

const PAGES = [
 /* S. 2 */
 { t: "Entdeckerpäckchen Plus",
   tip: { l: ["Entdeckerpäckchen verraten ihr Geheimnis, wenn du die Aufgaben miteinander vergleichst."] },
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 2, items: [{ e: [345, 355, 365, 375].map(a => `${a} + ${600 - a} = [600]`).concat(["[385] + [215] = [600]"]), lab: "Päckchen 600" }, { e: [450, 460, 470, 480].map((a, i) => `${a} + ${150 + 10 * i} = [${600 + 20 * i}]`).concat(["[490] + [190] = [680]"]), lab: "Päckchen +20" }] },
    { lv: 2, txt: "Was fällt dir auf?", cols: 1, items: [{ choice: { q: "Links bleibt die Summe gleich, weil", opts: ["die erste Zahl 10 größer und die zweite 10 kleiner wird", "beide Zahlen 10 größer werden"], ok: 0 } }, { choice: { q: "Rechts wird die Summe jedes Mal größer um", opts: ["10", "20", "100"], ok: 1 } }] },
    { lv: 3, txt: "In diesem Päckchen hat sich Nele zweimal verrechnet. Finde die Fehler, ohne jede Aufgabe neu zu rechnen.", cols: 1, items: [FT("Wenn eine Zahl um 10 größer wird und die andere um 10 kleiner – was passiert dann mit der Summe?"), { html: SHOW(["214 + 386 = 600", "224 + 376 = 600", "234 + 366 = 610", "244 + 356 = 600", "254 + 336 = 590"]), e: ["3. Zeile richtig: 234 + 366 = [600]", "5. Zeile richtig: 254 + [346] = 600"], small: true, lab: "Neles Fehler" }] },
    { lv: 2, txt: "Rechne geschickt. Zeige, wie du die Aufgabe veränderst.", cols: 2, items: [[398, 247, 400], [596, 278, 600], [499, 389, 500], [197, 455, 200]].map(([a, b, r]) => ({ e: [`${a} + ${b} = [${r}] + [${b - (r - a)}] = [${a + b}]`], small: true })) },
    { lv: 3, txt: "Erfinde ein eigenes Entdeckerpäckchen mit 4 Aufgaben. Die Summe soll immer 750 sein. Beginne mit 300 + 450.", cols: 1, items: [{ e: ["300 + 450 = 750", "310 + [440] = 750", "320 + [430] = 750", "330 + [420] = 750"], lab: "Päckchen 750" }] },
   ], more: "pk" },
 /* S. 3 */
 { t: "Entdeckerpäckchen Minus",
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 2, items: [{ e: [600, 610, 620, 630].map(a => `${a} − ${a - 250} = [250]`).concat(["[640] − [390] = [250]"]), lab: "Minus 250" }, { e: [125, 135, 145, 155].map(b => `500 − ${b} = [${500 - b}]`).concat(["500 − [165] = [335]"]), lab: "Minus 500" }] },
    { lv: 2, txt: "Was fällt dir auf?", cols: 1, items: [{ choice: { q: "Links bleibt der Unterschied 250, weil", opts: ["beide Zahlen um 10 größer werden", "nur die erste Zahl größer wird"], ok: 0 } }, { choice: { q: "Rechts wird die zweite Zahl um 10 größer. Das Ergebnis wird", opts: ["um 10 größer", "um 10 kleiner", "gleich"], ok: 1 } }] },
    { lv: 3, txt: "Zeige am Zahlenstrahl, warum 620 − 370 dasselbe Ergebnis hat wie 600 − 350.", cols: 1, items: [FT("Markiere beide Zahlen und zeichne den Abstand als Bogen."), ZS(300, 700, [350, 600, 370, 620], { step: 10, lab: [300, 400, 500, 600, 700] }), N("Beide Zahlen rücken um 20 nach rechts. Der Abstand zwischen ihnen bleibt gleich: 250.", "Erkläre …")] },
    { lv: 2, txt: "Rechne geschickt: Verändere beide Zahlen gleich.", cols: 2, items: [[512, 298, 300], [803, 397, 400], [731, 199, 200], [645, 248, 250]].map(([a, b, r]) => ({ e: [`${a} − ${b} = [${a + r - b}] − [${r}] = [${a - b}]`], small: true })) },
    { lv: 3, txt: "Tim rechnet 512 − 298 so: „512 − 300 = 212. Ich habe 2 zu viel abgezogen, also 212 − 2 = 210.“", cols: 1, items: [{ choice: { q: "Was hat Tim falsch gemacht?", opts: ["Er muss die 2 wieder dazugeben: 212 + 2.", "Er hätte 512 − 200 rechnen müssen.", "Tim hat recht."], ok: 0 }, e: ["richtig: 212 + 2 = [214]"], small: true, lab: "Tim" }] },
   ], more: "pk" },
 /* S. 4 */
 { t: "Spiegelzahlen",
   tip: { l: ["Spiegelzahl: Die Ziffern werden rückwärts gelesen.", "Aus 732 wird 237."] },
   tasks: [
    { lv: 2, txt: "Bilde die Spiegelzahl und subtrahiere: große Zahl minus kleine Zahl.", cols: 3, items: [732, 851, 641, 413, 962, 875].map(n => ({ e: [`${n} − [${SPIEGEL(n)}] = [${n - SPIEGEL(n)}]`], small: true })) },
    { lv: 3, txt: "Bei 732 − 237 und 641 − 146 kommt dasselbe heraus. Finde zwei weitere Aufgaben mit dem Ergebnis 495.", cols: 1, items: [{ choice: { q: "Die Hunderterziffer ist immer", opts: ["um 5 größer als die Einerziffer", "doppelt so groß wie die Einerziffer", "gleich der Zehnerziffer"], ok: 0 } }, { e: ["853 − [358] = [495]", "621 − [126] = [495]"], small: true, lab: "weitere 495" }] },
    { lv: 2, txt: "Die Hunderterziffer ist um so viel größer als die Einerziffer. Fülle die Tabelle.", tables: [{ head: ["Unterschied", "1", "2", "3", "4", "5", "6", "7", "8"], ex: [], rows: [["Ergebnis", ...range(1, 8).map(k => `[${99 * k}]`)]] }] },
    { lv: 3, txt: "Was fällt dir an den Ergebnissen auf? Finde mindestens zwei Entdeckungen.", cols: 1, items: [FT("Nutze deine Aufgaben aus Nr. 1."), { choice: { q: "Die Zehnerziffer ist immer", opts: ["0", "5", "9"], ok: 2 } }, N("Hunderter- und Einerziffer ergeben zusammen 9. Von einem Ergebnis zum nächsten sind es immer 99 mehr.", "Meine Entdeckungen: …")] },
    { lv: 3, txt: "Warum spielt die Zehnerziffer keine Rolle? Erkläre an 851 − 158.", cols: 1, items: [N("Beide Zahlen haben 5 Zehner. Die Zehner sind gleich und heben sich weg. Nur Hunderter und Einer zählen.", "Erkläre …")] },
   ], more: "sp" },
 /* S. 5 */
 { t: "Ziffernpuzzle",
   tasks: [
    { lv: 2, txt: "Welche Ziffern fehlen? Es gibt jeweils nur eine Lösung.", cols: 2, items: [FT("Beginne bei den Einern. Gibt es einen Übertrag?"), { e: ["46[5] + [2]38 = 703"] }, { e: ["[5]43 + 35[8] = 901"] }] },
    { lv: 3, txt: "Hier gibt es mehrere Lösungen: ▢53 + 347 = ▢00. Finde alle.", cols: 1, items: [{ e: range(1, 5).map(h => `[${h}]53 + 347 = [${h + 4}]00`).concat(["Es gibt [5] Lösungen."]), small: true, lab: "▢53 + 347" }, N("Die zweite Zahl ist immer 347, die erste endet auf 53. Hunderter 1 bis 5; ab 653 wird es 1000.", "Warum gibt es genau so viele Lösungen?")] },
    { lv: 3, txt: "Lege mit allen sechs Karten zwei dreistellige Zahlen, deren Summe 579 ist.", cols: 2, items: [{ html: ZK(123456) }, FT("Welche zwei Karten ergeben bei den Einern 9? Welche bei den Zehnern 7?"), ...[[123, 456], [153, 426], [214, 365], [264, 315]].map(([a, b]) => ({ e: [`${a} + [${b}] = 579`] })), { e: ["Insgesamt gibt es [8] Lösungen (ohne Tauschaufgaben)."], small: true }] },
    { lv: 3, txt: "Kann man mit den Karten 1 bis 6 die Summe 999 legen?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 } }, N("Für 999 müssten bei H, Z und E je zwei Karten zusammen 9 ergeben. Mit 1 bis 6 gibt es aber nur zwei Paare: 3 + 6 und 4 + 5.", "Begründe …")] },
   ] },
 /* S. 6 */
 { t: "Rechenwege vergleichen",
   tasks: [
    { lv: 2, txt: "Drei Kinder rechnen 465 + 278. Welcher Weg ist welcher?", cols: 3, items: [["Lea", "465 + 200 = 665<br>665 + 70 = 735<br>735 + 8 = 743", 0], ["Ben", "465 + 300 = 765<br>765 − 22 = 743", 1], ["Ali", "400 + 200 = 600<br>60 + 70 = 130<br>5 + 8 = 13<br>600 + 130 + 13 = 743", 2]].map(([n, w, k]) => ({ html: `<div class="sbox"><b>${n}</b><br>${w}</div>`, choice: { q: "", opts: ["schrittweise", "Hilfsaufgabe", "stellenweise"], ok: k }, lab: n })) },
    { lv: 2, txt: "Welcher Rechenweg passt hier besonders gut? Rechne.", cols: 1, items: [FT("Schau dir die Zahlen genau an, bevor du rechnest. Liegt eine Zahl nah an einem Hunderter?"), ...[["527 + 299", 826, 0], ["345 + 346", 691, 1], ["702 − 698", 4, 2], ["856 − 423", 433, 3], ["640 − 275", 365, 4]].map(([t, r, k]) => ({ e: [`${t} = [${r}]`], choice: { q: "", opts: WEGE, ok: k }, small: true, lab: t }))] },
    { lv: 3, txt: "Ben sagt: „Mein Weg mit der Hilfsaufgabe ist immer der beste.“ Was meinst du?", cols: 1, items: [{ choice: { q: "", opts: ["Ben hat recht.", "Nicht immer – nur wenn eine Zahl nah an einem Hunderter liegt."], ok: 1 } }, N("Bei 856 − 423 geht es stellenweise leichter.", "Mein Beispiel: …")] },
    { lv: 3, txt: "Mila rechnet 503 − 268 = 365. Finde ihren Fehler.", cols: 1, items: [{ choice: { q: "", opts: ["Sie hat immer die kleinere von der größeren Ziffer abgezogen.", "Sie hat plus statt minus gerechnet.", "Sie hat sich nur bei den Hundertern verrechnet."], ok: 0 }, e: ["Richtig ist 503 − 268 = [235]."], small: true, lab: "Mila" }] },
   ] },
 /* S. 7 */
 { t: "Zauberquadrate",
   tip: { l: ["In einem Zauberquadrat ergeben alle Zeilen, alle Spalten und beide Diagonalen dieselbe Summe, die Zauberzahl."] },
   tasks: [
    { lv: 2, txt: "Fülle die Lücken. Links ist die Zauberzahl 750. Rechts musst du sie zuerst selbst finden.", cols: 2, items: [FT("Suche eine Zeile, Spalte oder Diagonale, in der nur noch eine Zahl fehlt."), { html: "<b>Zauberzahl links: 750</b>" }, QD(ML, [350, 300, 250, 400], "Zauberquadrat 750"), { ...QD(MR, [360, 220, 320, 300], "Zauberquadrat rechts"), e: ["Zauberzahl: [900]"] }] },
    { lv: 3, txt: "Vergleiche die Zauberzahl mit der Zahl in der Mitte.", cols: 1, items: [{ choice: { q: "Die Zauberzahl ist immer", opts: ["3-mal die Mittelzahl", "doppelt so groß wie die Mittelzahl", "die Mittelzahl + 500"], ok: 0 }, e: ["3 · 250 = [750]   3 · 300 = [900]"], small: true, lab: "Mittelzahl" }] },
    { lv: 3, txt: "Addiere zu jeder Zahl im linken Quadrat 20. Ist es noch ein Zauberquadrat?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 0 }, e: ["Neue Zauberzahl: 750 + [3] · 20 = [810]"], small: true, lab: "+20" }] },
    { lv: 3, txt: "Erfinde ein Zauberquadrat mit der Zauberzahl 600. Nutze das linke Quadrat.", cols: 1, items: [FT("Um wie viel muss jede Summe kleiner werden? Wie viel musst du dann von jeder Zahl abziehen?"), { e: ["Jede Summe muss [150] kleiner werden. Ich ziehe von jeder Zahl [50] ab."], small: true, lab: "Zauberzahl 600" }, QD(ML.map(r => r.map(v => v - 50)), [50], "Zauberquadrat 600")] },
   ] },
 /* S. 8 */
 { t: "Summe und Unterschied",
   tasks: [
    { lv: 2, txt: "Partnerzahlen ergeben zusammen 1000. Finde die Partner.", cols: 3, items: [350, 725, 481, 99, 606, 333].map(a => ({ e: [`${a} + [${1000 - a}] = 1000`] })) },
    { lv: 3, txt: "Zwei Zahlen ergeben zusammen 1000. Die eine ist um 200 größer als die andere. Welche Zahlen sind es?", cols: 1, items: [FT("Beginne mit zwei gleich großen Zahlen. Wie musst du sie verändern?"), { e: ["[600] und [400]"] }] },
    { lv: 3, txt: "Finde die zwei Zahlen (größere zuerst).", cols: 2, items: [[800, 100], [500, 150], [700, 0], [999, 1]].map(([s, d]) => ({ e: [`Summe ${s}, Unterschied ${d}: [${(s + d) / 2}] und [${(s - d) / 2}]`], small: true })) },
    { lv: 3, txt: "Lukas sagt: „Wenn die Summe ungerade ist, ist auch der Unterschied ungerade.“", cols: 1, items: [{ choice: { q: "Hat er recht?", opts: ["Ja", "Nein"], ok: 0 } }, N("Eine Summe ist nur ungerade, wenn eine Zahl gerade und eine ungerade ist – dann ist auch der Unterschied ungerade. Beispiele: 500 + 499 (Unterschied 1), 600 + 399 (Unterschied 201).", "Prüfe an Beispielen …")] },
   ] },
 /* S. 9 */
 { t: "Überschlagen und prüfen",
   tasks: [
    { lv: 2, txt: "Rechne nicht genau. Überschlage. Kann das Ergebnis stimmen?", cols: 1, items: [FT("Runde die Zahlen auf Zehner oder Hunderter und vergleiche."), ...[["387 + 456 = 743", 0], ["612 − 298 = 314", 1], ["239 + 248 = 487", 1], ["905 − 457 = 548", 0], ["156 + 367 = 523", 1]].map(([t, j]) => ({ e: [t], choice: { q: "", opts: ["kann stimmen", "kann nicht stimmen"], ok: j ? 0 : 1 }, small: true, lab: t }))] },
    { lv: 2, txt: "Ohne zu rechnen: Auf welche Ziffer endet das Ergebnis?", cols: 2, items: [["347 + 286", 3], ["529 + 198", 7], ["802 − 345", 7], ["613 − 278", 5]].map(([t, z]) => ({ e: [`${t} → [${z}]`] })) },
    { lv: 3, txt: "Liegt das Ergebnis über oder unter 500?", cols: 2, items: [["248 + 259", 0], ["199 + 299", 1], ["731 − 232", 1], ["612 − 109", 0]].map(([t, k]) => ({ e: [t], choice: { q: "", opts: ["über 500", "unter 500"], ok: k }, lab: t })) },
    { lv: 3, txt: "Finde zwei dreistellige Zahlen: Ihre Summe liegt ungefähr bei 700 und endet auf 3.", cols: 1, items: [{ e: ["345 + [358] = [703]"] }, N("Andere Möglichkeit: 300 + 393 = 693.", "Meine Zahlen: …")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Das Geheimnis der 495",
   tip: { l: ["Wähle eine dreistellige Zahl, deren Ziffern nicht alle gleich sind.", "Bilde aus ihren Ziffern die größte und die kleinste Zahl. Subtrahiere. Mache mit dem Ergebnis immer weiter."] },
   tasks: [
    { lv: 2, txt: "Spiele mit der Zahl 352.", cols: 1, items: [{ e: ["532 − 235 = [297]", "[972] − [279] = [693]", "[963] − [369] = [594]", "[954] − [459] = [495]"], small: true, lab: "Kaprekar 352" }] },
    { lv: 3, txt: "Spiele mit der Zahl 817. Was passiert immer?", cols: 1, items: [FT("Wenn eine Null entsteht, schreibe sie mit: aus 99 wird 099. Die größte Zahl ist dann 990."), { e: ["[871] − [178] = [693]", "[963] − [369] = [594]", "[954] − [459] = [495]"], small: true, lab: "Kaprekar 817" }, { choice: { q: "Man landet immer bei", opts: ["495", "999", "0"], ok: 0 } }] },
    { lv: 3, txt: "Sieh dir die Ergebnisse an. Woher kennst du sie? Vergleiche mit Seite 4.", cols: 1, items: [N("Es sind immer Spiegelzahl-Ergebnisse: 99, 198, 297, … 891. Die Zehnerziffer ist immer 9.", "Erkläre …")] },
    { lv: 3, txt: "Fuchs-Frage: Welche Startzahl braucht die meisten Schritte bis 495? Probiere 211.", cols: 1, items: [{ e: ["211 − 112 = [99]", "990 − 099 = [891]", "981 − 189 = [792]", "972 − 279 = [693]", "963 − 369 = [594]", "954 − 459 = [495]", "Das sind [6] Schritte."], small: true, lab: "Kaprekar 211" }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["399 + 276 = [400] + [275] = [675]"], small: true }, { e: ["941 − [149] = [792]"], small: true }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Entdeckerpäckchen fortsetzen und erklären", "geschickt rechnen, indem ich Aufgaben verändere", "Spiegelzahl-Aufgaben erforschen", "Ziffernpuzzle systematisch lösen", "Rechenwege vergleichen und Fehler erklären", "Ergebnisse mit dem Überschlag prüfen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  pk: { cols: 2, n: 2, gen: () => { const a = 10 * rnd(20, 70), b = 10 * rnd(1, 9) - rnd(1, 3); const r = Math.ceil(b / 100) * 100 || 100; return { e: [`${a + 3} − ${b} = [${a + 3 + r - b}] − [${r}] = [${a + 3 - b}]`], small: true }; } },
  sp: { cols: 3, n: 3, gen: () => { const h = rnd(2, 9), e = rnd(1, h - 1), z = rnd(0, 9), n = 100 * h + 10 * z + e; return { e: [`${n} − [${SPIEGEL(n)}] = [${n - SPIEGEL(n)}]`], small: true }; } },
};
