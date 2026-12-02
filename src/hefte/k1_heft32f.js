/* Klasse 1 · Heft 32 F · Formen und Lage (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft32F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   KREUZ(Form, Liste) Formen antippen · FORMEN/ANZ wie Heft 30 F · GLEICH 2×2-Farbfelder vergleichen · PFEILE · REGAL oben/unten */
const HEFT = {
  id: "k1heft32f", nr: "32 F", klasse: 1, version: 1,
  title: "Formen und Lage",
  sub: "Formen unterscheiden, das richtige Bild finden, links und rechts, oben und unten · in kleinen Schritten",
  tool: ["geo", "karo"],
  hint: "Tipp: Fahre die Form mit dem Finger nach und zähle die Ecken.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder mit Schwierigkeiten in der visuellen Wahrnehmung und Raumorientierung. Es übt genaues Hinsehen (Formen, gleiche Bilder, Muster) und die Begriffe links, rechts, oben und unten."],
    ["Aufbau", "Eine Form nach der anderen ankreuzen → Formen nach Farbe anmalen und zählen → das gleiche Bild aus zwei Bildern finden → Farbmuster fortsetzen → Pfeile nach links und rechts → links neben, rechts neben → oben und unten im Regal."],
    ["Typische Hürden", "Gedrehte Quadrate werden nicht erkannt: Ecken zählen, Seiten vergleichen. · Beim Bildvergleich wird nur ein Feld angesehen: jedes Feld einzeln mit dem Bild vorne vergleichen. · Links und rechts werden verwechselt: die linke Hand hochhalten, Daumen und Zeigefinger bilden ein L."],
    ["Interaktive Umsetzung", "Formen, Bilder und Pfeile antippen. Kästchen und Formen antippen, jedes Tippen wechselt die Farbe. Oben oder unten durch Antippen wählen."],
  ],
};
const FC = { ci: "r", tr: "y", sq: "b", rh: "b", re: "g", rv: "g" };
const LEG = `<div class="k1leg"><span>🔴 Kreis</span><span>🟡 Dreieck</span><span>🔵 Quadrat</span><span>🟢 Rechteck</span></div>`;
const FORMEN = (s) => { const L = s.split(" "), step = 360 / L.length; return { html: LEG, farbe: FARBE(L.map((f, i) => { const [k, sz] = f.split(":"); const z = +(sz || 46); return [k === "rh" ? "sq" : k, 10 + step * (i + .5), 75, k === "rh" ? z * .75 : z, k === "rh" ? 45 : k === "tr" && /:/.test(f) ? 90 : 0, FC[k]]; }), ["r", "y", "b", "g"]), lab: "Formen anmalen" }; };
const ANZ = s => { const L = s.split(" "), c = k => L.filter(f => f.split(":")[0] === k || (k === "sq" && f.startsWith("rh")) || (k === "re" && f.startsWith("rv"))).length;
  return { e: [`Kreise: [${c("ci")}]`, `Dreiecke: [${c("tr")}]`, `Quadrate: [${c("sq")}]`, `Rechtecke: [${c("re")}]`], small: true, lab: "Formen zählen" }; };
