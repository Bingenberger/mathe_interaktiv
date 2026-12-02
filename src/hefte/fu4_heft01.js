/* Fuchsheft 1 (Klasse 4, Forderheft) · Zahlen-Detektive bis zur Million
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_1_Zahlen-Detektive.pdf (+ _Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). Große Zahlen werden ohne Leerzeichen eingegeben. */
const HEFT = {
  id: "fu4heft01", nr: "1", klasse: 4, fuchs: "4", version: 1,
  title: "Zahlen-Detektive bis zur Million",
  sub: "Zahlen bis 1 000 000 entdecken, ordnen und begründen",
  tool: ["stt", "zs"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Zahlen und Operationen (Zahldarstellungen und Zahlbeziehungen verstehen); Größen und Messen (Größenvorstellung); Muster und Strukturen."],
    ["Didaktischer Kern", "Stellenwertverständnis bis zur Million wird nicht über noch größere Zahlen, sondern über operative Variation (Plättchen verschieben, Ziffern tauschen), systematisches Zählen und Stützpunktvorstellungen vertieft."],
    ["S. 2–5", "Systematisches Zählen (6 + 15 = 21). Impuls: „Woran erkennst du, dass du fertig bist?“ Unterschiede als Differenz zweier Stufenzahlen; S. 3 enthält absichtlich eine unmögliche Zeile (Z leer). Zählprinzip 5·5·4·3·2·1 = 600; lokale Veränderung von rechts (539 872). Rätsel mit 1, 10 und 0 Lösungen."],
    ["S. 6–10", "Zahlenstrahl ohne 0: Schrittweite aus zwei Marken. Rundungsintervalle als Schnittmenge (500 Zahlen), Fallunterscheidung (36). Million über Stützpunkte und Überschlag. Ziffer vs. Anzahl der Tausender; Zaunpfahlproblem (899 999). Spiegelzahlen: Abstände 1 100 / 110 / 11, alle durch 11 teilbar (abcCBA = 100001a + 10010b + 1100c)."],
    ["Interaktive Umsetzung", "Große Zahlen werden ohne Leerzeichen eingegeben. Bei „Finde alle“ ist die Reihenfolge vorgegeben (geordnet von groß nach klein bzw. klein nach groß). Begründungen schreiben die Kinder ins freie Feld und vergleichen danach mit der Fuchs-Erklärung (nicht bewertet). Eigene Rätsel bleiben Partneraufgaben."],
  ],
};
const G = fmtN;
const C6 = ["HT", "ZT", "T", "H", "Z", "E"];
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = ", ") => l.map(n => `[${n}]`).join(sep);
const RA = (t, e, lab) => ({ html: `<div class="sbox">${t}</div>`, e, small: true, lab: lab || t.slice(0, 30) });
const P2 = []; for (let a = 0; a < 6; a++) for (let b = a; b < 6; b++) P2.push(10 ** (5 - a) + 10 ** (5 - b));
const CH = (l, k) => Array.from({ length: Math.ceil(l.length / k) }, (_, i) => l.slice(i * k, i * k + k));
const FL = (a, b, fl, step, lab) => ZS(a, b, fl, { step, lab: lab || [a, b] });
const SPIEGEL = n => { const s = String(n); return +(s.slice(0, 3) + [...s.slice(0, 3)].reverse().join("")); };
const NEXTSP = n => { let p = Math.floor(n / 1000) + 1; return SPIEGEL(p * 1000); };

