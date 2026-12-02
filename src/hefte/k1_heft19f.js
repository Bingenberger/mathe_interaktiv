/* Klasse 1 · Heft 19 F · Plus und Minus bis 10 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft19F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft19f", nr: "19 F", klasse: 1, version: 1,
  title: "Plus und Minus bis 10",
  sub: "Wiederholung und Vertiefung · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Erst erzählen, dann aufschreiben. Lege mit Plättchen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Plus- und Minusaufgaben bis 10 noch nicht sicher aus Bildern ablesen und rechnen. Jede Aufgabe beginnt mit einer Geschichte: „Ich sehe … und … . Zusammen sind es …“ bzw. „… sind weg. Es bleiben …“."],
    ["Aufbau", "Plus bis 5 und bis 10 am Bild → am Zehnerstreifen legen → Minus bis 5 und bis 10 (Durchgestrichenes ist weg) → Plättchen wegnehmen → Tauschaufgaben → Aufgabenfamilien mit drei Zahlen."],
    ["Typische Hürden", "Bei Minus wird das Weggenommene als Ergebnis geschrieben: „Wie viele bleiben?“ fragen. · Bei Plus wird alles einzeln gezählt: bei der ersten Zahl beginnen und weiterzählen. · Bei Familien mit gleichen Zahlen (3, 3, 6) gibt es nur zwei verschiedene Aufgaben."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Lege“: am Streifen die Plättchen antippen; bei Minus die weggenommenen Plättchen antippen, sie werden durchgestrichen."],
  ],
};
const PB = (a, b, x = "🍎", y = "🍏") => ({ html: `<span class="xp" role="img" aria-label="${a} und ${b}">${x.repeat(a)}&nbsp;${y.repeat(b)}</span>`, e: [`[${a}] + [${b}] = [${a + b}]`], lab: `${a} + ${b} im Bild` });
const XPH = (x, n, k) => `<span class="xp" role="img" aria-label="${n} ${x}, ${k} durchgestrichen">${Array.from({ length: n }, (_, i) => `<span class="${i >= n - k ? "x" : ""}">${x}</span>`).join("")}</span>`;
const MB = (x, n, k) => ({ html: XPH(x, n, k), e: [`[${n}] − [${k}] = [${n - k}]`], lab: `${n} − ${k} im Bild` });
const LP = (a, b) => ({ f: FADD(a, b, 1), e: [`${a} + ${b} = [${a + b}]`], lab: `Lege ${a} + ${b}` });
const LM = (n, k) => ({ f: FSTR(n, k, 1), e: [`${n} − ${k} = [${n - k}]`], lab: `Lege ${n} − ${k}` });
const TA = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`, `${b} + ${a} = [${a + b}]`], small: true, lab: `${a} + ${b} und Tauschaufgabe` });
const ZKH = l => `<div class="k1fam" role="img" aria-label="Zahlenkarten ${l.join(", ")}">${l.map(n => `<span class="zk">${n}</span>`).join("")}</div>`;
const FAM = (a, b, given) => { const c = a + b, L = [`${a} + ${b} = ${c}`, `${b} + ${a} = ${c}`, `${c} − ${b} = ${a}`, `${c} − ${a} = ${b}`];
  return { html: ZKH([a, b, c]), e: L.map((t, i) => i < given ? t : t.replace(/(\d+) ([+−]) (\d+) = (\d+)/, (m, p, o, q, r) => `[${p}] ${o} [${q}] = [${r}]`)), small: true, lab: `Familie ${a}, ${b}, ${c}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Plus bis 5", foot: "Zuerst erzählen: „Ich sehe … und … . Zusammen sind es … .“ Dann aufschreiben.",
   tip: { l: ["Ich sehe 2 rote und 3 grüne Äpfel.", "Zusammen sind es 5."], vis: { html: `<span class="xp">🍎🍎&nbsp;🍏🍏🍏</span>` }, eq: "2 + 3 = 5" },
   tasks: [
    { lv: 1, txt: "Erzähle. Schreibe die Plusaufgabe.", cols: 2, items: [[1, 2, "🐱", "🐶"], [2, 2, "⭐", "🌙"], [3, 1, "🍎", "🍏"], [2, 3, "🚗", "🚌"], [4, 1, "🌸", "🌼"], [1, 3, "🐟", "🐠"]].map(([a, b, x, y]) => PB(a, b, x, y)) },
   ], more: "pb" },
 /* S. 3 */
 { t: "Plus bis 10", foot: "Bildaufgaben. Mit Plättchen am Zehnerstreifen legen.",
   tasks: [
    { lv: 1, txt: "Erzähle. Schreibe die Plusaufgabe.", cols: 2, items: [[4, 3, "🐑", "🐐"], [5, 2, "🍎", "🍏"], [3, 6, "⚽", "🏀"], [6, 4, "🐞", "🐝"]].map(([a, b, x, y]) => PB(a, b, x, y)) },
    { lv: 1, mat: "zf", txt: "Lege und rechne.", cols: 2, items: [[5, 2], [3, 4], [6, 3], [4, 4], [7, 1], [2, 6]].map(([a, b]) => LP(a, b)) },
   ], more: "lp" },
 /* S. 4 */
 { t: "Minus bis 5", foot: "Erzählen: „Ich sehe … . … sind weg. Es bleiben … .“ Durchgestrichenes ist weg.",
   tip: { l: ["Ich sehe 5 Ballons. 2 platzen.", "Es bleiben 3."], vis: { html: XPH("🎈", 5, 2) }, eq: "5 − 2 = 3" },
   tasks: [
    { lv: 1, txt: "Erzähle. Schreibe die Minusaufgabe.", cols: 2, items: [["🍪", 4, 1], ["🎈", 5, 3], ["🐦", 3, 2], ["🍎", 5, 1], ["⭐", 4, 2], ["🧁", 2, 2]].map(([x, n, k]) => MB(x, n, k)) },
   ], more: "mb" },
 /* S. 5 */
 { t: "Minus bis 10", foot: "Bildaufgaben. Plättchen wegnehmen.",
   tasks: [
    { lv: 1, txt: "Schreibe die Minusaufgabe.", cols: 2, items: [["🎈", 8, 3], ["🍪", 7, 4], ["🐟", 9, 5], ["🍎", 6, 2]].map(([x, n, k]) => MB(x, n, k)) },
    { lv: 1, txt: "Lege, nimm weg und rechne.", cols: 2, items: [[7, 2], [9, 4], [6, 3], [10, 5], [8, 6], [5, 5]].map(([n, k]) => LM(n, k)) },
   ], more: "lm" },
 /* S. 6 */
 { t: "Tauschaufgaben", foot: "Plättchen erst rot/blau, dann blau/rot legen. Beide Aufgaben haben dasselbe Ergebnis.",
   tip: { l: ["Ich tausche die Zahlen.", "Das Ergebnis bleibt gleich."], eq: "2 + 5 = 7<br>5 + 2 = 7" },
   tasks: [
    { lv: 1, txt: "Aufgabe und Tauschaufgabe", cols: 2, items: [[2, 5], [6, 3], [1, 8], [4, 2]].map(([a, b]) => TA(a, b)) },
    { lv: 1, txt: "Aufgabe und Tauschaufgabe", cols: 3, items: [[3, 4], [1, 6], [2, 7]].map(([a, b]) => TA(a, b)) },
   ], more: "ta" },
 /* S. 7 */
 { t: "Aufgabenfamilien", foot: "Erst sind zwei Aufgaben vorgegeben, dann nur eine. Mit Plättchen prüfen.",
   tip: { l: ["3 Zahlen, 4 Aufgaben.", "Zwei Plusaufgaben und zwei Minusaufgaben."], vis: { html: ZKH([2, 3, 5]) }, eq: "2 + 3 = 5<br>3 + 2 = 5<br>5 − 3 = 2<br>5 − 2 = 3" },
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgaben.", cols: 3, items: [FAM(1, 3, 2), FAM(2, 4, 2), FAM(3, 3, 2)] },
    { lv: 2, txt: "Schreibe die Aufgaben.", cols: 3, items: [FAM(4, 5, 1), FAM(2, 6, 1), FAM(3, 7, 1)] },
   ], more: "fam" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabe.", cols: 2, items: [PB(4, 2, "🐱", "🐶"), MB("🎈", 7, 3)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [LP(6, 3), LM(8, 2)] },
    { lv: 1, txt: "Schreibe die Aufgaben.", cols: 1, items: [FAM(3, 5, 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Plusaufgaben bis 10.", "Ich kann Minusaufgaben bis 10.", "Ich kenne Tauschaufgaben."] },
   ] },
];
const PAARE = [["🍎", "🍏"], ["🐱", "🐶"], ["⭐", "🌙"], ["🐟", "🐠"], ["🚗", "🚌"]];
const DINGE = ["🎈", "🍪", "🍎", "🐟", "⭐", "🧁"];
const AB = () => { const a = rnd(1, 8); return [a, rnd(1, 9 - a)]; };
const MORE = {
  pb: { cols: 2, n: 2, gen: () => { const a = rnd(1, 4), [x, y] = PAARE[rnd(0, 4)]; return PB(a, rnd(1, 5 - a), x, y); } },
  lp: { cols: 2, n: 2, gen: () => LP(...AB()) },
  mb: { cols: 2, n: 2, gen: () => { const n = rnd(2, 8); return MB(DINGE[rnd(0, 5)], n, rnd(1, n - 1)); } },
  lm: { cols: 2, n: 2, gen: () => { const n = rnd(3, 10); return LM(n, rnd(1, n - 1)); } },
  ta: { cols: 2, n: 2, gen: () => TA(...AB()) },
  fam: { cols: 2, n: 2, gen: () => FAM(...AB(), 1) },
};
