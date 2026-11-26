/* Heft 24 F · Malaufgaben verstehen (Förderheft, lila Eule)
   Quelle: Mathe2_Heft24F_Malaufgaben_verstehen.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft24f", nr: "24 F", version: 1,
  title: "Malaufgaben verstehen",
  sub: "Gleich große Gruppen, plus und mal, Einmaleins mit 2, 10 und 5 · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Erst: Wie oft? Dann: Wie viele?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Gleich große Gruppen erkennen → Gruppen in Sprache beschreiben („3 Tüten mit je 2 Keksen“) → gleiche Zahlen addieren → Malaufgabe als verkürzte Plusaufgabe → Bilder und Punktefelder lesen und zeichnen → Einmaleins mit 2 (Verdoppeln), 10 (Zehner) und 5 (Hälfte von 10, Hände)."],
    ["Sprache", "Die Satzmuster „wie oft – wie viele“ und „… mit je …“ sind der Kern des Heftes. Lassen Sie jede Malaufgabe zuerst sprechen und mit Plättchen legen, bevor sie geschrieben wird."],
    ["Typische Hürden", "Einzelnes Abzählen aller Dinge: auf die Gruppen zeigen lassen („Wie viele Teller?“). · Vertauschen von Anzahl der Gruppen und Gruppengröße: für das Ergebnis unproblematisch, sprachlich aber klären. · Plusaufgabe mit verschiedenen Zahlen (4 + 2 statt 2 + 2 + 2 + 2): zurück zu „gleich viele?“."],
  ],
};
const APF = "🍎", KEK = "🍪", STE = "⭐", EIE = "🥚", KUG = "🔵", PLA = "🔴";
const PL = { teller: "Teller", tuete: "Tüten", glas: "Gläser", schachtel: "Kästen" };
const DG = { [APF]: "Äpfeln", [KEK]: "Keksen", [STE]: "Sternen", [EIE]: "Eiern", [KUG]: "Kugeln" };
const MZ = (n, k, ex) => ex ? `${n} · ${k} = ${n * k}` : `[${n}] · [${k}] = [${n * k}]`;
const SUM = (n, k, ex) => Array(n).fill(k).join(" + ") + (ex ? ` = ${n * k}` : ` = [${n * k}]`);
const GLEICH = (n) => ({ grp: GRP("teller", APF, n), choice: { q: "", opts: ["gleich viele", "nicht gleich viele"], ok: n.every(x => x === n[0]) ? 0 : 1, hint: "Zähle auf jedem Teller nach." }, lab: `Gleich viele? ${n.join(", ")}` });
const JE = (c, it, n, k, ex, word) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [ex ? `${n} ${word || PL[c]} mit je ${k} ${DG[it]}.` : `[${n}] ${word || PL[c]} mit je [${k}] ${DG[it]}.`], ex, lab: `${n} mit je ${k}` });
const LEG = (c, it, n, k, txt) => ({ html: `<span style="font-size:18px">${txt}</span>`, grp: GRPL(c, it, Array(n).fill(k)), lab: txt });
const PB = (c, it, n, k, ex) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [SUM(n, k, ex)], ex, lab: `${n} mal ${k}` });
const PM = (c, it, n, k, ex) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [SUM(n, k, ex), MZ(n, k, ex)], ex, lab: `${n} mal ${k}` });
const BM = (c, it, n, k, ex) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [MZ(n, k, ex)], ex, lab: `Bild ${n} · ${k}` });
const PR = (r, c, ex) => ({ arr: ARR(r, c), e: [ex ? `${r} Reihen mit je ${c} Punkten` : `[${r}] Reihen mit je [${c}] Punkten`, MZ(r, c, ex)], ex, lab: `Punktefeld ${r} · ${c}` });
const PZ = (r, c, txt = true) => ({ html: txt ? `<span style="font-size:16px">${r} Reihen mit je ${c} Punkten</span>` : `<span style="font-size:18px">${r} · ${c}</span>`, arr: ARRL(r, c, Math.max(5, r), 10), e: [`${r} · ${c} = [${r * c}]`], lab: `Punktefeld malen ${r} · ${c}` });
const RE = (l, k) => l.map(n => ({ e: [`${[1, 2, 5, 10].includes(n) ? "⚡ " : ""}${n} · ${k} = [${n * k}]`] }));
const ERG = (l, k) => l.map(r => ({ e: [`[${r / k}] · ${k} = ${r}`] }));
const VB = (a, opts, ok) => ({ choice: { q: `${a} =`, opts, ok, hint: "Rechne die Aufgabe aus." } });

const PAGES = [
 /* S. 2 */
 { t: "Gleich viele?", foot: "Malaufgaben gibt es nur, wenn alle Gruppen gleich groß sind.",
   tip: { l: ["Auf jedem Teller sind 3 Äpfel.", "Alle Teller haben gleich viele."], vis: { grp: GRP("teller", APF, [3, 3, 3]) }, r: ["Das passt zum Malnehmen."] },
   tasks: [
    { lv: 1, txt: "Sind auf jedem Teller gleich viele Äpfel? Tippe an.", cols: 2, items: [[3, 3, 3], [2, 4, 3], [5, 5], [4, 4, 3, 4]].map(GLEICH) },
    { lv: 1, txt: "Gleich viele? Tippe an.", cols: 2, items: [{ grp: GRP("tuete", KEK, [2, 2, 2, 2]), choice: { q: "", opts: ["gleich viele", "nicht gleich viele"], ok: 0 } }, { grp: GRP("tuete", KEK, [3, 1, 3]), choice: { q: "", opts: ["gleich viele", "nicht gleich viele"], ok: 1 } }] },
    { lv: 1, txt: "Lege auf jeden Teller gleich viele Äpfel: 3 Teller, immer 4 Äpfel.", cols: 1, items: [LEG("teller", APF, 3, 4, "3 Teller mit je 4 Äpfeln")] },
   ], more: "gl" },
 /* S. 3 */
 { t: "Gruppen beschreiben",
   tip: { l: ["Ich sage es so:"], vis: { grp: GRP("tuete", KEK, [2, 2, 2, 2]) }, r: ["4 Tüten mit je 2 Keksen."] },
   tasks: [
    { lv: 1, txt: "Wie viele Gruppen? Wie viele in jeder Gruppe?", cols: 2, items: [JE("tuete", KEK, 4, 2, true), JE("schachtel", STE, 3, 5), JE("schachtel", EIE, 2, 6, false, "Kartons"), JE("teller", APF, 5, 3)] },
    { lv: 1, mat: true, txt: "Lege mit Plättchen: 3 Gruppen mit je 4 Plättchen. Zeige es deinem Partner.", cols: 1, items: [LEG("teller", PLA, 3, 4, "3 Gruppen mit je 4 Plättchen")] },
    { lv: 1, txt: "Ergänze.", cols: 2, items: [JE("glas", KUG, 2, 4), JE("teller", APF, 6, 2)] },
    { lv: 1, txt: "Lege: 2 Tüten mit je 5 Keksen.", cols: 1, items: [LEG("tuete", KEK, 2, 5, "2 Tüten mit je 5 Keksen")] },
   ], more: "je" },
 /* S. 4 */
 { t: "Gleiche Zahlen addieren",
   tip: { l: ["3 Tüten mit je 2 Keksen."], vis: { grp: GRP("tuete", KEK, [2, 2, 2]) }, eq: "2 + 2 + 2 = 6", r: ["Ich rechne plus."] },
   tasks: [
    { lv: 1, txt: "Wie viele sind es? Rechne plus.", cols: 2, items: [PB("tuete", KEK, 3, 2, true), PB("schachtel", STE, 4, 5), PB("glas", KUG, 2, 10), PB("teller", APF, 5, 2)] },
    { lv: 1, txt: "", cols: 2, items: [[3, 5], [4, 2], [2, 5], [3, 10]].map(([n, k]) => ({ e: [SUM(n, k)] })) },
    { lv: 1, txt: "", cols: 2, items: [[5, 2], [3, 4], [4, 10], [2, 8]].map(([n, k]) => ({ e: [SUM(n, k)] })) },
    { lv: 2, txt: "Welche Plusaufgabe passt zu 3 Tüten mit je 5 Keksen? Tippe an.", cols: 1, items: [{ choice: { q: "", opts: ["3 + 5", "5 + 5 + 5", "3 + 3 + 3"], ok: 1, hint: "In jeder Tüte sind 5 Kekse." } }] },
   ], more: "plus" },
 /* S. 5 */
 { t: "Mal heißt: so oft",
   tip: { l: ["2 + 2 + 2 = 6", "Die 2 kommt 3-mal vor."], eq: "3 · 2 = 6", r: ["Ich sage: 3 mal 2 ist 6."] },
   merk: "Die erste Zahl sagt, wie oft. Die zweite Zahl sagt, wie viele in jeder Gruppe.",
   tasks: [
    { lv: 1, txt: "Rechne plus. Schreibe dann die Malaufgabe.", cols: 1, items: [PM("tuete", KEK, 3, 2, true), PM("schachtel", APF, 4, 5), PM("schachtel", EIE, 2, 6)].map(x => ({ ...x, row: true })) },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 3, items: [[3, 5], [2, 10], [4, 2]].map(([n, k]) => ({ e: [SUM(n, k, true), MZ(n, k)] })) },
    { lv: 2, txt: "Wie heißt die Malaufgabe?", cols: 1, items: [{ e: ["Die 4 kommt 3-mal vor: [3] · [4]"] }, { e: ["Die 2 kommt 5-mal vor: [5] · [2]"] }] },
    { lv: 1, txt: "", cols: 2, items: [[2, 5], [3, 10]].map(([n, k]) => ({ e: [SUM(n, k, true), MZ(n, k)] })) },
   ], more: "mal" },
 /* S. 6 */
 { t: "Malaufgaben in Bildern",
   tasks: [
    { lv: 1, txt: "Schreibe die Malaufgabe. Erst: wie oft? Dann: wie viele?", cols: 2, items: [BM("teller", APF, 4, 3, true), BM("schachtel", STE, 2, 5), BM("schachtel", APF, 3, 4), BM("tuete", KEK, 5, 2), BM("schachtel", EIE, 2, 8), BM("glas", KUG, 3, 10)] },
    { lv: 1, txt: "Sprich und schreibe.", cols: 2, items: [[["schachtel", STE, 3, 3, "Kästen"]], [["teller", APF, 2, 4, "Teller"]]].map(([[c, it, n, k, w]]) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [`[${n}] ${w} mit je [${k}] ${DG[it]}.`, MZ(n, k)] })) },
   ], more: "bild" },
 /* S. 7 */
 { t: "Punktefelder lesen",
   tip: { l: ["2 Reihen.", "In jeder Reihe 4 Punkte."], vis: { arr: ARR(2, 4) }, eq: "2 · 4 = 8", r: ["2 Reihen mit je 4 Punkten."] },
   tasks: [
    { lv: 1, txt: "Wie viele Reihen? Wie viele in jeder Reihe?", cols: 2, items: [PR(2, 4, true), PR(3, 2), PR(2, 5), PR(4, 3), PR(3, 5), PR(2, 10)] },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 3, items: [[4, 2], [2, 3], [5, 5]].map(([r, c]) => ({ arr: ARR(r, c), e: [MZ(r, c)], lab: `Punktefeld ${r} · ${c}` })) },
    { lv: 2, txt: "Was passt? Tippe an.", cols: 1, items: [{ arr: ARR(3, 4), choice: { q: "", opts: ["3 Reihen mit je 4 Punkten", "4 Reihen mit je 3 Punkten"], ok: 0, hint: "Zähle zuerst die Reihen." } }] },
   ], more: "pf" },
 /* S. 8 */
 { t: "Punktefelder zeichnen",
   tasks: [
    { lv: 1, txt: "Male ins Punktefeld: Tippe die Punkte an. Rechne.", cols: 2, items: [PZ(2, 3), PZ(3, 2), PZ(2, 5), PZ(4, 2)] },
    { lv: 2, txt: "Male 2 · 6 und 6 · 2. Was fällt dir auf?", cols: 2, items: [PZ(2, 6, false), PZ(6, 2, false), { choice: { q: "", opts: ["Beide haben gleich viele Punkte.", "6 · 2 hat mehr Punkte."], ok: 0 } }] },
    { lv: 1, txt: "Male ins Punktefeld. Rechne.", cols: 2, items: [PZ(3, 3, false), PZ(2, 10, false)] },
   ], more: "pf" },
 /* S. 9 */
 { t: "Einmaleins mit 2",
   tip: { l: ["Mal 2 heißt: verdoppeln."], vis: { arr: ARR(4, 2) }, eq: "4 · 2 = 4 + 4 = 8" },
   tasks: [
    { lv: 1, txt: "Rechne die 2er-Reihe. Es sind immer 2 mehr.", cols: 5, items: RE(range(1, 10), 2) },
    { lv: 1, txt: "Verdopple.", cols: 2, items: [3, 6, 8, 7].map(n => ({ e: [`${n} · 2 = ${n} + ${n} = [${2 * n}]`] })) },
    { lv: 1, txt: "", cols: 3, items: RE([5, 9, 4, 10, 2, 6], 2) },
    { lv: 2, txt: "Ergänze.", cols: 3, items: ERG([8, 14, 18], 2) },
   ], more: "r2" },
 /* S. 10 */
 { t: "Einmaleins mit 10",
   tip: { l: ["Jede Reihe ist ein Zehner."], vis: { str: STR(3) }, eq: "3 · 10 = 30", r: ["3 Zehner sind 30."] },
   tasks: [
    { lv: 1, txt: "Rechne die 10er-Reihe.", cols: 5, items: RE(range(1, 10), 10) },
    { lv: 1, txt: "", cols: 3, items: [4, 7, 2].map(n => ({ e: [`${n} Zehner = [${10 * n}]`, `${n} · 10 = [${10 * n}]`] })) },
    { lv: 1, txt: "Zähle in 10er-Schritten.", cols: 1, items: [{ reihe: range(1, 10).map(i => i < 2 ? String(10 * i) : `[${10 * i}]`), lab: "10er-Schritte" }] },
    { lv: 2, txt: "Ergänze.", cols: 2, items: ERG([30, 60, 90, 50], 10) },
    { lv: 1, mat: true, txt: "Lege mit Zehnerstreifen und rechne: 4 · 10 und 8 · 10.", cols: 2, items: [4, 8].map(n => ({ str: STR(n), e: [`${n} · 10 = [${10 * n}]`] })) },
   ], more: "r10" },
 /* S. 11 */
 { t: "Einmaleins mit 5",
   tip: { l: ["Eine Hand hat 5 Finger."], eq: "<span style='font-size:30px'>✋✋✋</span><br>3 · 5 = 15", r: ["3 Hände haben 15 Finger."] },
   tasks: [
    { lv: 1, txt: "Rechne die 5er-Reihe. Es sind immer 5 mehr.", cols: 5, items: RE(range(1, 10), 5) },
    { lv: 2, txt: "2 Fünfer sind ein Zehner.", cols: 3, items: [[1, 2], [3, 6], [4, 8]].map(([a, b]) => ({ e: [`${a} · 10 = [${10 * a}]`, `${b} · 5 = [${5 * b}]`] })) },
    { lv: 1, txt: "", cols: 3, items: RE([2, 7, 5, 9, 4, 6], 5) },
    { lv: 2, txt: "Ergänze.", cols: 3, items: ERG([20, 35, 45], 5) },
   ], more: "r5" },
 /* S. 12 */
 { t: "Einmaleins mit 2, 5 und 10",
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [2, 5, 10].map(k => ({ e: [1, 2, 5, 10].map(n => `⚡ ${n} · ${k} = [${n * k}]`), small: true })) },
    { lv: 1, txt: "", cols: 3, items: [[3, 2], [4, 5], [6, 10], [7, 2], [3, 5], [8, 10]].map(([n, k]) => ({ e: [`${n} · ${k} = [${n * k}]`] })) },
    { lv: 1, txt: "Verbinde Aufgabe und Ergebnis: Tippe das Ergebnis an.", cols: 2, items: [VB("3 · 5", ["8", "30", "15", "20"], 2), VB("4 · 2", ["8", "30", "15", "20"], 0), VB("2 · 10", ["8", "30", "15", "20"], 3), VB("6 · 5", ["8", "30", "15", "20"], 1)] },
    { lv: 1, txt: "Zähle in 5er-Schritten.", cols: 1, items: [{ reihe: range(1, 10).map(i => i < 2 ? String(5 * i) : `[${5 * i}]`), lab: "5er-Schritte" }] },
    { lv: 2, txt: "Ergänze.", cols: 2, items: [...ERG([8], 2), ...ERG([15], 5), ...ERG([70], 10), ...ERG([30], 5)] },
   ], more: "mix" },
 /* S. 13 */
 { t: "Plusaufgabe und Malaufgabe",
   tasks: [
    { lv: 1, txt: "Schreibe als Malaufgabe.", cols: 1, items: [[3, 5], [4, 2], [2, 10]].map(([n, k]) => ({ e: [`${Array(n).fill(k).join(" + ")} = [${n}] · [${k}] = [${n * k}]`] })) },
    { lv: 2, txt: "Schreibe als Plusaufgabe.", cols: 1, items: [[2, 5], [3, 2], [4, 10]].map(([n, k]) => ({ e: [`${n} · ${k} = ${Array(n).fill(`[${k}]`).join(" + ")}`] })) },
    { lv: 1, txt: "Plus und mal.", cols: 2, items: [[3, 5], [4, 2]].map(([n, k]) => ({ e: [SUM(n, k), MZ(n, k)] })) },
    { lv: 2, txt: "Stimmt das? Tippe an.", cols: 2, items: [["2 · 5 = 5 + 5", 0], ["3 · 2 = 3 + 2", 1]].map(([t, ok]) => ({ e: [t], choice: { q: "", opts: ["stimmt", "stimmt nicht"], ok } })) },
    { lv: 1, txt: "", cols: 2, items: [[4, 5], [3, 2]].map(([n, k]) => ({ e: [SUM(n, k)] })) },
   ], more: "mix" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [{ ...JE("teller", APF, 3, 4), e: ["[3] Teller mit je [4] Äpfeln.", MZ(3, 4)] }, { arr: ARR(2, 5), e: [MZ(2, 5)], lab: "Punktefeld 2 · 5" }] },
    { lv: 1, txt: "", cols: 3, items: [[2, 2], [5, 2], [10, 5], [4, 10], [3, 5], [6, 2]].map(([n, k]) => ({ e: [`${n} · ${k} = [${n * k}]`] })) },
    { lv: 1, txt: "", cols: 1, items: [{ e: ["2 + 2 + 2 + 2 + 2 = [5] · [2]"] }] },
    { lv: 1, txt: "Male ins Punktefeld. Rechne.", cols: 1, items: [PZ(2, 4, false)] },
    { lv: 1, txt: "", cols: 2, items: [[3, 5], [6, 10]].map(([n, k]) => ({ e: [`${n} · ${k} = [${n * k}]`] })) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne gleich große Gruppen.", "Ich sage: 3 Teller mit je 4 Äpfeln.", "Ich schreibe Malaufgaben zu Bildern und Punktefeldern.", "Ich kann das Einmaleins mit 2, 5 und 10."] },
   ] },
];

