/* Klasse 1 · Heft 29 F · Körper und Bauen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft29F_Koerper_und_Bauen_A.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Körperbilder als SVG-Text (KSV), Würfeltürme mit TURM, Gebäude mit BAU2, Körper antippen mit BW(["kugel", …]). */
const HEFT = {
  id: "k1heft29f", nr: "29 F", klasse: 1, version: 1,
  title: "Körper und Bauen",
  sub: "Kugel, Würfel, Quader, Bauen und zählen, Winkelsteine · in kleinen Schritten",
  tool: ["koe", "wb"],
  hint: "Tipp: Ein Würfel hat lauter gleich große Quadrate. Eine Kugel kann rollen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Kugel, Würfel und Quader noch nicht sicher unterscheiden und Würfel in Gebäuden nicht vollständig zählen. Körpermodelle zum Anfassen und Steckwürfel zum Nachbauen sind unverzichtbar."],
    ["Aufbau", "Körper benennen und in der Umgebung finden → sortieren (rollen, gleich große Flächen) → Körper in Bauwerken zählen → Würfeltürme und Gebäude zählen → passendes Gebäude finden → Formen mit Winkelsteinen auslegen."],
    ["Typische Hürden", "Würfel und Quader werden verwechselt: Flächen mit Papier vergleichen. · Verdeckte Würfel werden nicht mitgezählt: nachbauen und abbauen. · Beim Auslegen werden Winkelsteine überlappend gelegt: Winkelsteine aus Papier ausschneiden."],
    ["Interaktive Umsetzung", "Körper und Gebäude antippen, Anzahlen eintippen. Gebäude bauen (Partneraufgabe) und Winkelsteine legen geschieht mit echtem Material; eingetragen wird die Anzahl."],
  ],
};
const KSV = (n, s = 52) => { const P = (d, f) => `<path d="${d}" fill="${f}" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/>`;
  const body = n === "kugel" ? `<circle cx="40" cy="42" r="26" fill="#ef9a9a" stroke="#333" stroke-width="1.5"/><ellipse cx="40" cy="42" rx="26" ry="8" fill="none" stroke="#c66" stroke-width="1"/><circle cx="31" cy="32" r="6" fill="#fff" opacity=".5"/>`
    : n === "wuerfel" ? P("M14 28 L48 28 L48 66 L14 66 Z", "#7fb6e6") + P("M14 28 L28 14 L62 14 L48 28 Z", "#a9d0f2") + P("M48 28 L62 14 L62 52 L48 66 Z", "#4f8fc4")
    : P("M6 38 L54 38 L54 62 L6 62 Z", "#9ccc65") + P("M6 38 L20 26 L68 26 L54 38 Z", "#c5e1a5") + P("M54 38 L68 26 L68 50 L54 62 Z", "#7cb342");
  return `<svg viewBox="0 0 80 80" width="${s}" height="${s}" role="img" aria-label="${{ kugel: "Kugel", wuerfel: "Würfel", quader: "Quader" }[n]}">${body}</svg>`; };
