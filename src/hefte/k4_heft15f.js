/* Klasse 4 · Heft 15 F · Schriftlich multiplizieren mit einstelligem Faktor (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft15F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   SM(a, k): Stellentafel als Tabelle – Zeile 1 Zahl · k, Zeile „gemerkt“ (nur wo ein Übertrag entsteht), Ergebniszeile mit Ziffernlücken */
const HEFT = {
  id: "k4heft15f", nr: "15 F", klasse: 4, version: 1,
  title: "Schriftlich multiplizieren",
  sub: "Stelle für Stelle, Bündeln, Übertrag, zwei Überträge, Überschlag · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Beginne bei den Einern. Erst malnehmen, dann den gemerkten Übertrag dazu.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Stelle für Stelle in der Tabelle → schriftlich ohne Übertrag (drei-, dann vierstellig) → Bündeln (24 E = 2 Z 4 E) → Übertrag bei den Einern, dann bei den Zehnern, dann gemischt → zwei Überträge → Runden und Überschlag."],
    ["Typische Hürden", "Der gemerkte Übertrag wird vergessen oder zuerst addiert und dann multipliziert (3 · (1 + 2)). Die Reihenfolge laut sprechen: erst malnehmen, dann den Übertrag dazu. · Wer den Übertrag nicht im Kopf behält, darf ihn klein notieren."],
    ["Interaktive Umsetzung", "Schriftliche Aufgaben stehen in einer Stellentafel. Wo ein Übertrag entsteht, gibt es in der Zeile „gemerkt“ ein Feld dafür; so wird das Notieren des Übertrags zur Hilfe. „Überschlage zuerst, rechne dann genau“: das genaue Ergebnis wird in eine Zeile geschrieben."],
  ],
};
const PL = ["E", "Z", "H", "T", "ZT"];
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
/** schriftlich multiplizieren als Tabelle */
const SM = (a, k) => { const r = a * k, C = String(r).length, da = String(a).padStart(C, " ").split(""), dr = String(r).split("");
  const n = String(a).length, car = Array(C).fill(0); let c = 0;
  for (let i = 0; i < n; i++) { const col = C - 1 - i; car[col] = c; c = Math.floor((+String(a)[n - 1 - i] * k + c) / 10); }
  const rows = [[...da.map(x => x.trim()), `· ${k}`]];
  if (car.some(x => x)) rows.push([...car.map(x => x ? `[${x}]` : ""), "gemerkt"]);
  rows.push([...dr.map(x => `[${x}]`), ""]);
  return { head: [...PL.slice(0, C).reverse(), ""], ex: [], rows }; };
const STELLE = (a, k) => { const d = String(a).split("").reverse(); return { e: [`${a} · ${k} = [${a * k}]`, ...d.map((x, i) => `${k} · ${x} ${PL[i]} = [${k * x}] ${PL[i]}`)], small: true, lab: `Stelle für Stelle ${a} · ${k}` }; };
const BU = (n, u) => ({ e: [u === "E" ? `${n} E = [${Math.floor(n / 10)}] Z [${n % 10}] E` : `${n} Z = [${Math.floor(n / 10)}] H [${n % 10}] Z`] });
const MERK = (k, d) => ({ e: [`${k} · ${d} E = [${k * d}] E → schreibe [${k * d % 10}], merke [${Math.floor(k * d / 10)}]`] });
const unit = n => n >= 1000 ? 1000 : 100;
const rd = n => Math.round(n / unit(n)) * unit(n);
const RU = n => ({ e: [`${n} ≈ [${rd(n)}]`] });
const UE = (a, k) => ({ e: [`${a} · ${k}`, `Ü: [${rd(a)}] · ${k} = [${rd(a) * k}]`], small: true, lab: `Überschlag ${a} · ${k}` });
const UEG = (a, k) => ({ e: [`${a} · ${k}`, `Ü: [${rd(a)}] · ${k} = [${rd(a) * k}]`, `genau: ${a} · ${k} = [${a * k}]`], small: true, lab: `Überschlag und genau ${a} · ${k}` });
const SATZ = (a, k) => ({ e: [`Multipliziere ${a} und ${k}.`, `Das Produkt ist [${a * k}].`], small: true, lab: `Produkt ${a} ${k}` });
const T = list => list.map(([a, k]) => SM(a, k));

