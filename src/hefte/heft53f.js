/* Heft 53 F · Daten und Zufall (Förderheft Sachrechnen, lila Eule)
   Quelle: Mathe2_Heft53F_Daten_und_Zufall.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   STRICH/STRICHL = Strichliste · KOMBI = Möglichkeiten · RAD/RADL = Glücksrad */
const HEFT = {
  id: "heft53f", nr: "53 F", version: 1,
  title: "Daten und Zufall",
  sub: "Strichlisten, Säulendiagramme, Kombinieren und Glücksrad · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Zähle in Fünferbündeln: 5, 10 … dann einzeln weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen und bei den Größen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Ein Glücksrad aus Pappe und ausgeschnittene Kleidungsstücke helfen."],
    ["Aufbau", "Strichlisten lesen und schreiben → Säulendiagramm ablesen → Kombinieren mit 2 × 2, dann 3 × 2 → Glücksrad mit zwei Farben."],
    ["Typische Hürden", "Beim Bündel wird der Querstrich nicht mitgezählt. · Säulen werden durch Zählen der Kästchen statt Ablesen bestimmt (auch richtig, aber langsam). · Beim Kombinieren werden Möglichkeiten doppelt gemalt: geordnet vorgehen. · „Kommt wohl“ wird als „kommt sicher“ verstanden: ausprobieren."],
    ["Interaktive Umsetzung", "Strichliste: „＋ Strich“ antippen. Kombinieren: oben und unten tippen, bis das gewünschte Teil erscheint. Glücksrad anmalen: Felder antippen; jede Färbung, bei der Blau mehr Felder hat als Gelb, ist richtig."],
  ],
};
const ZAEHL = (n, ex) => ({ strich: STRICH(n), e: [ex ? `${n}` : `[${n}]`], ex, lab: `Striche ${n}` });
const ZEICH = n => ({ html: `<b style="font-size:20px">${n}</b>`, strich: STRICHL(n), lab: `Strichliste ${n}` });
const SAEULE = (data, max = 10) => { const W = 50 * data.length + 40, H = 170, y = v => 140 - v * 120 / max;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W * 1.6}" style="max-width:100%">`;
  for (let v = 0; v <= max; v += 2) s += `<line x1="30" x2="${W - 5}" y1="${y(v)}" y2="${y(v)}" stroke="#ccc"/><text x="24" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`;
  data.forEach(([n, v], i) => { const x = 40 + i * 50; s += `<rect x="${x}" y="${y(v)}" width="30" height="${140 - y(v)}" fill="#5b9bd5" stroke="#3a6f9e"/><text x="${x + 15}" y="156" text-anchor="middle" font-size="11">${n}</text>`; });
  return s + `<line x1="30" x2="${W - 5}" y1="140" y2="140" stroke="#333"/></svg>`; };
const OBST = [["Apfel", 5], ["Banane", 8], ["Kiwi", 2], ["Birne", 4]];
const WOHL = (cols, opts, ok) => ({ rad: RAD(cols), choice: { q: "", opts, ok, hint: "Das größere Feld kommt wohl häufiger." }, lab: `Glücksrad ${opts[ok]}` });

