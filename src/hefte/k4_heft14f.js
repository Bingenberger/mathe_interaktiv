/* Klasse 4 · Heft 14 F · Halbschriftlich multiplizieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft14F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   HS(a, b, lvl): große Zahl in höchsten Stellenwert + Rest zerlegen (1060 = 1000 + 60), geführte Reihenfolge */
const HEFT = {
  id: "k4heft14f", nr: "14 F", klasse: 4, version: 1,
  title: "Halbschriftlich multiplizieren",
  sub: "Zerlegen, Teilaufgaben, große Zahl vorne, Tausender, Nullen, kurz rechnen · in kleinen Schritten",
  tool: ["stt", "hze"],
  hint: "Tipp: Zerlege die große Zahl in Stellenwerte. Rechne beide Teilaufgaben und addiere.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Zerlegen in Stellenwerte → Teilaufgaben → halbschriftlich mit vorgegebenen Teilaufgaben (Hunderter und Zehner, große Zahl vorne, Tausender, Nullen) → kurze Schreibweise mit Hilfe."],
    ["Typische Hürden", "Bei Nullen in der Zahl entstehen falsche Teilaufgaben (7 · 1060 = 7 · 1000 + 7 · 600). Das Zerlegen vorher getrennt üben. · Beim Addieren der Teilprodukte Stellenwerte beachten."],
    ["Interaktive Umsetzung", "Halbschriftliche Aufgaben werden in Rechenreihenfolge geführt: erst der große Teil, dann der Rest, dann die Summe, zuletzt das Ergebnis in der Aufgabe."],
  ],
};
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const L = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
const split = n => { const pl = 10 ** (String(n).length - 1), T = Math.floor(n / pl) * pl; return [T, n - T, pl]; };
const PLN = { 10: "den Zehnern", 100: "den Hundertern", 1000: "den Tausendern" };
const HS = (a, b, lvl = 1) => { const big = Math.max(a, b), k = Math.min(a, b), front = a > b, [T, U, pl] = split(big);
  const f = (x, y, s) => front ? MU(y, x, s) : MU(x, y, s), st = lvl <= 1 ? "ab" : "";
  return { e: [f(k, big, "ab").replace(`= ${k * big}`, `= [${k * big}]`), f(k, T, st), f(k, U, st), `[${k * T}] + [${k * U}] = [${k * big}]`],
    small: true, lab: `${a} · ${b} in Schritten`, gorder: [[1, `Rechne erst mit ${PLN[pl]}: ${front ? T + " · " + k : k + " · " + T}.`], [2, "Rechne jetzt den Rest mal."], [3, ["Schreibe das erste Teilergebnis ab.", "Schreibe das zweite Teilergebnis ab.", "Addiere beide Teilergebnisse."]], [0, "Schreibe das Ergebnis in die Aufgabe."]] }; };
