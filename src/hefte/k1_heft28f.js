/* Klasse 1 · Heft 28 F · Wahrnehmung und Lage (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft28F_Wahrnehmung_und_Lage.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Richtungsbilder als eigene SVG (Emoji schauen je nach Gerät in verschiedene Richtungen). */
const HEFT = {
  id: "k1heft28f", nr: "28 F", klasse: 1, version: 1,
  title: "Wahrnehmung und Lage",
  sub: "Das richtige Bild finden, sortieren, Wege, links und rechts, Lage im Gitter · in kleinen Schritten",
  tool: ["karo", "geo"],
  hint: "Tipp: Ganz genau hinschauen. Links ist die Seite, auf der dein Daumen rechts zeigt, wenn du die linke Hand hebst.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder mit Schwierigkeiten in der visuellen Wahrnehmung und Raumorientierung. Gleiche Bilder finden, Unpassendes erkennen, Wege verfolgen sowie links und rechts unterscheiden sind Grundlagen für Geometrie und für das Lesen von Zahlen (13 und 31)."],
    ["Aufbau", "Gleich große Bilder finden → gleiche Muster und gleiche Blickrichtung → Was passt nicht? → Wege nachspuren → links und rechts (Blickrichtung, Pfeile) → Muster im Gitter nachmalen → Dinge an die gleiche Stelle legen → links und rechts von einem Ding."],
    ["Typische Hürden", "Ähnlich große Bilder werden verwechselt: mit Transparentpapier nachprüfen. · Links und rechts werden verwechselt: ein Band am rechten Handgelenk hilft. · Beim Nachmalen wird die Zeile verrutscht: Zeile für Zeile vergleichen (oben, Mitte, unten)."],
    ["Interaktive Umsetzung", "Bilder antippen. Wege: Ziel antippen. Muster: Kästchen im leeren Gitter antippen, sie werden farbig. Lage: das passende Feld im Regal antippen. Begründungen („Warum passt es nicht?“) mündlich."],
  ],
};
const FSVG = (dir, c = "#2f8fd8") => `<svg class="k1dir" viewBox="0 0 60 36" width="54" height="32" aria-hidden="true"><g transform="${dir === "r" ? "translate(60 0) scale(-1 1)" : ""}"><ellipse cx="24" cy="18" rx="20" ry="12" fill="${c}"/><path d="M40 18 L58 5 L58 31 Z" fill="${c}"/><circle cx="13" cy="15" r="3" fill="#fff"/><circle cx="12" cy="15" r="1.5" fill="#000"/></g></svg>`;
const ASVG = (dir, c = "#e0524f") => `<svg class="k1dir" viewBox="0 0 64 36" width="56" height="32" aria-hidden="true"><g transform="${dir === "r" ? "translate(64 0) scale(-1 1)" : ""}"><path d="M2 27 L2 19 L20 16 L28 5 L58 5 L62 12 L62 27 Z" fill="${c}"/><path d="M30 8 L24 16 L40 16 L40 8 Z M43 8 L43 16 L58 16 L57 8 Z" fill="#cfe8ff"/><circle cx="15" cy="28" r="6" fill="#333"/><circle cx="50" cy="28" r="6" fill="#333"/><rect x="1" y="19" width="6" height="4" fill="#ffd54f"/><rect x="59" y="18" width="4" height="5" fill="#b71c1c"/></g></svg>`;
const PSVG = (dir) => `<svg class="k1dir" viewBox="0 0 50 30" width="46" height="28" aria-hidden="true"><g transform="${dir === "r" ? "translate(50 0) scale(-1 1)" : ""}"><path d="M2 15 L18 2 L18 9 L48 9 L48 21 L18 21 L18 28 Z" fill="#fff" stroke="#333" stroke-width="2"/></g></svg>`;
const SVGS = { f: FSVG, a: ASVG, p: PSVG };
const DIRH = (k, d) => SVGS[k](d);
/* Bilder antippen: list = [[html, ok?]] */
const TIPPB = (list, lab) => ({ bw: BW(list.map(([html]) => ({ html })), list.map((x, i) => x[1] ? i : -1).filter(i => i >= 0)), lab });
const EMS = (x, px) => `<span style="font-size:${px}px;line-height:1">${x}</span>`;
const GROSS = (x, sizes, ok) => ({ html: `<div class="k1ref">${EMS(x, 34)}</div>`, ...TIPPB(sizes.map((px, i) => [EMS(x, px), i === ok]), `gleich groß wie ${x}`) });
const PAT = l => `<span class="k1pat" aria-hidden="true">${l.map(c => `<i style="background:${c}"></i>`).join("")}</span>`;
const C = { r: "#e0524f", b: "#4a90d9", g: "#5fb35f", y: "#f2c230", w: "#fff" };
const MUST = (ref, opts, ok) => ({ html: `<div class="k1ref">${PAT(ref.split("").map(k => C[k]))}</div>`, ...TIPPB(opts.map((o, i) => [PAT(o.split("").map(k => C[k])), i === ok]), "gleiches Muster") });
const RICHT = (k, ref, opts) => ({ html: `<div class="k1ref">${DIRH(k, ref)}</div>`, ...TIPPB(opts.map(d => [DIRH(k, d), d === ref]), "gleiche Richtung") });
const PASST = (l, ok, lab) => TIPPB(l.map((x, i) => [EMS(x, 34), i === ok]), lab || "Was passt nicht?");
const LINKS = (l, want = "l") => TIPPB(l.map(([k, d]) => [DIRH(k, d), d === want]), want === "l" ? "nach links" : "nach rechts");
/* Wege: starts/ends Emoji, perm[i] = Ziel von Start i */
const WEG3 = (starts, ends, perm, ask) => { const y = [30, 90, 150], col = ["#9aa", "#8a9", "#a99"], paths = perm.map((t, i) => `<path d="M40 ${y[i]} C 140 ${y[i]}, 160 ${y[t]}, 260 ${y[t]}" fill="none" stroke="${col[i]}" stroke-width="4" stroke-dasharray="${i === 1 ? "8 5" : i === 2 ? "2 5" : "none"}" stroke-linecap="round"/>`).join("");
  const lab = (x, xx, yy) => `<text x="${xx}" y="${yy + 9}" font-size="26" text-anchor="middle">${x}</text>`;
  return { html: `<svg viewBox="0 0 300 180" class="k1weg" role="img" aria-label="Drei Wege von links nach rechts">${paths}${starts.map((x, i) => lab(x, 20, y[i])).join("")}${ends.map((x, i) => lab(x, 280, y[i])).join("")}</svg>`,
    choice: { q: `Wohin führt der Weg von ${starts[ask]}?`, opts: ends, ok: perm[ask] }, lab: `Weg von ${starts[ask]}` }; };