const SH = { ci: `<circle cx="30" cy="30" r="22"/>`, tr: `<path d="M30 8 L54 50 L6 50Z"/>`, tv: `<path d="M6 10 L54 10 L30 52Z"/>`, tl: `<path d="M10 8 L52 30 L10 52Z"/>`, sq: `<rect x="10" y="10" width="40" height="40"/>`, rh: `<path d="M30 4 L56 30 L30 56 L4 30Z"/>`, re: `<rect x="3" y="18" width="54" height="24"/>`, rv: `<rect x="20" y="3" width="20" height="54"/>` };
const SHAPE = k => `<svg viewBox="0 0 60 60" width="46" height="46" aria-hidden="true"><g fill="#fff" stroke="#333" stroke-width="2.5">${SH[k]}</g></svg>`;
const ART = { ci: ["ci"], tr: ["tr", "tv", "tl"], sq: ["sq", "rh"], re: ["re", "rv"] };
const KREUZ = (art, L) => ({ bw: BW(L.map(k => ({ html: SHAPE(k) })), L.map((k, i) => ART[art].includes(k) ? i : -1).filter(i => i >= 0)), lab: `alle ${art}` });
const QC = { r: "#e0524f", b: "#4a90d9", y: "#f2c230", g: "#5fb35f" };
const QUAD = (c, s = 46) => `<svg viewBox="0 0 40 40" width="${s}" height="${s}" aria-hidden="true">${[...c].map((x, i) => `<rect x="${(i % 2) * 20}" y="${(i >> 1) * 20}" width="20" height="20" fill="${QC[x]}" stroke="#333"/>`).join("")}</svg>`;
const GLEICH = (vor, other, first) => { const o = first ? [vor, other] : [other, vor]; return { html: `<div class="k1ref">${QUAD(vor, 56)}</div>`, bw: BW(o.map(c => ({ html: QUAD(c) })), [o.indexOf(vor)]), lab: "gleiches Bild" }; };
const PFS = d => `<svg viewBox="0 0 50 36" width="44" height="32" aria-hidden="true"><path d="${d === "l" ? "M4 18 L22 4 L22 12 L46 12 L46 24 L22 24 L22 32Z" : "M46 18 L28 4 L28 12 L4 12 L4 24 L28 24 L28 32Z"}" fill="#fff" stroke="#333" stroke-width="2.5"/></svg>`;
const PFEILE = (s, d) => ({ bw: BW([...s].map(x => ({ html: PFS(x) })), [...s].map((x, i) => x === d ? i : -1).filter(i => i >= 0)), lab: `Pfeile nach ${d === "l" ? "links" : "rechts"}` });
const NEBEN = (q, L, ok) => ({ html: `<div class="k1txt">${q}</div>`, bw: BW(L.map(x => ({ html: `<span style="font-size:38px">${x}</span>` })), [ok]), lab: q });
const MC = { r: "#e0524f", b: "#4a90d9", g: "#5fb35f", y: "#f2c230" };
const MUST = (unit, len, given) => { const t = Array.from({ length: len }, (_, i) => unit[i % unit.length]).join(""), used = {}; [...unit].forEach(k => used[k] = MC[k]); return { mal: MAL(len, t, used, given), lab: `Muster ${unit}` }; };
const REGALBILD = `<div class="k1regal"><div><span>⚽</span><span>🧸</span></div><div><span>📘</span><span>🚗</span></div></div>`;
const OU = (x, ok) => ({ html: `<span style="font-size:40px">${x}</span>`, choice: { q: "", opts: ["oben", "unten"], ok }, lab: `${x} oben oder unten` });

