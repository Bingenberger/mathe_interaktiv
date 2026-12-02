/* Klasse 1 · Heft 33 F · Körper und Bauen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft33F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   KSV(name) Körperbilder als SVG-Text (Kugel, Würfel, Quader, Zylinder, Pyramide, Kegel) · NAME Namen wählen · ALLT Körper im Alltag · TW/GB Würfel zählen */
const HEFT = {
  id: "k1heft33f", nr: "33 F", klasse: 1, version: 1,
  title: "Körper und Bauen",
  sub: "Körper erkennen und benennen, Bauen und zählen, Würfelgebäude · in kleinen Schritten",
  tool: ["koe", "wb"],
  hint: "Tipp: Ein Würfel hat lauter gleich große Quadrate. Zähle jeden Würfel und tippe ihn dabei an.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Körper noch nicht sicher benennen. Körpermodelle fühlen und Dinge aus dem Alltag zuordnen steht am Anfang. Beim Würfelzählen wird jeder Würfel angetippt, damit keiner doppelt oder gar nicht gezählt wird."],
    ["Aufbau", "Namen der Körper kennenlernen (Kugel, Würfel, Quader, Zylinder, Pyramide, Kegel) → Namen zuordnen → Würfel finden → Körper im Alltag, Rollen → Würfelgebäude in einer Reihe zählen → Gebäude mit 4 und 5 Würfeln."],
    ["Typische Hürden", "Würfel und Quader werden verwechselt: Sind alle Flächen gleich groß? · Zylinder und Kegel werden verwechselt: Hat er eine Spitze? · Verdeckte Würfel werden vergessen: mit Steckwürfeln nachbauen."],
    ["Interaktive Umsetzung", "Namen und Bilder antippen, Anzahlen eintippen. Das Fühlen der Körpermodelle, das Rollen und das Bauen mit Steckwürfeln geschieht mit echtem Material."],
  ],
};
const KN = { kugel: "Kugel", wuerfel: "Würfel", quader: "Quader", zyl: "Zylinder", pyr: "Pyramide", kegel: "Kegel" };
const KSV = (n, s = 52) => { const P = (d, f) => `<path d="${d}" fill="${f}" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/>`;
  const body = n === "kugel" ? `<circle cx="40" cy="42" r="26" fill="#ef9a9a" stroke="#333" stroke-width="1.5"/><ellipse cx="40" cy="42" rx="26" ry="8" fill="none" stroke="#c66" stroke-width="1"/><circle cx="31" cy="32" r="6" fill="#fff" opacity=".5"/>`
    : n === "wuerfel" ? P("M14 28 L48 28 L48 66 L14 66 Z", "#7fb6e6") + P("M14 28 L28 14 L62 14 L48 28 Z", "#a9d0f2") + P("M48 28 L62 14 L62 52 L48 66 Z", "#4f8fc4")
    : n === "quader" ? P("M6 38 L54 38 L54 62 L6 62 Z", "#9ccc65") + P("M6 38 L20 26 L68 26 L54 38 Z", "#c5e1a5") + P("M54 38 L68 26 L68 50 L54 62 Z", "#7cb342")
    : n === "zyl" ? P("M20 18 L20 64 A20 7 0 0 0 60 64 L60 18 Z", "#f2c94c") + `<ellipse cx="40" cy="18" rx="20" ry="7" fill="#fbe08a" stroke="#333" stroke-width="1.5"/>`
    : n === "pyr" ? P("M40 8 L10 62 L46 72 Z", "#f4b27a") + P("M40 8 L46 72 L70 58 Z", "#d98a4a")
    : P("M40 6 L16 64 A24 8 0 0 0 64 64 Z", "#d7a6ef");
  return `<svg viewBox="0 0 80 80" width="${s}" height="${s}" role="img" aria-label="${KN[n]}">${body}</svg>`; };
const NAME = (n, others) => { const o = [n, ...others].sort((a, b) => KN[a].localeCompare(KN[b])); return { html: `<div class="k1ref">${KSV(n, 60)}</div>`, choice: { q: "", opts: o.map(x => KN[x]), ok: o.indexOf(n) }, lab: KN[n] }; };
const ALLT = (emo, ok, other) => { const o = [ok, other].sort((a, b) => KN[a].localeCompare(KN[b])); return { html: `<div class="k1ref" style="font-size:40px">${emo}</div>`, choice: { q: "", opts: o.map(x => KN[x]), ok: o.indexOf(ok) }, lab: `${emo}: ${KN[ok]}` }; };
const SORT = (list, want) => ({ bw: BW(list.map(n => ({ html: KSV(n, 46) })), list.map((x, i) => want.includes(x) ? i : -1).filter(i => i >= 0)), lab: `alle ${want}` });
const TW = hs => ({ turm: TURM(hs), e: [`[${hs.reduce((a, b) => a + b, 0)}] Würfel`], lab: `Türme ${hs.join(", ")}` });
const GB = rows => ({ bau2: BAU2(rows), e: [`[${rows.flat().reduce((a, b) => a + b, 0)}] Würfel`], lab: `Gebäude ${rows.map(r => r.join("")).join("/")}` });
const ALL = Object.keys(KN);

