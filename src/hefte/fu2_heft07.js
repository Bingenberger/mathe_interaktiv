/* Fuchsheft 7 (Klasse 2, Forderheft) · Raum-Füchse (Geometrie)
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft7_Raum-Fuechse_Geometrie.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft07", nr: "7", klasse: 2, fuchs: "2", version: 1,
  title: "Raum-Füchse",
  sub: "Würfelgebäude, Ansichten, Spiegeln und Figuren",
  tool: ["wb", "netz", "karo", "geo", "koe"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Holzwürfel, Spiegel und Karopapier helfen dir.",
  notes: [
    ["Grundidee", "Das Heft fordert die Raumvorstellung auf hohem Niveau. Holz- oder Steckwürfel, Spiegel, Plättchen und ein Geobrett sollten bereitstehen. Ziel: handelnd prüfen, Lösungen aber zunehmend in der Vorstellung finden und begründen."],
    ["Schwerpunkte", "Raumvorstellung: Würfelgebäude, Baupläne und Ansichten · Achsensymmetrie erkennen und herstellen · alle Vierlinge und Würfelnetze systematisch finden, Figuren zählen · begründen, warum ein Netz (nicht) gefaltet werden kann."],
    ["S. 2–5", "Verdeckte Würfel erschließen („nichts schwebt“). Bauplan = Draufsicht mit Höhenangaben (obere Zeile = hinten). Ansichten sind mehrdeutig (min./max. Würfelzahl). Spiegeln an senkrechten und waagerechten Achsen, doppelte Spiegelung."],
    ["S. 6–10", "Gegenbeispiel (L, S) widerlegt Idas Aussage. 5 Vierlinge, 2 Drillinge. Würfelnetze: 2 × 2-Block und 5 in einer Reihe sind nie Netze. Quadrate im n × n-Gitter: Summe der Quadratzahlen; Dreiecke: Dreieckszahlen. Geobrett: 8 Quadratgrößen."],
    ["Interaktive Umsetzung", "Ansichten und Spiegelbilder werden im Gitter angetippt. „Von rechts“: links im Bild ist vorne, rechts ist hinten. Die schräge Spiegelachse, eigene Figuren ins Karo und das Ausschneiden von Netzen bleiben auf Papier. Begründungen ins freie Feld, danach mit der Fuchs-Erklärung vergleichen (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const SUMM = rows => rows.flat().reduce((a, b) => a + b, 0);
const ZAEHLW = rows => ({ bau2: BAU2(rows), e: [`[${SUMM(rows)}] Würfel`], lab: `Würfel ${SUMM(rows)}` });
const PLAN = rows => `<table class="tabw" style="width:auto">${rows.map(r => `<tr>${r.map(v => `<td style="width:30px;text-align:center">${v || ""}</td>`).join("")}</tr>`).join("")}</table><small>vorne</small>`;
const PLANB = rows => ({ bau2: BAU2(rows), e: rows.map(r => r.map(v => `[${v}]`).join(" | ")), small: true, lab: `Bauplan ${rows.map(r => r.join("")).join("/")}` });
/** Ansicht als Gitter zum Anmalen: hs = Höhen von links nach rechts, H = Gitterhöhe */
const ANS = (hs, H, name) => ({ cap: name, gmu: GMU(range(1, H).reverse().map(l => hs.map(x => x >= l ? "1" : "0").join("")), 0, "r"), lab: `Ansicht ${name}` });
const OBEN = (rows, name = "von oben") => ({ cap: name, gmu: GMU(rows.map(r => r.map(v => v ? "1" : "0").join("")), 0, "r"), lab: "Ansicht von oben" });
const views = rows => ({ v: rows[0].map((_, c) => Math.max(...rows.map(r => r[c]))), r: rows.map(r => Math.max(...r)).reverse() });
const mir = h => h + [...h].reverse().join("");
const SPS = (rows, color = "r") => ({ gmu: { ...GMU(rows.map(mir), rows[0].length, color), axis: true }, lab: "Spiegelbild" });
const SPW = (top, color = "r") => ({ gmu: { ...GMU([...top, ...[...top].reverse()], 0, color), gr: top.length }, lab: "Spiegelbild waagerecht" });
const ANZ = (pts, n, name) => ({ fig: { polys: [], outline: pts, w: 120, h: 120 }, e: [`[${n}] Achsen`], lab: `Achsen ${name}` });
const NZ = (cells, ja, name) => ({ netz: NETZ(cells), choice: { q: "", opts: ["ja", "nein"], ok: ja ? 0 : 1 }, lab: name });
const GITTER = n => { const d = 90 / n; let s = `<svg viewBox="0 0 100 100" width="90"><g stroke="#333" stroke-width="2" fill="none">`; for (let i = 0; i <= n; i++) s += `<line x1="${5 + i * d}" y1="5" x2="${5 + i * d}" y2="95"/><line x1="5" y1="${5 + i * d}" x2="95" y2="${5 + i * d}"/>`; return s + "</g></svg>"; };
const DREIECKE = k => { let s = '<svg viewBox="0 0 110 100" width="100"><g stroke="#333" stroke-width="2" fill="none"><polygon points="55,5 5,95 105,95"/>'; for (let i = 1; i < k; i++) s += `<line x1="55" y1="5" x2="${5 + i * 100 / k}" y2="95"/>`; return s + "</g></svg>"; };
const B1 = [[1, 1], [1, 1]], B2 = [[2, 1], [2, 1]], B3 = [[2, 2], [2, 2]], B4 = [[3, 1, 1], [2, 1, 1]];

