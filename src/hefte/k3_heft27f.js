/* Klasse 3 · Heft 27 F · Geld: Kommaschreibweise (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft27F_Geld_Kommaschreibweise_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   Beträge intern in Cent. Kommazahlen werden mit Komma eingegeben (2,50). */
const HEFT = {
  id: "k3heft27f", nr: "27 F", klasse: 3, version: 1,
  title: "Geld: Kommaschreibweise",
  sub: "Geld zählen, mit Komma schreiben, in Cent umwandeln, ergänzen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Vor dem Komma die Euro, hinter dem Komma immer zwei Ziffern für die Cent.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bei Größen mehr Zeit und mehr Struktur brauchen. Rechengeld bleibt jederzeit erlaubt."],
    ["Aufbau", "Geld zählen → Geld legen → Komma → Stellentafel → Nullen bei einstelligen Cent → Umwandeln in Cent → Vergleichen → Ergänzen bis 1 € und zum vollen Euro → Rückgeld."],
    ["Typische Hürden", "Häufigster Fehler: 2 € 5 ct wird als 2,5 € geschrieben. Deshalb immer zwei Stellen hinter dem Komma einfordern und mit der Stellentafel arbeiten."],
    ["Interaktive Umsetzung", "Kommazahlen werden mit Komma eingetippt (z. B. 2,50); auf Tablets erscheint dafür eine Zifferntastatur mit Komma. Geld legen: Scheine und Münzen antippen, jede richtige Zusammenstellung zählt."],
  ],
};
const K = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")}`;
const EC = c => `${Math.floor(c / 100)} € ${c % 100} ct`;
const ZU_K = c => ({ e: [`${EC(c)} = [${K(c)}] €`] });
const ZU_EC = c => ({ e: [`${K(c)} € = [${Math.floor(c / 100)}] € [${c % 100}] ct`] });
const ZU_CT = c => ({ e: [`${K(c)} € = [${c}] ct`] });
const CT_K = c => ({ e: [`${c} ct = [${K(c)}] €`] });
const ERG = c => { const z = Math.ceil(c / 100) * 100 || 100; return { e: [`${K(c)} € + [${K(z - c)}] € = ${z / 100} €`] }; };
const ERGCT = c => { const z = Math.ceil(c / 100) * 100; return { e: [`${K(c)} € + [${z - c}] ct = ${z / 100} €`] }; };
const GZ = (l, ex) => { const s = l.reduce((a, b) => a + b, 0); return { geld: GELD(l), e: [ex ? `${EC(s)}` : `[${Math.floor(s / 100)}] € [${s % 100}] ct`], ex, lab: `Geld ${s}` }; };
const LEG = c => ({ html: `<b style="font-size:19px">${EC(c)}</b>`, geld: GELDL(c, [2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]), lab: `Lege ${EC(c)}` });
const CMP = (a, b, sa, sb) => ({ e: [`${sa || K(a) + " €"} [${a < b ? "<" : a > b ? ">" : "="}] ${sb || K(b) + " €"}`] });
const STT = list => ({ head: ["", "10 €", "1 €", "10 ct", "1 ct", "Kommazahl"], ex: [], rows: list.map(c => { const s = String(c).padStart(4, "0"), d = s.split(""); return [EC(c), d[0] === "0" ? "" : `[${d[0]}]`, `[${d[1]}]`, `[${d[2]}]`, `[${d[3]}]`, `[${K(c)}] €`]; }) });
const MIX = (list) => list.map(([t, c]) => t === "k" ? ZU_K(c) : t === "ec" ? ZU_EC(c) : t === "ct" ? ZU_CT(c) : ERG(c));
const LADEN = [["⚽ Ball", 650], ["📗 Buch", 870], ["🚗 Auto", 340], ["🧸 Teddy", 1250]];

