/* Klasse 1 · Heft 30 F · Flächen und Muster (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft30F_Flaechen_und_Muster.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   FORMEN("ci tr sq re …") → FARBE: Kreis rot, Dreieck gelb, Quadrat blau, Rechteck grün. MUST(Ziel, Spalten, vorgegeben) → MAL mit Farben. */
const HEFT = {
  id: "k1heft30f", nr: "30 F", klasse: 1, version: 1,
  title: "Flächen und Muster",
  sub: "Vierecke, Dreiecke, Kreise, Auslegen, Muster legen und fortsetzen · in kleinen Schritten",
  tool: ["geo", "karo"],
  hint: "Tipp: Ecken zählen! Dreieck 3 Ecken, Quadrat und Rechteck 4 Ecken, Kreis keine Ecke.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die ebene Formen noch nicht sicher unterscheiden, vor allem wenn sie gedreht sind. Ecken zählen hilft beim Unterscheiden. Muster fortsetzen schult das Erkennen von Regelmäßigkeiten, eine Grundlage auch für Zahlenfolgen."],
    ["Aufbau", "Formen nach Farbe anmalen (auch gedreht) → Formen zählen → Ecken zählen → Flächen mit Quadraten auslegen → Farbmuster legen und fortsetzen → Form- und Farbmuster → eigenes Muster erfinden."],
    ["Typische Hürden", "Ein gedrehtes Quadrat wird nicht erkannt: Blatt drehen, Ecken zählen, Seiten vergleichen. · Quadrat und Rechteck werden verwechselt: Sind alle Seiten gleich lang? · Beim Muster wird nur die Farbe beachtet: den Musterteil laut sprechen („rot, blau, blau – rot, blau, blau“)."],
    ["Interaktive Umsetzung", "Formen und Kästchen antippen: Jedes Tippen wechselt die Farbe. Der Anfang eines Musters ist vorgegeben. Anzahlen eintippen. Das eigene Muster (Partneraufgabe) wird auf Papier gemacht."],
  ],
};
const FC = { ci: "r", tr: "y", sq: "b", rh: "b", re: "g", rv: "g" };
const LEG = `<div class="k1leg"><span>🔴 Kreis</span><span>🟡 Dreieck</span><span>🔵 Quadrat</span><span>🟢 Rechteck</span></div>`;
const FORMEN = (s) => { const L = s.split(" "), step = 360 / L.length; return { html: LEG, farbe: FARBE(L.map((f, i) => { const [k, sz] = f.split(":"); const z = +(sz || 46); return [k === "rh" ? "sq" : k, 10 + step * (i + .5), 75, k === "rh" ? z * .75 : z, k === "rh" ? 45 : k === "tr" && /:/.test(f) ? 90 : 0, FC[k]]; }), ["r", "y", "b", "g"]), lab: "Formen anmalen" }; };
const ANZ = s => { const L = s.split(" "), c = k => L.filter(f => f.split(":")[0] === k || (k === "sq" && f.startsWith("rh")) || (k === "re" && f.startsWith("rv"))).length;
  return { e: [`Kreise: [${c("ci")}]`, `Dreiecke: [${c("tr")}]`, `Quadrate: [${c("sq")}]`, `Rechtecke: [${c("re")}]`], small: true, lab: "Formen zählen" }; };
