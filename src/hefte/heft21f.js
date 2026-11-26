/* Heft 21 F · Verteilen und Aufteilen (Förderheft, lila Eule)
   Quelle: Mathe2_Heft21F_Verteilen_und_Aufteilen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   VERT = gerecht verteilen (Teller mit ＋) · AUFT = immer k einkreisen (BND mit Gruppengröße) */
const HEFT = {
  id: "heft21f", nr: "21 F", version: 1,
  title: "Verteilen und Aufteilen",
  sub: "Gerecht verteilen und immer gleich viele einpacken · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Lege mit Plättchen. Verteile reihum: einer für jeden Teller.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Verteilen auf 2 Teller (einer für dich, einer für mich) → auf 3 Teller reihum → gemischte Verteilaufgaben → Aufteilen in 2er → Aufteilen in andere Gruppen → Unterscheidung beider Vorstellungen."],
    ["Material", "Alle Aufgaben zuerst mit echten Dingen und Tellern oder Tüten handeln lassen. Erst danach am Bildschirm. Das Heft hält fest, was die Kinder getan haben."],
    ["Typische Hürden", "Beim Verteilen bleiben Teller ungleich: reihum verteilen und am Ende nachzählen. · Beim Aufteilen wird die Gruppengröße als Ergebnis notiert: fragen „Wie viele Tüten?“. · Unterscheidung aufteilen/verteilen ist schwer: an Handlungen festmachen, nicht an Fachwörtern."],
    ["Interaktive Umsetzung", "Verteilen: mit ＋ unter jedem Teller einen Keks auflegen (reihum). Aufteilen: Dinge nacheinander antippen; sind es genug für eine Tüte, wird automatisch eingekreist."],
  ],
};
const KEKS = "🍪", APFEL = "🍎", BREZEL = "🥨", EI = "🥚", STERN = "⭐";
const NAME = { [KEKS]: "Kekse", [APFEL]: "Äpfel", [BREZEL]: "Brezeln", [EI]: "Eier", [STERN]: "Sterne" };
let SEED = 2100;
const VERT = (n, t, it = KEKS, ex) => ({ html: `<span style="font-size:18px">${n} ${NAME[it]} · Verteile gerecht auf ${t} Teller.</span>`, grp: GRPL("teller", it, Array(t).fill(n / t)), e: [`[${n / t}] ${NAME[it]} auf jeden Teller.`], ex, lab: `${n} auf ${t} Teller` });
const AUFT = (n, k, it = BREZEL, ex) => ({ html: `<span style="font-size:18px">${n} ${NAME[it]} · Immer ${k} in eine Tüte.</span>`, bnd: BND(n, SEED++, k, it), e: [`[${n / k}] Tüten`], ex, lab: `${n}, immer ${k}` });
const KIND = (t, n, w) => ({ e: [`${t} Kinder teilen sich ${n} ${w}. Jedes Kind bekommt [${n / t}].`], small: true });
const AUFVER = (txt, auf) => ({ e: [txt], choice: { q: "", opts: ["aufteilen", "verteilen"], ok: auf ? 0 : 1, hint: "Weißt du, wie viele Teller? Dann verteilst du. Weißt du, wie viele in eine Tüte? Dann teilst du auf." }, small: true });

