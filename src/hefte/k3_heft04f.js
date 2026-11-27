/* Klasse 3 · Heft 4 F · Nachbarzahlen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Addieren_Subtrahieren_bis_1000/Heft04F_Nachbarzahlen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft04f", nr: "4 F", klasse: 3, version: 1,
  title: "Nachbarzahlen",
  sub: "Vorgänger, Nachfolger, Nachbarzehner, Nachbarhunderter · in kleinen Schritten",
  tool: "ht", toolLabel: "💯<br>Tafel",
  hint: "Tipp: Für Nachbarzehner schaue auf die Zehnerstelle, für Nachbarhunderter auf die Hunderterstelle.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Vorgänger/Nachfolger am Zahlenstrahl → Nachbarzehner (Zehnerstelle lesen) → Nachbarhunderter → Hunderterfreunde (Analogie Zehnerfreunde) → bis zum nächsten Zehner/Hunderter → welcher Nachbar liegt näher → Zahlenrätsel."],
    ["Typische Hürden", "Beim Nachfolger von 499 wird 4910 geschrieben: Mit Material bündeln. · Nachbarzehner von 230 werden als 220 und 240 genannt: Zahlen, die selbst Zehnerzahlen sind, gesondert besprechen. · Hunderterfreunde: über Zehnerfreunde ableiten (3 + 7 = 10, also 30 + 70 = 100)."],
    ["Interaktive Umsetzung", "Tabellen und Zahlenstrahlen werden direkt ausgefüllt. „Schreibe die Zahlen in den Koffer“ wird je Zahl angetippt (näher an 300 / näher an 400)."],
  ],
};
const VN = (list, ex) => ({ head: ["V", "Zahl", "N"], ex: ex ? [0] : [], rows: list.map(n => [`[${n - 1}]`, String(n), `[${n + 1}]`]) });
const VNM = rows => ({ head: ["V", "Zahl", "N"], ex: [], rows: rows.map(([v, z, nn, mask]) => [v, z, nn].map((x, i) => mask[i] === "g" ? String(x) : `[${x}]`)) });
const NZ = n => [Math.floor(n / 10) * 10, Math.floor(n / 10) * 10 + 10];
const NHf = n => [Math.floor(n / 100) * 100, Math.floor(n / 100) * 100 + 100];
const ZW = (n, f) => { const [a, b] = f(n); return { e: [`[${a}] < ${n} < [${b}]`] }; };
const NTAB = (head, list, f, ex) => ({ head: [head, "Zahl", head], ex: ex ? [0] : [], rows: list.map(n => { const [a, b] = f(n); return [`[${a}]`, String(n), `[${b}]`]; }) });
const ZSNZ = n => { const [a, b] = NZ(n); return ZS(a, b, [`=${n}`], { under: [a, b], lab: [] }); };
const ZSNH = n => { const [a, b] = NHf(n); return ZS(a, b, [`=${n}`], { under: [a, b], lab: [], step: 10 }); };
const NAEHER = (n, f) => { const [a, b] = f(n), r = n - a < b - n ? a : b; return { ...(f === NZ ? ZS(a, b, [`=${n}`], { lab: [a, b] }) : ZS(a, b, [`=${n}`], { lab: [a, b], step: 10 })), e: [`näher an: [${r}]`] }; };
const BIS = (a, z) => ({ e: [`${a} + [${z - a}] = ${z}`] });
const ZUR = (a, z) => ({ e: [`${a} − [${a - z}] = ${z}`] });
const RAT = (t, n) => ({ e: [t, `Ich bin [${n}]`], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Vorgänger und Nachfolger",
   tip: { l: ["Der Vorgänger ist 1 kleiner. Der Nachfolger ist 1 größer."], zs: ZS(240, 250, ["=244", "=245", "=246"], { lab: [240, 250] }), eq: "244 · 245 · 246" },
   tasks: [
    { lv: 1, txt: "Vorgänger (V) und Nachfolger (N).", tables: [VN([245, 318, 562, 727], true), VN([134, 486, 853, 671])] },
    { lv: 1, txt: "Achtung, Zehner!", tables: [VN([210, 499, 380]), VN([609, 700, 999])] },
    { lv: 1, txt: "Ergänze die Nachbarn.", cols: 3, items: [157, 382, 643, 890, 201, 519].map(n => ({ e: [`[${n - 1}] | ${n} | [${n + 1}]`] })) },
    { lv: 2, txt: "Trage die fehlenden Zahlen ein.", tables: [VNM([[139, 140, 141, "gbb"], [605, 606, 607, "gbb"], [296, 297, 298, "gbb"]]), VNM([[852, 853, 854, "gbg"], [278, 279, 280, "bbg"], [649, 650, 651, "bbg"]])] },
    { lv: 2, txt: "Ergänze.", cols: 2, items: [{ e: ["Der Vorgänger von 300 ist [299]."] }, { e: ["Der Nachfolger von 459 ist [460]."] }] },
   ], more: "vn" },
 /* S. 3 */
 { t: "Nachbarzehner",
   tip: { l: ["Die Nachbarzehner von 233 sind 230 und 240."], zs: ZS(230, 240, ["=233"], { lab: [230, 240] }), r: ["Ich schaue auf die Zehnerstelle."] },
   tasks: [
    { lv: 1, txt: "Zwischen welchen Zehnern liegt die Zahl?", cols: 2, items: [233, 157, 486, 312, 674, 925].map(n => ZW(n, NZ)) },
    { lv: 1, txt: "Nachbarzehner (NZ).", tables: [NTAB("NZ", [233, 247, 561], NZ, true), NTAB("NZ", [318, 794, 402], NZ)] },
    { lv: 2, txt: "", cols: 3, items: [548, 271, 863, 109, 736, 395].map(n => ZW(n, NZ)) },
    { lv: 2, txt: "Schreibe die Nachbarzehner unter den Zahlenstrahl.", cols: 2, items: [362, 538, 714, 891].map(ZSNZ) },
   ], more: "nz" },
 /* S. 4 */
 { t: "Nachbarhunderter",
   tip: { l: ["Die Nachbarhunderter von 430 sind 400 und 500."], zs: ZS(400, 500, ["=430"], { lab: [400, 500], step: 10 }), r: ["Ich schaue auf die Hunderterstelle."] },
   tasks: [
    { lv: 1, txt: "Zwischen welchen Hundertern liegt die Zahl?", cols: 2, items: [430, 270, 650, 125, 384, 918].map(n => ZW(n, NHf)) },
    { lv: 1, txt: "Nachbarhunderter (NH).", tables: [NTAB("NH", [430, 270, 610], NHf, true), NTAB("NH", [150, 820, 345], NHf)] },
    { lv: 2, txt: "", cols: 3, items: [548, 271, 863, 109, 736, 395].map(n => ZW(n, NHf)) },
    { lv: 2, txt: "Lies die Nachbarhunderter am Zahlenstrahl ab.", cols: 2, items: [360, 540, 710, 890].map(ZSNH) },
   ], more: "nh" },
 /* S. 5 */
 { t: "Bis zum Nachbarn",
   tip: { l: ["Von 240 bis 300 fehlen 60."], zs: ZS(200, 300, ["=240"], { lab: [200, 300], step: 10 }), eq: "240 + 60 = 300<br>240 − 40 = 200", r: ["Zehnerfreunde: 4 + 6 = 10, also 40 + 60 = 100."] },
   tasks: [
    { lv: 1, txt: "Hunderterfreunde.", cols: 3, items: [40, 70, 20, 90, 50, 30].map(a => BIS(a, 100)) },
    { lv: 1, txt: "Bis zum nächsten Hunderter.", cols: 3, items: [240, 370, 520, 680, 810, 150].map(a => BIS(a, NHf(a)[1])) },
    { lv: 1, txt: "Bis zum nächsten Zehner.", cols: 3, items: [243, 377, 521, 686, 818, 155].map(a => BIS(a, NZ(a)[1])) },
    { lv: 2, txt: "Zurück zum Hunderter.", cols: 3, items: [240, 370, 520, 680, 810, 150].map(a => ZUR(a, NHf(a)[0])) },
    { lv: 2, txt: "Bis zum nächsten Zehner.", cols: 3, items: [612, 437, 968].map(a => BIS(a, NZ(a)[1])) },
   ], more: "bis" },
 /* S. 6 */
 { t: "Welcher Nachbar liegt näher?",
   tip: { l: ["430 liegt näher an 400."], zs: ZS(400, 500, ["=430"], { lab: [400, 500], step: 10 }), r: ["Ab 450 liegt die Zahl näher am größeren Hunderter."] },
   tasks: [
    { lv: 1, txt: "Welcher Nachbarhunderter liegt näher? Schreibe ihn auf.", cols: 2, items: [320, 480, 710, 960].map(n => NAEHER(n, NHf)) },
    { lv: 1, txt: "Welcher Nachbarzehner liegt näher?", cols: 2, items: [243, 568, 712, 899].map(n => NAEHER(n, NZ)) },
    { lv: 2, txt: "Welcher Hunderter liegt näher?", cols: 3, items: [130, 670, 840, 210, 590, 360].map(n => { const [a, b] = NHf(n); return { e: [`${n}: näher an [${n - a < b - n ? a : b}]`] }; }) },
   ], more: "naeher" },
 /* S. 7 */
 { t: "Sprünge zu den Nachbarzehnern",
   tip: { l: ["Von 613 bis 620 fehlen 7."], zs: ZS(610, 620, ["=613"], { lab: [610, 620] }), eq: "613 + 7 = 620<br>613 − 3 = 610", r: ["Zehnerfreunde: 3 + 7 = 10"] },
   tasks: [
    { lv: 1, txt: "Springe zu den Nachbarzehnern.", cols: 3, items: [438, 972, 365].map(n => { const [a, b] = NZ(n); return { ...ZS(a, b, [`=${n}`], { under: [a, b], lab: [] }), e: [`${n} + [${b - n}] = [${b}]`, `${n} − [${n - a}] = [${a}]`] }; }) },
    { lv: 1, txt: "Bis zum nächsten Zehner.", cols: 3, items: [234, 567, 812, 345, 678, 901].map(a => BIS(a, NZ(a)[1])) },
    { lv: 1, txt: "Zurück zum Zehner.", cols: 3, items: [234, 567, 812, 345, 678, 901].map(a => ZUR(a, NZ(a)[0])) },
    { lv: 2, txt: "Im Kopf.", cols: 3, items: [[814, 1], [791, 3], [593, 6], [766, 3], [350, 6], [844, 2]].map(([a, b]) => ({ e: [E(a, "+", b)] })) },
   ], more: "bis" },
 /* S. 8 */
 { t: "Zahlenrätsel",
   tasks: [
    { lv: 1, txt: "Wer bin ich?", cols: 2, items: [RAT("Ich bin der Nachfolger von 459.", 460), RAT("Mein Vorgänger ist 799.", 800), RAT("Ich bin der kleinere Nachbarzehner von 345.", 340), RAT("Ich bin der größere Nachbarhunderter von 345.", 400)] },
    { lv: 1, txt: "Näher an 300 oder näher an 400? Tippe an.", cols: 3, items: [312, 387, 349, 301, 368, 396].map(n => ({ e: [String(n)], choice: { q: "", opts: ["näher an 300", "näher an 400"], ok: n < 350 ? 0 : 1, hint: "Ab 350 liegt die Zahl näher an 400." }, small: true, lab: `Koffer ${n}` })) },
    { lv: 3, txt: "Wer bin ich?", cols: 2, items: [RAT("Ich bin der Vorgänger von 600.", 599), RAT("Mein Nachfolger ist 1000.", 999)] },
    { lv: 3, txt: "", cols: 2, items: [RAT("Ich bin der kleinere Nachbarhunderter von 781.", 700), RAT("Ich bin 10 größer als 390.", 400), RAT("Ich liege genau zwischen 500 und 600.", 550), RAT("Ich bin der größere Nachbarzehner von 128.", 130)] },
   ], more: "vn" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Vorgänger und Nachfolger.", tables: [VN([356, 500])] },
    { lv: 1, txt: "Nachbarzehner.", cols: 2, items: [624, 187].map(n => ZW(n, NZ)) },
    { lv: 1, txt: "Nachbarhunderter.", cols: 2, items: [624, 187].map(n => ZW(n, NHf)) },
    { lv: 1, txt: "Ergänze.", cols: 3, items: [BIS(360, 400), BIS(720, 800), BIS(547, 550)] },
    { lv: 1, txt: "Nachbarzehner und Nachbarhunderter von 368.", tables: [NTAB("NZ", [368], NZ), NTAB("NH", [368], NHf)] },
    { lv: 1, txt: "Zurück zum Hunderter.", cols: 3, items: [ZUR(470, 400), ZUR(835, 800), ZUR(209, 200)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde Vorgänger und Nachfolger.", "Ich finde die Nachbarzehner.", "Ich finde die Nachbarhunderter.", "Ich ergänze bis zum nächsten Hunderter."] },
   ] },
];

const R3 = () => rnd(101, 989);
const MORE = {
  vn: { cols: 3, gen: () => { const n = R3(); return { e: [`[${n - 1}] | ${n} | [${n + 1}]`] }; } },
  nz: { cols: 3, gen: () => { let n = R3(); if (n % 10 === 0) n++; return ZW(n, NZ); } },
  nh: { cols: 3, gen: () => { let n = R3(); if (n % 100 === 0) n += 7; return ZW(n, NHf); } },
  bis: { cols: 3, gen: () => { const n = R3(); return Math.random() < .5 ? BIS(n, NZ(n)[1]) : BIS(Math.floor(n / 10) * 10 || 110, NHf(n)[1]); } },
  naeher: { cols: 3, gen: () => { let n = R3(); if (n % 100 === 50) n++; const [a, b] = NHf(n); return { e: [`${n}: näher an [${n - a < b - n ? a : b}]`] }; } },
};