const ECK = (form, n) => ({ html: `<svg viewBox="0 0 80 60" width="80" height="60" aria-hidden="true">${{ tr: `<path d="M40 6 L72 54 L8 54 Z"/>`, sq: `<rect x="18" y="8" width="44" height="44"/>`, re: `<rect x="6" y="16" width="68" height="30"/>`, ci: `<circle cx="40" cy="30" r="24"/>` }[form].replace("/>", ' fill="#fff" stroke="#333" stroke-width="2"/>')}</svg>`, e: [`[${n}] Ecken`], lab: `Ecken der Form` });
const AUSL = (w, h) => ({ html: `<svg viewBox="0 0 ${w * 30 + 4} ${h * 30 + 4}" width="${w * 34}" height="${h * 34}" role="img" aria-label="Rechteck zum Auslegen"><rect x="2" y="2" width="${w * 30}" height="${h * 30}" fill="#fff" stroke="#333" stroke-width="2"/><rect x="2" y="2" width="30" height="30" fill="#bbdefb" stroke="#4a90d9" stroke-dasharray="3 3"/></svg>`, e: [`[${w * h}] Quadrate`, `[0] Dreiecke`], small: true, lab: `Fläche ${w} mal ${h}` });
const MC = { r: "#e0524f", b: "#4a90d9", g: "#5fb35f", y: "#f2c230" };
const MUST = (unit, len, given, cols) => { const t = Array.from({ length: len }, (_, i) => unit[i % unit.length]).join(""), used = {}; [...unit].forEach(k => used[k] = MC[k]); return { mal: MAL(cols || len, t, used, given), lab: `Muster ${unit}` }; };
const FMUST = (unit, n) => { const L = Array.from({ length: n }, (_, i) => unit[i % unit.length]), step = 360 / n, z = Math.min(40, step * .8);
  return { html: `<div class="k1txt" style="font-size:16px">So beginnt es: ${unit.map(([f, c]) => ({ ci: "Kreis", tr: "Dreieck", sq: "Quadrat", re: "Rechteck" }[f] + " " + { r: "rot", y: "gelb", b: "blau", g: "grün" }[c])).join(", ")} …</div>`,
    farbe: FARBE(L.map(([f, c], i) => [f, 10 + step * (i + .5), 75, f === "re" ? z * .7 : z, 0, c]), ["r", "y", "b", "g"]), lab: "Formmuster" }; };

