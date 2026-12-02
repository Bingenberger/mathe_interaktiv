/* Klasse 1 · Heft 5 F · Zahlenreihe und Vergleichen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft05F_Zahlenreihe_und_Vergleichen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Wimpelkette: reihe · Vergleichen: [<] [>] [=] zum Antippen · Türme: TURM([a, b]) */
const HEFT = {
  id: "k1heft05f", nr: "5 F", klasse: 1, version: 1,
  title: "Zahlenreihe und Vergleichen",
  sub: "Zahlen ordnen, kleiner – größer – gleich, Ordnungszahlen · in kleinen Schritten",
  tool: ["zf", "ze"],
  hint: "Tipp: Laut zählen und mit dem Finger mitzeigen. Die Spitze zeigt immer zur kleineren Zahl.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die die Zahlenreihe bis 10 noch nicht sicher vorwärts und rückwärts aufsagen und Anzahlen noch nicht sicher vergleichen. Die Wimpelketten machen die Reihenfolge sichtbar, Türme machen „mehr“ und „weniger“ greifbar."],
    ["Aufbau", "Zahlenreihe bis 5 und bis 10 (vorwärts, rückwärts) → Nachbarzahlen → Zahlenreihe von 0 bis 10 → kleiner, größer, gleich mit Türmen, Bildern und Streifen → Ordnen → Ordnungszahlen."],
    ["Typische Hürden", "Rückwärts wird eine Zahl übersprungen: mit dem Finger an der Wimpelkette mitzeigen. · Die Zeichen < und > werden verwechselt: Die Spitze zeigt zur kleineren Zahl, das offene Maul zur größeren. · Ordnungszahl und Anzahl werden vermischt: immer von links zählen."],
    ["Interaktive Umsetzung", "Fehlende Zahlen in die Wimpel tippen. Vergleichszeichen: das Kästchen antippen, bis das richtige Zeichen erscheint. Ordnungszahlen: das passende Bild antippen."],
  ],
};
const WIMPEL = (s, lab) => ({ reihe: s.split(" "), lab: lab || "Wimpelkette" });
const NB = n => WIMPEL(`[${n - 1}] ${n} [${n + 1}]`, `Nachbarzahlen von ${n}`);
const CMPS = (a, b) => `${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`;
const VG = (a, b) => ({ e: [CMPS(a, b)] });
const VGT = (a, b) => ({ turm: TURM([a, b]), e: [CMPS(a, b)], lab: `Türme ${a} und ${b}` });
const VGB = (it, a, b, s) => ({ html: `<div class="k1pair">${EMO(it, a, s, { sm: true })}${EMO(it, b, s + 1, { sm: true })}</div>`, e: [`[${a}] [${a < b ? "<" : a > b ? ">" : "="}] [${b}]`], lab: `${a} und ${b} ${it}` });
const VGS = (a, b) => ({ multi: [{ f: FS(a, 1) }, { f: FS(b, 1) }], e: [CMPS(a, b)], lab: `Streifen ${a} und ${b}` });
const ORDH = (list) => { const s = [...list].sort((x, y) => x - y); return { html: `<div class="k1num">${list.join("&nbsp;&nbsp;&nbsp;")}</div>`, e: [`[${s[0]}] < [${s[1]}] < [${s[2]}]`], lab: `Ordne ${list.join(", ")}` }; };
const REIHE = (dinge, ok, lab) => ({ bw: BW(dinge.map(d => ({ html: `<span style="font-size:clamp(22px,6vw,36px)">${d}</span>` })), ok), lab });

