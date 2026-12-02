/* Klasse 4 · Heft 27 F · Rechnen mit Geld (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft27F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Beträge intern in Cent; eur(ct) schreibt mit Komma (Antworten wie „4,25“ werden exakt verglichen) */
const HEFT = {
  id: "k4heft27f", nr: "27 F", klasse: 4, version: 1,
  title: "Rechnen mit Geld",
  sub: "Geld zählen, Euro und Cent, Komma, addieren, Rückgeld, überschlagen, mal und geteilt über Cent, Preise vergleichen · in kleinen Schritten",
  tool: ["geld", "stt"],
  hint: "Tipp: Euro vor dem Komma, Cent nach dem Komma. Nach dem Komma stehen immer zwei Ziffern.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Rechengeld bleibt jederzeit erlaubt."],
    ["Aufbau", "Geld zählen → Euro und Cent umwandeln → Komma mit Stellentafel → Komma üben → Addieren (Euro und Cent getrennt) → Rückgeld durch Ergänzen → runden und überschlagen → Malnehmen und Teilen über Cent → Preisvergleich → Sachaufgaben."],
    ["Typische Hürden", "Häufige Fehler: 4,5 € wird als 4 € 5 ct gelesen; 1,05 € als 1 € 50 ct. Die Stellentafel und das Rechengeld helfen. · Beim Malnehmen mit Komma ist der Umweg über Cent für viele Kinder der sicherste Weg."],
    ["Interaktive Umsetzung", "Beträge mit Komma werden immer mit zwei Ziffern nach dem Komma eingegeben (7,50 – nicht 7,5). Malnehmen und Teilen laufen über Cent in zwei Zeilen. Beim Überschlag und beim Preisvergleich wird die Entscheidung angetippt. Das Legen mit Rechengeld bleibt eine Handlungsaufgabe."],
  ],
};
const eur = ct => `${Math.floor(ct / 100)},${String(ct % 100).padStart(2, "0")}`;
const G = fmtN;
const ZAEHL = vals => ({ geld: GELD(vals), e: [`[${eur(vals.reduce((a, b) => a + b, 0))}] €`], lab: `Geld ${eur(vals.reduce((a, b) => a + b, 0))}` });
const INCT = ct => ({ e: [`${Math.floor(ct / 100)} €${ct % 100 ? ` ${ct % 100} ct` : ""} = [${ct}] ct`] });
const INEC = ct => ({ e: [`${ct} ct = [${Math.floor(ct / 100)}] € [${ct % 100}] ct`] });
const KOM = ct => ({ e: [`${Math.floor(ct / 100)} € ${ct % 100} ct = [${eur(ct)}] €`] });
const K2CT = ct => ({ e: [`${eur(ct)} € = [${ct}] ct`] });
const CT2K = ct => ({ e: [`${ct} ct = [${eur(ct)}] €`] });
const STT = ct => { const s = String(ct).padStart(3, "0"), d = s.length === 3 ? ["", ...s] : [...s]; return [...d, `= [${eur(ct)}] €`]; };
const CMPG = (a, b) => ({ e: [`${eur(a)} € [${a < b ? "<" : a > b ? ">" : "="}] ${b} ct`] });
const ADD = (a, b) => ({ e: [`${eur(a)} € + ${eur(b)} € = [${eur(a + b)}] €`] });
const ERG = (a, t) => ({ e: [`${eur(a)} € + [${eur(t - a)}] € = ${eur(t)} €`] });
const RUECK = (p, b) => ({ e: [`Preis ${eur(p)} €, bezahlt ${eur(b)} €`, `zurück: [${eur(b - p)}] €`], small: true, lab: `Rückgeld ${eur(p)}` });
const RUND = ct => ({ e: [`${eur(ct)} € ≈ [${Math.round(ct / 100)}] €`] });
const REICHT = list => { const r = list.map(c => Math.round(c / 100)), s = r.reduce((a, b) => a + b, 0);
  return { e: [list.map(c => `${eur(c)} €`).join(" + "), `Ü: ${r.map(x => `[${x}] €`).join(" + ")} = [${s}] €`], choice: { q: "Reichen 20 €?", opts: ["ja", "nein"], ok: s <= 20 ? 0 : 1 }, small: true, lab: `Reicht ${list.join("+")}` }; };