const PAGES = [
 /* S. 2 */
 { t: "Flächen", foot: "Auch gedrehte Formen erkennen. Ecken zählen. Gemalte Formen zählen.",
   tip: { l: ["Quadrat und Rechteck sind Vierecke.", "Sie haben 4 Ecken."] },
   tasks: [
    { lv: 1, txt: "Male jede Form in ihrer Farbe an: Tippe die Form an.", cols: 1, items: [FORMEN("sq tr ci re tr:40 ci:30")] },
    { lv: 1, txt: "Wie viele sind es? Zähle die Formen von Aufgabe 1.", cols: 1, items: [ANZ("sq tr ci re tr ci")] },
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("tr ci ci re re:34 ci")] },
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("sq tr rv tr:40 ci ci:32")] },
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("rh tr tr:30 rh:40 re tr")] },
   ], more: "formen" },
 /* S. 3 */
 { t: "Flächen", foot: "Formen unterscheiden. Ecken mit dem Finger antippen und zählen.",
   tasks: [
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("ci tr rh ci:56 re tr:38")] },
    { lv: 1, txt: "Wie viele Ecken hat die Form?", cols: 4, items: [ECK("tr", 3), ECK("sq", 4), ECK("re", 4), ECK("ci", 0)] },
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("re tr ci re re:36 rh")] },
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("rh rh:36 rh tr ci tr")] },
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("rh:36 rh tr re re:34 ci")] },
   ], more: "formen" },
 /* S. 4 */
 { t: "Auslegen", foot: "Plättchen auflegen, dann zählen. Andere Auslegungen sind möglich.",
   tip: { l: ["Ich lege die Form mit", "Quadraten und Dreiecken aus."] },
   tasks: [
    { lv: 1, txt: "Wie viele Quadrate passen hinein?", cols: 3, items: [AUSL(2, 2), AUSL(3, 1), AUSL(3, 2)] },
    { lv: 1, txt: "Wie viele Quadrate passen hinein?", cols: 2, items: [AUSL(3, 2), AUSL(2, 2)] },
    { lv: 2, txt: "Wie viele Quadrate passen hinein?", cols: 2, items: [AUSL(2, 2), AUSL(2, 3)] },
   ], more: "ausl" },
 /* S. 5 */
 { t: "Muster legen und färben", foot: "Erst mit Plättchen legen. Laut sprechen: rot, blau, rot, blau …",
   tip: { l: ["Ich lege ein Muster", "und male es an."] },
   tasks: [
    { lv: 1, txt: "Setze das Muster fort: Tippe die Kästchen an.", cols: 1, items: [MUST("rb", 8, 4, 4), MUST("gy", 8, 2)] },
    { lv: 1, txt: "Male weiter.", cols: 1, items: [FMUST([["ci", "r"], ["tr", "y"]], 8)] },
    { lv: 1, txt: "Male weiter.", cols: 1, items: [FMUST([["ci", "y"], ["ci", "b"], ["tr", "g"]], 9)] },
    { lv: 1, txt: "Male weiter.", cols: 1, items: [FMUST([["re", "g"], ["ci", "r"]], 8)] },
   ], more: "must" },
 /* S. 6 */
 { t: "Muster zeichnen und fortsetzen", foot: "Den Musterteil finden, der sich wiederholt. Form und Farbe beachten.",
   tasks: [
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("rb", 10, 4), MUST("gy", 10, 4), MUST("rrb", 9, 3)] },
    { lv: 1, txt: "Male weiter.", cols: 1, items: [FMUST([["ci", "r"], ["sq", "b"]], 8)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("gyy", 9, 3)] },
    { lv: 1, txt: "Male weiter.", cols: 1, items: [FMUST([["sq", "b"], ["ci", "g"], ["ci", "g"]], 9)] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 1, items: [MUST("yyr", 9, 3)] },
   ], more: "must" },
 /* S. 7 */
 { t: "Muster zeichnen und fortsetzen", foot: "Eigenes Muster auf Kästchenpapier. Musterteil laut sprechen.",
   tasks: [
    { lv: 2, txt: "Erfinde ein eigenes Muster auf Kästchenpapier. Dein Partner setzt es fort. Hier: Setze das Muster fort.", cols: 1, items: [MUST("rby", 9, 3)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("bbr", 12, 3), MUST("gyy", 12, 3)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("brr", 9, 3)] },
    { lv: 1, txt: "Male weiter.", cols: 1, items: [FMUST([["tr", "r"], ["sq", "b"]], 8)] },
    { lv: 2, txt: "Setze das Muster fort.", cols: 1, items: [MUST("ygb", 9, 3)] },
   ], more: "must" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Male jede Form in ihrer Farbe an.", cols: 1, items: [FORMEN("ci tr rh ci:56 re tr:38")] },
    { lv: 1, txt: "Wie viele Quadrate passen hinein?", cols: 2, items: [AUSL(2, 2), AUSL(4, 1)] },
    { lv: 1, txt: "Setze das Muster fort.", cols: 1, items: [MUST("rg", 10, 4)] },
    { lv: 1, txt: "Male weiter.", cols: 1, items: [FMUST([["ci", "r"], ["tr", "y"], ["sq", "b"]], 9)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Vierecke, Dreiecke und Kreise.", "Ich kann Formen auslegen.", "Ich kann Muster fortsetzen."] },
   ] },
];
const FS6 = ["ci", "tr", "sq", "re", "rh", "rv"];
const UNITS = ["rb", "gy", "rrb", "byy", "rgb", "yyr"];
const MORE = {
  formen: { cols: 1, n: 1, gen: () => FORMEN(Array.from({ length: 6 }, () => FS6[rnd(0, 5)]).join(" ")) },
  ausl: { cols: 2, n: 2, gen: () => AUSL(rnd(1, 4), rnd(1, 3)) },
  must: { cols: 1, n: 1, gen: () => { const u = UNITS[rnd(0, UNITS.length - 1)]; return MUST(u, u.length * 3, u.length); } },
};
