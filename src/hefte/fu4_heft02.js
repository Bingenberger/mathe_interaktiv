/* Fuchsheft 2 (Klasse 4, Forderheft) · Rechen-Forscher Plus und Minus
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_2_Rechen-Forscher_Plus_Minus.pdf (+ _Loesungen). Seite i = Papierseite i+2.
   PUZ(a, b, op): Ziffernpuzzle als Tabelle, je Spalte genau eine Lücke (eindeutig lösbar). */
const HEFT = {
  id: "fu4heft02", nr: "2", klasse: 4, fuchs: "4", version: 1,
  title: "Rechen-Forscher Plus und Minus",
  sub: "Ziffernpuzzles, Fehler finden, Überschlag, geschickt rechnen und Zahlenmuster begründen",
  tool: ["stt"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Zahlen und Operationen (Rechenverfahren verstehen und beherrschen, Rechenfehler finden); Muster und Strukturen."],
    ["Didaktischer Kern", "Die schriftlichen Verfahren werden nicht durch noch größere Zahlen, sondern durch Umkehrdenken (Ziffernpuzzle), Fehleranalyse, Überschlag und operative Zusammenhänge (Konstanz, Stellenwertargumente) vertieft."],
    ["S. 2–6", "Eine Unbekannte pro Spalte → eindeutig; 34▢62 + 25▢89 = 59 851: alle Paare mit Summe 7 (8 Lösungen). 412 − 365 = 47. Kartenrekorde: Summe der Karten 36 ≠ 37 (Unmöglichkeitsbegründung). Typische Fehlermuster (stellenfalsch, Entbündeln über Nullen). Plausibilität über Überschlag, Einer und gerade/ungerade; Rundungsintervalle addieren."],
    ["S. 7–11", "Konstanz der Differenz (gleichsinnig) und der Summe (gegensinnig). Ergänzen auf 999 999 + 1, Sonderfall Endnullen. Zyklische Vertauschungen = 1 111 · Ziffernsumme. Zahl − Spiegelzahl = 999(a − d) + 90(b − c). Kaprekar-Routine (höchstens 7 Schritte, Nullen mitschreiben)."],
    ["Interaktive Umsetzung", "Ziffernpuzzles: je Spalte eine Lücke. Große Zahlen ohne Leerzeichen eingeben. Fehler und Plausibilität werden angetippt, Begründungen ins freie Feld geschrieben und mit der Fuchs-Erklärung verglichen (nicht bewertet). Eigene Puzzles und Aufgaben bleiben Partneraufgaben."],
  ],
};
const G = fmtN;
const PL = ["E", "Z", "H", "T", "ZT", "HT", "M"];
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const PUZ = (a, b, op = "+", k = 0) => { const r = op === "+" ? a + b : a - b, W = Math.max(String(a).length, String(b).length, String(r).length);
  const rows = [a, b, r].map(n => String(n).padStart(W, " ").split(""));
  const out = rows.map((d, ri) => [ri === 1 ? op : ri === 2 ? "=" : "", ...d.map((x, c) => x === " " ? "" : (c + k) % 3 === ri ? `[${x}]` : x)]);
  return { head: ["", ...PL.slice(0, W).reverse()], ex: [], rows: out }; };
const STIMMT = (s, ok, lab) => ({ e: [s], choice: { q: "", opts: ["kann stimmen", "kann nicht stimmen"], ok: ok ? 0 : 1 }, small: true, lab: lab || s });
const FEHL = (name, calc, opts, ok, ri) => ({ html: `<div class="sbox"><b>${name}:</b> ${calc}</div>`, e: [`richtig: [${ri}]`], choice: { q: "Fehler:", opts, ok }, small: true, lab: `Fehler ${name}` });
const FOPTS = ["Übertrag vergessen", "kleine von großer Ziffer", "Stellen falsch untereinander", "beim Entbündeln vergessen"];
const ERG = n => 1000000 - n;
const KREIS = s => { const d = [...String(s)].map(Number), sum = d.reduce((a, b) => a + b, 0); return [d.join(", "), `[${sum}]`, `[${sum * 1111}]`]; };
const SP = n => +String(n).split("").reverse().join("");
const KAP = n => { const d = String(n).padStart(4, "0").split("").sort(), lo = +d.join(""), hi = +[...d].reverse().join(""); return [hi, lo, hi - lo]; };

