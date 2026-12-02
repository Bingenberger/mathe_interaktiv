/* Klasse 4 · Heft 9 F · Runden (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Rechnen_bis_1000000/F-Hefte/Heft09F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   RZS(n, u) Runden am Zahlenstrahl · NN(n, u) Nachbarn und näherer Nachbar · RD(n, u) Runden ohne Strahl */
const HEFT = {
  id: "k4heft09f", nr: "9 F", klasse: 4, version: 1,
  title: "Runden",
  sub: "Rundungsregel, Runden am Zahlenstrahl, auf Zehner, Hunderter, Tausender, gerundete Zahlen · in kleinen Schritten",
  tool: ["stt", "zs"],
  hint: "Tipp: Schau auf die Stelle rechts neben der Rundungsstelle. Bei 0, 1, 2, 3, 4 abrunden, bei 5, 6, 7, 8, 9 aufrunden.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Rundungsregel mit Nachbarzehnern → Runden am Zahlenstrahl → Runden ohne Strahl mit Blick auf die Entscheidungsstelle → Hunderter, Tausender, große Zahlen → gerundete Angaben im Alltag."],
    ["Typische Hürden", "Kinder schauen oft auf die falsche Stelle (beim Runden auf Hunderter auf die Einer). Das Unterstreichen der Stelle rechts neben der Rundungsstelle hilft. · Bei 5 wird aufgerundet, das wird oft vergessen. Am Zahlenstrahl liegt die 5 genau in der Mitte, die Regel legt fest: aufrunden."],
    ["Interaktive Umsetzung", "Statt den näheren Nachbarn einzukreisen, schreibt das Kind die gerundete Zahl. Die Entscheidungsstelle wird in der App nicht unterstrichen; dafür lohnt sich ein Blick aufs Papier oder lautes Benennen. Gerundete Wörter und passende Zahlen werden angetippt. Die freie Aufgabe „Schreibe zwei Sätze mit gerundeten Zahlen“ bleibt auf Papier oder im Gespräch."],
  ],
};
const G = fmtN, B = n => `[${G(n)}]`;
const rd = (n, u) => Math.round(n / u) * u;
const nb = (n, u) => [Math.floor(n / u) * u, Math.floor(n / u) * u + u];
const AUF = (n, u = 10) => ({ html: `<b style="font-size:20px">${G(n)}</b>`, choice: { q: "", opts: ["abrunden", "aufrunden"], ok: rd(n, u) > n ? 1 : 0, hint: "Schau auf die Einerstelle: 0 bis 4 ab, 5 bis 9 auf." }, small: true, lab: `ab oder auf ${n}` });
const NN = (n, u) => { const [a, b] = nb(n, u); return { e: [`${B(a)} < ${G(n)} < ${B(b)}`, `näher an ${B(rd(n, u))}`], small: true, lab: `Nachbarn ${n}` }; };
const RZS = (n, u) => { const [a, b] = nb(n, u); return { ...ZS(a, b, [`=${n}`], { lab: [a, b], step: u / 10 }), e: [`${G(n)} ≈ ${B(rd(n, u))}`] }; };
const RD = u => n => ({ e: [`${G(n)} ≈ ${B(rd(n, u))}`] });
const GG = (t, gerundet) => ({ html: `<div class="sbox">${t}</div>`, choice: { q: "", opts: ["gerundet", "genau"], ok: gerundet ? 0 : 1, hint: "Wörter wie ungefähr, etwa, fast, rund zeigen: gerundet." }, lab: t });
const WOERTER = (satz, wort) => { const w = satz.split(" "); return { bw: BW(w.map(txt => ({ txt })), w.findIndex(x => x === wort)), lab: satz }; };

