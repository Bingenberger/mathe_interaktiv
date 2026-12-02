/* Klasse 1 · Heft 39 F · Unser Geld – Cent (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft39F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent: CT(Liste) Betrag · WERT Stück · BUEND bündeln · LEGE mit Stückzahl · EURO Euro-Münzen antippen · MEHR/VZ vergleichen */
const HEFT = {
  id: "k1heft39f", nr: "39 F", klasse: 1, version: 1,
  title: "Unser Geld – Cent",
  sub: "Cent-Münzen, Geldbeträge bestimmen, bündeln, legen, Euro und Cent · in kleinen Schritten",
  tool: ["geld"],
  hint: "Tipp: Beginne mit der größten Münze. Achte auf die Aufschrift: Euro oder Cent?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Cent-Münzen noch nicht sicher kennen und mit Euro verwechseln. Der Zahlenraum bleibt bis 10 ct. Rechengeld zum Anfassen ist unverzichtbar."],
    ["Aufbau", "Cent-Münzen kennenlernen (1, 2, 5, 10 ct) → Cent-Beträge bestimmen → Cent bündeln → Cent-Beträge mit vorgegebener Anzahl legen → Euro und Cent unterscheiden → Cent-Beträge vergleichen."],
    ["Typische Hürden", "1 € und 1 ct werden verwechselt: Sie sehen ähnlich aus, aber 1 € ist viel mehr wert. · Jede Münze wird als 1 gezählt: auf die Zahl achten. · Viele Münzen werden für viel Geld gehalten: erst die Beträge zählen."],
    ["Interaktive Umsetzung", "Beträge eintippen, Münzen antippen. Beim Bündeln die Münzen nacheinander antippen. Beim Legen Münzen aus der Leiste antippen; die Anzahl der Stücke ist vorgegeben."],
  ],
};
const SUM = l => l.reduce((a, b) => a + b, 0);
const CTB = (l, ex) => ({ geld: GELD(l), e: [ex ? `${SUM(l)} ct` : `[${SUM(l)}] ct`], ex, lab: `Cent ${SUM(l)}` });
const WERT = v => ({ geld: GELD([v]), e: [`[${v}] ct`], small: true, lab: `Wert ${v} ct` });
const BUEND = (l, g) => ({ geldb: GELDB(l, g), e: [`[${SUM(l) / g}] mal ${g} ct`], lab: `immer ${g} ct` });
const CTS = [10, 5, 2, 1];
const LEGE = (t, n) => ({ html: `<div class="k1txt">Lege <b>${t} ct</b> mit <b>${n}</b> ${n === 1 ? "Münze" : "Münzen"}.</div>`, geld: GELDL(t, CTS, null, n), lab: `Lege ${t} ct mit ${n}` });
const EURO = l => ({ bw: BW(l.map(v => ({ geld: v })), l.map((v, i) => v >= 100 ? i : -1).filter(i => i >= 0)), lab: "Euro-Münzen" });
const NAMES = [["Lena", "Tim"], ["Mia", "Ben"], ["Ela", "Jan"], ["Pia", "Leo"]];
let NI = 0;
const lab = c => c >= 100 ? `${c / 100} €` : `${c} ct`;
const MEHR = (a, b) => { const [n1, n2] = NAMES[NI++ % NAMES.length]; return { multi: [{ cap: `<b>${n1}</b>`, geld: GELD(a) }, { cap: `<b>${n2}</b>`, geld: GELD(b) }], choice: { q: "", opts: [n1, n2], ok: SUM(a) > SUM(b) ? 0 : 1, hint: "Erst beide Beträge zählen." }, small: true, lab: `Mehr ${lab(SUM(a))} ${lab(SUM(b))}` }; };
const VZ = (a, b) => ({ multi: [{ geld: GELD(a) }, { geld: GELD(b) }], e: [`[${SUM(a)}] ct [${SUM(a) > SUM(b) ? ">" : SUM(a) < SUM(b) ? "<" : "="}] [${SUM(b)}] ct`], small: true, lab: `Vergleich ${SUM(a)} ${SUM(b)}` });