const NAMEN = ["Kugel", "Würfel", "Quader"];
const WELCH = (emo, ok) => ({ html: `<div class="k1ref" style="font-size:38px">${emo}</div>`, choice: { q: "Welcher Körper ist das?", opts: NAMEN, ok }, lab: `${emo}: ${NAMEN[ok]}` });
const SORT = (list, want) => ({ bw: BW(list, list.map((x, i) => x === want ? i : -1).filter(i => i >= 0)), lab: `alle ${want}` });
const SORTEN = (l) => { const c = k => l.filter(x => x === k).length; return { html: `<div class="k1bau">${l.map(n => KSV(n, 44)).join("")}</div>`, e: [`Kugeln: [${c("kugel")}]`, `Würfel: [${c("wuerfel")}]`, `Quader: [${c("quader")}]`], small: true, lab: "Körper zählen" }; };
const TW = hs => ({ turm: TURM(hs), e: [`[${hs.reduce((a, b) => a + b, 0)}] Würfel`], lab: `Türme ${hs.join(", ")}` });
const GB = rows => ({ bau2: BAU2(rows), e: [`[${rows.flat().reduce((a, b) => a + b, 0)}] Würfel`], lab: `Gebäude ${rows.map(r => r.join("")).join("/")}` });
const PASSG = (n, opts, ok) => ({ html: `<div class="k1txt"><b>${n} Würfel</b></div>`, bw: BW(opts.map(hs => ({ turm: hs })), [ok]), lab: `Gebäude mit ${n} Würfeln` });
const WINK = (cells, w, h, n) => ({ html: `<svg viewBox="0 0 ${w * 24 + 4} ${h * 24 + 4}" width="${w * 30}" height="${h * 30}" role="img" aria-label="Form aus ${cells.length} Quadraten">${cells.map(([x, y]) => `<rect x="${2 + x * 24}" y="${2 + y * 24}" width="24" height="24" fill="#f4b6b6" stroke="#333" stroke-width="1.5"/>`).join("")}</svg>`, e: [`[${n}] Winkelsteine`], lab: `Form aus ${cells.length} Quadraten` });
const RCELLS = (w, h) => Array.from({ length: w * h }, (_, i) => [i % w, Math.floor(i / w)]);