const PAGES = [
 /* S. 2 */
 { t: "Die Rundungsregel",
   tip: { l: ["Bei 0, 1, 2, 3, 4 wird abgerundet.", "Bei 5, 6, 7, 8, 9 wird aufgerundet."], zs: ZS(320, 330, ["=322", "=327"], { lab: [320, 330] }), eq: "322 ≈ 320 · 327 ≈ 330" },
   tasks: [
    { lv: 1, txt: "Abrunden oder aufrunden? Schau auf die Einerstelle.", cols: 3, items: [322, 327, 541, 465, 218, 893, 734, 609, 155].map(n => AUF(n)) },
    { lv: 1, txt: "Schreibe die Nachbarzehner. Welcher liegt näher?", cols: 2, items: [322, 327, 541, 468, 213, 896].map(n => NN(n, 10)) },
    { lv: 2, txt: "", cols: 2, items: [638, 827, 131, 161, 809, 849, 595, 534].map(n => NN(n, 10)) },
    { lv: 2, txt: "Abrunden oder aufrunden?", cols: 3, items: [208, 902, 795, 321, 525, 294, 345, 283, 682].map(n => AUF(n)) },
   ], more: "auf" },
 /* S. 3 */
 { t: "Runden auf Zehner am Zahlenstrahl",
   tip: { l: ["Liegt die Zahl näher am kleinen oder am großen Zehner?"], zs: ZS(710, 720, ["=717"], { lab: [710, 720] }), eq: "717 ≈ 720" },
   tasks: [
    { lv: 1, txt: "Runde auf Zehner.", cols: 2, items: [717, 163, 136, 571, 854, 325].map(n => RZS(n, 10)) },
    { lv: 2, txt: "", cols: 2, items: [482, 249, 908, 459, 614, 105].map(n => RZS(n, 10)) },
    { lv: 2, txt: "", cols: 2, items: [848, 685, 392].map(n => RZS(n, 10)) },
   ], more: "rzs10" },
 /* S. 4 */
 { t: "Runden auf Zehner",
   tip: { l: ["Ich schaue auf die Einerstelle.", "254: Die Einerstelle ist 4, also abrunden."], eq: "254 ≈ 250" },
   tasks: [
    { lv: 1, txt: "Runde auf Zehner. Schau auf die Einerstelle.", cols: 3, items: [254, 106, 471, 293, 6047, 1689, 5914, 9315, 3852, 7128, 4405, 2996].map(RD(10)) },
    { lv: 2, txt: "", cols: 3, items: [1169, 8604, 3712, 1537, 2443, 1583, 8948, 7907, 5855, 5623, 6389, 2043].map(RD(10)) },
    { lv: 2, txt: "", cols: 3, items: [3648, 2154, 7807, 1298, 3199, 6086, 9922, 7048, 9566].map(RD(10)) },
   ], more: "rd10" },
 /* S. 5 */
 { t: "Runden auf Hunderter am Zahlenstrahl",
   tip: { l: ["Auf Hunderter runden:", "Ich schaue auf die Zehnerstelle."], zs: ZS(100, 200, ["=128", "=165"], { lab: [100, 200], step: 10 }), eq: "128 ≈ 100 · 165 ≈ 200" },
   tasks: [
    { lv: 1, txt: "Schreibe die Nachbarhunderter. Welcher liegt näher?", cols: 2, items: [128, 165, 451, 738, 249, 862].map(n => NN(n, 100)) },
    { lv: 1, txt: "Runde auf Hunderter.", cols: 2, items: [128, 151, 174, 435, 478, 712].map(n => RZS(n, 100)) },
    { lv: 2, txt: "", cols: 2, items: [914, 581, 114, 440, 139, 723].map(n => RZS(n, 100)) },
   ], more: "rzs100" },
 /* S. 6 */
 { t: "Runden auf Hunderter",
   tip: { l: ["Ich schaue auf die Zehnerstelle.", "4271: Die Zehnerstelle ist 7, also aufrunden."], eq: "4271 ≈ 4300" },
   tasks: [
    { lv: 1, txt: "Runde auf Hunderter. Schau auf die Zehnerstelle.", cols: 3, items: [830, 555, 192, 417, 4271, 3829, 6342, 5735, 9468, 2104, 7650, 1949].map(RD(100)) },
    { lv: 2, txt: "", cols: 3, items: [65358, 36291, 6766, 38216, 1662, 55215, 92136, 87022, 8482, 8448, 58523, 35811].map(RD(100)) },
    { lv: 2, txt: "", cols: 3, items: [95952, 46982, 20017, 94097, 22355, 40091].map(RD(100)) },
   ], more: "rd100" },
 /* S. 7 */
 { t: "Runden auf Tausender",
   tip: { l: ["Auf Tausender runden:", "Ich schaue auf die Hunderterstelle."], zs: ZS(3000, 4000, ["=3601"], { lab: [3000, 4000], step: 100 }), eq: "3601 ≈ 4000" },
   tasks: [
    { lv: 1, txt: "Runde auf Tausender.", cols: 2, items: [3601, 8257, 2594, 5394, 7120, 6850].map(n => RZS(n, 1000)) },
    { lv: 2, txt: "Schau auf die Hunderterstelle und runde.", cols: 3, items: [11034, 97462, 37718, 54822, 306530, 724100].map(RD(1000)) },
    { lv: 2, txt: "", cols: 3, items: [146679, 501347, 731928, 753667, 364829, 377485, 670351, 483503, 964849].map(RD(1000)) },
   ], more: "rd1000" },
 /* S. 8 */
 { t: "Große Zahlen runden",
   tip: { l: ["Auf Zehntausender: Ich schaue auf die Tausenderstelle.", "Auf Hunderttausender: Ich schaue auf die Zehntausenderstelle."], r: ["81 206: Die Tausenderstelle ist 1, also abrunden."], eq: "81 206 ≈ 80 000" },
   tasks: [
    { lv: 1, txt: "Runde auf Zehntausender.", cols: 2, items: [81206, 65302].map(n => RZS(n, 10000)) },
    { lv: 1, txt: "", cols: 3, items: [23718, 50199, 89030, 17902, 42845, 76250].map(RD(10000)) },
    { lv: 2, txt: "Runde auf Hunderttausender.", cols: 2, items: [156189, 507666].map(n => RZS(n, 100000)) },
    { lv: 2, txt: "", cols: 3, items: [442835, 360001, 620940, 739384, 110316, 681047].map(RD(100000)) },
    { lv: 3, txt: "Runde auf Zehntausender.", cols: 3, items: [74547, 205903, 562296, 193859, 699766, 203971].map(RD(10000)) },
   ], more: "rdg" },
 /* S. 9 */
 { t: "Gerundet oder genau?",
   tip: { l: ["Wörter wie ungefähr, etwa, fast, rund zeigen:", "Die Zahl ist gerundet."] },
   tasks: [
    { lv: 1, txt: "Gerundet oder genau? Tippe an.", cols: 2, items: [["Mein Schulweg ist ungefähr 2 km lang.", 1], ["Unsere Klasse hat 26 Kinder.", 0], ["Im Stadion waren fast 40 000 Zuschauer.", 1], ["Der Ball kostet 19,99 €.", 0], ["Bis zu den Ferien sind es noch etwa 3 Wochen.", 1], ["Mein Rucksack wiegt ungefähr 4 kg.", 1]].map(([t, g]) => GG(t, g)) },
    { lv: 2, txt: "Welche Zahlen ergeben gerundet auf Hunderter 500? Tippe sie an.", cols: 1, items: [{ bw: BW([449, 450, 512, 551, 498, 549, 405, 470].map(n => ({ txt: String(n) })), [1, 2, 4, 5, 7]), lab: "gerundet 500" }] },
    { lv: 2, txt: "Tippe das Wort an, das zeigt: Die Zahl ist gerundet.", cols: 1, items: [WOERTER("Der Elefant wiegt etwa 5000 kg.", "etwa"), WOERTER("Im Kino waren fast 300 Kinder.", "fast"), WOERTER("Die Stadt hat rund 80 000 Einwohner.", "rund")] },
   ] },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Runde auf Zehner.", cols: 3, items: [348, 5672, 9415].map(RD(10)) },
    { lv: 1, txt: "Runde auf Hunderter.", cols: 3, items: [1251, 4738, 7960].map(RD(100)) },
    { lv: 2, txt: "Runde auf Tausender.", cols: 3, items: [8499, 63500, 24981].map(RD(1000)) },
    { lv: 2, txt: "Schreibe die Nachbarhunderter.", cols: 2, items: [362, 5478].map(n => NN(n, 100)) },
    { lv: 2, txt: "Runde auf Hunderter.", cols: 2, items: [436, 582, 917].map(n => RZS(n, 100)) },
    { lv: 1, txt: "Gerundet oder genau?", cols: 2, items: [GG("Ich habe genau 12 Murmeln.", 0), GG("Im Bad waren etwa 500 Leute.", 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Rundungsregel.", "Ich runde auf Zehner, Hunderter und Tausender.", "Ich erkenne gerundete Zahlen."] },
   ] },
];

const MORE = {
  auf: { cols: 3, n: 3, gen: () => AUF(rnd(101, 989)) },
  rzs10: { cols: 2, n: 2, gen: () => { let n; do n = rnd(101, 989); while (n % 10 === 0); return RZS(n, 10); } },
  rd10: { cols: 3, n: 3, gen: () => RD(10)(rnd(1001, 9989)) },
  rzs100: { cols: 2, n: 2, gen: () => { let n; do n = rnd(11, 98) * 10; while (n % 100 === 0); return RZS(n, 100); } },
  rd100: { cols: 3, n: 3, gen: () => RD(100)(rnd(1001, 99989)) },
  rd1000: { cols: 3, n: 3, gen: () => RD(1000)(rnd(10001, 999989)) },
  rdg: { cols: 3, n: 3, gen: () => RD(rnd(0, 1) ? 10000 : 100000)(rnd(100001, 899999)) },
};
