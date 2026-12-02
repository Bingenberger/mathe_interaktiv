/* Klasse 4 · Heft 33 F · Zufall und Kombinieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft33F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   GLAS/ZUF wie K3 35F; PIE(segmente) = eigenes Glücksrad-SVG für Antippkarten; KOMBI für Anziehen */
const HEFT = {
  id: "k4heft33f", nr: "33 F", klasse: 4, version: 1,
  title: "Zufall und Kombinieren",
  sub: "sicher, möglich, unmöglich, wahrscheinlich, Glücksräder, Gewinnchancen, Kombinieren, Baumdiagramm, geordnet zählen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Mehr Kugeln oder mehr Fläche einer Farbe heißt: Diese Farbe ist wahrscheinlicher.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Kugeln, Säckchen und Glücksräder bleiben jederzeit erlaubt."],
    ["Aufbau", "sicher und unmöglich → möglich → wahrscheinlich und unwahrscheinlich → Glücksräder lesen, vergleichen, passend wählen → Kombinieren mit Tabelle (2 × 2), Baumdiagramm, geordnetem Zählen."],
    ["Typische Hürden", "Wahrscheinlichkeit lässt sich nur durch Ausprobieren erfahren: Ziehen Sie mit den Kindern Kugeln aus Säckchen und drehen Sie echte Glücksräder. · Beim Kombinieren hilft eine feste Reihenfolge, damit keine Möglichkeit doppelt gezählt oder vergessen wird."],
    ["Interaktive Umsetzung", "Begriffe werden angetippt. Statt Glücksräder anzumalen, wählen die Kinder das Rad, zu dem die Aussage passt. Die Kleidung wird im Kombinierfeld zusammengestellt. Beim geordneten Zählen gibt die Aufgabe die Reihenfolge vor (kleinste Zahl zuerst), damit die Eingabe eindeutig ist."],
  ],
};
const KC = { r: "#e06666", b: "#5b9bd5", g: "#7cbf5a", y: "#f2cf4f" };
const FW = { r: "Rot", b: "Blau", g: "Grün", y: "Gelb" };
const GLAS = s => `<svg viewBox="0 0 70 60" width="84" aria-hidden="true"><path d="M8 5 v45 q0 8 8 8 h38 q8 0 8 -8 v-45" fill="#eef6f8" stroke="#7a8f99" stroke-width="2"/>${[...s].map((c, i) => `<circle cx="${18 + (i % 4) * 12}" cy="${50 - Math.floor(i / 4) * 12}" r="6" fill="${KC[c]}" stroke="#333" stroke-width=".8"/>`).join("")}</svg>`;
const ZUF = (glas, farbe, opts) => { const n = [...glas].filter(c => c === farbe).length, w = n === glas.length ? "sicher" : n ? "möglich" : "unmöglich";
  return { html: GLAS(glas), e: [`${FW[farbe]} ziehen ist`], choice: { q: "", opts, ok: opts.indexOf(w) }, small: true, lab: `${glas} ${farbe}` }; };
const WU = ["wahrscheinlich", "unwahrscheinlich"];
const WAHR = (glas, farbe) => { const n = [...glas].filter(c => c === farbe).length;
  return { html: GLAS(glas), e: [`${FW[farbe]} ziehen ist`], choice: { q: "", opts: WU, ok: n * 2 > glas.length ? 0 : 1 }, small: true, lab: `wahrsch ${glas} ${farbe}` }; };
const SATZ = (s, opts, ok) => ({ e: [s], choice: { q: "", opts, ok: opts.indexOf(ok) }, small: true, lab: s });
/** Glücksrad: s = Folge gleich großer Felder, z. B. "rrby" */
const PIE = (s, w = 96) => { const n = s.length, R = 45, c = 50; if (n === 1 || new Set(s).size === 1) return `<svg viewBox="0 0 100 100" width="${w}" aria-hidden="true"><circle cx="50" cy="50" r="${R}" fill="${KC[s[0]]}" stroke="#333"/><path d="M50 50 L50 12" stroke="#333" stroke-width="3"/></svg>`;
  const pt = a => `${c + R * Math.sin(a)} ${c - R * Math.cos(a)}`;
  return `<svg viewBox="0 0 100 100" width="${w}" aria-hidden="true">${[...s].map((k, i) => { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; return `<path d="M${c} ${c} L${pt(a)} A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${pt(b)} Z" fill="${KC[k]}" stroke="#fff" stroke-width="1.5"/>`; }).join("")}<circle cx="50" cy="50" r="${R}" fill="none" stroke="#333"/><path d="M50 50 L50 12" stroke="#333" stroke-width="3"/><circle cx="50" cy="50" r="4" fill="#333"/></svg>`; };