const PAGES = [
 /* S. 2 */
 { t: "Plättchen-Zahlen bis zur Million",
   tip: { l: ["Detektive arbeiten ordentlich.", "Wer geschickt ordnet, findet alle Lösungen."], vis: { sth: STH(230104, C6) }, eq: "230 104 · 10 Plättchen" },
   tasks: [
    { lv: 2, txt: "Lena hat genau 2 Plättchen. Schreibe alle Zahlen geordnet auf (von groß nach klein).", cols: 1, items: [FT("Lege zuerst beide Plättchen zu den HT. Schiebe dann immer nur ein Plättchen weiter nach rechts."), { e: [...CH(P2, 6).map(l => LIST(l)), "Lena findet [21] Zahlen."], small: true, lab: "2 Plättchen" }] },
    { lv: 3, txt: "Ben zählt so: „Beide Plättchen in derselben Spalte: 6 Zahlen. In verschiedenen Spalten: 5 + 4 + 3 + 2 + 1.“", cols: 1, items: [{ e: ["6 + [15] = [21]"] }, N("Es gibt 6 Spalten, also 6 Zahlen mit beiden Plättchen in einer Spalte. Liegt ein Plättchen bei HT, kann das andere in 5 Spalten rechts davon liegen, bei ZT noch in 4 … Zusammen 6 + 15 = 21.", "Erkläre seine Rechnung …")] },
    { lv: 2, txt: "Mit 2 Plättchen kann Lena keine Zahl zwischen 3 und 9 legen. Warum nicht?", cols: 1, items: [N("Mit 2 Plättchen bei den Einern ist die Zahl höchstens 2. Liegt ein Plättchen bei den Zehnern, ist die Zahl schon mindestens 10.", "Begründe …")] },
    { lv: 3, txt: "Jetzt hat Lena 3 Plättchen. Wie viele ihrer Zahlen liegen zwischen 100 000 und 199 999?", cols: 1, items: [FT("Wo muss ein Plättchen auf jeden Fall liegen?"), { e: ["[5] + [4] + [3] + [2] + [1] = [15] Zahlen"], gorder: [[0, "Ein Plättchen liegt bei HT. Verteile die anderen 2 auf ZT bis E."]] }] },
   ] },
 /* S. 3 */
 { t: "Plättchen verschieben",
   tasks: [
    { lv: 2, txt: "Ole legt die Zahl 424 105. Dann verschiebt er genau ein Plättchen.", cols: 1, items: [{ sth: STH(424105, C6) }] },
    { lv: 2, txt: "", tables: [{ head: ["Plättchen", "neue Zahl", "Unterschied"], ex: [], rows: [["HT → ZT", "[334105]", "− [90000]"], ["ZT → T", "[415105]", "− [9000]"], ["T → H", "[423205]", "− [900]"], ["H → Z", "[424015]", "− [90]"], ["HT → T", "[325105]", "− [99000]"]] }] },
    { lv: 2, txt: "Und Z → HT?", cols: 1, items: [FT("Bei Z → HT: Schau genau, was in der Z-Spalte liegt."), { e: ["Z → HT"], choice: { q: "", opts: ["geht", "geht nicht"], ok: 1 }, small: true, lab: "Z nach HT" }, N("In der Z-Spalte liegt kein Plättchen (424 105 hat 0 Zehner). Ole kann also kein Plättchen von Z wegnehmen.", "Was ist los?")] },
    { lv: 3, txt: "Schau dir die Unterschiede an. Was fällt dir auf?", cols: 1, items: [{ choice: { q: "In die Nachbarspalte rechts: Unterschied", opts: ["9, 90, 900, 9 000 oder 90 000", "10, 100, 1 000 …", "immer 9"], ok: 0 } }, N("Man nimmt eine Stufenzahl weg und legt eine zehnmal kleinere dazu, z. B. 10 000 − 1 000 = 9 000.", "Erkläre, warum …")] },
    { lv: 3, txt: "Kann sich die Zahl durch Verschieben eines Plättchens um genau 990 ändern? Und um 500?", cols: 2, items: [{ e: ["um 990:"], choice: { q: "", opts: ["ja", "nein"], ok: 0 }, small: true, lab: "990" }, { e: ["um 500:"], choice: { q: "", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "500" }] },
    { lv: 3, txt: "", cols: 1, items: [FT("Schreibe alle Unterschiede auf, die beim Verschieben von T in eine andere Spalte entstehen."), N("990 geht: von T nach Z (1 000 − 10 = 990). 500 geht nicht: Der Unterschied ist immer eine Stufenzahl minus eine kleinere Stufenzahl: 9, 90, 99, 900, 990, 999 …", "Begründe …")] },
   ] },
 /* S. 4 */
 { t: "Ziffernkarten",
   tasks: [
    { lv: 2, txt: "Bilde sechsstellige Zahlen. Verwende jede Karte genau einmal.", cols: 2, items: [{ html: ZK("035789"), cols: 2 }, ...[["die größte Zahl", 987530], ["die kleinste Zahl", 305789], ["die größte ungerade Zahl", 987503], ["die kleinste gerade Zahl", 305798], ["am nächsten an 500 000", 503789], ["am nächsten an 600 000", 598730]].map(([t, n]) => ({ e: [`${t}:`, `[${n}]`], small: true, lab: t }))] },
    { lv: 2, txt: "", cols: 1, items: [FT("Für „am nächsten an 600 000“ musst du eine Zahl knapp darunter und eine knapp darüber vergleichen.")] },
    { lv: 3, txt: "Wie viele verschiedene sechsstellige Zahlen kannst du mit den sechs Karten bilden?", cols: 1, items: [FT("Wie viele Karten sind für die erste Stelle erlaubt? Wie viele bleiben dann noch übrig?"), { e: ["[5] · [5] · [4] · [3] · [2] · [1] = [600]"], small: true }, N("Vorne darf keine 0 stehen: 5 Möglichkeiten. Danach bleiben 5, dann 4, 3, 2, 1 Karten.", "Begründe …")] },
    { lv: 3, txt: "Bilde mit den Karten 1 bis 6 eine Zahl, die möglichst nah an 400 000 liegt.", cols: 1, items: [{ html: ZK(123456) }, { e: ["Meine Zahl: [412356]", "Abstand zu 400 000: [12356]"], small: true, lab: "nah an 400000" }, N("Die größte Zahl mit 3 vorne ist 365 421. Sie ist 34 579 von 400 000 entfernt, das ist weiter als 12 356.", "Warum ist eine Zahl mit 3 vorne schlechter?")] },
    { lv: 3, txt: "Tausche in 538 972 zwei Ziffern so, dass die Zahl möglichst wenig größer wird.", cols: 1, items: [{ e: ["538 972 → [539872]"] }, N("Ich verändere möglichst weit rechts. 7 und 2 tauschen geht nicht (wird kleiner). 8 und 9 tauschen: 539 872, nur um 900 größer.", "Warum gerade diese Ziffern?")] },
   ] },
 /* S. 5 */
 { t: "Zahlenrätsel",
   tip: { l: ["Ein gutes Rätsel hat genau so viele Hinweise wie nötig,", "nicht mehr und nicht weniger."] },
   tasks: [
    { lv: 2, txt: "Wer bin ich?", cols: 2, items: [RA("Ich bin die kleinste sechsstellige Zahl mit lauter verschiedenen Ziffern.", ["[102345]"]), RA("Ich bin die größte sechsstellige Zahl mit der Ziffernsumme 10.", ["[910000]"]), RA("Ich bin die kleinste sechsstellige Zahl mit der Ziffernsumme 10.", ["[100009]"]), RA("Ich bin die größte fünfstellige Zahl, die man mit genau 3 Plättchen legen kann.", ["[30000]"])] },
    { lv: 2, txt: "Finde alle Lösungen (von klein nach groß).", cols: 1, items: [FT("Wie viele Einsen müssen nach der 2 kommen? Ordne dann wie bei den Plättchen."), RA("Ich liege zwischen 200 000 und 300 000. Nach der 2 kommen nur die Ziffern 0 und 1. Meine Ziffernsumme ist 4.", [...CH([200011, 200101, 200110, 201001, 201010, 201100, 210001, 210010, 210100, 211000], 5).map(l => LIST(l)), "Anzahl: [10]"], "Rätsel 200000")] },
    { lv: 3, txt: "Tim: „Ich bin sechsstellig, meine Ziffernsumme ist 3, und ich bin größer als 300 000.“", cols: 1, items: [{ e: ["Anzahl der Lösungen: [0]"] }, N("Nur 300 000 hat Ziffernsumme 3 und beginnt mit 3. „Größer als 300 000“ schließt sie aus. Besser: „… mindestens 300 000“.", "Wie kann Tim es verbessern?")] },
    { lv: 3, txt: "Schreibe selbst ein Rätsel mit genau zwei Lösungen. Lass es von einem anderen Kind lösen.", cols: 1, items: [N("", "Mein Rätsel …")] },
    { lv: 2, txt: "Welches Rätsel hat mehr Lösungen? Schätze zuerst, dann prüfe.", cols: 1, items: [RA("A: Ich bin sechsstellig und habe die Ziffernsumme 2.<br>B: Ich bin sechsstellig und alle meine Ziffern sind gleich.", ["A hat [6] Lösungen, B hat [9] Lösungen."], "A oder B")] },
   ] },
 /* S. 6 */
 { t: "Am Zahlenstrahl",
   tip: { l: ["Finde zuerst heraus,", "wie groß ein kleiner Schritt ist."] },
   tasks: [
    { lv: 2, txt: "Welche Zahlen zeigen die Pfeile?", cols: 1, items: [FL(0, 1000000, [150000, 350000, 650000, 900000], 50000, [0, 500000, 1000000]), FL(340000, 360000, [342000, 348000, 353000, 359000], 1000, [340000, 345000, 350000, 355000, 360000]), FL(99900, 100100, [99920, 99990, 100030, 100080], 10, [99900, 100000, 100100])] },
    { lv: 2, txt: "Welche Zahl liegt genau in der Mitte?", cols: 2, items: [[250000, 750000], [48000, 52000], [199990, 200010], [360000, 420000]].map(([a, b]) => ({ e: [`${G(a)} und ${G(b)}:`, `[${(a + b) / 2}]`], small: true, lab: `Mitte ${a}` })) },
    { lv: 3, txt: "Auf einem Zahlenstrahl stehen nur 200 000 und 500 000, 3 Striche auseinander. Wo liegt die 0?", cols: 1, items: [{ e: ["Ein Strich ist [100000].", "Die 0 liegt [2] Striche links von 200 000."] }] },
    { lv: 3, txt: "Zwei Zahlen liegen 30 000 auseinander. Genau in ihrer Mitte liegt 500 000.", cols: 1, items: [{ e: ["[485000] und [515000]"] }] },
    { lv: 3, txt: "Ein Zahlenstrahl von 0 bis 1 000 000 ist 20 cm lang.", cols: 1, items: [{ e: ["1 cm entspricht [50000].", "350 000 liegt bei [7] cm.", "Bei 13 cm liegt [650000]."] }] },
   ] },
 /* S. 7 */
 { t: "Runden und Ziffernlücken",
   tasks: [
    { lv: 2, txt: "Ein Dorf hat gerundet 12 000 Einwohner (auf Tausender gerundet).", cols: 1, items: [{ e: ["mindestens [11500], höchstens [12499]"] }] },
    { lv: 3, txt: "Auf Zehntausender gerundet: 50 000. Auf Tausender gerundet: 45 000. Welche Zahlen sind möglich?", cols: 1, items: [FT("Schreibe für jede Rundung auf, von wo bis wo die Zahlen gehen. Wo überschneiden sie sich?"), { e: ["von [45000] bis [45499]", "Anzahl: [500]"] }] },
    { lv: 3, txt: "Für ▢ steht in einer Zeile immer dieselbe Ziffer. Wie viele Möglichkeiten gibt es?", cols: 1, items: [FT("In der letzten Zeile hat die linke Zahl 5 Stellen, die rechte 6."), { e: ["4▢2 618 < 452 000: Anzahl [5]", "36▢ 512 > 36▢ 521: Anzahl [0]", "7▢ 999 < 7▢▢ 000: Anzahl [10]"], small: true, lab: "Ziffernlücken" }] },
    { lv: 3, txt: "Jedes ▢ darf eine andere Ziffer sein: 58▢ 300 < 583 ▢00.", cols: 1, items: [FT("Überlege zuerst, welche Ziffern für das erste ▢ überhaupt gehen."), { e: ["erstes ▢ = 0, 1, 2: [3] · [10] = [30]", "erstes ▢ = 3: zweites ▢ = 4 bis 9: [6]", "zusammen: [36]"], small: true, lab: "zwei Lücken" }] },
    { lv: 2, txt: "Lukas rundet 449 999 auf Hunderttausender: erst auf Tausender (450 000), dann auf Hunderttausender (500 000).", cols: 1, items: [{ e: ["Richtig ist: [400000]"] }, N("449 999 liegt unter 450 000. Lukas hat zweimal gerundet. Man muss immer von der ursprünglichen Zahl aus runden.", "Was ist schiefgegangen?")] },
   ] },
 /* S. 8 */
 { t: "Wie groß ist eine Million?",
   tip: { l: ["Eine Million ist so groß, dass man sie sich kaum vorstellen kann.", "Mit klugen Rechnungen geht es trotzdem."] },
   tasks: [
    { lv: 2, txt: "Wie lange dauert es, bis 1 000 000 zu zählen? Eine Zahl pro Sekunde, ohne Pause.", cols: 1, items: [FT("60 Sekunden sind 1 Minute, 60 Minuten sind 1 Stunde, 24 Stunden sind 1 Tag."), { e: ["Ein Tag hat [86400] Sekunden.", "Eine Woche hat [604800] Sekunden."], small: true }, { e: ["Du brauchst ungefähr"], choice: { q: "", opts: ["2 Tage", "11 bis 12 Tage", "100 Tage"], ok: 1 }, small: true, lab: "Dauer" }] },
    { lv: 3, txt: "Mia: „Ich bin 10 Jahre alt. Also habe ich schon mehr als eine Million Stunden gelebt.“", cols: 1, items: [{ e: ["Stimmt das?"], choice: { q: "", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "Mia" }, N("Ein Jahr hat etwa 365 · 24 ≈ 9 000 Stunden. 10 Jahre sind etwa 90 000 Stunden, also viel weniger als 1 000 000.", "Rechne mit Überschlag …")] },
    { lv: 2, txt: "500 Blatt Papier sind 5 cm hoch.", cols: 1, items: [FT("Wie oft passen 1 000 in 1 000 000?"), { e: ["1 000 Blatt → [10] cm", "1 000 000 Blatt → [10000] cm", "Das sind [100] m."] }] },
    { lv: 3, txt: "Was ist größer: 1 000 000 Sekunden oder 1 000 Stunden?", cols: 1, items: [{ e: ["1 000 Stunden = [3600000] Sekunden"], choice: { q: "größer:", opts: ["1 000 000 Sekunden", "1 000 Stunden"], ok: 1 }, small: true, lab: "Sekunden Stunden" }] },
    { lv: 3, txt: "Finde selbst etwas, von dem es ungefähr eine Million gibt. Erkläre, wie du schätzt.", cols: 1, items: [N("z. B. Einwohner von Köln ≈ 1 Million; Reiskörner in 20 kg Reis …", "Meine Idee …")] },
   ] },
 /* S. 9 */
 { t: "Zahlen zerlegen und bündeln",
   tasks: [
    { lv: 2, txt: "Fülle aus.", tables: [{ head: ["Zahl", "ZT", "T", "H"], ex: [], rows: [["340 000", "[34] ZT", "[340] T", "[3400] H"], ["1 000 000", "[100] ZT", "[1000] T", "[10000] H"]] }] },
    { lv: 2, txt: "Tom: „457 300 hat 7 Tausender.“ Lisa: „457 300 hat 457 Tausender.“", cols: 1, items: [{ choice: { q: "Wer hat recht?", opts: ["Tom", "Lisa", "beide"], ok: 2 } }, N("Tom meint die Tausenderziffer. Lisa meint, wie viele ganze Tausender in der Zahl stecken.", "Erkläre …")] },
    { lv: 2, txt: "Wie oft passt …", cols: 2, items: [[1000, 1000], [10000, 100], [100, 10000], [250, 4000]].map(([a, r]) => ({ e: [`${G(a)} in 1 000 000?`, `[${r}]`], small: true, lab: `passt ${a}` })) },
    { lv: 3, txt: "Schreibe als Zahl. Achtung: Die Teile sind durcheinander.", cols: 1, items: [FT("Bei 12 T und 15 H musst du bündeln."), { e: ["4 H + 3 HT + 9 Z + 2 T = [302490]"] }, { e: ["12 T + 15 H + 6 E = [13506]"] }, { e: ["8 ZT + 25 T + 30 Z = [105300]"] }] },
    { lv: 3, txt: "Wie viele Zahlen liegen dazwischen?", cols: 1, items: [{ e: ["zwischen 999 990 und 1 000 000: [9]", "zwischen 100 000 und 1 000 000: [899999]"], small: true, lab: "dazwischen" }] },
    { lv: 3, txt: "Ordne der Größe nach. Beginne mit der kleinsten Zahl.", cols: 1, items: [FT("Schreibe jede Zahl zuerst als normale Zahl."), { ord: ORD(["1 010 H", "9 HT 9 Z", "909 T", "99 ZT", "98 ZT 15 T"], 0, 5), lab: "Ordnen" }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Spiegelzahlen",
   tip: { l: ["Spiegelzahlen liest man vorwärts und rückwärts gleich,", "z. B. 123 321 oder 708 807."] },
   tasks: [
    { lv: 2, txt: "Finde die nächste Spiegelzahl und berechne den Abstand.", cols: 1, items: [FT("Bei einer Spiegelzahl bestimmen die ersten drei Ziffern schon alles."), ...[123321, 458854, 129921, 349943, 199991].map(n => ({ e: [`${G(n)} → [${NEXTSP(n)}]`, `Abstand: [${NEXTSP(n) - n}]`], small: true, lab: `Spiegel ${n}` }))] },
    { lv: 3, txt: "Welche Abstände gibt es? Erkläre, wann welcher Abstand vorkommt.", cols: 1, items: [N("1 100, wenn sich nur die mittleren Ziffern um 1 erhöhen. 110, wenn die Mitte 99 ist und es weiterspringt. 11, wenn auch die zweite Ziffer 9 ist (z. B. 199 991).", "Erkläre …")] },
    { lv: 3, txt: "Wie viele sechsstellige Spiegelzahlen gibt es?", cols: 1, items: [FT("Wie viele Möglichkeiten gibt es für die erste, zweite und dritte Ziffer?"), { e: ["[9] · [10] · [10] = [900]"] }] },
    { lv: 3, txt: "Fuchs-Frage: Teile einige Spiegelzahlen durch 11.", cols: 1, items: [{ e: ["123 321 : 11 = [11211]", "458 854 : 11 = [41714]"], small: true, lab: "durch 11" }, N("Jede sechsstellige Spiegelzahl ist durch 11 teilbar.", "Was entdeckst du?")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 1, items: [{ e: ["Ole schiebt bei 424 105 ein Plättchen von T nach H: [423205]"], small: true }, { e: ["Auf Tausender gerundet 12 000: kleinste Zahl [11500]"], small: true }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Zahlen in der Stellenwerttafel legen und verändern", "alle Lösungen systematisch finden", "Ziffernkarten geschickt einsetzen", "Zahlenrätsel lösen und selbst erfinden", "mich am Zahlenstrahl orientieren und runden", "mir eine Million vorstellen", "Entdeckungen erklären und begründen"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