const PAGES = [
 /* S. 2 */
 { t: "Geld zählen",
   tip: { l: ["Erst die Scheine zählen, dann die Münzen."], vis: { geld: GELD([500, 200, 50, 20]) }, eq: "7 € 70 ct" },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [[500, 100, 50], [1000, 200, 20, 10], [200, 100, 50, 20, 5], [1000, 500, 100, 10, 10]].map((l, i) => GZ(l, i === 0)) },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["k", 180], ["ct", 770], ["k", 425]]) },
    { lv: 2, txt: "Ergänze zum nächsten vollen Euro.", cols: 3, items: [785, 315, 770].map(ERG) },
   ], more: "mix" },
 /* S. 3 */
 { t: "Geld legen",
   tip: { l: ["Ich nehme zuerst den größten Schein, der passt."], eq: "8 € 50 ct = 5 € + 2 € + 1 € + 50 ct" },
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Rechengeld.", cols: 2, items: [620, 1350, 970, 2510].map(LEG) },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["ct", 575], ["k", 840], ["ct", 240], ["k", 610], ["k", 225], ["ec", 820]]) },
    { lv: 2, txt: "Ergänze zum nächsten vollen Euro.", cols: 3, items: [865, 625, 835].map(ERG) },
   ], more: "mix" },
 /* S. 4 */
 { t: "Mit Komma schreiben",
   tip: { l: ["Vor dem Komma stehen die Euro. Hinter dem Komma stehen die Cent."], eq: "4,35 € = 4 € 35 ct" },
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", cols: 3, items: [250, 375, 910, 1240, 680, 1555].map(ZU_K) },
    { lv: 1, txt: "Schreibe in € und ct.", cols: 3, items: [420, 815, 1160, 990, 230, 1475].map(ZU_EC) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["ec", 450], ["k", 930], ["ct", 120]]) },
    { lv: 2, txt: "Ergänze zum nächsten vollen Euro.", cols: 3, items: [935, 215, 785].map(ERG) },
   ], more: "mix" },
 /* S. 5 */
 { t: "Stellentafel",
   tip: { l: ["Jede Ziffer bekommt ein Kästchen."], eq: "10 € · 1 € · 10 ct · 1 ct<br>4 · 3 · 5 → 4,35 €" },
   tasks: [
    { lv: 1, txt: "Trage ein. Schreibe als Kommazahl.", tables: [STT([640, 1225, 390])] },
    { lv: 2, txt: "Achtung, Null!", tables: [STT([505, 802])] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["ec", 390], ["ec", 925], ["ct", 510]]) },
   ], more: "mix" },
 /* S. 6 */
 { t: "Achtung, Null!",
   tip: { l: ["Bei 5 ct schreibe ich eine Null!"], eq: "2 € 5 ct = 2,05 €<br>2 € 50 ct = 2,50 €" },
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", cols: 2, items: [305, 350, 708, 780, 1004, 1040].map(ZU_K) },
    { lv: 2, txt: "Was ist gleich? Tippe an.", cols: 1, items: [[609, ["9,06 €", "6,09 €", "6,90 €"], 1], [690, ["9,06 €", "6,09 €", "6,90 €"], 2], [906, ["9,06 €", "6,09 €", "6,90 €"], 0]].map(([c, o, k]) => ({ e: [EC(c)], choice: { q: "", opts: o, ok: k }, small: true, lab: `Gleich ${c}` })) },
    { lv: 2, txt: "Schreibe in Cent.", cols: 3, items: [675, 190, 150].map(ZU_CT) },
   ], more: "mix" },
 /* S. 7 */
 { t: "In Cent umwandeln",
   tip: { l: ["1 € = 100 ct"], eq: "2,40 € = 240 ct", r: ["Ich lasse das Komma und das €-Zeichen weg."] },
   tasks: [
    { lv: 1, txt: "Schreibe in Cent.", cols: 3, items: [300, 150, 420, 675, 810, 1200].map(ZU_CT) },
    { lv: 1, txt: "Schreibe in Euro mit Komma.", cols: 3, items: [200, 350, 560, 905, 740, 1010].map(CT_K) },
    { lv: 2, txt: "Ergänze zum nächsten vollen Euro.", cols: 3, items: [455, 165, 570].map(ERG) },
   ], more: "mix" },
 /* S. 8 */
 { t: "Preise vergleichen",
   tip: { l: ["Erst die Euro vergleichen, dann die Cent."], eq: "3,20 € < 4,10 €<br>5,40 € > 5,30 €" },
   tasks: [
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 2, items: [CMP(250, 350), CMP(680, 620), CMP(400, 400, "4,00 €", "400 ct"), CMP(110, 101), CMP(730, 800, "7,30 €", "8 €"), CMP(250, 250, "250 ct", "2,50 €")] },
    { lv: 1, txt: "Was ist am teuersten? Tippe an.", cols: 1, items: [{ choice: { q: "", opts: ["⚽ Ball 6,50 €", "📗 Buch 8,20 €", "🚗 Auto 5,90 €"], ok: 1 } }] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["k", 390], ["k", 580], ["ct", 780]]) },
   ], more: "mix" },
 /* S. 9 */
 { t: "Ergänzen",
   tip: { l: ["Wie viel fehlt bis 1 €?"], vis: { geld: GELD([50, 20, 10]) }, eq: "80 ct + 20 ct = 1 €" },
   tasks: [
    { lv: 1, txt: "Ergänze zu 1 €.", cols: 3, items: [90, 70, 50, 40, 25, 75].map(c => ({ e: [`${c} ct + [${100 - c}] ct = 1 €`] })) },
    { lv: 1, txt: "Ergänze zum nächsten vollen Euro.", cols: 2, items: [380, 620, 150, 940].map(ERGCT) },
    { lv: 2, txt: "", cols: 3, items: [125, 535, 385].map(ERG) },
   ], more: "erg" },
 /* S. 10 */
 { t: "Rückgeld",
   tasks: [
    { lv: 1, txt: "Wie viel Geld bekommst du zurück?", cols: 2, items: LADEN.map(([n, p], i) => { const g = [1000, 1000, 500, 2000][i]; return { e: [`${n}: ${K(p)} €`, `gezahlt: ${g / 100} €`, `zurück: [${K(g - p)}] €`], small: true }; }) },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [{ html: '<div class="sbox">Mia kauft ein Spiel für 7,50 €. Sie bezahlt mit 10 €.</div>', e: ["Frage: Wie viel Geld bekommt Mia zurück?", "Lösung: 7,50 € + [2,50] € = 10 €", "Antwort: Mia bekommt [2,50] € zurück."], small: true }] },
    { lv: 2, txt: "Ergänze zum nächsten vollen Euro.", cols: 3, items: [290, 690, 990].map(ERG) },
   ], more: "erg" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [GZ([500, 200, 50]), GZ([1000, 100, 20, 10])] },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: [ZU_K(340), ZU_EC(605), ZU_CT(270)] },
    { lv: 1, txt: "Vergleiche.", cols: 2, items: [CMP(450, 540), CMP(300, 300, "300 ct", "3 €")] },
    { lv: 1, txt: "Ergänze.", cols: 2, items: [{ e: ["60 ct + [40] ct = 1 €"] }, ERGCT(580)] },
    { lv: 1, txt: "Ole kauft einen Saft für 1,60 €. Er bezahlt mit 2 €.", cols: 1, items: [{ e: ["R: 1,60 € + [40] ct = 2 €", "A: Ole bekommt [40] ct zurück."], small: true }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zähle Geld.", "Ich schreibe Geld mit Komma.", "Ich wandle in Cent um.", "Ich ergänze zum vollen Euro."] },
   ] },
];

const MORE = {
  mix: { cols: 3, n: 3, gen: () => { const c = rnd(1, 15) * 100 + pick([5, 10, 25, 40, 50, 75, 90]); return pick([ZU_K, ZU_EC, ZU_CT])(c); } },
  erg: { cols: 3, n: 3, gen: () => ERG(rnd(1, 9) * 100 + pick([10, 25, 40, 55, 65, 80, 95])) },
};
