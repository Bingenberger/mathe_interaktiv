/* Klasse 4 · Heft 25 F · Vergrößern, Verkleinern, Maßstab, Plan (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Geometrie/F-Hefte/Heft25F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Vergrößern/Verkleinern am Nagelbrett (GEOX/GEOLX mit x nach rechts, y nach unten), Maßstabstabellen, Plan von Waldheim als SVG */
const HEFT = {
  id: "k4heft25f", nr: "25 F", klasse: 4, version: 1,
  title: "Maßstab und Plan",
  sub: "Doppelt und halb so lang, vergrößern, verkleinern, Maßstab, Größe in Wirklichkeit, Plan lesen · in kleinen Schritten",
  tool: ["lin"],
  hint: "Tipp: Ist das Bild größer oder kleiner als in Wirklichkeit? Jede Linie einzeln zählen und verdoppeln.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Karopapier, Lineal und ein Ortsplan sollten bereitliegen."],
    ["Aufbau", "Strecken doppelt und halb so lang → Rechtecke vergrößern → Figuren mit schrägen Linien → verkleinern → Maßstab in Tabellen (1 : 10, 1 : 100, 2 : 1) → Größe in Wirklichkeit → Plan lesen (Felder, Straßen) → mit dem Planmaßstab rechnen."],
    ["Typische Hürden", "Viele Kinder addieren beim Vergrößern (aus 3 wird 5) statt zu verdoppeln. Lassen Sie jede Linie einzeln zählen und verdoppeln. · Bei Maßstäben hilft die Frage: Ist das Bild größer oder kleiner als in Wirklichkeit?"],
    ["Interaktive Umsetzung", "Strecken werden am Bildschirm in Zentimetern gezeichnet, Figuren am Nagelbrett vergrößert und verkleinert. Maßstabstabellen und Rechnungen werden ausgefüllt. Der Plan von Waldheim ist als Bild eingeblendet; Felder und Straßen werden eingetragen. Der eigene Plan und die Wegbeschreibung bleiben Aufgaben für das Heft."],
  ],
};
const xy = v => v.map(([x, y]) => [y, x]);
const GEOX = (v, n) => GEO(xy(v), n), GEOLX = (v, n, a) => GEOL(xy(v), n, a);
const G = fmtN;
const STRK = (n, f) => ({ html: `<svg viewBox="0 0 ${n * 16 + 8} 20" width="${n * 16 + 8}" aria-hidden="true"><line x1="4" y1="10" x2="${n * 16 + 4}" y2="10" stroke="#2f5fb3" stroke-width="4" stroke-linecap="round"/>${Array.from({ length: n + 1 }, (_, i) => `<line x1="${4 + i * 16}" y1="4" x2="${4 + i * 16}" y2="16" stroke="#9db3c8"/>`).join("")}</svg>`, e: [`${n} Kästchen → ${f > 1 ? "doppelt" : "halb"} so lang: [${n * f}] Kästchen`], lab: `Strecke ${n} ${f > 1 ? "doppelt" : "halb"}` });
const DOPP = cm => ({ html: `<b>${cm} cm → doppelt so lang</b>`, strl: STRL(cm * 2, Math.max(6, cm * 2)), lab: `doppelt ${cm} cm` });
const HALBS = cm => ({ html: `<b>${cm} cm → halb so lang</b>`, strl: STRL(cm / 2, 6), lab: `halb ${cm} cm` });
const sc = (v, f) => v.map(([x, y]) => [x * f, y * f]);
const VG = (v, f = 2) => ({ multi: [{ geo: GEOX(v, 5) }, { geo: GEOLX(sc(v, f), 5, true) }], ops: [f > 1 ? "→ 2 : 1" : "→ 1 : 2"], lab: `${f > 1 ? "Vergrößern" : "Verkleinern"} ${v.map(p => p.join("")).join(" ")}` });
const MT = (head, bild, f, unitB = "cm", unitW = "cm", wdiv = 1) => ({ head: [head[0], ...bild.map(() => "")], ex: [], rows: [[head[1], ...bild.map(b => `${G(b)} ${unitB}`)], [head[2], ...bild.map(b => `[${G(b * f / wdiv)}] ${unitW}`)]] });
const GK = (m, gr) => ({ e: [`Maßstab ${m}`], choice: { q: "", opts: ["größer", "kleiner"], ok: gr ? 0 : 1 }, small: true, lab: `Maßstab ${m}` });
const WIRK = (name, cm) => ({ lang: LANG([["strecke", cm]], true), e: [`${name}, Maßstab 1 : 10`, `im Bild: [${cm}] cm`, `Wirklichkeit: [${cm}] · 10 = [${cm * 10}] cm`], small: true, lab: `${name} ${cm} cm` });
const BILD = (t, cm) => ({ html: `<span>${t}</span>`, strl: STRL(cm, Math.max(6, cm)), e: [`Im Bild: [${cm}] cm`], small: true, lab: t });
/* Plan von Waldheim: 8 Spalten A–H, 6 Zeilen */
const ORTE = { Schule: "B1", See: "E1", Kiosk: "G2", Rathaus: "C3", Garten: "E3", Park: "A4", Spielplatz: "F4", Bahnhof: "H5", Wald: "B6", Museum: "D6", Sportplatz: "G6" };
const PLAN = (() => { const d = 44, o = 22; let s = `<svg viewBox="0 0 ${o + 8 * d + 4} ${o + 6 * d + 4}" width="470" style="max-width:100%;height:auto" aria-label="Plan von Waldheim">`;
  for (let c = 0; c < 8; c++) s += `<text x="${o + c * d + d / 2}" y="15" text-anchor="middle" font-size="13" font-weight="700">${"ABCDEFGH"[c]}</text>`;
  for (let r = 0; r < 6; r++) s += `<text x="9" y="${o + r * d + d / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700">${r + 1}</text>`;
  s += `<rect x="${o}" y="${o}" width="${8 * d}" height="${6 * d}" fill="#f4f8ec" stroke="#556"/>`;
  for (let c = 1; c < 8; c++) s += `<line x1="${o + c * d}" y1="${o}" x2="${o + c * d}" y2="${o + 6 * d}" stroke="#c9d3bd" stroke-dasharray="3 3"/>`;
  for (let r = 1; r < 6; r++) s += `<line x1="${o}" y1="${o + r * d}" x2="${o + 8 * d}" y2="${o + r * d}" stroke="#c9d3bd" stroke-dasharray="3 3"/>`;
  const road = (x1, y1, x2, y2, name, vert) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b9a37a" stroke-width="7"/><text x="${vert ? x1 + 4 : (x1 + x2) / 2}" y="${vert ? (y1 + y2) / 2 : y1 - 5}" font-size="10" fill="#6d5a37" ${vert ? `transform="rotate(90 ${x1 + 4} ${(y1 + y2) / 2})"` : ""} text-anchor="middle">${name}</text>`;
  s += road(o, o + 2 * d, o + 8 * d, o + 2 * d, "Lindenstraße") + road(o, o + 4 * d, o + 8 * d, o + 4 * d, "Bachstraße") + road(o + 3 * d, o, o + 3 * d, o + 6 * d, "Mühlenweg", true) + road(o + 6 * d, o, o + 6 * d, o + 6 * d, "Turmallee", true);
  Object.entries(ORTE).forEach(([n, f]) => { const c = "ABCDEFGH".indexOf(f[0]), r = +f[1] - 1; s += `<text x="${o + c * d + d / 2}" y="${o + r * d + d / 2 + 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2b4f2b">${n}</text>`; });
  return s + "</svg>"; })();
