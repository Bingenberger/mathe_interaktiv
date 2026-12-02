/* Fuchsheft 6 (Klasse 1, Forderheft) · Raum-Füchse
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft6_Raum-Fuechse.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten).
   BAU2 Würfelgebäude (Engine) · SPGL Spiegelbild malen (MAL mit Achse) · ANSV Ansicht malen (GMU) · KFG Kästchenformen (SVG). */
const HEFT = {
  id: "fu1heft06", nr: "6", klasse: 1, fuchs: "1", version: 1,
  title: "Raum-Füchse",
  sub: "Formen, Würfel und Wege",
  tool: ["zf"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Geometrie zum Knobeln: versteckte Formen zählen, Formen legen, Vierlinge finden, Würfelgebäude und Baupläne, Spiegeln, Wege und Ansichten. Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Raum und Form: sich im Raum orientieren (Wege, Ansichten), Figuren erkennen, benennen, darstellen; Würfelgebäude und Baupläne; Achsensymmetrie · Problemlösen (alle Formen finden, systematisch zählen), Argumentieren (Gleichheit durch Drehen und Umklappen), Darstellen (Bauplan, Ansicht, Zeichnung)."],
    ["Material", "Holzwürfel, Spiegel, Geobrett, Quadrate und Dreiecke aus Pappe, Schere."],
    ["S. 2–4", "Figuren in Figuren: systematisch nach Größe zählen (Strategie wird auf S. 10 wieder aufgegriffen). Legen mit zwei kongruenten Dreiecken aus Pappe. Polyominos: 2 Drillinge, 5 Vierlinge; Kongruenz handelnd klären (Ausschneiden)."],
    ["S. 5–7", "Verdeckte Würfel mitdenken – unbedingt mit echten Würfeln nachbauen lassen. Achsensymmetrie mit Spiegel prüfen; Fehlvorstellung „Verschieben statt Spiegeln“. Wegbeschreibungen; Aufgabe 3: Anzahl kürzester Wege (Kombinatorik)."],
    ["S. 8–10", "Ansichten – anspruchsvoll in Klasse 1; Bauen und Ansehen auf Augenhöhe. Punktefelder (schiefes Quadrat!) und Quadrate im Gitter: 1, 5, 14."],
    ["Interaktive Umsetzung", "Anzahlen eintippen, Antworten antippen, Spiegelbilder und Ansichten durch Antippen der Kästchen malen. Zeichenaufträge (eigene Figuren, Punktefeld) erledigen die Kinder auf Papier oder am Geobrett und beschreiben sie im freien Feld."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const SVGW = (vb, w, inner, lab) => `<svg viewBox="${vb}" width="${w}" role="img" aria-label="${lab}"><g stroke="#333" stroke-width="2.5" fill="none" stroke-linejoin="round">${inner}</g></svg>`;
const TRI = k => SVGW("0 0 110 100", 100, `<polygon points="55,5 5,95 105,95"/>` + Array.from({ length: k - 1 }, (_, i) => `<line x1="55" y1="5" x2="${5 + (i + 1) * 100 / k}" y2="95"/>`).join(""), `Dreieck in ${k} Teile geteilt`);
const SQD = d => SVGW("0 0 100 100", 90, `<rect x="5" y="5" width="90" height="90"/><line x1="5" y1="5" x2="95" y2="95"/>` + (d > 1 ? `<line x1="95" y1="5" x2="5" y2="95"/>` : ""), `Quadrat mit ${d} Diagonalen`);
const RECT3 = SVGW("0 0 190 70", 170, `<rect x="5" y="5" width="180" height="60"/><line x1="65" y1="5" x2="65" y2="65"/><line x1="125" y1="5" x2="125" y2="65"/>`, "Rechteck in drei Teile geteilt");
const TRI4 = SVGW("0 0 110 100", 100, `<polygon points="55,5 5,95 105,95"/><polygon points="30,50 80,50 55,95"/>`, "Dreieck aus vier kleinen Dreiecken");
const GIT = n => { const d = 80 / n; let s = ""; for (let i = 0; i <= n; i++) s += `<line x1="${5 + i * d}" y1="5" x2="${5 + i * d}" y2="85"/><line x1="5" y1="${5 + i * d}" x2="85" y2="${5 + i * d}"/>`; return SVGW("0 0 90 90", 84, s, `Quadratgitter ${n} mal ${n}`); };
const PUNKTE = n => { let s = ""; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) s += `<circle cx="${10 + c * 30}" cy="${10 + r * 30}" r="3.5" fill="#333" stroke="none"/>`; return SVGW(`0 0 ${20 + (n - 1) * 30} ${20 + (n - 1) * 30}`, 20 + (n - 1) * 30, s, `Punktefeld ${n} mal ${n}`); };
/* Kästchenform: Liste [Zeile, Spalte] */
const KFG = (cells, col = "#e8833a") => { const z = 18, W = Math.max(...cells.map(c => c[1])) + 1, H = Math.max(...cells.map(c => c[0])) + 1;
  return `<svg viewBox="0 0 ${W * z + 2} ${H * z + 2}" width="${W * z + 2}" role="img" aria-label="Form aus ${cells.length} Quadraten">${cells.map(([r, c]) => `<rect x="${c * z + 1}" y="${r * z + 1}" width="${z}" height="${z}" fill="${col}" stroke="#555"/>`).join("")}</svg>`; };
const ROW = a => `<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end">${a.join("")}</div>`;
const MCOL = { o: "#e8833a" };
const SPGL = rows => { const w = rows[0].length, t = rows.map(r => r + [...r].reverse().join("")).join(""), giv = rows.map(() => "1".repeat(w) + "0".repeat(w)).join("");
  return { mal: MAL(2 * w, t, MCOL, giv, w), lab: "Spiegelbild ergänzen" }; };
const ANSV = (hs, H, name) => ({ gmu: GMU(range(1, H).reverse().map(l => hs.map(x => x >= l ? "1" : "0").join("")), 0, "r"), lab: `Ansicht ${name}` });
const VIEW = (hs, H) => KFG(hs.flatMap((x, c) => range(1, x).map(l => [H - l, c])), "#e8833a");
const PLANR = rows => ({ bau2: BAU2(rows), e: [...rows.map(r => r.map(v => `[${v}]`).join(" | ")), "(untere Reihe = vorne)"], small: true, lab: `Bauplan ${rows.map(r => r.join("")).join("/")}` });
const PLAN = (lets) => { const W = 8, H = 5; let s = `<table class="tabw" style="width:auto;border-collapse:collapse" aria-label="Plan mit Buchstaben">`;
  for (let r = 0; r < H; r++) { s += "<tr>"; for (let c = 0; c < W; c++) { const k = Object.keys(lets).find(x => lets[x][0] === r && lets[x][1] === c); s += `<td style="width:30px;height:30px;text-align:center;font-weight:700;padding:0${k === "F" ? ";background:#ffe0b2" : ""}">${k ? (k === "F" ? "🦊" : k) : ""}</td>`; } s += "</tr>"; }
  return s + "</table>"; };
const LETS = { F: [4, 0], A: [2, 3], B: [0, 6], C: [3, 7], D: [0, 2] };

const PAGES = [
 /* S. 2 */
 { t: "Formen zählen",
   tasks: [
    { lv: 2, txt: "Wie viele Dreiecke siehst du? Achtung: Auch große Dreiecke zählen!", cols: 4, items: [{ html: TRI(2), e: ["[3]"], small: true, lab: "Bild 1" }, { html: TRI(3), e: ["[6]"], small: true, lab: "Bild 2" }, { html: SQD(1), e: ["[2]"], small: true, lab: "Bild 3" }, { html: SQD(2), e: ["[8]"], small: true, lab: "Bild 4" }] },
    { lv: 3, txt: "Wie viele Rechtecke siehst du? Fahre sie mit dem Finger nach.", cols: 1, items: [{ html: RECT3, e: ["[6] Rechtecke"], lab: "Rechtecke" }] },
    { lv: 3, txt: "Wie kannst du sicher sein, dass du kein Dreieck vergessen hast? Erkläre bei Bild 2.", cols: 1, items: [N("", "Ich zähle erst die kleinen, dann die aus zwei Teilen, dann das große. So vergesse ich keins.")] },
    { lv: 3, txt: "Zeichne auf Papier eine Figur mit genau 4 Dreiecken. Beschreibe sie.", cols: 1, items: [N("", "Zum Beispiel ein Dreieck mit einer Linie von der Spitze (3 Dreiecke) und daneben ein einzelnes Dreieck.", "Meine Figur: …")] },
   ] },
 /* S. 3 */
 { t: "Formen legen",
   tasks: [
    { lv: 2, txt: "Du hast zwei gleiche Dreiecke (halbe Quadrate). Lege sie mit ganzen Seiten aneinander. Was kannst du legen? Tippe alles an.", cols: 1, items: [{ html: SVGW("0 0 130 60", 130, `<polygon points="5,55 55,55 5,5" fill="#e8833a"/><polygon points="75,55 125,55 75,5" fill="#5fb35f"/>`, "zwei gleiche Dreiecke"), bw: BW([{ txt: "ein Quadrat" }, { txt: "ein großes Dreieck" }, { txt: "ein Kreis" }, { txt: "ein schiefes Viereck" }], [0, 1, 3]), lab: "Dreiecke legen" }] },
    { lv: 3, txt: "Kann man aus den zwei Dreiecken auch ein Rechteck legen, das kein Quadrat ist?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "Rechteck" }, N("Erkläre.", "Die zwei langen Seiten passen nur zu einem Quadrat zusammen.")] },
    { lv: 2, txt: "Aus wie vielen kleinen Dreiecken besteht diese Figur?", cols: 1, items: [{ html: TRI4, e: ["[4] kleine Dreiecke", "Dreiecke insgesamt: [5]"], lab: "Dreiecksfigur" }] },
    { lv: 3, txt: "Aus 4 kleinen Quadraten kannst du ein großes Quadrat legen. Wie viele kleine Quadrate brauchst du für das nächstgrößere Quadrat?", cols: 1, items: [{ html: ROW([KFG([[0, 0], [0, 1], [1, 0], [1, 1]]), KFG([0, 1, 2].flatMap(r => [0, 1, 2].map(c => [r, c])), "#ffcc99")]), e: ["[9] Quadrate"], lab: "nächstes Quadrat" }] },
   ] },
 /* S. 4 */
 { t: "Drillinge und Vierlinge",
   tip: { l: ["Die Quadrate liegen immer mit ganzen Seiten aneinander.", "Gedrehte oder umgeklappte Formen zählen nicht neu."] },
   tasks: [
    { lv: 2, txt: "Drillinge: Lege 3 Quadrate. Wie viele verschiedene Formen gibt es?", cols: 1, items: [{ html: ROW([KFG([[0, 0], [0, 1], [0, 2]]), KFG([[0, 0], [1, 0], [1, 1]], "#4a90d9")]), e: ["[2] Formen"], lab: "Drillinge" }] },
    { lv: 3, txt: "Vierlinge: Lege 4 Quadrate. Finde alle verschiedenen Formen. Wie viele sind es?", cols: 1, items: [FT("Schneide die Formen aus und lege sie aufeinander. Passen sie nach Drehen oder Umklappen?"), { e: ["Ich habe [5] Formen gefunden."], lab: "Vierlinge" }, N("Welche Formen sind es?", "Gerade, Quadrat, T, L und Z (Treppe).")] },
    { lv: 3, txt: "Lena sagt: „Diese beiden Vierlinge sind verschieden.“ Was meinst du?", cols: 1, items: [{ html: ROW([KFG([[0, 0], [1, 0], [2, 0], [2, 1]]), KFG([[0, 0], [0, 1], [1, 1], [2, 1]], "#4a90d9")]), choice: { q: "", opts: ["verschieden", "gleich"], ok: 1 }, lab: "Lena" }, N("Erkläre.", "Wenn ich die Form drehe, passt sie genau auf die andere.")] },
   ] },
 /* S. 5 */
 { t: "Würfelgebäude",
   tasks: [
    { lv: 2, txt: "Wie viele Würfel sind es? Denke auch an Würfel, die du nicht sehen kannst.", cols: 3, items: [{ bau2: BAU2([[1, 1], [1, 1]]), e: ["[4] Würfel"], small: true, lab: "Gebäude 1" }, { bau2: BAU2([[3, 1], [1, 1]]), e: ["[6] Würfel"], small: true, lab: "Gebäude 2" }, { bau2: BAU2([[2, 2], [1, 1]]), e: ["[6] Würfel"], small: true, lab: "Gebäude 3" }] },
    { lv: 2, txt: "Schreibe den Bauplan: Wie viele Würfel stehen auf jedem Feld?", cols: 3, items: [PLANR([[1, 1], [1, 1]]), PLANR([[3, 1], [1, 1]]), PLANR([[2, 2], [1, 1]])] },
    { lv: 3, txt: "Wie viele Würfel fehlen beim dritten Gebäude zu einem großen Würfel aus 2 · 2 · 2 Würfeln?", cols: 1, items: [{ e: ["Der große Würfel hat [8] Würfel. Es fehlen [2] Würfel."], lab: "großer Würfel" }] },
    { lv: 3, txt: "Baue mit 5 Würfeln ein Gebäude. Schreibe den Bauplan auf. Baut ein anderes Kind dasselbe nach?", cols: 1, items: [N("", "Eigenes Gebäude – das andere Kind baut nur nach dem Bauplan.", "Mein Bauplan: …")] },
   ] },
 /* S. 6 */
 { t: "Spiegeln",
   tasks: [
    { lv: 2, txt: "Ergänze spiegelbildlich. Die Linie ist der Spiegel. Tippe die Kästchen rechts an.", cols: 1, items: [SPGL(["00o0", "0ooo", "000o", "00o0"]), SPGL(["oo00", "0o0o", "o0oo", "000o"])] },
    { lv: 3, txt: "Welche Buchstaben sind symmetrisch? Tippe alle an. Prüfe mit einem Spiegel.", cols: 1, items: [{ bw: BW("AFHLTMSU".split("").map(c => ({ html: `<span style="font-size:34px;font-weight:700;font-family:Arial,sans-serif">${c}</span>` })), [0, 2, 4, 5, 7]), lab: "symmetrische Buchstaben" }] },
    { lv: 3, txt: "Ist dieses Bild symmetrisch? Die Mitte ist der Spiegel.", cols: 1, items: [{ html: KFG([[0, 1], [0, 4], [1, 1], [1, 4], [2, 0], [2, 4]]), choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "Bild symmetrisch" }, N("Erkläre.", "Unten passt es nicht: Links ist das Kästchen außen, rechts innen.")] },
    { lv: 3, txt: "Male auf Kästchenpapier eine halbe Figur an einen Spiegelstrich. Ein anderes Kind ergänzt die andere Hälfte.", cols: 1, items: [N("", "Im Partnertausch – mit dem Spiegel prüfen.", "Meine Figur: …")] },
   ], more: "spg" },
 /* S. 7 */
 { t: "Wege und Lage",
   tip: { l: ["Der Fuchs startet bei 🦊. → rechts, ← links, ↑ hoch, ↓ runter.", "„3 →“ heißt: 3 Felder nach rechts."] },
   tasks: [
    { lv: 2, txt: "Wohin kommt der Fuchs? Er startet immer beim Fuchs.", cols: 1, items: [{ html: PLAN(LETS), choice: { q: "3 → 2 ↑", opts: ["A", "B", "C", "D"], ok: 0 }, small: true, lab: "Weg 1" }, { choice: { q: "7 → 1 ↑", opts: ["A", "B", "C", "D"], ok: 2 }, small: true, lab: "Weg 2" }, { choice: { q: "2 ↑ 2 → 2 ↑", opts: ["A", "B", "C", "D"], ok: 3 }, small: true, lab: "Weg 3" }] },
    { lv: 2, txt: "Beschreibe den Weg vom Fuchs zu B mit Pfeilen.", cols: 1, items: [{ e: ["[6] → [4] ↑"], lab: "Weg zu B" }] },
    { lv: 3, txt: "Der Fuchs will zu X: 2 Felder nach rechts und 1 Feld hoch. Er geht nur → und ↑. Wie viele verschiedene kürzeste Wege gibt es?", cols: 1, items: [{ e: ["[3] Wege"], lab: "kürzeste Wege" }, N("Schreibe die Wege auf.", "→ → ↑,  → ↑ →,  ↑ → →")] },
    { lv: 3, txt: "Erfinde einen Weg vom Fuchs zu einem Buchstaben. Ein anderes Kind geht ihn auf dem Plan.", cols: 1, items: [N("", "Eigener Weg – das andere Kind sagt, wo es ankommt.", "Mein Weg: …")] },
   ] },
 /* S. 8 */
 { t: "Von vorne gesehen",
   tasks: [
    { lv: 3, txt: "So sieht das Gebäude aus. Welches Bild zeigt es genau von vorne?", cols: 1, items: [{ bau2: BAU2([[3, 2, 1], [1, 1, 1]]), lab: "Gebäude" }, { html: ROW(["A " + VIEW([3, 2, 1], 3), "B " + VIEW([1, 1, 1], 3), "C " + VIEW([1, 2, 3], 3)]), choice: { q: "", opts: ["A", "B", "C"], ok: 0 }, lab: "Ansicht von vorne" }] },
    { lv: 3, txt: "Wie viele Würfel hat dieses Gebäude?", cols: 1, items: [{ bau2: BAU2([[3, 2], [2, 1]]), e: ["[8] Würfel"], lab: "8 Würfel" }] },
    { lv: 2, txt: "Male, wie das Gebäude von vorne aussieht.", cols: 1, items: [{ bau2: BAU2([[2, 1], [1, 1]]), lab: "Gebäude 2 1" }, ANSV([2, 1], 3, "von vorne")] },
    { lv: 3, txt: "Baue ein Gebäude, das von vorne so aussieht wie Bild C. Wie viele Würfel brauchst du mindestens?", cols: 1, items: [{ e: ["[6] Würfel"], lab: "mindestens" }, N("Erkläre.", "Drei Türme 1, 2, 3 nebeneinander: 6 Würfel. Mehr gehen auch, wenn hinten welche versteckt stehen.")] },
   ] },
 /* S. 9 */
 { t: "Punktefelder",
   tasks: [
    { lv: 2, txt: "Zeichne auf einem Punktefeld oder Geobrett: ein Quadrat, ein Dreieck und ein Rechteck, das kein Quadrat ist.", cols: 1, items: [{ html: PUNKTE(5) }, N("", "Auf Papier oder am Geobrett – ein anderes Kind prüft.", "Das habe ich gezeichnet: …")] },
    { lv: 3, txt: "Wie viele verschiedene Quadrate findest du auf dem Punktefeld mit 3 · 3 Punkten? Denke auch an schiefe!", cols: 1, items: [{ html: PUNKTE(3), e: ["Ich finde [6] Quadrate."], lab: "Quadrate 3·3" }, N("Welche?", "4 kleine, 1 großes, 1 schiefes (Ecken in der Mitte der Seiten).")] },
    { lv: 3, txt: "Zeichne ein Dreieck, das genau 1 Punkt im Inneren hat.", cols: 1, items: [N("", "Zum Beispiel mit den Ecken links unten, rechts unten (3 Punkte weiter) und oben in der Mitte (2 Punkte höher).", "So habe ich es gemacht: …")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Wie viele Quadrate stecken", "in einem Quadratgitter?"] },
   tasks: [
    { lv: 2, txt: "Zähle alle Quadrate. Auch große Quadrate zählen!", cols: 3, items: [{ html: GIT(1), e: ["[1]"], small: true, lab: "Gitter 1" }, { html: GIT(2), e: ["[5]"], small: true, lab: "Gitter 2" }, { html: GIT(3), e: ["[14]"], small: true, lab: "Gitter 3" }] },
    { lv: 3, txt: "Fülle die Tabelle für das 3 · 3-Gitter aus.", cols: 1, items: [{ e: ["klein (1 · 1): [9]", "mittel (2 · 2): [4]", "groß (3 · 3): [1]", "zusammen: [14]"], small: true, lab: "Tabelle" }] },
    { lv: 3, txt: "Was fällt dir bei den Zahlen 9, 4, 1 auf?", cols: 1, items: [N("", "Das sind Quadratzahlen: 3 · 3, 2 · 2, 1 · 1. Beim nächsten Gitter kämen 16 kleine dazu.")] },
    { lv: 3, txt: "Wie hast du gezählt, damit du kein Quadrat vergisst?", cols: 1, items: [N("", "Erst alle kleinen, dann alle mittleren, dann das große.")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Wie viele Dreiecke? Wie viele Würfel?", cols: 2, items: [{ html: TRI(3), e: ["[6] Dreiecke"], small: true, lab: "Check Dreiecke" }, { bau2: BAU2([[2, 1], [1, 1]]), e: ["[5] Würfel"], small: true, lab: "Check Würfel" }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich zähle versteckte Formen.", "Ich lege und zeichne Formen.", "Ich finde alle Vierlinge.", "Ich zähle Würfel und schreibe Baupläne.", "Ich ergänze Spiegelbilder.", "Ich beschreibe Wege."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  spg: { cols: 1, n: 1, gen: () => SPGL([0, 1, 2, 3].map(() => Array.from({ length: 4 }, () => rnd(0, 2) ? "0" : "o").join("")).map((r, i) => i === 0 && !r.includes("o") ? "o000" : r)) },
};
