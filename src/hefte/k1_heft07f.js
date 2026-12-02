/* Klasse 1 · Heft 7 F · Addieren (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft07F_Addieren.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   ZP(Ding, a, Ding, b) zwei Teile im Kasten · ZG(Ding, a, b) Geschichte „a sind da, b kommen dazu“ · BR(blau, rot) Rechenstreifen */
const HEFT = {
  id: "k1heft07f", nr: "7 F", klasse: 1, version: 1,
  title: "Addieren",
  sub: "Zusammenfassen, Plusgeschichten, Rechenstreifen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Erst links zählen, dann rechts, dann alle zusammen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die das Plus-Zeichen noch nicht mit einer Handlung verbinden. Jede Aufgabe beginnt mit einem Bild oder Plättchen: zwei Teile werden zusammengefasst."],
    ["Aufbau", "Zusammenfassen im Bild (zwei Teile) → mit Plättchen malen → passende Aufgabe zum Bild wählen → Plusgeschichten (es kommen welche dazu) → Rechenstreifen blau und rot → Rechnen mit Hilfe des Streifens."],
    ["Typische Hürden", "Es wird nur ein Teil gezählt oder doppelt gezählt: erst links, dann rechts, dann alle zusammen antippen. · Bei Geschichten wird die Reihenfolge vertauscht: erst „Wie viele sind da?“, dann „Wie viele kommen dazu?“. · Am Streifen wird jedes Plättchen einzeln gezählt: die Fünfermarke nutzen."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Welche Aufgabe passt?“: die passende Aufgabe antippen. „Male die Plättchen“: im Streifen antippen. „Male eine Geschichte“ aus dem Papierheft wird als Partnergespräch angeregt; gerechnet wird die Aufgabe."],
  ],
};
const ZPH = (x, a, y, b) => `<span class="zp" role="img" aria-label="${a} ${x} und ${b} ${y}"><span>${x.repeat(a)}</span><span>${y.repeat(b)}</span></span>`;
const ZP = (x, a, y, b) => ({ html: ZPH(x, a, y || x, b), e: [`[${a}] + [${b}] = [${a + b}]`], lab: `${a} + ${b}` });
const ZG = (x, a, b) => ({ html: `<span class="zg" role="img" aria-label="${a} ${x} sind da, ${b} kommen dazu"><span>${x.repeat(a)}</span><b>⟵</b><span>${x.repeat(b)}</span></span>`, e: [`[${a}] + [${b}] = [${a + b}]`], lab: `Geschichte ${a} + ${b}` });
const BRH = (a, b) => `<span class="rbs" role="img" aria-label="${a} blau, ${b} rot">${Array.from({ length: 10 }, (_, i) => `<i class="${i < a ? "b" : i < a + b ? "r" : ""}"></i>`).join("")}</span>`;
const BR = (a, b) => ({ html: BRH(a, b), e: [`[${a}] + [${b}] = [${a + b}]`], lab: `Streifen ${a} + ${b}` });
const F5 = k => ({ ...FADD(0, k, 1), len: 5, sm: true });
const MALEN = (a, b) => ({ multi: [{ f: F5(a) }, { f: F5(b) }], ops: ["+"], e: [`${a} + ${b} = [${a + b}]`], lab: `${a} und ${b} Plättchen malen` });
const MALS = (a, b) => ({ f: FADD(0, a + b, 1), e: [`${a} + ${b} = [${a + b}]`], lab: `${a} + ${b} am Streifen` });
const RE = (a, b) => ({ e: [`${a} + ${b} = [${a + b}]`] });
const WAHL = (x, a, y, b, falsch) => { const r = `${a} + ${b} = ${a + b}`, f = `${falsch[0]} + ${falsch[1]} = ${falsch[0] + falsch[1]}`, ok = (a + b) % 2;
  return { html: ZPH(x, a, y, b), choice: { q: "Welche Aufgabe passt?", opts: ok ? [f, r] : [r, f], ok }, lab: `Bild ${a} + ${b}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Zusammenfassen", foot: "Erst links zählen, dann rechts, dann alle zusammen. Mit Wendeplättchen nachlegen.",
   tip: { l: ["2 Äpfel und 3 Birnen.", "Zusammen sind es 5."], vis: { html: ZPH("🍎", 2, "🍐", 3) }, eq: "2 + 3 = 5" },
   tasks: [
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 2, items: [ZP("🍎", 1, "🍐", 1), ZP("⭐", 2, "❤️", 1), ZP("⚽", 1, "🚗", 3), ZP("🐟", 2, "🐟", 2)] },
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 3, items: [ZP("🐑", 1, "🐑", 2), ZP("🐟", 2, "🐟", 3), ZP("🧁", 3, "🧁", 3)] },
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 3, items: [ZP("🐑", 3, "🐑", 2), ZP("🐑", 4, "🐑", 2), ZP("⚽", 2, "⚽", 1)] },
   ], more: "zp" },
 /* S. 3 */
 { t: "Zusammenfassen", foot: "Jedes Ding beim Zählen antippen.",
   tasks: [
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 2, items: [ZP("🐱", 3, "🐱", 1), ZP("❤️", 2, "⭐", 3), ZP("🍎", 4, "🍎", 2), ZP("🚗", 1, "⚽", 4)] },
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 3, items: [ZP("🧁", 1, "🧁", 2), ZP("🧁", 2, "🧁", 1), ZP("🚗", 1, "🚗", 1)] },
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 3, items: [ZP("❤️", 3, "❤️", 1), ZP("🐑", 5, "🐑", 1), ZP("🐟", 2, "🐟", 2)] },
   ], more: "zp" },
 /* S. 4 */
 { t: "Zusammenfassen mit Plättchen", foot: "Erst die erste Zahl malen, dann die zweite. Dann alle zählen.",
   tip: { l: ["Ich male 3 und 2 Plättchen."], vis: { html: `<span class="k1sbox"><span>${"<i></i>".repeat(3)}</span><span>${"<i></i>".repeat(2)}</span></span>` }, eq: "3 + 2 = 5" },
   tasks: [
    { lv: 1, mat: "zf", txt: "Male die Plättchen. Rechne.", cols: 2, items: [[2, 1], [1, 3], [2, 2], [3, 2], [4, 1], [3, 3]].map(([a, b]) => MALEN(a, b)) },
    { lv: 1, txt: "Male die Plättchen. Rechne.", cols: 2, items: [[4, 2], [2, 2], [2, 1]].map(([a, b]) => MALEN(a, b)) },
   ], more: "mal" },
 /* S. 5 */
 { t: "Addieren – Bild und Aufgabe", foot: "Beide Teile zählen und mit den Zahlen der Aufgabe vergleichen.",
   tip: { l: ["Welche Aufgabe passt zum Bild?", "3 Bälle und 2 Autos:"], vis: { html: ZPH("⚽", 3, "🚗", 2) }, eq: "3 + 2 = 5" },
   tasks: [
    { lv: 1, txt: "Welche Aufgabe passt? Tippe an.", cols: 1, items: [WAHL("⭐", 2, "❤️", 1, [2, 2]), WAHL("🍎", 3, "🍐", 2, [3, 1]), WAHL("🐟", 1, "🐟", 4, [2, 4])] },
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 3, items: [ZP("⭐", 3, "⭐", 1), ZP("🌸", 4, "🌸", 2), ZP("❤️", 4, "❤️", 2)] },
   ], more: "zp" },
 /* S. 6 */
 { t: "Additionsgeschichten", foot: "Erst erzählen: Wie viele sind da? Wie viele kommen dazu? Wie viele sind es dann? Dann die Plusaufgabe schreiben.",
   tip: { l: ["3 Schafe sind da.", "2 kommen dazu."], vis: { html: `<span class="zg"><span>🐑🐑🐑</span><b>⟵</b><span>🐑🐑</span></span>` }, eq: "3 + 2 = 5" },
   tasks: [
    { lv: 1, txt: "Erzähle die Geschichte. Rechne.", cols: 2, items: [ZG("🐑", 2, 1), ZG("🚗", 3, 1), ZG("🐟", 1, 2), ZG("🐞", 2, 2)] },
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [ZG("🍎", 4, 2), ZG("🌸", 3, 3)] },
   ], more: "zg" },
 /* S. 7 */
 { t: "Additionsgeschichten", foot: "Geschichten erzählen lassen. Eigene Bildgeschichte malen und vorstellen.",
   tasks: [
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [ZG("🚗", 3, 2), ZG("🐑", 4, 1), ZG("🐟", 2, 3), ZG("🐞", 1, 4)] },
    { lv: 2, txt: "Denke dir eine Geschichte zur Aufgabe aus. Erzähle sie einem anderen Kind. Rechne.", cols: 1, items: [RE(2, 2)] },
    { lv: 1, txt: "Erzähle. Rechne.", cols: 2, items: [ZG("🌸", 2, 2), ZG("🐱", 3, 1)] },
   ], more: "zg" },
 /* S. 8 */
 { t: "Addieren mit dem Rechenstreifen", foot: "Erst die blauen, dann die roten Plättchen zählen. Die Fünfermarke hilft.",
   tip: { l: ["3 blaue und 2 rote Plättchen."], vis: { html: BRH(3, 2) }, eq: "3 + 2 = 5" },
   tasks: [
    { lv: 1, txt: "Blau und rot. Schreibe die Plusaufgabe.", cols: 2, items: [[2, 1], [3, 2], [1, 4], [4, 1], [2, 3], [3, 3]].map(([a, b]) => BR(a, b)) },
    { lv: 1, txt: "Blau und rot. Schreibe die Plusaufgabe.", cols: 2, items: [BR(3, 3), BR(2, 4)] },
    { lv: 1, txt: "Blau und rot. Schreibe die Plusaufgabe.", cols: 2, items: [BR(2, 1), BR(5, 1)] },
    { lv: 1, mat: "zf", txt: "Male die Plättchen. Rechne.", cols: 2, items: [MALS(3, 3), MALS(4, 1)] },
   ], more: "br" },
 /* S. 9 */
 { t: "Addieren mit dem Rechenstreifen", foot: "Wendeplättchen legen, dann malen. Bei Bedarf am Streifen legen.",
   tasks: [
    { lv: 1, txt: "Male die Plättchen. Rechne.", cols: 2, items: [[2, 2], [3, 1], [1, 3], [4, 2], [2, 4], [5, 1]].map(([a, b]) => MALS(a, b)) },
    { lv: 1, mat: "zf", txt: "Rechne. Lege am Rechenstreifen.", cols: 2, items: [[2, 1], [4, 1], [3, 2], [2, 2], [1, 1], [3, 3]].map(([a, b]) => RE(a, b)) },
    { lv: 1, txt: "Blau und rot. Schreibe die Plusaufgabe.", cols: 2, items: [BR(2, 4), BR(4, 1)] },
    { lv: 1, txt: "Blau und rot. Schreibe die Plusaufgabe.", cols: 2, items: [BR(2, 4), BR(2, 3)] },
   ], more: "re" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele sind es zusammen?", cols: 2, items: [ZP("🍎", 2, "🍐", 2), ZP("⭐", 3, "⭐", 1)] },
    { lv: 1, txt: "Schreibe die Plusaufgabe.", cols: 2, items: [ZG("🐑", 2, 2), BR(3, 2)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [RE(1, 3), RE(4, 1), RE(2, 2), RE(3, 2)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann zusammenfassen.", "Ich kann Plusgeschichten erzählen und aufschreiben.", "Ich kann am Rechenstreifen addieren."] },
   ] },
];
const DINGE = ["🍎", "🐟", "⭐", "🌸", "🐱", "🚗", "⚽", "🐑", "🧁", "❤️", "🐞"];
const pickD = () => DINGE[rnd(0, DINGE.length - 1)];
const AB = (max = 6) => { const a = rnd(1, max - 1); return [a, rnd(1, max - a)]; };
const MORE = {
  zp: { cols: 2, n: 2, gen: () => { const [a, b] = AB(); return ZP(pickD(), a, pickD(), b); } },
  mal: { cols: 2, n: 2, gen: () => MALEN(...AB()) },
  zg: { cols: 2, n: 2, gen: () => { const [a, b] = AB(); return ZG(pickD(), a, b); } },
  br: { cols: 2, n: 2, gen: () => BR(...AB(10)) },
  re: { cols: 2, n: 4, gen: () => RE(...AB(10)) },
};
