/* Klasse 4 · Heft 32 F · Runden und Daten (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft32F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Strichlisten (STRICH/STRICHL), SAEULE-SVG und Balken (GMU) wie K3 35F. Große Zahlen werden ohne Leerzeichen eingegeben. */
const HEFT = {
  id: "k4heft32f", nr: "32 F", klasse: 4, version: 1,
  title: "Runden und Daten",
  sub: "Runden auf Zehner bis Hunderttausender, Strichlisten, Säulen-, Balken- und Kreisdiagramme, eine Umfrage · in kleinen Schritten",
  tool: ["stt", "zs"],
  hint: "Tipp: Ich schaue auf die Ziffer rechts neben der Rundungsstelle. 0 bis 4: abrunden, 5 bis 9: aufrunden.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Stellentafel und Zahlenstrahl bleiben jederzeit erlaubt."],
    ["Aufbau", "Runden auf Zehner → Hunderter und Tausender mit Hilfe (Ziffer rechts daneben) → große Zahlen → Strichlisten → Säulen zeichnen nach Tabelle → Diagramme lesen (Säulen, Balken, Kreis) → eigene Umfrage."],
    ["Typische Hürden", "Beim Runden schauen viele Kinder auf die falsche Stelle. Die Ziffer rechts neben der Rundungsstelle einkreisen lassen. · Beim Diagrammlesen hilft ein Lineal, um waagerecht zur Skala zu gehen."],
    ["Interaktive Umsetzung", "Beim Runden in Schritten werden Ziffer, ab/auf und Ergebnis nacheinander eingetragen. Große Zahlen werden ohne Leerzeichen eingegeben. Strichlisten entstehen durch Antippen von „＋ Strich“. Säulen und Balken werden als Kästchenreihen angemalt (in der App waagerecht). Die eigene Umfrage bleibt eine Aufgabe für Heft und Klasse."],
  ],
};
const G = fmtN;
const RD = (n, s) => Math.round(n / s) * s;
const R = s => n => ({ e: [`${G(n)} ≈ [${RD(n, s)}]`] });
const NAME = { 100: "Hundertern", 1000: "Tausendern", 10000: "Zehntausendern", 100000: "Hunderttausendern" };
const RSTEP = s => n => { const d = Math.floor(n / (s / 10)) % 10;
  return { e: [`${G(n)}: Ziffer rechts neben den ${NAME[s]}: [${d}]`, `→ [${d >= 5 ? "auf" : "ab"}] → [${RD(n, s)}]`], small: true, lab: `Runden ${n}`, gorder: [[0, "Suche die Ziffer rechts daneben."], [1, "Ab oder auf? Dann runde."]] }; };
const WELCHE = (ziel, s, list) => ({ bw: BW(list.map(n => ({ html: `<b style="font-size:17px">${G(n)}</b>` })), list.map((n, i) => RD(n, s) === ziel ? i : -1).filter(i => i >= 0)), lab: `gerundet ${ziel}` });
const ZAEHL = n => ({ strich: STRICH(n), e: [`[${n}]`], lab: `Striche ${n}` });
const ZEICH = n => ({ html: `<b style="font-size:20px">${n}</b>`, strich: STRICHL(n), lab: `Strichliste ${n}` });
const SAEULE = (data, max = 10, st = 2) => { const W = 55 * data.length + 40, y = v => 140 - v * 120 / max;
  let s = `<svg viewBox="0 0 ${W} 170" width="${W * 1.5}" style="max-width:100%" aria-hidden="true">`;
  for (let v = 0; v <= max; v += st) s += `<line x1="30" x2="${W - 5}" y1="${y(v)}" y2="${y(v)}" stroke="#ddd"/><text x="24" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`;
  data.forEach(([n, v], i) => { const x = 40 + i * 55; s += `<rect x="${x}" y="${y(v)}" width="30" height="${140 - y(v)}" fill="#5b9bd5" stroke="#3a6f9e"/><text x="${x + 15}" y="156" text-anchor="middle" font-size="11">${n}</text>`; });
  return s + `<line x1="30" x2="${W - 5}" y1="140" y2="140" stroke="#333"/></svg>`; };
