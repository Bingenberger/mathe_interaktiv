/* Heft 44 F · Uhrzeiten (Förderheft Größen, lila Eule)
   Quelle: Mathe2_Heft44F_Uhrzeiten.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   UHR(h, m) zeigen · UHRL(h, m, "klein"|"gross"|"beide") einstellen · Werkzeug: Lernuhr */
const HEFT = {
  id: "heft44f", nr: "44 F", version: 1,
  title: "Uhrzeiten",
  sub: "Volle und halbe Stunden, Minuten, Zeiger einstellen, Nachmittag und Zeitspannen · in kleinen Schritten",
  tool: "uhr", toolLabel: "🕒<br>Lernuhr",
  hint: "Tipp: Erst der kleine Zeiger (Stunde), dann der große Zeiger (Minuten).",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die bei Größen viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Eine Lernuhr bleibt jederzeit erlaubt (auch als Werkzeug in der App)."],
    ["Aufbau", "Volle Stunden → halbe Stunden → Minuten in 5er-Schritten → Minuten nach einer vollen Stunde ablesen → Zeiger einstellen → Uhrzeiten am Nachmittag (+12) → Zeitspannen in vollen Stunden."],
    ["Typische Hürden", "Großer und kleiner Zeiger werden verwechselt: Zeiger farbig markieren, an der Lernuhr nur einen Zeiger bewegen. · Das Kind liest die Zahl unter dem großen Zeiger als Minuten (9 statt 45): Minutenkranz an die Lernuhr kleben (die Lernuhr in der App zeigt ihn)."],
    ["Interaktive Umsetzung", "Zeiger einzeichnen: Die Zahl antippen, auf die der Zeiger zeigen soll; der einzustellende Zeiger ist rot. Bei „beide Zeiger“ wird zuerst der Zeiger gewählt. Der kleine Zeiger rückt bei halben Stunden automatisch zwischen zwei Zahlen."],
  ],
};
const VOLL = (h, ex) => ({ uhr: UHR(h), e: [ex ? `${h} Uhr` : `[${h}] Uhr`], ex, lab: `${h} Uhr` });
const HALB = (h, ex) => ({ uhr: UHR(h, 30), e: [ex ? `${h}.30 Uhr` : `[${h}].[30] Uhr`], ex, lab: `${h}.30 Uhr` });
const MIN = (h, m) => ({ uhr: UHR(h, m), e: [`${h} Uhr [${m}] Minuten`], lab: `${h} Uhr ${m}` });
const ZK = (h, m = 0) => ({ html: `<span style="font-size:18px">${h}.${String(m).padStart(2, "0")} Uhr</span>`, uhr: UHRL(h, m, "klein"), lab: `klein ${h}` });
const ZG = (h, m) => ({ html: `<span style="font-size:18px">${h}.${String(m).padStart(2, "0")} Uhr</span>`, uhr: UHRL(h, m, "gross"), lab: `groß ${h}.${m}` });
const ZB = (h, m = 0) => ({ html: `<span style="font-size:18px">${h} Uhr</span>`, uhr: UHRL(h, m, "beide"), lab: `beide ${h}` });
const NACHM = (h, m = 0) => { const mm = String(m).padStart(2, "0"); return { uhr: UHR(h, m), e: [`${h}.${mm} Uhr`, `oder [${h + 12}].${mm} Uhr`], lab: `Nachmittag ${h}` }; };
const BEIDE = (h, m = 0) => { const mm = String(m).padStart(2, "0"); return { uhr: UHR(h, m), e: [`[${h}].${mm} Uhr`, `oder [${h + 12}].${mm} Uhr`], lab: `beide Uhrzeiten ${h}` }; };
const DAUER = (a, b, ex) => ({ multi: [{ uhr: UHR(a) }, { uhr: UHR(b) }], ops: ["→"], e: [ex ? `${a} Uhr bis ${b} Uhr: ${b - a} Stunde${b - a > 1 ? "n" : ""}` : `${a} Uhr bis ${b} Uhr: [${b - a}] Stunde${b - a > 1 ? "n" : ""}`], ex, lab: `Dauer ${a}-${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Zeit – Volle Stunden", foot: "Lernuhr: nur den kleinen Zeiger bewegen, der große bleibt auf der 12.",
   tip: { l: ["Der große Zeiger steht auf der 12.", "Der kleine Zeiger zeigt die Stunde."], vis: { uhr: UHR(3) }, r: ["Es ist 3 Uhr."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie spät ist es? Schreibe.", cols: 3, items: [3, 8, 5, 11, 1, 7, 10, 6, 12].map((h, i) => VOLL(h, i === 0)) },
    { lv: 1, txt: "Stelle den kleinen Zeiger ein: Tippe die Zahl an.", cols: 3, items: [4, 9, 12].map(h => ZK(h)) },
    { lv: 1, txt: "Eine Stunde später.", cols: 3, items: [[3, 4], [7, 8], [11, 12]].map(([a, b]) => ({ e: [`${a} Uhr → [${b}] Uhr`] })) },
   ], more: "lesen" },
 /* S. 3 */
 { t: "Zeit – Halbe Stunden", foot: "Bei halben Stunden steht der kleine Zeiger zwischen zwei Zahlen.",
   tip: { l: ["Der große Zeiger steht auf der 6.", "Eine halbe Stunde ist vorbei."], vis: { uhr: UHR(4, 30) }, r: ["Es ist 4.30 Uhr."] },
   tasks: [
    { lv: 1, txt: "Wie spät ist es? Schreibe.", cols: 3, items: [4, 7, 2, 9, 11, 6].map((h, i) => HALB(h, i === 0)) },
    { lv: 1, txt: "Volle oder halbe Stunde? Tippe an.", cols: 2, items: [[5, 30], [9, 0], [1, 30], [11, 0]].map(([h, m]) => ({ uhr: UHR(h, m), choice: { q: "", opts: ["volle Stunde", "halbe Stunde"], ok: m ? 1 : 0, hint: "Wo steht der große Zeiger: auf der 12 oder auf der 6?" } })) },
    { lv: 1, txt: "Stelle den großen Zeiger ein.", cols: 3, items: [[3, 30], [6, 30], [11, 30]].map(([h, m]) => ZG(h, m)) },
   ], more: "lesen" },
 /* S. 4 */
 { t: "Zeit – Minuten", foot: "In 5er-Schritten zählen und mit dem Finger am Rand der Uhr mitgehen.",
   tip: { l: ["Von Zahl zu Zahl sind es 5 Minuten."], vis: { uhr: UHR(9, 20) }, r: ["5, 10, 15, 20 …"] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Minuten sind es bis zu dieser Zahl?", tables: [{ head: ["Zahl", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], ex: [], rows: [["Minuten", "5", "[10]", "[15]", "[20]", "[25]", "[30]", "[35]", "[40]", "[45]", "[50]", "[55]", "[60]"]] }] },
    { lv: 1, txt: "Zähle weiter.", cols: 2, items: [{ e: ["5, 10, 15, [20]"] }, { e: ["30, 35, 40, [45]"] }, { e: ["15, 20, 25, [30]"] }, { e: ["45, 50, 55, [60]"] }] },
    { lv: 1, txt: "Wo steht der große Zeiger?", cols: 2, items: [[15, 3], [30, 6], [45, 9], [10, 2]].map(([m, z]) => ({ e: [`${m} Minuten: auf der [${z}]`] })) },
   ], more: "minuten" },
 /* S. 5 */
 { t: "Zeit – Uhrzeiten ablesen", foot: "Erst die Viertel (15, 30, 45), dann die anderen 5er-Schritte.",
   tasks: [
    { lv: 1, txt: "Wie viele Minuten nach 9 Uhr? Schreibe.", cols: 3, items: [15, 30, 45, 5, 10, 20, 40, 50, 55].map(m => MIN(9, m)) },
    { lv: 2, txt: "Wie viele Minuten nach 8 Uhr? Schreibe.", cols: 3, items: [15, 30, 45, 5, 20, 50].map(m => MIN(8, m)) },
   ], more: "minuten" },
 /* S. 6 */
 { t: "Zeit – Uhrzeiten einstellen", foot: "Erst volle und halbe Stunden, dann Viertel, dann 5er-Schritte.",
   tip: { l: ["Der kleine Zeiger ist schon da."], vis: { uhr: UHR(8, 30) }, r: ["Ich stelle den großen Zeiger ein."] },
   tasks: [
    { lv: 1, txt: "Stelle den großen Zeiger ein.", cols: 3, items: [[8, 0], [8, 30], [3, 0], [3, 30], [10, 15], [10, 45], [6, 10], [6, 20], [1, 40]].map(([h, m]) => ZG(h, m)) },
    { lv: 2, txt: "Stelle den großen Zeiger ein.", cols: 3, items: [[2, 15], [4, 45], [9, 5]].map(([h, m]) => ZG(h, m)) },
    { lv: 2, txt: "Stelle beide Zeiger ein.", cols: 3, items: [2, 7, 10].map(h => ZB(h)) },
   ], more: "stellen" },
 /* S. 7 */
 { t: "Zeit – Nachmittag", foot: "Immer 12 dazuzählen.",
   tip: { l: ["Am Nachmittag zählt man weiter: 13, 14, 15 …"], vis: { uhr: UHR(3) }, r: ["3 Uhr oder 15 Uhr"] },
   tasks: [
    { lv: 1, txt: "Schreibe die Uhrzeit am Nachmittag.", cols: 2, items: [1, 2, 3, 4, 5, 6, 7, 8].map(h => ({ e: [`${h} Uhr → [${h + 12}] Uhr`] })) },
    { lv: 1, txt: "Gib auch die Uhrzeit am Nachmittag an.", cols: 3, items: [3, 5, 9].map(h => NACHM(h)) },
    { lv: 2, txt: "Gib beide Uhrzeiten an.", cols: 3, items: [[1, 0], [6, 30], [10, 0]].map(([h, m]) => BEIDE(h, m)) },
    { lv: 1, txt: "Wie zeigt es die Uhr?", cols: 3, items: [14, 19, 22].map(h => ({ e: [`${h} Uhr → [${h - 12}] Uhr`] })) },
   ], more: "nachm" },
 /* S. 8 */
 { t: "Zeit – Zeitspannen berechnen", foot: "Lernuhr benutzen: den Zeiger Stunde für Stunde weiterdrehen.",
   tip: { l: ["Ich drehe den Zeiger Stunde für Stunde weiter."], multi: [{ uhr: UHR(2) }, { uhr: UHR(4) }], ops: ["→"], r: ["Ich zähle: 1, 2 Stunden."] },
   tasks: [
    { lv: 1, txt: "Wie lange dauert es?", cols: 1, items: [DAUER(8, 9, true), DAUER(2, 4), DAUER(6, 9), DAUER(10, 12)] },
    { lv: 1, txt: "Rechne.", cols: 1, items: [{ e: ["Von 2 Uhr bis 5 Uhr sind es [3] Stunden."] }, { e: ["Von 7 Uhr bis 8 Uhr ist es [1] Stunde."] }] },
   ], more: "dauer" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [VOLL(6), HALB(2), VOLL(11)] },
    { lv: 1, txt: "Wie viele Minuten nach 4 Uhr?", cols: 3, items: [15, 30, 10].map(m => MIN(4, m)) },
    { lv: 1, txt: "Stelle den großen Zeiger ein.", cols: 3, items: [[7, 0], [1, 30], [5, 45]].map(([h, m]) => ZG(h, m)) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese volle und halbe Stunden.", "Ich lese Minuten ab.", "Ich stelle den großen Zeiger ein.", "Ich zähle Stunden weiter."] },
   ] },
];

const MORE = {
  lesen: { cols: 3, n: 3, gen: () => Math.random() < .5 ? VOLL(rnd(1, 12)) : HALB(rnd(1, 12)) },
  minuten: { cols: 3, n: 3, gen: () => MIN(rnd(1, 11), 5 * rnd(1, 11)) },
  stellen: { cols: 3, n: 3, gen: () => ZG(rnd(1, 11), 5 * rnd(0, 11)) },
  nachm: { cols: 2, n: 2, gen: () => { const h = rnd(1, 11); return { e: [`${h} Uhr → [${h + 12}] Uhr`] }; } },
  dauer: { cols: 1, n: 1, gen: () => { const a = rnd(1, 8); return DAUER(a, a + rnd(1, 4)); } },
};
