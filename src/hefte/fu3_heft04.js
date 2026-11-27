/* Fuchsheft 4 (Klasse 3, Forderheft) · Mal-Forscher und Teiler
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft4_Mal-Forscher_und_Teiler.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft04", nr: "4", klasse: 3, fuchs: "3", version: 1,
  title: "Mal-Forscher und Teiler",
  sub: "Multiplizieren, dividieren und Zahleigenschaften entdecken",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Zahlen und Operationen (Multiplikation/Division verstehen, Rechengesetze nutzen); Muster und Strukturen (Teilbarkeit, Zahleigenschaften)."],
    ["Didaktischer Kern", "Rechengesetze (Distributivgesetz, Konstanz des Produkts) werden an Punktefeld und Malkreuz begründet; Teiler, Reste und Teilbarkeitsregeln werden entdeckt und verallgemeinert."],
    ["S. 2–6", "Malkreuz; typischer Fehler: zweites Teilprodukt vergessen. Konstanz des Produkts (Analogie zu Heft 2). Reste bilden Folgen mit festem Abstand; 59 = 60 − 1. Teilerpaare als Strategie; Begriff Primzahl einführen, nicht abfragen. Quersummenregel für 3 induktiv entdecken."],
    ["S. 7–10", "Endziffernzyklen: 1, 3, 7, 9 erzeugen alle Endziffern. 43 · 5 > 54 · 3 (gegenintuitiv). Malmauern: mittlerer Stein wirkt quadratisch. Forscherseite: Quadratzahlen haben ungerade viele Teiler."],
    ["Interaktive Umsetzung", "Wo es mehrere Lösungen gibt, ist die Reihenfolge vorgegeben (von klein nach groß). Teilbarkeit wird mit „ja“/„nein“ eingetragen. Begründungen ins freie Feld, danach mit der Fuchs-Erklärung vergleichen (nicht bewertet). Endziffern im Zehnerkreis werden gezeigt, nicht selbst gezeichnet."],
  ],
};
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const KREUZ = (a, n) => { const z = n - n % 10, e = n % 10; return { gt: [[0, 0, "·"], [0, 1, String(z)], [0, 2, String(e)], [1, 0, String(a)], [1, 1, `[${a * z}]`], [1, 2, `[${a * e}]`]], e: [`${a} · ${n} = [${a * n}]`], lab: `Malkreuz ${a} · ${n}` }; };
const TEILER = n => range(1, n).filter(k => n % k === 0);
const MALM = (base, mask) => { const rows = [base]; while (rows[0].length > 1) rows.unshift(rows[0].slice(1).map((v, i) => v * rows[0][i])); return { mauer: rows.map((r, ri) => r.map((v, i) => mask[ri][i] === "g" ? String(v) : `[${v}]`)), lab: `Malmauer ${base.join(", ")}` }; };
const KREIS = (seq, name) => { const P = k => [60 + 46 * Math.sin(k * Math.PI / 5), 60 - 46 * Math.cos(k * Math.PI / 5)];
  let s = '<svg viewBox="0 0 120 125" width="120"><circle cx="60" cy="60" r="46" fill="none" stroke="#999"/>';
  for (let k = 0; k < 10; k++) s += `<circle cx="${P(k)[0]}" cy="${P(k)[1]}" r="2.4"/><text x="${60 + 56 * Math.sin(k * Math.PI / 5)}" y="${64 - 56 * Math.cos(k * Math.PI / 5)}" font-size="10" text-anchor="middle">${k}</text>`;
  return s + `<polygon points="${seq.map(k => P(k).join(",")).join(" ")}" fill="none" stroke="#d0312d" stroke-width="1.6"/><text x="60" y="124" font-size="11" text-anchor="middle" font-weight="700">${name}</text></svg>`; };
const END = r => range(1, 10).map(k => k * r % 10);
const JN = b => b ? "[ja]" : "[nein]";

const PAGES = [
 /* S. 2 */
 { t: "Malkreuz und Nachbaraufgaben",
   tip: { l: ["Große Malaufgaben werden leicht, wenn du sie geschickt zerlegst."] },
   tasks: [
    { lv: 2, txt: "Zerlege die große Zahl in Zehner und Einer. Rechne im Malkreuz.", cols: 2, items: [[7, 38], [6, 47], [8, 56], [9, 73]].map(([a, n]) => KREUZ(a, n)) },
    { lv: 2, txt: "Rechne geschickt mit einer Nachbaraufgabe.", cols: 2, items: [FT("9 · 48: Rechne zuerst 10 · 48. Was ist dann zu viel?"), { html: "" }, { e: ["9 · 48 = 10 · 48 − [48] = [432]"], small: true }, { e: ["8 · 99 = 8 · [100] − [8] = [792]"], small: true }, { e: ["6 · 51 = 6 · [50] + [6] = [306]"], small: true }, { e: ["4 · 199 = 4 · [200] − [4] = [796]"], small: true }] },
    { lv: 3, txt: "Tom rechnet 6 · 34 = 6 · 30 + 4 = 184. Was hat er falsch gemacht?", cols: 1, items: [{ choice: { q: "", opts: ["Er hat die 4 nicht mit 6 multipliziert.", "Er hätte 6 · 40 rechnen müssen.", "Tom hat recht."], ok: 0 }, e: ["Richtig: 6 · 30 + 6 · 4 = [180] + [24] = [204]"], small: true, lab: "Tom" }] },
    { lv: 3, txt: "Finde drei verschiedene Wege für 7 · 49. Welcher ist am geschicktesten?", cols: 1, items: [{ e: ["7 · 40 + 7 · 9 = [280] + [63] = [343]", "7 · 50 − 7 = [350] − [7] = [343]"], small: true, lab: "7 · 49" }, N("Geschickt ist 7 · 50 − 7, weil 49 nah an 50 liegt.", "Mein geschicktester Weg und warum: …")] },
   ], more: "kreuz" },
 /* S. 3 */
 { t: "Verdoppeln und halbieren",
   tasks: [
    { lv: 2, txt: "Rechne und setze fort.", cols: 2, items: [{ e: [[4, 25], [8, 25], [16, 25]].map(([a, b]) => `${a} · ${b} = [${a * b}]`).concat(["[32] · 25 = [800]"]), lab: "· 25" }, { e: [[3, 40], [6, 40], [12, 40]].map(([a, b]) => `${a} · ${b} = [${a * b}]`).concat(["[24] · 40 = [960]"]), lab: "· 40" }, { choice: { q: "Wird ein Faktor verdoppelt, wird das Ergebnis", opts: ["verdoppelt", "halbiert", "gleich"], ok: 0 }, cols: 2 }] },
    { lv: 2, txt: "Rechne und vergleiche.", cols: 4, items: [[4, 150], [8, 75], [2, 300], [1, 600]].map(([a, b]) => ({ e: [`${a} · ${b} = [${a * b}]`] })).concat([{ choice: { q: "Einen Faktor verdoppeln, den anderen halbieren: Das Ergebnis bleibt", opts: ["gleich", "nicht gleich"], ok: 0 } }]) },
    { lv: 2, txt: "Rechne geschickt: Halbiere den ersten Faktor und verdopple den zweiten.", cols: 2, items: [[16, 25], [14, 35], [18, 50], [12, 45]].map(([a, b]) => ({ e: [`${a} · ${b} = [${a / 2}] · [${2 * b}] = [${a * b}]`], small: true })) },
    { lv: 3, txt: "Warum bleibt das Ergebnis gleich? Erkläre mit einem Punktefeld.", cols: 1, items: [FT("Schneide das Punktefeld in Gedanken durch und lege die Teile anders hin."), N("4 · 6 Punkte: Ich schneide das Feld in der Mitte durch und lege die Hälften nebeneinander. Dann sind es 2 · 12 Punkte – genauso viele.", "Erkläre …")] },
    { lv: 3, txt: "Finde Malaufgaben mit dem Ergebnis 360. Der erste Faktor ist gegeben.", cols: 4, items: [1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18].map(a => ({ e: [`${a} · [${360 / a}]`] })) },
   ], more: "verd" },
 /* S. 4 */
 { t: "Teilen mit Rest",
   tasks: [
    { lv: 2, txt: "Teile mit Rest.", cols: 3, items: [[50, 7], [83, 9], [100, 6], [75, 8], [245, 10], [130, 4]].map(([a, b]) => ({ e: [`${a} : ${b} = [${Math.floor(a / b)}] R [${a % b}]`] })) },
    { lv: 2, txt: "Finde alle Zahlen zwischen 50 und 100, die beim Teilen durch 7 den Rest 3 lassen.", cols: 1, items: [FT("Suche zuerst die erste passende Zahl. Wie geht es dann weiter?"), { e: [LIST(range(51, 99).filter(n => n % 7 === 3))], lab: "Rest 3" }] },
    { lv: 3, txt: "Welche Reste können beim Teilen durch 6 vorkommen?", cols: 1, items: [{ e: ["[0], [1], [2], [3], [4], [5]"], small: true }, N("Wäre der Rest 6, könnte man noch einmal 6 wegnehmen – dann passt noch ein Sechser hinein.", "Warum kann der Rest nie 6 oder größer sein?")] },
    { lv: 3, txt: "Ich bin eine Zahl zwischen 20 und 50. Geteilt durch 5 bleibt Rest 2. Geteilt durch 2 bleibt Rest 1. Wer bin ich? Finde alle.", cols: 1, items: [{ e: [LIST([27, 37, 47])] }] },
    { lv: 3, txt: "Fuchs-Rätsel: Ich bin kleiner als 100. Geteilt durch 3 bleibt Rest 2, durch 4 bleibt Rest 3, durch 5 bleibt Rest 4.", cols: 1, items: [FT("Der Rest ist jedes Mal um 1 kleiner als die Zahl, durch die du teilst."), { e: ["Ich bin [59]."] }, N("60 kann man durch 3, 4 und 5 teilen. Bei 59 fehlt jedes Mal genau 1.", "Was fällt dir auf, wenn du 1 dazuzählst?")] },
   ], more: "rest" },
 /* S. 5 */
 { t: "Teiler finden",
   tip: { l: ["Ein Teiler ist eine Zahl, durch die man ohne Rest teilen kann."] },
   tasks: [
    { lv: 2, txt: "Finde alle Teiler (von klein nach groß).", cols: 1, items: [FT("Suche Teilerpaare: 24 = 1 · 24 = 2 · 12 = … Wann kannst du aufhören?"), ...[24, 30, 48, 17].map(n => ({ e: [`${n}: ${LIST(TEILER(n), ", ")}   Anzahl: [${TEILER(n).length}]`], small: true, lab: `Teiler ${n}` }))] },
    { lv: 3, txt: "Woran erkennst du, dass du alle Teiler gefunden hast?", cols: 1, items: [N("Ich suche Paare von vorne: 1 · 24, 2 · 12, 3 · 8, 4 · 6. Wenn sich die Paare treffen (nach 4 kommt 6), bin ich fertig.", "Erkläre …")] },
    { lv: 3, txt: "Welche Zahl bis 50 hat die meisten Teiler?", cols: 1, items: [{ e: ["[48] mit [10] Teilern"], small: true }] },
    { lv: 3, txt: "Zahlen wie 17 haben nur zwei Teiler. Man nennt sie Primzahlen. Finde alle Primzahlen zwischen 1 und 50.", cols: 1, items: [{ e: [LIST(range(2, 50).filter(n => TEILER(n).length === 2))], small: true, lab: "Primzahlen" }, { choice: { q: "Ist 1 eine Primzahl?", opts: ["Ja", "Nein, 1 hat nur einen Teiler."], ok: 1 } }] },
   ], more: "teiler" },
 /* S. 6 */
 { t: "Teilbarkeit",
   tasks: [
    { lv: 2, txt: "Ist die Zahl ohne Rest teilbar? Schreibe ja oder nein.", tables: [{ head: ["Zahl", "durch 2", "durch 5", "durch 10", "durch 3"], ex: [], rows: [120, 345, 471, 500, 612, 735].map(n => [String(n), JN(n % 2 === 0), JN(n % 5 === 0), JN(n % 10 === 0), JN(n % 3 === 0)]) }] },
    { lv: 2, txt: "Bei 2, 5 und 10 erkennt man es schnell. Woran?", cols: 3, items: [["durch 2", 0], ["durch 5", 1], ["durch 10", 2]].map(([t, k]) => ({ e: [t], choice: { q: "", opts: ["letzte Ziffer gerade", "letzte Ziffer 0 oder 5", "letzte Ziffer 0"], ok: k }, lab: t })) },
    { lv: 3, txt: "Bei 3 hilft die letzte Ziffer nicht. Berechne die Ziffernsumme.", cols: 3, items: [120, 345, 471, 500, 612, 735].map(n => ({ e: [`${n}: [${[...String(n)].reduce((a, d) => a + +d, 0)}]`] })) },
    { lv: 3, txt: "Was entdeckst du?", cols: 1, items: [{ choice: { q: "Eine Zahl ist durch 3 teilbar, wenn", opts: ["ihre Ziffernsumme durch 3 teilbar ist", "sie auf 3 endet", "sie ungerade ist"], ok: 0 } }] },
    { lv: 3, txt: "Prüfe deine Regel.", cols: 2, items: [{ e: ["741: Ziffernsumme [12]"], choice: { q: "durch 3 teilbar?", opts: ["ja", "nein"], ok: 0 }, lab: "741" }, { e: ["853: Ziffernsumme [16]"], choice: { q: "durch 3 teilbar?", opts: ["ja", "nein"], ok: 1 }, lab: "853" }] },
    { lv: 3, txt: "Setze eine Ziffer ein, sodass die Zahl durch 3 teilbar ist. Finde alle Möglichkeiten.", cols: 2, items: [{ e: ["52▢: [2], [5], [8]"] }, { e: ["4▢8: [0], [3], [6], [9]"] }] },
   ] },
 /* S. 7 */
 { t: "Endziffern-Muster",
   tasks: [
    { lv: 2, txt: "Schreibe die Endziffern der Malreihen auf (bis zum 10-fachen).", cols: 1, items: [2, 3, 4, 7].map(r => ({ e: [`${r}er: ${LIST(END(r), ", ")}`], small: true, lab: `${r}er-Reihe` })) },
    { lv: 2, txt: "So sehen die Endziffern im Zehnerkreis aus (Beginn bei 0).", cols: 1, items: [{ html: [2, 3, 4, 7].map(r => KREIS([0, ...END(r)], `${r}er`)).join(" ") }] },
    { lv: 3, txt: "Bei welchen Reihen kommen alle zehn Ziffern als Endziffer vor?", cols: 1, items: [{ choice: { q: "", opts: ["1er, 3er, 7er, 9er", "2er, 4er, 6er, 8er", "5er und 10er"], ok: 0 } }, N("Diese Zahlen sind ungerade und keine 5.", "Was haben diese Reihen gemeinsam?")] },
    { lv: 3, txt: "Die 8er-Reihe und die 2er-Reihe haben im Zehnerkreis dieselbe Figur. Stimmt das?", cols: 1, items: [{ html: KREIS([0, ...END(8)], "8er"), e: ["Endziffern 8er: " + LIST(END(8).slice(0, 5), ", ")], choice: { q: "", opts: ["Ja, dasselbe Fünfeck, nur rückwärts", "Nein, ein Stern"], ok: 0 }, small: true, lab: "8er-Figur" }] },
   ] },
 /* S. 8 */
 { t: "Malrätsel",
   tasks: [
    { lv: 2, txt: "Lege mit den Karten 3, 4, 5 eine Aufgabe ▢▢ · ▢.", cols: 2, items: [{ html: ZK(345) }, { html: "" }, ...[[54, 3], [53, 4], [45, 3], [43, 5], [35, 4], [34, 5]].map(([a, b]) => ({ e: [`${a} · ${b} = [${a * b}]`] }))] },
    { lv: 2, txt: "", cols: 2, items: [{ choice: { q: "Am größten:", opts: ["54 · 3", "53 · 4", "43 · 5"], ok: 2 } }, { choice: { q: "Am kleinsten:", opts: ["45 · 3", "35 · 4", "34 · 5"], ok: 0 } }] },
    { lv: 3, txt: "Überrascht dich das größte Ergebnis? Erkläre, warum 43 · 5 größer ist als 54 · 3.", cols: 1, items: [N("5 · 43 heißt 43 fünfmal, 3 · 54 nur dreimal. Die 5 wirkt mehr als der größere Zehner.", "Erkläre …")] },
    { lv: 3, txt: "Löse die Rätsel.", cols: 1, items: [FT("Beim ersten Rätsel hilft Rückwärtsrechnen. Beim zweiten: Welche Zahl mal sich selbst ist ungefähr 650?"), { html: '<div class="sbox">Ich denke mir eine Zahl. Ich multipliziere sie mit 6 und addiere 18. Ich erhalte 300.</div>', e: ["[47]"], lab: "Rätsel 300" }, { html: '<div class="sbox">Zwei Zahlen, die direkt aufeinander folgen, ergeben multipliziert 650.</div>', e: ["[25] · [26]"], lab: "Rätsel 650" }, { html: '<div class="sbox">Zwei Zahlen ergeben addiert 39 und multipliziert 360 (kleinere zuerst).</div>', e: ["[15] und [24]"], lab: "Rätsel 39/360" }] },
    { lv: 3, txt: "Erfinde ein eigenes „Ich denke mir eine Zahl“-Rätsel mit Mal und Plus.", cols: 1, items: [N("Zum Beispiel: Ich multipliziere meine Zahl mit 4 und addiere 7. Ich erhalte 99. → 23", "Mein Rätsel: …")] },
   ] },
 /* S. 9 */
 { t: "Malmauern",
   tip: { l: ["Malmauern: Jeder Stein ist das Produkt der beiden Steine darunter."] },
   tasks: [
    { lv: 2, txt: "Fülle die Malmauern.", cols: 2, items: [FT("Bei der dritten Mauer kennst du den Deckstein. Was ist der Deckstein, wenn du den mittleren Stein noch nicht kennst?"), { html: "" }, MALM([2, 3, 4], ["b", "bb", "ggg"]), MALM([5, 2, 6], ["b", "bb", "ggg"]), MALM([3, 4, 5], ["g", "bb", "gbg"]), MALM([4, 5, 2], ["b", "bb", "ggg"])] },
    { lv: 3, txt: "Verdopple in der ersten Mauer (2, 3, 4) jeweils einen Basisstein. Wie verändert sich der Deckstein?", tables: [{ head: ["Ich verdopple den …", "Basis", "Deckstein"], ex: [], rows: [["linken Stein", "4, 3, 4", "[144]"], ["mittleren Stein", "2, 6, 4", "[288]"], ["rechten Stein", "2, 3, 8", "[144]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [{ choice: { q: "Verdoppelt man den mittleren Stein, wird der Deckstein", opts: ["doppelt so groß", "4-mal so groß", "gleich"], ok: 1 } }, N("Der mittlere Stein steckt in beiden Steinen darüber. Bei Plus-Mauern wird er doppelt gezählt, bei Mal-Mauern zweimal multipliziert.", "Vergleiche mit den Plus-Mauern aus Fuchsheft 3 …")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Zahlen mit ungerade vielen Teilern",
   tip: { l: ["Die meisten Zahlen haben eine gerade Anzahl von Teilern.", "Welche Zahlen haben eine ungerade Anzahl? Und warum?"] },
   tasks: [
    { lv: 2, txt: "Finde alle Teiler. Ist die Anzahl ungerade?", cols: 1, items: [12, 16, 20, 25, 36, 40, 49].map(n => ({ e: [`${n}: ${LIST(TEILER(n), ", ")}   Anzahl: [${TEILER(n).length}]`], choice: { q: "Anzahl ungerade?", opts: ["ja", "nein"], ok: TEILER(n).length % 2 ? 0 : 1 }, small: true, lab: `Teiler ${n}` })) },
    { lv: 3, txt: "Was haben die Zahlen mit ungerade vielen Teilern gemeinsam?", cols: 1, items: [{ choice: { q: "Es sind", opts: ["Quadratzahlen", "Primzahlen", "gerade Zahlen"], ok: 0 } }] },
    { lv: 3, txt: "Erkläre mit Teilerpaaren, warum diese Zahlen eine ungerade Anzahl von Teilern haben.", cols: 1, items: [FT("Schreibe für 36 alle Teilerpaare auf: 1 · 36, 2 · 18, …"), N("Teiler kommen immer als Paare (2 · 18). Bei Quadratzahlen gibt es ein Paar mit zwei gleichen Zahlen (6 · 6). Die 6 zählt nur einmal, darum bleibt ein Teiler ohne Partner.", "Erkläre …")] },
    { lv: 3, txt: "Sage voraus: Hat 100 eine gerade oder ungerade Anzahl von Teilern? Und 90? Prüfe.", cols: 2, items: [{ choice: { q: "100:", opts: ["gerade", "ungerade"], ok: 1 }, e: ["Anzahl: [9]"], lab: "100" }, { choice: { q: "90:", opts: ["gerade", "ungerade"], ok: 0 }, e: ["Anzahl: [12]"], lab: "90" }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [KREUZ(6, 58), { e: ["97 : 8 = [12] R [1]"] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["große Malaufgaben geschickt zerlegen", "Verdoppeln und Halbieren nutzen und begründen", "mit Rest teilen und Rest-Rätsel lösen", "alle Teiler einer Zahl finden", "Teilbarkeitsregeln nutzen", "Muster in Malreihen entdecken und erklären"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  kreuz: { cols: 2, n: 2, gen: () => KREUZ(rnd(3, 9), rnd(21, 99)) },
  verd: { cols: 2, n: 2, gen: () => { const a = 2 * rnd(4, 12), b = 5 * rnd(3, 9); return { e: [`${a} · ${b} = [${a / 2}] · [${2 * b}] = [${a * b}]`], small: true }; } },
  rest: { cols: 3, n: 3, gen: () => { const b = rnd(3, 9), a = rnd(20, 99); return { e: [`${a} : ${b} = [${Math.floor(a / b)}] R [${a % b}]`] }; } },
  teiler: { cols: 1, n: 1, gen: () => { const n = pick([18, 20, 28, 32, 36, 42, 45]); return { e: [`${n}: ${LIST(TEILER(n), ", ")}`], small: true }; } },
};