const PAGES = [
 /* S. 2 */
 { t: "Gerecht verteilen", foot: "Mit echten Keksen oder Plättchen reihum verteilen.",
   tip: { l: ["Einer für dich, einer für mich."], vis: { grp: GRP("teller", KEKS, [3, 3]) }, r: ["Jeder bekommt 3. Das ist gerecht."] },
   tasks: [
    { lv: 1, mat: true, txt: "Verteile gerecht auf 2 Teller: Tippe ＋ immer abwechselnd.", cols: 2, items: [6, 4, 8, 10].map(n => VERT(n, 2)) },
    { lv: 1, txt: "Verteile gerecht.", cols: 2, items: [2, 12].map(n => VERT(n, 2)) },
    { lv: 1, txt: "Lege mit Plättchen. Wie viele?", cols: 1, items: [KIND(2, 4, "Murmeln")] },
   ], more: "vert" },
 /* S. 3 */
 { t: "Auf 3 Teller verteilen", foot: "Mit echten Keksen oder Plättchen reihum verteilen.",
   tip: { l: ["Ich lege auf jeden Teller einen.", "Dann wieder von vorn."], vis: { grp: GRP("teller", KEKS, [2, 2, 2]) } },
   tasks: [
    { lv: 1, txt: "Verteile gerecht auf 3 Teller.", cols: 2, items: [6, 9, 3, 12].map(n => VERT(n, 3)) },
    { lv: 1, txt: "Lege mit Plättchen. Wie viele?", cols: 1, items: [KIND(3, 9, "Bonbons")] },
   ], more: "vert" },
 /* S. 4 */
 { t: "Verteilen üben",
   tasks: [
    { lv: 1, txt: "Verteile gerecht.", cols: 2, items: [VERT(8, 4), VERT(10, 5), VERT(12, 2, APFEL), VERT(12, 4, APFEL)] },
    { lv: 1, txt: "Lege mit Plättchen. Wie viele bekommt jedes Kind?", cols: 1, items: [KIND(2, 6, "Murmeln"), KIND(3, 6, "Murmeln"), KIND(5, 10, "Bonbons")] },
    { lv: 2, txt: "Lege mit Plättchen. Wie viele?", cols: 1, items: [KIND(2, 8, "Murmeln"), KIND(5, 10, "Äpfel")] },
   ], more: "vert" },
 /* S. 5 */
 { t: "Aufteilen in 2er", foot: "Erst umfahren, dann Ergebnis schreiben.",
   tip: { l: ["Immer 2 in eine Tüte.", "Ich kreise immer 2 ein."], vis: { bnd: BND(8, 2050, 2, BREZEL) }, r: ["Es sind 4 Tüten."] },
   tasks: [
    { lv: 1, txt: "Kreise immer 2 ein: Tippe 2 Brezeln nacheinander an. Wie viele Tüten?", cols: 1, items: [8, 6, 10, 4].map(n => AUFT(n, 2)) },
    { lv: 1, txt: "Kreise ein. Wie viele Tüten?", cols: 1, items: [AUFT(12, 2, APFEL), AUFT(2, 2, APFEL)] },
   ], more: "auft" },
 /* S. 6 */
 { t: "Aufteilen", foot: "Erst umfahren, dann Ergebnis schreiben.",
   tasks: [
    { lv: 1, txt: "Kreise ein. Wie viele Tüten?", cols: 1, items: [AUFT(9, 3, APFEL), AUFT(12, 3, APFEL), AUFT(10, 5, EI), AUFT(15, 5, EI), AUFT(8, 4, STERN), AUFT(20, 10, STERN)] },
    { lv: 2, txt: "Kreise ein. Wie viele Tüten?", cols: 1, items: [AUFT(6, 3, KEKS), AUFT(15, 3, KEKS)] },
   ], more: "auft" },
 /* S. 7 */
 { t: "Aufteilen oder verteilen?",
   tip: { l: ["Verteilen: Ich weiß, wie viele Teller."], r: ["Aufteilen: Ich weiß, wie viele in eine Tüte."] },
   tasks: [
    { lv: 2, txt: "Aufteilen oder verteilen? Tippe an.", cols: 2, items: [AUFVER("8 Kekse gerecht auf 2 Teller.", 0), AUFVER("8 Kekse, immer 2 in eine Tüte.", 1), AUFVER("6 Äpfel, immer 3 in eine Tüte.", 1), AUFVER("6 Äpfel gerecht für 2 Kinder.", 0)] },
    { lv: 1, txt: "Lege und rechne.", cols: 1, items: [VERT(6, 2), AUFT(6, 2, KEKS)] },
    { lv: 2, txt: "Aufteilen oder verteilen? Tippe an.", cols: 2, items: [AUFVER("4 Kinder, immer 2 an einen Tisch.", 1), AUFVER("4 Äpfel gerecht für 2 Kinder.", 0)] },
    { lv: 2, txt: "Aufteilen oder verteilen? Tippe an.", cols: 2, items: [AUFVER("10 Eier gerecht in 2 Körbe.", 0), AUFVER("10 Eier, immer 5 in einen Karton.", 1)] },
   ], more: "av" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [VERT(6, 3), AUFT(8, 2, APFEL)] },
    { lv: 1, txt: "", cols: 1, items: [AUFVER("10 Kekse gerecht auf 2 Teller.", 0)] },
    { lv: 1, txt: "Verteile gerecht.", cols: 1, items: [VERT(6, 2)] },
    { lv: 1, txt: "Lege mit Plättchen. Wie viele?", cols: 1, items: [{ e: ["8 Kekse, immer 4 in eine Tüte. Tüten: [2]"], small: true }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich verteile gerecht.", "Ich packe immer gleich viele ein.", "Ich weiß, ob ich aufteile oder verteile."] },
   ] },
];

const MORE = {
  vert: { cols: 2, n: 2, gen: () => { const t = rnd(2, 4), k = rnd(1, 4); return VERT(t * k, t, pick([KEKS, APFEL])); } },
  auft: { cols: 1, n: 1, gen: () => { const k = pick([2, 3, 5]), t = rnd(2, 4); return AUFT(k * t, k, pick([BREZEL, APFEL, EI])); } },
  av: { cols: 2, n: 4, gen: () => { const k = rnd(2, 5), t = rnd(2, 4); return Math.random() < .5 ? AUFVER(`${k * t} Kekse gerecht auf ${t} Teller.`, 0) : AUFVER(`${k * t} Kekse, immer ${k} in eine Tüte.`, 1); } },
};