const PAGES = [
 /* S. 2 */
 { t: "Unser Geld – Cent", foot: "Cent-Münzen ansehen. Mit der größten Münze beginnen.",
   tip: { l: ["Das sind Cent-Münzen.", "Kurz: ct."], vis: { geld: GELD([1, 2, 5, 10]) } },
   tasks: [
    { lv: 1, txt: "Wie viel ist das wert?", cols: 4, items: [WERT(1), WERT(2), WERT(5), WERT(10)] },
    { lv: 1, txt: "Wie viel ist das wert?", cols: 3, items: [WERT(2), WERT(1), WERT(5)] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([1, 1]), CTB([2, 1]), CTB([2, 2]), CTB([5, 1])] },
    { lv: 2, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([2]), CTB([1, 1]), CTB([2, 1, 1]), CTB([1, 1, 1, 1])] },
   ], more: "wert" },
 /* S. 3 */
 { t: "Geldbeträge bestimmen – Cent", foot: "Rechengeld legen und zählen.",
   tasks: [
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([2, 1, 1]), CTB([5, 1]), CTB([2, 2, 2]), CTB([5, 2])] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([1, 1]), CTB([2, 1]), CTB([2, 1, 1]), CTB([2, 1, 1, 1, 1])] },
    { lv: 2, txt: "Wie viel Geld ist es?", cols: 2, items: [CTB([2, 2]), CTB([2, 2, 1]), CTB([2, 2, 1]), CTB([2])] },
   ], more: "ct" },
 /* S. 4 */
 { t: "Geldbeträge bündeln – Cent", foot: "Mit Rechengeld Häufchen bilden. Andere Bündelungen sind möglich.",
   tip: { l: ["Immer 5 ct:", "Ich kreise ein, was zusammen 5 ct ist."], vis: { geld: GELD([2, 2, 1]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Kreise immer 5 ct ein: Tippe die Münzen an.", cols: 1, items: [BUEND([2, 2, 1, 5, 2, 1, 2], 5)] },
    { lv: 1, mat: true, txt: "Kreise immer 4 ct ein.", cols: 1, items: [BUEND([2, 2, 2, 1, 1], 4)] },
    { lv: 1, mat: true, txt: "Kreise immer 10 ct ein.", cols: 1, items: [BUEND([10, 5, 5], 10)] },
    { lv: 2, mat: true, txt: "Kreise immer 3 ct ein.", cols: 1, items: [BUEND([1, 1, 2, 1, 1, 1, 1, 1], 3)] },
   ], more: "bu" },
 /* S. 5 */
 { t: "Geldbeträge legen – Cent", foot: "Erst legen, dann am Bildschirm. Es gibt oft mehrere Möglichkeiten.",
   tasks: [
    { lv: 1, mat: true, txt: "Lege das Geld: Tippe die Münzen unten an.", cols: 2, items: [LEGE(2, 2), LEGE(3, 2), LEGE(5, 3), LEGE(6, 2)] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(3, 2), LEGE(5, 1)] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(4, 2), LEGE(6, 2)] },
    { lv: 2, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(6, 3), LEGE(7, 2)] },
   ], more: "lege" },
 /* S. 6 */
 { t: "Euro und Cent unterscheiden", foot: "Auf die Aufschrift achten: Euro oder Cent. Ein Euro ist mehr als alle Cent-Beträge bis 10 ct.",
   tip: { l: ["1 € und 1 ct sehen ähnlich aus.", "Aber 1 € ist viel mehr wert!"], vis: { geld: GELD([100, 1]) } },
   tasks: [
    { lv: 1, txt: "Tippe alle Euro-Münzen an.", cols: 1, items: [EURO([100, 2, 200, 5, 1, 100])] },
    { lv: 1, txt: "Wer hat mehr Geld? Tippe an.", cols: 1, items: [MEHR([2, 2, 1, 1, 1], [5, 2, 2])] },
    { lv: 1, txt: "2 € oder 3 ct: Was ist mehr?", cols: 1, items: [{ multi: [{ geld: GELD([200]) }, { geld: GELD([2, 1]) }], choice: { q: "", opts: ["2 €", "3 ct"], ok: 0 }, small: true, lab: "2 € oder 3 ct" }] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([2, 1, 1, 1, 1], [2, 1, 2, 1, 1]), MEHR([2, 1, 1, 1], [5, 1, 2, 1])] },
    { lv: 2, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([1, 1, 1, 2], [1, 2, 1, 1, 2, 1])] },
   ], more: "mehr" },
 /* S. 7 */
 { t: "Geldbeträge vergleichen – Cent", foot: "Beträge bestimmen, dann vergleichen.",
   tasks: [
    { lv: 1, txt: "Wie viel Geld? <, > oder = ?", cols: 1, items: [VZ([2, 1], [2, 2]), VZ([5], [2, 2, 1])] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([2, 1, 1, 2], [2, 2, 2, 1])] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([2, 1, 1, 2], [1, 2, 2, 1, 2])] },
    { lv: 2, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([1, 1, 1, 2, 2, 1, 1, 1], [5, 1, 5])] },
   ], more: "vz" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel ist das wert?", cols: 4, items: [WERT(5), WERT(2), WERT(10), WERT(1)] },
    { lv: 1, txt: "Wie viel Geld ist es?", cols: 3, items: [CTB([2, 1]), CTB([5, 1]), CTB([2, 2])] },
    { lv: 1, txt: "Tippe alle Euro-Münzen an.", cols: 1, items: [EURO([2, 100, 5, 200, 1])] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(3, 2), LEGE(5, 3)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Cent-Münzen.", "Ich kann Cent-Beträge zählen und legen.", "Ich kann Euro und Cent unterscheiden."] },
   ] },
];
const RL = () => { for (;;) { const l = Array.from({ length: rnd(1, 4) }, () => [1, 2, 5][rnd(0, 2)]).sort((a, b) => b - a); if (SUM(l) <= 10) return l; } };
const MORE = {
  wert: { cols: 4, n: 4, gen: () => WERT(CTS[rnd(0, 3)]) },
  ct: { cols: 2, n: 4, gen: () => CTB(RL()) },
  bu: { cols: 1, n: 1, gen: () => { const g = [3, 4, 5][rnd(0, 2)], parts = { 3: [[2, 1], [1, 1, 1]], 4: [[2, 2], [2, 1, 1]], 5: [[5], [2, 2, 1]] }[g]; return BUEND([...parts[rnd(0, 1)], ...parts[rnd(0, 1)]], g); } },
  lege: { cols: 2, n: 2, gen: () => { const l = RL(); return LEGE(SUM(l), l.length); } },
  mehr: { cols: 1, n: 1, gen: () => { let a, b; do { a = RL(); b = RL(); } while (SUM(a) === SUM(b)); return MEHR(a, b); } },
  vz: { cols: 1, n: 2, gen: () => VZ(RL(), RL()) },
};
