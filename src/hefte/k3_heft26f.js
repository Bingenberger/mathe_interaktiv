/* Klasse 3 · Heft 26 F · Sachaufgaben: Tabellen und Skizzen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft26F_Sachaufgaben_Tabellen_und_Skizzen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft26f", nr: "26 F", klasse: 3, version: 1,
  title: "Sachaufgaben: Tabellen und Skizzen",
  sub: "Tabellen lesen und ausfüllen, Skizzen nutzen · in kleinen Schritten",
  tool: "ze", toolLabel: "🧮<br>Material",
  hint: "Tipp: Fahre mit dem Finger die Zeile entlang. Bei Skizzen: Wer ist größer?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen mehr Zeit und mehr Struktur brauchen. Texte können vorgelesen werden."],
    ["Aufbau", "Kurze Tabellen lesen → Daten aus Tabellen → Preistabellen mit Cent → Tabellen mit Euro → Skizzen erkennen → Skizzen nutzen → Beine zählen mit Zeichnung → Marktstand."],
    ["Typische Hürden", "Beim Ablesen verrutschen Kinder oft in der Zeile; ein Lineal hilft. Bei Skizzen ist entscheidend, wer größer oder kleiner ist, nicht die genaue Länge."],
    ["Interaktive Umsetzung", "Tabellen werden direkt ausgefüllt. Beträge ab 1 € stehen in den Preistabellen als Cent (100 ct = 1 €). Skizzen werden angetippt. Das Malen der Beine geschieht auf Papier; in der App wird nur gerechnet."],
  ],
};
const TXT = t => `<div class="sbox">${t}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });
const TAB = (head, rows) => `<table class="tabw"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const KIDS = [["Lotta", "136 cm", "8 Jahre", "Schwimmen"], ["Emir", "141 cm", "9 Jahre", "Fußball"], ["Juna", "145 cm", "9 Jahre", "Reiten"]];
const PT = (k, preis, n, unit = "ct") => ({ head: [k, "Preis"], ex: [], rows: Array.from({ length: n }, (_, i) => [String(i + 1), i ? `[${(i + 1) * preis}] ${unit}` : `${preis} ${unit}`]) });
const BAR = (a, b, la, lb) => `<svg viewBox="0 0 90 80" width="90"><rect x="15" y="${75 - a}" width="22" height="${a}" fill="#c9d6dc" stroke="#555"/><rect x="52" y="${75 - b}" width="22" height="${b}" fill="#f2cf4f" stroke="#555"/><text x="26" y="80" font-size="8" text-anchor="middle">${la}</text><text x="63" y="80" font-size="8" text-anchor="middle">${lb}</text></svg>`;
const SKIZ = (t, la, lb, aGross, first) => { const ok = aGross ? BAR(60, 40, la, lb) : BAR(40, 60, la, lb), bad = aGross ? BAR(40, 60, la, lb) : BAR(60, 40, la, lb);
  return { html: TXT(t), bw: BW(first ? [{ html: ok }, { html: bad }] : [{ html: bad }, { html: ok }], first ? 0 : 1), lab: t }; };
const MARKT = TAB(["Marktstand", "Preis"], [["🎃 Kürbis", "4 €"], ["🍯 Honig", "6 €"], ["🧃 Saft", "2 €"], ["🍞 Brot", "3 €"]]);

const PAGES = [
 /* S. 2 */
 { t: "Tabellen lesen", foot: "Mit einem Lineal unter der Zeile entlangfahren.",
   tip: { l: ["Ich suche den Namen in der ersten Spalte. Dann lese ich in der Zeile weiter."], eq: TAB(["Name", "Alter"], [["Tim", "8 Jahre"], ["Ella", "9 Jahre"], ["Kai", "10 Jahre"]]) },
   tasks: [
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: TAB(["Name", "Alter"], [["Tim", "8 Jahre"], ["Ella", "9 Jahre"], ["Kai", "10 Jahre"]]), e: ["Wie alt ist Ella? [9] Jahre", "Wer ist 10 Jahre alt? [Kai]"], small: true }] },
    { lv: 1, txt: "", cols: 1, items: [{ html: TAB(["Name", "Größe", "Alter", "Hobby"], KIDS), e: ["Wie groß ist Juna? [145] cm", "Wer schwimmt gern? [Lotta]", "Wie alt ist Emir? [9] Jahre"], small: true }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Auf dem Hof stehen 60 Fahrräder. 17 Kinder fahren weg.", "60 − 17 = [43]", "Es stehen noch [43] Fahrräder da.")] },
   ], more: "ra" },
 /* S. 3 */
 { t: "Daten in Tabellen", foot: "Die Tabelle von oben nach unten vorlesen lassen.",
   tasks: [
    { lv: 1, txt: "Die Kinder der 3a haben ihr Lieblingsobst gewählt.", cols: 1, items: [{ html: TAB(["Obst", "Kinder"], [["🍎 Apfel", 7], ["🍌 Banane", 5], ["🍓 Erdbeere", 9], ["🍐 Birne", 3]]), e: ["Wie viele Kinder mögen Bananen? [5]", "Welches Obst mögen die meisten Kinder? [Erdbeere]", "Welches Obst mögen die wenigsten? [Birne]", "Äpfel und Birnen: [7] + [3] = [10]"], small: true }] },
    { lv: 2, txt: "Wie viele Kinder haben gewählt?", cols: 1, items: [{ e: ["7 + 5 + 9 + 3 = [24]"] }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Ella hat 16 Karten und bekommt 13 Karten dazu.", "16 + 13 = [29]", "Ella hat jetzt [29] Karten."), RA("Im Zug sitzen 25 Leute. 19 Leute steigen ein.", "25 + 19 = [44]", "Jetzt sitzen [44] Leute im Zug.")] },
   ], more: "ra" },
 /* S. 4 */
 { t: "Preistabellen", foot: "Immer den gleichen Betrag dazurechnen. 100 ct = 1 €.",
   tip: { l: ["Ein Bonbon kostet 10 ct."], eq: TAB(["Bonbons", "Preis"], [[1, "10 ct"], [2, "20 ct"], [3, "30 ct"]]), r: ["Für jedes weitere Bonbon kommen 10 ct dazu."] },
   tasks: [
    { lv: 1, txt: "Fülle die Tabellen aus. Ein Bonbon kostet 10 ct, ein Lolli 20 ct.", tables: [PT("Bonbons", 10, 5), PT("Lollis", 20, 5)] },
    { lv: 2, txt: "Ein Kaugummi kostet 30 ct.", tables: [PT("Kaugummis", 30, 5)] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Im Korb liegen 48 Äpfel. 25 Äpfel werden gegessen.", "48 − 25 = [23]", "Es liegen noch [23] Äpfel im Korb.")] },
   ], more: "tab" },
 /* S. 5 */
 { t: "Tabellen fortsetzen", foot: "Die Malreihe hilft beim Ausfüllen.",
   tasks: [
    { lv: 1, txt: "Eine Kinokarte kostet 5 €. Fülle die Tabelle aus.", tables: [PT("Karten", 5, 6, "€")] },
    { lv: 1, txt: "Jeden Tag liest Ole 8 Seiten.", tables: [{ head: ["Tage", "Seiten"], ex: [], rows: [1, 2, 3, 4, 5].map(t => [String(t), t === 1 ? "8" : `[${8 * t}]`]) }] },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["Ole liest in 5 Tagen [40] Seiten."] }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Finn hat 43 €. Finn kauft ein Spiel für 10 €.", "43 € − 10 € = [33] €", "Finn hat noch [33] €.")] },
   ], more: "tab" },
 /* S. 6 */
 { t: "Skizzen verstehen", foot: "Mit Papierstreifen nachlegen.",
   tip: { l: ["Ein Strich steht für ein Kind.", "Wer größer ist, bekommt einen längeren Strich."], eq: BAR(48, 60, "Ole", "Mia") },
   tasks: [
    { lv: 1, txt: "Welche Skizze passt? Tippe an.", cols: 1, items: [SKIZ("Lena ist größer als Paul.", "Lena", "Paul", true, true), SKIZ("Sam ist kleiner als Eva.", "Sam", "Eva", false, false)] },
    { lv: 2, txt: "Tom ist 5 cm kleiner als Emma. Emma ist 140 cm groß. Wie groß ist Tom?", cols: 1, items: [{ html: BAR(55, 60, "Tom ?", "Emma 140"), e: ["R: 140 cm − 5 cm = [135] cm"] }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Nele hat 85 €. Nele kauft ein Spiel für 26 €.", "85 € − 26 € = [59] €", "Nele hat noch [59] €.")] },
   ], more: "skiz" },
 /* S. 7 */
 { t: "Skizzen nutzen", foot: "Die Skizze muss nicht maßstabsgetreu sein.",
   tip: { l: ["Ich zeichne einen Strich für jedes Kind. Dann schreibe ich die Zahlen dazu."] },
   tasks: [
    { lv: 1, txt: "Ella ist 10 cm größer als Max. Max ist 130 cm groß. Wie groß ist Ella?", cols: 1, items: [{ html: BAR(50, 60, "Max 130", "Ella ?"), e: ["R: 130 cm + 10 cm = [140] cm"] }] },
    { lv: 2, txt: "Kim ist 6 cm kleiner als Jonas. Jonas ist 142 cm groß. Wie groß ist Kim?", cols: 1, items: [{ html: BAR(54, 60, "Kim ?", "Jonas 142"), choice: { q: "Rechnung:", opts: ["plus", "minus"], ok: 1 }, e: ["R: 142 cm − 6 cm = [136] cm"] }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Nele hat 19 Karten und bekommt 18 Karten dazu.", "19 + 18 = [37]", "Nele hat jetzt [37] Karten.")] },
   ], more: "skiz" },
 /* S. 8 */
 { t: "Beine zählen", foot: "Zeichnungen helfen beim Zählen.",
   tip: { l: ["Ein Huhn hat 2 Beine. Ein Schaf hat 4 Beine."], eq: "<span style='font-size:32px'>🐔 ‖ · 🐑 ‖‖</span>", r: ["Ich male Striche für die Beine."] },
   tasks: [
    { lv: 1, txt: "Wie viele Beine sind es? Rechne.", cols: 2, items: [{ html: "🐔🐔", e: ["[2] · [2] = [4]"] }, { html: "🐑🐑🐑", e: ["[3] · [4] = [12]"] }, { html: "🐔🐔🐑", e: ["[4] + [4] = [8]"] }, { html: "🐔🐑🐑", e: ["[2] + [8] = [10]"] }].map(o => ({ ...o, html: `<span style="font-size:30px">${o.html}</span>` })) },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Paul hat 66 €. Paul kauft ein Spiel für 8 €.", "66 € − 8 € = [58] €", "Paul hat noch [58] €."), RA("Ben hat 46 Karten und bekommt 19 Karten dazu.", "46 + 19 = [65]", "Ben hat jetzt [65] Karten.")] },
   ], more: "ra" },
 /* S. 9 */
 { t: "Am Marktstand",
   tip: { l: ["Lies die Preise ab."], eq: MARKT },
   tasks: [
    { lv: 1, txt: "Was kostet das?", cols: 2, items: [["1 Kürbis und 1 Saft", "[4] € + [2] € = [6] €"], ["2 Brote", "2 · [3] € = [6] €"], ["1 Honig und 1 Brot", "[6] € + [3] € = [9] €"], ["3 Säfte", "3 · [2] € = [6] €"]].map(([t, r]) => ({ e: [t + ":", r], small: true })) },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [{ html: TXT("Can kauft einen Kürbis und ein Glas Honig."), e: ["Frage: Wie viel bezahlt Can?", "Lösung: [4] € [+] [6] € = [10] €", "Antwort: Can bezahlt [10] €."], small: true }] },
    { lv: 2, txt: "Rechne und schreibe eine Antwort.", cols: 1, items: [RA("Im Korb liegen 73 Äpfel. 24 Äpfel werden gegessen.", "73 − 24 = [49]", "Es liegen noch [49] Äpfel im Korb.")] },
   ], more: "ra" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: TAB(["Name", "Größe", "Alter", "Hobby"], KIDS.slice(0, 2)), e: ["Wie groß ist Emir? [141] cm"] }] },
    { lv: 1, txt: "Ein Ball kostet 4 €. Fülle aus.", tables: [PT("Bälle", 4, 3, "€")] },
    { lv: 1, txt: "Welche Skizze passt?", cols: 1, items: [SKIZ("Mira ist größer als Leo.", "Mira", "Leo", true, true)] },
    { lv: 1, txt: "Nils ist 8 cm größer als Ida. Ida ist 130 cm groß. Wie groß ist Nils?", cols: 1, items: [{ e: ["R: 130 cm + 8 cm = [138] cm"] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese in Tabellen.", "Ich fülle Tabellen aus.", "Ich nutze Skizzen."] },
   ] },
];

const MORE = {
  ra: { cols: 1, n: 1, gen: () => { const a = rnd(30, 90), b = rnd(5, a - 10); return RA(`Im Korb liegen ${a} Äpfel. ${b} Äpfel werden gegessen.`, `${a} − ${b} = [${a - b}]`, `Es liegen noch [${a - b}] Äpfel im Korb.`); } },
  tab: { cols: 1, n: 1, gen: () => { const p = pick([2, 3, 5, 10]); return { e: [`Ein Heft kostet ${p} €. 4 Hefte kosten [${4 * p}] €.`], small: true }; } },
  skiz: { cols: 1, n: 1, gen: () => { const a = rnd(125, 145), d = rnd(3, 10); return { e: [`Ida ist ${a} cm groß. Ben ist ${d} cm größer. Ben ist [${a + d}] cm groß.`], small: true }; } },
};
