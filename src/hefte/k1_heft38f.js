/* Klasse 1 · Heft 38 F · Rechnen mit Geld und Einkaufen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft38F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   RE Rechnen mit Euro · WARE(emoji, Preis) Preisschild · KAUF zwei Dinge zusammen · LADEN Preise ablesen · ZUR Geld zurück (Geldwerte in Cent) */
const HEFT = {
  id: "k1heft38f", nr: "38 F", klasse: 1, version: 1,
  title: "Rechnen mit Geld und Einkaufen",
  sub: "Plus und minus mit Euro, Einkaufen, Bezahlen, Geld zurück · in kleinen Schritten",
  tool: ["geld"],
  hint: "Tipp: Spiele den Einkauf mit Rechengeld nach. Beim Rückgeld vom Preis bis zum bezahlten Betrag weiterzählen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Plus und Minus noch nicht sicher auf Geld übertragen. Einkaufen mit Rechengeld im Klassenladen macht die Rechnungen anschaulich. Der Zahlenraum bleibt bis 10 €."],
    ["Aufbau", "Plus und Minus mit Euro → zwei Preise zusammenrechnen → Preise im Laden ablesen und addieren → Geld zurück bis 6 € → Geld zurück bis 10 €."],
    ["Typische Hürden", "Die Einheit € wird vergessen: Euro bei jeder Zahl mitsprechen. · Beim Rückgeld wird Preis und Betrag addiert statt subtrahiert: Was habe ich? Was gebe ich aus? Was bleibt? · Preise werden falsch abgelesen: Preisschild mit dem Finger zeigen."],
    ["Interaktive Umsetzung", "Ergebnisse und Preise eintippen. Das Einkaufen mit Rechengeld (Material „Geld“) ergänzt die Arbeit am Bildschirm."],
  ],
};
const RE = (a, op, b) => ({ e: [`${a} € ${op} ${b} € = [${op === "+" ? a + b : a - b}] €`], lab: `${a} ${op} ${b}` });
const WARE = (emo, p) => `<span class="k1ware"><span class="wemo">${emo}</span><span class="ptag">${p} €</span></span>`;
const KAUF = (e1, p1, e2, p2) => ({ html: `<div class="k1laden">${WARE(e1, p1)}${WARE(e2, p2)}</div>`, e: [`[${p1}] € + [${p2}] € = [${p1 + p2}] €`], lab: `${e1}${e2} zusammen` });
const LADEN = l => ({ html: `<div class="k1laden">${l.map(([e, p]) => WARE(e, p)).join("")}</div>`, e: l.map(([e, p]) => `${e} kostet [${p}] €.`), small: true, lab: "Im Laden" });
const ZUR = (hat, emo, p) => { const s = hat.reduce((a, b) => a + b, 0) / 100; return { html: `<div class="k1txt">Das Kind hat das Geld unten. Es kauft:</div><div class="k1laden">${WARE(emo, p)}</div>`, geld: GELD(hat), e: [`${s} € − ${p} € = [${s - p}] €`, `Es bekommt [${s - p}] € zurück.`], lab: `Rückgeld ${s} − ${p}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Rechnen mit Geld", foot: "Mit Rechengeld legen und nachrechnen.",
   tip: { l: ["6 Euro, 2 Euro dazu.", "Zusammen 8 Euro."], vis: { geld: GELD([500, 100, 200]) } },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [RE(1, "+", 1), RE(2, "+", 1), RE(3, "+", 1), RE(2, "+", 2)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [RE(5, "+", 1), RE(5, "+", 2), RE(4, "+", 2), RE(3, "+", 3)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [RE(4, "−", 1), RE(5, "−", 2), RE(6, "−", 3), RE(3, "−", 2)] },
    { lv: 2, txt: "Rechne.", cols: 2, items: [RE(5, "−", 3), RE(4, "+", 2), RE(5, "−", 1), RE(3, "−", 1)] },
   ], more: "re" },
 /* S. 3 */
 { t: "Einkaufen", foot: "Preise ablesen und addieren. Mit Rechengeld nachspielen.",
   tip: { l: ["Lea kauft einen Ball und ein Buch.", "Sie bezahlt 2 € + 1 € = 3 €."], vis: { html: `<div class="k1laden">${WARE("⚽", 2)}${WARE("📘", 1)}</div>` } },
   tasks: [
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("⚽", 2, "🍎", 1), KAUF("🧸", 3, "✏️", 1), KAUF("🚗", 2, "🎈", 2), KAUF("🍌", 1, "🎒", 4)] },
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("🍪", 1, "🧃", 2), KAUF("🪀", 2, "🧩", 2)] },
   ], more: "kauf" },
 /* S. 4 */
 { t: "Einkaufen – Bezahlen", foot: "Laden mit Rechengeld nachspielen. Preise addieren.",
   tasks: [
    { lv: 1, txt: "Im Laden: Was kostet was?", cols: 1, items: [LADEN([["🍎", 1], ["🧸", 5], ["📘", 3], ["⚽", 2], ["🎒", 4], ["🎈", 2]])] },
    { lv: 1, txt: "Was bezahlt das Kind? Fin kauft einen Apfel und ein Buch. Tina kauft einen Ball und einen Luftballon.", cols: 2, items: [KAUF("🍎", 1, "📘", 3), KAUF("⚽", 2, "🎈", 2)] },
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("⚽", 2, "📘", 3), KAUF("🎒", 4, "🎈", 2)] },
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("🎈", 2, "⚽", 2), KAUF("⚽", 2, "📘", 3)] },
    { lv: 2, txt: "Wie viel kostet es zusammen?", cols: 2, items: [KAUF("📘", 3, "📘", 3), KAUF("📘", 3, "🍎", 1)] },
   ], more: "kauf" },
 /* S. 5 */
 { t: "Geld zurück – bis 6 Euro", foot: "Rückgeld mit Rechengeld nachspielen: vom Preis bis zum bezahlten Betrag weiterzählen.",
   tip: { l: ["Lina hat 5 €. Sie kauft für 2 €.", "Sie bekommt 3 € zurück."] },
   tasks: [
    { lv: 1, txt: "Wie viel Geld bekommt das Kind zurück?", cols: 1, items: [ZUR([500], "🎈", 2), ZUR([200, 200], "🧃", 3), ZUR([500], "🎒", 4)] },
    { lv: 1, txt: "Wie viel Geld bekommt das Kind zurück?", cols: 1, items: [ZUR([500], "⚽", 2), ZUR([500], "🍎", 1)] },
   ], more: "zur" },
 /* S. 6 */
 { t: "Geld zurück – bis 10 Euro", foot: "Bezahlter Betrag minus Preis. Mit Rechengeld nachspielen.",
   tasks: [
    { lv: 1, txt: "Wie viel Geld bekommt das Kind zurück?", cols: 1, items: [ZUR([1000], "🚂", 8), ZUR([500, 200], "🧸", 6), ZUR([1000], "🎒", 5)] },
    { lv: 2, txt: "Tom hat 10 €. Er kauft für 9 €. Wie viel bekommt er zurück?", cols: 1, items: [{ e: ["10 € − 9 € = [1] €"], lab: "Tom" }] },
    { lv: 1, txt: "Wie viel Geld bekommt das Kind zurück?", cols: 1, items: [ZUR([500], "🍎", 1), ZUR([500], "📘", 3)] },
   ], more: "zur" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [RE(2, "+", 3), RE(5, "−", 1), RE(3, "+", 1), RE(4, "−", 2)] },
    { lv: 1, txt: "Wie viel kostet es zusammen?", cols: 1, items: [KAUF("⚽", 2, "🍎", 1)] },
    { lv: 1, txt: "Wie viel Geld zurück?", cols: 1, items: [ZUR([500], "📘", 3)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann mit Euro rechnen.", "Ich kann Preise zusammenrechnen.", "Ich weiß, wie viel Geld ich zurückbekomme."] },
   ] },
];
const WAREN = ["🍎", "⚽", "📘", "🧸", "🎈", "🎒", "🧃", "✏️"];
const MORE = {
  re: { cols: 2, n: 4, gen: () => { const a = rnd(1, 6), b = rnd(1, 4); return rnd(0, 1) && a > b ? RE(a, "−", b) : RE(Math.min(a, 6), "+", b); } },
  kauf: { cols: 2, n: 2, gen: () => KAUF(WAREN[rnd(0, 7)], rnd(1, 4), WAREN[rnd(0, 7)], rnd(1, 5)) },
  zur: { cols: 1, n: 1, gen: () => { const h = [[500], [1000], [200, 200], [500, 100]][rnd(0, 3)], s = h.reduce((a, b) => a + b, 0) / 100; return ZUR(h, WAREN[rnd(0, 7)], rnd(1, s - 1)); } },
};
