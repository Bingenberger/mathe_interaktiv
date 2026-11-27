/* Klasse 3 · Heft 29 F · Geld: Schriftlich rechnen und Sachsituationen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft29F_Geld_Schriftlich_rechnen_Sachsituationen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   SA([Cent, Cent], op, { comma: true }) = schriftlich mit Komma-Spalte */
const HEFT = {
  id: "k3heft29f", nr: "29 F", klasse: 3, version: 1,
  title: "Geld: Schriftlich rechnen und Sachsituationen",
  sub: "Komma unter Komma · Reicht das Geld? · Bistro · Ausflug · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Euro unter Euro, Komma unter Komma, Cent unter Cent. Fang rechts an.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bei Größen mehr Zeit und mehr Struktur brauchen. Rechengeld bleibt jederzeit erlaubt."],
    ["Aufbau", "Komma unter Komma ohne Übertrag → Addieren mit Übertrag → schriftlich subtrahieren → Reicht das Geld? → ungefähr rechnen → Bistro → Rückgeld → Ausflug."],
    ["Typische Hürden", "Beträge werden nicht stellengerecht untereinandergeschrieben: Kästchenpapier nutzen, ein Kästchen pro Ziffer und eins für das Komma. · Beim Rückgeld wird zusammengerechnet statt ergänzt: zwei Schritte."],
    ["Interaktive Umsetzung", "Die schriftliche Rechnung steht in Kästchen; Komma und €-Zeichen sind vorgegeben. Das Kind wird von rechts nach links geführt. Beim Subtrahieren wird wie in Heft 8 F abgezogen und entbündelt. „Reicht das Geld?“ wird angetippt."],
  ],
};
const K = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")}`;
const SG = (a, b, op = "+") => ({ ...SA([a, b], op, { comma: true, ...(op === "-" ? { method: "ab" } : {}) }), lab: `${K(a)} € ${op === "-" ? "−" : "+"} ${K(b)} €` });
const TXT = t => `<div class="sbox">${t}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });
const REICHT = (geld, a, b) => ({ e: [`${geld / 100},00 € im Portemonnaie`, `${a[0]}: ${K(a[1])} € · ${b[0]}: ${K(b[1])} €`, `zusammen: [${K(a[1] + b[1])}] €`], choice: { q: "", opts: ["reicht", "reicht nicht"], ok: a[1] + b[1] <= geld ? 0 : 1 }, small: true, lab: `Reicht ${a[0]}` });
const RUND = c => ({ e: [`${K(c)} € ≈ [${Math.round(c / 100)}] €`] });
const UEB = (a, o, b) => { const ra = Math.round(a / 100), rb = Math.round(b / 100); return { e: [`${K(a)} € ${o} ${K(b)} € ≈ [${ra}] € ${o} [${rb}] € = [${o === "+" ? ra + rb : ra - rb}] €`], small: true }; };
const BISTRO = `<div style="display:flex;gap:10px;flex-wrap:wrap"><table class="tabw"><tr><th colspan="2">Bistro Sonnenblume</th></tr><tr><td>🍲 Suppe</td><td>4,50 €</td></tr><tr><td>🍝 Nudeln</td><td>7,50 €</td></tr><tr><td>🍽️ Kinderteller</td><td>5,20 €</td></tr></table><table class="tabw"><tr><th colspan="2">Getränke</th></tr><tr><td>🧃 Saft</td><td>2,40 €</td></tr><tr><td>💧 Wasser</td><td>1,90 €</td></tr><tr><td>☕ Kakao</td><td>2,80 €</td></tr></table></div>`;
const MIX = l => l.map(([a, o, b]) => SG(a, b, o));

const PAGES = [
 /* S. 2 */
 { t: "Komma unter Komma", foot: "Kästchenpapier nutzen: ein Kästchen pro Ziffer und eins für das Komma.",
   tip: { l: ["Euro unter Euro, Komma unter Komma, Cent unter Cent."], eq: "3,25 €<br>+ 4,50 €<br>= 7,75 €" },
   tasks: [
    { lv: 1, txt: "Rechne. Ohne Übertrag.", cols: 3, items: [[230, 540], [415, 320], [612, 135], [1120, 340], [505, 260], [2210, 1450]].map(([a, b]) => SG(a, b)) },
    { lv: 1, txt: "Rechne schriftlich.", cols: 3, items: MIX([[990, "-", 320], [210, "+", 350], [960, "-", 210]]) },
    { lv: 2, txt: "", cols: 3, items: MIX([[570, "-", 130], [440, "+", 210], [140, "+", 220]]) },
   ], more: "plus" },
 /* S. 3 */
 { t: "Addieren mit Übertrag", foot: "Den Übertrag klein in die nächste Spalte schreiben.",
   tip: { l: ["5 ct + 8 ct = 13 ct"], eq: "2,45 € + 1,38 € = 3,83 €", r: ["Ich schreibe 3 und merke mir 1."] },
   tasks: [
    { lv: 1, txt: "Rechne mit Übertrag.", cols: 3, items: [[345, 128], [267, 425], [158, 336], [1475, 238], [1680, 450], [2795, 1140]].map(([a, b]) => SG(a, b)) },
    { lv: 2, txt: "Rechne schriftlich.", cols: 3, items: MIX([[560, "-", 410], [770, "-", 310], [860, "-", 420]]) },
   ], more: "plus" },
 /* S. 4 */
 { t: "Schriftlich subtrahieren", foot: "Mit Ergänzen rechnen: 3,40 € + ? = 8,75 €.",
   tip: { l: ["Auch beim Abziehen: Komma unter Komma."], eq: "8,75 € − 3,40 € = 5,35 €" },
   tasks: [
    { lv: 1, txt: "Rechne schriftlich.", cols: 3, items: [[680, 250], [975, 430], [1260, 520], [845, 318], [1500, 725], [2000, 1250]].map(([a, b]) => SG(a, b, "-")) },
    { lv: 2, txt: "", cols: 3, items: MIX([[210, "+", 310], [760, "-", 210], [670, "-", 310]]) },
   ], more: "minus" },
 /* S. 5 */
 { t: "Reicht das Geld?", foot: "Mit Rechengeld nachprüfen.",
   tip: { l: ["Ich rechne zusammen. Ist es mehr als mein Geld? Dann reicht es nicht."] },
   tasks: [
    { lv: 1, txt: "Reicht das Geld? Rechne und tippe an.", cols: 2, items: [REICHT(1000, ["Ball", 650], ["Pumpe", 250]), REICHT(1000, ["Buch", 790], ["Stift", 340]), REICHT(500, ["Eis", 180], ["Saft", 250]), REICHT(2000, ["Spiel", 1490], ["Karten", 650])] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [{ html: TXT("Lena hat 8 €. Sie möchte ein Heft für 2,50 € und Farben für 4,90 € kaufen. Reicht ihr Geld?"), e: ["R: 2,50 € + 4,90 € = [7,40] €"], choice: { q: "A:", opts: ["Ja, das Geld reicht.", "Nein, das Geld reicht nicht."], ok: 0 }, small: true }] },
    { lv: 2, txt: "Rechne schriftlich.", cols: 3, items: MIX([[140, "+", 450], [590, "-", 220], [770, "-", 110]]) },
   ], more: "plus" },
 /* S. 6 */
 { t: "Ungefähr rechnen", foot: "Runden nur auf volle Euro üben.",
   tip: { l: ["4,90 € sind fast 5 €.", "2,10 € sind ungefähr 2 €."], r: ["Ich runde auf volle Euro."] },
   tasks: [
    { lv: 1, txt: "Runde auf volle Euro.", cols: 3, items: [390, 610, 1980, 1520, 795, 2910].map(RUND) },
    { lv: 2, txt: "Überschlage.", cols: 1, items: [UEB(490, "+", 310), UEB(980, "+", 220), UEB(790, "−", 290)] },
    { lv: 2, txt: "Rechne schriftlich.", cols: 3, items: MIX([[120, "+", 420], [430, "+", 430], [760, "-", 440]]) },
   ], more: "minus" },
 /* S. 7 */
 { t: "Im Bistro", foot: "Rollenspiel: bestellen und bezahlen.",
   tip: { l: ["Ich lese die Preise auf der Karte."], eq: BISTRO },
   tasks: [
    { lv: 1, txt: "Was kostet das?", cols: 2, items: [["Suppe und Wasser", 640], ["Nudeln und Saft", 990], ["Kinderteller und Kakao", 800], ["2 Säfte", 480]].map(([t, c]) => ({ e: [`${t}: [${K(c)}] €`], small: true })) },
    { lv: 1, txt: "Ole isst Nudeln und trinkt einen Kakao. Wie viel bezahlt Ole?", cols: 1, items: [{ ...SG(750, 280), e: ["Ole bezahlt [10,30] €."] }] },
    { lv: 2, txt: "Rechne schriftlich.", cols: 3, items: MIX([[120, "+", 210], [980, "-", 310], [680, "-", 220]]) },
   ], more: "plus" },
 /* S. 8 */
 { t: "Rückgeld im Bistro", foot: "Zwei Schritte: erst zusammenrechnen, dann Rückgeld.",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Lina bezahlt einen Kinderteller für 5,20 € mit 10 €. Wie viel bekommt sie zurück?", "5,20 € + [4,80] € = 10 €", "Lina bekommt [4,80] € zurück."), RA("Papa bezahlt eine Suppe für 4,50 € und ein Wasser für 1,90 € mit 10 €. Wie viel bekommt er zurück?", "4,50 € + 1,90 € = [6,40] €; 10 € − 6,40 € = [3,60] €", "Er bekommt [3,60] € zurück.")] },
    { lv: 2, txt: "Rechne schriftlich.", cols: 3, items: MIX([[890, "-", 410], [890, "-", 220], [420, "+", 250]]) },
   ], more: "minus" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne schriftlich.", cols: 3, items: MIX([[325, "+", 450], [245, "+", 138], [875, "-", 340]]) },
    { lv: 1, txt: "Reicht das Geld?", cols: 1, items: [REICHT(1000, ["Buch", 690], ["Heft", 250])] },
    { lv: 1, txt: "Runde auf volle Euro.", cols: 3, items: [490, 710, 1920].map(RUND) },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Tim bezahlt ein Eis für 1,80 € mit 5 €. Wie viel bekommt er zurück?", "1,80 € + [3,20] € = 5 €", "Tim bekommt [3,20] € zurück.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich schreibe Komma unter Komma.", "Ich rechne schriftlich mit Geld.", "Ich prüfe, ob das Geld reicht.", "Ich rechne Rückgeld aus."] },
   ] },
];

const MORE = {
  plus: { cols: 3, n: 3, gen: () => SG(rnd(100, 1500), rnd(100, 900)) },
  minus: { cols: 3, n: 3, gen: () => { const b = rnd(100, 700); return SG(b + rnd(100, 800), b, "-"); } },
};