const MALT = (target, color) => { const ref = `<span class="k1ml" style="grid-template-columns:repeat(3,1fr)">${target.split("").map(x => `<i style="background:${x === "1" ? color : "#fff"}"></i>`).join("")}</span>`;
  return { html: `<div class="k1pair">${ref}</div>`, mal: MAL(3, target, color), lab: "Muster nachmalen" }; };
const LAGE = (ding, feld, other) => ({ multi: [{ regal: REGAL(Object.assign({ [feld]: ding }, other)) }, { regal: REGALL(ding, feld, other) }], lab: `${ding} an die gleiche Stelle` });
const NEBEN = (frage, l, ok) => ({ html: `<div class="k1txt">${frage}</div>`, ...PASST(l, ok, frage) });

const PAGES = [
 /* S. 2 */
 { t: "Wahrnehmung – Das richtige Bild finden", foot: "Genau vergleichen. Mit Transparentpapier nachprüfen.",
   tip: { l: ["Welches Bild ist genau gleich groß?"] },
   tasks: [
    { lv: 1, txt: "Tippe das Bild an, das genau gleich groß ist.", cols: 2, items: [GROSS("🐱", [20, 34, 48], 1), GROSS("🐟", [34, 20, 46], 0), GROSS("🐑", [24, 46, 34], 2), GROSS("🚗", [20, 34, 50], 1)] },
   ], more: "gross" },
 /* S. 3 */
 { t: "Wahrnehmung – Das richtige Bild finden", foot: "Feld für Feld vergleichen. Auf die Blickrichtung achten.",
   tasks: [
    { lv: 1, txt: "Tippe das gleiche Muster an.", cols: 2, items: [MUST("rwwb", ["rwbw", "wrwb", "rwwb"], 2), MUST("gwyg", ["gywg", "ygwg", "gwgy"], 0)] },
    { lv: 1, txt: "Welches Bild schaut in die gleiche Richtung?", cols: 2, items: [RICHT("f", "r", ["l", "r", "l"]), RICHT("a", "l", ["r", "l", "r"])] },
    { lv: 1, txt: "Tippe das Bild an, das genau gleich groß ist.", cols: 2, items: [GROSS("🐞", [22, 34, 44], 1), GROSS("🐞", [44, 24, 34], 2)] },
   ], more: "gross" },
 /* S. 4 */
 { t: "Wahrnehmung – Klassifizieren", foot: "Begründen lassen: Warum passt es nicht? Es gibt manchmal mehrere gute Gründe.",
   tip: { l: ["Drei Dinge gehören zusammen.", "Eins passt nicht."], vis: { html: `<span style="font-size:30px">🐱🐑🐟🚗</span>` } },
   tasks: [
    { lv: 1, txt: "Was passt nicht? Tippe an.", cols: 2, items: [PASST(["🍎", "🍐", "🚗"], 2), PASST(["🐱", "🐑", "📖"], 2), PASST(["🌸", "🔴", "🌳"], 1), PASST(["🚗", "⛵", "🐟"], 2)] },
    { lv: 1, txt: "Was passt nicht? Tippe an.", cols: 2, items: [PASST(["🔴", "🔴", "🐟"], 2), PASST(["⛵", "📖", "✏️"], 0), PASST(["🌸", "🐱", "🌷"], 1), PASST(["🐱", "🌳", "🐑"], 1)] },
    { lv: 1, txt: "Was passt nicht? Tippe an.", cols: 2, items: [PASST(["🍎", "🧁", "🖌️"], 2), PASST(["⛵", "🌸", "🚗"], 1)] },
   ], more: "passt" },
 /* S. 5 */
 { t: "Wahrnehmung – Nachspuren", foot: "Erst mit dem Finger nachfahren. Die anderen Wege können auch verfolgt werden.",
   tip: { l: ["Ich fahre den Weg", "mit dem Finger nach."] },
   tasks: [
    { lv: 1, txt: "Spure den Weg nach. Wohin führt er?", cols: 1, items: [WEG3(["👧", "👦", "🐱"], ["🔴", "📖", "🐟"], [2, 0, 1], 0)] },
    { lv: 1, txt: "Spure den Weg nach. Wohin führt er?", cols: 1, items: [WEG3(["👦", "👧", "🐱"], ["🧁", "🚗", "🔴"], [1, 2, 0], 0)] },
    { lv: 2, txt: "Spure den Weg nach. Wohin führt der Weg vom ersten Bild?", cols: 1, items: [WEG3(["👧", "🐱", "👦"], ["🌸", "🧁", "🔴"], [2, 0, 1], 0)] },
   ], more: "weg" },
 /* S. 6 */
 { t: "Links – Rechts", foot: "Links und rechts am eigenen Körper zeigen. Ein Band am rechten Handgelenk hilft.",
   tip: { l: ["Das ist links.", "Das ist rechts."], vis: { html: `${PSVG("l")} links &nbsp; rechts ${PSVG("r")}` } },
   tasks: [
    { lv: 1, txt: "Was schaut nach links? Tippe an.", cols: 1, items: [LINKS([["f", "l"], ["a", "r"], ["f", "l"], ["a", "r"], ["a", "l"]])] },
    { lv: 1, txt: "Tippe die Pfeile nach links an.", cols: 1, items: [LINKS([["p", "l"], ["p", "r"], ["p", "l"], ["p", "r"], ["p", "r"], ["p", "l"]])] },
    { lv: 1, txt: "Was schaut nach rechts? Tippe an.", cols: 1, items: [LINKS([["f", "r"], ["a", "l"], ["a", "r"], ["f", "l"]], "r")] },
    { lv: 1, txt: "Was schaut nach links? Tippe an.", cols: 1, items: [LINKS([["a", "l"], ["f", "l"], ["f", "r"], ["a", "l"], ["a", "r"]])] },
   ], more: "links" },
 /* S. 7 */
 { t: "Lagebeziehungen", foot: "Zeile für Zeile vergleichen: oben, Mitte, unten.",
   tip: { l: ["Ich male das Muster", "an die gleiche Stelle."] },
   tasks: [
    { lv: 1, txt: "Male das Muster nach: Tippe die Kästchen an.", cols: 3, items: [MALT("111000000", C.r), MALT("100100100", C.b), MALT("100010001", C.g)] },
   ], more: "mal" },
 /* S. 8 */
 { t: "Lagebeziehungen", foot: "Lagebegriffe benutzen: oben links, in der Mitte, unten rechts.",
   tasks: [
    { lv: 1, txt: "Lege das Ding an die gleiche Stelle: Tippe das Feld an.", cols: 2, items: [LAGE("⭐", "ol", { ur: "❤️" }), LAGE("❤️", "ur", { ol: "⭐" }), LAGE("🔴", "or", { mm: "🚗" }), LAGE("🚗", "mm", { or: "🔴" }), LAGE("🐟", "om", { ul: "🐱" }), LAGE("🐱", "ul", { om: "🐟" })] },
   ], more: "lage" },
 /* S. 9 */
 { t: "Links – Rechts", foot: "Mit dem Finger auf das genannte Ding zeigen, dann nach links oder rechts schauen.",
   tasks: [
    { lv: 1, txt: "Tippe an.", cols: 1, items: [NEBEN("Was liegt links vom Baum?", ["🔴", "🌳", "🐱"], 0), NEBEN("Was ist rechts vom Fisch?", ["⭐", "🐟", "❤️"], 2), NEBEN("Was ist links vom Auto?", ["🌸", "🚗", "🔴"], 0)] },
    { lv: 1, txt: "Was schaut nach links? Tippe an.", cols: 1, items: [LINKS([["a", "l"], ["a", "r"], ["f", "r"], ["f", "l"], ["a", "l"]])] },
    { lv: 1, txt: "Was schaut nach links? Tippe an.", cols: 1, items: [LINKS([["f", "l"], ["a", "r"], ["a", "l"], ["f", "r"], ["a", "l"]])] },
   ], more: "links" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Tippe das Bild an, das gleich groß ist.", cols: 1, items: [GROSS("🐟", [46, 34, 22], 1)] },
    { lv: 1, txt: "Was passt nicht?", cols: 1, items: [PASST(["🐱", "🐑", "🐞", "🔴"], 3)] },
    { lv: 1, txt: "Male das Muster nach.", cols: 1, items: [MALT("100010000", C.r)] },
    { lv: 1, txt: "Was schaut nach links?", cols: 1, items: [LINKS([["a", "l"], ["f", "r"], ["f", "l"], ["a", "r"]])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde gleiche Bilder.", "Ich weiß, was nicht passt.", "Ich kenne links und rechts."] },
   ] },
];
const GR = ["🐱", "🐟", "🐞", "⭐", "🚗", "🌸"];
const GRUPPEN = [["🍎", "🍐", "🍌"], ["🐱", "🐶", "🐑"], ["🚗", "🚌", "🚲"], ["🌸", "🌷", "🌻"]];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MORE = {
  gross: { cols: 2, n: 2, gen: () => { const ok = rnd(0, 2), s = [22, 46, 28]; s[ok] = 34; return GROSS(GR[rnd(0, 5)], s, ok); } },
  passt: { cols: 2, n: 2, gen: () => { const a = rnd(0, 3); let b = rnd(0, 3); if (b === a) b = (a + 1) % 4; const l = [...GRUPPEN[a]], x = GRUPPEN[b][rnd(0, 2)], ok = rnd(0, 3); l.splice(ok, 0, x); return PASST(l, ok); } },
  weg: { cols: 1, n: 1, gen: () => { const p = shuffle([0, 1, 2]); return WEG3(["👧", "👦", "🐱"], ["🔴", "🧁", "🌸"], p, rnd(0, 2)); } },
  links: { cols: 1, n: 1, gen: () => LINKS(Array.from({ length: 5 }, () => [["f", "a", "p"][rnd(0, 2)], rnd(0, 1) ? "l" : "r"]).concat([["f", "l"]])) },
  mal: { cols: 1, n: 1, gen: () => { const t = Array.from({ length: 9 }, () => rnd(0, 2) ? "0" : "1"); t[rnd(0, 8)] = "1"; return MALT(t.join(""), C.b); } },
  lage: { cols: 2, n: 2, gen: () => { const F = ["ol", "om", "or", "ml", "mm", "mr", "ul", "um", "ur"]; return LAGE("⭐", F[rnd(0, 8)], {}); } },
};
