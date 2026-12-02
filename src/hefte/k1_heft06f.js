/* Klasse 1 · Heft 6 F · Zahlen zerlegen bis 10 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft06F_Zahlen_zerlegen_bis_10.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   SBOX(l, r) Schüttelbox · RB(rot, blau) Rechenstreifen rot/blau · ZH(n, gegeben) Zahlenhaus */
const HEFT = {
  id: "k1heft06f", nr: "6 F", klasse: 1, version: 1,
  title: "Zahlen zerlegen bis 10",
  sub: "Schüttelbox, Plus-Zeichen, Rechenstreifen, Zahlenhaus · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Erst links zählen, dann rechts. Zusammen sind es immer gleich viele.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Zahlen noch nicht sicher in zwei Teile zerlegen können. Die Schüttelbox zeigt handelnd: Die Gesamtzahl bleibt gleich, nur die Aufteilung ändert sich."],
    ["Aufbau", "Zerlegen mit der Schüttelbox (ablesen, dann selbst malen) → Zerlegung mit Plus schreiben (Bilder, rot/blau) → Zerlegen am Rechenstreifen → alle Zerlegungen im Zahlenhaus (Muster: links 1 mehr, rechts 1 weniger)."],
    ["Typische Hürden", "Beim Schütteln mit einer echten Schachtel werden Plättchen verloren: vorher und nachher zählen. · Die 0 wird als Zerlegung vergessen: „alle liegen rechts“ zeigen. · Im Zahlenhaus wird nicht systematisch vorgegangen: links bei 0 beginnen und immer um 1 erhöhen."],
    ["Interaktive Umsetzung", "Schüttelbox: Anzahl links und rechts eintippen. „Male die Plättchen“: rechts fehlende Plättchen im Streifen antippen und die Zahl schreiben. „Male rot, dann blau“: die vorhandenen Plättchen sind schon da, die fehlenden werden dazugetippt."],
  ],
};
const SDOTS = n => Array(n).fill("<i></i>").join("");
const SBOX = (l, r) => `<span class="k1sbox" role="img" aria-label="Schüttelbox: links ${l}, rechts ${r}"><span>${SDOTS(l)}</span><span>${SDOTS(r)}</span></span>`;
const SB = (l, r) => ({ html: `<div class="k1num">${l + r}</div>${SBOX(l, r)}`, e: [`links [${l}] · rechts [${r}]`], lab: `Schüttelbox ${l + r}` });
const SBM = (l, r) => ({ html: `<div class="k1num">${l + r}</div>${SBOX(l, 0)}`, f: FADD(0, r, 1), e: [`links ${l} · rechts [${r}]`], lab: `Schüttelbox ${l + r}, links ${l}` });
const RB = (a, b) => `<span class="rbs" role="img" aria-label="${a} rot, ${b} blau">${Array.from({ length: 10 }, (_, i) => `<i class="${i < a ? "r" : i < a + b ? "b" : ""}"></i>`).join("")}</span>`;
const PL = (html, a, b) => ({ html, e: [`${a + b} = [${a}] + [${b}]`], lab: `${a + b} = ${a} + ${b}` });
const PLRB = (a, b) => PL(RB(a, b), a, b);
const PLB = (x, a, y, b) => PL(`<span style="font-size:30px">${x.repeat(a)}${y.repeat(b)}</span>`, a, b);
const RSTR = (a, b) => ({ f: FADD(a, b, 1), e: [`${a + b} = ${a} + [${b}]`], lab: `${a + b} = ${a} + ?` });
const FEHLT = (n, a) => ({ e: [`${n} = ${a} + [${n - a}]`] });
const ZH = (n, given) => ({ haus: { top: String(n), cls: "k1h", rows: Array.from({ length: n + 1 }, (_, i) => i < given ? `${i}\u2003\u2003${n - i}` : `[${i}] [${n - i}]`) }, lab: `Zahlenhaus ${n}` });