const UEB = (a, b) => ({ e: [`${eur(a)} € + ${eur(b)} € ≈ [${Math.round(a / 100) + Math.round(b / 100)}] €`] });
const GMAL = (ct, k) => ({ e: [`${eur(ct)} € · ${k} → [${ct}] ct · ${k} = [${ct * k}] ct`, `= [${eur(ct * k)}] €`], small: true, lab: `${eur(ct)} € · ${k}`, gorder: [[0, "Schreibe den Preis in Cent und rechne."], [1, "Schreibe wieder mit Komma."]] });
const GDIV = (ct, k) => ({ e: [`${eur(ct)} € : ${k} → [${ct}] ct : ${k} = [${ct / k}] ct`, `= [${eur(ct / k)}] €`], small: true, lab: `${eur(ct)} € : ${k}`, gorder: [[0, "Schreibe den Preis in Cent und rechne."], [1, "Schreibe wieder mit Komma."]] });
const VGL = (name, n1, p1, n2, p2) => { const a = p1 / n1, b = p2 / n2; return { html: `<div class="sbox"><b>${name}:</b> ${n1} Stück für ${eur(p1)} € oder ${n2} Stück für ${eur(p2)} €</div>`, e: [`1 Stück: [${eur(a)}] € oder [${eur(b)}] €`], choice: { q: "günstiger:", opts: [`${n1} Stück`, `${n2} Stück`], ok: a < b ? 0 : 1 }, small: true, lab: `Vergleich ${name}` }; };
const LADEN = { Ball: 1499, Turnschuhe: 3950, Inliner: 6990, Buch: 1295, Spiel: 2475, Tischtennisschläger: 1860 };
const LTAB = `<table class="tabw"><tr><th colspan="2">Sportladen „Treffer“</th></tr>${Object.entries(LADEN).map(([k, v]) => `<tr><td>${k}</td><td>${eur(v)} €</td></tr>`).join("")}</table>`;
const ZUS = (a, b) => ({ e: [`${a} und ${b}:`, `${eur(LADEN[a])} € + ${eur(LADEN[b])} € = [${eur(LADEN[a] + LADEN[b])}] €`], small: true, lab: `${a} und ${b}` });
const BOX = t => `<div class="sbox">${t}</div>`;
const FLA = (t, frage, rows, erg, ant, tipp) => ({ html: BOX(`${t}<br><b>Frage:</b> ${frage}${tipp ? `<br><small>Tipp: ${tipp}</small>` : ""}`), e: [...rows.map((r, i) => `${i ? "" : "Lösung: "}${r}`), `Antwort: ${ant.replace("#", `[${erg}]`)}`], small: true, lab: frage });

