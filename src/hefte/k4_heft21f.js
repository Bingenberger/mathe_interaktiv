/* Klasse 4 · Heft 21 F · Strecken, rechte Winkel, senkrecht und parallel (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Geometrie/F-Hefte/Heft21F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   STRL = Strecke zeichnen · LANG = Strecke messen · GEOL = Rechteck/Quadrat am Nagelbrett · SVG-Bilder für Linien, Winkel, Schnittpunkte */
const HEFT = {
  id: "k4heft21f", nr: "21 F", klasse: 4, version: 1,
  title: "Strecken, Winkel, senkrecht und parallel",
  sub: "Strecken zeichnen und messen, cm und mm, Schnittpunkte, rechter Winkel, senkrecht, parallel, Rechtecke · in kleinen Schritten",
  tool: ["lin"],
  hint: "Tipp: Die 0 des Lineals liegt genau am Anfang. Den rechten Winkel prüfe ich mit dem Faltwinkel.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Lineal, Geodreieck, Faltpapier und Karopapier sollten bereitliegen."],
    ["Aufbau", "Strecken in ganzen cm zeichnen und messen → mm dazu → Punkte verbinden → Schnittpunkte → rechter Winkel mit dem Faltwinkel → senkrecht und parallel erst erkennen, dann im Karogitter, dann auf weißem Papier zeichnen → Rechtecke im Karogitter vor Rechtecken mit dem Geodreieck."],
    ["Typische Hürden", "Viele Kinder legen das Lineal bei 1 statt bei 0 an oder verrutschen beim Zeichnen. Üben Sie das Festhalten des Lineals. · Das Geodreieck richtig anzulegen (Mittellinie auf die Gerade) braucht Zeit; das Karogitter ist eine gute Zwischenstufe."],
    ["Interaktive Umsetzung", "Strecken in ganzen Zentimetern werden am Bildschirm gezeichnet (bis zum richtigen Strich tippen). Strecken mit Millimetern werden am eingeblendeten Lineal gemessen, das genaue Zeichnen mit mm bleibt eine Aufgabe für Heft und Lineal. Rechte Winkel, senkrechte und parallele Linien werden angetippt. Rechtecke und Quadrate werden am Nagelbrett gespannt. Senkrechte und Parallelen mit dem Geodreieck zeichnen die Kinder auf Papier."],
  ],
};
/** Geobrett mit (x, y) = (nach rechts, nach unten); die Engine erwartet (Zeile, Spalte) */
const xy = v => v.map(([x, y]) => [y, x]);
const GEOX = (v, n) => GEO(xy(v), n), GEOLX = (v, n, a) => GEOL(xy(v), n, a);
const ZEICHNE = cm => ({ html: `<b style="font-size:18px">${cm} cm</b>`, strl: STRL(cm, Math.max(6, cm)), lab: `Zeichne ${cm} cm` });
const MISS = (cm, mm = 0) => ({ lang: LANG([["strecke", cm + mm / 10]], true), e: [`[${cm}] cm [${mm}] mm`], lab: `Miss ${cm} cm ${mm} mm` });
const MISST = (cm, mm = 0) => ({ lang: LANG([["strecke", cm + mm / 10]], "tap"), e: [`[${cm}] cm [${mm}] mm`], lab: `Miss ${cm} cm ${mm} mm` });
const INMM = (cm, mm = 0) => ({ e: [mm || cm > 99 ? `${cm} cm ${mm} mm = [${cm * 10 + mm}] mm` : `${cm} cm = [${cm * 10}] mm`] });
const INCM = n => ({ e: [`${n} mm = [${Math.floor(n / 10)}] cm [${n % 10}] mm`] });
const CMP = (l, a, r, b) => ({ e: [`${l} [${a < b ? "<" : ">"}] ${r}`] });
/* SVG-Bausteine */
const svg = (w, h, inner, wd = w) => `<svg viewBox="0 0 ${w} ${h}" width="${wd}" aria-hidden="true">${inner}</svg>`;
const LN = (x1, y1, x2, y2, c = "#2f5fb3", sw = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`;
const PT = (x, y, t, dx = -6, dy = -8) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#333"/><text x="${x + dx}" y="${y + dy}" font-size="13" font-weight="700" font-family="sans-serif">${t}</text>`;
const GRID = (w, h, d = 12) => { let s = ""; for (let x = 0; x <= w; x += d) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#dbe4ee" stroke-width="1"/>`; for (let y = 0; y <= h; y += d) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#dbe4ee" stroke-width="1"/>`; return s; };
/** Winkel mit Scheitel unten links: zweiter Schenkel unter deg Grad, das Ganze um rot gedreht */
const ANG = (deg, rot = 0) => { const r = deg * Math.PI / 180; return svg(90, 90, `<g transform="rotate(${rot} 45 45)">${LN(20, 70, 80, 70)}${LN(20, 70, 20 + 60 * Math.cos(r), 70 - 60 * Math.sin(r))}<circle cx="20" cy="70" r="3" fill="#333"/></g>`, 76); };
const PAIR = (a, b) => svg(90, 90, `${GRID(90, 90, 15)}${LN(...a)}${LN(...b, "#d9534f")}`, 76);
const SCHNITT = (lines, n) => ({ html: svg(110, 90, lines.map(l => LN(...l, "#555", 2.5)).join(""), 110), e: [`Schnittpunkte: [${n}]`], lab: `Schnittpunkte ${n}` });
const FIGW = (pts, n) => ({ html: svg(110, 90, `${GRID(110, 90, 10)}<polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="#d6e6fa" stroke="#2f5fb3" stroke-width="2.5"/>`, 110), e: [`[${n}] rechte Winkel`], lab: `Rechte Winkel ${n}` });
const WAHL = (cards, ok, lab) => ({ bw: BW(cards.map(html => ({ html })), ok), lab });

const PAGES = [
 /* S. 2 */
 { t: "Strecken zeichnen",
   tip: { l: ["Ich lege die 0 des Lineals genau an den Punkt.", "Dann zeichne ich bis zur Zahl."], vis: { strl: { ...STRL(5, 6), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Zeichne die Strecken. Tippe auf den richtigen Strich.", cols: 1, items: [3, 8, 6, 2].map(ZEICHNE) },
    { lv: 2, txt: "", cols: 1, items: [4, 9, 7, 1].map(ZEICHNE) },
    { lv: 2, txt: "Jetzt mit Millimetern: Zeichne im Heft mit dem Lineal. Wie viele mm sind es?", cols: 3, items: [[3, 5], [6, 2], [8, 7], [10, 4], [1, 8], [7, 6]].map(([c, m]) => INMM(c, m)) },
   ], more: "zeich" },
 /* S. 3 */
 { t: "Strecken messen",
   tip: { l: ["Ich lege die 0 an den Anfang.", "Am Ende lese ich ab."] },
   tasks: [
    { lv: 1, txt: "Miss die Strecken. Tippe auf „Lineal anlegen“.", cols: 1, items: [[4], [7], [2], [6]].map(([c]) => MISST(c)) },
    { lv: 2, txt: "Jetzt mit Millimetern.", cols: 1, items: [[4, 5], [7, 2], [2, 3], [9, 8]].map(([c, m]) => MISS(c, m)) },
    { lv: 2, txt: "", cols: 1, items: [[3, 6], [8, 1], [5, 4], [2, 9]].map(([c, m]) => MISS(c, m)) },
   ], more: "miss" },
 /* S. 4 */
 { t: "Zentimeter und Millimeter",
   tip: { l: ["1 cm = 10 mm."], eq: "3 cm 4 mm = 34 mm" },
   tasks: [
    { lv: 1, txt: "Schreibe in mm.", cols: 3, items: [2, 5, 7, 10, 4, 9].map(c => INMM(c)) },
    { lv: 1, txt: "", cols: 2, items: [[3, 4], [6, 2], [8, 7], [1, 5], [4, 9], [9, 1]].map(([c, m]) => INMM(c, m)) },
    { lv: 2, txt: "Schreibe in cm und mm.", cols: 2, items: [45, 72, 18, 93, 60, 107].map(INCM) },
    { lv: 2, txt: "Schreibe in mm.", cols: 2, items: [[5, 5], [2, 8], [7, 3], [11, 4], [6, 6], [12, 2]].map(([c, m]) => INMM(c, m)) },
    { lv: 2, txt: "Was ist länger? Setze < oder > ein.", cols: 2, items: [CMP("3 cm", 30, "25 mm", 25), CMP("4 cm 2 mm", 42, "45 mm", 45), CMP("70 mm", 70, "6 cm 9 mm", 69), CMP("1 cm", 10, "12 mm", 12)] },
   ], more: "mm" },
 /* S. 5 */
 { t: "Punkte verbinden",
   tip: { l: ["Eine Strecke verbindet zwei Punkte.", "Ich halte das Lineal gut fest."] },
   tasks: [
    { lv: 1, txt: "Miss die Strecken.", cols: 1, items: [{ ...MISS(3, 6), lab: "AB" }, { ...MISS(4, 0), lab: "CD" }, { ...MISS(3, 8), lab: "EF" }].map((it, i) => ({ ...it, e: [`${["AB", "CD", "EF"][i]} = ${it.e[0]}`] })) },
    { lv: 1, txt: "Verbinde A, B und C in Gedanken. Welche Form entsteht?", cols: 2, items: [
      { html: svg(120, 90, PT(15, 75, "A", -4, 16) + PT(105, 75, "B", -4, 16) + PT(60, 15, "C"), 200), choice: { q: "", opts: ["Dreieck", "Rechteck"], ok: 0 }, lab: "ABC" },
      { html: svg(120, 90, PT(15, 75, "A", -4, 16) + PT(105, 75, "B", -4, 16) + PT(105, 20, "C") + PT(15, 20, "D"), 200), choice: { q: "A, B, C, D der Reihe nach:", opts: ["Dreieck", "Rechteck"], ok: 1 }, lab: "ABCD" }] },
   ] },
 /* S. 6 */
 { t: "Gerade und Schnittpunkt",
   tip: { l: ["Eine Strecke hat zwei Enden. Eine Gerade geht immer weiter.", "Wo sich zwei Linien kreuzen, ist ein Schnittpunkt."] },
   tasks: [
    { lv: 1, txt: "Wie viele Schnittpunkte sind es?", cols: 2, items: [SCHNITT([[10, 10, 100, 80], [10, 80, 100, 10]], 1), SCHNITT([[10, 25, 100, 25], [10, 65, 100, 65]], 0)] },
    { lv: 2, txt: "", cols: 2, items: [SCHNITT([[5, 80, 105, 80], [15, 88, 60, 5], [105, 88, 50, 5]], 3), SCHNITT([[10, 30, 100, 30], [10, 70, 100, 70], [30, 85, 80, 5]], 2)] },
    { lv: 2, txt: "Zeichne im Heft zwei Geraden, die sich schneiden. Wie viele Schnittpunkte haben zwei Geraden höchstens?", cols: 1, items: [{ e: ["höchstens [1] Schnittpunkt"] }] },
   ] },
 /* S. 7 */
 { t: "Rechter Winkel",
   tip: { l: ["Ich falte ein Blatt zweimal. So bekomme ich einen Faltwinkel.", "Er ist ein rechter Winkel."], eq: ANG(90) },
   tasks: [
    { lv: 1, mat: true, txt: "Prüfe mit dem Faltwinkel. Tippe alle rechten Winkel an.", cols: 1, items: [WAHL([ANG(90), ANG(60), ANG(90, 30), ANG(120)], [0, 2], "Rechte Winkel 1")] },
    { lv: 2, txt: "", cols: 1, items: [WAHL([ANG(45, 10), ANG(90, -20), ANG(100), ANG(90, 45)], [1, 3], "Rechte Winkel 2")] },
    { lv: 2, txt: "Wie viele rechte Winkel hat die Figur?", cols: 3, items: [FIGW([[20, 20], [90, 20], [90, 70], [20, 70]], 4), FIGW([[20, 70], [90, 70], [20, 20]], 1), FIGW([[10, 10], [60, 10], [60, 40], [100, 40], [100, 80], [10, 80]], 6), FIGW([[55, 10], [100, 80], [10, 80]], 0), FIGW([[30, 10], [80, 10], [80, 80], [30, 80]], 4), FIGW([[20, 20], [70, 20], [100, 70], [20, 70]], 2)] },
   ] },
 /* S. 8 */
 { t: "Senkrecht",
   tip: { l: ["Zwei Linien sind senkrecht zueinander,", "wenn sie einen rechten Winkel bilden."], eq: PAIR([15, 75, 75, 75], [45, 15, 45, 75]) },
   tasks: [
    { lv: 1, mat: true, txt: "Sind die Linien senkrecht zueinander? Tippe alle senkrechten Paare an.", cols: 1, items: [WAHL([PAIR([15, 75, 75, 75], [45, 15, 45, 75]), PAIR([15, 75, 75, 75], [30, 75, 60, 15]), PAIR([15, 45, 75, 45], [45, 15, 45, 75]), PAIR([15, 15, 75, 75], [15, 75, 75, 15]), PAIR([15, 30, 75, 30], [15, 60, 75, 60])], [0, 2, 3], "Senkrecht")] },
    { lv: 2, txt: "Welche Linie ist senkrecht zur blauen Linie? Tippe an.", cols: 1, items: [WAHL([PAIR([15, 60, 75, 60], [45, 15, 45, 75]), PAIR([15, 60, 75, 60], [20, 15, 70, 75])], [0], "Senkrecht wählen 1"), WAHL([PAIR([15, 15, 75, 75], [30, 70, 70, 20]), PAIR([15, 15, 75, 75], [15, 75, 75, 15])], [1], "Senkrecht wählen 2")] },
    { lv: 2, txt: "Zeichne im Karoheft eine Senkrechte. Zeichne mit dem Geodreieck eine Senkrechte durch einen Punkt P.", cols: 1, items: [{ e: ["Ein rechter Winkel hat [90] Grad."], lab: "90 Grad" }] },
   ] },
 /* S. 9 */
 { t: "Parallel",
   tip: { l: ["Zwei Linien sind parallel, wenn sie überall den gleichen Abstand haben.", "Sie schneiden sich nie."], eq: PAIR([15, 30, 75, 30], [15, 60, 75, 60]) },
   tasks: [
    { lv: 1, txt: "Sind die Linien parallel? Tippe alle parallelen Paare an.", cols: 1, items: [WAHL([PAIR([15, 30, 75, 30], [15, 60, 75, 60]), PAIR([15, 30, 75, 20], [15, 60, 75, 75]), PAIR([30, 15, 30, 75], [60, 15, 60, 75]), PAIR([15, 45, 45, 15], [45, 75, 75, 45]), PAIR([15, 15, 75, 75], [15, 75, 75, 15])], [0, 2, 3], "Parallel")] },
    { lv: 2, txt: "Welche Linie hat 2 Kästchen Abstand zur blauen Linie? Tippe an.", cols: 1, items: [WAHL([PAIR([15, 30, 75, 30], [15, 60, 75, 60]), PAIR([15, 30, 75, 30], [15, 75, 75, 75])], [0], "Abstand 2")] },
    { lv: 2, txt: "Zeichne im Heft eine Parallele im Abstand von 2 Kästchen und eine im Abstand 2 cm.", cols: 1, items: [{ e: ["Parallele Linien schneiden sich [nie]."], lab: "nie" }] },
   ] },
 /* S. 10 */
 { t: "Rechtecke im Karogitter",
   tip: { l: ["Im Karogitter sind die Linien schon senkrecht und parallel.", "Das hilft beim Zeichnen."] },
   tasks: [
    { lv: 1, txt: "Spanne ein Rechteck: 3 Kästchen lang, 2 Kästchen breit.", cols: 1, items: [{ geo: GEOLX([[0, 0], [3, 0], [3, 2], [0, 2]], 5, true), lab: "Rechteck 3 · 2" }] },
    { lv: 1, txt: "Spanne ein Quadrat: 4 Kästchen lang.", cols: 1, items: [{ geo: GEOLX([[0, 0], [4, 0], [4, 4], [0, 4]], 5, true), lab: "Quadrat 4" }] },
    { lv: 2, txt: "Spanne ein Rechteck: 6 Kästchen lang, 3 Kästchen breit.", cols: 1, items: [{ geo: GEOLX([[0, 0], [6, 0], [6, 3], [0, 3]], 7, true), lab: "Rechteck 6 · 3" }] },
   ] },
 /* S. 11 */
 { t: "Rechtecke zeichnen",
   tip: { l: ["Auf weißem Papier brauche ich das Geodreieck", "für die rechten Winkel."] },
   tasks: [
    { lv: 1, txt: "Spanne ein Quadrat: 3 Kästchen lang.", cols: 1, items: [{ geo: GEOLX([[0, 0], [3, 0], [3, 3], [0, 3]], 5, true), lab: "Quadrat 3" }] },
    { lv: 2, txt: "Zeichne im Heft mit dem Geodreieck: ein Rechteck 5 cm lang, 2 cm breit, und ein Quadrat 3 cm lang.", cols: 2, items: [{ e: ["Ein Rechteck hat [4] rechte Winkel."] }, { e: ["Beim Quadrat sind alle [4] Seiten gleich lang."] }] },
    { lv: 2, txt: "Wie lang sind alle Seiten zusammen?", cols: 2, items: [{ e: ["Rechteck 5 cm und 2 cm:", "5 + 2 + 5 + 2 = [14] cm"], small: true }, { e: ["Quadrat 3 cm:", "3 + 3 + 3 + 3 = [12] cm"], small: true }] },
   ] },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Zeichne eine Strecke: 7 cm.", cols: 1, items: [ZEICHNE(7)] },
    { lv: 1, txt: "Miss die Strecke.", cols: 1, items: [MISS(5, 6)] },
    { lv: 2, txt: "Ist es ein rechter Winkel? Tippe alle rechten Winkel an.", cols: 1, items: [WAHL([ANG(90, 15), ANG(70), ANG(90)], [0, 2], "Test Winkel")] },
    { lv: 2, txt: "Tippe das parallele Paar an.", cols: 1, items: [WAHL([PAIR([15, 75, 75, 75], [45, 15, 45, 75]), PAIR([15, 30, 75, 30], [15, 60, 75, 60])], [1], "Test parallel")] },
    { lv: 2, txt: "Spanne ein Rechteck: 4 Kästchen lang, 2 Kästchen breit.", cols: 1, items: [{ geo: GEOLX([[0, 0], [4, 0], [4, 2], [0, 2]], 5, true), lab: "Test Rechteck" }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zeichne und messe Strecken.", "Ich erkenne rechte Winkel.", "Ich erkenne senkrechte und parallele Linien."] },
   ] },
];

const MORE = {
  zeich: { cols: 1, n: 2, gen: () => ZEICHNE(rnd(2, 9)) },
  miss: { cols: 1, n: 2, gen: () => MISS(rnd(2, 9), rnd(1, 9)) },
  mm: { cols: 2, n: 4, gen: () => Math.random() < .5 ? INMM(rnd(1, 12), rnd(1, 9)) : INCM(rnd(11, 129)) },
};
