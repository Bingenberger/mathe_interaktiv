/* Klasse 1 · Heft 26 F · Umkehraufgaben und Unterschied (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft26F_Umkehraufgaben_und_Unterschied.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft26f", nr: "26 F", klasse: 1, version: 1,
  title: "Umkehraufgaben und Unterschied",
  sub: "Aufgabe und Umkehraufgabe, Aufgabenfamilien, Unterschied · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Hin mit Plus, zurück mit Minus. Beim Unterschied: Wie viele haben keinen Partner?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Plus und Minus noch getrennt sehen. „Hin und zurück“ zeigt, dass Minus Plus rückgängig macht. Der Unterschied wird über Paare bestimmt: Wie viele sind oben mehr als unten?"],
    ["Aufbau", "Hin und zurück bis 10, dann bis 20 → Aufgabe und Umkehraufgabe → Aufgabenfamilien (zwei Aufgaben vorgegeben, dann eine) → Unterschied an zwei Plättchenreihen bis 10 und bis 20."],
    ["Typische Hürden", "Beim Zurückrechnen wird wieder addiert: Der Pfeil zurück heißt minus. · Bei 8, 8, 16 werden vier verschiedene Aufgaben gesucht: Die Aufgaben wiederholen sich. · Beim Unterschied wird eine der Zahlen eingetragen: Paare bilden und nur die übrigen zählen."],
    ["Interaktive Umsetzung", "Zahlen eintippen. Bei „Hin und zurück“ ist die fehlende Zahl links oder rechts gesucht."],
  ],
};
const HZ = (a, k, links) => { const b = a + k; return { e: links ? [`[${a}] + ${k} = ${b}`, `${b} − ${k} = [${a}]`] : [`${a} + ${k} = [${b}]`, `[${b}] − ${k} = ${a}`], small: true, lab: `${a} hin und zurück mit ${k}` }; };
const UM = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`, `${a + b} − ${b} = [${a}]`], small: true, lab: `${a} + ${b} und Umkehraufgabe` });
const ZKH = l => `<div class="k1fam" role="img" aria-label="Zahlenkarten ${l.join(", ")}">${l.map(n => `<span class="zk">${n}</span>`).join("")}</div>`;
const FAM = (a, b, given) => { const c = a + b, L = [[a, "+", b, c], [b, "+", a, c], [c, "−", b, a], [c, "−", a, b]];
  return { html: ZKH([a, b, c]), e: L.map(([p, o, q, r], i) => i < given ? `${p} ${o} ${q} = ${r}` : `[${p}] ${o} [${q}] = [${r}]`), small: true, lab: `Familie ${a}, ${b}, ${c}` }; };
const R10 = (n, cls) => `<span class="rbs">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? cls : ""}"></i>`).join("")}</span>`;
const REIHE = (n, cls, w) => w > 10 ? `<span class="k1row2">${R10(Math.min(n, 10), cls)}${R10(Math.max(n - 10, 0), cls)}</span>` : R10(n, cls);
const UNT = (o, u) => { const w = Math.max(o, u); return { html: `<span class="k1s20" role="img" aria-label="oben ${o} blau, unten ${u} rot">${REIHE(o, "b", w)}${REIHE(u, "r", w)}</span>`, e: [`Unterschied: [${Math.abs(o - u)}]`], lab: `Unterschied ${o} und ${u}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Aufgabe und Umkehraufgabe", foot: "Oben Plus, unten Minus. Mit Plättchen hin- und zurücklegen.",
   tip: { l: ["Hin: 4 + 3 = 7", "Zurück: 7 − 3 = 4"] },
   tasks: [
    { lv: 1, mat: "zf", txt: "Hin und zurück.", cols: 2, items: [HZ(3, 2), HZ(5, 3), HZ(2, 6), HZ(6, 4, true), HZ(4, 5, true), HZ(1, 7, true)] },
    { lv: 1, txt: "Aufgabe und Umkehraufgabe", cols: 3, items: [[5, 2], [3, 4], [6, 3]].map(([a, b]) => UM(a, b)) },
   ], more: "hz" },
 /* S. 3 */
 { t: "Aufgabe und Umkehraufgabe", foot: "Umkehraufgaben bis 20. Die Plusaufgabe hilft bei der Minusaufgabe.",
   tasks: [
    { lv: 1, txt: "Hin und zurück.", cols: 2, items: [HZ(12, 3), HZ(14, 5), HZ(11, 6), HZ(13, 4, true), HZ(15, 2, true), HZ(9, 5)] },
    { lv: 1, txt: "Aufgabe und Umkehraufgabe", cols: 3, items: [[8, 5], [9, 6], [7, 7]].map(([a, b]) => UM(a, b)) },
   ], more: "hz" },
 /* S. 4 */
 { t: "Aufgabenfamilien", foot: "Erst zwei Aufgaben vorgegeben, dann eine. Bei 8, 8, 16 wiederholen sich die Aufgaben.",
   tip: { l: ["3 Zahlen, 4 Aufgaben."], vis: { html: ZKH([9, 3, 12]) }, eq: "9 + 3 = 12<br>3 + 9 = 12<br>12 − 3 = 9<br>12 − 9 = 3" },
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgaben.", cols: 3, items: [FAM(8, 4, 2), FAM(7, 5, 2), FAM(9, 6, 2)] },
    { lv: 2, txt: "Schreibe die Aufgaben.", cols: 3, items: [FAM(6, 7, 1), FAM(8, 8, 1), FAM(5, 9, 1)] },
   ], more: "fam" },
 /* S. 5 */
 { t: "Unterschied", foot: "Plättchen paarweise verbinden: Wie viele haben keinen Partner?",
   tip: { l: ["Oben 7, unten 4.", "Oben sind 3 mehr.", "Der Unterschied ist 3."], vis: { html: UNT(7, 4).html } },
   tasks: [
    { lv: 1, txt: "Wie groß ist der Unterschied?", cols: 2, items: [[6, 4], [7, 4], [3, 7], [9, 2], [5, 10], [6, 6]].map(([o, u]) => UNT(o, u)) },
   ], more: "unt10" },
 /* S. 6 */
 { t: "Unterschied", foot: "Unterschiede bis 20.",
   tasks: [
    { lv: 1, txt: "Wie groß ist der Unterschied?", cols: 1, items: [[13, 10], [12, 16], [17, 14], [10, 17], [18, 12], [15, 20], [11, 18], [19, 16]].map(([o, u]) => UNT(o, u)) },
   ], more: "unt20" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Hin und zurück.", cols: 2, items: [HZ(7, 5), HZ(11, 4, true)] },
    { lv: 1, txt: "Schreibe die Aufgaben.", cols: 1, items: [FAM(9, 4, 1)] },
    { lv: 1, txt: "Unterschied", cols: 1, items: [UNT(8, 3), UNT(16, 12)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Umkehraufgaben.", "Ich finde Aufgabenfamilien.", "Ich bestimme den Unterschied."] },
   ] },
];
const MORE = {
  hz: { cols: 2, n: 2, gen: () => { const a = rnd(1, 14); return HZ(a, rnd(1, Math.min(9, 20 - a)), rnd(0, 1)); } },
  fam: { cols: 2, n: 2, gen: () => { const a = rnd(3, 9); return FAM(a, rnd(11 - a, 9), 1); } },
  unt10: { cols: 2, n: 2, gen: () => UNT(rnd(1, 10), rnd(1, 10)) },
  unt20: { cols: 1, n: 2, gen: () => UNT(rnd(8, 20), rnd(8, 20)) },
};