const PAGES = [
 /* S. 2 */
 { t: "Körper", foot: "Körpermodelle fühlen. Namen lesen und zuordnen.",
   tip: { l: ["Die Kugel ist rund.", "Sie kann rollen."], vis: { html: KSV("kugel", 56) } },
   tasks: [
    { lv: 1, txt: "Lies die Namen. Fühle die Körper.", cols: 3, items: ["kugel", "wuerfel", "quader"].map(n => ({ html: `<div style="text-align:center">${KSV(n, 70)}<div class="k1txt"><b>${KN[n]}</b></div></div>`, lab: KN[n] })) },
    { lv: 1, txt: "Lies die Namen. Fühle die Körper.", cols: 3, items: ["zyl", "pyr", "kegel"].map(n => ({ html: `<div style="text-align:center">${KSV(n, 70)}<div class="k1txt"><b>${KN[n]}</b></div></div>`, lab: KN[n] })) },
    { lv: 1, txt: "Wie heißt der Körper? Tippe den Namen an.", cols: 3, items: [NAME("kugel", ["wuerfel"]), NAME("wuerfel", ["quader"]), NAME("quader", ["kugel"])] },
   ], more: "name" },
 /* S. 3 */
 { t: "Körper", foot: "Die Namen von Seite 2 helfen. Würfel: alle Seiten gleich groß.",
   tasks: [
    { lv: 1, txt: "Wie heißt der Körper? Tippe den Namen an.", cols: 3, items: [NAME("zyl", ["kegel", "quader"]), NAME("kegel", ["pyr", "zyl"]), NAME("pyr", ["kegel", "wuerfel"]), NAME("wuerfel", ["quader", "kugel"]), NAME("kugel", ["zyl", "kegel"]), NAME("quader", ["wuerfel", "pyr"])] },
    { lv: 1, txt: "Tippe alle Würfel an.", cols: 1, items: [SORT(["wuerfel", "quader", "wuerfel", "kugel", "wuerfel", "zyl"], ["wuerfel"])] },
   ], more: "name" },
 /* S. 4 */
 { t: "Körper im Alltag", foot: "Nur zwei Möglichkeiten zur Auswahl. Rollen können Kugel, Zylinder und Kegel.",
   tasks: [
    { lv: 1, txt: "Welcher Körper ist das? Tippe an.", cols: 3, items: [ALLT("⚽", "kugel", "wuerfel"), ALLT("🎲", "wuerfel", "kugel"), ALLT("🥫", "zyl", "quader"), ALLT("📦", "quader", "kegel"), ALLT("🍦", "kegel", "kugel"), ALLT("🎄", "kegel", "zyl")] },
    { lv: 1, txt: "Welche Körper können rollen? Probiere aus. Tippe sie an.", cols: 1, items: [SORT(["kugel", "wuerfel", "quader", "zyl", "pyr", "kegel"], ["kugel", "zyl", "kegel"])] },
   ], more: "allt" },
 /* S. 5 */
 { t: "Würfelgebäude", foot: "Nur eine Reihe: alle Würfel sind sichtbar.",
   tip: { l: ["Ich zähle jeden Würfel.", "Ich tippe ihn dabei an."] },
   tasks: [
    { lv: 1, txt: "Wie viele Würfel?", cols: 3, items: [TW([1, 1]), TW([2]), TW([1, 1, 1]), TW([2, 1]), TW([3]), TW([1, 2])] },
   ], more: "tw" },
 /* S. 6 */
 { t: "Würfelgebäude", foot: "Mit Steckwürfeln nachbauen. Bauen ist eine offene Aufgabe.",
   tasks: [
    { lv: 1, txt: "Wie viele Würfel?", cols: 3, items: [GB([[2, 2]]), TW([1, 3]), TW([2, 1, 1]), TW([1, 1, 1, 1]), TW([3, 1]), GB([[2, 2, 1]])] },
    { lv: 2, txt: "Baue mit Steckwürfeln einen Turm aus 4 Würfeln und ein Gebäude aus 5 Würfeln. Wie viele Würfel sind das zusammen?", cols: 1, items: [{ e: ["4 + 5 = [9]"], lab: "Würfel zusammen" }] },
   ], more: "tw" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie heißt der Körper?", cols: 3, items: [NAME("kugel", ["kegel"]), NAME("wuerfel", ["quader"]), NAME("zyl", ["kegel"])] },
    { lv: 1, txt: "Welcher Körper ist das?", cols: 2, items: [ALLT("🔴", "kugel", "quader"), ALLT("🧱", "quader", "kegel")] },
    { lv: 1, txt: "Wie viele Würfel?", cols: 2, items: [TW([2, 1]), TW([1, 1, 2])] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Körper.", "Ich finde Körper im Alltag.", "Ich kann Würfel zählen."] },
   ] },
];
const DINGE = [["⚽", "kugel"], ["🏀", "kugel"], ["🎲", "wuerfel"], ["📦", "quader"], ["🥫", "zyl"], ["🍦", "kegel"], ["🧱", "quader"]];
const MORE = {
  name: { cols: 3, n: 3, gen: () => { const n = ALL[rnd(0, 5)], o = ALL.filter(x => x !== n); return NAME(n, [o[rnd(0, 4)]].filter((x, i, a) => a.indexOf(x) === i)); } },
  allt: { cols: 3, n: 3, gen: () => { const [e, k] = DINGE[rnd(0, DINGE.length - 1)], o = ALL.filter(x => x !== k); return ALLT(e, k, o[rnd(0, 4)]); } },
  tw: { cols: 3, n: 3, gen: () => TW(Array.from({ length: rnd(1, 3) }, () => rnd(1, 3))) },
};