const PAGES = [
 /* S. 2 */
 { t: "Körper", foot: "Körpermodelle fühlen und benennen. Ein Buch hat die Form eines Quaders, ein Spielwürfel die Form eines Würfels.",
   tip: { l: ["Das sind Kugel, Würfel und Quader."], vis: { html: `<div class="k1bau">${KSV("kugel")}${KSV("wuerfel")}${KSV("quader")}</div>` } },
   tasks: [
    { lv: 1, txt: "Lies die Namen. Suche die Körper in der Klasse. Tippe die Kugel an.", cols: 1, items: [{ bw: BW(["kugel", "wuerfel", "quader"], [0]), lab: "Kugel" }] },
    { lv: 1, txt: "Welcher Körper ist das?", cols: 2, items: [WELCH("⚽", 0), WELCH("🎲", 1), WELCH("📦", 2), WELCH("🌍", 0)] },
   ], more: "welch" },
 /* S. 3 */
 { t: "Körper", foot: "Genau hinschauen: Würfel und Quader unterscheiden. Ausprobieren. Flächen mit Papier vergleichen.",
   tasks: [
    { lv: 1, txt: "Tippe alle Kugeln an.", cols: 1, items: [SORT(["wuerfel", "kugel", "quader", "kugel", "wuerfel", "kugel"], "kugel")] },
    { lv: 1, txt: "Tippe alle Würfel an.", cols: 1, items: [SORT(["quader", "wuerfel", "quader", "kugel", "wuerfel"], "wuerfel")] },
    { lv: 1, txt: "Tippe alle Quader an.", cols: 1, items: [SORT(["kugel", "quader", "wuerfel", "quader", "kugel"], "quader")] },
    { lv: 1, txt: "Welcher Körper kann rollen?", cols: 1, items: [SORT(["kugel", "wuerfel", "quader"], "kugel")] },
    { lv: 2, txt: "Alle Flächen sind gleich groß. Welcher Körper ist das?", cols: 1, items: [SORT(["kugel", "wuerfel", "quader"], "wuerfel")] },
   ], more: "sort" },
 /* S. 4 */
 { t: "Bauen und zählen", foot: "Nachbauen mit Bausteinen. Für jede Sorte die Anzahl eintragen, auch 0.",
   tip: { l: ["Aus Körpern kann man bauen.", "Ich zähle die Körper."] },
   tasks: [
    { lv: 1, txt: "Wie viele Körper von jeder Sorte?", cols: 2, items: [SORTEN(["kugel", "wuerfel", "quader"]), SORTEN(["kugel", "quader", "wuerfel", "wuerfel", "quader"])] },
    { lv: 1, txt: "Wie viele Würfel?", cols: 3, items: [GB([[2, 2]]), TW([1]), TW([2])] },
   ], more: "tw" },
 /* S. 5 */
 { t: "Bauen und zählen – Würfeltürme", foot: "Mit Steckwürfeln nachbauen und zählen.",
   tip: { l: ["Ich zähle alle Würfel."] },
   tasks: [
    { lv: 1, txt: "Wie viele Würfel?", cols: 3, items: [TW([1]), TW([1, 1]), TW([2]), TW([1, 1, 1]), GB([[2, 1]]), TW([3])] },
    { lv: 1, txt: "Wie viele Würfel?", cols: 3, items: [TW([1]), TW([1, 1, 2]), GB([[2, 1]])] },
    { lv: 2, txt: "Wie viele Würfel?", cols: 3, items: [GB([[1, 1, 2]]), GB([[2, 2]]), TW([1, 1])] },
   ], more: "tw" },
 /* S. 6 */
 { t: "Bauen und zählen – Würfeltürme", foot: "Erst zählen, dann antippen. Bauen mit echten Würfeln.",
   tasks: [
    { lv: 1, txt: "Tippe das passende Gebäude an.", cols: 1, items: [PASSG(2, [[2], [1, 1, 1]], 0), PASSG(3, [[2, 2], [2, 1]], 1), PASSG(4, [[2, 2], [3]], 0)] },
    { lv: 2, txt: "Baue ein Gebäude aus 4 Würfeln. Dein Partner zählt nach. Wie viele Würfel hast du verbaut?", cols: 1, items: [{ e: ["[4] Würfel"] }] },
    { lv: 1, txt: "Wie viele Würfel?", cols: 3, items: [TW([1]), TW([1]), GB([[2, 1]])] },
   ], more: "tw" },
 /* S. 7 */
 { t: "Winkelsteine", foot: "Winkelsteine aus Papier ausschneiden und auflegen. Andere Auslegungen sind möglich.",
   tip: { l: ["Ein Winkelstein besteht", "aus 3 Quadraten."], vis: { html: WINK([[0, 0], [0, 1], [1, 1]], 2, 2, 1).html } },
   tasks: [
    { lv: 1, txt: "Lege mit Winkelsteinen aus. Wie viele brauchst du?", cols: 2, items: [WINK([[0, 0], [0, 1], [1, 1]], 2, 2, 1), WINK(RCELLS(3, 2), 3, 2, 2)] },
    { lv: 1, txt: "Lege mit Winkelsteinen aus. Wie viele brauchst du?", cols: 2, items: [WINK(RCELLS(3, 2), 3, 2, 2), WINK(RCELLS(2, 3), 2, 3, 2)] },
    { lv: 2, txt: "Lege mit Winkelsteinen aus. Wie viele brauchst du?", cols: 2, items: [WINK(RCELLS(3, 2), 3, 2, 2), WINK(RCELLS(2, 3), 2, 3, 2)] },
   ] },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welcher Körper ist das?", cols: 3, items: [WELCH("⚽", 0), WELCH("📦", 2), WELCH("🎲", 1)] },
    { lv: 1, txt: "Wie viele Würfel?", cols: 2, items: [TW([1, 1]), TW([2])] },
    { lv: 1, txt: "Wie viele Körper von jeder Sorte?", cols: 1, items: [SORTEN(["kugel", "quader", "wuerfel"])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Kugel, Würfel und Quader.", "Ich kann Würfel in Gebäuden zählen.", "Ich kann mit Winkelsteinen auslegen."] },
   ] },
];
const DINGE = [["⚽", 0], ["🏀", 0], ["🎲", 1], ["🧊", 1], ["📦", 2], ["🧱", 2], ["📕", 2]];
const KS = ["kugel", "wuerfel", "quader"];
const MORE = {
  welch: { cols: 2, n: 2, gen: () => WELCH(...DINGE[rnd(0, DINGE.length - 1)]) },
  sort: { cols: 1, n: 1, gen: () => { const l = Array.from({ length: 5 }, () => KS[rnd(0, 2)]), w = l[rnd(0, 4)]; return SORT(l, w); } },
  tw: { cols: 3, n: 3, gen: () => rnd(0, 1) ? TW(Array.from({ length: rnd(1, 3) }, () => rnd(1, 3))) : GB([Array.from({ length: rnd(2, 3) }, () => rnd(1, 2))]) },
};
