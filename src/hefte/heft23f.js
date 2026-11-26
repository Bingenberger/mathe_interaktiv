/* Heft 23 F · Mal und Geteilt mit Geld (Förderheft, lila Eule)
   Quelle: Mathe2_Heft23F_Mal_und_Geteilt_mit_Geld.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft23f", nr: "23 F", version: 1,
  title: "Mal und Geteilt mit Geld",
  sub: "Geteilt- und Malaufgabe, Preise am Stand · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Welche Zahl mal … ist …? Die Malaufgabe hilft.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt (Rechengeld)."],
    ["Aufbau", "Geteiltaufgabe und Malaufgabe am selben Bild → Geteiltaufgabe über die Frage „Welche Zahl mal … ist …?“ → Preise mit Rechengeld legen → Malaufgabe zum Einkauf → einfache Sachaufgaben mit vorgegebener Frage. Es kommen nur die Preise 1 €, 2 €, 5 € und 10 € vor."],
    ["Typische Hürden", "Kinder addieren die Zahlen aus dem Text (2 Bälle, 2 € → 4 € zufällig richtig): mit anderen Zahlen gegenprüfen lassen. · Euro-Zeichen fehlt in der Antwort: am Rechengeld zeigen, was gemeint ist. · Sachaufgaben vorlesen lassen (🔊); die Lesehürde soll nicht über die Rechenleistung entscheiden."],
  ],
};
const APFEL = "🍎", EI = "🥚";
const WARE = { Blume: ["🌸", 1], Ball: ["⚽", 2], Stern: ["⭐", 5], Käfer: ["🐞", 10] };
const STAND = `<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center">${Object.entries(WARE).map(([n, [ic, p]]) => `<span style="text-align:center;font-size:15px"><span style="font-size:26px">${ic}</span> <b class="zk" style="width:auto;padding:0 5px;font-size:16px;height:30px">${p} €</b><br>${n}</span>`).join("")}</div>`;
let SEED = 2300;
const GM = (n, k, ex) => ({ e: [ex ? `${n} : ${k} = ${n / k}` : `${n} : ${k} = [${n / k}]`, ex ? `${n / k} · ${k} = ${n}` : `[${n / k}] · ${k} = ${n}`], ex });
const KREIS = (n, k, it, ex) => ({ html: `<span style="font-size:17px">${n} ${it === EI ? "Eier" : "Äpfel"}. Immer ${k} in eine Tüte.</span>`, bnd: BND(n, SEED++, k, it), e: [`[${n}] : [${k}] = [${n / k}]`, `[${n / k}] · [${k}] = [${n}]`], ex, lab: `${n} : ${k}` });
const HILFT = (n, k, ex) => ({ e: [ex ? `${n / k} · ${k} = ${n}` : `[${n / k}] · ${k} = ${n}`, ex ? `${n} : ${k} = ${n / k}` : `${n} : ${k} = [${n / k}]`], ex });
const DENN = (n, k) => ({ e: [`${n} : ${k} = [${n / k}], denn [${n / k}] · ${k} = ${n}`], small: true });
const KAUF = (w, n, ex) => { const [ic, p] = WARE[w]; return { grp: GRP("frei", ic, [n]), e: [ex ? `${n} · ${p} € = ${n * p} €` : `[${n}] · [${p}] € = [${n * p}] €`], ex, lab: `${n} × ${w}` }; };
const SATZ = (w, n, pl) => { const p = WARE[w][1]; return { e: [`${n} ${pl}: [${n}] · [${p}] € = [${n * p}] €`] }; };
const SACH = (name, n, w, pl, er) => { const p = WARE[w][1]; return { e: [`${name} kauft ${n} ${pl}. Ein${w === "Blume" ? "e" : ""} ${w} kostet ${p} €.`, "Frage: Wie viel muss " + er + " bezahlen?", `Lösung: [${n}] · [${p}] € = [${n * p}] €`, `Antwort: ${name} muss [${n * p}] € bezahlen.`], small: true, lab: `${name} kauft ${n} ${pl}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Geteilt und mal", foot: "Immer Geteilt- und Malaufgabe finden.",
   tip: { l: ["6 Äpfel. Immer 2 in eine Tüte.", "6 : 2 = 3"], vis: { grp: GRP("tuete", APFEL, [2, 2, 2]) }, r: ["3 Tüten mit je 2 Äpfeln.", "3 · 2 = 6"] },
   tasks: [
    { lv: 1, txt: "Kreise ein. Rechne geteilt und mal.", cols: 1, items: [KREIS(6, 2, APFEL), KREIS(4, 2, APFEL), KREIS(10, 5, EI), KREIS(9, 3, EI)] },
    { lv: 1, mat: true, txt: "Lege mit Plättchen. Rechne geteilt und mal.", cols: 3, items: [[8, 2], [10, 2], [15, 5]].map(([n, k]) => GM(n, k)) },
    { lv: 1, txt: "Rechne geteilt und mal.", cols: 3, items: [[12, 2], [20, 5], [20, 10]].map(([n, k]) => GM(n, k)) },
   ], more: "gm" },
 /* S. 3 */
 { t: "Die Malaufgabe hilft",
   tip: { l: ["10 : 2 = ?", "Welche Zahl mal 2 ist 10?"], eq: "5 · 2 = 10", r: ["Also: 10 : 2 = 5"] },
   tasks: [
    { lv: 1, txt: "Die Malaufgabe hilft.", cols: 3, items: [[10, 2], [8, 2], [20, 10], [15, 5], [6, 2], [30, 10]].map(([n, k], i) => HILFT(n, k, i === 0)) },
    { lv: 1, txt: "", cols: 3, items: [[4, 2], [20, 2], [10, 5], [40, 10], [12, 2], [25, 5]].map(([n, k]) => ({ e: [`${n} : ${k} = [${n / k}]`] })) },
    { lv: 2, txt: "Die Malaufgabe hilft.", cols: 2, items: [[12, 2], [25, 5], [50, 10], [14, 2]].map(([n, k]) => DENN(n, k)) },
    { lv: 1, txt: "Rechne geteilt und mal.", cols: 3, items: [[4, 2], [15, 5], [30, 10]].map(([n, k]) => GM(n, k)) },
   ], more: "gm" },
 /* S. 4 */
 { t: "Rechnen mit Geld", foot: "Gegebenenfalls Rechengeld nutzen.",
   tip: { l: ["Am Stand:"], eq: STAND, wide: true },
   tasks: [
    { lv: 1, txt: "Wie viel kostet es? Lege mit Rechengeld.", cols: 2, items: [KAUF("Ball", 2, true), KAUF("Blume", 4), KAUF("Ball", 3), KAUF("Stern", 2)] },
    { lv: 1, txt: "Lege mit Rechengeld.", cols: 1, items: [["Käfer", 2], ["Ball", 4], ["Stern", 3]].map(([w, n]) => ({ e: [`${n} ${w === "Ball" ? "Bälle" : w === "Stern" ? "Sterne" : "Käfer"} kosten [${n * WARE[w][1]}] €`] })) },
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("Blume", 3), KAUF("Käfer", 2)] },
    { lv: 2, txt: "Schreibe die Malaufgabe.", cols: 1, items: [SATZ("Blume", 2, "Blumen kosten"), SATZ("Ball", 3, "Bälle kosten")] },
   ], more: "geld" },
 /* S. 5 */
 { t: "Rechnen mit Geld", foot: "Gegebenenfalls Rechengeld nutzen.",
   tip: { l: ["Am Stand:"], eq: STAND, wide: true },
   tasks: [
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("Käfer", 2), KAUF("Stern", 3), KAUF("Blume", 5), KAUF("Ball", 5)] },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 1, items: [SATZ("Ball", 2, "Bälle"), SATZ("Blume", 4, "Blumen"), SATZ("Stern", 2, "Sterne")] },
    { lv: 2, txt: "Schreibe die Malaufgabe.", cols: 1, items: [SATZ("Blume", 3, "Blumen"), SATZ("Käfer", 2, "Käfer")] },
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("Ball", 2), KAUF("Blume", 6)] },
   ], more: "geld" },
 /* S. 6 */
 { t: "Rechnen in Sachsituationen", foot: "Gegebenenfalls Rechengeld nutzen.",
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [SACH("Ina", 2, "Ball", "Bälle", "sie")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Paul", 3, "Blume", "Blumen", "er")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Ali", 2, "Stern", "Sterne", "er")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("Mila", 5, "Ball", "Bälle", "sie")] },
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("Stern", 4), KAUF("Käfer", 3)] },
   ], more: "geld" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [KREIS(8, 2, APFEL)] },
    { lv: 1, txt: "", cols: 2, items: [KAUF("Ball", 4), KAUF("Stern", 2)] },
    { lv: 1, txt: "Rechne geteilt und mal.", cols: 2, items: [[6, 2], [10, 10]].map(([n, k]) => GM(n, k)) },
    { lv: 1, txt: "Die Malaufgabe hilft.", cols: 2, items: [DENN(8, 2), DENN(15, 5)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde Geteilt- und Malaufgabe.", "Ich rechne aus, was etwas zusammen kostet."] },
   ] },
];

const MORE = {
  gm: { cols: 3, gen: () => { const k = pick([2, 5, 10]), q = rnd(1, 10); return Math.random() < .5 ? GM(k * q, k) : DENN(k * q, k); } },
  geld: { cols: 2, n: 4, gen: () => KAUF(pick(Object.keys(WARE)), rnd(2, 6)) },
};