const PAGES = [
 /* S. 2 */
 { t: "Geld zählen",
   tip: { l: ["Ich zähle zuerst die Scheine, dann die großen Münzen,", "dann die kleinen."] },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es? Schreibe mit Komma.", cols: 2, items: [[2000, 500, 200, 50, 20], [1000, 1000, 100, 50, 10, 5], [5000, 2000, 200, 100, 20, 2], [500, 200, 100, 100, 1]].map(ZAEHL) },
    { lv: 2, txt: "", cols: 2, items: [[2000, 1000, 200, 100, 50], [500, 500, 200, 20, 10, 2], [1000, 500, 50, 20, 20, 5], [5000, 1000, 100, 10]].map(ZAEHL) },
    { lv: 2, mat: true, txt: "Lege mit Rechengeld. Wie viel ist es zusammen?", cols: 2, items: [{ e: ["10 € + 2 € + 50 ct = [12,50] €"] }, { e: ["5 € + 2 € + 20 ct + 5 ct = [7,25] €"] }] },
   ], more: "zaehl" },
 /* S. 3 */
 { t: "Euro und Cent",
   tip: { l: ["1 € = 100 ct"], vis: { geld: GELD([100]) } },
   tasks: [
    { lv: 1, txt: "Wie viel Cent sind es?", cols: 3, items: [300, 1000, 250, 405, 799].map(INCT) },
    { lv: 1, txt: "Wie viel Euro und Cent sind es?", cols: 3, items: [150, 325, 708, 999, 1250, 2040].map(INEC) },
    { lv: 2, txt: "", cols: 3, items: [420, 860, 1105, 275, 3010, 99, 640, 35, 803].map(INEC) },
    { lv: 2, txt: "Wie viel Cent sind es?", cols: 3, items: [350, 1205, 680, 920, 101, 4450].map(INCT) },
   ], more: "ct" },
 /* S. 4 */
 { t: "Das Komma",
   tip: { l: ["Euro vor dem Komma, Cent nach dem Komma.", "Nach dem Komma stehen immer zwei Ziffern."], eq: "3 € 25 ct = 3,25 €" },
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", tables: [{ head: ["10 €", "1 €", "10 ct", "1 ct", ""], ex: [], rows: [425, 708, 1350, 99].map(STT) }] },
    { lv: 1, txt: "Schreibe mit Komma.", cols: 3, items: [250, 675, 120, 405, 909, 1240].map(KOM) },
    { lv: 2, txt: "", cols: 2, items: [380, 1515, 60, 707, 2099, 101, 830, 5, 1470].map(KOM) },
   ], more: "kom" },
 /* S. 5 */
 { t: "Komma üben",
   tip: { l: ["0,50 € = 50 ct", "1,05 € = 105 ct"] },
   tasks: [
    { lv: 1, txt: "Wie viel Cent sind es?", cols: 3, items: [250, 375, 105, 50, 1290, 9].map(K2CT) },
    { lv: 1, txt: "Schreibe mit Komma.", cols: 3, items: [180, 405, 990, 70, 1500, 2345].map(CT2K) },
    { lv: 2, txt: "Was ist mehr? Setze <, > oder = ein.", cols: 2, items: [[250, 205], [100, 100], [90, 99], [305, 350]].map(([a, b]) => CMPG(a, b)) },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 3, items: [660, 1001, 25, 3999, 120, 808].map(CT2K) },
   ], more: "kom" },
 /* S. 6 */
 { t: "Geld addieren",
   tip: { l: ["Ich addiere erst die Euro, dann die Cent."], eq: "2 € + 1 € = 3 €<br>50 ct + 30 ct = 80 ct<br>2,50 € + 1,30 € = 3,80 €" },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [[250, 130], [420, 350], [110, 680], [305, 205], [1250, 340], [999, 1]].map(([a, b]) => ADD(a, b)) },
    { lv: 2, txt: "Sportladen: Was kostet es zusammen?", cols: 1, items: [{ html: LTAB, lab: "Sportladen" }] },
    { lv: 2, txt: "", cols: 2, items: [ZUS("Ball", "Buch"), ZUS("Spiel", "Tischtennisschläger")] },
    { lv: 2, txt: "Rechne.", cols: 2, items: [[340, 220], [1150, 425], [605, 390], [2010, 980]].map(([a, b]) => ADD(a, b)) },
   ], more: "add" },
 /* S. 7 */
 { t: "Rückgeld",
   tip: { l: ["Ich ergänze bis zum bezahlten Betrag."], eq: "7,50 € + 2,50 € = 10,00 €" },
   tasks: [
    { lv: 1, txt: "Ergänze bis 10 €.", cols: 2, items: [400, 820, 610, 995, 150].map(a => ERG(a, 1000)) },
    { lv: 1, txt: "Ergänze bis 20 €.", cols: 2, items: [1500, 1250, 1790, 680].map(a => ERG(a, 2000)) },
    { lv: 2, txt: "Wie viel Geld bekommst du zurück?", cols: 3, items: [[1499, 2000], [750, 1000], [3950, 5000]].map(([p, b]) => RUECK(p, b)) },
    { lv: 2, txt: "Ergänze bis 50 €.", cols: 2, items: [4500, 3250, 2790, 4999].map(a => ERG(a, 5000)) },
   ], more: "erg" },
 /* S. 8 */
 { t: "Ungefähr rechnen",
   tip: { l: ["14,99 € ist fast 15 €.", "Ich runde auf ganze Euro."], eq: "14,99 € ≈ 15 €" },
   tasks: [
    { lv: 1, txt: "Runde auf ganze Euro.", cols: 3, items: [1499, 395, 2310, 879, 4550, 199].map(RUND) },
    { lv: 1, txt: "Überschlage. Reichen 20 €?", cols: 1, items: [[490, 995, 210], [1299, 850], [695, 695, 495]].map(REICHT) },
    { lv: 2, txt: "Überschlage.", cols: 2, items: [[1990, 510], [695, 1205], [2899, 1101], [402, 798]].map(([a, b]) => UEB(a, b)) },
    { lv: 2, txt: "Runde auf ganze Euro.", cols: 3, items: [2995, 1210, 650, 899, 3449, 1051].map(RUND) },
   ], more: "rund" },
 /* S. 9 */
 { t: "Malnehmen mit Geld",
   tip: { l: ["Ich rechne in Cent.", "Am Ende schreibe ich wieder mit Komma."], eq: "3,65 € · 5 → 365 ct · 5 = 1825 ct = 18,25 €" },
   tasks: [
    { lv: 1, txt: "Rechne in Cent.", cols: 2, items: [[250, 3], [120, 4], [475, 2], [199, 5]].map(([c, k]) => GMAL(c, k)) },
    { lv: 2, txt: "Rechne schriftlich in Cent.", cols: 2, items: [[235, 3], [412, 4]].map(([c, k]) => ({ e: [`${c} · ${k} = [${c * k}]`, `${eur(c)} € · ${k} = [${eur(c * k)}] €`], small: true, lab: `schriftlich ${c} · ${k}` })) },
    { lv: 2, txt: "Rechne in Cent.", cols: 2, items: [[180, 3], [325, 2], [99, 6], [410, 5]].map(([c, k]) => GMAL(c, k)) },
   ], more: "mal" },
 /* S. 10 */
 { t: "Teilen mit Geld",
   tip: { l: ["Auch beim Teilen rechne ich in Cent."], eq: "8,40 € : 4 → 840 ct : 4 = 210 ct = 2,10 €" },
   tasks: [
    { lv: 1, txt: "Rechne in Cent.", cols: 2, items: [[600, 3], [950, 5], [1240, 4], [1800, 6]].map(([c, k]) => GDIV(c, k)) },
    { lv: 2, txt: "Rechne schriftlich in Cent.", cols: 2, items: [[936, 3], [1255, 5]].map(([c, k]) => ({ e: [`${c} : ${k} = [${c / k}]`, `${eur(c)} € : ${k} = [${eur(c / k)}] €`], small: true, lab: `schriftlich ${c} : ${k}` })) },
    { lv: 2, txt: "Rechne in Cent.", cols: 2, items: [[480, 2], [1500, 5], [720, 6], [960, 8]].map(([c, k]) => GDIV(c, k)) },
   ], more: "div" },
 /* S. 11 */
 { t: "Preise vergleichen",
   tip: { l: ["Was kostet ein Stück?", "Dann vergleiche ich."] },
   tasks: [
    { lv: 1, txt: "Welches Angebot ist günstiger?", cols: 1, items: [["Hefte", 4, 400, 6, 540], ["Stifte", 5, 250, 10, 400], ["Kekse", 2, 300, 4, 520]].map(x => VGL(...x)) },
    { lv: 2, txt: "", cols: 1, items: [["Joghurt", 3, 150, 6, 270], ["Saft", 2, 260, 6, 720], ["Brötchen", 5, 200, 8, 360]].map(x => VGL(...x)) },
    { lv: 2, txt: "Was ist günstiger?", cols: 1, items: [{ html: BOX("1 kg Äpfel für 3,00 € oder ½ kg für 1,60 €?"), e: ["1 kg kostet bei ½ kg: [3,20] €"], choice: { q: "günstiger:", opts: ["1 kg für 3,00 €", "½ kg für 1,60 €"], ok: 0 }, small: true, lab: "Äpfel" }, { html: BOX("Eine Kinokarte für 7 € oder eine Fünferkarte für 30 €?"), e: ["5 Karten einzeln: [35] €"], choice: { q: "günstiger:", opts: ["einzeln", "Fünferkarte"], ok: 1 }, small: true, lab: "Kino" }] },
   ] },
 /* S. 12 */
 { t: "Sachaufgaben mit Geld",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [FLA("Julie hat 20 €. Sie kauft Farben für 7,50 €.", "Wie viel Geld hat sie noch?", ["20,00 € − 7,50 € = [12,50] €"], "12,50", "Sie hat noch # €."), FLA("Ein Eis kostet 1,50 €. Paul kauft 4 Eis.", "Wie viel muss Paul bezahlen?", ["[150] ct · 4 = [600] ct = [6,00] €"], "6,00", "Paul muss # € bezahlen.", "in Cent rechnen")] },
    { lv: 2, txt: "", cols: 1, items: [FLA("Drei Kinder teilen sich ein Spiel für 24,75 €.", "Wie viel bezahlt jedes Kind?", ["[2475] ct : 3 = [825] ct = [8,25] €"], "8,25", "Jedes Kind bezahlt # €.", "in Cent rechnen"), FLA("Eine Pizza kostet 8,50 €. Familie Yilmaz bestellt 3 Pizzen.", "Wie viel kosten die Pizzen?", ["[850] ct · 3 = [2550] ct = [25,50] €"], "25,50", "Die Pizzen kosten # €.", "in Cent rechnen"), FLA("Mira hat 15 €. Sie kauft 2 Bücher zu je 4,50 €.", "Wie viel Geld hat sie noch?", ["2 · 4,50 € = [9,00] €", "15,00 € − [9,00] € = [6,00] €"], "6,00", "Sie hat noch # €.", "erst die Bücher, dann abziehen")] },
   ] },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", cols: 3, items: [KOM(345), CT2K(705), CT2K(90)] },
    { lv: 1, txt: "Wie viel Geld bekommst du zurück?", cols: 1, items: [RUECK(640, 1000)] },
    { lv: 2, txt: "Rechne in Cent.", cols: 2, items: [GMAL(225, 4), GDIV(960, 3)] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [FLA("Ein Heft kostet 1,20 €. Tom kauft 5 Hefte.", "Wie viel kosten die Hefte?", ["[120] ct · 5 = [600] ct = [6,00] €"], "6,00", "Die Hefte kosten # €.", "in Cent rechnen")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich schreibe Geld mit Komma.", "Ich rechne Rückgeld aus.", "Ich rechne mit Geld."] },
   ] },
];

