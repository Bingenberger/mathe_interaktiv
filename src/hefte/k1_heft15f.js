/* Klasse 1 · Heft 15 F · Zehner und Einer (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft15F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft15f", nr: "15 F", klasse: 1, version: 1,
  title: "Zehner und Einer",
  sub: "Mengen bis 20 erkennen und bündeln · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Nicht einzeln zählen! Volle Fünferreihen sehen und weiterzählen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Mengen über 10 noch einzeln abzählen. Fünferreihen und das Bündeln zu einem Zehner (10 Murmeln im Glas) machen die Struktur der Zahlen bis 20 sichtbar: 1 Zehner und Einer."],
    ["Aufbau", "Mengen bis 10 in Fünferreihen → Mengen bis 15 und bis 20 (ab 10 oder 15 weiterzählen) → Bündeln: Zehner im Glas, Einer daneben → Einer dazumalen → selbst 10 einkreisen und Zehner und Einer aufschreiben."],
    ["Typische Hürden", "Es wird jeder Punkt einzeln gezählt: volle Reihen benennen („das sind 5, das sind 10“). · Beim Schreiben wird 31 statt 13 notiert: erst Zehner, dann Einer – die Stellentafel hilft. · Beim Einkreisen wird ein Punkt doppelt gezählt: jeden Punkt abhaken."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Male die Einer“: Felder antippen. „Kreise 10 ein“: genau 10 Punkte antippen, sie bekommen einen roten Kreis. „Verbinde“ aus dem Papierheft ist als „Wie viele?“ umgesetzt."],
  ],
};
const DOTSH = n => `<span class="k1dots" role="img" aria-label="${n} Punkte in Fünferreihen">${"<i></i>".repeat(n)}</span>`;
const WV = n => ({ html: DOTSH(n), e: [`[${n}]`], lab: `${n} Punkte` });
const GLAS = e => `<span class="k1glas" role="img" aria-label="1 Glas mit 10 Murmeln und ${e} Murmeln daneben"><span class="gl"><b>10</b></span><span class="es">${"<i></i>".repeat(e)}</span></span>`;
const ZET = (z, e) => `Z [${z}] E [${e}] → [${10 * z + e}]`;
const GL = (e, zgiven) => ({ html: GLAS(e), e: [zgiven ? `Z 1 E [${e}] → [${10 + e}]` : ZET(1, e)], lab: `Glas und ${e} Einer` });
const GLM = e => ({ html: GLAS(0), f: FADD(0, e, 1), e: [`Z 1 E ${e} → [${10 + e}]`], lab: `Male ${e} Einer` });
const KR = n => ({ xs: XS("⚫", n, n >= 20 ? 20 : 10, true), e: [ZET(Math.floor(n / 10), n % 10)], lab: `${n} Punkte, 10 einkreisen` });

const PAGES = [
 /* S. 2 */
 { t: "Mengen bis 10", foot: "Nicht einzeln zählen: die volle Fünferreihe sehen und weiterzählen.",
   tip: { l: ["Immer 5 in einer Reihe.", "Ich zähle: 5, 6, 7."], vis: { html: DOTSH(7) } },
   tasks: [
    { lv: 1, txt: "Wie viele? Zähle ab 5 weiter.", cols: 3, items: [7, 5, 9, 6, 10, 8].map(WV) },
    { lv: 1, txt: "Eine volle Fünferreihe und noch eine: 10.", cols: 2, items: [WV(10), WV(10)] },
   ], more: "wv10" },
 /* S. 3 */
 { t: "Mengen bis 15", foot: "Ab der 10 weiterzählen.",
   tip: { l: ["Zwei volle Reihen sind 10.", "Ich zähle weiter: 10, 11, 12."], vis: { html: DOTSH(12) } },
   tasks: [
    { lv: 1, txt: "Wie viele?", cols: 3, items: [12, 11, 14, 13, 15, 11, 14, 12, 13].map(WV) },
   ], more: "wv15" },
 /* S. 4 */
 { t: "Mengen bis 20", foot: "Volle Fünferreihen nutzen.",
   tip: { l: ["Drei volle Reihen sind 15.", "Ich zähle weiter: 15, 16, 17."], vis: { html: DOTSH(17) } },
   tasks: [
    { lv: 1, txt: "Wie viele?", cols: 3, items: [16, 18, 20, 17, 19, 16].map(WV) },
    { lv: 1, txt: "Wie viele? Finde die Zahl.", cols: 3, items: [12, 18, 16, 15, 20, 13].map(WV) },
   ], more: "wv20" },
 /* S. 5 */
 { t: "Bündeln", foot: "Der Zehner ist schon eingetragen. Nur die Einer zählen und eintragen, dann die Zahl schreiben.",
   tip: { l: ["10 Murmeln im Glas sind 1 Zehner.", "Daneben liegen die Einer."], vis: { html: GLAS(3) }, eq: "Z 1 · E 3" },
   tasks: [
    { lv: 1, txt: "1 Zehner und wie viele Einer?", cols: 3, items: [3, 1, 5, 2, 4, 6].map(e => GL(e, true)) },
   ], more: "gl" },
 /* S. 6 */
 { t: "Bündeln", foot: "Zehner und Einer eintragen. Passend viele Murmeln malen.",
   tasks: [
    { lv: 1, txt: "Wie viele Murmeln?", cols: 3, items: [7, 9, 8, 0, 3, 6].map(e => GL(e)) },
    { lv: 1, mat: "zf", txt: "Male die Einer neben das Glas.", cols: 2, items: [2, 4, 7].map(GLM) },
   ], more: "gl" },
 /* S. 7 */
 { t: "Bündeln", foot: "Beim Einkreisen jeden Punkt abhaken. Wenige Punkte bleiben übrig.",
   tip: { l: ["Ich kreise erst 10 ein.", "Ich zähle mit dem Finger mit."] },
   tasks: [
    { lv: 1, txt: "Kreise 10 ein: Tippe 10 Punkte an. Schreibe.", cols: 2, items: [11, 12, 13, 14].map(KR) },
   ], more: "kr" },
 /* S. 8 */
 { t: "Bündeln", foot: "Bei 20 werden zwei Zehner eingekreist.",
   tasks: [
    { lv: 1, txt: "Kreise 10 ein. Schreibe.", cols: 2, items: [15, 17, 16, 18, 19, 20].map(KR) },
   ], more: "kr" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele?", cols: 3, items: [8, 13, 19].map(WV) },
    { lv: 1, txt: "Wie viele Murmeln?", cols: 2, items: [GL(4), GL(8)] },
    { lv: 1, txt: "Kreise 10 ein.", cols: 2, items: [KR(12), KR(16)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne Mengen mit Fünferreihen.", "Ich kann 10 bündeln.", "Ich kann Zehner und Einer aufschreiben."] },
   ] },
];
const MORE = {
  wv10: { cols: 3, n: 3, gen: () => WV(rnd(5, 10)) },
  wv15: { cols: 3, n: 3, gen: () => WV(rnd(10, 15)) },
  wv20: { cols: 3, n: 3, gen: () => WV(rnd(11, 20)) },
  gl: { cols: 3, n: 3, gen: () => GL(rnd(0, 9)) },
  kr: { cols: 2, n: 2, gen: () => KR(rnd(11, 19)) },
};