const PAGES = [
 /* S. 2 */
 { t: "Strichlisten", foot: "In Fünferbündeln zählen: 5, 10, und dann einzeln weiter.",
   tip: { l: ["Vier Striche, der fünfte quer: Das sind 5."], vis: { strich: STRICH(5) } },
   tasks: [
    { lv: 1, txt: "Wie viele sind es?", cols: 3, items: [3, 5, 6, 8, 10, 12].map((n, i) => ZAEHL(n, i === 0)) },
    { lv: 1, txt: "Mache eine Strichliste.", cols: 3, items: [4, 7, 11].map(ZEICH) },
    { lv: 2, txt: "Die Kinder nennen ihr Lieblingstier. Mache eine Strichliste und zähle.", cols: 1, items: [{ html: '<div class="sbox">Hund, Katze, Hund, Hund, Maus, Katze, Hund, Maus, Hund, Katze, Hund</div>' }, ...[["Hund", 6], ["Katze", 3], ["Maus", 2]].map(([t, n]) => ({ html: `<b style="font-size:18px;min-width:60px;display:inline-block">${t}</b>`, strich: STRICHL(n), e: [`Anzahl: [${n}]`], row: true, lab: `Tier ${t}` }))] },
   ], more: "strich" },
 /* S. 3 */
 { t: "Diagramm lesen", foot: "Mit dem Lineal waagerecht von der Säule zur Zahl fahren.",
   tip: { l: ["Ich lese oben an der Säule ab."], eq: SAEULE([["Apfel", 5]], 6) },
   tasks: [
    { lv: 1, txt: "Das Lieblingsobst der Kinder. Lies ab.", cols: 1, items: [{ html: SAEULE(OBST) }, ...OBST.map(([n, v], i) => ({ e: [i ? `${n}: [${v}] Kinder` : `${n}: ${v} Kinder`], ex: i === 0, small: true }))] },
    { lv: 1, txt: "Welches Obst mögen die meisten Kinder?", cols: 1, items: [{ e: ["[Banane]"] }] },
    { lv: 1, txt: "Welches Obst mögen die wenigsten Kinder?", cols: 1, items: [{ e: ["[Kiwi]"] }] },
    { lv: 2, txt: "Wie viele Kinder mögen Äpfel und Birnen zusammen?", cols: 1, items: [{ e: ["[5] + [4] = [9]"] }] },
    { lv: 3, txt: "Wie viele Kinder mögen Bananen mehr als Kiwis?", cols: 1, items: [{ e: ["[8] − [2] = [6]"] }] },
   ], more: "diagramm" },
 /* S. 4 */
 { t: "Kombinieren", foot: "Geordnet vorgehen: erst alle mit dem blauen Hemd.",
   tip: { l: ["Blaues Hemd, schwarze Hose."], vis: { kombi: { ...KOMBI([["hemd", "b"]], [["hose", "#444"]]), mode: "show" } }, r: ["Blaues Hemd, braune Hose."] },
   tasks: [
    { lv: 1, txt: "2 Hemden (blau, gelb) und 2 Hosen (schwarz, braun). Stelle alle Möglichkeiten zusammen.", cols: 1, items: [{ kombi: KOMBI([["hemd", "b"], ["hemd", "y"]], [["hose", "#444"], ["hose", "br"]]), e: ["Es gibt [4] Möglichkeiten."], lab: "Kombi 2×2" }] },
    { lv: 2, txt: "Jetzt gibt es auch ein grünes Hemd.", cols: 1, items: [{ kombi: KOMBI([["hemd", "b"], ["hemd", "y"], ["hemd", "g"]], [["hose", "#444"], ["hose", "br"]]), e: ["Es gibt [6] Möglichkeiten."], lab: "Kombi 3×2" }] },
    { lv: 2, txt: "Lege mit den zwei Karten Zahlen. Schreibe beide Zahlen auf: die kleinere zuerst.", cols: 2, items: [{ html: '<span class="zk">1</span> <span class="zk">2</span>', e: ["[12] und [21]"] }, { html: '<span class="zk">3</span> <span class="zk">5</span>', e: ["[35] und [53]"] }] },
    { lv: 3, txt: "Es gibt 2 Hemden und 3 Hosen. Wie viele Möglichkeiten gibt es?", cols: 1, items: [{ e: ["Es gibt [6] Möglichkeiten."] }] },
   ], more: "kombi" },
 /* S. 5 */
 { t: "Glücksrad", foot: "Mit einem Glücksrad aus Pappe ausprobieren. Auch das kleine Feld kann kommen, aber seltener.",
   tip: { l: ["Das große Feld kommt wohl häufiger."], vis: { rad: RAD([["b", 1], ["y", 3]]) } },
   tasks: [
    { lv: 1, mat: true, txt: "Welche Farbe kommt wohl häufiger? Tippe an.", cols: 2, items: [WOHL([["b", 3], ["g", 1]], ["Blau", "Grün"], 0), WOHL([["y", 1], ["g", 2]], ["Gelb", "Grün"], 1), WOHL([["b", 1], ["y", 4]], ["Blau", "Gelb"], 1), WOHL([["g", 2], ["b", 1]], ["Grün", "Blau"], 0)] },
    { lv: 2, txt: "Male so an: Blau kommt wohl häufiger als Gelb.", cols: 1, items: [{ rad: RADL(4, "b", "y"), lab: "Rad anmalen" }] },
    { lv: 2, txt: "Kann Grün kommen? Tippe an.", cols: 1, items: [{ rad: RAD([["y", 1], ["b", 1]]), choice: { q: "", opts: ["ja", "nein"], ok: 1, hint: "Gibt es ein grünes Feld?" } }] },
   ], more: "rad" },
 /* S. 6 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele sind es?", cols: 2, items: [ZAEHL(7), ZAEHL(9)] },
    { lv: 1, txt: "Lies ab: Wie viele Kinder mögen Äpfel?", cols: 1, items: [{ html: SAEULE([["Apfel", 6], ["Kiwi", 3]], 8), e: ["[6] Kinder"] }] },
    { lv: 1, txt: "Welche Farbe kommt wohl häufiger?", cols: 1, items: [WOHL([["y", 1], ["g", 3]], ["Gelb", "Grün"], 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese Strichlisten.", "Ich lese ein Diagramm.", "Ich finde Möglichkeiten.", "Ich sage, was wohl häufiger kommt."] },
   ] },
];

const MORE = {
  strich: { cols: 3, n: 3, gen: () => ZAEHL(rnd(2, 16)) },
  diagramm: { cols: 1, n: 1, gen: () => { const d = [["Rot", rnd(1, 9)], ["Blau", rnd(1, 9)], ["Grün", rnd(1, 9)]]; const i = rnd(0, 2); return { html: SAEULE(d), e: [`${d[i][0]}: [${d[i][1]}] Kinder`] }; } },
  kombi: { cols: 1, n: 1, gen: () => { const a = rnd(2, 3), b = rnd(2, 3); return { e: [`${a} Hemden und ${b} Hosen: Es gibt [${a * b}] Möglichkeiten.`] }; } },
  rad: { cols: 2, n: 2, gen: () => { const a = rnd(1, 4); let b; do b = rnd(1, 4); while (b === a); return WOHL([["b", a], ["y", b]], ["Blau", "Gelb"], a > b ? 0 : 1); } },
};
