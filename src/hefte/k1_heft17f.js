/* Klasse 1 · Heft 17 F · Zahlenreihe bis 20 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft17F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft17f", nr: "17 F", klasse: 1, version: 1,
  title: "Zahlenreihe bis 20",
  sub: "Nachbarzahlen, Vorgänger, Nachfolger und Zählen in Schritten · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Unter der 3 steht die 13. Unten steht vorne immer eine 1.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die die Zahlenfolge über 10 hinaus noch nicht sicher sprechen und schreiben. Zwei Wimpelketten untereinander (1–10 und 11–20) zeigen die Analogie: Unter der 3 steht die 13."],
    ["Aufbau", "Wimpelketten 1–10 und 11–20 mit abnehmender Hilfe → fehlende Nachbarzahl → Vorgänger und Nachfolger bis 10, dann bis 20 → Zweierschritte vorwärts und rückwärts an der Zahlenreihe → Zweierfolgen ohne Zahlenreihe."],
    ["Typische Hürden", "Zahlen über 10 werden verdreht geschrieben (31 statt 13): Die 1 vorne steht für den Zehner. · Vorgänger und Nachfolger werden verwechselt: „Vor … kommt …“ laut sprechen. · Der Nachfolger von 20 wird nicht gewusst: Die Reihe geht weiter mit 21."],
    ["Interaktive Umsetzung", "Zahlen eintippen. Zweierschritte: Die Landezahlen werden der Reihe nach eingetragen."],
  ],
};
const WIMPEL = (s, lab) => ({ reihe: s.split(" "), lab: lab || "Wimpelkette" });
const KET = (from, to, keep) => WIMPEL(Array.from({ length: to - from + 1 }, (_, i) => from + i).map(v => keep.includes(v) ? String(v) : `[${v}]`).join(" "));
const VN = n => ({ reihe: [`[${n - 1}]`, String(n), `[${n + 1}]`], lab: `Vorgänger und Nachfolger von ${n}` });
const VNT = n => ({ e: [`Vorgänger [${n - 1}] · Zahl ${n} · Nachfolger [${n + 1}]`], small: true, lab: `Vorgänger und Nachfolger von ${n}` });
const FEHLT = (from, miss) => ({ e: [Array.from({ length: 9 }, (_, i) => from + i).map(v => v === miss ? `[${v}]` : v).join(" ")], small: true, lab: "Was fehlt?" });
const REIHE20 = `<div class="k1r20">${Array.from({ length: 21 }, (_, i) => `<span>${i}</span>`).join("")}</div>`;
const SPR = (from, to, step, k = 3) => { const l = []; for (let v = from; step > 0 ? v <= to : v >= to; v += step) l.push(v); return { html: REIHE20, e: [l.map((v, i) => i < k ? v : `[${v}]`).join(", ")], lab: `Springe von ${from} immer ${Math.abs(step)}` }; };
const FOLGE = (l, k = 3) => ({ e: [l.map((v, i) => i < k ? v : `[${v}]`).join(", ")] });

const PAGES = [
 /* S. 2 */
 { t: "Zahlenreihe bis 20", foot: "Die obere Kette hilft: unter der 3 steht die 13. Weiterzählen.",
   tip: { l: ["Oben 1 bis 10, unten 11 bis 20.", "Unten steht vorne eine 1."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen.", cols: 1, items: [KET(1, 10, [1, 2, 3, 4, 7, 8, 9, 10]), KET(11, 20, [11, 12, 13, 14, 17, 18, 19, 20])] },
    { lv: 1, txt: "Schreibe die Zahlen.", cols: 1, items: [KET(1, 10, [1, 3, 5, 7, 9]), KET(11, 20, [11, 13, 15, 17, 19])] },
    { lv: 1, txt: "Zähle weiter.", cols: 2, items: [KET(11, 15, [11, 12]), KET(15, 19, [15, 16])] },
   ], more: "kette" },
 /* S. 3 */
 { t: "Zahlenreihe bis 20", foot: "Die Hilfen werden weniger. Eine Nachbarzahl fehlt.",
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen.", cols: 1, items: [KET(11, 20, [11, 14, 17, 20]), KET(11, 20, [11, 15]), KET(5, 14, [5, 9])] },
    { lv: 1, txt: "Was fehlt?", cols: 1, items: [FEHLT(11, 15), FEHLT(10, 14), FEHLT(12, 17)] },
   ], more: "kette" },
 /* S. 4 */
 { t: "Vorgänger und Nachfolger", foot: "Satzmuster sprechen: „Vor … kommt … . Nach … kommt … .“",
   tip: { l: ["Vor 8 kommt 7: der Vorgänger.", "Nach 8 kommt 9: der Nachfolger."], vis: { html: `<div class="k1num">7 8 9</div>` } },
   tasks: [
    { lv: 1, txt: "Schreibe Vorgänger und Nachfolger.", cols: 2, items: [4, 7, 2, 9].map(VN) },
    { lv: 1, txt: "Vorgänger – Zahl – Nachfolger", cols: 2, items: [5, 6, 3, 2, 8, 9].map(VNT) },
   ], more: "vn10" },
 /* S. 5 */
 { t: "Vorgänger und Nachfolger", foot: "Mit der Wimpelkette prüfen. Der Nachfolger von 20 ist 21.",
   tasks: [
    { lv: 1, txt: "Schreibe Vorgänger und Nachfolger.", cols: 2, items: [12, 15, 17, 19].map(VN) },
    { lv: 1, txt: "Vorgänger – Zahl – Nachfolger", cols: 2, items: [14, 13, 11, 18, 16, 20].map(VNT) },
   ], more: "vn20" },
 /* S. 6 */
 { t: "Zählen in Schritten", foot: "An der Zahlenreihe springen und die Landezahlen schreiben. Bei Aufgabe 2 erst ab der 10.",
   tip: { l: ["Ich springe immer 2 weiter.", "Die Zahlenreihe hilft."] },
   tasks: [
    { lv: 1, txt: "Springe immer 2 weiter.", cols: 1, items: [SPR(0, 20, 2, 4), SPR(10, 20, 2), SPR(1, 19, 2, 4)] },
    { lv: 2, txt: "Wie geht es weiter?", cols: 1, items: [FOLGE([0, 2, 4, 6, 8, 10, 12]), FOLGE([1, 3, 5, 7, 9, 11, 13])] },
   ], more: "spr" },
 /* S. 7 */
 { t: "Zählen in Schritten", foot: "Rückwärts springen. Dann ohne Zahlenreihe.",
   tasks: [
    { lv: 1, txt: "Springe immer 2 zurück.", cols: 1, items: [SPR(20, 0, -2), SPR(19, 1, -2), SPR(10, 0, -2)] },
    { lv: 2, txt: "Wie geht es weiter?", cols: 1, items: [FOLGE([10, 12, 14, 16, 18, 20]), FOLGE([20, 18, 16, 14, 12, 10])] },
   ], more: "spr" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Schreibe die Zahlen.", cols: 1, items: [KET(11, 20, [11, 12, 13, 14, 17, 18, 19, 20])] },
    { lv: 1, txt: "Vorgänger und Nachfolger", cols: 2, items: [VN(13), VN(18)] },
    { lv: 1, txt: "Springe immer 2 weiter.", cols: 1, items: [SPR(0, 20, 2, 4)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Zahlen bis 20.", "Ich kenne Vorgänger und Nachfolger.", "Ich kann in Zweierschritten zählen."] },
   ] },
];
const MORE = {
  kette: { cols: 1, n: 2, gen: () => { const a = rnd(5, 15); return KET(a, a + 5, [a, a + 2, a + 4]); } },
  vn10: { cols: 2, n: 2, gen: () => VN(rnd(1, 9)) },
  vn20: { cols: 2, n: 2, gen: () => VN(rnd(11, 19)) },
  spr: { cols: 1, n: 2, gen: () => { const s = rnd(0, 1); return rnd(0, 1) ? SPR(s + 2 * rnd(0, 3), 18 + s, 2) : SPR(18 + s, s + 2 * rnd(0, 3), -2); } },
};
