/* Fuchsheft 3 (Klasse 4, Forderheft) · Mal-Geteilt-Forscher
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_3_Mal-Geteilt-Forscher.pdf (+ _Loesungen). Seite i = Papierseite i+2.
   MK(a, b, rand): Malkreuz als Tabelle (rand=true: Randzahlen als Lücken); MPZ: Ziffernpuzzle beim Malnehmen (eindeutig). */
const HEFT = {
  id: "fu4heft03", nr: "3", klasse: 4, fuchs: "4", version: 1,
  title: "Mal-Geteilt-Forscher",
  sub: "Malkreuz, Ziffernpuzzle, geschickt rechnen, Teilbarkeit, Reste, Teiler und Zahlenmuster",
  tool: ["stt", "ht"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Zahlen und Operationen (Rechengesetze, Teilbarkeit, Rechenverfahren verstehen); Muster und Strukturen."],
    ["Didaktischer Kern", "Multiplikation und Division werden über Zerlegung (Malkreuz), Rechengesetze, Teilbarkeit und Restbetrachtungen strukturell vertieft. Ziffernpuzzle und Rekordaufgaben fördern Umkehrdenken und Optimieren."],
    ["S. 2–6", "Malkreuz als Darstellung des Distributivgesetzes; Randzahlen über Umkehrung. Typische Fehlvorstellung „nur Gleiches mal Gleiches“. Falle: Mit 4 vorne ist das Produkt höchstens 19 996. Rekorde 4 321 · 5, 431 · 52. Konstanz des Produkts; Plus-Strategie ist übertragen falsch. Quersummenregel über 9 + 1, 99 + 1. kgV-Idee ohne Fachbegriff, Reste im Sachkontext, Reste von Stufenzahlen modulo 7."],
    ["S. 7–11", "Nullen im Quotienten, Stellenzahl über Überschlag (eine Zeile ist richtig – kritisch prüfen). Teilerpaare; Quadratzahlen haben ungerade Teileranzahl. Rückwärtsarbeiten, 1 000 000 = 2⁶ · 5⁶, Überschlag mit Kubikzahlen. 37 · 3 = 111, Mal-11-Regel, 15 873 · 7 = 111 111. Zyklische Zahl 142 857 = 999 999 : 7."],
    ["Interaktive Umsetzung", "Malkreuze und Puzzles als Tabellen mit Lücken; große Zahlen ohne Leerzeichen eingeben. Teilbarkeit mit „ja“/„nein“. Bei „Finde alle“ ist die Reihenfolge vorgegeben (von klein nach groß). Begründungen ins freie Feld, Vergleich mit der Fuchs-Erklärung (nicht bewertet)."],
  ],
};
const G = fmtN;
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const LIST = l => l.map(n => `[${n}]`).join(", ");
const MK = (a, b, rand = false, give = false) => { const B = rand ? x => `[${x}]` : x => x;
  const rows = [["·", ...a.map((x, i) => i ? B(x) : x), ""], ...b.map(y => [B(y), ...a.map(x => give ? x * y : `[${x * y}]`), `[${a.reduce((s, x) => s + x * y, 0)}]`]), ["", "", "", `[${a.reduce((s, x) => s + x, 0) * b.reduce((s, y) => s + y, 0)}]`]];
  return { head: ["", "", "", "Summe"], ex: [], rows }; };
const PL = ["E", "Z", "H", "T", "ZT", "HT"];
const MPZ = (a, k) => { const r = a * k, W = String(r).length, A = String(a).padStart(W, " "), R = String(r);
  const fa = [...A].map((x, i) => { const c = W - 1 - i; return x !== " " && k % 2 && k !== 5 && c % 2 === 1 ? `[${x}]` : x === " " ? "" : x; });
  const fr = [...R].map((x, i) => { const c = W - 1 - i; return !(k % 2 && k !== 5 && c % 2 === 1) && c % 2 === 0 ? `[${x}]` : x; });
  return { head: [...PL.slice(0, W).reverse(), ""], ex: [], rows: [[...fa, `· ${k}`], [...fr, "="]] }; };