const PAGES = [
 /* S. 2 */
 { t: "Ziffernpuzzle Plus",
   tip: { l: ["Fuchs-Forscher rechnen nicht nur,", "sie denken auch rückwärts."] },
   tasks: [
    { lv: 2, txt: "Ergänze die fehlenden Ziffern. In jeder Spalte fehlt genau eine Ziffer.", cols: 1, items: [FT("Beginne bei den Einern. Denke an den Übertrag, der in die nächste Spalte wandert.")] },
    { lv: 2, txt: "", tables: [PUZ(48367, 35958, "+", 0), PUZ(276485, 348796, "+", 1), PUZ(409538, 287649, "+", 2)] },
    { lv: 2, txt: "Erkläre bei 276 485 + 348 796, wie du die Ziffer an der Hunderterstelle gefunden hast.", cols: 1, items: [N("Einer: 5 + 6 = 11, Übertrag 1. Zehner: 8 + 9 + 1 = 18, Übertrag 1. Hunderter: 4 + 7 + 1 = 12, also 2 mit Übertrag.", "Erkläre …")] },
    { lv: 3, txt: "34▢62 + 25▢89 = 59 851. Finde alle Möglichkeiten für die beiden Kästchen.", cols: 1, items: [FT("Die beiden Kästchen hängen zusammen. Prüfe mit einer Umkehraufgabe."), { e: ["Die beiden Ziffern ergeben zusammen [7].", "Anzahl der Möglichkeiten: [8]"], small: true, lab: "zwei Kästchen" }] },
    { lv: 3, txt: "Warum gibt es hier mehrere Lösungen, oben aber nur eine?", cols: 1, items: [N("Hier fehlen zwei Ziffern in derselben Spalte. Es kommt nur auf ihre Summe (7) an. Oben fehlt pro Spalte nur eine Ziffer, die ist dann eindeutig.", "Begründe …")] },
    { lv: 3, txt: "Erfinde selbst ein Ziffernpuzzle mit fünfstelligen Zahlen, das genau eine Lösung hat. Tausche mit einem anderen Kind.", cols: 1, items: [N("Tipp: pro Spalte nur eine Lücke.", "Mein Puzzle …")] },
   ] },
 /* S. 3 */
 { t: "Ziffernpuzzle Minus",
   tasks: [
    { lv: 2, txt: "Ergänze die fehlenden Ziffern beim Minus-Rechnen.", cols: 1, items: [FT("Manchmal hilft die Probe: Ergebnis + untere Zahl = obere Zahl.")] },
    { lv: 2, txt: "", tables: [PUZ(83046, 47859, "−", 0), PUZ(700305, 348276, "−", 1), PUZ(612040, 285397, "−", 2)] },
    { lv: 2, txt: "Mache die Probe mit Plus.", cols: 1, items: [{ e: ["352 029 + 348 276 = [700305]"] }] },
    { lv: 3, txt: "Setze die Ziffern 1 bis 6 so ein, dass das Ergebnis möglichst klein wird (nicht negativ).", cols: 1, items: [{ html: ZK(123456) }, FT("Die Hunderter sollen sich nur um 1 unterscheiden. Was müssen dann Zehner und Einer tun?"), { e: ["[412] − [365] = [47]"] }, N("Die Hunderter müssen nah beieinander liegen (4 und 3). Dann oben möglichst klein (12), unten möglichst groß (65).", "Warum nicht kleiner?")] },
    { lv: 2, txt: "Ida: „Bei 600 000 − 1 muss ich ganz oft entbündeln.“ Wie geht es geschickter?", cols: 1, items: [{ e: ["600 000 − 1 = [599999]"] }, N("Es ist der Vorgänger von 600 000. Oder: 599 999 + 1 = 600 000.", "Wie kann Ida rechnen?")] },
    { lv: 3, txt: "Ordne die Ergebnisse ohne Rechnen. Beginne mit dem kleinsten.", cols: 1, items: [{ html: `<div class="sbox">A: 500 000 − 123 456 · B: 500 001 − 123 456<br>C: 500 000 − 123 457 · D: 499 999 − 123 455</div>` }, FT("Vergleiche jede Aufgabe mit A. Was ist oben, was ist unten anders?"), { e: ["Gleich groß wie A ist:"], choice: { q: "", opts: ["B", "C", "D"], ok: 2 }, small: true, lab: "gleich A" }, { e: ["Am kleinsten ist:"], choice: { q: "", opts: ["A", "B", "C"], ok: 2 }, small: true, lab: "kleinste" }, { e: ["Am größten ist:"], choice: { q: "", opts: ["B", "C", "D"], ok: 0 }, small: true, lab: "größte" }] },
   ] },
 /* S. 4 */
 { t: "Karten-Rekorde",
   tasks: [
    { lv: 2, txt: "Bilde mit den Karten 1 bis 8 zwei vierstellige Zahlen. Jede Karte genau einmal.", cols: 1, items: [{ html: ZK(12345678) }, FT("Bei der größten Summe gehören die größten Karten nach vorn. Bei der kleinsten Differenz sollen die Tausender nah beieinander liegen."), { e: ["größte Summe: [16173]", "kleinste Summe: [3825]", "kleinste Differenz: [247]"], small: true, lab: "Rekorde" }] },
    { lv: 2, txt: "Bei der größten Summe gibt es viele richtige Lösungen. Warum?", cols: 1, items: [N("z. B. 8 642 + 7 531 oder 8 531 + 7 642. Man darf die Ziffern derselben Stelle tauschen, die Summe bleibt gleich.", "Erkläre …")] },
    { lv: 3, txt: "Lotta will eine Summe von genau 10 000 legen. Wie nah kommst du heran?", cols: 1, items: [{ e: ["1 234 + 8 765 = [9999]"] }] },
    { lv: 3, txt: "Fuchs-Frage: Warum kann die Summe nie genau 10 000 sein?", cols: 1, items: [FT("Rechne aus, wie viel alle Karten zusammen ergeben."), { e: ["1 + 2 + … + 8 = [36]"] }, N("Für 10 000 müssten die Einer zusammen 10 ergeben und die anderen Spalten (mit Übertrag) je 9. Die Karten ergäben dann 10 + 9 + 9 + 9 = 37, es sind aber nur 36.", "Begründe …")] },
   ] },
 /* S. 5 */
 { t: "Fehler-Detektive",
   tasks: [
    { lv: 2, txt: "Jede Rechnung hat einen Fehler. Finde ihn und rechne richtig.", cols: 1, items: [FEHL("Jan", "53 418 + 26 375 = 79 783", FOPTS, 0, 79793), FEHL("Ela", "80 402 − 35 217 = 55 215", FOPTS, 1, 45185), FEHL("Kim", "64 000 − 1 250 = 51 500", FOPTS, 2, 62750), FEHL("Max", "70 006 − 29 999 = 50 007", FOPTS, 3, 40007)] },
    { lv: 2, txt: "Welcher Fehler passiert dir selbst manchmal? Schreibe einen Tipp für andere Kinder.", cols: 1, items: [N("", "Mein Tipp …")] },
    { lv: 3, txt: "Erfinde eine Minusaufgabe, bei der man Elas Fehler nicht bemerkt.", cols: 1, items: [N("z. B. 8 765 − 2 341 = 6 424: Oben stehen überall die größeren Ziffern, dann muss man nie entbündeln.", "Meine Aufgabe …")] },
    { lv: 2, txt: "Paul schreibt: 300 000 − 10 = 299 900.", cols: 1, items: [{ e: ["richtig: [299990]"] }, N("Er hat bei den Hundertern statt bei den Zehnern abgezogen.", "Was hat er falsch gemacht?")] },
   ] },
 /* S. 6 */
 { t: "Überschlagen und prüfen",
   tasks: [
    { lv: 2, txt: "Welche Ergebnisse können nicht stimmen? Entscheide ohne genau zu rechnen.", cols: 1, items: [FT("Prüfe mit Überschlag, mit den Einern oder mit gerade/ungerade."), STIMMT("345 678 + 287 912 = 533 590", 0), STIMMT("500 000 − 123 456 = 376 544", 1), STIMMT("47 385 + 26 418 = 73 802", 0), STIMMT("98 765 − 9 876 = 98 889", 0), STIMMT("135 791 + 246 801 = 382 591", 0)] },
    { lv: 3, txt: "Leon überschlägt 449 999 + 350 001 mit 400 000 + 400 000. Wie würdest du überschlagen?", cols: 1, items: [{ e: ["[450000] + [350000] = [800000]"] }] },
    { lv: 3, txt: "Zwei sechsstellige Zahlen werden auf Hunderttausender gerundet. Der Überschlag ergibt 500 000.", cols: 1, items: [FT("Welche gerundeten Zahlen ergeben zusammen 500 000? Welche Zahlen werden auf 200 000 gerundet?"), { e: ["höchstens: [599998]", "mindestens: [400000]"], small: true, lab: "Grenzen" }] },
    { lv: 3, txt: "Ein Verein hat 250 000 €. Er möchte kaufen: 87 950 €, 64 480 € und 99 990 €.", cols: 1, items: [FT("Runde so, dass du sicher sein kannst. Rundest du auf oder ab?"), { e: ["abgerundet: 87 000 + 64 000 + 99 000 = [250000]"], choice: { q: "Reicht das Geld?", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "Verein" }] },
   ] },
 /* S. 7 */
 { t: "Geschickt rechnen",
   tip: { l: ["Gute Rechner schauen zuerst auf die Zahlen."] },
   tasks: [
    { lv: 2, txt: "Rechne geschickt. Schreibe die leichtere Aufgabe dazu.", cols: 1, items: [{ e: ["702 003 − 299 998 = [702005] − 300 000 = [402005]"] }, { e: ["458 997 + 241 003 = [460000] + 240 000 = [700000]"] }, { e: ["1 000 000 − 999 = [999001]"] }, { e: ["613 400 − 199 400 = [614000] − 200 000 = [414000]"] }] },
    { lv: 3, txt: "Bei Minus rechnest du bei beiden Zahlen 2 dazu. Warum ändert sich das Ergebnis nicht?", cols: 1, items: [FT("Minus kann man als Abstand am Zahlenstrahl sehen."), N("Der Abstand bleibt gleich, wenn beide Zahlen um gleich viel weiterrücken (gleichsinnig verändern).", "Erkläre …")] },
    { lv: 3, txt: "Bei Plus funktioniert das anders.", cols: 1, items: [{ e: ["458 997 + 241 003", "= (458 997 + 3) + (241 003 − [3])"] }, N("Bei Plus muss man gegensinnig verändern: Was man bei einer Zahl dazugibt, nimmt man bei der anderen weg.", "Erkläre …")] },
    { lv: 3, txt: "Vier Aufgaben haben dasselbe Ergebnis, eine nicht. Finde den Ausreißer, ohne schriftlich zu rechnen.", cols: 1, items: [{ html: `<div class="sbox">A: 645 300 − 198 700 · B: 646 600 − 200 000<br>C: 646 300 − 199 700 · D: 645 300 − 198 600<br>E: 645 000 − 198 400</div>`, choice: { q: "Ausreißer:", opts: ["A", "B", "C", "D", "E"], ok: 3 }, lab: "Ausreißer" }] },
   ] },
 /* S. 8 */
 { t: "Ergänzen bis zur Million",
   tasks: [
    { lv: 2, txt: "Ergänze bis 1 000 000.", tables: [{ head: ["Zahl", "bis 1 000 000"], ex: [], rows: [345678, 120500, 999, 507090, 1].map(n => [G(n), `[${ERG(n)}]`]) }] },
    { lv: 3, txt: "Vergleiche 345 678 und 654 322 Stelle für Stelle. Was fällt dir auf?", cols: 1, items: [FT("Was ist 999 999 + 1?"), N("Die Ziffern ergeben zusammen immer 9, nur bei der letzten Stelle 10. Denn 999 999 + 1 = 1 000 000.", "Warum ist das so?")] },
    { lv: 2, txt: "Nutze deine Entdeckung. Rechne im Kopf.", cols: 2, items: [283516, 47205, 600040, 8].map(n => ({ e: [`1 000 000 − ${G(n)}`, `= [${ERG(n)}]`], small: true, lab: `bis Million ${n}` })) },
    { lv: 3, txt: "Bei 600 040 klappt die „9er-Regel“ nicht überall. Was muss man bei Nullen am Ende beachten?", cols: 1, items: [N("Die Nullen am Ende bleiben 0. Die 10-Ergänzung gilt für die letzte Stelle, die nicht 0 ist (4 → 6).", "Erkläre …")] },
    { lv: 3, txt: "Zwei Zahlen ergeben zusammen 1 000 000. Ihr Unterschied ist 200 000.", cols: 1, items: [FT("Starte bei der Mitte 500 000."), { e: ["[600000] und [400000]"] }, { e: ["Summe 1 000 000 und Unterschied 1?"], choice: { q: "", opts: ["geht", "geht nicht"], ok: 1 }, small: true, lab: "Unterschied 1" }] },
   ] },
 /* S. 9 */
 { t: "Zahlen im Kreis",
   tip: { l: ["Die erste Ziffer wandert nach hinten:", "2537 → 5372 → 3725 → 7253"] },
   tasks: [
    { lv: 2, txt: "Addiere die vier Zahlen.", cols: 1, items: [{ e: ["2 537 + 5 372 + 3 725 + 7 253 = [18887]"] }] },
    { lv: 2, txt: "Probiere mit anderen Ziffern.", tables: [{ head: ["Ziffern", "Ziffernsumme", "Summe der 4 Zahlen"], ex: [], rows: [1234, 4103, 9999].map(KREIS) }] },
    { lv: 3, txt: "Wie kannst du die Summe vorhersagen, ohne zu rechnen?", cols: 1, items: [FT("Schau, an welchen Stellen die Ziffer 2 in den vier Zahlen vorkommt."), { e: ["Summe = Ziffernsumme · [1111]"] }, N("Jede Ziffer steht genau einmal an jeder Stelle (T, H, Z, E): 1 000 + 100 + 10 + 1 = 1 111.", "Erkläre, warum das klappt …")] },
    { lv: 3, txt: "Welche Ziffernsumme ergibt die Summe 22 220?", cols: 1, items: [{ e: ["Ziffernsumme [20], z. B. 9, 8, 2, 1"] }] },
    { lv: 3, txt: "Kann die Summe der vier Zahlen 30 000 sein?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 } }, N("Die Summe ist immer ein Vielfaches von 1 111. 27 · 1 111 = 29 997 und 28 · 1 111 = 31 108. 30 000 liegt dazwischen.", "Begründe …")] },
   ] },
 /* S. 10 */
 { t: "Zahl minus Spiegelzahl",
   tasks: [
    { lv: 2, txt: "Rechne: Zahl minus Spiegelzahl.", cols: 1, items: [FT("Eine Zahl ist durch 9 teilbar, wenn ihre Ziffernsumme durch 9 teilbar ist.")] },
    { lv: 2, txt: "", tables: [{ head: ["Zahl", "Spiegelzahl", "Differenz"], ex: [], rows: [4321, 5274, 8102, 9001].map(n => [G(n), `[${SP(n)}]`, `[${n - SP(n)}]`]) }] },
    { lv: 2, txt: "Sind alle Differenzen durch 9 teilbar?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 0 } }] },
    { lv: 3, txt: "Erkläre mit Stellenwerten, warum 9 001 − 1 009 = 8 · 999 ist.", cols: 1, items: [N("9 001 = 9 T + 1 E, 1 009 = 1 T + 9 E. 8 Tausender mehr, aber 8 Einer weniger: 8 · 1 000 − 8 · 1 = 8 · 999.", "Erkläre …")] },
    { lv: 3, txt: "Gilt die Regel auch für fünfstellige Zahlen? Prüfe mit 52 341.", cols: 1, items: [{ e: ["52 341 − [14325] = [38016]", "Ziffernsumme: [18]"] }] },
    { lv: 3, txt: "Dreistellig: 752 − 257 = 495. Welche Ergebnisse sind möglich (Spiegelzahl auch dreistellig)? Von klein nach groß.", cols: 1, items: [FT("Vergleiche die erste und letzte Ziffer. Welche Rolle spielt die mittlere Ziffer?"), { e: [[99, 198, 297, 396].map(n => `[${n}]`).join(", "), [495, 594, 693, 792].map(n => `[${n}]`).join(", ")], small: true, lab: "dreistellig" }] },
   ] },
 /* S. 11 */
 { t: "Forscherseite: Die Wunderzahl 6174",
   tip: { l: ["Bilde aus den Ziffern die größte und die kleinste Zahl", "und subtrahiere. Mache mit dem Ergebnis dasselbe."] },
   tasks: [
    { lv: 2, txt: "Rechne für 3 524 weiter.", cols: 1, items: [FT("Bei 3 087 ist die kleinste Zahl 0 378. Die Null schreibst du vorne mit hin.")] },
    { lv: 2, txt: "", tables: [{ head: ["Zahl", "größte", "kleinste", "Differenz"], ex: [], rows: [3524, 3087, 8352, 6174].map(n => { const [h, l, d] = KAP(n); return [G(n), `[${h}]`, `[${String(l).padStart(4, "0")}]`, `[${d}]`]; }) }] },
    { lv: 3, txt: "Wie viele Schritte brauchst du bis 6 174?", cols: 2, items: [{ e: ["8 028: [2] Schritte"] }, { e: ["9 831: [7] Schritte"] }] },
    { lv: 3, txt: "Was passiert, wenn du bei 6 174 ankommst?", cols: 1, items: [N("Aus 6 174 entsteht wieder 7 641 − 1 467 = 6 174. Man kommt immer wieder zur selben Zahl.", "Erkläre …")] },
    { lv: 3, txt: "Fuchs-Frage: Warum klappt es nicht, wenn alle Ziffern gleich sind? Was fällt an allen Ergebnissen auf?", cols: 1, items: [N("Bei 5 555 ist größte = kleinste, das Ergebnis ist 0. Alle Ergebnisse sind durch 9 teilbar, weil größte und kleinste Zahl dieselben Ziffern haben.", "Erkläre …")] },
    { lv: 3, txt: "Gibt es auch bei dreistelligen Zahlen eine Wunderzahl? Probiere mit 352 und 817.", cols: 1, items: [{ e: ["Die Wunderzahl ist [495]."] }] },
   ] },
 /* S. 12 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 1, items: [{ e: ["1 000 000 − 345 678 = [654322]"] }, { e: ["Ziffern 1, 2, 3, 4 im Kreis: Summe [11110]"] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["fehlende Ziffern beim schriftlichen Rechnen finden", "Fehler finden und erklären", "mit Überschlag prüfen", "geschickt rechnen und erklären, warum es klappt", "Zusammenhänge mit Stellenwerten begründen", "systematisch ausprobieren (Kartenrekorde)"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
