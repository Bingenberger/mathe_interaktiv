/* Klasse 1 · Heft 37 F · Geldbeträge legen und vergleichen – Euro (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft37F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Geldwerte in Cent: LEGE(Betrag, Stückzahl) GELDL mit genauer Anzahl · MEHR(Liste1, Liste2) wer hat mehr · VZ Beträge mit <, >, = */
const HEFT = {
  id: "k1heft37f", nr: "37 F", klasse: 1, version: 1,
  title: "Geldbeträge legen und vergleichen – Euro",
  sub: "Geld legen und malen, auf verschiedene Arten bezahlen, Beträge vergleichen · in kleinen Schritten",
  tool: ["geld"],
  hint: "Tipp: Zähle beide Beträge. Viele Münzen heißt nicht viel Geld!",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Geldbeträge bis 10 € noch nicht sicher legen und vergleichen. Erst mit Rechengeld legen, dann auf dem Bildschirm. Beim Vergleichen werden zuerst beide Beträge bestimmt."],
    ["Aufbau", "Beträge bis 6 € mit vorgegebener Anzahl Münzen legen → Beträge bis 10 € legen → auf zwei verschiedene Arten bezahlen → Beträge vergleichen (wo ist mehr?) → Beträge mit <, > und = vergleichen."],
    ["Typische Hürden", "Die Anzahl der Münzen wird mit dem Betrag verwechselt: Viele Münzen heißt nicht viel Geld. · Beim Legen wird zu viel genommen: nach jeder Münze den Zwischenstand sagen. · Die Zeichen < und > werden verwechselt: Das Maul frisst die größere Zahl."],
    ["Interaktive Umsetzung", "Münzen und Scheine aus der Leiste antippen, bis der Betrag stimmt; die Anzahl der Stücke ist vorgegeben. Antippen nimmt ein Stück wieder weg. Beim Vergleichen den Namen antippen, Zeichen eintippen."],
  ],
};
const ERL = [1000, 500, 200, 100];
const eur = c => `${c / 100} €`;
const LEGE = (t, n) => ({ html: `<div class="k1txt">Lege <b>${eur(t)}</b> mit <b>${n}</b> ${n === 1 ? "Stück" : "Stücken"}.</div>`, geld: GELDL(t, ERL, null, n), lab: `Lege ${eur(t)} mit ${n}` });
const LEGF = t => ({ html: `<div class="k1txt">Lege <b>${eur(t)}</b>.</div>`, geld: GELDL(t, ERL, 6), lab: `Lege ${eur(t)}` });
const SUM = l => l.reduce((a, b) => a + b, 0);
const NAMES = [["Lena", "Tim"], ["Mia", "Ben"], ["Ela", "Jan"], ["Pia", "Leo"]];
let NI = 0;
const MEHR = (a, b) => { const [n1, n2] = NAMES[NI++ % NAMES.length]; return { multi: [{ cap: `<b>${n1}</b>`, geld: GELD(a) }, { cap: `<b>${n2}</b>`, geld: GELD(b) }], choice: { q: "", opts: [n1, n2], ok: SUM(a) > SUM(b) ? 0 : 1, hint: "Erst beide Beträge zählen." }, small: true, lab: `Mehr ${eur(SUM(a))} ${eur(SUM(b))}` }; };
const VZ = (a, b) => ({ multi: [{ geld: GELD(a) }, { geld: GELD(b) }], e: [`[${SUM(a) / 100}] € [${SUM(a) > SUM(b) ? ">" : SUM(a) < SUM(b) ? "<" : "="}] [${SUM(b) / 100}] €`], small: true, lab: `Vergleich ${SUM(a)} ${SUM(b)}` });

