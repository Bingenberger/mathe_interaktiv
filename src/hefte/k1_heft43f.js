/* Klasse 1 · Heft 43 F · Uhrzeiten (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft43F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   AB(h) volle Stunde ablesen · STELL(h) Zeiger einstellen (UHRL beide) · ZU(h, andere) Uhrzeit zuordnen · H24 zwei Uhrzeiten */
const HEFT = {
  id: "k1heft43f", nr: "43 F", klasse: 1, version: 1,
  title: "Uhrzeiten",
  sub: "Das Ziffernblatt, volle Stunden ablesen und einzeichnen, 24 Stunden · in kleinen Schritten",
  tool: ["uhr"],
  hint: "Tipp: Schau auf den kleinen Zeiger. Er zeigt die Stunde. Der große Zeiger steht bei vollen Stunden auf der 12.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die die Uhr noch nicht lesen können. Es bleibt bei vollen Stunden. Eine Lernuhr zum Drehen ist unverzichtbar. Zuerst werden nur 3, 6, 9 und 12 Uhr geübt."],
    ["Aufbau", "Ziffernblatt kennenlernen → kleiner und großer Zeiger → volle Stunden 3, 6, 9, 12 ablesen → alle vollen Stunden ablesen → Zeiger einstellen → Uhr und Uhrzeit zuordnen → Nachmittag: 13 bis 24 Uhr."],
    ["Typische Hürden", "Kleiner und großer Zeiger werden verwechselt: den kleinen Zeiger rot markieren. · Der kleine Zeiger wird nicht genau auf die Zahl gestellt: bei vollen Stunden zeigt er genau auf eine Zahl. · Nach 12 Uhr wird wieder bei 1 begonnen: mit 12 weiterzählen (13, 14 …)."],
    ["Interaktive Umsetzung", "Uhrzeiten eintippen. Beim Einstellen erst den Zeiger wählen, dann die Zahl am Ziffernblatt antippen. Bei Zuordnungen die passende Uhrzeit antippen. Das Material „Lernuhr“ hilft."],
  ],
};
const AB = h => ({ uhr: UHR(h, 0), e: [`[${h}] Uhr`], small: true, lab: `${h} Uhr ablesen` });
const STELL = h => ({ html: `<div class="k1txt"><b>${h} Uhr</b></div>`, uhr: UHRL(h, 0, "beide"), lab: `${h} Uhr einstellen` });
const ZU = (h, o) => { const opts = [h, ...o].sort((a, b) => a - b); return { uhr: UHR(h, 0), choice: { q: "", opts: opts.map(x => `${x} Uhr`), ok: opts.indexOf(h) }, small: true, lab: `${h} Uhr zuordnen` }; };
const H24 = h => ({ uhr: UHR(h, 0), e: [`[${h}] Uhr oder [${h + 12}] Uhr`], small: true, lab: `${h} oder ${h + 12} Uhr` });

const PAGES = [
 /* S. 2 */
 { t: "Zeit – Das Ziffernblatt", foot: "Mit einer Lernuhr vergleichen. Kleiner Zeiger = Stunde.",
   tip: { l: ["Oben steht die 12.", "Dann geht es weiter: 1, 2, 3 …"], vis: { uhr: UHR(12, 0) } },
   tasks: [
    { lv: 1, txt: "Schau das Ziffernblatt an. Welche Zahl steht wo?", cols: 1, items: [{ uhr: UHR(12, 0), e: ["Oben steht die [12].", "Unten steht die [6].", "Rechts steht die [3].", "Links steht die [9]."], small: true, lab: "Ziffernblatt" }] },
    { lv: 1, txt: "Die Zeiger: Lies ab.", cols: 1, items: [{ uhr: UHR(5, 0), e: ["Der kleine Zeiger zeigt auf die [5].", "Der große Zeiger zeigt auf die [12].", "Es ist [5] Uhr."], small: true, lab: "Zeiger" }] },
   ] },
 /* S. 3 */
 { t: "Zeit – Uhrzeiten ablesen", foot: "Zuerst nur 3, 6, 9 und 12 Uhr.",
   tip: { l: ["Der kleine Zeiger zeigt auf die 3.", "Es ist 3 Uhr."], vis: { uhr: UHR(3, 0) } },
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [AB(3), AB(6), AB(9), AB(12), AB(6), AB(3)] },
   ], more: "ab" },
 /* S. 4 */
 { t: "Zeit – Uhrzeiten ablesen", foot: "Auf den kleinen Zeiger schauen. Er zeigt genau auf eine Zahl.",
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [AB(1), AB(2), AB(4), AB(5), AB(7), AB(8), AB(10), AB(11), AB(9)] },
   ], more: "ab" },
 /* S. 5 */
 { t: "Zeit – Uhrzeiten einstellen", foot: "Zuerst den großen Zeiger zur 12, dann den kleinen Zeiger.",
   tip: { l: ["Der große Zeiger zeigt auf die 12.", "Den kleinen Zeiger stelle ich zur Stunde."] },
   tasks: [
    { lv: 1, mat: true, txt: "Stelle die Uhr: Wähle den Zeiger, dann tippe die Zahl an.", cols: 3, items: [STELL(6), STELL(3), STELL(9)] },
    { lv: 1, mat: true, txt: "Stelle die Uhr.", cols: 3, items: [STELL(12), STELL(2), STELL(8)] },
   ], more: "ze" },
 /* S. 6 */
 { t: "Zeit – Uhrzeiten zuordnen", foot: "Uhr und Uhrzeit verbinden.",
   tasks: [
    { lv: 1, txt: "Welche Uhrzeit passt? Tippe an.", cols: 2, items: [ZU(9, [3, 12]), ZU(12, [6, 11]), ZU(2, [10, 4]), ZU(6, [12, 5])] },
    { lv: 1, txt: "Welche Uhrzeit passt?", cols: 3, items: [ZU(11, [1, 12]), ZU(4, [8, 5]), ZU(7, [5, 8])] },
   ], more: "zu" },
 /* S. 7 */
 { t: "Zeit – Uhrzeiten (24 Stunden)", foot: "Weiterzählen nach 12. Die gleiche Zeigerstellung hat zwei Uhrzeiten.",
   tip: { l: ["Am Nachmittag zählen wir weiter:", "Nach 12 Uhr kommt 13 Uhr."] },
   tasks: [
    { lv: 1, txt: "Immer 12 mehr.", cols: 2, items: [1, 2, 3, 4, 5, 6].map(h => ({ e: [`${h} Uhr → [${h + 12}] Uhr`], lab: `${h} + 12` })) },
    { lv: 2, txt: "Schreibe beide Uhrzeiten.", cols: 2, items: [H24(2), H24(5)] },
   ], more: "h24" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [AB(6), AB(9), AB(2)] },
    { lv: 1, mat: true, txt: "Stelle die Uhr.", cols: 3, items: [STELL(3), STELL(12), STELL(7)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne das Ziffernblatt.", "Ich kann volle Stunden ablesen.", "Ich kann die Uhr stellen."] },
   ] },
];
const MORE = {
  ab: { cols: 3, n: 3, gen: () => AB(rnd(1, 12)) },
  ze: { cols: 3, n: 3, gen: () => STELL(rnd(1, 12)) },
  zu: { cols: 2, n: 2, gen: () => { const h = rnd(1, 12), a = h % 12 + 1, b = (h + 5) % 12 + 1; return ZU(h, [a, b]); } },
  h24: { cols: 2, n: 2, gen: () => H24(rnd(1, 11)) },
};
