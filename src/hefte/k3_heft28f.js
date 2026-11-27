/* Klasse 3 · Heft 28 F · Geld: Rechnen mit Kommazahlen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft28F_Geld_Rechnen_mit_Kommazahlen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   Beträge intern in Cent; K(c) = Kommaschreibweise */
const HEFT = {
  id: "k3heft28f", nr: "28 F", klasse: 3, version: 1,
  title: "Geld: Rechnen mit Kommazahlen",
  sub: "Erst die Euro, dann die Cent · plus, minus, mal, geteilt · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Rechne zuerst die Euro, dann die Cent. 100 ct tauschst du in 1 Euro.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bei Größen mehr Zeit und mehr Struktur brauchen. Rechengeld bleibt jederzeit erlaubt."],
    ["Aufbau", "Addieren in zwei Schritten (Euro, Cent) → Subtrahieren in zwei Schritten → Übergang über 100 ct → Malnehmen → Teilen → Kiosk → Sachaufgaben."],
    ["Typische Hürden", "Kinder schreiben Ergebnisse wie 5,110 €. Der Tausch 100 ct = 1 € muss handelnd gefestigt werden. Beim Teilen zuerst glatte Beträge wählen."],
    ["Interaktive Umsetzung", "Kommazahlen werden mit Komma eingetippt (z. B. 3,70). Die Aufgaben in zwei Schritten werden geführt: erst Euro, dann Cent, dann das Ergebnis."],
  ],
};
const K = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")}`;
const OP = { "+": (a, b) => a + b, "-": (a, b) => a - b }, SG = { "+": "+", "-": "−" };
const ZWS = (a, b, o, ex) => { const e = OP[o](Math.floor(a / 100), Math.floor(b / 100)), c = OP[o](a % 100, b % 100), r = OP[o](a, b);
  const L = [`${K(a)} € ${SG[o]} ${K(b)} €`, `Euro: ${Math.floor(a / 100)} € ${SG[o]} ${Math.floor(b / 100)} € = [${e}] €`, `Cent: ${a % 100} ct ${SG[o]} ${b % 100} ct = [${c}] ct`, `Ergebnis: [${K(r)}] €`];
  return { e: ex ? L.map(x => x.replace(/\[([^\]]+)\]/g, "$1")) : L, ex, small: true, gorder: ex ? null : [[1, "Rechne erst die Euro."], [2, "Rechne jetzt die Cent."], [3, "Schreibe das Ergebnis mit Komma."]], lab: `${K(a)} ${o} ${K(b)}` }; };
