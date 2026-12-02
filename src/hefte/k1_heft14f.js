/* Klasse 1 · Heft 14 F · Zahlenreihe bis 10 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft14F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft14f", nr: "14 F", klasse: 1, version: 1,
  title: "Zahlenreihe bis 10",
  sub: "Springen, Nachbarzahlen und Vergleichen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Zeige an der Zahlenreihe mit. Das Krokodil frisst die größere Zahl.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die die Zahlenfolge bis 10 noch nicht sicher vorwärts und rückwärts beherrschen. Die Zahlenreihe ist das tragende Bild: zeigen, springen, Nachbarn finden."],
    ["Aufbau", "Lücken in der Zahlenreihe → vorwärts und rückwärts weiterzählen → Zweiersprünge vorwärts und rückwärts (gerade und ungerade) → Wimpelketten mit abnehmender Hilfe → Nachbarzahlen → Türme und Eierkartons vergleichen → Zeichen <, >, =."],
    ["Typische Hürden", "Rückwärts zählen stockt: an der Zahlenreihe mitzeigen. · Bei Zweiersprüngen wird jede Zahl genannt: leise zählen, laut sprechen. · Das Vergleichszeichen wird verdreht: Die offene Seite zeigt zur größeren Zahl."],
    ["Interaktive Umsetzung", "Zahlen eintippen. Vergleichszeichen: das Kästchen antippen, bis das passende Zeichen erscheint. „Wo sind mehr?“: links oder rechts antippen."],
  ],
};
const WIMPEL = (s, lab) => ({ reihe: s.split(" "), lab: lab || "Wimpelkette" });
const LUE = (keep) => WIMPEL(Array.from({ length: 11 }, (_, i) => keep.includes(i) ? String(i) : `[${i}]`).join(" "), "Zahlenreihe bis 10");
const WEI = (start, n, step = 1) => ({ e: [Array.from({ length: n }, (_, i) => { const v = start + i * step; return i < 3 ? v : `[${v}]`; }).join(", ")] });
const SPR = (from, to, step) => { const l = []; for (let v = from; step > 0 ? v <= to : v >= to; v += step) l.push(v); return { e: [l.map((v, i) => i ? `[${v}]` : v).join(" → ")], lab: `Springe von ${from} immer ${Math.abs(step)}` }; };
const FOLGE = (l, k) => ({ e: [l.map((v, i) => i < k ? v : `[${v}]`).join(", ")] });
const NBS = n => ({ reihe: [`[${n - 1}]`, String(n), `[${n + 1}]`], e: [`Vor ${n} kommt [${n - 1}]. Nach ${n} kommt [${n + 1}].`], lab: `Nachbarzahlen von ${n}` });
const CMPS = (a, b) => `${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`;
const VG = (a, b) => ({ e: [CMPS(a, b)] });
const VGT = (a, b) => ({ turm: TURM([a, b]), e: [CMPS(a, b)], lab: `Türme ${a} und ${b}` });
const MEHR = (a, b) => ({ turm: TURM([a, b]), choice: { q: "Wo sind mehr?", opts: ["links", "rechts"], ok: a > b ? 0 : 1 }, lab: `Türme ${a} und ${b}` });
const EIH = n => `<span class="eik sm" role="img" aria-label="Eierkarton mit ${n} Eiern">${Array.from({ length: 10 }, (_, i) => `<span class="eic ${i < n ? "g" : "_"}"><i></i></span>`).join("")}</span>`;
const VGE = (a, b) => ({ html: `<div class="k1pair">${EIH(a)}${EIH(b)}</div>`, e: [`[${a}] [${a < b ? "<" : a > b ? ">" : "="}] [${b}]`], lab: `Eierkartons ${a} und ${b}` });
const REIHE10 = `<div class="k1num" style="font-size:20px;letter-spacing:2px">0 1 2 3 4 5 6 7 8 9 10</div>`;

const PAGES = [
 /* S. 2 */
 { t: "Zahlenreihe bis 10", foot: "Laut zählen und mitzeigen. Vorwärts und rückwärts weiterzählen.",
   tip: { l: ["Die Zahlen stehen der Reihe nach.", "0, 1, 2, 3 …"], vis: { html: REIHE10 } },
   tasks: [
    { lv: 1, txt: "Schreibe die fehlenden Zahlen.", cols: 1, items: [LUE([0, 1, 2, 4, 6, 8, 10]), LUE([0, 1, 3, 5, 9]), LUE([0, 1, 3, 5, 6, 8]), LUE([0])] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [WEI(1, 6), WEI(10, 6, -1), { e: ["4, 5, [6], [7], [8], [9]"] }] },
   ], more: "wei" },
 /* S. 3 */
 { t: "Springen an der Zahlenreihe", foot: "Mit einer Spielfigur springen. Die Zahlen zeigen, wo man landet.",
   tip: { l: ["Ich springe immer 2 weiter.", "Ich lande auf den grauen Feldern."], vis: { html: REIHE10 } },
   tasks: [
    { lv: 1, txt: "Springe immer 2 weiter.", cols: 1, items: [SPR(0, 10, 2), SPR(2, 10, 2), SPR(1, 9, 2)] },
    { lv: 2, txt: "Wie geht es weiter?", cols: 1, items: [FOLGE([0, 2, 4, 6, 8, 10], 3), FOLGE([1, 3, 5, 7, 9], 3)] },
   ], more: "spr" },
 /* S. 4 */
 { t: "Springen an der Zahlenreihe", foot: "Rückwärts springen. Zweierfolgen ohne Zahlenreihe.",
   tasks: [
    { lv: 1, txt: "Springe immer 2 zurück.", cols: 1, items: [SPR(10, 0, -2), SPR(8, 0, -2), SPR(9, 1, -2)] },
    { lv: 2, txt: "Wie geht es weiter?", cols: 1, items: [FOLGE([0, 2, 4, 6, 8, 10], 3), FOLGE([10, 8, 6, 4, 2, 0], 3)] },
   ], more: "spr" },
 /* S. 5 */
 { t: "Zahlenreihe bis 10", foot: "Von oben nach unten werden es weniger Hilfen.",
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen.", cols: 1, items: [WIMPEL("1 [2] 3 [4] 5 [6] 7 [8] [9] [10]"), WIMPEL("1 [2] 3 [4] 5 [6] 7 [8] 9 [10]"), WIMPEL("1 [2] [3] [4] 5 [6] 7 [8] [9] 10"), WIMPEL("10 9 [8] 7 [6] 5 [4] 3 [2] [1]")] },
    { lv: 1, txt: "Schreibe die Zahlen.", cols: 2, items: [WIMPEL("1 2 [3] [4] 5"), WIMPEL("4 5 [6] [7] [8]"), WIMPEL("6 [7] [8] [9] [10]"), WIMPEL("2 3 [4] 5 [6]")] },
   ], more: "wim" },
 /* S. 6 */
 { t: "Nachbarzahlen", foot: "Satzmuster laut sprechen: „Vor … kommt … . Nach … kommt … .“",
   tip: { l: ["Die Nachbarzahlen von 5 sind 4 und 6."], vis: { html: `<div class="k1num">4 5 6</div>` } },
   tasks: [
    { lv: 1, txt: "Schreibe die Nachbarzahlen.", cols: 2, items: [3, 7, 5, 2, 8, 6].map(NBS) },
   ], more: "nb" },
 /* S. 7 */
 { t: "Mehr oder weniger?", foot: "Zuerst Würfel nebeneinanderlegen und vergleichen, dann ankreuzen.",
   tip: { l: ["Wo sind mehr Würfel?", "Ich vergleiche die Türme."], vis: { turm: TURM([3, 7]) } },
   tasks: [
    { lv: 1, txt: "Wo sind mehr? Tippe an.", cols: 2, items: [[6, 3], [4, 8], [9, 5], [1, 7]].map(([a, b]) => MEHR(a, b)) },
    { lv: 1, txt: "Wo sind mehr? Tippe an.", cols: 2, items: [[5, 10], [8, 6], [3, 4], [10, 6]].map(([a, b]) => MEHR(a, b)) },
   ], more: "mehr" },
 /* S. 8 */
 { t: "Kleiner, größer oder gleich?", foot: "Erst Würfel zählen, dann vergleichen. Die offene Seite des Zeichens zeigt zur größeren Zahl.",
   tip: { l: ["Das Krokodil frisst die größere Zahl."], eq: "3 < 5<br>5 > 3" },
   tasks: [
    { lv: 1, txt: "<, > oder = ?", cols: 2, items: [[2, 5], [6, 4], [3, 3], [7, 9]].map(([a, b]) => VGT(a, b)) },
    { lv: 1, txt: "<, > oder = ?", cols: 2, items: [[8, 5], [1, 4], [6, 6], [9, 7]].map(([a, b]) => VGT(a, b)) },
   ], more: "vgt" },
 /* S. 9 */
 { t: "Kleiner, größer oder gleich?", foot: "Eier zählen und vergleichen. Bei Unsicherheit an der Zahlenreihe nachsehen.",
   tasks: [
    { lv: 1, txt: "<, > oder = ?", cols: 1, items: [[6, 8], [9, 5], [4, 4], [3, 7]].map(([a, b]) => VGE(a, b)) },
    { lv: 1, txt: "<, > oder = ?", cols: 4, items: [[2, 5], [7, 3], [4, 4], [9, 10], [6, 1], [8, 8], [0, 3], [5, 2]].map(([a, b]) => VG(a, b)) },
   ], more: "vg" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Springe immer 2 weiter.", cols: 1, items: [SPR(0, 10, 2)] },
    { lv: 1, txt: "Schreibe die Zahlen.", cols: 2, items: [WIMPEL("3 [4] 5 [6] [7]"), WIMPEL("[7] 8 [9]")] },
    { lv: 1, txt: "<, > oder = ?", cols: 2, items: [VGT(5, 8), VGT(6, 3)] },
    { lv: 1, txt: "<, > oder = ?", cols: 4, items: [[4, 7], [9, 6], [5, 5], [2, 8]].map(([a, b]) => VG(a, b)) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann in Zweierschritten springen.", "Ich kenne die Nachbarzahlen.", "Ich kann Zahlen vergleichen."] },
   ] },
];
const MORE = {
  wei: { cols: 1, n: 2, gen: () => rnd(0, 1) ? WEI(rnd(0, 4), 6) : WEI(rnd(6, 10), 6, -1) },
  spr: { cols: 1, n: 2, gen: () => { const s = rnd(0, 1); return rnd(0, 1) ? SPR(s, 8 + s, 2) : SPR(8 + s, s, -2); } },
  wim: { cols: 2, n: 2, gen: () => { const a = rnd(0, 5); return WIMPEL([a, a + 1, a + 2, a + 3, a + 4, a + 5].map((v, i) => i % 2 ? `[${v}]` : v).join(" ")); } },
  nb: { cols: 2, n: 2, gen: () => NBS(rnd(1, 9)) },
  mehr: { cols: 2, n: 2, gen: () => { const a = rnd(1, 10); let b = rnd(1, 10); if (b === a) b = a < 10 ? a + 1 : a - 1; return MEHR(a, b); } },
  vgt: { cols: 2, n: 2, gen: () => VGT(rnd(1, 10), rnd(1, 10)) },
  vg: { cols: 4, n: 4, gen: () => VG(rnd(0, 10), rnd(0, 10)) },
};
