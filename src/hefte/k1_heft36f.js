/* Klasse 1 · Heft 36 F · Unser Geld – Euro (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft36F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent: EU(Liste) Betrag bestimmen · WERT einzelnes Stück · SCHEINE Scheine antippen · BUEND GELDB bündeln */
const HEFT = {
  id: "k1heft36f", nr: "36 F", klasse: 1, version: 1,
  title: "Unser Geld – Euro",
  sub: "Münzen und Scheine, Geldbeträge bestimmen und bündeln · in kleinen Schritten",
  tool: ["geld"],
  hint: "Tipp: Beginne mit dem Schein. Zähle dann die Münzen weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Münzen und Scheine noch nicht sicher unterscheiden und Geldbeträge noch Stück für Stück abzählen. Rechengeld zum Anfassen ist unverzichtbar. Der Zahlenraum bleibt bis 10 €."],
    ["Aufbau", "Münzen und Scheine kennenlernen (1 €, 2 €, 5 €, 10 €) → Beträge bis 6 € bestimmen → Beträge bis 10 € bestimmen (mit dem Schein beginnen) → Geld zu gleichen Beträgen bündeln."],
    ["Typische Hürden", "Jedes Stück wird als 1 € gezählt: auf die Zahl auf der Münze achten. · Bei 2-€-Münzen wird nicht in Zweierschritten gezählt: 2, 4, 6 laut sprechen. · Beim Bündeln bleibt ein Rest: erst den größten Wert nehmen, dann auffüllen."],
    ["Interaktive Umsetzung", "Beträge eintippen. Scheine antippen. Beim Bündeln die Münzen nacheinander antippen, bis der Betrag erreicht ist; dann beginnt eine neue Gruppe. Das Material „Geld“ hilft beim Legen."],
  ],
};
const EU = (l, ex) => { const s = l.reduce((a, b) => a + b, 0) / 100; return { geld: GELD(l), e: [ex ? `${s} €` : `[${s}] €`], ex, lab: `Euro ${s}` }; };
const WERT = v => ({ geld: GELD([v]), e: [`[${v / 100}] €`], small: true, lab: `Wert ${v / 100} €` });
const SCHEINE = l => ({ bw: BW(l.map(v => ({ geld: v })), l.map((v, i) => v >= 500 ? i : -1).filter(i => i >= 0)), lab: "Scheine" });
const BUEND = (l, g) => ({ geldb: GELDB(l, g), e: [`[${l.reduce((a, b) => a + b, 0) / g}] mal ${g / 100} €`], lab: `immer ${g / 100} €` });

