/* Heft 50 F · Uhrzeit und Kalender (Förderheft Sachrechnen, lila Eule)
   Quelle: Mathe2_Heft50F_Uhrzeit_und_Kalender.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   UHR zeigen · UHRL einstellen · Werkzeug: Lernuhr */
const HEFT = {
  id: "heft50f", nr: "50 F", version: 1,
  title: "Uhrzeit und Kalender",
  sub: "Volle und halbe Stunden, viertel nach und vor, Fünferschritte, Dauer und Monate · in kleinen Schritten",
  tool: "uhr", toolLabel: "🕒<br>Lernuhr",
  hint: "Tipp: Erst der kleine Zeiger (Stunde), dann der große Zeiger (Minuten).",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen und bei den Größen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Lernuhr und Kalender bleiben jederzeit erlaubt (die Lernuhr auch als Werkzeug in der App)."],
    ["Aufbau", "Volle Stunden (nur kleiner Zeiger) → +12 für den Nachmittag → halbe Stunden → viertel nach/vor mit zwei Antworten → Minuten in Fünferschritten → Dauer in vollen Stunden → Monatsnamen und Datum."],
    ["Typische Hürden", "Großer und kleiner Zeiger werden verwechselt: Zeiger auf der Lernuhr farbig markieren. · „Halb 8“ wird als 8.30 Uhr gelesen: „halb auf dem Weg zu 8“. · Bei der Dauer wird die Anfangsstunde mitgezählt: Sprünge zählen, nicht Zahlen."],
    ["Interaktive Umsetzung", "Zeiger einstellen: „kleiner Zeiger“ oder „großer Zeiger“ wählen und die Zahl antippen. Bei halb und viertel tippt man für den kleinen Zeiger die Stunde, die gerade angefangen hat (halb 3 → die 2); die App rückt ihn dann zwischen die Zahlen. Monatsnamen werden ohne Groß-/Kleinschreibung geprüft."],
  ],
};
const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const mm = m => String(m).padStart(2, "0");
const VOLL = (h, ex) => ({ uhr: UHR(h), e: [ex ? `${h} Uhr` : `[${h}] Uhr`], ex, lab: `${h} Uhr` });
const STELL = (h, m, txt) => ({ html: `<span style="font-size:18px">${txt || `${h}.${mm(m)} Uhr`}</span>`, uhr: UHRL(h, m, "beide"), lab: `Stellen ${txt || h + "." + m}` });
const HALB = (h, ex) => { const n = h % 12 + 1; return { uhr: UHR(h, 30), e: ex ? [`halb ${n}`, `${h}.30 Uhr`] : [`halb [${n}]`, `[${h}].[30] Uhr`], ex, lab: `halb ${n}` }; };
const VIERT = (h, m, first) => { const nach = `viertel nach ${h}`, vor = `viertel vor ${h % 12 + 1}`, right = m === 15 ? nach : vor, wrong = m === 15 ? `viertel vor ${h % 12 + 1}` : `viertel nach ${h % 12 + 1 === 13 ? 1 : h}`;
  const alt = m === 15 ? vor : `viertel nach ${h % 12 + 1}`; return { uhr: UHR(h, m), choice: { q: "", opts: first ? [right, alt] : [alt, right], ok: first ? 0 : 1, hint: "Wo steht der große Zeiger: auf der 3 oder auf der 9?" }, lab: right }; };
const MIN = (h, m, ex) => ({ uhr: UHR(h, m), e: [ex ? `${h}.${mm(m)} Uhr` : `[${h}].[${mm(m)}] Uhr`], ex, lab: `${h}.${m}` });
const DAUERZ = (a, d, b, ex) => ex ? [`${a}.00 Uhr`, `${d} Stunden`, `${b}.00 Uhr`] : [`${a}.00 Uhr`, `[${d}] Stunde${d > 1 ? "n" : ""}`, `${b}.00 Uhr`];