const PAGES = [
 /* S. 2 */
 { t: "Geldbeträge legen und malen – bis 6 Euro", foot: "Erst mit Rechengeld legen, dann am Bildschirm.",
   tip: { l: ["3 € lege ich so: eine 2-Euro-Münze", "und eine 1-Euro-Münze."], vis: { geld: GELD([200, 100]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Lege das Geld: Tippe die Münzen unten an.", cols: 2, items: [LEGE(200, 2), LEGE(400, 2), LEGE(300, 2), LEGE(500, 3)] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(400, 2), LEGE(400, 3)] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(500, 1), LEGE(500, 3)] },
   ], more: "lege" },
 /* S. 3 */
 { t: "Geldbeträge legen und malen – bis 10 Euro", foot: "Mit Rechengeld legen. Mit möglichst wenigen Münzen; es gibt oft mehrere Möglichkeiten.",
   tasks: [
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(600, 2), LEGE(700, 2), LEGE(800, 3), LEGE(1000, 1)] },
    { lv: 1, mat: true, txt: "Lege das Geld mit möglichst wenigen Münzen.", cols: 2, items: [LEGE(300, 2), LEGE(500, 1)] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(300, 3), LEGE(600, 3)] },
    { lv: 2, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(400, 2), LEGE(600, 2)] },
   ], more: "lege" },
 /* S. 4 */
 { t: "Geldbeträge legen – auf verschiedene Arten", foot: "Offene Aufgabe: Es gibt mehrere Möglichkeiten.",
   tip: { l: ["Ich bezahle 4 € so: 2 € und 2 €.", "Du bezahlst: 2 €, 1 € und 1 €."], vis: { geld: GELD([200, 200]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Bezahle auf zwei verschiedene Arten.", cols: 2, items: [LEGE(300, 2), LEGE(300, 3)] },
    { lv: 2, mat: true, txt: "Bezahle 5 € auf drei verschiedene Arten.", cols: 3, items: [LEGE(500, 1), LEGE(500, 3), LEGE(500, 4)] },
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGF(900), LEGF(600)] },
   ], more: "lege" },
 /* S. 5 */
 { t: "Geldbeträge vergleichen – Euro", foot: "Erst beide Beträge bestimmen, dann vergleichen. Viele Münzen heißt nicht viel Geld.",
   tip: { l: ["Wo ist mehr Geld?", "Ich zähle beide Beträge."] },
   tasks: [
    { lv: 1, txt: "Wer hat mehr Geld? Tippe an.", cols: 1, items: [MEHR([200, 200, 100], [100, 100, 100]), MEHR([200, 100, 100], [500])] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([100, 100, 100, 200], [200, 200, 200, 100])] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([200, 100, 100], [100, 100, 100])] },
    { lv: 2, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([100, 100, 100, 100, 100, 100], [100, 100, 100, 100, 100, 100, 100])] },
   ], more: "mehr" },
 /* S. 6 */
 { t: "Geldbeträge vergleichen – Euro", foot: "Beträge aufschreiben, dann vergleichen.",
   tasks: [
    { lv: 1, txt: "Wie viel Geld? <, > oder = ?", cols: 1, items: [VZ([200, 100], [200, 200]), VZ([500], [200, 200, 100]), VZ([200, 200], [100, 100])] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([200, 500, 100], [200, 100, 200, 200, 100])] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([200, 100, 100, 200, 200], [100, 100, 200, 100, 100, 100, 100])] },
   ], more: "vz" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, mat: true, txt: "Lege das Geld.", cols: 2, items: [LEGE(300, 2), LEGE(500, 3)] },
    { lv: 1, txt: "Wer hat mehr Geld?", cols: 1, items: [MEHR([200, 200, 100, 100, 100], [500, 200, 200])] },
    { lv: 1, txt: "Wie viel Geld? <, > oder = ?", cols: 1, items: [VZ([200, 200], [100, 100, 100])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Geld legen.", "Ich kann auf verschiedene Arten bezahlen.", "Ich kann Geldbeträge vergleichen."] },
   ] },
];
const RL = () => Array.from({ length: rnd(1, 4) }, () => [100, 200, 500][rnd(0, 2)]).sort((a, b) => b - a);
const MORE = {
  lege: { cols: 2, n: 2, gen: () => { const l = RL(); return LEGE(SUM(l), l.length); } },
  mehr: { cols: 1, n: 1, gen: () => { let a, b; do { a = RL(); b = RL(); } while (SUM(a) === SUM(b)); return MEHR(a, b); } },
  vz: { cols: 1, n: 2, gen: () => VZ(RL(), RL()) },
};