const PAGES = [
 /* S. 2 */
 { t: "Zahlenreihe bis 5", foot: "Laut zählen und mit dem Finger mitzeigen.",
   tip: { l: ["Die Zahlen hängen", "der Reihe nach."], vis: { html: `<div class="k1num">1 2 3 4 5</div>` } },
   tasks: [
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("1 2 [3] 4 [5]"), WIMPEL("1 [2] 3 [4] 5"), WIMPEL("1 [2] [3] [4] [5]")] },
    { lv: 1, txt: "Rückwärts! Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("5 [4] 3 [2] 1"), WIMPEL("5 [4] [3] [2] [1]")] },
   ], more: "reihe5" },
 /* S. 3 */
 { t: "Zahlenreihe bis 10", foot: "Von Zeile zu Zeile fehlen mehr Zahlen. Rückwärts bei 10 beginnen.",
   tasks: [
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("1 2 3 4 [5] 6 7 8 [9] 10"), WIMPEL("1 2 3 [4] 5 [6] 7 [8] 9 [10]"), WIMPEL("1 [2] 3 4 5 [6] 7 [8] 9 10"), WIMPEL("1 [2] 3 [4] 5 [6] 7 [8] 9 [10]")] },
    { lv: 1, txt: "Rückwärts! Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("10 [9] 8 [7] 6 [5] 4 [3] 2 1")] },
    { lv: 2, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("1 [2] 3 [4] [5] 6 [7] [8] 9 [10]")] },
    { lv: 2, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("10 9 [8] [7] [6] 5 [4] 3 [2] 1")] },
   ], more: "reihe10" },
 /* S. 4 */
 { t: "Zahlenreihe – Nachbarzahlen", foot: "An der Zahlenreihe zeigen: eins davor, eins danach.",
   tip: { l: ["Die Nachbarzahlen der 3", "sind 2 und 4."], vis: { html: `<div class="k1num">2 <u>3</u> 4</div>` } },
   tasks: [
    { lv: 1, txt: "Schreibe die Nachbarzahlen.", cols: 3, items: [2, 4, 3, 5, 7, 6].map(NB) },
    { lv: 1, txt: "Welche Zahl kommt?", cols: 2, items: ["Nach 2 kommt [3].", "Nach 5 kommt [6].", "Vor 4 kommt [3].", "Vor 8 kommt [7]."].map(t => ({ e: [t] })) },
    { lv: 1, txt: "Schreibe die Nachbarzahlen.", cols: 3, items: [3, 4, 2].map(NB) },
    { lv: 1, txt: "Schreibe die Nachbarzahlen.", cols: 3, items: [3, 4, 2].map(NB) },
    { lv: 2, txt: "Schreibe die Nachbarzahlen.", cols: 3, items: [2, 4, 1].map(NB) },
   ], more: "nb" },
 /* S. 5 */
 { t: "Zahlenreihe von 0 bis 10", foot: "Die 0 steht am Anfang. Die 5 und die 10 helfen.",
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen von 0 bis 10.", cols: 1, items: [WIMPEL("0 1 2 3 [4] 5 6 7 [8] 9 10", "0 bis 10"), WIMPEL("0 1 [2] 3 [4] 5 [6] 7 [8] 9 [10]", "0 bis 10"), WIMPEL("0 [1] 2 [3] 4 [5] 6 [7] 8 [9] 10", "0 bis 10")] },
    { lv: 1, txt: "Zähle weiter.", cols: 1, items: [WIMPEL("1 [2] [3] [4] [5]", "ab 1"), WIMPEL("4 [5] [6] [7] [8]", "ab 4"), WIMPEL("6 [7] [8] [9] [10]", "ab 6")] },
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("1 [2] [3] [4] 5 6 7 [8] [9] 10")] },
    { lv: 2, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("10 [9] 8 7 [6] 5 4 [3] [2] 1")] },
    { lv: 2, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("10 9 [8] 7 [6] 5 4 [3] [2] 1")] },
   ], more: "reihe10" },
 /* S. 6 */
 { t: "Kleiner, größer oder gleich?", foot: "Die Spitze zeigt immer zur kleineren Zahl. Türme mit Steckwürfeln bauen.",
   tip: { l: ["< kleiner als", "> größer als", "= gleich"], eq: "2 < 4 &nbsp;&nbsp; 5 > 3" },
   tasks: [
    { lv: 1, txt: "<, > oder = ? Tippe das Zeichen an.", cols: 2, items: [VGT(1, 3), VGT(4, 2), VGT(3, 3), VGT(5, 1)] },
    { lv: 1, txt: "<, > oder = ?", cols: 2, items: [VGT(6, 8), VGT(9, 4), VGT(7, 7), VGT(2, 10)] },
    { lv: 2, txt: "<, > oder = ?", cols: 3, items: [VG(1, 0), VG(1, 1), VG(6, 0)] },
   ], more: "vg" },
 /* S. 7 */
 { t: "Kleiner, größer oder gleich?", foot: "Erst zählen und schreiben, dann vergleichen. Welche Reihe ist länger?",
   tasks: [
    { lv: 1, txt: "Wie viele? <, > oder = ?", cols: 2, items: [VGB("🍎", 2, 4, 1), VGB("⭐", 5, 3, 3), VGB("🐟", 3, 3, 5), VGB("🌸", 6, 4, 7)] },
    { lv: 1, txt: "<, > oder = ?", cols: 1, items: [VGS(3, 6), VGS(7, 4)] },
    { lv: 1, txt: "<, > oder = ?", cols: 3, items: [VG(0, 2), VG(3, 5), VG(4, 6)] },
    { lv: 1, txt: "<, > oder = ?", cols: 3, items: [VG(1, 0), VG(1, 4), VG(4, 1)] },
    { lv: 1, txt: "<, > oder = ?", cols: 3, items: [VGT(3, 5), VGT(5, 2), VGT(4, 6)] },
   ], more: "vg" },
 /* S. 8 */
 { t: "Kleiner, größer oder gleich?", foot: "Mit der Zahlenreihe kontrollieren. Die kleinste Zahl zuerst.",
   tasks: [
    { lv: 1, txt: "<, > oder = ?", cols: 2, items: [VG(2, 5), VG(4, 1), VG(3, 3), VG(6, 8), VG(9, 7), VG(5, 5)] },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORDH([3, 1, 2]), ORDH([5, 2, 4]), ORDH([8, 6, 7]), ORDH([10, 9, 6])] },
    { lv: 1, txt: "<, > oder = ?", cols: 3, items: [VG(2, 3), VG(2, 2), VG(1, 3)] },
    { lv: 1, txt: "<, > oder = ?", cols: 3, items: [VG(1, 6), VG(4, 4), VG(5, 6)] },
    { lv: 2, txt: "<, > oder = ?", cols: 3, items: [VG(5, 0), VG(0, 3), VG(1, 2)] },
   ], more: "ord" },
 /* S. 9 */
 { t: "Ordnungszahlen", foot: "Immer von links zählen.",
   tip: { l: ["Wer ist der Erste?", "Ich zähle von links."], vis: { html: `<span style="font-size:40px">👧👦👧</span>` } },
   tasks: [
    { lv: 1, txt: "Schreibe 1., 2., 3. … unter die Kinder.", cols: 1, items: [{ html: `<div class="k1kids">${["👧", "👦", "👧", "👦", "👧"].map(k => `<span>${k}</span>`).join("")}</div>`, e: ["[1]. [2]. [3]. [4]. [5]."], lab: "Kinder nummerieren" }] },
    { lv: 1, txt: "Tippe das 2. Kind an.", cols: 1, items: [REIHE(["👧", "👦", "👧", "👦", "👧"], 1, "Das 2. Kind")] },
    { lv: 1, txt: "Tippe den 3. Fisch an.", cols: 1, items: [REIHE(Array(5).fill("🐟"), 2, "Der 3. Fisch")] },
    { lv: 1, txt: "Tippe das 4. Auto an.", cols: 1, items: [REIHE(Array(5).fill("🚗"), 3, "Das 4. Auto")] },
    { lv: 1, txt: "Der Wievielte ist es?", cols: 1, items: [{ html: `<span style="font-size:36px">🍎🍐🍎🍎</span>`, e: ["Die Birne ist die [2]."] }, { html: `<span style="font-size:36px">🐱🐱🐞🐱</span>`, e: ["Der Käfer ist der [3]."] }] },
   ], more: "ordz" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("1 2 [3] 4 5 [6] 7 [8] 9 [10]")] },
    { lv: 1, txt: "Schreibe die Nachbarzahlen.", cols: 2, items: [NB(3), NB(7)] },
    { lv: 1, txt: "<, > oder = ?", cols: 3, items: [VG(2, 6), VG(8, 5), VG(4, 4)] },
    { lv: 1, txt: "Tippe den 3. Ball an.", cols: 1, items: [REIHE(Array(5).fill("⚽"), 2, "Der 3. Ball")] },
    { lv: 1, txt: "<, > oder = ?", cols: 2, items: [VGT(2, 5), VGT(6, 4)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Zahlenreihe bis 10.", "Ich kann vergleichen.", "Ich kenne Ordnungszahlen."] },
   ] },
];
const LUECK = (arr, k) => { const idx = new Set(); while (idx.size < k) idx.add(rnd(1, arr.length - 1)); return arr.map((x, i) => idx.has(i) ? `[${x}]` : x).join(" "); };
const MORE = {
  reihe5: { cols: 1, n: 2, gen: () => { const a = [1, 2, 3, 4, 5]; return WIMPEL(LUECK(rnd(0, 1) ? a : a.reverse(), 2)); } },
  reihe10: { cols: 1, n: 2, gen: () => { const a = [...Array(10)].map((_, i) => i + 1); return WIMPEL(LUECK(rnd(0, 1) ? a : a.reverse(), 4)); } },
  nb: { cols: 3, n: 3, gen: () => NB(rnd(1, 9)) },
  vg: { cols: 3, n: 3, gen: () => { const a = rnd(0, 10), b = rnd(0, 2) ? rnd(0, 10) : a; return rnd(0, 1) && a > 0 && b > 0 ? VGT(a, b) : VG(a, b); } },
  ord: { cols: 2, n: 2, gen: () => { const s = new Set(); while (s.size < 3) s.add(rnd(0, 10)); return ORDH([...s]); } },
  ordz: { cols: 1, n: 2, gen: () => { const d = ["🐟", "🚗", "⚽", "⭐"][rnd(0, 3)], k = rnd(1, 5); return { ...REIHE(Array(5).fill(d), k - 1, `Das ${k}.`), html: `<div class="k1num">${k}.</div>` }; } },
};