const FELD = n => ({ e: [`${n}: [${ORTE[n]}]`] });
const WAS = f => { const n = Object.keys(ORTE).find(k => ORTE[k] === f); return { e: [`${f}: [${n}]`] }; };
const STRASSE = (t, name) => ({ e: [t], choice: { q: "", opts: ["Lindenstraße", "Mühlenweg", "Bachstraße", "Turmallee"], ok: ["Lindenstraße", "Mühlenweg", "Bachstraße", "Turmallee"].indexOf(name) }, small: true, lab: name });
const PW = cm => ({ e: [`Plan ${cm} cm → wirklich [${cm * 100}] m`] });
const WP = m => ({ e: [`wirklich ${m} m → Plan [${m / 100}] cm`] });

const PAGES = [
 /* S. 2 */
 { t: "Doppelt und halb so lang",
   tip: { l: ["Doppelt so lang heißt: 2-mal so lang.", "Aus 3 Kästchen werden 6 Kästchen."] },
   tasks: [
    { lv: 1, txt: "Wie lang ist die Strecke doppelt so lang?", cols: 2, items: [3, 2, 4, 5].map(n => STRK(n, 2)) },
    { lv: 1, txt: "Zeichne doppelt so lang.", cols: 1, items: [2, 3].map(DOPP) },
    { lv: 2, txt: "Wie lang ist die Strecke halb so lang?", cols: 2, items: [6, 4, 8, 10].map(n => STRK(n, .5)) },
    { lv: 2, txt: "Zeichne halb so lang.", cols: 1, items: [8, 6].map(HALBS) },
   ] },
 /* S. 3 */
 { t: "Vergrößern",
   tip: { l: ["Ich verdopple jede Linie.", "Ich zähle die Kästchen und zeichne doppelt so viele."] },
   tasks: [
    { lv: 1, txt: "Vergrößere im Maßstab 2 : 1.", cols: 1, items: [VG([[0, 0], [2, 0], [2, 1], [0, 1]]), VG([[0, 0], [1, 0], [1, 1], [0, 1]])] },
    { lv: 2, txt: "", cols: 1, items: [VG([[0, 0], [1, 0], [1, 2], [0, 2]]), VG([[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]])] },
   ] },
 /* S. 4 */
 { t: "Weiter vergrößern",
   tip: { l: ["Schräge Linien: Ich zähle nach rechts und nach oben.", "Beides verdopple ich."] },
   tasks: [
    { lv: 1, txt: "Vergrößere im Maßstab 2 : 1.", cols: 1, items: [VG([[0, 2], [2, 2], [0, 0]]), VG([[0, 2], [2, 2], [1, 0]])] },
    { lv: 2, txt: "", cols: 1, items: [VG([[0, 0], [2, 1], [0, 2]]), VG([[1, 0], [2, 1], [1, 2], [0, 1]])] },
   ] },
 /* S. 5 */
 { t: "Verkleinern",
   tip: { l: ["Im Maßstab 1 : 2 halbiere ich jede Linie."] },
   tasks: [
    { lv: 1, txt: "Verkleinere im Maßstab 1 : 2.", cols: 1, items: [VG([[0, 0], [4, 0], [4, 2], [0, 2]], .5), VG([[0, 0], [2, 0], [2, 4], [0, 4]], .5)] },
    { lv: 2, txt: "", cols: 1, items: [VG([[0, 4], [4, 4], [0, 0]], .5), VG([[2, 0], [4, 2], [2, 4], [0, 2]], .5)] },
   ] },
 /* S. 6 */
 { t: "Maßstab lesen",
   tip: { l: ["Maßstab 1 : 10 heißt:", "1 cm im Bild sind 10 cm in Wirklichkeit."] },
   tasks: [
    { lv: 1, txt: "Maßstab 1 : 10. Ergänze.", tables: [MT(["1 : 10", "Bild", "Wirklichkeit"], [1, 2, 3, 5, 8], 10)] },
    { lv: 1, txt: "Maßstab 1 : 100. Ergänze.", tables: [MT(["1 : 100", "Bild", "Wirklichkeit"], [1, 2, 4, 6, 9], 100, "cm", "m", 100)] },
    { lv: 2, txt: "Maßstab 2 : 1. Das Bild ist größer. Ergänze.", tables: [MT(["2 : 1", "Wirklichkeit", "Bild"], [1, 2, 3, 5, 7], 2)] },
    { lv: 2, txt: "Ist das Bild größer oder kleiner als in Wirklichkeit?", cols: 2, items: [["1 : 10", 0], ["3 : 1", 1], ["1 : 100", 0], ["5 : 1", 1]].map(([m, g]) => GK(m, g)) },
    { lv: 2, txt: "Maßstab 1 : 5. Ergänze.", tables: [MT(["1 : 5", "Bild", "Wirklichkeit"], [1, 2, 4, 6, 10], 5)] },
   ] },
 /* S. 7 */
 { t: "Größe in Wirklichkeit",
   tip: { l: ["Ich messe im Bild.", "Dann rechne ich mal 10."] },
   tasks: [
    { lv: 1, txt: "Miss im Bild. Wie groß ist es in Wirklichkeit?", cols: 2, items: [["Rucksack", 4], ["Fußball", 2], ["Koffer", 5], ["Buch", 3]].map(([n, c]) => WIRK(n, c)) },
    { lv: 2, txt: "Rechne um und zeichne als Strecke im Maßstab 1 : 10.", cols: 1, items: [BILD("Ein Tisch ist 80 cm lang.", 8), BILD("Ein Stuhl ist 50 cm hoch.", 5), BILD("Ein Fenster ist 1 m breit.", 10)] },
   ] },
 /* S. 8 */
 { t: "Einen Plan lesen",
   tip: { l: ["Ich suche zuerst den Buchstaben oben.", "Dann gehe ich nach unten bis zur Zahl."], eq: "Schule: B1" },
   tasks: [
    { lv: 1, txt: "Das ist der Plan von Waldheim. In welchem Feld liegt …", cols: 1, items: [{ html: PLAN, lab: "Plan" }] },
    { lv: 1, txt: "", cols: 2, items: ["Schule", "See", "Rathaus", "Bahnhof"].map(FELD) },
    { lv: 2, txt: "", cols: 2, items: ["Kiosk", "Museum"].map(FELD) },
   ] },
 /* S. 9 */
 { t: "Felder und Straßen",
   tip: { l: ["Ich schaue auf den Plan von Waldheim."] },
   tasks: [
    { lv: 1, txt: "Was liegt in diesem Feld?", cols: 1, items: [{ html: PLAN, lab: "Plan 2" }] },
    { lv: 1, txt: "", cols: 2, items: ["A4", "B6", "E3", "D6", "F4", "G6"].map(WAS) },
    { lv: 2, txt: "Welche Straße ist es?", cols: 1, items: [STRASSE("Sie geht von oben nach unten zwischen C und D.", "Mühlenweg"), STRASSE("Sie geht von links nach rechts zwischen Zeile 2 und 3.", "Lindenstraße"), STRASSE("Sie geht von links nach rechts zwischen Zeile 4 und 5.", "Bachstraße")] },
    { lv: 2, txt: "Beschreibe im Heft den Weg von der Schule zum Spielplatz. Zeichne einen eigenen kleinen Plan.", cols: 1, items: [{ e: ["Die Schule liegt in [B1], der Spielplatz in [F4]."] }] },
   ] },
 /* S. 10 */
 { t: "Mit dem Plan rechnen",
   tip: { l: ["Maßstab 1 : 10 000:", "1 cm auf dem Plan sind 100 m in Wirklichkeit."] },
   tasks: [
    { lv: 1, txt: "Ergänze.", cols: 3, items: [1, 2, 3, 4, 5, 10].map(cm => ({ e: [`${cm} cm → [${cm * 100}] m`] })) },
    { lv: 1, txt: "Wie weit ist es in Wirklichkeit?", cols: 1, items: [6, 7, 9].map(PW) },
    { lv: 2, txt: "Wie viele cm sind es auf dem Plan?", cols: 1, items: [200, 500, 800, 1000].map(WP) },
    { lv: 2, txt: "Lena wohnt 3 cm (auf dem Plan) von der Schule entfernt. Wie weit läuft sie in Wirklichkeit?", cols: 1, items: [{ e: ["Sie läuft [300] m."] }] },
   ], more: "plan" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Vergrößere im Maßstab 2 : 1.", cols: 1, items: [VG([[0, 0], [2, 0], [2, 1], [0, 1]])] },
    { lv: 1, txt: "Verkleinere im Maßstab 1 : 2.", cols: 1, items: [VG([[0, 0], [4, 0], [4, 4], [0, 4]], .5)] },
    { lv: 2, txt: "Maßstab 1 : 10. Im Bild 4 cm. In Wirklichkeit?", cols: 1, items: [{ e: ["[40] cm"] }] },
    { lv: 2, txt: "In welchem Feld liegt der See auf dem Plan von Waldheim?", cols: 1, items: [FELD("See")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich vergrößere und verkleinere Figuren.", "Ich rechne mit dem Maßstab 1 : 10.", "Ich finde Felder auf einem Plan."] },
   ] },
];

const MORE = {
  plan: { cols: 1, n: 3, gen: () => Math.random() < .5 ? PW(rnd(2, 15)) : WP(rnd(2, 15) * 100) },
};
