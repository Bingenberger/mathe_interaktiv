/* Klasse 1 · Heft 31 F · Symmetrie (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft31F_Symmetrie_A.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   SPG(links …) Spiegelbild im Gitter ergänzen (MAL mit Achse) · BILD(name, halb) SVG-Figuren · PAAR Spiegelbild prüfen */
const HEFT = {
  id: "k1heft31f", nr: "31 F", klasse: 1, version: 1,
  title: "Symmetrie",
  sub: "Faltschnitte, Spiegeln, Spiegelbilder · in kleinen Schritten",
  tool: ["karo"],
  hint: "Tipp: Stelle einen Spiegel auf die gestrichelte Linie. Zähle die Kästchen bis zur Linie.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Symmetrie noch nicht sicher erkennen. Falten, Schneiden und ein kleiner Spiegel machen sichtbar, dass beide Hälften gleich sind, aber in entgegengesetzte Richtungen zeigen."],
    ["Aufbau", "Faltschnitte: Was entsteht beim Aufklappen? → Spiegelbilder prüfen (schaut das Bild in die andere Richtung?) → Spiegelbilder im Gitter ergänzen → symmetrische Bilder erkennen."],
    ["Typische Hürden", "Die Hälfte wird verschoben statt gespiegelt: Das Kästchen direkt an der Linie bleibt an der Linie. · Abstände zur Linie werden nicht gezählt: Kästchen für Kästchen von der Linie aus zählen. · Beim Spiegelbild wird gleiche Blickrichtung erwartet: mit dem Spiegel nachprüfen."],
    ["Interaktive Umsetzung", "Bilder antippen. Im Gitter ist die linke Hälfte vorgegeben; die Kästchen rechts der Linie antippen, jedes Tippen wechselt die Farbe. Echtes Falten und Spiegeln ergänzen die Arbeit am Bildschirm."],
  ],
};
let SID = 0;
const FIGS = { baum: `<path d="M30 4 L54 44 L6 44Z" fill="#5fb35f" stroke="#333"/><rect x="26" y="44" width="8" height="12" fill="#8d5524" stroke="#333"/>`,
  haus: `<rect x="10" y="26" width="40" height="28" fill="#f2c230" stroke="#333"/><path d="M6 27 L30 6 L54 27Z" fill="#e0524f" stroke="#333"/><rect x="25" y="38" width="10" height="16" fill="#fff" stroke="#333"/>`,
  herz: `<path d="M30 54 C 8 38 4 24 12 14 C 20 6 28 10 30 18 C 32 10 40 6 48 14 C 56 24 52 38 30 54Z" fill="#f4a3a3" stroke="#333"/>`,
  fahne: `<rect x="12" y="6" width="3" height="50" fill="#555"/><path d="M15 8 L52 18 L15 28Z" fill="#e0524f" stroke="#333"/>`,
  schuh: `<path d="M6 46 L6 24 L22 24 L28 34 L52 40 Q56 46 52 48 L6 48Z" fill="#9fd3e0" stroke="#333"/>` };