const MEIST = s => { const z = {}; [...s].forEach(k => z[k] = (z[k] || 0) + 1); const m = Math.max(...Object.values(z)), t = Object.keys(z).filter(k => z[k] === m); return t.length > 1 ? "gleich" : FW[t[0]]; };
const RADF = (s, opts, lab = "Am wahrscheinlichsten:") => ({ html: PIE(s), e: [lab], choice: { q: "", opts, ok: opts.indexOf(MEIST(s)) }, small: true, lab: `Rad ${s}` });
const WAEHL = (txt, raeder, ok) => ({ html: `<b>${txt}</b>`, bw: BW(raeder.map(s => ({ html: PIE(s, 80) })), [ok]), lab: txt });
const BAUM = (a, b) => { const W = Math.max(a * b * 44, 200), top = 18, bot = 90; let s = `<svg viewBox="0 0 ${W} 110" width="${W}" style="max-width:100%" aria-hidden="true">`;
  for (let i = 0; i < a; i++) { const x = W * (i + .5) / a; s += `<line x1="${W / 2}" y1="4" x2="${x}" y2="${top + 18}" stroke="#666"/><text x="${x}" y="${top + 32}" text-anchor="middle" font-size="12">Hut ${i + 1}</text>`;
    for (let j = 0; j < b; j++) { const xx = W * (i * b + j + .5) / (a * b); s += `<line x1="${x}" y1="${top + 38}" x2="${xx}" y2="${bot - 12}" stroke="#666"/><circle cx="${xx}" cy="${bot}" r="9" fill="${["#e06666", "#7cbf5a", "#5b9bd5"][j]}" stroke="#333"/>`; } }
  return s + `</svg>`; };