const PAGES = [
 /* S. 2 */
 { t: "Stelle für Stelle",
   tip: { l: ["Ich multipliziere jede Stelle einzeln.", "Ich beginne bei den Einern."], eq: "213 · 3 = 639<br>3 · 3 E = 9 E<br>3 · 1 Z = 3 Z<br>3 · 2 H = 6 H" },
   tasks: [
    { lv: 1, txt: "Rechne Stelle für Stelle.", cols: 3, items: [[321, 2], [142, 2], [1212, 4], [2031, 3], [233, 3]].map(([a, k]) => STELLE(a, k)) },
    { lv: 2, txt: "", cols: 3, items: [[132, 2], [230, 2], [322, 2], [210, 4], [202, 3], [441, 2]].map(([a, k]) => STELLE(a, k)) },
   ], more: "stelle" },
 /* S. 3 */
 { t: "Schriftlich multiplizieren",
   tip: { l: ["Ich schreibe das Ergebnis unter die Aufgabe.", "Ich beginne rechts."], eq: "213 · 3 = 639" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[213, 3], [321, 2], [142, 2], [233, 3], [411, 2], [122, 4]]) },
    { lv: 2, txt: "", tables: T([[201, 3], [113, 3], [224, 2], [223, 3], [202, 4], [342, 2], [332, 2], [312, 3], [111, 3]]) },
   ], more: "ohne" },
 /* S. 4 */
 { t: "Mit vier Stellen",
   tip: { l: ["Bei vier Stellen genauso: E, Z, H, T."], eq: "2312 · 3 = 6936" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[2312, 3], [2231, 3], [3213, 2], [2121, 4], [1342, 2], [2211, 4]]) },
    { lv: 2, txt: "", tables: T([[1120, 3], [1413, 2], [1311, 2], [3032, 2], [4011, 2], [1141, 2], [2030, 3], [3101, 3], [1003, 3]]) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[37, 3], [71, 8], [40, 2]]) },
   ], more: "ohne4" },
 /* S. 5 */
 { t: "Den Übertrag verstehen",
   tip: { l: ["24 E sind 2 Z und 4 E.", "Die 4 schreibe ich auf, die 2 Z merke ich mir."], eq: "3 · 8 E = 24 E = 2 Z 4 E" },
   tasks: [
    { lv: 1, txt: "Bündle.", cols: 3, items: [24, 18, 32, 45, 27, 56, 36, 21, 63].map(n => BU(n, "E")) },
    { lv: 1, txt: "", cols: 3, items: [12, 25, 14, 36, 18, 42].map(n => BU(n, "Z")) },
    { lv: 2, txt: "Was schreibe ich auf, was merke ich mir?", cols: 1, items: [[3, 8], [4, 6], [5, 7], [2, 9], [6, 4], [7, 3]].map(([k, d]) => MERK(k, d)) },
    { lv: 2, txt: "Bündle.", cols: 3, items: [31, 26, 41, 79, 25, 45, 15, 68, 19].map(n => BU(n, "E")) },
   ], more: "bu" },
 /* S. 6 */
 { t: "Übertrag bei den Einern",
   tip: { l: ["3 · 8 E = 24 E. Ich schreibe 4, ich merke mir 2 Z.", "3 · 1 Z + 2 Z = 5 Z."], eq: "218 · 3 = 654" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[218, 3], [508, 5], [717, 2], [304, 5], [309, 8], [718, 4]]) },
    { lv: 2, txt: "", tables: T([[905, 9], [607, 4], [229, 2], [238, 2], [305, 5], [413, 6], [718, 3], [706, 2], [707, 8]]) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[36, 4], [18, 2], [27, 5]]) },
   ], more: "ue1" },
 /* S. 7 */
 { t: "Übertrag bei den Zehnern",
   tip: { l: ["3 · 4 Z = 12 Z. Ich schreibe 2, ich merke mir 1 H.", "3 · 1 H + 1 H = 4 H."], eq: "143 · 3 = 429" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[143, 3], [872, 2], [571, 9], [542, 3], [780, 2], [652, 2]]) },
    { lv: 2, txt: "", tables: T([[390, 6], [591, 4], [761, 6], [631, 4], [662, 3], [360, 2], [470, 8], [250, 9], [442, 4]]) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[38, 5], [54, 5], [16, 4]]) },
   ], more: "ue2" },
 /* S. 8 */
 { t: "Übertrag an verschiedenen Stellen",
   tip: { l: ["Der Übertrag kann an jeder Stelle sein.", "Ich rechne langsam Stelle für Stelle."] },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[145, 2], [605, 7], [517, 3], [381, 7], [581, 4], [352, 4]]) },
    { lv: 2, txt: "", tables: T([[702, 9], [805, 8], [205, 4], [340, 6], [573, 3], [750, 4], [504, 7], [318, 3], [136, 2]]) },
   ], more: "ue3" },
 /* S. 9 */
 { t: "Zwei Überträge",
   tip: { l: ["Manchmal gibt es zwei Überträge.", "Ich merke mir immer nur einen Übertrag."], eq: "123 · 6 = 738" },
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[123, 6], [128, 4], [328, 6], [224, 5], [976, 7], [986, 7]]) },
    { lv: 2, txt: "", tables: T([[953, 9], [477, 8], [552, 6], [378, 2], [896, 6], [168, 7], [536, 3], [762, 7], [464, 7]]) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[98, 6], [53, 8], [27, 8]]) },
   ], more: "ue4" },
 /* S. 10 */
 { t: "Überschlagen",
   tip: { l: ["Ich runde die große Zahl auf Hunderter oder Tausender."], eq: "289 ≈ 300<br>Ü: 300 · 3 = 900" },
   tasks: [
    { lv: 1, txt: "Runde.", cols: 3, items: [289, 876, 194, 1205, 3410, 2890, 612, 4704, 950].map(RU) },
    { lv: 1, txt: "Rechne den Überschlag.", cols: 3, items: [[289, 3], [876, 6], [194, 4], [1205, 8], [3410, 2], [612, 5]].map(([a, k]) => UE(a, k)) },
    { lv: 2, txt: "", cols: 3, items: [[408, 6], [402, 9], [306, 4], [207, 9], [348, 2], [990, 2], [609, 3], [412, 6], [960, 5]].map(([a, k]) => UE(a, k)) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[81, 4], [53, 9], [73, 6], [62, 5], [42, 8], [57, 4]]) },
   ], more: "ueb" },
 /* S. 11 */
 { t: "Überschlag und genau",
   tip: { l: ["Erst überschlagen, dann genau rechnen.", "Passt das Ergebnis zum Überschlag?"], eq: "Ü: 800 · 4 = 3200<br>772 · 4 = 3088" },
   tasks: [
    { lv: 1, txt: "Überschlage zuerst. Rechne dann genau.", cols: 3, items: [[772, 4], [430, 4], [927, 3], [462, 2], [409, 2], [715, 6]].map(([a, k]) => UEG(a, k)) },
    { lv: 2, txt: "", cols: 3, items: [[714, 7], [219, 5], [727, 2], [251, 2], [180, 7], [914, 3], [860, 6], [106, 6], [715, 4]].map(([a, k]) => UEG(a, k)) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[30, 7], [54, 6], [13, 6], [36, 6], [91, 6], [78, 2]]) },
   ], more: "ueg" },
 /* S. 12 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[970, 5], [991, 9], [843, 3], [505, 3], [590, 8], [181, 4]]) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[214, 3], [126, 4], [317, 5]].map(([a, k]) => SATZ(a, k)) },
    { lv: 2, txt: "Multipliziere schriftlich.", tables: T([[960, 6], [383, 2], [906, 3], [704, 9], [405, 2], [191, 7], [251, 6], [706, 6], [102, 7]]) },
    { lv: 2, txt: "Rechne im Kopf oder halbschriftlich.", cols: 3, items: L([[58, 2], [87, 2], [27, 3], [20, 4], [72, 3], [65, 7]]) },
   ], more: "ue4" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Multipliziere schriftlich.", tables: T([[213, 3], [2312, 2], [218, 4]]) },
    { lv: 2, txt: "", tables: T([[146, 3], [127, 5], [354, 2]]) },
    { lv: 2, txt: "Überschlage.", cols: 2, items: [UE(392, 4), UE(2104, 3)] },
    { lv: 1, txt: "Bündle.", cols: 3, items: [28, 35, 42].map(n => BU(n, "E")) },
    { lv: 1, txt: "Rechne Stelle für Stelle.", cols: 2, items: [STELLE(1342, 2), STELLE(213, 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich multipliziere Stelle für Stelle.", "Ich denke an den Übertrag.", "Ich überschlage."] },
   ] },
];

const MORE = {
  stelle: { cols: 3, n: 3, gen: () => { const k = rnd(2, 3); return STELLE(rnd(1, 3) * 100 + rnd(0, 3) * 10 + rnd(0, 3), k); } },
  ohne: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(1, 4) * 100 + rnd(0, 2) * 10 + rnd(0, 2), 2)] }) },
  ohne4: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(1, 3) * 1000 + rnd(0, 3) * 100 + rnd(0, 3) * 10 + rnd(0, 3), rnd(2, 3))] }) },
  bu: { cols: 3, n: 3, gen: () => BU(rnd(11, 89), "E") },
  ue1: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(1, 9) * 100 + rnd(0, 1) * 10 + rnd(3, 9), rnd(2, 4))] }) },
  ue2: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(1, 9) * 100 + rnd(4, 9) * 10 + rnd(0, 1), rnd(3, 6))] }) },
  ue3: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(100, 999), rnd(2, 9))] }) },
  ue4: { cols: 3, n: 3, gen: () => ({ e: [MU(rnd(100, 999), rnd(3, 9))] }) },
  ueb: { cols: 3, n: 3, gen: () => UE(rnd(110, 4900), rnd(2, 9)) },
  ueg: { cols: 3, n: 3, gen: () => UEG(rnd(110, 990), rnd(2, 9)) },
};