const PAGES = [
 /* S. 2 */
 { t: "Wahrnehmung – Formen unterscheiden", foot: "Eine Form nach der anderen. Formen mit dem Finger umfahren und Ecken zählen.",
   tip: { l: ["Der Kreis ist rund.", "Das Dreieck hat 3 Ecken."] },
   tasks: [
    { lv: 1, txt: "Tippe alle Kreise an.", cols: 1, items: [KREUZ("ci", ["ci", "sq", "ci", "tr", "ci", "re"])] },
    { lv: 1, txt: "Tippe alle Dreiecke an.", cols: 1, items: [KREUZ("tr", ["tr", "ci", "tv", "sq", "tl", "tr"])] },
    { lv: 1, txt: "Tippe alle Quadrate an.", cols: 1, items: [KREUZ("sq", ["re", "sq", "ci", "rh", "sq", "tr"])] },
    { lv: 1, txt: "Tippe alle Rechtecke an.", cols: 1, items: [KREUZ("re", ["re", "sq", "rv", "ci", "re", "tr"])] },
   ], more: "kreuz" },
 /* S. 3 */
 { t: "Wahrnehmung – Formen unterscheiden", foot: "Farbe nach Legende. Je 2 Formen.",
   tip: { l: ["Jede Form hat ihre Farbe."] },
   tasks: [
    { lv: 1, txt: "Male jede Form in ihrer Farbe an: Tippe die Form an.", cols: 1, items: [FORMEN("ci:52 tr:52 sq re ci:30 tr:34 sq:28 re:30")] },
    { lv: 1, txt: "Wie viele sind es? Zähle die Formen von Aufgabe 1.", cols: 1, items: [ANZ("ci tr sq re ci tr sq re")] },
   ], more: "formen" },
 /* S. 4 */
 { t: "Wahrnehmung – Das richtige Bild finden", foot: "Nur zwei Bilder zur Auswahl. Jedes Feld einzeln vergleichen.",
   tip: { l: ["Ich vergleiche jedes Feld", "mit dem Bild vorne."], vis: { html: QUAD("rbby") } },
   tasks: [
    { lv: 1, txt: "Tippe das gleiche Bild an.", cols: 1, items: [GLEICH("rbbr", "brrb", false), GLEICH("rbrb", "rbbr", true), GLEICH("yyyg", "yygy", true)] },
    { lv: 1, txt: "Tippe das gleiche Bild an.", cols: 1, items: [GLEICH("gbbb", "bbgb", false), GLEICH("rryy", "ryry", false)] },
   ], more: "gleich" },
 /* S. 5 */
 { t: "Wahrnehmung – Muster", foot: "Muster laut sprechen: „rot, blau, rot, blau …“",
   tasks: [
    { lv: 1, txt: "Setze das Muster fort: Tippe die Kästchen an.", cols: 1, items: [MUST("rb", 12, 4), MUST("gy", 12, 4), MUST("bbr", 12, 3)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("yrr", 12, 3), MUST("gby", 12, 3), MUST("rrbb", 12, 4)] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 1, items: [{ mal: MAL(12, "101010101010010101010101", "#4a90d9", 2), lab: "Schachbrettmuster" }] },
   ], more: "must" },
 /* S. 6 */
 { t: "Links – Rechts", foot: "Richtung der Pfeilspitze. Nur drei Dinge zur Auswahl.",
   tip: { l: ["Ich halte die linke Hand hoch.", "Ihr Pfeil zeigt nach links."], vis: { html: PFS("l") } },
   tasks: [
    { lv: 1, txt: "Tippe alle Pfeile nach links an.", cols: 1, items: [PFEILE("llrlrrlr", "l")] },
    { lv: 1, txt: "Tippe alle Pfeile nach rechts an.", cols: 1, items: [PFEILE("rlrrllrl", "r")] },
    { lv: 1, txt: "Links oder rechts daneben? Tippe an.", cols: 1, items: [NEBEN("Was liegt <b>links</b> neben dem Teddy?", ["⚽", "🧸", "📘"], 0), NEBEN("Was liegt <b>rechts</b> neben dem Auto?", ["🍎", "🚗", "🍦"], 2)] },
   ], more: "pfeil" },
 /* S. 7 */
 { t: "Oben – Unten", foot: "Oben und unten im Regal zeigen und benennen.",
   tasks: [
    { lv: 1, txt: "Das Regal: Schau genau hin.", cols: 1, items: [{ html: REGALBILD, e: ["Oben liegen [2] Dinge."], small: true, lab: "Regal" }] },
    { lv: 1, txt: "Oben oder unten? Tippe an.", cols: 4, items: [OU("⚽", 0), OU("📘", 1), OU("🧸", 0), OU("🚗", 1)] },
   ] },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Tippe alle Dreiecke an.", cols: 1, items: [KREUZ("tr", ["tr", "ci", "sq", "tv"])] },
    { lv: 1, txt: "Tippe das gleiche Bild an.", cols: 1, items: [GLEICH("rbyy", "yyrb", false)] },
    { lv: 1, txt: "Tippe die Pfeile nach links an.", cols: 1, items: [PFEILE("lrlr", "l")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Formen.", "Ich finde das gleiche Bild.", "Ich kenne links und rechts."] },
   ] },
];
const KS = ["ci", "tr", "tv", "tl", "sq", "rh", "re", "rv"], ARTS = ["ci", "tr", "sq", "re"], UNITS = ["rb", "gy", "rrb", "byy", "rgb"];
const MORE = {
  kreuz: { cols: 1, n: 1, gen: () => { const a = ARTS[rnd(0, 3)]; const L = Array.from({ length: 6 }, () => KS[rnd(0, 7)]); L[rnd(0, 5)] = ART[a][0]; return KREUZ(a, L); } },
  formen: { cols: 1, n: 1, gen: () => FORMEN(Array.from({ length: 6 }, () => ["ci", "tr", "sq", "re"][rnd(0, 3)]).join(" ")) },
  gleich: { cols: 1, n: 1, gen: () => { const c = Array.from({ length: 4 }, () => "rbyg"[rnd(0, 3)]).join(""); let o = [...c]; const i = rnd(0, 3); o[i] = "rbyg".replace(c[i], "")[rnd(0, 2)]; return GLEICH(c, o.join(""), !!rnd(0, 1)); } },
  must: { cols: 1, n: 1, gen: () => { const u = UNITS[rnd(0, UNITS.length - 1)]; return MUST(u, 12, u.length); } },
  pfeil: { cols: 1, n: 1, gen: () => { const s = Array.from({ length: 8 }, () => rnd(0, 1) ? "l" : "r").join("") + "lr"; return PFEILE(s, rnd(0, 1) ? "l" : "r"); } },
};