const BILD = (n, halb, s = 54) => { const id = "k1c" + (++SID); return `<svg viewBox="0 0 60 60" width="${s}" height="${s}" aria-hidden="true">${halb ? `<defs><clipPath id="${id}"><rect x="0" y="0" width="30" height="60"/></clipPath></defs><g clip-path="url(#${id})">${FIGS[n]}</g><line x1="30" y1="2" x2="30" y2="58" stroke="#222" stroke-width="2" stroke-dasharray="4 3"/>` : FIGS[n]}</svg>`; };
const FALT = (n, opts) => ({ html: `<div class="k1ref">${BILD(n, true)}</div>`, bw: BW(opts.map(o => ({ html: BILD(o) })), [opts.indexOf(n)]), lab: `Faltschnitt ${n}` });
const FSVG = (dir, c = "#2f8fd8") => `<svg viewBox="0 0 60 36" width="50" height="30" aria-hidden="true"><g transform="${dir === "r" ? "translate(60 0) scale(-1 1)" : ""}"><ellipse cx="24" cy="18" rx="20" ry="12" fill="${c}"/><path d="M40 18 L58 5 L58 31 Z" fill="${c}"/><circle cx="13" cy="15" r="3" fill="#fff"/><circle cx="12" cy="15" r="1.5" fill="#000"/></g></svg>`;
const ASVG = (dir, c = "#e0524f") => `<svg viewBox="0 0 64 36" width="52" height="30" aria-hidden="true"><g transform="${dir === "r" ? "translate(64 0) scale(-1 1)" : ""}"><path d="M2 27 L2 19 L20 16 L28 5 L58 5 L62 12 L62 27 Z" fill="${c}"/><path d="M30 8 L24 16 L40 16 L40 8 Z M43 8 L43 16 L58 16 L57 8 Z" fill="#cfe8ff"/><circle cx="15" cy="28" r="6" fill="#333"/><circle cx="50" cy="28" r="6" fill="#333"/><rect x="1" y="19" width="6" height="4" fill="#ffd54f"/><rect x="59" y="18" width="4" height="5" fill="#b71c1c"/></g></svg>`;
const SV = { f: FSVG, a: ASVG };
/* PAAR: [Art, richtig?] → links schaut nach links, rechts Spiegelbild (nach rechts) oder falsch (auch nach links) */
const SPIEGEL = (list) => ({ bw: BW(list.map(([k, ok]) => ({ html: `<span class="k1sym">${SV[k]("l")}<i class="ax"></i>${SV[k](ok ? "r" : "l")}</span>` })), list.map((x, i) => x[1] ? i : -1).filter(i => i >= 0)), lab: "Spiegelbilder" });
const MC = { r: "#e0524f", b: "#4a90d9", g: "#5fb35f", y: "#f2c230" };
/* SPG(["0rr0", …]) linke Hälften je Zeile (Buchstaben = Farben, 0 = leer); rechts wird gespiegelt ergänzt */
const SPG = rows => { const w = rows[0].length, t = rows.map(r => r + [...r].reverse().join("")).join(""), giv = rows.map(r => "1".repeat(w) + "0".repeat(w)).join(""), used = {}; [...t].forEach(k => { if (k !== "0") used[k] = MC[k]; });
  return { mal: MAL(2 * w, t, used, giv, w), lab: "Spiegelbild ergänzen" }; };
const SYM = list => ({ bw: BW(list.map(([n]) => ({ html: n.length > 2 ? BILD(n) : `<span style="font-size:42px">${n}</span>` })), list.map((x, i) => x[1] ? i : -1).filter(i => i >= 0)), lab: "symmetrische Bilder" });