const MORE = {
  zaehl: { cols: 2, n: 2, gen: () => ZAEHL([pick([2000, 1000, 500]), pick([500, 200, 100]), pick([50, 20, 10]), pick([5, 2, 1])]) },
  ct: { cols: 3, n: 3, gen: () => Math.random() < .5 ? INCT(rnd(101, 2999)) : INEC(rnd(101, 2999)) },
  kom: { cols: 3, n: 3, gen: () => Math.random() < .5 ? KOM(rnd(101, 2999)) : CT2K(rnd(5, 2999)) },
  add: { cols: 2, n: 2, gen: () => ADD(rnd(1, 20) * 100 + rnd(0, 4) * 10, rnd(1, 9) * 100 + rnd(0, 5) * 10) },
  erg: { cols: 2, n: 2, gen: () => { const t = pick([1000, 2000, 5000]); return ERG(rnd(1, t / 100 - 1) * 100 - rnd(1, 9) * 10, t); } },
  rund: { cols: 3, n: 3, gen: () => RUND(rnd(101, 9949)) },
  mal: { cols: 2, n: 2, gen: () => GMAL(rnd(11, 49) * 10 + pick([0, 5]), rnd(2, 6)) },
  div: { cols: 2, n: 2, gen: () => { const k = rnd(2, 6); return GDIV(k * rnd(11, 99) * 10, k); } },
};
