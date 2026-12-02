/* Klasse 1 · Heft 18 F · Vergleichen, gerade und ungerade (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft18F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft18f", nr: "18 F", klasse: 1, version: 1,
  title: "Vergleichen, gerade und ungerade",
  sub: "Zahlen bis 20 vergleichen und ordnen, Ordnungszahlen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Beide Zahlen haben 1 Zehner? Dann schaue auf die Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Zahlen bis 20 noch nicht sicher vergleichen. Volle Eierkartons und volle Streifenreihen zeigen: Die Zehner sind gleich, es entscheiden die Einer. Gerade und ungerade wird über Paare erklärt: Bleibt einer allein?"],
    ["Aufbau", "Vergleichen mit Eierkartons und Zwanzigerstreifen → nur mit Zahlen → Zahlen ordnen (3 und 4 Zahlen) → kleiner als 13 → gerade und ungerade mit Paaren → Wimpelkette: jede zweite Zahl ist gerade → Ordnungszahlen (1., 2., 3. …), auch mit Ziel links."],
    ["Typische Hürden", "Beim Vergleichen werden die Zehner verglichen und für gleich befunden: auf die Einer schauen. · Das Zeichen wird verdreht: Die offene Seite zeigt zur größeren Zahl. · Bei Ordnungszahlen wird von der falschen Seite gezählt: Wer am nächsten am Ziel ist, ist Erster."],
    ["Interaktive Umsetzung", "Vergleichszeichen: das Kästchen antippen, bis das passende Zeichen erscheint. „Kreise ein“ und „Male grau an“: die passenden Zahlen antippen. Gerade oder ungerade: antippen. „Male die Mützen an“ ist als „Tippe das 3. Kind an“ umgesetzt."],
  ],
};
const CMPS = (a, b) => `${a} [${a < b ? "<" : a > b ? ">" : "="}] ${b}`;
const VG = (a, b) => ({ e: [CMPS(a, b)] });
const EIH = n => `<span class="eik sm" role="img" aria-label="Eierkarton mit ${n} Eiern">${Array.from({ length: 10 }, (_, i) => `<span class="eic ${i < n ? "g" : "_"}"><i></i></span>`).join("")}</span>`;
const EI2 = n => `<span class="k1e2">${EIH(10)}${EIH(n - 10)}</span>`;
const VGE = (a, b) => ({ html: `<div class="k1pair">${EI2(a)}${EI2(b)}</div>`, e: [`[${a}] [${a < b ? "<" : a > b ? ">" : "="}] [${b}]`], lab: `${a} und ${b} Eier` });
const ROW = n => `<span class="rbs">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? "b" : ""}"></i>`).join("")}</span>`;
const S20 = n => `<span class="k1s20" role="img" aria-label="Zwanzigerstreifen mit ${n} Plättchen">${ROW(Math.min(n, 10))}${ROW(Math.max(n - 10, 0))}</span>`;
const VGS = (a, b) => ({ html: `<div class="k1pair">${S20(a)}${S20(b)}</div>`, e: [`[${a}] [${a < b ? "<" : a > b ? ">" : "="}] [${b}]`], lab: `Streifen ${a} und ${b}` });
const ORDN = list => { const s = [...list].sort((x, y) => x - y); return { html: `<div class="k1num">${list.join("&nbsp;&nbsp;&nbsp;")}</div>`, e: [s.map(v => `[${v}]`).join(" < ")], lab: `Ordne ${list.join(", ")}` }; };
const KLEIN = (list, g) => ({ bw: BW(list.map(v => ({ html: `<span class="zk">${v}</span>` })), list.map((v, i) => v < g ? i : -1).filter(i => i >= 0)), lab: `Zahlen kleiner als ${g}` });
const GU = (n, seed) => ({ html: EMO("🧱", n, seed, { sm: true }), e: [`[${n}]`], choice: { q: "Die Zahl ist …", opts: ["ungerade", "gerade"], ok: n % 2 ? 0 : 1 }, lab: `${n} Bausteine` });
const GRAU = (from) => ({ bw: BW(Array.from({ length: 10 }, (_, i) => ({ html: `<span class="zk">${from + i}</span>` })), Array.from({ length: 10 }, (_, i) => (from + i) % 2 ? -1 : i).filter(i => i >= 0)), lab: `Gerade Zahlen ${from} bis ${from + 9}` });
const LIST = (l, k) => l.map((v, i) => i < k ? v : `[${v}]`).join(", ");
const KIDS = ["👧", "👦", "👧🏽", "🧒", "👦🏿", "👧🏼", "🧒🏻"];
const KH = (n, ziel) => `<div class="k1kids">${ziel ? "<span>🏁</span>" : ""}${KIDS.slice(0, n).map(k => `<span>${k}</span>`).join("")}</div>`;
const PLATZ = (n, ziel) => ({ html: KH(n, ziel), e: [Array.from({ length: Math.min(n, 4) }, (_, i) => `[${i + 1}].`).join(" "), Array.from({ length: n - 4 }, (_, i) => `[${i + 5}].`).join(" ")].filter(Boolean), lab: ziel ? "Plätze mit Ziel" : "Plätze" });
const TIPP = (k) => ({ bw: BW(KIDS.slice(0, 6).map(x => ({ html: `<span style="font-size:clamp(24px,7vw,36px)">${x}</span>` })), [k - 1]), lab: `Das ${k}. Kind` });

const PAGES = [
 /* S. 2 */
 { t: "Kleiner, größer oder gleich?", foot: "Die vollen Kartons sind gleich. Nur die einzelnen Eier vergleichen.",
   tip: { l: ["Beide haben 1 Zehner.", "Ich schaue auf die Einer."], eq: "13 < 15" },
   tasks: [
    { lv: 1, txt: "<, > oder = ?", cols: 1, items: [[13, 15], [16, 12], [14, 14], [11, 17], [16, 15]].map(([a, b]) => VGE(a, b)) },
   ], more: "vge" },
 /* S. 3 */
 { t: "Kleiner, größer oder gleich?", foot: "Plättchen vergleichen. Zehner gleich: Einer vergleichen.",
   tasks: [
    { lv: 1, txt: "<, > oder = ?", cols: 1, items: [[14, 16], [18, 15], [17, 17], [12, 19]].map(([a, b]) => VGS(a, b)) },
    { lv: 1, txt: "<, > oder = ?", cols: 4, items: [[13, 16], [18, 14], [15, 15], [11, 19], [17, 12], [20, 18], [14, 14], [12, 10]].map(([a, b]) => VG(a, b)) },
   ], more: "vg" },
 /* S. 4 */
 { t: "Zahlen ordnen", foot: "Zahlenkarten legen und ordnen.",
   tasks: [
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORDN([15, 12, 17]), ORDN([19, 11, 14])] },
    { lv: 1, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 2, items: [ORDN([13, 18, 16]), ORDN([20, 10, 15])] },
    { lv: 2, txt: "Ordne. Beginne mit der kleinsten Zahl.", cols: 1, items: [ORDN([14, 11, 17, 12]), ORDN([16, 19, 13, 18])] },
    { lv: 1, txt: "Tippe alle Zahlen an, die kleiner als 13 sind.", cols: 1, items: [KLEIN([13, 8, 16, 11, 19, 10, 15, 12], 13)] },
   ], more: "ord" },
 /* S. 5 */
 { t: "Gerade und ungerade Zahlen", foot: "Mit Bausteinen paarweise legen.",
   tip: { l: ["Immer 2 nebeneinander.", "Bleibt eins allein: ungerade.", "Alle haben Partner: gerade."], eq: "4: gerade<br>3: ungerade" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Zähle. Lege immer 2 nebeneinander. Tippe an.", cols: 2, items: [[2, 1], [3, 2], [6, 3], [5, 4], [8, 5]].map(([n, s]) => GU(n, s)) },
   ], more: "gu" },
 /* S. 6 */
 { t: "Gerade und ungerade Zahlen", foot: "Jede zweite Zahl ist gerade.",
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen der Reihe nach.", cols: 1, items: [{ e: [`Ungerade: ${LIST([1, 3, 5, 7, 9], 3)}`, `Gerade: ${LIST([2, 4, 6, 8, 10], 2)}`], small: true }] },
    { lv: 1, txt: "Schreibe die Zahlen der Reihe nach.", cols: 1, items: [{ e: [`Ungerade: ${LIST([11, 13, 15, 17, 19], 1)}`, `Gerade: ${LIST([12, 14, 16, 18, 20], 1)}`], small: true }] },
    { lv: 1, txt: "Tippe die geraden Zahlen an.", cols: 1, items: [GRAU(1), GRAU(11)] },
   ], more: "gu" },
 /* S. 7 */
 { t: "Ordnungszahlen", foot: "Von links zählen: 1., 2., 3. …",
   tip: { l: ["Das erste Kind ist 1.", "Das zweite Kind ist 2."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Plätze.", cols: 1, items: [PLATZ(6)] },
    { lv: 1, txt: "Tippe das Kind an.", cols: 1, items: [Object.assign(TIPP(3), { html: `<div class="k1txt">Das 3. Kind bekommt eine blaue Mütze.</div>` }), Object.assign(TIPP(5), { html: `<div class="k1txt">Das 5. Kind bekommt eine gelbe Mütze.</div>` })] },
   ], more: "platz" },
 /* S. 8 */
 { t: "Ordnungszahlen", foot: "Wer am nächsten am Ziel ist, ist Erster. Von links zählen.",
   tasks: [
    { lv: 1, txt: "Welcher Platz? Das Ziel ist links.", cols: 1, items: [PLATZ(6, true)] },
    { lv: 1, txt: "Schreibe die Plätze.", cols: 1, items: [PLATZ(7)] },
   ], more: "platz" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "<, > oder = ?", cols: 4, items: [[14, 17], [19, 12], [15, 15], [11, 13]].map(([a, b]) => VG(a, b)) },
    { lv: 1, txt: "Gerade oder ungerade?", cols: 2, items: [GU(6, 7), GU(7, 8)] },
    { lv: 1, txt: "Welcher Platz?", cols: 1, items: [PLATZ(6, true)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Zahlen bis 20 vergleichen.", "Ich erkenne gerade und ungerade Zahlen.", "Ich kenne Ordnungszahlen."] },
   ] },
];
const MORE = {
  vge: { cols: 1, n: 2, gen: () => VGE(rnd(11, 19), rnd(11, 19)) },
  vg: { cols: 4, n: 4, gen: () => VG(rnd(10, 20), rnd(10, 20)) },
  ord: { cols: 2, n: 2, gen: () => { const s = new Set(); while (s.size < 3) s.add(rnd(10, 20)); return ORDN([...s]); } },
  gu: { cols: 2, n: 2, gen: () => GU(rnd(2, 10), rnd(1, 99)) },
  platz: { cols: 1, n: 1, gen: () => TIPP(rnd(1, 6)) },
};
