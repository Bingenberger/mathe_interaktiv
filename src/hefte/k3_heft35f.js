/* Klasse 3 · Heft 35 F · Daten, Zufall und Kombinieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft35F_Daten_Zufall_Kombinieren_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft35f", nr: "35 F", klasse: 3, version: 1,
  title: "Daten, Zufall und Kombinieren",
  sub: "Strichlisten, Diagramme, sicher – möglich – unmöglich, Möglichkeiten finden · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Zähle in Fünferbündeln. Bei Zufall: Welche Kugeln sind im Glas?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen mehr Zeit und mehr Struktur brauchen. Echte Kugeln im Säckchen und ein Glücksrad aus Pappe helfen."],
    ["Aufbau", "Strichlisten lesen → zeichnen → Säulendiagramme lesen → Diagramme zeichnen → sicher/unmöglich → möglich → wahrscheinlich → Kombinieren."],
    ["Typische Hürden", "Beim Strichlistenzeichnen wird der fünfte Strich als senkrechter Strich gesetzt. Bei Zufallsexperimenten erwarten Kinder, dass „möglich“ auch „sicher bald“ bedeutet."],
    ["Interaktive Umsetzung", "Strichlisten: „＋ Strich“ antippen. Diagramme zeichnen: Kästchen von links antippen (die Säulen liegen in der App waagerecht). Kombinieren: oben und unten tippen, bis das gewünschte Teil erscheint."],
  ],
};
const ZAEHL = n => ({ strich: STRICH(n), e: [`[${n}]`], lab: `Striche ${n}` });
const ZEICH = n => ({ html: `<b style="font-size:20px">${n}</b>`, strich: STRICHL(n), lab: `Strichliste ${n}` });
const L = l => l.map(ZAEHL);
const SAEULE = (data, max = 10) => { const W = 55 * data.length + 40, y = v => 140 - v * 120 / max;
  let s = `<svg viewBox="0 0 ${W} 170" width="${W * 1.5}" style="max-width:100%">`;
  for (let v = 0; v <= max; v += 2) s += `<line x1="30" x2="${W - 5}" y1="${y(v)}" y2="${y(v)}" stroke="#ddd"/><text x="24" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`;
  data.forEach(([n, v], i) => { const x = 40 + i * 55; s += `<rect x="${x}" y="${y(v)}" width="30" height="${140 - y(v)}" fill="#5b9bd5" stroke="#3a6f9e"/><text x="${x + 15}" y="156" text-anchor="middle" font-size="11">${n}</text>`; });
  return s + `<line x1="30" x2="${W - 5}" y1="140" y2="140" stroke="#333"/></svg>`; };
const BAR = (name, n, c) => ({ html: `<b style="min-width:62px;display:inline-block">${name}: ${n}</b>`, gmu: GMU(["1".repeat(n) + "0".repeat(10 - n)], 0, c), row: true, lab: `Balken ${name}` });
const KC = { r: "#e06666", b: "#5b9bd5", g: "#7cbf5a", y: "#f2cf4f" };
const GLAS = s => `<svg viewBox="0 0 70 60" width="84"><path d="M8 5 v45 q0 8 8 8 h38 q8 0 8 -8 v-45" fill="#eef6f8" stroke="#7a8f99" stroke-width="2"/>${[...s].map((c, i) => `<circle cx="${18 + (i % 4) * 12}" cy="${50 - Math.floor(i / 4) * 12}" r="6" fill="${KC[c]}" stroke="#333" stroke-width=".8"/>`).join("")}</svg>`;
const FW = { r: "Rot", b: "Blau", g: "Grün", y: "Gelb" };
const ZUF = (glas, farbe, opts) => { const n = [...glas].filter(c => c === farbe).length, w = n === glas.length ? "sicher" : n ? "möglich" : "unmöglich";
  return { html: GLAS(glas), e: [`Ich ziehe ${FW[farbe]}.`], choice: { q: "", opts, ok: opts.indexOf(w) }, small: true, lab: `${glas} ${farbe}` }; };
const WAHR = (glas, a, b) => { const na = [...glas].filter(c => c === a).length, nb = [...glas].filter(c => c === b).length;
  return { html: GLAS(glas), choice: { q: "", opts: [FW[a], FW[b]], ok: na > nb ? 0 : 1 }, lab: `wahrscheinlich ${glas}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Strichlisten lesen", foot: "In Fünferbündeln zählen.",
   tip: { l: ["Vier Striche nebeneinander, der fünfte quer: Das sind 5."], vis: { strich: STRICH(5) } },
   tasks: [
    { lv: 1, txt: "Wie viele sind es?", cols: 3, items: L([3, 5, 7, 10, 6, 12]) },
    { lv: 1, txt: "Wie viele Striche sind es?", cols: 4, items: L([6, 4, 9, 9, 2, 3, 5, 6]) },
    { lv: 2, txt: "", cols: 4, items: L([7, 4, 6, 2, 7, 2, 9, 11]) },
   ], more: "lesen" },
 /* S. 3 */
 { t: "Strichlisten zeichnen", foot: "Eine Umfrage zur Lieblingsfarbe machen.",
   tip: { l: ["Bei 5 ziehe ich den Strich quer."], vis: { strich: STRICH(8) }, eq: "8" },
   tasks: [
    { lv: 1, txt: "Zeichne Striche.", cols: 3, items: [4, 6, 9, 11, 15].map(ZEICH) },
    { lv: 1, txt: "Wie viele Striche sind es?", cols: 4, items: L([7, 5, 6, 4, 11, 5, 10, 4]) },
    { lv: 2, txt: "", cols: 4, items: L([7, 5, 11, 12, 10, 8, 12, 10]) },
   ], more: "zeich" },
 /* S. 4 */
 { t: "Säulendiagramme lesen", foot: "Mit dem Lineal waagerecht zur Achse lesen.",
   tip: { l: ["Die Höhe der Säule zeigt die Anzahl."], eq: SAEULE([["A", 3], ["B", 5]], 6), r: ["A: 3, B: 5"] },
   tasks: [
    { lv: 1, txt: "Lieblingsobst der Klasse 3a. Lies ab.", cols: 1, items: [{ html: SAEULE([["Apfel", 6], ["Birne", 3], ["Banane", 8]]), e: ["Apfel: [6]", "Birne: [3]", "Banane: [8]", "Am beliebtesten: [Banane]"], small: true }] },
    { lv: 2, txt: "Wie viele Striche sind es?", cols: 4, items: L([7, 9, 11, 8, 5, 11, 6, 7]) },
   ], more: "lesen" },
 /* S. 5 */
 { t: "Diagramme zeichnen", foot: "Kästchen abzählen lassen.",
   tasks: [
    { lv: 1, txt: "Lieblingstiere: Male die Balken fertig.", cols: 1, items: [["Hund", 7, "b"], ["Katze", 5, "b"], ["Hase", 4, "b"], ["Fisch", 2, "b"]].map(([n, k, c]) => BAR(n, k, c)) },
    { lv: 2, txt: "Lieblingsfarben: Male die Balken fertig.", cols: 1, items: [["Rot", 5, "r"], ["Blau", 8, "b"], ["Grün", 3, "g"]].map(([n, k, c]) => BAR(n, k, c)) },
    { lv: 2, txt: "Wie viele Striche sind es?", cols: 4, items: L([6, 9, 7, 5, 11, 9, 2, 10]) },
   ], more: "zeich" },
 /* S. 6 */
 { t: "Sicher oder unmöglich", foot: "Mit echten Kugeln im Säckchen spielen.",
   tip: { l: ["Im Glas sind nur rote Kugeln. Ich ziehe sicher Rot."], eq: GLAS("rrrr"), r: ["Blau ist unmöglich."] },
   tasks: [
    { lv: 1, txt: "Sicher oder unmöglich? Tippe an.", cols: 2, items: [ZUF("rrrrr", "r", ["sicher", "unmöglich"]), ZUF("rrrrr", "b", ["sicher", "unmöglich"]), ZUF("bbbb", "b", ["sicher", "unmöglich"]), ZUF("yyyy", "g", ["sicher", "unmöglich"])] },
    { lv: 2, txt: "Wie viele Striche sind es?", cols: 4, items: L([4, 2, 10, 5]) },
   ], more: "zufall" },
 /* S. 7 */
 { t: "Möglich", foot: "Die drei Begriffe auf Karten an die Tafel hängen.",
   tip: { l: ["Im Glas sind rote und blaue Kugeln."], eq: GLAS("brrr"), r: ["Rot ist möglich, Blau ist möglich."] },
   tasks: [
    { lv: 1, txt: "Tippe an.", cols: 2, items: [ZUF("rbbb", "r", ["sicher", "möglich", "unmöglich"]), ZUF("gggg", "g", ["sicher", "möglich", "unmöglich"]), ZUF("ybyy", "r", ["sicher", "möglich", "unmöglich"]), ZUF("ybbg", "y", ["sicher", "möglich", "unmöglich"])] },
    { lv: 2, txt: "Wie viele Striche sind es?", cols: 4, items: L([5, 6, 12, 10]) },
   ], more: "zufall" },
 /* S. 8 */
 { t: "Wahrscheinlich", foot: "Glücksrad drehen und Ergebnisse zählen.",
   tip: { l: ["Mehr rote Kugeln: Rot ist wahrscheinlicher."], eq: GLAS("rrrb") },
   tasks: [
    { lv: 1, txt: "Welche Farbe ziehe ich wahrscheinlich?", cols: 3, items: [WAHR("rrrbb", "r", "b"), WAHR("ggggyy", "y", "g"), WAHR("bbbbrr", "b", "r")] },
    { lv: 2, txt: "Wo bleibt der Zeiger wahrscheinlich stehen?", cols: 2, items: [{ rad: RAD([["y", 1], ["b", 3]]), choice: { q: "", opts: ["Blau", "Gelb"], ok: 0 } }, { rad: RAD([["r", 1], ["g", 3]]), choice: { q: "", opts: ["Rot", "Grün"], ok: 1 } }] },
    { lv: 2, txt: "Wie viele Striche sind es?", cols: 4, items: L([2, 12, 11, 12]) },
   ], more: "zufall" },
 /* S. 9 */
 { t: "Möglichkeiten finden",
   tip: { l: ["Zu jedem Shirt nehme ich jede Hose."], r: ["4 Möglichkeiten"] },
   tasks: [
    { lv: 1, txt: "Ein rotes und ein grünes Shirt, eine blaue und eine schwarze Hose. Stelle alle Möglichkeiten zusammen.", cols: 1, items: [{ kombi: KOMBI([["hemd", "r"], ["hemd", "g"]], [["hose", "b"], ["hose", "#444"]]), e: ["Es gibt [4] Möglichkeiten."], lab: "Kombinieren" }] },
    { lv: 2, txt: "Mit den Karten 2 und 6 werden zweistellige Zahlen gelegt. Schreibe beide auf, die kleinere zuerst.", cols: 1, items: [{ html: '<span class="zk">2</span> <span class="zk">6</span>', e: ["[26] und [62]"] }] },
    { lv: 2, txt: "Wie viele Striche sind es?", cols: 4, items: L([7, 9, 4, 13]) },
   ], more: "lesen" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele sind es?", cols: 3, items: L([7, 10, 13]) },
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: SAEULE([["Ball", 5], ["Seil", 8], ["Reifen", 4]]), e: ["Ball: [5]   Seil: [8]   Reifen: [4]"], small: true }] },
    { lv: 1, txt: "Tippe an.", cols: 2, items: [ZUF("bbbb", "b", ["sicher", "möglich", "unmöglich"]), ZUF("bbbb", "r", ["sicher", "möglich", "unmöglich"])] },
    { lv: 1, txt: "2 Shirts und 2 Hosen. Wie viele Möglichkeiten?", cols: 1, items: [{ e: ["Es gibt [4] Möglichkeiten."] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese und zeichne Strichlisten.", "Ich lese Diagramme.", "Ich kenne sicher, möglich, unmöglich."] },
   ] },
];

const MORE = {
  lesen: { cols: 4, n: 4, gen: () => ZAEHL(rnd(2, 16)) },
  zeich: { cols: 3, n: 3, gen: () => ZEICH(rnd(3, 14)) },
  zufall: { cols: 2, n: 2, gen: () => { const g = pick(["rrrr", "rrbb", "bbbg", "yyyy"]), f = pick(["r", "b", "g", "y"]); return ZUF(g, f, ["sicher", "möglich", "unmöglich"]); } },
};
