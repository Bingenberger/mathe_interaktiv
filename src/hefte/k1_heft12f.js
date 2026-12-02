/* Klasse 1 · Heft 12 F · Umkehraufgabe und Aufgabenfamilien (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft12F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft12f", nr: "12 F", klasse: 1, version: 1,
  title: "Umkehraufgabe und Aufgabenfamilien",
  sub: "Plus und Minus gehören zusammen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Was dazukommt, geht wieder weg. Dann bist du wieder bei der Anfangszahl.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Plus- und Minusaufgaben noch getrennt sehen. Die Umkehraufgabe macht den Zusammenhang sichtbar: Was dazukommt, geht wieder weg. Drei Zahlen bilden eine Aufgabenfamilie mit zwei Plus- und zwei Minusaufgaben."],
    ["Aufbau", "Aufgabe und Umkehraufgabe am Bild (Autos kommen und fahren weg) → Umkehraufgabe zu einer Plusaufgabe schreiben → die Umkehraufgabe als Rechenhilfe → Aufgabenfamilien mit drei Zahlenkarten."],
    ["Typische Hürden", "In der Umkehraufgabe steht die kleine Zahl vorne: Bei Minus steht die größte Zahl vorne. · Bei 2, 2, 4 werden vier Aufgaben erwartet: Bei zwei gleichen Zahlen gibt es nur zwei verschiedene. · Mit Spielzeugautos oder Plättchen nachspielen hilft."],
    ["Interaktive Umsetzung", "Zahlen eintippen. Bei den Aufgabenfamilien ist die erste Zahl jeder Aufgabe vorgegeben, damit die Reihenfolge eindeutig ist."],
  ],
};
const ZGH = (x, a, b) => `<span class="zg" role="img" aria-label="${a} ${x} sind da, ${b} kommen dazu"><span>${x.repeat(a)}</span><b>⟵</b><span>${x.repeat(b)}</span></span>`;
const UMB = (x, a, b) => ({ html: ZGH(x, a, b), e: [`[${a}] + [${b}] = [${a + b}]`, `[${a + b}] − [${b}] = [${a}]`], small: true, lab: `${a} + ${b} und Umkehraufgabe` });
const UM = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`, `[${a + b}] − [${b}] = [${a}]`], small: true, lab: `${a} + ${b} und Umkehraufgabe` });
const ZKH = l => `<div class="k1fam" role="img" aria-label="Zahlenkarten ${l.join(", ")}">${l.map(n => `<span class="zk">${n}</span>`).join("")}</div>`;
const FAM = (a, b) => { const c = a + b; return { html: ZKH([a, b, c]), e: [`${a} + [${b}] = [${c}]`, `${b} + [${a}] = [${c}]`, `${c} − [${b}] = [${a}]`, `${c} − [${a}] = [${b}]`], small: true, lab: `Familie ${a}, ${b}, ${c}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Aufgabe und Umkehraufgabe", foot: "Mit Spielzeugautos nachspielen: hinzufahren und wieder wegfahren.",
   tip: { l: ["3 Autos parken. 1 kommt dazu: 3 + 1 = 4.", "Dann fährt es wieder weg: 4 − 1 = 3."], vis: { html: ZGH("🚗", 3, 1) } },
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabe und die Umkehraufgabe.", cols: 2, items: [UMB("🚗", 2, 1), UMB("🐞", 3, 2)] },
    { lv: 1, txt: "Rechne. Schreibe die Umkehraufgabe.", cols: 3, items: [UM(5, 1), UM(5, 1), UM(4, 1)] },
   ], more: "um" },
 /* S. 3 */
 { t: "Aufgabe und Umkehraufgabe", foot: "Was dazukommt, geht wieder weg. Man ist wieder bei der Anfangszahl.",
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabe und die Umkehraufgabe.", cols: 2, items: [UMB("🐟", 3, 1), UMB("🐑", 2, 2), UMB("⭐", 4, 1)] },
    { lv: 1, txt: "Rechne. Schreibe die Umkehraufgabe.", cols: 3, items: [UM(3, 3), UM(4, 1), UM(2, 1)] },
   ], more: "um" },
 /* S. 4 */
 { t: "Aufgabe und Umkehraufgabe", foot: "Plus wird minus: Ergebnis minus zweite Zahl. Oben und unten gehören zusammen.",
   tasks: [
    { lv: 1, txt: "Rechne. Schreibe die Umkehraufgabe.", cols: 3, items: [[2, 1], [3, 2], [1, 4], [4, 2], [2, 3], [1, 1]].map(([a, b]) => UM(a, b)) },
    { lv: 2, txt: "Die Umkehraufgabe hilft.", cols: 2, items: [{ e: ["2 + [2] = 4", "4 − 2 = [2]"], small: true }, { e: ["1 + [3] = 4", "4 − 3 = [1]"], small: true }] },
    { lv: 1, txt: "Rechne. Schreibe die Umkehraufgabe.", cols: 3, items: [[2, 1], [3, 2], [4, 1]].map(([a, b]) => UM(a, b)) },
    { lv: 1, txt: "Rechne. Schreibe die Umkehraufgabe.", cols: 3, items: [[3, 2], [4, 1], [3, 1]].map(([a, b]) => UM(a, b)) },
    { lv: 1, txt: "Rechne. Schreibe die Umkehraufgabe.", cols: 3, items: [[2, 4], [1, 4], [5, 1]].map(([a, b]) => UM(a, b)) },
   ], more: "um" },
 /* S. 5 */
 { t: "Aufgabenfamilien", foot: "Mit drei Zahlenkarten legen. Die größte Zahl steht bei Minus vorne.",
   tip: { l: ["3 Zahlen wohnen in einem Haus:", "2 Plusaufgaben und 2 Minusaufgaben."], vis: { html: ZKH([2, 1, 3]) }, eq: "2 + 1 = 3<br>1 + 2 = 3<br>3 − 1 = 2<br>3 − 2 = 1" },
   tasks: [
    { lv: 1, txt: "Schreibe alle Aufgaben.", cols: 3, items: [FAM(3, 1), FAM(2, 2), FAM(4, 1)] },
    { lv: 1, txt: "Schreibe alle Aufgaben.", cols: 3, items: [FAM(2, 3), FAM(5, 1), FAM(5, 1)] },
   ], more: "fam" },
 /* S. 6 */
 { t: "Aufgabenfamilien", foot: "Bei zwei gleichen Zahlen gibt es nur zwei verschiedene Aufgaben.",
   tasks: [
    { lv: 1, txt: "Schreibe alle Aufgaben.", cols: 3, items: [FAM(1, 2), FAM(3, 2), FAM(1, 5), FAM(2, 4)] },
    { lv: 1, txt: "Schreibe alle Aufgaben.", cols: 3, items: [FAM(4, 1), FAM(1, 4), FAM(2, 3)] },
   ], more: "fam" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne. Schreibe die Umkehraufgabe.", cols: 2, items: [UM(2, 1), UM(3, 2)] },
    { lv: 1, txt: "Schreibe alle Aufgaben.", cols: 1, items: [FAM(3, 2)] },
    { lv: 1, txt: "Schreibe die Aufgabe und die Umkehraufgabe.", cols: 1, items: [UMB("🐟", 2, 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Umkehraufgabe.", "Ich kann Aufgabenfamilien aufschreiben.", "Ich weiß, dass Plus und Minus zusammengehören."] },
   ] },
];
const AB = () => { const a = rnd(1, 5); return [a, rnd(1, 6 - a)]; };
const MORE = {
  um: { cols: 2, n: 2, gen: () => UM(...AB()) },
  fam: { cols: 2, n: 2, gen: () => FAM(...AB()) },
};