const PAGES = [
 /* S. 2 */
 { t: "Unser Geld – Euro", foot: "Rechengeld anschauen und befühlen. Münzen sind rund, Scheine sind aus Papier.",
   tip: { l: ["Das ist unser Geld:", "Münzen und Scheine."], vis: { geld: GELD([100, 200, 500, 1000]) } },
   tasks: [
    { lv: 1, txt: "Wie viel ist das wert?", cols: 4, items: [WERT(100), WERT(200), WERT(500), WERT(1000)] },
    { lv: 1, txt: "Wie viel ist das wert?", cols: 3, items: [WERT(200), WERT(100), WERT(500)] },
    { lv: 1, txt: "Tippe alle Scheine an.", cols: 1, items: [SCHEINE([100, 500, 200, 1000, 100, 500, 200])] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([500, 100]), EU([500, 100]), EU([200, 100]), EU([200, 100, 100])] },
   ], more: "wert" },
 /* S. 3 */
 { t: "Geldbeträge bestimmen – bis 6 Euro", foot: "Rechengeld legen. Bei den 2-Euro-Münzen in Zweierschritten zählen.",
   tip: { l: ["Ich zähle: 2 €, 3 €, 4 €.", "Das sind 4 €."], vis: { geld: GELD([200, 100, 100]) } },
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([100, 100]), EU([200]), EU([100, 100, 100]), EU([200, 100]), EU([200, 200]), EU([100, 100, 100, 100])] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([200, 100]), EU([200, 100, 100]), EU([200, 200, 100, 100]), EU([200, 200, 100])] },
   ], more: "b6" },
 /* S. 4 */
 { t: "Geldbeträge bestimmen – bis 10 Euro", foot: "Mit dem Schein beginnen und weiterzählen.",
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([500, 100]), EU([500, 200]), EU([200, 200, 200, 100]), EU([500, 100, 100]), EU([500, 200, 100]), EU([1000])] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [EU([500, 100]), EU([200, 100, 100]), EU([200, 100, 100]), EU([100, 100, 100])] },
   ], more: "b10" },
 /* S. 5 */
 { t: "Geldbeträge bündeln – bis 6 Euro", foot: "Mit Rechengeld legen und Häufchen bilden. Andere Bündelungen sind möglich.",
   tip: { l: ["Immer 3 €:", "Ich kreise ein, was zusammen 3 € ist."], vis: { geld: GELD([200, 100]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Kreise immer 3 € ein: Tippe die Münzen an.", cols: 1, items: [BUEND([100, 100, 100, 200, 100], 300)] },
    { lv: 1, mat: true, txt: "Kreise immer 5 € ein.", cols: 1, items: [BUEND([200, 200, 100, 500], 500)] },
    { lv: 1, mat: true, txt: "Kreise immer 6 € ein.", cols: 1, items: [BUEND([500, 100, 200, 200, 200], 600)] },
    { lv: 2, mat: true, txt: "Kreise immer 4 € ein.", cols: 1, items: [BUEND([200, 200, 200, 200, 200, 200], 400)] },
   ], more: "bu" },
 /* S. 6 */
 { t: "Geldbeträge bündeln – bis 10 Euro", foot: "Erst den Schein, dann die Münzen dazu. Andere Bündelungen sind möglich.",
   tasks: [
    { lv: 1, mat: true, txt: "Kreise immer 7 € ein.", cols: 1, items: [BUEND([500, 200, 200, 200, 200, 100], 700)] },
    { lv: 1, mat: true, txt: "Kreise immer 10 € ein.", cols: 1, items: [BUEND([1000, 500, 500], 1000)] },
    { lv: 1, mat: true, txt: "Kreise immer 8 € ein.", cols: 1, items: [BUEND([500, 200, 100, 200, 200, 200, 200], 800)] },
    { lv: 2, mat: true, txt: "Kreise immer 3 € ein.", cols: 1, items: [BUEND([100, 100, 100, 200, 100, 200, 100, 100], 300)] },
   ], more: "bu" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel ist das wert?", cols: 4, items: [WERT(500), WERT(200), WERT(1000), WERT(100)] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 3, items: [EU([200, 100]), EU([200, 200]), EU([500, 100])] },
    { lv: 1, mat: true, txt: "Kreise immer 4 € ein.", cols: 1, items: [BUEND([200, 100, 100, 200, 200], 400)] },
    { lv: 1, txt: "Tippe alle Scheine an.", cols: 1, items: [SCHEINE([200, 1000, 100, 500, 200])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Münzen und Scheine.", "Ich kann Geld zählen.", "Ich kann Geld bündeln."] },
   ] },
];
const MZ = [100, 200, 500, 1000];
const pickG = (max, k) => { for (;;) { const l = Array.from({ length: rnd(2, k) }, () => MZ[rnd(0, 2)]).sort((a, b) => b - a); if (l.reduce((a, b) => a + b, 0) <= max) return l; } };
const MORE = {
  wert: { cols: 4, n: 4, gen: () => WERT(MZ[rnd(0, 3)]) },
  b6: { cols: 2, n: 4, gen: () => EU(pickG(600, 4).filter(v => v < 500).concat([100])) },
  b10: { cols: 2, n: 4, gen: () => EU(pickG(1000, 4)) },
  bu: { cols: 1, n: 1, gen: () => { const g = [300, 400, 500][rnd(0, 2)], parts = { 300: [[200, 100], [100, 100, 100]], 400: [[200, 200], [200, 100, 100]], 500: [[500], [200, 200, 100]] }[g]; return BUEND([...parts[rnd(0, 1)], ...parts[rnd(0, 1)]], g); } },
};