const JN = b => `[${b ? "ja" : "nein"}]`;
const TEIL = n => [G(n), JN(n % 2 === 0), JN(n % 3 === 0), JN(n % 5 === 0), JN(n % 9 === 0)];
const PAARE = n => { const l = []; for (let d = 1; d * d <= n; d++) if (n % d === 0) l.push(d); return l; };

const PAGES = [
 /* S. 2 */
 { t: "Das Malkreuz",
   tip: { l: ["Große Malaufgaben werden leicht,", "wenn man sie geschickt zerlegt."], eq: "34 · 26: 600 + 180 + 80 + 24 = 884" },
   tasks: [
    { lv: 2, txt: "Fülle das Malkreuz aus.", tables: [MK([20, 6], [30, 4]), MK([40, 3], [200, 7]), MK([60, 8], [100, 50])] },
    { lv: 3, txt: "Hier fehlen die Zahlen am Rand. Finde sie heraus.", cols: 1, items: [FT("Wenn du ein Produkt und eine Randzahl kennst, hilft die Umkehraufgabe.")] },
    { lv: 3, txt: "", tables: [MK([30, 7], [40, 5], true, true), MK([20, 9], [300, 6], true, true)] },
    { lv: 2, txt: "Ali zerlegt 48 · 25 so: 40 · 20 + 8 · 5 = 840.", cols: 1, items: [{ e: ["Es fehlen 40 · 5 + 8 · 20 = [360].", "Richtig: 48 · 25 = [1200]"] }, N("Er hat 40 · 5 und 8 · 20 vergessen. Im Malkreuz gibt es 4 Teilprodukte.", "Was hat er vergessen?")] },
    { lv: 3, txt: "Rechne 98 · 76 auf zwei Wegen.", cols: 1, items: [{ e: ["(90 + 8) · (70 + 6) = 6 300 + 540 + 560 + 48 = [7448]", "(100 − 2) · 76 = 7 600 − [152] = [7448]"], small: true, lab: "98 mal 76" }, { e: ["Geschickter ist"], choice: { q: "", opts: ["der erste Weg", "der zweite Weg"], ok: 1 }, small: true, lab: "Weg" }] },
    { lv: 3, txt: "Malkreuz für 346 · 27.", cols: 1, items: [{ e: ["Teilprodukte: [6]", "346 · 27 = [9342]"] }] },
   ] },
 /* S. 3 */
 { t: "Ziffernpuzzle und Rekorde",
   tasks: [
    { lv: 2, txt: "Ergänze die fehlenden Ziffern.", cols: 1, items: [FT("Beginne bei den Einern. Achte auf den Übertrag.")] },
    { lv: 2, txt: "", tables: [MPZ(47138, 6), MPZ(29514, 7), MPZ(80736, 9)] },
    { lv: 3, txt: "7▢▢▢ · 4 = 30▢▢2 hat viele Lösungen. Finde die drei kleinsten.", cols: 1, items: [FT("Welche Einerziffer mal 4 endet auf 2?"), { e: ["[7503] · 4 = [30012]", "[7508] · 4 = [30032]", "[7513] · 4 = [30052]"], small: true, lab: "7xxx" }] },
    { lv: 3, txt: "Warum gibt es bei 4▢▢▢ · 4 = 30▢▢2 keine Lösung?", cols: 1, items: [{ e: ["4 999 · 4 = [19996]"] }, N("Mit 4 vorne bleibt das Ergebnis unter 20 000, es kann nie mit 30 beginnen.", "Begründe …")] },
    { lv: 3, txt: "Setze 1, 2, 3, 4, 5 so ein, dass das Produkt möglichst groß wird.", cols: 1, items: [{ html: ZK(12345) }, FT("Wo bringt die 5 am meisten? Probiere und vergleiche."), { e: ["▢▢▢▢ · ▢: [4321] · [5] = [21605]", "▢▢▢ · ▢▢: [431] · [52] = [22412]"], small: true, lab: "Rekord groß" }] },
    { lv: 3, txt: "Und das kleinste Produkt ▢▢▢ · ▢▢?", cols: 1, items: [{ e: ["[245] · [13] = [3185]"] }] },
    { lv: 2, txt: "Kann ein Produkt ▢▢▢▢ · ▢ sechsstellig sein?", cols: 1, items: [{ e: ["größtes Produkt: 9 999 · 9 = [89991]"], choice: { q: "", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "sechsstellig" }] },
   ] },
 /* S. 4 */
 { t: "Geschickt malnehmen",
   tasks: [
    { lv: 2, txt: "Rechne geschickt.", cols: 2, items: [FT("25 · 4 = 100, 125 · 8 = 1 000. Und 99 ist fast 100."), { e: ["25 · 48 = 100 · [12] = [1200]"] }, { e: ["125 · 64 = 1 000 · [8] = [8000]"] }, { e: ["99 · 456 = 45 600 − 456 = [45144]"] }, { e: ["4 · 37 · 25 = 100 · 37 = [3700]"] }, { e: ["50 · 864 = [43200]"] }, { e: ["999 · 7 = 7 000 − 7 = [6993]"] }] },
    { lv: 2, txt: "Mila: „Mal 50 ist einfach: erst mal 100, dann halbieren.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["ja", "nein"], ok: 0 } }, N("50 ist die Hälfte von 100. Nimmt man mit der Hälfte mal, ist das Ergebnis halb so groß.", "Erkläre …")] },
    { lv: 2, txt: "Gegensinnig verändern: Ergänze.", cols: 1, items: [{ e: ["24 · 50 = 12 · [100] = 6 · [200] = 48 · [25]"] }, { e: ["36 · 250 = 18 · [500] = 9 · [1000] = [9000]"] }] },
    { lv: 3, txt: "Tom: „38 + 47 = 40 + 45. Dann ist auch 38 · 47 = 40 · 45.“", cols: 1, items: [FT("Rechne beide Aufgaben aus. Ein Malkreuz kann helfen."), { e: ["38 · 47 = [1786]", "40 · 45 = [1800]"], choice: { q: "Hat Tom recht?", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "Tom" }] },
    { lv: 3, txt: "Malaufgaben mit dem Ergebnis 3 600 ohne Null (kleiner Faktor zuerst, von klein nach groß).", cols: 1, items: [FT("Zerlege 3 600 = 36 · 100 und denke an 4 · 25 = 100."), { e: ["[16] · [225]", "[25] · [144]", "[48] · [75]"], small: true, lab: "3600" }] },
   ] },
 /* S. 5 */
 { t: "Teilbarkeitsregeln",
   tip: { l: ["Mit Teilbarkeitsregeln erkennst du ohne Rechnen,", "ob eine Division aufgeht."] },
   tasks: [
    { lv: 2, txt: "Teilbar oder nicht? Schreibe ja oder nein.", cols: 1, items: [FT("Durch 3 (oder 9) teilbar ist eine Zahl, wenn ihre Ziffernsumme durch 3 (oder 9) teilbar ist.")] },
    { lv: 2, txt: "", tables: [{ head: ["Zahl", ": 2", ": 3", ": 5", ": 9"], ex: [], rows: [123456, 370260, 999999, 504000].map(TEIL) }] },
    { lv: 3, txt: "Warum funktioniert die Regel mit der Ziffernsumme? Erkläre an 312.", cols: 1, items: [N("312 = 3 · 99 + 3 + 1 · 9 + 1 + 2. Die 99er und 9er sind durch 9 (und 3) teilbar. Übrig bleiben 3 + 1 + 2 = 6, die Ziffernsumme.", "„Jeder Zehner ist 9 + 1, jeder Hunderter ist 99 + 1 …“")] },
    { lv: 2, txt: "Setze eine Ziffer ein, sodass die Zahl durch 3 teilbar ist. Alle Möglichkeiten, von klein nach groß.", cols: 1, items: [{ e: ["47▢ 126: " + LIST([1, 4, 7])] }, { e: ["▢00 000: " + LIST([3, 6, 9])] }, { e: ["5▢5 555: " + LIST([2, 5, 8])] }] },
    { lv: 3, txt: "Durch 9 teilbar → immer durch 3 teilbar? Und umgekehrt?", cols: 2, items: [{ e: ["durch 9 → durch 3:"], choice: { q: "", opts: ["immer", "nicht immer"], ok: 0 }, small: true, lab: "9 zu 3" }, { e: ["durch 3 → durch 9:"], choice: { q: "", opts: ["immer", "nicht immer"], ok: 1 }, small: true, lab: "3 zu 9" }] },
    { lv: 3, txt: "Sechsstellig, nur Ziffern 1 und 2, durch 9 teilbar.", cols: 1, items: [FT("Welche Ziffernsummen sind mit sechs Ziffern 1 oder 2 überhaupt möglich?"), { e: ["kleinste: [111222]", "größte: [222111]"] }] },
   ] },
 /* S. 6 */
 { t: "Rest – und was nun?",
   tasks: [
    { lv: 3, txt: "Welche Zahlen zwischen 100 und 200 lassen beim Teilen durch 2, 3, 4, 5 und 6 immer den Rest 1?", cols: 1, items: [FT("Was weißt du über die Zahl, die 1 kleiner ist?"), { e: ["[121] und [181]"] }] },
    { lv: 2, txt: "Ein Bauer hat 1 000 Eier. Er packt sie in Sechserkartons.", cols: 1, items: [{ e: ["volle Kartons: [166]", "übrige Eier: [4]", "Kartons für alle Eier: [167]"], small: true, lab: "Eier" }, N("Es kommt auf die Frage an: volle Kartons → abrunden (166). Alle Eier verpacken → aufrunden (167).", "Zwei Antworten bei derselben Rechnung – wie kann das sein?")] },
    { lv: 3, txt: "Teile durch 7. Welche Reste entstehen?", tables: [{ head: ["Zahl", "Rest"], ex: [], rows: [1, 10, 100, 1000, 10000, 100000, 1000000].map(n => [G(n), `[${n % 7}]`]) }] },
    { lv: 3, txt: "Erfinde eine Sachaufgabe, bei der man beim Ergebnis aufrunden muss.", cols: 1, items: [N("z. B. 250 Kinder fahren mit Bussen zu je 45 Plätzen: 6 Busse.", "Meine Aufgabe …")] },
    { lv: 3, txt: "Heute ist Montag. Welcher Wochentag ist …", cols: 2, items: [FT("Nutze deine Reste von oben."), { e: ["in 1 000 Tagen?"], choice: { q: "", opts: ["Samstag", "Sonntag", "Montag"], ok: 1 }, small: true, lab: "1000 Tage" }, { e: ["in 1 000 000 Tagen?"], choice: { q: "", opts: ["Montag", "Dienstag", "Mittwoch"], ok: 1 }, small: true, lab: "Million Tage" }] },
   ] },
 /* S. 7 */
 { t: "Geteilt verstehen",
   tasks: [
    { lv: 2, txt: "Prüfe die Rechnungen. Nicht jede ist falsch.", cols: 1, items: [FT("Mache zuerst einen Überschlag: Wie viele Stellen muss das Ergebnis haben?"), ...[["4 824 : 8 = 63", 0, 603], ["7 245 : 5 = 1 449", 1, 1449], ["36 108 : 9 = 412", 0, 4012], ["5 616 : 6 = 9 360", 0, 936]].map(([s, ok, r]) => ({ e: [s, `richtig: [${r}]`], choice: { q: "", opts: ["stimmt", "falsch"], ok: ok ? 0 : 1 }, small: true, lab: s }))] },
    { lv: 3, txt: "Wie viele Stellen hat 36 108 : 9, schon vor dem Rechnen?", cols: 1, items: [{ e: ["[4] Stellen"] }, N("36 : 9 ist die erste Teilaufgabe, 36 sind Tausender. Das Ergebnis beginnt bei den Tausendern.", "Erkläre …")] },
    { lv: 3, txt: "Setze 2, 4, 6, 8 ein: ▢▢▢ : ▢. Das Ergebnis soll möglichst groß sein und aufgehen.", cols: 1, items: [FT("Teile durch die kleinste Karte. Prüfe dann, ob die Division aufgeht."), { e: ["[864] : [2] = [432]"] }] },
    { lv: 3, txt: "Welche Zahlen zwischen 1 000 und 2 000 sind durch 7, 8 und 9 teilbar?", cols: 1, items: [FT("Eine solche Zahl ist ein Vielfaches von 7 · 8 · 9."), { e: ["7 · 8 · 9 = [504]", "[1008] und [1512]"] }] },
    { lv: 2, txt: "Sage die Stellenzahl vorher, dann rechne.", cols: 2, items: [[47916, 6], [3240, 9], [56056, 8], [1000000, 125]].map(([a, b]) => ({ e: [`${G(a)} : ${b}`, `[${String(a / b).length}] Stellen: [${a / b}]`], small: true, lab: `${a}:${b}` })) },
   ] },
 /* S. 8 */
 { t: "Teiler-Detektive",
   tasks: [
    { lv: 2, txt: "Finde alle Teiler von 360 in Paaren.", cols: 1, items: [FT("Teiler kommen immer in Paaren vor: 1 · 360, 2 · 180 …"), { e: [...PAARE(360).slice(0, 6).map(d => `${d} · [${360 / d}]`), ...PAARE(360).slice(6).map(d => `${d} · [${360 / d}]`)].reduce((acc, s, i) => { (acc[Math.floor(i / 3)] ||= []).push(s); return acc; }, []).map(l => l.join(" · ")).concat(["Anzahl der Teiler: [24]"]), small: true, lab: "Teiler 360" }] },
    { lv: 2, txt: "Woran merkst du, dass du alle Teiler gefunden hast?", cols: 1, items: [N("Wenn sich die Paare treffen (18 · 20). Danach würden nur noch die Paare getauscht.", "Erkläre …")] },
    { lv: 3, txt: "Alle Zahlen bis 100 mit genau drei Teilern (von klein nach groß).", cols: 1, items: [{ e: [LIST([4, 9, 25, 49])] }, { choice: { q: "Es sind alles", opts: ["gerade Zahlen", "Quadratzahlen", "Zehnerzahlen"], ok: 1 } }] },
    { lv: 3, txt: "Warum haben die meisten Zahlen eine gerade Anzahl Teiler?", cols: 1, items: [N("Teiler kommen in Paaren. Nur bei Quadratzahlen ist ein Paar doppelt (z. B. 6 · 6 bei 36), dann ist die Anzahl ungerade.", "Begründe …")] },
    { lv: 3, txt: "Welche Zahlen bis 100 haben die meisten Teiler? (von klein nach groß)", cols: 1, items: [FT("Zahlen mit vielen kleinen Faktoren (2, 3, 5) haben viele Teiler."), { e: [LIST([60, 72, 84, 90, 96]), "mit je [12] Teilern"] }] },
   ] },
 /* S. 9 */
 { t: "Rückwärts denken",
   tasks: [
    { lv: 2, txt: "Ich denke mir eine Zahl. Ich multipliziere sie mit 8, ziehe 400 ab und teile durch 4. Ich erhalte 9 900.", cols: 1, items: [FT("Arbeite rückwärts und nimm immer die Umkehraufgabe."), { e: ["9 900 · 4 = [39600]", "+ 400 = [40000]", ": 8 = [5000]"] }] },
    { lv: 3, txt: "1 000 000 soll das Produkt zweier Zahlen ohne Null sein.", cols: 1, items: [FT("Zerlege 1 000 000 in lauter 10er. Und jede 10 in 2 · 5."), { e: ["[64] · [15625] = 1 000 000"] }] },
    { lv: 2, txt: "Das Produkt zweier aufeinanderfolgender Zahlen ist 9 900.", cols: 1, items: [{ e: ["[99] und [100]"] }] },
    { lv: 3, txt: "Das Produkt von drei aufeinanderfolgenden Zahlen ist 24 360.", cols: 1, items: [FT("Welche Zahl mal sich selbst und noch einmal mal sich selbst ist ungefähr 24 000?"), { e: ["[28] · [29] · [30]"] }] },
    { lv: 3, txt: "Ich liege zwischen 1 000 und 2 000. Durch 9 bleibt 8, durch 10 bleibt 9, durch 11 bleibt 10 übrig.", cols: 1, items: [FT("Was passiert, wenn du zur Zahl 1 dazurechnest?"), { e: ["Ich bin [1979]."] }] },
   ] },
 /* S. 10 */
 { t: "Mal-Muster",
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 3, items: [3, 6, 9, 12, 15, 27].map(k => ({ e: [`37 · ${k} = [${37 * k}]`] })) },
    { lv: 3, txt: "Warum funktioniert das Muster?", cols: 1, items: [N("37 · 3 = 111. 37 · 6 ist das Doppelte, also 222 … 37 · (3 · k) = 111 · k.", "Erkläre …")] },
    { lv: 2, txt: "Mal 11 im Kopf: 11 · 45 = 495, 11 · 72 = 792.", cols: 2, items: [FT("Rechne 11 · 45 als 10 · 45 + 1 · 45."), { e: ["11 · 63 = [693]"] }, { e: ["11 · 87 = [957]"] }] },
    { lv: 3, txt: "Mit welcher Zahl musst du 15 873 malnehmen?", cols: 2, items: [{ e: ["für 111 111: [7]"] }, { e: ["für 222 222: [14]"] }] },
    { lv: 3, txt: "Rechne und setze das Muster fort.", cols: 1, items: [FT("Mal 9 ist dasselbe wie mal 10 minus einmal."), ...[[1, 2], [12, 3], [123, 4], [1234, 5], [12345, 6]].map(([a, b]) => ({ e: [`${G(a)} · 9 + ${b} = [${a * 9 + b}]`] }))] },
   ] },
 /* S. 11 */
 { t: "Forscherseite: Die Zauberzahl 142 857",
   tip: { l: ["Was passiert, wenn man 142 857", "mit 2, 3, 4, 5, 6 und 7 malnimmt?"] },
   tasks: [
    { lv: 2, txt: "Rechne.", tables: [{ head: ["mal", "Ergebnis"], ex: [], rows: [2, 3, 4, 5, 6, 7].map(k => [`· ${k}`, `[${142857 * k}]`]) }] },
    { lv: 3, txt: "Was entdeckst du bei · 2 bis · 6?", cols: 1, items: [{ choice: { q: "", opts: ["immer dieselben Ziffern, im Kreis verschoben", "immer andere Ziffern", "immer gerade Zahlen"], ok: 0 } }] },
    { lv: 3, txt: "Und bei · 7?", cols: 1, items: [{ e: ["999 999 : 7 = [142857]"], choice: { q: "Geht das ohne Rest?", opts: ["ja", "nein"], ok: 0 }, small: true, lab: "durch 7" }] },
    { lv: 3, txt: "Fuchs-Frage: 1 000 000 : 7. Erinnert dich das an Seite 6?", cols: 1, items: [{ e: ["1 000 000 : 7 = [142857] Rest [1]"] }, N("Die Reste sind 3, 2, 6, 4, 5, 1 – genau wie auf Seite 6. Die Ziffern des Ergebnisses sind 1, 4, 2, 8, 5, 7.", "Was fällt dir auf?")] },
    { lv: 2, txt: "Rechne.", cols: 2, items: [{ e: ["142 857 + 857 142 = [999999]"] }, { e: ["142 + 857 = [999]"] }] },
   ] },
 /* S. 12 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["25 · 36 = [900]"] }, { e: ["Teiler von 36: Anzahl [9]"] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["mit dem Malkreuz rechnen und Lücken füllen", "fehlende Ziffern beim Malnehmen finden", "geschickt multiplizieren und gegensinnig verändern", "Teilbarkeitsregeln anwenden und begründen", "Reste sinnvoll deuten", "Teiler systematisch finden", "rückwärts denken"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
