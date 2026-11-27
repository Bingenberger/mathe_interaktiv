/* Fuchsheft 6 (Klasse 3, Forderheft) · Muster und Folgen
   Quelle: Fuchshefte_Mathe_Klasse3/Hefte/Fuchsheft6_Muster_und_Folgen.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = eine Pfote (AB II), lv 3 = zwei Pfoten (AB III). */
const HEFT = {
  id: "fu3heft06", nr: "6", klasse: 3, fuchs: "3", version: 1,
  title: "Muster und Folgen",
  sub: "Wachsende Muster, Regeln und Zusammenhänge entdecken",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Muster und Strukturen (Gesetzmäßigkeiten, funktionale Beziehungen); Zahlen und Operationen."],
    ["S. 2–5", "Explizite statt rekursive Beschreibung (2 · n + 1), Paritätsargument aus der Figur. Verschiedene Zählweisen vergleichen (4 + 3 · (n − 1); n + n + (n + 1)); Max: Doppelzählung. Folgen-Zugehörigkeit über den Rest bei Division durch 8. Differenz der Steigungen (10 € je Woche) als Schlüsselidee."],
    ["S. 6–10", "Operative Beweise mit Plättchen; Summe dreier Nachbarzahlen = 3 · Mitte. Periodische Muster: Division mit Rest. Zweierpotenzen sind keine Treppenzahlen (Vermutung genügt). Rückwärtsarbeiten, Gauß-Idee. Summe der ersten n ungeraden Zahlen = n · n (Winkel im Quadrat)."],
    ["Interaktive Umsetzung", "Figuren werden gezeigt, Anzahlen in Tabellen eingetragen. Bei mehreren Lösungen ist ein Teil vorgegeben. Begründungen ins freie Feld, danach mit der Fuchs-Erklärung vergleichen (nicht bewertet). Eigene Muster für andere Kinder bleiben auf Papier."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const DOT = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#7a4a26"/>`;
const FIGS = (f, ns) => ns.map(n => `<span style="display:inline-block;text-align:center;margin-right:12px;vertical-align:bottom">${f(n)}<br><small>Stufe ${n}</small></span>`).join("");
const LFIG = n => { const d = 12, S = (n + 1) * d + 6; let s = `<svg viewBox="0 0 ${S} ${S}" width="${S * 1.3}">`; for (let i = 0; i <= n; i++) s += DOT(8, S - 8 - i * d); for (let j = 1; j <= n; j++) s += DOT(8 + j * d, S - 8); return s + "</svg>"; };
const QFIG = n => { const d = 12, S = n * d + 6; let s = `<svg viewBox="0 0 ${S} ${S}" width="${S * 1.3}">`; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += DOT(8 + j * d, 8 + i * d); return s + "</svg>"; };
const TREPPE = n => { const d = 12, S = n * d + 6; let s = `<svg viewBox="0 0 ${S} ${S}" width="${S * 1.3}">`; for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) s += DOT(8 + c * d, 8 + r * d); return s + "</svg>"; };
const HOLZ = n => { const d = 22, W = n * d + 8; let s = `<svg viewBox="0 0 ${W} 30" width="${W * 1.3}"><g stroke="#c77b2e" stroke-width="3" stroke-linecap="round">`; for (let i = 0; i <= n; i++) s += `<line x1="${4 + i * d}" y1="4" x2="${4 + i * d}" y2="${4 + d}"/>`; for (let i = 0; i < n; i++) s += `<line x1="${6 + i * d}" y1="4" x2="${2 + (i + 1) * d}" y2="4"/><line x1="${6 + i * d}" y1="${4 + d}" x2="${2 + (i + 1) * d}" y2="${4 + d}"/>`; return s + "</g></svg>"; };
const SH = ["●", "▲", "■"];

const PAGES = [
 /* S. 2 */
 { t: "Wachsende Muster",
   tip: { l: ["Bei wachsenden Mustern lohnt es sich, genau hinzusehen: Was kommt von Stufe zu Stufe dazu?"] },
   tasks: [
    { lv: 2, txt: "Ein wachsendes Muster. Fülle die Tabelle.", cols: 1, items: [{ html: FIGS(LFIG, [1, 2, 3]) }, FT("Für Stufe 10 und 50 musst du nicht zeichnen. Wie hängen Stufe und Plättchen zusammen?")] },
    { lv: 2, txt: "", tables: [{ head: ["Stufe", "1", "2", "3", "4", "5", "10", "50"], ex: [], rows: [["Plättchen", ...[1, 2, 3, 4, 5, 10, 50].map(n => `[${2 * n + 1}]`)]] }] },
    { lv: 3, txt: "Beschreibe, wie du die Plättchen für Stufe 50 berechnet hast.", cols: 1, items: [{ e: ["[50] + [50] + 1 = [101]"], small: true }, N("Jeder Arm hat so viele Plättchen wie die Stufe, dazu kommt das Eckplättchen.", "Beschreibe …")] },
    { lv: 3, txt: "Gibt es eine Stufe mit genau 40 Plättchen?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 } }, N("Es sind immer zwei gleich lange Arme und ein Eckplättchen, also immer eine ungerade Zahl.", "Begründe …")] },
    { lv: 2, txt: "Ein zweites Muster. Wie viele Plättchen hat Stufe 10?", cols: 1, items: [{ html: FIGS(QFIG, [1, 2, 3, 4]) }] },
    { lv: 2, txt: "", tables: [{ head: ["Stufe", "1", "2", "3", "4", "10"], ex: [], rows: [["Plättchen", "1", "[4]", "[9]", "[16]", "[100]"]] }] },
   ], more: "stufe" },
 /* S. 3 */
 { t: "Streichholzmuster",
   tasks: [
    { lv: 2, txt: "Aus Streichhölzern werden Quadrate in einer Reihe gelegt.", cols: 1, items: [{ html: [1, 2, 3].map(HOLZ).join("&nbsp;&nbsp;") }] },
    { lv: 2, txt: "", tables: [{ head: ["Quadrate", "1", "2", "3", "4", "5", "10", "20"], ex: [], rows: [["Hölzer", ...[1, 2, 3, 4, 5, 10, 20].map(n => `[${3 * n + 1}]`)]] }] },
    { lv: 3, txt: "Drei Kinder erklären, wie sie die Hölzer für 10 Quadrate zählen. Wer hat recht?", cols: 1, items: [["Ida", "„Erst 4 Hölzer, dann für jedes neue Quadrat 3 dazu.“ 4 + 9 · 3", 0], ["Max", "„Jedes Quadrat hat 4 Hölzer: 10 · 4 = 40.“", 1], ["Ela", "„Oben 10, unten 10, dazu 11 senkrechte.“ 10 + 10 + 11", 0]].map(([n, t, f]) => ({ html: `<div class="sbox"><b>${n}:</b> ${t}</div>`, choice: { q: "", opts: ["richtig", "falsch"], ok: f }, lab: n })).concat([N("Max hat die Hölzer zwischen zwei Quadraten doppelt gezählt.", "Was hat Max falsch gemacht?")]) },
    { lv: 3, txt: "Jan hat 100 Streichhölzer. Wie viele Quadrate kann er höchstens legen? Bleiben Hölzer übrig?", cols: 1, items: [FT("Nutze Idas Weg rückwärts."), { e: ["[33] Quadrate, es bleiben [0] Hölzer übrig."], small: true }] },
    { lv: 3, txt: "Erfinde ein eigenes Streichholzmuster (z. B. Dreiecke in einer Reihe). Schreibe die Regel auf.", cols: 1, items: [N("Zum Beispiel Dreiecke: 3, 5, 7 Hölzer … Regel: erst 3, dann immer 2 dazu.", "Mein Muster und meine Regel: …")] },
   ], more: "holz" },
 /* S. 4 */
 { t: "Zahlenfolgen",
   tasks: [
    { lv: 2, txt: "Finde die Regel und setze die Folge fort.", cols: 1, items: [
      { e: ["7, 15, 23, 31, [39], [47]   Regel: +[8]"], small: true }, { e: ["1000, 875, 750, [625], [500]   Regel: −[125]"], small: true }, { e: ["3, 6, 12, 24, [48], [96]   Regel: ·[2]"], small: true },
      { e: ["1, 4, 9, 16, [25], [36]"], choice: { q: "Regel:", opts: ["Quadratzahlen", "immer +3", "immer ·2"], ok: 0 }, small: true, lab: "Quadratzahlen" },
      { e: ["2, 3, 5, 8, 13, [21], [34]"], choice: { q: "Regel:", opts: ["Summe der beiden davor", "immer +5", "immer ·2"], ok: 0 }, small: true, lab: "Summe davor" },
      { e: ["100, 99, 97, 94, 90, [85], [79]"], choice: { q: "Regel:", opts: ["−1, −2, −3, …", "immer −5"], ok: 0 }, small: true, lab: "wachsende Sprünge" }] },
    { lv: 3, txt: "Liegt die Zahl 500 in der Folge 7, 15, 23, 31, …? Welche Zahl der Folge liegt am nächsten an 500?", cols: 1, items: [FT("Jede Zahl der Folge ist 7 plus eine Achterzahl."), { choice: { q: "500 liegt in der Folge:", opts: ["ja", "nein"], ok: 1 }, e: ["Am nächsten liegt [495]."], small: true, lab: "500 in der Folge" }] },
    { lv: 2, txt: "In jeder Folge ist eine Zahl falsch. Finde und verbessere sie.", cols: 1, items: [{ e: ["12, 23, 34, 46, 56, 67   falsch: [46]   richtig: [45]"], small: true }, { e: ["900, 810, 720, 640, 540   falsch: [640]   richtig: [630]"], small: true }, { e: ["5, 10, 20, 40, 60, 160   falsch: [60]   richtig: [80]"], small: true }] },
    { lv: 3, txt: "Erfinde zwei Folgen, die beide mit 4, 8 beginnen, aber unterschiedlich weitergehen.", cols: 1, items: [{ e: ["mit +4: 4, 8, [12], [16]", "mit ·2: 4, 8, [16], [32]"], small: true, lab: "4, 8 …" }, N("Es geht auch: 4, 8, 13, 19 (+4, +5, +6, …).", "Meine eigene Folge: …")] },
   ], more: "folge" },
 /* S. 5 */
 { t: "Tabellen und Zusammenhänge",
   tasks: [
    { lv: 2, txt: "Eine Kerze ist 24 cm lang. In jeder Stunde brennt sie 3 cm herunter.", tables: [{ head: ["Stunden", ...range(0, 8).map(String)], ex: [], rows: [["Länge in cm", "24", ...range(1, 8).map(h => `[${24 - 3 * h}]`)]] }] },
    { lv: 2, txt: "", cols: 2, items: [{ e: ["Nach [8] Stunden ist die Kerze abgebrannt."], small: true }, { e: ["Nach [3] Stunden ist sie noch 15 cm lang."], small: true }] },
    { lv: 3, txt: "Lena hat schon 40 € und spart jede Woche 15 € dazu. Tom hat nichts und spart jede Woche 25 €.", tables: [{ head: ["Woche", ...range(0, 6).map(String)], ex: [], rows: [["Lena", "40 €", ...range(1, 6).map(w => `[${40 + 15 * w}]`)], ["Tom", "0 €", ...range(1, 6).map(w => `[${25 * w}]`)]] }] },
    { lv: 3, txt: "", cols: 1, items: [FT("Wie viel holt Tom jede Woche auf?"), { e: ["Nach [4] Wochen haben beide 100 €.", "Tom holt jede Woche [10] € auf."], small: true, lab: "Lena und Tom" }] },
    { lv: 3, txt: "Wie lange würde es dauern, wenn Lena mit 60 € starten würde? Antworte ohne Tabelle.", cols: 1, items: [{ e: ["Nach [6] Wochen gleich, ab der [7]. Woche hat Tom mehr."], small: true }] },
    { lv: 2, txt: "Ein Pferd frisst in 3 Tagen 24 kg Heu.", tables: [{ head: ["Tage", "1", "3", "5", "10"], ex: [], rows: [["Heu in kg", "[8]", "24", "[40]", "[80]"]] }] },
   ] },
 /* S. 6 */
 { t: "Gerade, ungerade und Summen",
   tip: { l: ["Gerade Zahlen kann man als Doppelreihe legen.", "Bei ungeraden Zahlen bleibt ein Plättchen übrig."], eq: "●●●●<br>●●●● &nbsp; 8 gerade &nbsp;&nbsp; ●●●●<br>●●● &nbsp; 7 ungerade" },
   tasks: [
    { lv: 2, txt: "Lege 7 + 5 als Doppelreihen. Was passiert mit den beiden einzelnen Plättchen?", cols: 1, items: [{ choice: { q: "", opts: ["Sie bilden zusammen ein neues Paar.", "Sie bleiben übrig."], ok: 0 }, e: ["7 + 5 = [12] ist gerade."], small: true, lab: "7 + 5" }] },
    { lv: 3, txt: "Begründe mit Plättchen: ungerade + ungerade ergibt immer eine gerade Zahl.", cols: 1, items: [N("Jede ungerade Zahl ist eine Doppelreihe mit einem einzelnen Plättchen. Die beiden einzelnen Plättchen bilden zusammen ein neues Paar. Also ist alles eine Doppelreihe.", "Begründe …")] },
    { lv: 2, txt: "Addiere drei Zahlen, die direkt aufeinander folgen. Vergleiche mit der mittleren Zahl.", cols: 2, items: [FT("Vergleiche die erste und die letzte Zahl mit der mittleren."), { html: "" }, ...[5, 20, 100, 249].map(m => ({ e: [`${m - 1} + ${m} + ${m + 1} = [${3 * m}]`], small: true })), { choice: { q: "Das Ergebnis ist immer", opts: ["3-mal die mittlere Zahl", "doppelt so groß wie die erste Zahl"], ok: 0 } }] },
    { lv: 3, txt: "Kann die Summe von drei aufeinanderfolgenden Zahlen 100 sein?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 }, e: ["33 · 3 = [99]   34 · 3 = [102]"], small: true, lab: "Summe 100" }, N("Die Summe ist immer 3-mal die mittlere Zahl. 100 ist nicht durch 3 teilbar.", "Begründe …")] },
   ] },
 /* S. 7 */
 { t: "Muster, die sich wiederholen",
   tasks: [
    { lv: 2, txt: "Das Muster wiederholt sich immer: ● ▲ ■ ● ▲ ■ ● ▲ ■ … Welches Zeichen steht an Stelle 10, 20, 100, 500?", cols: 4, items: [FT("An welchen Stellen steht immer das ■? Das sind besondere Zahlen."), ...[10, 20, 100, 500].map(n => ({ e: [`Stelle ${n}`], choice: { q: "", opts: SH, ok: (n - 1) % 3 }, lab: `Stelle ${n}` }))] },
    { lv: 3, txt: "Heute ist Montag. Welcher Wochentag ist …", cols: 3, items: [[10, "Donnerstag"], [30, "Mittwoch"], [100, "Mittwoch"]].map(([n, w]) => ({ e: [`in ${n} Tagen: [${w}]`], small: true })) },
    { lv: 3, txt: "", cols: 1, items: [N("Nach 7 Tagen ist wieder Montag. 100 = 14 · 7 + 2, also 2 Tage nach Montag: Mittwoch.", "Wie hast du gerechnet?")] },
    { lv: 3, txt: "Erfinde ein Muster aus 4 Zeichen. Stelle einem anderen Kind die Frage: „Was steht an Stelle 50?“", cols: 1, items: [N("Zum Beispiel ★ ★ ○ ■ – Stelle 50: 50 = 12 · 4 + 2 → ★", "Mein Muster und die Lösung: …")] },
   ] },
 /* S. 8 */
 { t: "Treppenzahlen",
   tip: { l: ["Viele Zahlen kann man als Summe von aufeinanderfolgenden Zahlen schreiben."], eq: "9 = 4 + 5 = 2 + 3 + 4" },
   tasks: [
    { lv: 2, txt: "Ergänze.", cols: 2, items: ["3 = 1 + [2]", "5 = 2 + [3]", "6 = 1 + 2 + [3]", "7 = 3 + [4]", "10 = 1 + 2 + 3 + [4]", "12 = 3 + 4 + [5]", "14 = 2 + 3 + 4 + [5]", "15 = 7 + [8]", "18 = 5 + 6 + [7]", "20 = 2 + 3 + 4 + 5 + [6]"].map(t => ({ e: [t], small: true })) },
    { lv: 3, txt: "Bei manchen Zahlen bis 20 geht das nicht. Finde sie alle (von klein nach groß).", cols: 1, items: [{ e: [LIST([1, 2, 4, 8, 16])] }, { choice: { q: "Was fällt dir auf?", opts: ["Jede Zahl ist das Doppelte der vorigen.", "Es sind alle ungeraden Zahlen.", "Es sind Zehnerzahlen."], ok: 0 } }] },
    { lv: 3, txt: "Sage voraus: Welche nächste Zahl geht auch nicht?", cols: 1, items: [{ e: ["[32]", "Zum Vergleich: 31 = 15 + [16]   33 = 10 + 11 + [12]"], small: true, lab: "nächste Zahl" }] },
    { lv: 3, txt: "Welche Zahlen kann man als Summe von zwei aufeinanderfolgenden Zahlen schreiben?", cols: 1, items: [{ choice: { q: "", opts: ["alle ungeraden Zahlen ab 3", "alle geraden Zahlen", "nur Zehnerzahlen"], ok: 0 } }, N("Zwei Nachbarzahlen sind immer eine gerade und eine ungerade Zahl.", "Begründe …")] },
   ] },
 /* S. 9 */
 { t: "Muster rückwärts und neu",
   tasks: [
    { lv: 3, txt: "Ein Plättchenmuster wächst von Stufe zu Stufe immer um 4 Plättchen. Stufe 5 hat 23 Plättchen.", cols: 1, items: [{ e: ["Stufe 1: [7]   Stufe 20: [83]"], small: true }] },
    { lv: 3, txt: "Stufe 3 soll genau 10 Plättchen haben. Welche Muster passen?", cols: 1, items: [{ e: ["Treppe: 1, 3, [6], [10]", "immer +4: 2, [6], [10]", "immer +3: 4, [7], [10]"], small: true, lab: "Stufe 3 = 10" }] },
    { lv: 2, txt: "Treppenmuster: Wie viele Plättchen hat Stufe 10?", cols: 1, items: [{ html: FIGS(TREPPE, [1, 2, 3]) }] },
    { lv: 2, txt: "", tables: [{ head: ["Stufe", "1", "2", "3", "4", "5", "10"], ex: [], rows: [["Plättchen", "1", "[3]", "[6]", "[10]", "[15]", "[55]"]] }] },
    { lv: 3, txt: "Lege zwei Treppen der gleichen Stufe zusammen. Welche Form entsteht?", cols: 1, items: [FT("Drehe die zweite Treppe auf den Kopf."), { choice: { q: "Es entsteht", opts: ["ein Rechteck", "ein Dreieck", "ein Kreis"], ok: 0 }, e: ["Stufe 10: 10 · [11] = [110], die Hälfte ist [55]."], small: true, lab: "zwei Treppen" }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Ungerade Zahlen und Quadrate",
   tip: { l: ["Forscherfrage: Was passiert, wenn man die ungeraden Zahlen der Reihe nach addiert: 1, 1 + 3, 1 + 3 + 5, …?"] },
   tasks: [
    { lv: 2, txt: "Rechne und vergleiche.", cols: 1, items: [1, 2, 3, 4, 5].map(k => ({ e: [`${range(1, k).map(i => 2 * i - 1).join(" + ")} = [${k * k}]`], small: true })) },
    { lv: 3, txt: "Was fällt dir an den Ergebnissen auf?", cols: 1, items: [{ html: FIGS(QFIG, [1, 2, 3, 4]), choice: { q: "Die Ergebnisse sind", opts: ["Quadratzahlen", "Primzahlen", "Zehnerzahlen"], ok: 0 }, lab: "Quadratzahlen" }, FT("Färbe im Quadrat die Winkel in verschiedenen Farben: 1, dann 3, dann 5, dann 7."), N("Jede ungerade Zahl ist ein Winkel, der das Quadrat um eine Reihe größer macht: 1, +3, +5, +7.", "Erkläre mit dem Bild …")] },
    { lv: 3, txt: "Berechne ohne zu addieren.", cols: 1, items: [{ e: ["1 + 3 + 5 + … + 19 = [100]", "1 + 3 + 5 + … + 39 = [400]"], small: true, lab: "ohne addieren" }] },
    { lv: 3, txt: "Fuchs-Frage: Bis zu welcher ungeraden Zahl musst du addieren, damit genau 900 herauskommt?", cols: 1, items: [{ e: ["bis [59]"] }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["Stufe 30 (Muster von S. 2): [61]"], small: true }, { e: ["8, 17, 26, [35], [44]"], small: true }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["wachsende Muster fortsetzen und weit vorausberechnen", "Regeln mit eigenen Worten beschreiben", "Fehler in Zahlenfolgen finden", "Tabellen nutzen, um Fragen zu beantworten", "mit Plättchen begründen (gerade/ungerade)", "Muster rückwärts denken und selbst erfinden"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  stufe: { cols: 3, n: 3, gen: () => { const n = rnd(6, 60); return { e: [`Stufe ${n}: [${2 * n + 1}]`], small: true }; } },
  holz: { cols: 3, n: 3, gen: () => { const n = rnd(6, 40); return { e: [`${n} Quadrate: [${3 * n + 1}] Hölzer`], small: true }; } },
  folge: { cols: 1, n: 2, gen: () => { const a = rnd(3, 50), d = rnd(6, 25); return { e: [`${a}, ${a + d}, ${a + 2 * d}, [${a + 3 * d}], [${a + 4 * d}]   Regel: +[${d}]`], small: true }; } },
};
