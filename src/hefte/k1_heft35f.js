/* Klasse 1 · Heft 35 F · Symmetrie und Falten (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft35F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Helfer wie Heft 31 F: SPG Spiegelbild im Gitter ergänzen · FALT Aufklappen · SYM symmetrische Bilder/Buchstaben */
const HEFT = {
  id: "k1heft35f", nr: "35 F", klasse: 1, version: 1,
  title: "Symmetrie und Falten",
  sub: "Spiegelbilder, symmetrische Figuren, Faltlinien · in kleinen Schritten",
  tool: ["karo"],
  hint: "Tipp: Male zuerst die Kästchen direkt an der Linie, dann nach außen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Spiegelbilder noch nicht sicher ergänzen. Ein kleiner Spiegel und echtes Falten zeigen: Links und rechts von der Linie sieht es gleich aus."],
    ["Aufbau", "Kleine Figuren im Gitter spiegeln → größere Figuren spiegeln → symmetrische Bilder und Buchstaben erkennen → Faltfiguren: Was entsteht beim Aufklappen?"],
    ["Typische Hürden", "Die Hälfte wird verschoben statt gespiegelt: an der Linie beginnen und nach außen arbeiten. · Abstände werden nicht gezählt: Kästchen von der Linie aus zählen. · Symmetrische Bilder werden nur grob beurteilt: mit dem Spiegel auf der Mittellinie prüfen."],
    ["Interaktive Umsetzung", "Im Gitter ist die linke Hälfte vorgegeben; die Kästchen rechts antippen, jedes Tippen wechselt die Farbe. Bilder und Buchstaben antippen. Falten und Schneiden geschieht mit echtem Papier."],
  ],
};
let SID = 0;
const FIGS = { baum: `<path d="M30 4 L54 44 L6 44Z" fill="#5fb35f" stroke="#333"/><rect x="26" y="44" width="8" height="12" fill="#8d5524" stroke="#333"/>`,
  haus: `<rect x="10" y="26" width="40" height="28" fill="#f2c230" stroke="#333"/><path d="M6 27 L30 6 L54 27Z" fill="#e0524f" stroke="#333"/><rect x="25" y="38" width="10" height="16" fill="#fff" stroke="#333"/>`,
  herz: `<path d="M30 54 C 8 38 4 24 12 14 C 20 6 28 10 30 18 C 32 10 40 6 48 14 C 56 24 52 38 30 54Z" fill="#f4a3a3" stroke="#333"/>`,
  fahne: `<rect x="12" y="6" width="3" height="50" fill="#555"/><path d="M15 8 L52 18 L15 28Z" fill="#e0524f" stroke="#333"/>`,
  smile: `<circle cx="30" cy="30" r="24" fill="#f2c230" stroke="#333"/><circle cx="22" cy="25" r="3"/><circle cx="38" cy="25" r="3"/><path d="M19 37 Q30 47 41 37" fill="none" stroke="#333" stroke-width="2.5"/>`,
  falter: `<ellipse cx="18" cy="22" rx="13" ry="12" fill="#d7a6ef" stroke="#333"/><ellipse cx="42" cy="22" rx="13" ry="12" fill="#d7a6ef" stroke="#333"/><ellipse cx="19" cy="42" rx="10" ry="9" fill="#9fd3e0" stroke="#333"/><ellipse cx="41" cy="42" rx="10" ry="9" fill="#9fd3e0" stroke="#333"/><rect x="28" y="10" width="4" height="42" rx="2" fill="#555"/>`,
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
const SYM = list => ({ bw: BW(list.map(([n]) => ({ html: n.length > 2 ? BILD(n) : `<span style="font-size:42px;font-weight:700;color:#3d7cc9">${n}</span>` })), list.map((x, i) => x[1] ? i : -1).filter(i => i >= 0)), lab: "symmetrische Bilder" });


const PAGES = [
 /* S. 2 */
 { t: "Symmetrie – Spiegelbilder", foot: "Kleine Figuren: zuerst mit dem Spiegel prüfen, dann anmalen.",
   tip: { l: ["Links und rechts von der Linie", "sieht es gleich aus."] },
   tasks: [
    { lv: 1, txt: "Male die andere Hälfte: Tippe die Kästchen rechts von der Linie an.", cols: 1, items: [SPG(["0r", "rr", "0r"]), SPG(["b0", "bb", "b0"])] },
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["gg", "0g", "gg"]), SPG(["0y", "yy", "y0"])] },
   ], more: "spg" },
 /* S. 3 */
 { t: "Symmetrie – Spiegelbilder", foot: "Kästchen an der Linie zuerst, dann nach außen.",
   tasks: [
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["00r", "0rr", "rrr"]), SPG(["b00", "bb0", "b00"])] },
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["00g", "00g", "ggg", "00g"]), SPG(["y0y", "0yy", "00y", "0yy"])] },
    { lv: 2, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["rr0", "00r", "rr0"]), SPG(["0bb", "b00", "0bb"])] },
   ], more: "spg" },
 /* S. 4 */
 { t: "Symmetrische Figuren", foot: "Mit dem Spiegel prüfen. Symmetrisch sind A und H.",
   tip: { l: ["Symmetrisch: Beide Hälften", "sind gleich."], vis: { html: BILD("herz") } },
   tasks: [
    { lv: 1, txt: "Tippe die symmetrischen Bilder an.", cols: 1, items: [SYM([["herz", 1], ["fahne", 0], ["baum", 1], ["schuh", 0]])] },
    { lv: 1, txt: "Tippe die symmetrischen Bilder an.", cols: 1, items: [SYM([["haus", 1], ["🐌", 0], ["smile", 1], ["falter", 1]])] },
    { lv: 2, txt: "Welche Buchstaben sind symmetrisch? Tippe an.", cols: 1, items: [SYM([["A", 1], ["F", 0], ["H", 1], ["L", 0]])] },
   ], more: "sym" },
 /* S. 5 */
 { t: "Falten", foot: "Echte Papierfiguren falten und schneiden.",
   tip: { l: ["Ich klappe das Papier auf.", "Die Figur wird ganz."], vis: { html: BILD("herz", true) } },
   tasks: [
    { lv: 1, txt: "Was siehst du beim Aufklappen? Tippe an.", cols: 1, items: [FALT("herz", ["herz", "baum"]), FALT("baum", ["haus", "baum"]), FALT("haus", ["haus", "smile"])] },
   ], more: "falt" },
 /* S. 6 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Male die andere Hälfte.", cols: 1, items: [SPG(["0r", "rr", "0r"])] },
    { lv: 1, txt: "Tippe die symmetrischen Bilder an.", cols: 1, items: [SYM([["baum", 1], ["fahne", 0], ["herz", 1], ["schuh", 0]])] },
    { lv: 1, txt: "Was siehst du beim Aufklappen?", cols: 1, items: [FALT("haus", ["baum", "haus"])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann Spiegelbilder ergänzen.", "Ich erkenne symmetrische Figuren.", "Ich weiß, was beim Aufklappen entsteht."] },
   ] },
];
const SYMS = ["baum", "haus", "herz", "smile"], BILDER = [["herz", 1], ["fahne", 0], ["haus", 1], ["schuh", 0], ["baum", 1], ["smile", 1], ["falter", 1], ["🐌", 0], ["A", 1], ["H", 1], ["F", 0], ["L", 0], ["T", 1], ["E", 0]];
const MORE = {
  spg: { cols: 1, n: 1, gen: () => { const w = rnd(2, 3); return SPG(Array.from({ length: 3 }, (_, i) => Array.from({ length: w }, (_, j) => (j === w - 1 && i === 1) || rnd(0, 1) ? "rbgy"[i % 4] : "0").join(""))); } },
  sym: { cols: 1, n: 1, gen: () => { const a = [...BILDER].sort(() => Math.random() - .5).slice(0, 4); if (!a.some(x => x[1])) a[0] = ["herz", 1]; return SYM(a); } },
  falt: { cols: 1, n: 1, gen: () => { const n = SYMS[rnd(0, 3)], o = SYMS.filter(x => x !== n)[rnd(0, 2)]; return FALT(n, rnd(0, 1) ? [n, o] : [o, n]); } },
};