const R = (a, o, b) => { const r = o === "+" ? a + b : o === "-" ? a - b : o === "·" ? a * b : b / a; return o === ":" ? { e: [`${K(b)} € : ${a} = [${K(r)}] €`] } : o === "·" ? { e: [`${a} · ${K(b)} € = [${K(r)}] €`] } : { e: [`${K(a)} € ${SG[o]} ${K(b)} € = [${K(r)}] €`] }; };
const L = (o, list) => list.map(([a, b]) => R(a, o, b));
const TXT = t => `<div class="sbox">${t}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });
const KIOSK = `<table class="tabw"><tr><th colspan="2">Kiosk</th></tr><tr><td>🥨 Brezel</td><td>1,20 €</td></tr><tr><td>💧 Wasser</td><td>1,50 €</td></tr><tr><td>🍦 Eis</td><td>1,80 €</td></tr><tr><td>🧇 Waffel</td><td>2,50 €</td></tr></table>`;

const PAGES = [
 /* S. 2 */
 { t: "Plus mit Euro und Cent",
   tip: { l: ["Ich rechne zuerst die Euro, dann die Cent."], eq: "2,30 € + 1,40 €<br>Euro: 2 € + 1 € = 3 €<br>Cent: 30 ct + 40 ct = 70 ct<br>Ergebnis: 3,70 €" },
   tasks: [
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 2, items: [[320, 250], [410, 160], [640, 230], [125, 350]].map(([a, b], i) => ZWS(a, b, "+", i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: L("-", [[790, 310], [880, 220], [570, 330], [590, 320]]) },
    { lv: 2, txt: "", cols: 2, items: L("·", [[2, 130], [4, 150], [3, 110]]).concat(L(":", [[3, 420], [3, 690], [2, 460]])) },
   ], more: "plus" },
 /* S. 3 */
 { t: "Minus mit Euro und Cent",
   tip: { l: ["Erst die Euro, dann die Cent."], eq: "5,80 € − 2,30 €<br>5 € − 2 € = 3 €<br>80 ct − 30 ct = 50 ct<br>= 3,50 €" },
   tasks: [
    { lv: 1, txt: "Rechne in zwei Schritten.", cols: 2, items: [[760, 320], [990, 450], [575, 125], [850, 630]].map(([a, b], i) => ZWS(a, b, "-", i === 0)) },
    { lv: 2, txt: "Rechne.", cols: 2, items: L("·", [[3, 210], [2, 110], [3, 130]]).concat(L("+", [[420, 230], [620, 310], [130, 230]])) },
   ], more: "minus" },
 /* S. 4 */
 { t: "Über den Euro",
   tip: { l: ["60 ct + 50 ct = 110 ct"], vis: { geld: GELD([100, 10]) }, eq: "110 ct = 1,10 €", r: ["100 Cent tausche ich in 1 Euro."] },
   tasks: [
    { lv: 1, txt: "Schreibe in Euro.", cols: 3, items: [120, 150, 170, 130, 190, 110].map(c => ({ e: [`${c} ct = [${K(c)}] €`] })) },
    { lv: 2, txt: "Rechne mit Übergang.", cols: 2, items: L("+", [[250, 160], [380, 140], [170, 250], [460, 270]]) },
    { lv: 2, txt: "Rechne.", cols: 2, items: L("+", [[510, 110], [210, 220]]).concat(L("-", [[890, 220], [950, 120]])) },
   ], more: "plus" },
 /* S. 5 */
 { t: "Mal mit Geld",
   tip: { l: ["2 · 1,30 €"], eq: "2 · 1 € = 2 €<br>2 · 30 ct = 60 ct<br>= 2,60 €" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: L("·", [[2, 120], [3, 210], [2, 340], [4, 110], [3, 130], [2, 250]]) },
    { lv: 1, txt: "Ein Eis kostet 1,50 €. Fülle aus.", tables: [{ head: ["Anzahl", "1", "2", "3", "4"], ex: [], rows: [["Preis", "1,50 €", "[3,00] €", "[4,50] €", "[6,00] €"]] }] },
    { lv: 2, txt: "Rechne.", cols: 2, items: L("+", [[440, 310], [240, 150]]).concat(L("-", [[970, 420], [860, 320]])) },
   ], more: "mal" },
 /* S. 6 */
 { t: "Geld teilen",
   tip: { l: ["4,60 € : 2"], eq: "4 € : 2 = 2 €<br>60 ct : 2 = 30 ct<br>= 2,30 €" },
   tasks: [
    { lv: 1, txt: "Teile gerecht.", cols: 2, items: L(":", [[2, 240], [2, 680], [3, 930], [4, 840], [3, 660], [5, 550]]) },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [RA("Zwei Geschwister teilen 8,60 € gerecht. Wie viel bekommt jedes Kind?", "8,60 € : 2 = [4,30] €", "Jedes Kind bekommt [4,30] €.")] },
    { lv: 2, txt: "Rechne.", cols: 2, items: L("-", [[580, 320], [760, 430]]).concat(L("·", [[3, 130], [4, 150]])) },
   ], more: "teil" },
 /* S. 7 */
 { t: "Am Kiosk",
   tip: { l: ["Lies die Preise ab."], eq: KIOSK },
   tasks: [
    { lv: 1, txt: "Was kostet das?", cols: 2, items: [["Brezel und Wasser", 270], ["Eis und Waffel", 430], ["2 Brezeln", 240], ["2 Waffeln", 500]].map(([t, c]) => ({ e: [`${t}: [${K(c)}] €`], small: true })) },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [{ html: TXT("Lea kauft ein Eis und ein Wasser."), e: ["Frage: Wie viel bezahlt Lea?", "Lösung: [1,80] € [+] [1,50] € = [3,30] €", "Antwort: Lea bezahlt [3,30] €."], small: true }] },
    { lv: 2, txt: "Rechne.", cols: 2, items: L("·", [[3, 110], [4, 150]]).concat(L(":", [[2, 220], [3, 390]])) },
   ], more: "mal" },
 /* S. 8 */
 { t: "Sachaufgaben", foot: "Rechenweg mit Rechengeld legen lassen.",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Ein Heft kostet 1,40 €. Ben kauft 2 Hefte. Wie viel bezahlt er?", "2 · 1,40 € = [2,80] €", "Ben bezahlt [2,80] €."), RA("Mia hat 5,50 €. Sie kauft einen Saft für 1,20 €. Wie viel Geld hat sie noch?", "5,50 € − 1,20 € = [4,30] €", "Mia hat noch [4,30] €."), RA("Drei Freunde teilen 6,90 € gerecht. Wie viel bekommt jeder?", "6,90 € : 3 = [2,30] €", "Jeder bekommt [2,30] €.")] },
    { lv: 2, txt: "Rechne.", cols: 2, items: L(":", [[2, 620], [2, 420]]).concat(L("+", [[420, 320], [330, 210]])) },
   ], more: "teil" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [R(240, "+", 330), R(680, "-", 250), R(2, "·", 220), R(3, ":", 660)] },
    { lv: 1, txt: "Mit Übergang.", cols: 2, items: L("+", [[170, 150], [360, 260]]) },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Eine Waffel kostet 2,50 €. Tom kauft 2 Waffeln. Wie viel bezahlt er?", "2 · 2,50 € = [5,00] €", "Tom bezahlt [5,00] €.")] },
    { lv: 1, txt: "Teile gerecht.", cols: 2, items: L(":", [[2, 480], [3, 960]]) },
    { lv: 1, txt: "", cols: 1, items: [RA("Ida hat 7,90 €. Sie kauft eine Brezel für 1,20 €. Wie viel Geld hat sie noch?", "7,90 € − 1,20 € = [6,70] €", "Ida hat noch [6,70] €.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich addiere Geldbeträge.", "Ich subtrahiere Geldbeträge.", "Ich nehme Geldbeträge mal.", "Ich teile Geldbeträge."] },
   ] },
];

const c10 = () => rnd(1, 4) * 100 + rnd(1, 4) * 10;
const MORE = {
  plus: { cols: 2, n: 2, gen: () => ZWS(c10(), c10(), "+") },
  minus: { cols: 2, n: 2, gen: () => { const b = c10(); return ZWS(b + c10(), b, "-"); } },
  mal: { cols: 2, n: 2, gen: () => R(rnd(2, 4), "·", rnd(1, 2) * 100 + rnd(1, 2) * 10) },
  teil: { cols: 2, n: 2, gen: () => { const k = rnd(2, 3), q = rnd(1, 3) * 100 + rnd(1, 3) * 10; return R(k, ":", k * q); } },
};