const PAGES = [
 /* S. 2 */
 { t: "Volle Stunden", foot: "Lernuhr benutzen. Zuerst nur den kleinen Zeiger betrachten.",
   tip: { l: ["Der große Zeiger steht auf der 12.", "Der kleine Zeiger zeigt die Stunde."], vis: { uhr: UHR(3) }, r: ["Es ist 3 Uhr."] },
   tasks: [
    { lv: 1, mat: true, txt: "Wie spät ist es?", cols: 3, items: [3, 7, 10, 1, 5, 9].map((h, i) => VOLL(h, i === 0)) },
    { lv: 1, txt: "Stelle die Zeiger ein.", cols: 3, items: [2, 6, 11].map(h => STELL(h, 0, `${h} Uhr`)) },
    { lv: 1, txt: "Eine Stunde später ist es …", cols: 3, items: [3, 7, 11].map(h => ({ e: [`${h} Uhr → [${h + 1}] Uhr`] })) },
   ], more: "voll" },
 /* S. 3 */
 { t: "Vormittags und nachmittags",
   tip: { l: ["Am Nachmittag rechne ich 12 dazu."], vis: { uhr: UHR(3) }, r: ["3 Uhr oder 15 Uhr."] },
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [3, 5, 1, 8, 6, 10].map((h, i) => ({ e: [i ? `${h} Uhr + 12 = [${h + 12}] Uhr` : `${h} Uhr + 12 = ${h + 12} Uhr`], ex: i === 0 })) },
    { lv: 1, txt: "Gib beide Uhrzeiten an.", cols: 3, items: [2, 7, 11].map(h => ({ uhr: UHR(h), e: [`[${h}].00 Uhr`, `oder [${h + 12}].00 Uhr`], lab: `beide ${h}` })) },
    { lv: 2, txt: "Rechne.", cols: 2, items: [15, 18, 13, 21].map(h => ({ e: [`${h} Uhr − 12 = [${h - 12}] Uhr`] })) },
   ], more: "nachm" },
 /* S. 4 */
 { t: "Halbe Stunden", foot: "Der kleine Zeiger steht bei halb zwischen zwei Zahlen. Halb 8 heißt: die Hälfte des Weges zu 8 Uhr.",
   tip: { l: ["Der große Zeiger steht auf der 6.", "Halb 8 ist 7.30 Uhr."], vis: { uhr: UHR(7, 30) } },
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [7, 2, 10, 5, 12, 8].map((h, i) => HALB(h, i === 0)) },
    { lv: 1, txt: "Stelle die Zeiger ein.", cols: 3, items: [[2, "halb 3"], [5, "halb 6"], [9, "halb 10"]].map(([h, t]) => STELL(h, 30, t)) },
    { lv: 1, txt: "Ergänze.", cols: 3, items: [{ e: ["halb 8 = 7.30 Uhr"], ex: true }, { e: ["halb 4 = [3].[30] Uhr"] }, { e: ["halb 11 = [10].[30] Uhr"] }] },
   ], more: "halb" },
 /* S. 5 */
 { t: "Viertel nach und viertel vor",
   tip: { l: ["Bei viertel nach steht der große Zeiger auf der 3.", "Bei viertel vor auf der 9."], multi: [{ uhr: UHR(4, 15) }, { uhr: UHR(4, 45) }] },
   tasks: [
    { lv: 1, txt: "Wie spät ist es? Tippe an.", cols: 2, items: [VIERT(4, 15, true), VIERT(6, 45, false), VIERT(9, 15, true), VIERT(1, 45, false)] },
    { lv: 2, txt: "Stelle die Zeiger ein.", cols: 3, items: [[2, 15, "viertel nach 2"], [8, 45, "viertel vor 9"], [7, 15, "viertel nach 7"]].map(([h, m, t]) => STELL(h, m, t)) },
    { lv: 1, txt: "Wie spät ist es? Tippe an.", cols: 2, items: [VIERT(10, 15, true), VIERT(3, 45, false)] },
   ], more: "viertel" },
 /* S. 6 */
 { t: "Minuten in Fünferschritten", foot: "Mit dem Finger am Zifferblatt in Fünferschritten weiterzählen.",
   tip: { l: ["Von Zahl zu Zahl sind es 5 Minuten."], vis: { uhr: UHR(9, 20) }, r: ["5, 10, 15, 20 Minuten. Es ist 9.20 Uhr."] },
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [[9, 20], [3, 10], [6, 25], [11, 40], [2, 35], [8, 50]].map(([h, m], i) => MIN(h, m, i === 0)) },
    { lv: 1, txt: "Zähle in Fünferschritten weiter.", cols: 2, items: [{ e: ["5, 10, [15], [20], [25], 30"] }, { e: ["30, 35, [40], [45], [50], 55"] }] },
    { lv: 2, txt: "Stelle die Zeiger ein.", cols: 3, items: [[4, 10], [7, 25], [1, 50]].map(([h, m]) => STELL(h, m)) },
   ], more: "minuten" },
 /* S. 7 */
 { t: "Wie lange dauert es?", foot: "Stunden an der Lernuhr oder am Zeitstrahl weiterzählen.",
   tip: { l: ["Von 8 Uhr bis 10 Uhr sind es 2 Stunden."], eq: "8 Uhr ——— 2 Stunden ——→ 10 Uhr" },
   tasks: [
    { lv: 1, txt: "Wie lange dauert es?", tables: [{ head: ["Beginn", "Dauer", "Ende"], ex: [0], rows: [DAUERZ(8, 2, 10, true), DAUERZ(9, 1, 10), DAUERZ(2, 3, 5), DAUERZ(14, 2, 16)] }] },
    { lv: 1, txt: "Wann ist es zu Ende?", tables: [{ head: ["Beginn", "Dauer", "Ende"], ex: [], rows: [[7, 2], [11, 3], [16, 4]].map(([a, d]) => [`${a}.00 Uhr`, `${d} Stunden`, `[${a + d}].00 Uhr`]) }] },
    { lv: 2, txt: "Rechne.", cols: 1, items: [{ e: ["Das Turnen beginnt um 9 Uhr. Es dauert 1 Stunde. Es endet um [10] Uhr."], small: true }, { e: ["Der Ausflug dauert von 8 Uhr bis 12 Uhr. Das sind [4] Stunden."], small: true }] },
    { lv: 1, txt: "Zwei Stunden später ist es …", cols: 3, items: [6, 10, 15].map(h => ({ e: [`${h} Uhr → [${h + 2}] Uhr`] })) },
   ], more: "dauer" },
 /* S. 8 */
 { t: "Monate und Datum", foot: "Monatsnamen als Lied oder mit Karten üben. 3.2. heißt: 3. Tag im 2. Monat.",
   tip: { l: ["Ein Jahr hat 12 Monate."], eq: "<span style='font-size:34px'>📅</span>" },
   tasks: [
    { lv: 1, txt: "Ergänze die Monate.", cols: 2, items: MON.map((m, i) => ({ e: [[0, 1, 3, 6, 9, 11].includes(i) ? `${i + 1}. ${m}` : `${i + 1}. [${m}]`], ex: [0, 1, 3, 6, 9, 11].includes(i) })) },
    { lv: 1, txt: "Schreibe das Datum anders.", cols: 2, items: [[3, 2], [9, 5], [14, 7], [24, 12]].map(([d, m], i) => ({ e: [`${d}.${m}. = ${i ? `[${d}]. [${MON[m - 1]}]` : `${d}. ${MON[m - 1]}`}`], ex: i === 0 })) },
    { lv: 1, txt: "Welcher Monat kommt danach?", cols: 2, items: [0, 4, 10, 11].map(i => ({ e: [`${MON[i]} → [${MON[(i + 1) % 12]}]`] })) },
    { lv: 2, txt: "Welcher Monat ist es?", cols: 2, items: [3, 6, 9, 12].map(n => ({ e: [`${n}. Monat: [${MON[n - 1]}]`] })) },
   ], more: "monat" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie spät ist es?", cols: 3, items: [MIN(5, 0), MIN(8, 30), MIN(2, 20)] },
    { lv: 1, txt: "Tippe an.", cols: 1, items: [VIERT(11, 15, true)] },
    { lv: 1, txt: "Wie lange dauert es?", tables: [{ head: ["Beginn", "Dauer", "Ende"], ex: [], rows: [DAUERZ(9, 3, 12)] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese volle und halbe Stunden ab.", "Ich kenne viertel nach und viertel vor.", "Ich zähle Stunden weiter.", "Ich kenne die Monate."] },
   ] },
];

const MORE = {
  voll: { cols: 3, n: 3, gen: () => VOLL(rnd(1, 12)) },
  nachm: { cols: 2, n: 2, gen: () => { const h = rnd(1, 11); return { e: [`${h} Uhr + 12 = [${h + 12}] Uhr`] }; } },
  halb: { cols: 3, n: 3, gen: () => HALB(rnd(1, 12)) },
  viertel: { cols: 2, n: 2, gen: () => VIERT(rnd(1, 11), pick([15, 45]), Math.random() < .5) },
  minuten: { cols: 3, n: 3, gen: () => MIN(rnd(1, 11), 5 * rnd(1, 11)) },
  dauer: { cols: 2, n: 2, gen: () => { const a = rnd(6, 16), d = rnd(1, 4); return { e: [`Von ${a} Uhr bis ${a + d} Uhr sind es [${d}] Stunde${d > 1 ? "n" : ""}.`] }; } },
  monat: { cols: 2, n: 2, gen: () => { const i = rnd(0, 11); return { e: [`${MON[i]} → [${MON[(i + 1) % 12]}]`] }; } },
};