const BEH = ["teller", "tuete", "glas", "schachtel"], DINGE = [APF, KEK, STE, KUG];
const MORE = {
  gl: { cols: 2, n: 4, gen: () => { const k = rnd(2, 5), l = Array(rnd(2, 4)).fill(k); if (Math.random() < .5) l[0] = k + 1; return GLEICH(l); } },
  je: { cols: 2, n: 4, gen: () => JE(pick(BEH), pick(DINGE), rnd(2, 5), rnd(2, 5)) },
  plus: { cols: 2, n: 4, gen: () => PB(pick(BEH), pick(DINGE), rnd(2, 5), rnd(2, 5)) },
  mal: { cols: 2, n: 4, gen: () => PM(pick(BEH), pick(DINGE), rnd(2, 5), rnd(2, 5)) },
  bild: { cols: 2, n: 4, gen: () => BM(pick(BEH), pick(DINGE), rnd(2, 5), rnd(2, 5)) },
  pf: { cols: 2, n: 4, gen: () => PR(rnd(2, 5), rnd(2, 6)) },
  r2: { cols: 3, gen: () => RE([rnd(1, 10)], 2)[0] },
  r10: { cols: 3, gen: () => RE([rnd(1, 10)], 10)[0] },
  r5: { cols: 3, gen: () => RE([rnd(1, 10)], 5)[0] },
  mix: { cols: 3, gen: () => RE([rnd(1, 10)], pick([2, 5, 10]))[0] },
};
