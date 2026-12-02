/* Klasse 1 · Heft 11 F · Plus oder Minus? (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft11F_Plus_oder_Minus.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   [+] [−] = Rechenzeichen zum Antippen */
const HEFT = {
  id: "k1heft11f", nr: "11 F", klasse: 1, version: 1,
  title: "Plus oder Minus?",
  sub: "Addieren und subtrahieren, Rechenzeichen, Rechengeschichten · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Kommen welche dazu? Dann plus. Gehen welche weg? Dann minus.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Plus- und Minusaufgaben einzeln lösen können, aber noch nicht sicher entscheiden, welche Rechenart passt. Bildsprache: Pfeil = es kommen welche dazu, Durchstreichen = es gehen welche weg."],
    ["Aufbau", "Bildgeschichten mit Pfeil oder Durchstreichen → Rechenstreifen (rot = dazu, durchgestrichen = weg) → fehlendes Rechenzeichen einsetzen (Ergebnis größer: plus) → gemischte Päckchen → kurze Rechengeschichten lesen."],
    ["Typische Hürden", "Das Rechenzeichen wird überlesen: erst das Zeichen lesen, dann rechnen. · Bei Geschichten wird nach Signalwörtern geraten: mit Plättchen nachspielen. · Beim Einsetzen des Zeichens wird nicht verglichen: Ist das Ergebnis größer oder kleiner als die erste Zahl?"],
    ["Interaktive Umsetzung", "Rechenzeichen: das Kästchen antippen, bis + oder − erscheint. Zahlen eintippen. „Male eine Geschichte“ aus dem Papierheft wird als Erzählanlass genutzt; gerechnet wird die Aufgabe."],
  ],
};
const M2 = o => o === "+" ? "+" : "−";
const AUF = (a, o, b, sym) => `[${a}] ${sym ? `[${M2(o)}]` : M2(o)} [${b}] = [${o === "+" ? a + b : a - b}]`;
const ZGH = (x, a, b) => `<span class="zg" role="img" aria-label="${a} ${x} sind da, ${b} kommen dazu"><span>${x.repeat(a)}</span><b>⟵</b><span>${x.repeat(b)}</span></span>`;
const XPH = (x, n, k) => `<span class="xp" role="img" aria-label="${n} ${x}, ${k} durchgestrichen">${Array.from({ length: n }, (_, i) => `<span class="${i >= n - k ? "x" : ""}">${x}</span>`).join("")}</span>`;
const BI = (x, a, o, b, sym = true) => ({ html: o === "+" ? ZGH(x, a, b) : XPH(x, a, b), e: [AUF(a, o, b, sym)], lab: `${a} ${M2(o)} ${b} im Bild` });
const STRH = (a, o, b) => `<span class="rbs" role="img" aria-label="${o === "+" ? `${a} blau, ${b} rot dazu` : `${a} Plättchen, ${b} durchgestrichen`}">${Array.from({ length: 10 }, (_, i) => `<i class="${o === "+" ? (i < a ? "b" : i < a + b ? "r" : "") : (i < a - b ? "b" : i < a ? "x" : "")}"></i>`).join("")}</span>`;
const SI = (a, o, b, sym = true) => ({ html: STRH(a, o, b), e: [AUF(a, o, b, sym)], lab: `Streifen ${a} ${M2(o)} ${b}` });
const RZ = (a, o, b) => ({ e: [`${a} [${M2(o)}] ${b} = ${o === "+" ? a + b : a - b}`] });
const RE = (a, o, b) => ({ e: [`${a} ${M2(o)} ${b} = [${o === "+" ? a + b : a - b}]`] });
const GE = (t, a, o, b) => ({ html: `<div class="k1txt">${t}</div>`, e: [AUF(a, o, b, true)], lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Addieren und subtrahieren", foot: "Erzählen: Kommen welche dazu oder gehen welche weg? Dann das Rechenzeichen wählen.",
   tip: { l: ["Es kommen welche dazu: plus.", "Es gehen welche weg: minus."], vis: { html: `${ZGH("🐟", 3, 2)} ${XPH("🐟", 4, 2)}` } },
   tasks: [
    { lv: 1, txt: "Erzähle. Plus oder minus? Schreibe die Aufgabe.", cols: 2, items: [BI("🐑", 2, "+", 1), BI("🚗", 4, "-", 1), BI("🐞", 3, "+", 2), BI("🍎", 5, "-", 2)] },
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [BI("❤️", 3, "+", 1, false), BI("⚽", 4, "-", 1, false)] },
   ], more: "bi" },
 /* S. 3 */
 { t: "Addieren und subtrahieren", foot: "Auf Pfeil und Durchstreichen achten.",
   tasks: [
    { lv: 1, txt: "Plus oder minus? Schreibe die Aufgabe.", cols: 2, items: [BI("🐱", 3, "+", 1), BI("🌸", 5, "-", 3), BI("⚽", 2, "+", 2), BI("❤️", 6, "-", 2)] },
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [BI("🧁", 1, "+", 2, false), BI("🌸", 3, "-", 2, false)] },
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [BI("🌸", 5, "+", 1, false), BI("🌸", 4, "-", 2, false)] },
   ], more: "bi" },
 /* S. 4 */
 { t: "Addieren und subtrahieren mit dem Rechenstreifen", foot: "Rote Plättchen kommen dazu, durchgestrichene gehen weg.",
   tip: { l: ["Rot heißt: dazu.", "Durchgestrichen heißt: weg."], vis: { html: STRH(4, "+", 1) } },
   tasks: [
    { lv: 1, txt: "Plus oder minus? Schreibe die Aufgabe.", cols: 2, items: [[2, "+", 2], [5, "-", 1], [3, "+", 1], [6, "-", 3], [1, "+", 4], [4, "-", 2]].map(([a, o, b]) => SI(a, o, b)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: [SI(5, "+", 1, false), SI(5, "-", 2, false)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [SI(4, "+", 2, false), SI(2, "-", 1, false)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [SI(2, "+", 4, false), SI(2, "-", 1, false)] },
   ], more: "si" },
 /* S. 5 */
 { t: "Plus oder minus?", foot: "Ergebnis größer: plus. Ergebnis kleiner: minus.",
   tip: { l: ["5 ◯ 1 = 6", "Das Ergebnis ist größer:", "Es muss plus sein."] },
   tasks: [
    { lv: 1, txt: "Plus oder minus? Tippe das Zeichen an.", cols: 2, items: [[3, "+", 1], [4, "-", 1], [2, "+", 2], [5, "-", 3], [1, "+", 4], [6, "-", 2], [3, "+", 3], [5, "-", 5]].map(([a, o, b]) => RZ(a, o, b)) },
    { lv: 2, txt: "Setze Zeichen und Zahl ein.", cols: 2, items: [{ e: ["3 [+] [2] = 5"] }, { e: ["6 [−] [2] = 4"] }] },
    { lv: 1, txt: "Plus oder minus? Tippe das Zeichen an.", cols: 2, items: [[2, "+", 2], [3, "+", 1], [6, "-", 2], [3, "-", 1]].map(([a, o, b]) => RZ(a, o, b)) },
    { lv: 1, txt: "Plus oder minus? Tippe das Zeichen an.", cols: 2, items: [[2, "-", 1], [6, "-", 2], [2, "-", 1], [2, "-", 1]].map(([a, o, b]) => RZ(a, o, b)) },
   ], more: "ze" },
 /* S. 6 */
 { t: "Addieren und subtrahieren – Übungen", foot: "Erst das Rechenzeichen lesen. Plus und minus heben sich auf.",
   tasks: [
    { lv: 1, txt: "Rechne. Achte auf das Rechenzeichen.", cols: 2, items: [[2, "+", 3], [4, "-", 2], [5, "-", 3], [1, "+", 4], [3, "+", 2], [6, "-", 1]].map(([a, o, b]) => RE(a, o, b)) },
    { lv: 2, txt: "Rechne. Was fällt dir auf?", cols: 2, items: [{ e: ["3 + 1 = [4]", "4 − 1 = [3]"], small: true }, { e: ["4 + 1 = [5]", "5 − 1 = [4]"], small: true }, { e: ["2 + 2 = [4]", "4 − 2 = [2]"], small: true }, { e: ["3 + 3 = [6]", "6 − 3 = [3]"], small: true }] },
    { lv: 1, txt: "Rechne. Achte auf das Rechenzeichen.", cols: 2, items: [[4, "-", 2], [5, "-", 5], [6, "-", 4], [4, "+", 0], [5, "+", 0], [4, "-", 1]].map(([a, o, b]) => RE(a, o, b)) },
    { lv: 1, txt: "Rechne. Achte auf das Rechenzeichen.", cols: 2, items: [[3, "-", 3], [4, "-", 2], [5, "-", 2], [2, "-", 1], [5, "+", 0], [5, "-", 3]].map(([a, o, b]) => RE(a, o, b)) },
   ], more: "re" },
 /* S. 7 */
 { t: "Rechengeschichten", foot: "Die Sätze vorlesen oder vorlesen lassen. Mit Plättchen nachspielen.",
   tasks: [
    { lv: 1, txt: "Lies. Plus oder minus? Schreibe die Aufgabe.", cols: 1, items: [GE("Im Bus sitzen 3 Kinder. 1 Kind steigt ein.", 3, "+", 1), GE("Auf dem Baum sind 5 Vögel. 2 fliegen weg.", 5, "-", 2), GE("Lea hat 2 Murmeln. Sie bekommt 3 dazu.", 2, "+", 3)] },
    { lv: 2, txt: "Denke dir eine Geschichte zur Aufgabe aus. Erzähle sie. Rechne.", cols: 1, items: [RE(4, "-", 1)] },
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [BI("❤️", 1, "+", 3, false), BI("🐱", 3, "-", 1, false)] },
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [BI("⚽", 2, "+", 1, false), BI("🌸", 2, "-", 1, false)] },
   ], more: "ge" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Plus oder minus? Schreibe.", cols: 2, items: [BI("🐑", 2, "+", 2), BI("🍎", 4, "-", 1)] },
    { lv: 1, txt: "Setze + oder − ein.", cols: 2, items: [[3, "+", 2], [5, "-", 1], [4, "-", 2], [2, "+", 2]].map(([a, o, b]) => RZ(a, o, b)) },
    { lv: 1, txt: "Rechne.", cols: 2, items: [[3, "+", 2], [1, "+", 3], [5, "-", 2], [4, "-", 4]].map(([a, o, b]) => RE(a, o, b)) },
    { lv: 1, txt: "Lies. Schreibe die Aufgabe.", cols: 1, items: [GE("Auf dem Spielplatz sind 4 Kinder. 2 kommen dazu.", 4, "+", 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne, ob plus oder minus passt.", "Ich kann Rechenzeichen einsetzen.", "Ich kann Rechengeschichten aufschreiben."] },
   ] },
];
const DINGE = ["🍎", "🐟", "⭐", "🌸", "🐱", "🚗", "⚽", "🐑", "🧁", "❤️", "🐞"];
const pickD = () => DINGE[rnd(0, DINGE.length - 1)];
const AOB = () => { const o = rnd(0, 1) ? "+" : "-"; if (o === "+") { const a = rnd(1, 5); return [a, o, rnd(1, 6 - a)]; } const a = rnd(2, 6); return [a, o, rnd(1, a - 1)]; };
const GESCH = [["Im Garten sind {a} Katzen. {b} kommen dazu.", "+"], ["Auf dem Teller liegen {a} Kekse. {b} werden gegessen.", "-"], ["Tom hat {a} Sticker. Er bekommt {b} dazu.", "+"], ["Im Teich schwimmen {a} Enten. {b} fliegen weg.", "-"]];
const MORE = {
  bi: { cols: 2, n: 2, gen: () => { const [a, o, b] = AOB(); return BI(pickD(), a, o, b); } },
  si: { cols: 2, n: 2, gen: () => SI(...AOB()) },
  ze: { cols: 2, n: 4, gen: () => RZ(...AOB()) },
  re: { cols: 2, n: 4, gen: () => RE(...AOB()) },
  ge: { cols: 1, n: 2, gen: () => { const [t, o] = GESCH[rnd(0, 3)], a = o === "+" ? rnd(1, 4) : rnd(3, 6), b = o === "+" ? rnd(1, 6 - a) : rnd(1, a - 1); return GE(t.replace("{a}", a).replace("{b}", b), a, o, b); } },
};