const BALKEN = data => { const W = 300, x = v => 50 + v * 24;
  let s = `<svg viewBox="0 0 ${W + 10} ${data.length * 30 + 30}" width="${(W + 10) * 1.4}" style="max-width:100%" aria-hidden="true">`;
  for (let v = 0; v <= 10; v++) s += `<line x1="${x(v)}" x2="${x(v)}" y1="4" y2="${data.length * 30 + 8}" stroke="#ddd"/><text x="${x(v)}" y="${data.length * 30 + 22}" text-anchor="middle" font-size="10">${v}</text>`;
  data.forEach(([n, v], i) => { s += `<text x="44" y="${i * 30 + 24}" text-anchor="end" font-size="12">${n}</text><rect x="50" y="${i * 30 + 10}" width="${v * 24}" height="20" fill="#7cbf5a" stroke="#4d8a33"/>`; });
  return s + `</svg>`; };
const KREIS = `<svg viewBox="0 0 120 120" width="150" aria-hidden="true"><path d="M60 60 L60 5 A55 55 0 0 1 60 115 Z" fill="#5b9bd5" stroke="#fff" stroke-width="2"/><path d="M60 60 L60 115 A55 55 0 0 1 5 60 Z" fill="#f2cf4f" stroke="#fff" stroke-width="2"/><path d="M60 60 L5 60 A55 55 0 0 1 60 5 Z" fill="#7cbf5a" stroke="#fff" stroke-width="2"/><text x="85" y="64" font-size="12" text-anchor="middle">Zoo</text><text x="32" y="92" font-size="12" text-anchor="middle">Kino</text><text x="32" y="38" font-size="12" text-anchor="middle">Wald</text></svg>`;
const BAR = (name, n, c = "b", len = 10) => ({ html: `<b style="min-width:72px;display:inline-block">${name}: ${n}</b>`, gmu: GMU(["1".repeat(n) + "0".repeat(len - n)], 0, c), row: true, lab: `Balken ${name}` });
const TAB = rows => `<table class="tabw"><tr><th>${rows[0][0]}</th><th>Anzahl</th></tr>${rows.slice(1).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;

const PAGES = [
 /* S. 2 */
 { t: "Runden auf Zehner",
   tip: { l: ["Bei 0, 1, 2, 3, 4 runde ich ab.", "Bei 5, 6, 7, 8, 9 runde ich auf."], eq: "43 ≈ 40 · 47 ≈ 50 · 45 ≈ 50" },
   tasks: [
    { lv: 1, txt: "Runde auf Zehner.", cols: 3, items: [43, 47, 65, 21, 98, 154, 386, 712, 995].map(R(10)) },
    { lv: 1, txt: "Welche Zahlen ergeben gerundet 50? Tippe an.", cols: 1, items: [WELCHE(50, 10, [46, 54, 44, 55, 50, 49])] },
    { lv: 2, txt: "Runde auf Zehner.", cols: 3, items: [76, 33, 58, 102, 249, 871, 15, 64, 499, 88, 1234, 305].map(R(10)) },
   ], more: "r10" },
 /* S. 3 */
 { t: "Runden auf Hunderter und Tausender",
   tip: { l: ["Auf Hunderter runden:", "Ich schaue auf die Zehnerziffer."], eq: "348 ≈ 300 · 362 ≈ 400" },
   tasks: [
    { lv: 1, txt: "Runde auf Hunderter.", cols: 2, items: [348, 762, 1450, 2938].map(RSTEP(100)) },
    { lv: 1, txt: "Runde auf Tausender.", cols: 2, items: [4380, 6720, 12499, 38500].map(RSTEP(1000)) },
    { lv: 2, txt: "Runde auf Hunderter.", cols: 3, items: [451, 1349, 2780, 612, 3950, 7049, 199, 4555, 8820].map(R(100)) },
    { lv: 2, txt: "Runde auf Tausender.", cols: 3, items: [2499, 5500, 14200, 7650, 21480, 9999].map(R(1000)) },
   ], more: "r100" },
 /* S. 4 */
 { t: "Große Zahlen runden",
   tip: { l: ["Bei großen Zahlen runde ich genauso.", "Ich schaue immer auf die Stelle rechts daneben."], eq: "2 142 903 ≈ 2 100 000<br><small>auf Hunderttausender</small>" },
   tasks: [
    { lv: 1, txt: "Runde auf Zehntausender.", cols: 1, items: [638117, 864046, 349518, 1095480].map(RSTEP(10000)) },
    { lv: 2, txt: "Runde auf Hunderttausender.", cols: 2, items: [2142903, 1806752, 864046, 349518].map(R(100000)) },
    { lv: 2, txt: "Runde auf Zehntausender.", cols: 2, items: [45612, 128700, 999999, 354999, 73050, 615001].map(R(10000)) },
    { lv: 2, txt: "Welche Zahlen ergeben auf Zehntausender gerundet 100 000? Tippe an.", cols: 1, items: [WELCHE(100000, 10000, [96500, 104999, 149000, 95000, 105000])] },
   ], more: "rgross" },
 /* S. 5 */
 { t: "Strichlisten",
   tip: { l: ["Vier Striche und ein Querstrich sind 5.", "So zähle ich schneller."], vis: { strich: STRICH(7) }, eq: "7" },
   tasks: [
    { lv: 1, txt: "Zähle die Striche.", cols: 3, items: [["Fußball", 14], ["Schwimmen", 8], ["Turnen", 6], ["Reiten", 11], ["Tanzen", 9]].map(([n, k]) => ({ ...ZAEHL(k), e: [`${n}: [${k}]`] })) },
    { lv: 1, txt: "Mache eine Strichliste.", cols: 3, items: [4, 10, 13].map(ZEICH) },
    { lv: 2, txt: "Lieblingsfarben der Klasse 4a. Zähle.", cols: 2, items: [["Rot", 7], ["Blau", 12], ["Grün", 5], ["Gelb", 9]].map(([n, k]) => ({ ...ZAEHL(k), e: [`${n}: [${k}]`] })) },
    { lv: 2, txt: "Wie viele Kinder sind es zusammen?", cols: 1, items: [{ e: ["7 + 12 + 5 + 9 = [33]"] }] },
   ], more: "strich" },
 /* S. 6 */
 { t: "Säulen zeichnen",
   tip: { l: ["Die Säule geht so hoch wie die Anzahl.", "In der App male ich die Kästchen von links an."] },
   tasks: [
    { lv: 1, txt: "Haustiere in der Klasse 4b. Male die Säulen.", cols: 1, items: [{ html: TAB([["Tier"], ["Hund", 8], ["Katze", 6], ["Hase", 3], ["Fisch", 5], ["Vogel", 2]]), lab: "Tabelle Haustiere" }, ...[["Hund", 8], ["Katze", 6], ["Hase", 3], ["Fisch", 5], ["Vogel", 2]].map(([n, k]) => BAR(n, k))] },
    { lv: 2, txt: "Lieblingsobst. Male die Säulen.", cols: 1, items: [["Apfel", 9, "r"], ["Banane", 7, "y"], ["Kiwi", 3, "g"], ["Birne", 5, "g"]].map(([n, k, c]) => BAR(n, k, c)) },
   ] },
 /* S. 7 */
 { t: "Säulendiagramm lesen",
   tip: { l: ["Ich gehe vom oberen Ende der Säule", "waagerecht nach links zur Zahl."] },
   tasks: [
    { lv: 1, txt: "So viele Kinder kamen mit dem Fahrrad zur Schule.", cols: 1, items: [{ html: SAEULE([["Mo", 12], ["Di", 9], ["Mi", 16], ["Do", 11], ["Fr", 5]], 20, 5), e: ["Wie viele am Montag? [12]", "Am meisten: [Mittwoch]", "Am wenigsten: [Freitag]", "Mittwoch mehr als Dienstag: [7]"], small: true, lab: "Fahrrad" }] },
    { lv: 2, txt: "So viele Regentage gab es.", cols: 1, items: [{ html: SAEULE([["Jan", 6], ["Feb", 4], ["Mär", 9], ["Apr", 12]], 14, 2), e: ["Regentage im März: [9]", "Januar und Februar zusammen: [10]"], small: true, lab: "Regentage" }] },
   ] },
 /* S. 8 */
 { t: "Balken und Kreis",
   tip: { l: ["Ein Balkendiagramm liegt quer.", "Ich lese unten an der Skala ab."] },
   tasks: [
    { lv: 1, txt: "Wie viele Bücher hat jedes Kind gelesen?", cols: 1, items: [{ html: BALKEN([["Ida", 6], ["Max", 4], ["Ben", 9], ["Lea", 6]]), e: ["Max: [4]", "Die meisten: [Ben]", "Zusammen: [25]"], small: true, lab: "Bücher" }] },
    { lv: 2, txt: "Wie haben die Kinder abgestimmt?", cols: 1, items: [{ html: KREIS, e: ["Gewonnen hat:"], choice: { q: "", opts: ["Wald", "Zoo", "Kino"], ok: 1 }, small: true, lab: "Kreis gewonnen" }, { e: ["Der Teil für Zoo ist"], choice: { q: "", opts: ["ein Viertel", "die Hälfte", "alles"], ok: 1 }, small: true, lab: "Kreis Hälfte" }, { e: ["Kino und Wald sind"], choice: { q: "", opts: ["gleich groß", "verschieden groß"], ok: 0 }, small: true, lab: "Kreis gleich" }] },
    { lv: 2, txt: "Male die Balken: Rot 3, Blau 8, Grün 5.", cols: 1, items: [["Rot", 3, "r"], ["Blau", 8, "b"], ["Grün", 5, "g"]].map(([n, k, c]) => BAR(n, k, c)) },
   ] },
 /* S. 9 */
 { t: "Eine Umfrage machen",
   tip: { l: ["1. Frage stellen. 2. Strichliste machen.", "3. Tabelle schreiben. 4. Diagramm zeichnen."] },
   tasks: [
    { lv: 1, mat: true, txt: "Frage in deiner Klasse: Was ist deine Lieblingsfarbe?", cols: 1, items: [{ e: ["Mache im Heft eine Strichliste:", "Rot, Blau, Grün, Gelb."] }] },
    { lv: 2, txt: "So hat eine andere Klasse geantwortet. Zähle und male die Balken.", cols: 2, items: [["Rot", 6], ["Blau", 9], ["Grün", 4], ["Gelb", 7]].map(([n, k]) => ({ ...ZAEHL(k), e: [`${n}: [${k}]`] })) },
    { lv: 2, txt: "", cols: 1, items: [["Rot", 6, "r"], ["Blau", 9, "b"], ["Grün", 4, "g"], ["Gelb", 7, "y"]].map(([n, k, c]) => BAR(n, k, c)) },
   ] },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Runde.", cols: 3, items: [{ e: ["47 ≈ [50] (Z)"] }, { e: ["352 ≈ [350] (Z)"] }, { e: ["352 ≈ [400] (H)"] }] },
    { lv: 1, txt: "Zähle die Striche.", cols: 1, items: [ZAEHL(12)] },
    { lv: 2, txt: "Lies ab.", cols: 1, items: [{ html: BALKEN([["Hund", 6], ["Katze", 9]]), e: ["Katze: [9]", "Hund: [6]"], small: true, lab: "Test Balken" }] },
    { lv: 2, txt: "Male die Säulen: A = 4, B = 7, C = 2.", cols: 1, items: [["A", 4], ["B", 7], ["C", 2]].map(([n, k]) => BAR(n, k, "b", 8)) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich runde Zahlen.", "Ich zähle Strichlisten.", "Ich lese und zeichne Diagramme."] },
   ] },
];

const MORE = {
  r10: { cols: 3, n: 3, gen: () => R(10)(rnd(11, 999)) },
  r100: { cols: 3, n: 3, gen: () => Math.random() < .5 ? R(100)(rnd(101, 9999)) : R(1000)(rnd(1001, 49999)) },
  rgross: { cols: 2, n: 2, gen: () => R(10000)(rnd(10001, 999999)) },
  strich: { cols: 3, n: 3, gen: () => ZAEHL(rnd(3, 19)) },
};