const parts = n => String(n).split("").map((d, i, s) => +d * 10 ** (s.length - 1 - i)).filter(x => x);
const ZERL = n => ({ e: [`${n} = ${parts(n).map(x => `[${x}]`).join(" + ")}`] });
const KURZ = (k, n) => { const [T, U] = split(n); return { e: [`${k} · ${n} = [${k * T}] + [${k * U}] = [${k * n}]`, `(${k} · ${T} und ${k} · ${U})`], small: true, lab: `kurz ${k} · ${n}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Zahlen zerlegen",
   tip: { l: ["Ich zerlege die große Zahl in Stellenwerte."], eq: "230 = 200 + 30<br>1300 = 1000 + 300" },
   tasks: [
    { lv: 1, txt: "Zerlege.", cols: 3, items: [130, 240, 560, 920, 380, 710, 1300, 2400, 1060, 4300, 2090, 3510].map(ZERL) },
    { lv: 1, txt: "Rechne die Teilaufgaben.", cols: 3, items: L([[6, 100], [6, 30], [4, 200], [4, 50], [3, 1000], [3, 400], [7, 2000], [7, 60], [5, 300]]) },
    { lv: 2, txt: "Zerlege.", cols: 3, items: [880, 970, 370, 680, 330, 590].map(ZERL) },
    { lv: 2, txt: "Rechne halbschriftlich im Kopf.", cols: 3, items: L([[2, 520], [9, 350], [8, 590], [7, 150], [3, 850], [5, 910], [2, 4900], [6, 1100], [6, 1500]]) },
   ], more: "zerl" },
 /* S. 3 */
 { t: "Hunderter und Zehner",
   tip: { l: ["Erst mal Hunderter, dann mal Zehner.", "Dann addieren."], eq: "6 · 130 = 780<br>6 · 100 = 600<br>6 · 30 = 180<br>600 + 180 = 780" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[4, 120], [3, 230], [5, 140], [2, 340], [4, 210]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[7, 910], [3, 680], [3, 770], [9, 420], [7, 770], [2, 540]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[5, 370], [9, 920], [9, 760]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hz" },
 /* S. 4 */
 { t: "Größere Zahlen",
   tip: { l: ["Die Teilaufgaben helfen mir."], eq: "5 · 240 = 1200<br>5 · 200 = 1000<br>5 · 40 = 200<br>1000 + 200 = 1200" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[4, 380], [6, 410], [8, 240], [7, 320], [3, 290]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[4, 790], [8, 130], [2, 490], [7, 190], [8, 870], [4, 910]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[5, 280], [5, 570], [4, 390]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "hz" },
 /* S. 5 */
 { t: "Die große Zahl vorne",
   tip: { l: ["Ich zerlege die große Zahl,", "auch wenn sie vorne steht."], eq: "720 · 3 = 2160<br>700 · 3 = 2100<br>20 · 3 = 60<br>2100 + 60 = 2160" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[420, 4], [320, 5], [280, 4], [350, 3], [270, 6]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[150, 4], [220, 9], [160, 5], [950, 2], [580, 9], [480, 8]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[410, 9], [850, 9], [430, 4]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "vorne" },
 /* S. 6 */
 { t: "Tausender und Hunderter",
   tip: { l: ["Erst mal Tausender, dann mal Hunderter."], eq: "4 · 1300 = 5200<br>4 · 1000 = 4000<br>4 · 300 = 1200<br>4000 + 1200 = 5200" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[3, 1200], [2, 4200], [6, 1400], [3, 3100], [2, 2400]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[2, 3100], [2, 4700], [9, 1100], [6, 1600], [2, 4900], [3, 2300]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[3, 1600], [4, 1700], [2, 4400]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "th" },
 /* S. 7 */
 { t: "Achtung, Null!",
   tip: { l: ["Bei 1060 gibt es keine Hunderter."], eq: "7 · 1060 = 7420<br>7 · 1000 = 7000<br>7 · 60 = 420<br>7000 + 420 = 7420" },
   tasks: [
    { lv: 1, txt: "Die Teilaufgaben sind schon da.", cols: 3, items: [[4, 2030], [3, 1050], [2, 4090], [5, 1080], [6, 1010]].map(([a, b]) => HS(a, b, 1)) },
    { lv: 2, txt: "", cols: 3, items: [[2, 1080], [3, 1040], [3, 1020], [3, 2060], [8, 1050], [6, 1050]].map(([a, b]) => HS(a, b, 2)) },
    { lv: 2, txt: "", cols: 3, items: [[2, 1040]].map(([a, b]) => HS(a, b, 2)) },
   ], more: "null" },
 /* S. 8 */
 { t: "Rechne kurz",
   tip: { l: ["Kurz geht es so:"], eq: "4 · 230 = 800 + 120 = 920" },
   tasks: [
    { lv: 1, txt: "Rechne kurz. Die Hilfe steht darunter.", cols: 2, items: [[4, 230], [3, 210], [5, 140], [2, 1300], [6, 1200], [4, 2100]].map(([k, n]) => KURZ(k, n)) },
    { lv: 2, txt: "", cols: 2, items: [[8, 710], [5, 420], [5, 960], [3, 140], [4, 450], [9, 410], [9, 390], [8, 280]].map(([k, n]) => KURZ(k, n)) },
    { lv: 2, txt: "Rechne halbschriftlich im Kopf.", cols: 3, items: L([[9, 190], [9, 390], [3, 150], [9, 160], [7, 880], [6, 740], [2, 1200], [6, 1100], [2, 4900]]) },
   ], more: "kurz" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne mit Teilaufgaben.", cols: 2, items: [HS(6, 230, 2), HS(4, 1600, 2)] },
    { lv: 2, txt: "", cols: 2, items: [HS(480, 3, 2), HS(3, 2050, 2)] },
    { lv: 1, txt: "Zerlege.", cols: 3, items: [470, 3200, 2080].map(ZERL) },
    { lv: 2, txt: "Rechne kurz.", cols: 2, items: [KURZ(5, 160), KURZ(3, 2300)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: L([[4, 200], [4, 30], [3, 1000], [3, 500]]) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zerlege Zahlen in Stellenwerte.", "Ich multipliziere mit Teilaufgaben.", "Ich rechne kurz."] },
   ] },
];

const MORE = {
  zerl: { cols: 3, n: 3, gen: () => ZERL(rnd(1, 9) * 1000 + rnd(0, 9) * 100 + rnd(0, 1) * rnd(1, 9) * 10) },
  hz: { cols: 3, n: 3, gen: () => HS(rnd(2, 9), rnd(1, 9) * 100 + rnd(1, 9) * 10, 2) },
  vorne: { cols: 3, n: 3, gen: () => HS(rnd(1, 9) * 100 + rnd(1, 9) * 10, rnd(2, 9), 2) },
  th: { cols: 3, n: 3, gen: () => { const k = rnd(2, 4); return HS(k, rnd(1, Math.floor(9 / k)) * 1000 + rnd(1, 9) * 100, 2); } },
  null: { cols: 3, n: 3, gen: () => { const k = rnd(2, 4); return HS(k, rnd(1, Math.floor(9 / k)) * 1000 + rnd(1, 9) * 10, 2); } },
  kurz: { cols: 2, n: 2, gen: () => KURZ(rnd(2, 9), rnd(1, 9) * 100 + rnd(1, 9) * 10) },
};