const PAGES = [
 /* S. 2 */
 { t: "Symmetrie – Faltschnitte", foot: "Papier falten, Hälfte aufzeichnen, ausschneiden, aufklappen. Vorher vermuten lassen.",
   tip: { l: ["Ich falte das Papier und schneide.", "Dann klappe ich es auf."], vis: { html: BILD("herz", true) } },
   tasks: [
    { lv: 1, txt: "Was siehst du, wenn du das Papier aufklappst? Tippe an.", cols: 1, items: [FALT("baum", ["haus", "baum"]), FALT("haus", ["haus", "herz"]), FALT("herz", ["baum", "herz"])] },
    { lv: 1, txt: "Was siehst du, wenn du das Papier aufklappst?", cols: 1, items: [FALT("haus", ["baum", "haus"])] },
   ], more: "falt" },
 /* S. 3 */
 { t: "Symmetrie – Spiegeln", foot: "Spiegel auf die gestrichelte Linie stellen. Beim Spiegelbild schaut das Bild in die andere Richtung.",
   tip: { l: ["Mit dem Spiegel sehe ich", "das Spiegelbild."], vis: { html: `<span class="k1sym">${ASVG("l")}<i class="ax"></i>${ASVG("r")}</span>` } },
   tasks: [
    { lv: 1, txt: "Ist das Spiegelbild richtig? Tippe die richtigen an.", cols: 1, items: [SPIEGEL([["f", true], ["a", false], ["a", true], ["f", false]])] },
    { lv: 1, txt: "Ist das Spiegelbild richtig? Tippe die richtigen an.", cols: 1, items: [SPIEGEL([["f", true], ["a", true]])] },
    { lv: 1, txt: "Ist das Spiegelbild richtig? Tippe die richtigen an.", cols: 1, items: [SPIEGEL([["a", true], ["f", true], ["a", false]])] },
   ], more: "spiegel" },
 /* S. 4 */
 { t: "Symmetrie – Spiegelbilder", foot: "Mit dem Spiegel prüfen, dann Kästchen für Kästchen anmalen. Abstand zur Linie zählen.",
   tip: { l: ["Ich stelle den Spiegel auf die Linie.", "Das Bild wird ganz."] },
   tasks: [
    { lv: 1, txt: "Prüfe mit dem Spiegel. Male die andere Hälfte.", cols: 1, items: [SPG(["00rr", "0rrr", "00rr"]), SPG(["0bbb", "000b", "0bbb"])] },
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["0yb0", "rbgg", "00yy"])] },
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["000y", "00yy", "000r"])] },
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["0000", "00rb", "b000"])] },
   ], more: "spg" },
 /* S. 5 */
 { t: "Symmetrie – Spiegelbilder", foot: "Mit dem Spiegel oder durch Falten prüfen. Spiegelbildlich ergänzen.",
   tip: { l: ["Eine Figur ist symmetrisch,", "wenn beide Hälften gleich sind."], vis: { html: BILD("herz") } },
   tasks: [
    { lv: 1, txt: "Tippe die symmetrischen Bilder an.", cols: 1, items: [SYM([["herz", 1], ["fahne", 0], ["haus", 1], ["schuh", 0], ["baum", 1], ["🐌", 0]])] },
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["0g0g", "000b", "r00r"])] },
    { lv: 2, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["0000", "0r00", "000y"])] },
   ], more: "spg" },
 /* S. 6 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["000r", "00rr", "000r"])] },
    { lv: 1, txt: "Ist das Spiegelbild richtig?", cols: 1, items: [SPIEGEL([["f", false], ["a", true]])] },
    { lv: 1, txt: "Was siehst du beim Aufklappen?", cols: 1, items: [FALT("baum", ["herz", "baum", "haus"])] },
    { lv: 1, txt: "Tippe die symmetrischen Bilder an.", cols: 1, items: [SYM([["herz", 1], ["fahne", 0], ["haus", 1], ["schuh", 0]])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich weiß, was beim Falten entsteht.", "Ich erkenne Spiegelbilder.", "Ich kann Spiegelbilder ergänzen."] },
   ] },
];
const SYMS = ["baum", "haus", "herz"];
const MORE = {
  falt: { cols: 1, n: 1, gen: () => { const n = SYMS[rnd(0, 2)], o = SYMS.filter(x => x !== n)[rnd(0, 1)]; return FALT(n, rnd(0, 1) ? [n, o] : [o, n]); } },
  spiegel: { cols: 1, n: 1, gen: () => SPIEGEL(Array.from({ length: 4 }, () => [rnd(0, 1) ? "f" : "a", !!rnd(0, 1)]).concat([["f", true]])) },
  spg: { cols: 1, n: 1, gen: () => SPG(Array.from({ length: 3 }, () => Array.from({ length: 4 }, () => rnd(0, 2) ? "0" : "rbgy"[rnd(0, 3)]).join("")).map((r, i) => i ? r : r.slice(0, 3) + "r")) },
};