const PAGES = [
 /* S. 2 */
 { t: "Zerlegen mit der Schüttelbox", foot: "Selbst mit einer Schachtel schütteln. Auch 0 ist möglich.",
   tip: { l: ["Ich schüttle 3 Plättchen.", "1 liegt links, 2 rechts.", "3 ist 1 und 2."], vis: { html: SBOX(1, 2) } },
   tasks: [
    { lv: 1, mat: "hand", txt: "Wie viele liegen links? Wie viele rechts?", cols: 3, items: [[1, 1], [2, 1], [0, 3], [1, 3], [2, 2], [3, 1]].map(([l, r]) => SB(l, r)) },
   ], more: "sb" },
 /* S. 3 */
 { t: "Zerlegen mit der Schüttelbox", foot: "In Zweierpaaren zählen.",
   tasks: [
    { lv: 1, txt: "Wie viele liegen links? Wie viele rechts?", cols: 3, items: [[2, 3], [4, 1], [3, 3], [1, 5], [5, 2], [2, 5]].map(([l, r]) => SB(l, r)) },
    { lv: 1, txt: "Wie viele liegen links? Wie viele rechts?", cols: 3, items: [[1, 5], [5, 1], [1, 3]].map(([l, r]) => SB(l, r)) },
   ], more: "sb" },
 /* S. 4 */
 { t: "Zerlegen mit der Schüttelbox", foot: "Mit Plättchen legen, dann malen.",
   tip: { l: ["4 Plättchen.", "Links liegen 2.", "Male und schreibe."], vis: { html: SBOX(2, 2) } },
   tasks: [
    { lv: 1, mat: "zf", txt: "Wie viele liegen rechts? Male die Plättchen. Schreibe.", cols: 2, items: [[1, 3], [3, 2], [2, 3], [4, 2], [1, 5], [3, 4]].map(([l, r]) => SBM(l, r)) },
   ], more: "sbm" },
 /* S. 5 */
 { t: "Zerlegen und das Plus-Zeichen", foot: "Erst die Äpfel, dann die Birnen zählen.",
   tip: { l: ["2 Äpfel und 1 Birne.", "Ich schreibe: 3 = 2 + 1."], vis: { html: `<span style="font-size:36px">🍎🍎🍐</span>` } },
   tasks: [
    { lv: 1, txt: "Schreibe mit Plus.", cols: 2, items: [[2, 1], [1, 3], [3, 2], [2, 2], [4, 1], [1, 4]].map(([a, b]) => PLB("🍎", a, "🍐", b)) },
    { lv: 1, txt: "Rot und blau. Schreibe mit Plus.", cols: 2, items: [PLRB(4, 1), PLRB(3, 1)] },
    { lv: 1, txt: "Rot und blau. Schreibe mit Plus.", cols: 2, items: [PLRB(4, 1), PLRB(4, 2)] },
   ], more: "rb" },
 /* S. 6 */
 { t: "Zerlegen und das Plus-Zeichen", foot: "Erst die roten, dann die blauen Plättchen zählen.",
   tasks: [
    { lv: 1, txt: "Rot und blau. Schreibe mit Plus.", cols: 2, items: [[2, 2], [3, 1], [1, 4], [4, 2], [5, 1], [3, 4], [2, 5], [6, 2]].map(([a, b]) => PLRB(a, b)) },
    { lv: 1, txt: "Erst die Sterne, dann die Herzen. Schreibe mit Plus.", cols: 2, items: [PLB("⭐", 3, "❤️", 1), PLB("⭐", 2, "❤️", 4)] },
    { lv: 1, txt: "Rot und blau. Schreibe mit Plus.", cols: 2, items: [PLRB(1, 2), PLRB(1, 3)] },
    { lv: 1, txt: "Rot und blau. Schreibe mit Plus.", cols: 2, items: [PLRB(2, 5), PLRB(1, 3)] },
   ], more: "rb" },
 /* S. 7 */
 { t: "Zerlegen am Rechenstreifen", foot: "Plättchen auf den Rechenstreifen legen und umdrehen. Mit Plättchen nachlegen.",
   tip: { l: ["6 Plättchen. 2 sind rot."], vis: { html: RB(2, 4) }, eq: "6 = 2 + 4" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Male dazu. Schreibe.", cols: 2, items: [[2, 4], [1, 4], [2, 5], [3, 5], [5, 4], [5, 5]].map(([a, b]) => RSTR(a, b)) },
    { lv: 1, txt: "Was fehlt?", cols: 2, items: [[5, 2], [6, 1], [7, 5], [8, 4]].map(([n, a]) => FEHLT(n, a)) },
    { lv: 1, txt: "Rot und blau. Schreibe mit Plus.", cols: 2, items: [PLRB(1, 5), PLRB(3, 4)] },
    { lv: 1, txt: "Rot und blau. Schreibe mit Plus.", cols: 2, items: [PLRB(4, 2), PLRB(2, 5)] },
   ], more: "str" },
 /* S. 8 */
 { t: "Aufgabenmuster – Zerlegen", foot: "Links immer 1 mehr, rechts immer 1 weniger.",
   tip: { l: ["Im Zahlenhaus wohnen", "alle Zerlegungen."], vis: { html: `<div class="haus k1h"><div class="roof">3</div>${[0, 1, 2, 3].map(i => `<div class="rw"><div class="line"><span>${i}</span><span>${3 - i}</span></div></div>`).join("")}</div>` } },
   tasks: [
    { lv: 1, txt: "Finde alle Zerlegungen.", cols: 3, items: [ZH(4, 2), ZH(5, 2), ZH(6, 2)] },
    { lv: 1, txt: "Was fehlt?", cols: 3, items: [[5, 1], [4, 2], [5, 0]].map(([n, a]) => FEHLT(n, a)) },
   ], more: "zh" },
 /* S. 9 */
 { t: "Aufgabenmuster – Zerlegen", foot: "Das Muster fortsetzen.",
   tasks: [
    { lv: 2, txt: "Finde alle Zerlegungen.", cols: 3, items: [ZH(7, 2), ZH(8, 2), ZH(10, 2)] },
    { lv: 1, txt: "Was fehlt?", cols: 3, items: [[7, 0], [5, 1], [6, 2]].map(([n, a]) => FEHLT(n, a)) },
    { lv: 1, txt: "Was fehlt?", cols: 3, items: [[5, 4], [7, 4], [4, 4]].map(([n, a]) => FEHLT(n, a)) },
   ], more: "zh" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele liegen links? Wie viele rechts?", cols: 3, items: [SB(3, 1), SB(2, 4), SB(4, 3)] },
    { lv: 1, txt: "Schreibe mit Plus.", cols: 2, items: [PLRB(3, 2), PLRB(4, 4)] },
    { lv: 1, txt: "Zerlege.", cols: 1, items: [ZH(4, 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Zahlen mit der Schüttelbox zerlegen.", "Ich kann Zerlegungen mit Plus schreiben.", "Ich finde Zerlegungen im Zahlenhaus."] },
   ] },
];
const ZERL = (lo, hi) => { const n = rnd(lo, hi), a = rnd(0, n); return [a, n - a]; };
const MORE = {
  sb: { cols: 3, n: 3, gen: () => SB(...ZERL(2, 7)) },
  sbm: { cols: 2, n: 2, gen: () => { const n = rnd(3, 8), l = rnd(1, n - 1); return SBM(l, n - l); } },
  rb: { cols: 2, n: 2, gen: () => { const n = rnd(3, 10), a = rnd(1, n - 1); return PLRB(a, n - a); } },
  str: { cols: 2, n: 2, gen: () => { const n = rnd(4, 10), a = rnd(1, n - 1); return rnd(0, 1) ? RSTR(a, n - a) : FEHLT(n, a); } },
  zh: { cols: 3, n: 3, gen: () => { const n = rnd(3, 10); return FEHLT(n, rnd(0, n)); } },
};
