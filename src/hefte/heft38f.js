/* Heft 38 F · Körper (Förderheft Geometrie, lila Eule)
   Quelle: Mathe2_Heft38F_Koerper.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft38f", nr: "38 F", version: 1,
  title: "Körper",
  sub: "Würfel, Quader, Kugel, Pyramide, Kegel, Zylinder · rollen, stehen, Ecken und Flächen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Nimm den echten Körper in die Hand.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die in der Geometrie mehr Zeit, mehr Handeln und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Echte Körper und ein Fühlsäckchen sollten bereitliegen."],
    ["Aufbau", "Drei Körper (Würfel, Quader, Kugel) mit Auswahl → drei weitere (Pyramide, Kegel, Zylinder) → Namen schreiben mit Wortkasten → rollen/stehen ausprobieren → Ecken und Flächen zählen mit Markierungen."],
    ["Typische Hürden", "Würfel und Quader werden verwechselt: Flächen vergleichen (beim Würfel alle gleich). · Kegel und Pyramide: Spitze gleich, Grundfläche verschieden (Kreis/Quadrat). · Beim Zählen wird doppelt gezählt: jede gezählte Ecke markieren. · Kugel „hat keine Fläche“: Die gebogene Oberfläche zählt hier als eine Fläche."],
    ["Interaktive Umsetzung", "Fühlsäckchen und Ausprobieren am schrägen Brett bleiben Handlungsaufgaben im Raum. Namen werden ohne Groß-/Kleinschreibung geprüft."],
  ],
};
const NAME = { wuerfel: "Würfel", quader: "Quader", kugel: "Kugel", pyramide: "Pyramide", kegel: "Kegel", zylinder: "Zylinder" };
const WIE = (k, opts) => ({ kp: KOE(k), choice: { q: "", opts: opts.map(o => NAME[o]), ok: opts.indexOf(k), hint: "Hat er Ecken? Ist die Grundfläche rund oder eckig?" }, lab: `Körper ${NAME[k]}` });
const DING = (d, k, opts) => ({ e: [d], choice: { q: "", opts: opts.map(o => NAME[o]), ok: opts.indexOf(k) }, small: true, lab: d });
const SCHREIB = k => ({ kp: KOE(k), e: [`[${NAME[k]}]`], lab: `Name ${NAME[k]}` });
const ROLL = (k, ok) => ({ kp: KOE(k), choice: { q: "", opts: ["rollt", "steht", "beides"], ok, hint: "Lege den Körper auf ein schräges Brett." }, lab: `Rollt ${NAME[k]}` });
const K3 = ["wuerfel", "quader", "kugel"], K6 = ["pyramide", "kegel", "zylinder"];

const PAGES = [
 /* S. 2 */
 { t: "Würfel, Quader, Kugel", foot: "Echte Körper in die Hand nehmen und ertasten (Fühlsäckchen).",
   tip: { l: ["Das sind drei Körper."], multi: K3.map(k => ({ kp: { ...KOE(k), cap: NAME[k] } })) },
   tasks: [
    { lv: 1, mat: true, txt: "Wie heißt der Körper? Tippe an.", cols: 3, items: ["kugel", "wuerfel", "quader", "wuerfel", "kugel", "quader"].map(k => WIE(k, K3)) },
    { lv: 1, txt: "Welcher Körper ist das? Tippe an.", cols: 3, items: [["Ball", "kugel"], ["Spielwürfel", "wuerfel"], ["Schuhkarton", "quader"]].map(([d, k]) => DING(d, k, K3)) },
   ], more: "name" },
 /* S. 3 */
 { t: "Pyramide, Kegel, Zylinder",
   tip: { l: ["Das sind noch drei Körper."], multi: K6.map(k => ({ kp: { ...KOE(k), cap: NAME[k] } })) },
   tasks: [
    { lv: 1, txt: "Wie heißt der Körper? Tippe an.", cols: 3, items: ["kegel", "zylinder", "pyramide", "zylinder", "kegel", "pyramide"].map(k => WIE(k, K6)) },
    { lv: 1, txt: "Welcher Körper ist das? Tippe an.", cols: 3, items: [["Dose", "zylinder"], ["Eistüte", "kegel"], ["Zelt", "pyramide"]].map(([d, k]) => DING(d, k, K6)) },
   ], more: "name" },
 /* S. 4 */
 { t: "Körper benennen",
   tasks: [
    { lv: 1, txt: "Schreibe den Namen: Würfel, Quader, Pyramide, Kegel, Zylinder, Kugel.", cols: 3, items: ["quader", "kugel", "kegel", "wuerfel", "zylinder", "pyramide"].map(SCHREIB) },
    { lv: 1, txt: "Welcher Körper ist das?", tables: [{ head: ["Gegenstand", "Körper"], ex: [], rows: [["Ball", "[Kugel]"], ["Dose", "[Zylinder]"], ["Spielwürfel", "[Würfel]"]] }] },
    { lv: 2, txt: "Tippe den richtigen Namen an.", cols: 3, items: [WIE("kegel", ["kegel", "pyramide"]), WIE("quader", ["wuerfel", "quader"]), WIE("zylinder", ["zylinder", "kugel"])] },
   ], more: "name" },
 /* S. 5 */
 { t: "Rollen oder stehen?", foot: "Körper auf ein schräges Brett legen und ausprobieren. Kegel und Zylinder können beides.",
   tip: { l: ["Eine Kugel kann rollen."], vis: { kp: KOE("kugel") }, r: ["Ein Würfel bleibt stehen."] },
   tasks: [
    { lv: 1, mat: true, txt: "Probiere aus. Rollt der Körper, steht er, oder kann er beides? Tippe an.", cols: 3, items: [ROLL("wuerfel", 1), ROLL("quader", 1), ROLL("pyramide", 1), ROLL("kegel", 2), ROLL("zylinder", 2), ROLL("kugel", 0)] },
    { lv: 1, txt: "Was stimmt? Tippe an.", cols: 1, items: [{ pk: PK(["Eine Kugel rollt.", "Ein Würfel rollt.", "Ein Zylinder rollt.", "Ein Quader steht."], ["Eine Kugel rollt.", "Ein Zylinder rollt.", "Ein Quader steht."]), lab: "Was stimmt" }] },
    { lv: 2, txt: "Wie viele Körper können rollen? Zähle oben.", cols: 1, items: [{ e: ["[3] Körper: Kugel, Kegel und Zylinder"] }] },
   ], more: "roll" },
 /* S. 6 */
 { t: "Ecken und Flächen", foot: "Ecken mit Klebepunkten, Flächen mit Klebezetteln markieren, damit nichts doppelt gezählt wird.",
   tip: { l: ["Ich klebe auf jede Ecke einen Punkt und zähle."], vis: { kp: { ...KOE("wuerfel"), size: 100, cap: "Ecke · Kante · Fläche" } } },
   tasks: [
    { lv: 1, mat: true, txt: "Wie viele Ecken? Zähle am Körper.", tables: [{ head: ["Körper", "Ecken"], ex: [0], rows: [["Würfel", "8"], ["Quader", "[8]"], ["Pyramide", "[5]"], ["Kugel", "[0]"]] }] },
    { lv: 1, txt: "Tippe am Würfel alle Ecken an.", cols: 1, items: [{ ecken: ECKEN(), e: ["[8] Ecken"], row: true }] },
    { lv: 1, txt: "Wie viele Flächen? Zähle am Körper.", tables: [{ head: ["Körper", "Flächen"], ex: [0], rows: [["Würfel", "6"], ["Quader", "[6]"], ["Pyramide", "[5]"], ["Zylinder", "[3]"]] }] },
    { lv: 3, txt: "Rechne.", cols: 1, items: [{ e: ["2 Würfel haben zusammen [16] Ecken."], small: true }, { e: ["2 Pyramiden haben zusammen [10] Ecken."], small: true }] },
   ], more: "ecken" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie heißt der Körper? Tippe an.", cols: 3, items: [WIE("wuerfel", ["wuerfel", "kugel"]), WIE("zylinder", ["kegel", "zylinder"]), WIE("pyramide", ["pyramide", "quader"])] },
    { lv: 1, txt: "Rollt er oder steht er?", cols: 2, items: [{ kp: KOE("kugel"), choice: { q: "", opts: ["rollt", "steht"], ok: 0 } }, { kp: KOE("quader"), choice: { q: "", opts: ["rollt", "steht"], ok: 1 } }] },
    { lv: 1, txt: "Wie viele Ecken hat ein Würfel?", cols: 1, items: [{ e: ["[8] Ecken"] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Namen der Körper.", "Ich weiß, ob ein Körper rollt oder steht.", "Ich zähle Ecken und Flächen."] },
   ] },
];

const ALLK = [...K3, ...K6], RO = { wuerfel: 1, quader: 1, pyramide: 1, kegel: 2, zylinder: 2, kugel: 0 };
const MORE = {
  name: { cols: 3, n: 3, gen: () => { const k = pick(ALLK); let b; do b = pick(ALLK); while (b === k); return Math.random() < .5 ? WIE(k, Math.random() < .5 ? [k, b] : [b, k]) : SCHREIB(k); } },
  roll: { cols: 3, n: 3, gen: () => { const k = pick(ALLK); return ROLL(k, RO[k]); } },
  ecken: { cols: 1, n: 2, gen: () => pick([{ e: ["Ein Quader hat [8] Ecken."] }, { e: ["Eine Pyramide hat [5] Ecken."] }, { e: ["3 Würfel haben zusammen [24] Ecken."] }, { e: ["Ein Würfel hat [6] Flächen."] }]) },
};