const PAGES = [
 /* S. 2 */
 { t: "Sicher oder unmöglich",
   tip: { l: ["Sicher: Es passiert immer.", "Unmöglich: Es passiert nie."], eq: GLAS("rrrr"), r: ["Rot ziehen: sicher"] },
   tasks: [
    { lv: 1, txt: "Sicher oder unmöglich? Tippe an.", cols: 2, items: [["rrrrr", "r"], ["rrrrr", "b"], ["yyyy", "y"], ["bbgg", "r"]].map(([g, f]) => ZUF(g, f, ["sicher", "unmöglich"])) },
    { lv: 2, txt: "Sicher oder unmöglich?", cols: 1, items: [["Morgen geht die Sonne auf.", "sicher"], ["Ein Hund kann fliegen.", "unmöglich"], ["Nach Montag kommt Dienstag.", "sicher"]].map(([s, k]) => SATZ(s, ["sicher", "unmöglich"], k)) },
   ], more: "zufall" },
 /* S. 3 */
 { t: "Möglich",
   tip: { l: ["Möglich: Es kann passieren,", "muss aber nicht."], eq: GLAS("rrbb"), r: ["Rot ziehen ist möglich."] },
   tasks: [
    { lv: 1, txt: "Sicher, möglich oder unmöglich?", cols: 2, items: [["rrbb", "b"], ["yyyy", "y"], ["rrgg", "b"], ["gbyr", "g"]].map(([g, f]) => ZUF(g, f, ["sicher", "möglich", "unmöglich"])) },
    { lv: 2, txt: "Beim Würfeln.", cols: 1, items: [["Eine 3 würfeln ist", "möglich"], ["Eine 7 würfeln ist", "unmöglich"], ["Eine Zahl von 1 bis 6 würfeln ist", "sicher"]].map(([s, k]) => SATZ(s, ["sicher", "möglich", "unmöglich"], k)) },
   ], more: "zufall" },
 /* S. 4 */
 { t: "Wahrscheinlich",
   tip: { l: ["Wahrscheinlich: Es passiert oft.", "Unwahrscheinlich: Es passiert selten."], eq: GLAS("bbbbbbbr"), r: ["Blau: wahrscheinlich", "Rot: unwahrscheinlich"] },
   tasks: [
    { lv: 1, txt: "Wahrscheinlich oder unwahrscheinlich?", cols: 2, items: [["bbbbbbbr", "r"], ["gggggggy", "g"], ["rrrrrrrb", "r"], ["bbbbbbby", "y"]].map(([g, f]) => WAHR(g, f)) },
    { lv: 2, txt: "", cols: 1, items: [["Im Juli ist es warm.", 0], ["Im Januar schneit es in der Wüste.", 1], ["Beim Würfeln keine 6 würfeln ist", 0], ["Zehnmal hintereinander eine 6 würfeln ist", 1]].map(([s, k]) => SATZ(s, WU, WU[k])) },
   ], more: "wahr" },
 /* S. 5 */
 { t: "Glücksräder",
   tip: { l: ["Die Farbe mit der größten Fläche", "ist am wahrscheinlichsten."], eq: PIE("bbby") },
   tasks: [
    { lv: 1, txt: "Welche Farbe ist am wahrscheinlichsten?", cols: 2, items: ["bbby", "gggr", "yyyb", "rrrg"].map(s => RADF(s, [...new Set(s)].map(k => FW[k]))) },
    { lv: 2, txt: "Was fällt dir auf?", cols: 2, items: [{ html: PIE("rbrb"), e: ["Rot und Blau sind"], choice: { q: "", opts: ["gleich wahrscheinlich", "verschieden"], ok: 0 }, small: true, lab: "gleich" }, { html: PIE("r"), e: ["Rot ist"], choice: { q: "", opts: ["sicher", "möglich", "unmöglich"], ok: 0 }, small: true, lab: "sicher Rot" }] },
    { lv: 2, txt: "Welche Farbe gewinnt am ehesten? Oder ist es gleich?", cols: 3, items: ["rgrg", "bbgy", "yyrb"].map(s => RADF(s, [...[...new Set(s)].map(k => FW[k]), "gleich"], "Am ehesten gewinnt:")) },
   ] },
 /* S. 6 */
 { t: "Gewinnchancen",
   tip: { l: ["Gelb gewinnt. Je mehr Gelb,", "desto größer die Gewinnchance."] },
   tasks: [
    { lv: 1, txt: "Wo hast du die größte Gewinnchance für Gelb? Tippe an.", cols: 1, items: [WAEHL("Gelb gewinnt", ["ybbb", "yybb", "yyyb"], 2), WAEHL("Gelb gewinnt", ["yyrrrr", "yrrrrr", "yyyrrr"], 2)] },
    { lv: 2, txt: "Wo ist die Gewinnchance für Gelb kleiner? Tippe an.", cols: 1, items: [WAEHL("Gelb gewinnt", ["yygg", "yggg"], 1)] },
   ] },
 /* S. 7 */
 { t: "Glücksräder auswählen",
   tip: { l: ["Ich wähle das Rad,", "zu dem die Aussage passt."] },
   tasks: [
    { lv: 1, txt: "Welches Rad passt? Tippe an.", cols: 1, items: [WAEHL("Rot ist sicher.", ["rrrb", "r", "bbbb"], 1), WAEHL("Rot ist unmöglich.", ["rbbb", "bgbg", "rrrr"], 1), WAEHL("Rot ist möglich.", ["bbbb", "rbgy", "gggg"], 1)] },
    { lv: 2, txt: "", cols: 1, items: [WAEHL("Blau ist wahrscheinlich.", ["bbby", "byyy", "yyyy"], 0), WAEHL("Grün ist sicher.", ["gggr", "g", "rbyy"], 1), WAEHL("Rot und Blau sind gleich wahrscheinlich.", ["rrrb", "rbrb", "rbbb"], 1)] },
   ] },
 /* S. 8 */
 { t: "Kombinieren beim Anziehen",
   tip: { l: ["Zu jedem T-Shirt passen beide Hosen."] },
   tasks: [
    { lv: 1, txt: "Leo hat ein blaues und ein gelbes T-Shirt, eine schwarze und eine grüne Hose. Stelle alle Möglichkeiten zusammen.", cols: 1, items: [{ kombi: KOMBI([["hemd", "b"], ["hemd", "y"]], [["hose", "#444"], ["hose", "g"]]), e: ["Leo hat [4] Möglichkeiten."], lab: "Kombinieren" }] },
    { lv: 2, txt: "Wie viele Möglichkeiten sind es?", cols: 1, items: [[3, 2], [2, 4], [3, 3]].map(([a, b]) => ({ e: [`${a} T-Shirts und ${b} Hosen: [${a * b}] Möglichkeiten`] })) },
    { lv: 2, txt: "Eis mit 3 Sorten: im Becher oder in der Waffel.", tables: [{ head: ["", "Becher", "Waffel"], ex: [], rows: [["Vanille", "V-Becher", "V-Waffel"], ["Schoko", "S-Becher", "S-Waffel"], ["Erdbeer", "E-Becher", "E-Waffel"]] }] },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Es gibt [6] Möglichkeiten."] }] },
   ] },
 /* S. 9 */
 { t: "Baumdiagramm",
   tip: { l: ["Im Baumdiagramm male ich", "von jedem Hut alle Nasen."], eq: BAUM(2, 2) },
   tasks: [
    { lv: 1, txt: "Ida hat 2 Hüte und 2 Nasen (rot, grün).", cols: 1, items: [{ html: BAUM(2, 2), e: ["Ida hat [4] Möglichkeiten."], lab: "Baum 2x2" }] },
    { lv: 2, txt: "Ben hat 3 Hüte und 2 Nasen.", cols: 1, items: [{ html: BAUM(3, 2), e: ["Ben hat [6] Möglichkeiten."], lab: "Baum 3x2" }] },
    { lv: 2, txt: "Mia hat 2 Hüte und 3 Nasen (rot, grün, blau).", cols: 1, items: [{ html: BAUM(2, 3), e: ["Mia hat [6] Möglichkeiten."], lab: "Baum 2x3" }] },
   ] },
 /* S. 10 */
 { t: "Geordnet zählen",
   tip: { l: ["Ich gehe geordnet vor: zuerst alle Zahlen", "mit der 1 vorne, dann mit der 2 vorne …"] },
   tasks: [
    { lv: 1, txt: "Bilde zweistellige Zahlen aus den Ziffern 1 und 5. Jede Ziffer nur einmal. Die kleinere zuerst.", cols: 1, items: [{ e: ["[15], [51]"] }] },
    { lv: 1, txt: "Ziffern 2, 4 und 6. Schreibe geordnet, die kleinste zuerst.", cols: 1, items: [{ e: ["[24], [26], [42], [46], [62], [64]", "Es sind [6] Zahlen."], gorder: [[0, "Erst alle mit 2 vorne, dann 4, dann 6."], [1, "Zähle."]] }] },
    { lv: 2, txt: "Ana, Ben und Cem spielen. Jedes Kind spielt einmal gegen jedes andere.", cols: 1, items: [{ e: ["Ana–Ben, Ana–Cem, Ben–Cem", "Es sind [3] Spiele."] }] },
    { lv: 2, txt: "Ziffern 3, 7 und 8. Schreibe geordnet, die kleinste zuerst.", cols: 1, items: [{ e: ["[37], [38], [73], [78], [83], [87]", "Es sind [6] Zahlen."] }] },
    { lv: 2, txt: "Jetzt spielen 4 Kinder: Ana, Ben, Cem und Dana.", cols: 1, items: [{ e: ["AB, AC, AD, BC, BD, CD", "Es sind [6] Spiele."] }] },
   ] },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Sicher, möglich oder unmöglich?", cols: 2, items: [ZUF("rrrr", "r", ["sicher", "möglich", "unmöglich"]), ZUF("rrbb", "b", ["sicher", "möglich", "unmöglich"])] },
    { lv: 1, txt: "Wo ist die Gewinnchance für Gelb größer? Tippe an.", cols: 1, items: [WAEHL("Gelb gewinnt", ["ybbb", "yyyb"], 1)] },
    { lv: 2, txt: "2 T-Shirts und 3 Hosen. Wie viele Möglichkeiten?", cols: 1, items: [{ e: ["2 · 3 = [6]"] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne sicher, möglich und unmöglich.", "Ich vergleiche Glücksräder.", "Ich finde alle Möglichkeiten."] },
   ] },
];

const MORE = {
  zufall: { cols: 2, n: 2, gen: () => ZUF(pick(["rrrr", "rrbb", "bbbg", "yyyy", "gbyr"]), pick(["r", "b", "g", "y"]), ["sicher", "möglich", "unmöglich"]) },
  wahr: { cols: 2, n: 2, gen: () => { const a = pick(["r", "b", "g"]), b = pick(["y"]); const g = a.repeat(7) + b; return WAHR(g, pick([a, b])); } },
};