const PAGES = [
 /* S. 2 */
 { t: "Würfelgebäude",
   tasks: [
    { lv: 2, txt: "Aus wie vielen Würfeln besteht jedes Gebäude? Manche Würfel kannst du nicht sehen.", cols: 2, items: [FT("Würfel können nicht in der Luft schweben. Was muss unter einem Würfel sein?"), ZAEHLW(B1), ZAEHLW(B2), ZAEHLW(B3), ZAEHLW(B4)] },
    { lv: 3, txt: "Wie viele Würfel fehlen, damit aus dem 4. Gebäude ein großer Quader mit 3 · 2 · 3 Würfeln wird?", cols: 1, items: [{ e: ["Der Quader hat [18] Würfel. Es fehlen [9] Würfel."], small: true }] },
    { lv: 3, txt: "Baue mit 5 Würfeln ein Gebäude, bei dem man von vorne nur 2 Würfel sieht. Beschreibe den Bauplan.", cols: 1, items: [N("Zum Beispiel zwei Reihen hintereinander: vorne 2 Würfel, dahinter 2, dahinter 1. Von vorne sieht man nur die vorderen 2.", "Mein Bauplan: …")] },
    { lv: 3, txt: "Wie viele kleine Würfel braucht man für einen Würfel, der doppelt so lang, breit und hoch ist?", cols: 1, items: [{ e: ["[8] kleine Würfel"] }] },
   ] },
 /* S. 3 */
 { t: "Baupläne",
   tip: { l: ["Im Bauplan siehst du das Gebäude von oben.", "Die Zahl sagt, wie viele Würfel übereinander stehen. Die obere Zeile ist hinten."], vis: { bau2: BAU2([[0, 2, 0], [2, 1, 1]]) }, eq: PLAN([[0, 2, 0], [2, 1, 1]]) },
   tasks: [
    { lv: 2, txt: "Schreibe den Bauplan (obere Zeile = hinten).", cols: 1, items: [PLANB([[3, 2, 1]]), PLANB([[1, 1, 3], [2, 1, 1]]), PLANB([[3, 2], [1, 1]])] },
    { lv: 2, txt: "Baue nach dem Bauplan. Wie viele Würfel brauchst du?", cols: 2, items: [{ html: PLAN([[1, 3, 1], [2, 2, 0], [1, 0, 0]]), e: ["[10] Würfel"], lab: "Bauplan 10" }, { html: PLAN([[0, 4, 0], [2, 4, 2], [0, 1, 0]]), e: ["[13] Würfel"], lab: "Bauplan 13" }] },
    { lv: 3, txt: "Zeichne den Bauplan für ein Gebäude aus 10 Würfeln, das von oben wie ein Quadrat aus 4 Feldern aussieht. Findest du zwei verschiedene?", cols: 1, items: [{ e: ["Die vier Zahlen müssen zusammen [10] ergeben."], small: true }, N("Zum Beispiel 3 3 / 2 2 oder 4 1 / 1 4.", "Meine Baupläne: …")] },
    { lv: 3, txt: "Lukas hat zu diesem Gebäude den Bauplan 2 1 1 / 1 1 3 geschrieben.", cols: 1, items: [{ bau2: BAU2([[1, 1, 3], [2, 1, 1]]), choice: { q: "Was hat Lukas falsch gemacht?", opts: ["Er hat vorne und hinten vertauscht.", "Er hat links und rechts vertauscht.", "Er hat einen Würfel vergessen."], ok: 0 }, lab: "Lukas" }] },
   ] },
 /* S. 4 */
 { t: "Ansichten",
   tasks: [
    { lv: 2, txt: "Wie sieht das Gebäude von vorne, von rechts und von oben aus? Male die Kästchen an.", cols: 2, items: (r => [{ bau2: BAU2(r), cap: "Gebäude" }, ANS(views(r).v, 3, "von vorne"), ANS(views(r).r, 3, "von rechts"), OBEN(r)])([[1, 3], [2, 1]]) },
    { lv: 2, txt: "Mache dasselbe mit diesem Gebäude.", cols: 2, items: (r => [{ bau2: BAU2(r), cap: "Gebäude" }, ANS(views(r).v, 3, "von vorne"), ANS(views(r).r, 3, "von rechts"), OBEN(r)])([[2, 0, 1], [3, 1, 1]]) },
    { lv: 3, txt: "Zwei Gebäude sehen von vorne gleich aus. Wie kann das sein, obwohl sie aus verschieden vielen Würfeln bestehen?", cols: 1, items: [N("Hinter den vorderen Würfeln können weitere Würfel versteckt sein. Von vorne sieht man sie nicht.", "Erkläre …")] },
    { lv: 3, txt: "Ein Gebäude sieht von vorne und von rechts jeweils wie ein Quadrat aus 2 · 2 Würfeln aus. Wie viele Würfel hat es mindestens? Wie viele höchstens?", cols: 1, items: [{ e: ["mindestens [4]   höchstens [8]"], small: true }, N("Höchstens 2 · 2 · 2 = 8. Mindestens 4: zwei Türme aus je 2 Würfeln, die schräg gegenüber stehen.", "Wie hast du überlegt?")] },
   ] },
 /* S. 5 */
 { t: "Spiegeln",
   tasks: [
    { lv: 2, txt: "Spiegle an der Linie. Male die fehlende Hälfte an.", cols: 2, items: [SPS(["0100", "0110", "1100", "1000"]), SPW(["10011", "01110", "00100"], "b")] },
    { lv: 3, txt: "Jetzt ist die Spiegelachse schräg (von links oben nach rechts unten). Spiegle auf Papier.", cols: 1, items: [FT("Mit einem Spiegel kannst du prüfen."), { choice: { q: "Was rechts oben liegt, kommt nach", opts: ["links unten", "rechts unten", "links oben"], ok: 0 } }] },
    { lv: 3, txt: "Hier gibt es zwei Spiegelachsen. Spiegle erst nach rechts, dann alles nach unten.", cols: 2, items: [SPS(["011", "110", "100"]), SPW(["011110", "110011", "100001"])] },
    { lv: 3, txt: "", cols: 1, items: [{ choice: { q: "Am Ende ist die Figur", opts: ["in allen vier Ecken gleich", "nur oben gleich"], ok: 0 } }] },
   ] },
 /* S. 6 */
 { t: "Symmetrieachsen",
   tasks: [
    { lv: 2, txt: "Wie viele Spiegelachsen hat jede Figur? Prüfe mit dem Spiegel.", cols: 3, items: [
      ANZ([[45, 15], [75, 15], [75, 45], [105, 45], [105, 75], [75, 75], [75, 105], [45, 105], [45, 75], [15, 75], [15, 45], [45, 45]], 4, "Plus"),
      ANZ([[30, 30], [90, 30], [90, 90], [30, 90]], 4, "Quadrat"), ANZ([[15, 45], [105, 45], [105, 75], [15, 75]], 2, "Rechteck"),
      ANZ([[15, 30], [105, 30], [105, 60], [75, 60], [75, 100], [45, 100], [45, 60], [15, 60]], 1, "T"),
      ANZ([[30, 15], [60, 15], [60, 75], [90, 75], [90, 105], [30, 105]], 0, "L"), ANZ([[45, 30], [105, 30], [105, 60], [75, 60], [75, 90], [15, 90], [15, 60], [45, 60]], 0, "S")] },
    { lv: 3, txt: "Zeichne auf Karopapier Figuren aus genau 5 Kästchen: eine mit genau einer Achse, eine mit genau zwei Achsen, eine ohne Achse.", cols: 1, items: [N("Zum Beispiel: T aus 5 Kästchen (1 Achse) · Reihe aus 5 Kästchen (2 Achsen) · L aus 5 Kästchen (0 Achsen).", "Meine Figuren: …")] },
    { lv: 3, txt: "Ida: „Jede Figur aus 4 Kästchen hat mindestens eine Spiegelachse.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja", "Nein"], ok: 1 } }, N("Nein. Das L und das S aus 4 Kästchen haben keine Spiegelachse.", "Begründe …")] },
    { lv: 3, txt: "Welche Figur aus 8 Kästchen hat genau 4 Spiegelachsen?", cols: 1, items: [{ choice: { q: "", opts: ["ein 3 · 3-Quadrat ohne das mittlere Kästchen (Rahmen)", "eine Reihe aus 8 Kästchen", "ein Rechteck aus 2 · 4 Kästchen"], ok: 0 } }] },
   ] },
 /* S. 7 */
 { t: "Vierlinge",
   tip: { l: ["Ein Vierling besteht aus 4 Quadraten, die mit ganzen Seiten aneinanderliegen.", "Gedrehte oder umgeklappte Vierlinge zählen nicht als neu."] },
   tasks: [
    { lv: 3, txt: "Finde alle verschiedenen Vierlinge. Zeichne sie ins Karo.", cols: 1, items: [FT("Beginne mit 4 Quadraten in einer Reihe. Verschiebe dann ein Quadrat."), { e: ["Es gibt [5] Vierlinge."] }] },
    { lv: 2, txt: "Wie viele Drillinge (aus 3 Quadraten) gibt es?", cols: 1, items: [{ e: ["Es gibt [2] Drillinge."] }] },
    { lv: 3, txt: "Welche Vierlinge haben eine Spiegelachse?", cols: 3, items: [NZ([[0, 0], [0, 1], [0, 2], [0, 3]], 1, "I"), NZ([[0, 0], [0, 1], [1, 0], [1, 1]], 1, "O"), NZ([[0, 0], [0, 1], [0, 2], [1, 1]], 1, "T"), NZ([[0, 0], [1, 0], [2, 0], [2, 1]], 0, "L"), NZ([[0, 1], [0, 2], [1, 0], [1, 1]], 0, "S")] },
    { lv: 3, txt: "Lege mit einem L-Vierling und einem T-Vierling ein Rechteck.", cols: 1, items: [{ choice: { q: "Geht das?", opts: ["Ja", "Nein"], ok: 1 } }, N("Ein Rechteck aus 8 Kästchen ist 2 · 4 oder 1 · 8. Das T passt nicht hinein.", "Begründe …")] },
   ] },
 /* S. 8 */
 { t: "Würfelnetze",
   tasks: [
    { lv: 3, txt: "Welche Netze kann man zu einem Würfel falten? Schneide sie zum Prüfen aus Karopapier aus.", cols: 3, items: [
      NZ([[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], 1, "Netz 1"), NZ([[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], 0, "Netz 2"), NZ([[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]], 1, "Netz 3"),
      NZ([[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 1]], 0, "Netz 4"), NZ([[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], 1, "Netz 5"), NZ([[0, 0], [0, 1], [1, 0], [1, 1], [2, 1], [2, 2]], 0, "Netz 6")] },
    { lv: 3, txt: "Warum kann man das 2. und das 6. Netz nicht falten?", cols: 1, items: [{ choice: { q: "", opts: ["Vier Quadrate bilden ein großes Quadrat.", "Sie haben zu wenige Quadrate.", "Sie sind zu lang."], ok: 0 } }, N("Beim Falten müssten die vier Quadrate alle an einer Ecke zusammenkommen, das geht nicht.", "Erkläre …")] },
    { lv: 3, txt: "Bei einem Spielwürfel ergeben gegenüberliegende Seiten zusammen immer 7. Trage die fehlenden Zahlen ein.", cols: 1, items: [FT("Welche Felder liegen nach dem Falten gegenüber? Sie berühren sich im Netz nicht."), { gt: [[0, 1, "1"], [1, 0, "2"], [1, 1, "3"], [1, 2, "[5]"], [1, 3, "[4]"], [2, 1, "[6]"]], lab: "Spielwürfel-Netz" }] },
    { lv: 3, txt: "Es gibt 11 verschiedene Würfelnetze. Zeichne zwei Netze, die oben nicht vorkommen. Prüfe durch Ausschneiden und Falten.", cols: 1, items: [N("Zum Beispiel 1-4-1 mit versetzten Feldern oder die 3-3-Treppe.", "Meine Netze: …")] },
   ] },
 /* S. 9 */
 { t: "Figuren zählen",
   tasks: [
    { lv: 2, txt: "Wie viele Quadrate siehst du? Zähle auch die großen.", cols: 3, items: [FT("Zähle getrennt: kleine Quadrate, Quadrate aus 2 · 2, aus 3 · 3 …"), ...[[1, 1], [2, 5], [3, 14]].map(([n, q]) => ({ html: GITTER(n), e: [`[${q}] Quadrate`], lab: `Gitter ${n}` }))] },
    { lv: 3, txt: "Ergänze die Tabelle. Sage voraus, wie viele Quadrate ein 4 · 4-Gitter hat.", tables: [{ head: ["Gitter", "1 · 1", "2 · 2", "3 · 3", "4 · 4"], ex: [], rows: [["Quadrate", "1", "[5]", "[14]", "[30]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [{ choice: { q: "Es kommen 4, 9, 16 dazu. Das sind", opts: ["Quadratzahlen", "Zehnerzahlen", "ungerade Zahlen"], ok: 0 } }] },
    { lv: 3, txt: "Wie viele Dreiecke siehst du?", cols: 3, items: [[2, 3], [3, 6], [4, 10]].map(([k, n]) => ({ html: DREIECKE(k), e: [`[${n}] Dreiecke`], lab: `Dreiecke ${n}` })) },
    { lv: 3, txt: "", cols: 1, items: [{ e: ["Mit einer Linie mehr wären es [15] Dreiecke."] }] },
    { lv: 3, txt: "Im 2 · 2-Gitter gibt es auch Rechtecke, die keine Quadrate sind. Wie viele?", cols: 1, items: [{ html: GITTER(2), e: ["[4] Rechtecke, die keine Quadrate sind"], small: true }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Quadrate am Geobrett",
   tip: { l: ["Auf dem Geobrett kannst du Quadrate spannen.", "Sie dürfen auch schräg stehen."], vis: { geo: GEO([[0, 1], [1, 3], [3, 2], [2, 0]]) } },
   tasks: [
    { lv: 3, txt: "Spanne ein schräges Quadrat: Gehe von einer Ecke 2 nach rechts und 1 nach unten. Dann drehe dich und mache dasselbe.", cols: 1, items: [{ geo: GEOL([[0, 1], [1, 3], [3, 2], [2, 0]], 5, true), lab: "schräges Quadrat" }] },
    { lv: 3, txt: "Wie viele verschiedene Quadrat-Größen findest du auf dem 5 × 5-Geobrett?", cols: 1, items: [{ e: ["Ich habe [8] verschiedene Größen gefunden."], small: true }, N("4 gerade Quadrate (Seite 1, 2, 3, 4) und 4 schräge.", "Welche hast du gefunden?")] },
    { lv: 3, txt: "Welches Quadrat ist größer: das schräge mit dem Schritt „1 rechts, 1 runter“ oder ein gerades Quadrat mit Seite 1?", cols: 1, items: [{ choice: { q: "", opts: ["das schräge", "das gerade", "beide gleich"], ok: 0 } }, N("Das schräge besteht aus 4 halben Kästchen, also 2 ganzen Kästchen.", "Erkläre …")] },
    { lv: 3, txt: "Teile das große Quadrat mit einem Gummi in zwei gleiche Hälften. Finde vier verschiedene Arten (am echten Geobrett).", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Wie viele Würfel?", cols: 2, items: [ZAEHLW([[2, 2], [1, 1]]), ZAEHLW([[3, 1], [1, 0]])] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich zähle Würfel, auch wenn ich nicht alle sehen kann.", "Ich schreibe und lese Baupläne.", "Ich kann Ansichten von vorne, rechts und oben zeichnen.", "Ich spiegle Figuren, auch an schrägen Achsen.", "Ich finde alle Vierlinge und erkenne Würfelnetze.", "Ich zähle Figuren geschickt und finde Muster."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
