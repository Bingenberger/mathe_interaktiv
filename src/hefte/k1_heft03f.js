/* Klasse 1 · Heft 3 F · Ziffern 6 bis 10 und die 0 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft03F_Ziffern_6_bis_10_und_0.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   SPUR(d) Ziffer nachspuren, SPUR(d, true) selbst schreiben · KRS(Ding, Anzahl, n) „Kreise immer n ein“ */
const HEFT = {
  id: "k1heft03f", nr: "3 F", klasse: 1, version: 1,
  title: "Ziffern 6 bis 10 und die 0",
  sub: "Ziffernschreibkurs, Menge und Zahl bis 10 · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Fahre die Ziffer mit dem Finger nach. Beginne oben. Bei Zahlen über 5: erst die volle Fünf, dann weiterzählen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Schreiben der Ziffern und beim Zuordnen von Menge und Zahl mehr Zeit brauchen. Jede Ziffer bekommt eine eigene Seite: erst in die Luft und auf den Tisch schreiben, dann nachspuren, dann selbst schreiben."],
    ["Aufbau", "Ziffernschreibkurs 6, 7 → Menge und Zahl bis 7 → Ziffernschreibkurs 8, 9 → Menge und Zahl bis 10 → die 0 (leerer Kasten) → die 10 → Ziffernfolgen, Wimpelketten, Vorgänger und Nachfolger."],
    ["Typische Hürden", "Ab 6 wird einzeln gezählt statt die Fünf zu sehen: Fünferreihe und volle Hand betonen. · 6 und 9 werden verwechselt: Startpunkt und Bewegung vormachen. · Die 0 wird nicht als Anzahl verstanden: leere Kästen und leere Gläser zeigen."],
    ["Interaktive Umsetzung", "Die Ziffern sind in Schulschrift hinterlegt (4 oben offen, 1 ohne Fußstrich, 7 ohne Querstrich). Nachspuren: Das Kind fährt die gestrichelte Ziffer mit dem Finger (oder der Maus) nach; grüne Punkte zeigen den Startpunkt (bei zwei Strichen nummeriert), orange Pfeile die Richtung. „Schreibe“ zeigt nur eine ganz blasse Hilfe. Gezählt wird nur, wenn am richtigen Punkt begonnen, in der richtigen Richtung und Reihenfolge geschrieben, die ganze Ziffer abgefahren und kaum etwas daneben gemalt wurde. Sonst erscheint ein Hinweis, mit ↺ beginnt das Kind neu. „Kreise immer … ein“: Dinge nacheinander antippen, je Gruppe eine Farbe. „Male 0 Plättchen“ aus dem Papierheft ist weggelassen."],
  ],
};
const SP3 = d => ({ multi: [{ spur: SPUR(d) }, { spur: SPUR(d) }, { spur: SPUR(d) }], lab: `Ziffer ${d} nachspuren` });
const SW3 = d => ({ multi: [{ spur: SPUR(d, true) }, { spur: SPUR(d, true) }, { spur: SPUR(d, true) }], lab: `Ziffer ${d} schreiben` });
const ZK = (d, it, n) => ({ html: `<div class="k1zk"><b>${ZIF(d, 64)}</b>${EMO(it, n, n, { row: true, sm: true })}${n > 6 ? DIE(5, { size: 46 }) + DIE(n - 5, { size: 46 }) : DIE(n, { size: 46 })}${HANDS(n, 40)}</div>` });
const WV = (it, n, seed) => ({ html: EMO(it, n, seed, { sm: true }), e: [`[${n}]`], lab: `${n} mal ${it}` });
const WVH = (html, n, lab) => ({ html, e: [`[${n}]`], lab });
const MP = n => ({ html: `<div class="k1num">${n}</div>`, f: FADD(0, n, 1), lab: `${n} Plättchen malen` });
const KX = (n, opts) => ({ bw: BW(opts.map(k => ({ html: PLR(k) })), opts.indexOf(n)), lab: `Wo sind ${n}?` });
const WIMPEL = (s, lab) => ({ reihe: s.split(" "), lab: lab || "Wimpelkette" });

const PAGES = [
 /* S. 2 */
 { t: "Ziffernschreibkurs – die 6", foot: "Die 6 mit dem Finger in die Luft und auf den Tisch schreiben, dann nachspuren. Startpunkt oben.",
   tip: { l: ["Das ist die 6.", "5 und noch 1."], vis: ZK(6, "🧁", 6) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(6)] },
    { lv: 1, txt: "Kreise immer 6 ein.", cols: 1, items: [{ krs: KRS("🧁", 12, 6, 6), lab: "Immer 6 einkreisen" }] },
    { lv: 1, txt: "Wo sind 6? Tippe an.", cols: 1, items: [KX(6, [7, 5, 6])] },
    { lv: 1, txt: "Wo sind 6? Tippe an.", cols: 1, items: [KX(6, [6, 7, 5])] },
   ], more: "spur" },
 /* S. 3 */
 { t: "Ziffernschreibkurs – die 7", foot: "Die 7: oben quer, dann schräg nach unten.",
   tip: { l: ["Das ist die 7.", "5 und noch 2."], vis: ZK(7, "🚗", 7) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(7)] },
    { lv: 1, txt: "Kreise immer 7 ein.", cols: 1, items: [{ krs: KRS("🚗", 14, 7, 7), lab: "Immer 7 einkreisen" }] },
    { lv: 1, mat: "zf", txt: "Male 7 Plättchen.", cols: 2, items: [MP(7), MP(7)] },
   ], more: "spur" },
 /* S. 4 */
 { t: "Menge und Zahl bis 7", foot: "Erst die volle Fünferreihe sehen, dann weiterzählen. Erst 5, dann den Rest malen.",
   tip: { l: ["Erst 5, dann weiter:", "6, 7."], vis: { html: `${HANDS(7, 44)} ${PLR(7)}` } },
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WV("🍎", 6, 1), WV("⚽", 5, 2), WV("❤️", 7, 3), WV("🚗", 6, 4)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 3, items: [6, 7, 5].map(MP) },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [7, 5, 2, 1].map(MP) },
   ], more: "wv7" },
 /* S. 5 */
 { t: "Menge und Zahl", foot: "Plättchen in Fünferreihen malen. Würfelbilder, Finger, Streifen und Eier auf einen Blick erkennen.",
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [WV("🍎", 6, 5), WV("⚽", 7, 6), WV("❤️", 5, 7), WV("🚗", 7, 8), WV("🌸", 6, 9), WV("🐱", 4, 10)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [6, 7, 5, 6].map(MP) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WVH(DIE(6, { size: 56 }), 6, "Würfelbild"), WVH(HANDS(7, 44), 7, "Finger"), { ei: EI(6), e: ["[6]"], lab: "Eierkarton" }, { f: FS(7, 1), e: ["[7]"], lab: "Streifen" }] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [2, 7, 1, 4].map(MP) },
   ], more: "wv7" },
 /* S. 6 */
 { t: "Ziffernschreibkurs – die 8", foot: "Die 8: oben beginnen, wie eine Schlange hin und zurück.",
   tip: { l: ["Das ist die 8.", "5 und noch 3."], vis: ZK(8, "🌸", 8) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(8)] },
    { lv: 1, txt: "Kreise immer 8 ein.", cols: 1, items: [{ krs: KRS("🌸", 16, 8, 8), lab: "Immer 8 einkreisen" }] },
    { lv: 1, txt: "Wo sind 8? Tippe an.", cols: 1, items: [KX(8, [7, 9, 8])] },
    { lv: 1, txt: "Schreibe die Ziffer.", cols: 1, items: [SW3(8)] },
   ], more: "spur" },
 /* S. 7 */
 { t: "Ziffernschreibkurs – die 9", foot: "Die 9: erst der Kreis, dann der Strich nach unten.",
   tip: { l: ["Das ist die 9.", "5 und noch 4."], vis: ZK(9, "🐞", 9) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(9)] },
    { lv: 1, txt: "Kreise immer 9 ein.", cols: 1, items: [{ krs: KRS("🐞", 18, 9, 9), lab: "Immer 9 einkreisen" }] },
    { lv: 1, mat: "zf", txt: "Male 9 Plättchen.", cols: 2, items: [MP(9), MP(9)] },
   ], more: "spur" },
 /* S. 8 */
 { t: "Menge und Zahl bis 10", foot: "Zwei volle Reihen sind 10. Zwei Fünferreihen malen.",
   tip: { l: ["Zwei volle Hände", "sind 10."], vis: { html: `${HANDS(10, 44)} ${PLR(10)}` } },
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WV("⭐", 8, 11), WV("🐟", 9, 12), WV("🐞", 10, 13), WV("🌳", 8, 14)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 3, items: [8, 10, 9].map(MP) },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [10, 3, 6, 7].map(MP) },
   ], more: "wv10" },
 /* S. 9 */
 { t: "Menge und Zahl", foot: "Würfelbilder, Finger, Streifen und Eier auf einen Blick erkennen.",
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [WV("⭐", 8, 15), WV("🧁", 9, 16), WV("🐞", 7, 17), WV("🌳", 8, 18), WV("🐑", 9, 19), WV("🍐", 6, 20)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [8, 9, 7, 9].map(MP) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WVH(DIE(5, { size: 50 }) + " " + DIE(3, { size: 50 }), 8, "Würfelbilder"), WVH(HANDS(9, 44), 9, "Finger"), { f: FS(8, 1), e: ["[8]"], lab: "Streifen" }, { ei: EI(9), e: ["[9]"], lab: "Eierkarton" }] },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WV("📖", 6, 21), WV("🚗", 9, 22), WV("🌸", 10, 23), WV("🍎", 5, 24)] },
   ], more: "wv10" },
 /* S. 10 */
 { t: "Ziffernschreibkurs – die 0", foot: "Die 0 bedeutet: nichts. Startpunkt oben, einmal rundherum.",
   tip: { l: ["Das ist die 0.", "Der Kasten ist leer: 0."], vis: { html: `<div class="k1zk"><b>${ZIF(0, 64)}</b>${EMO("🍬", 0, 1, { sm: true })}</div>` } },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(0)] },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WV("🐟", 0, 25), WV("🐟", 2, 26), WV("🍎", 0, 27), WV("🍎", 1, 28)] },
    { lv: 1, txt: "Wie viele Bonbons sind im leeren Glas?", cols: 1, items: [{ html: `<div style="font-size:60px;text-align:center">🫙</div>`, e: ["Im leeren Glas sind [0] Bonbons."], lab: "Leeres Glas" }] },
    { lv: 1, txt: "Schreibe die Ziffer.", cols: 1, items: [SW3(0)] },
    { lv: 1, txt: "Male 2 Plättchen.", cols: 1, items: [MP(2)] },
   ], more: "spur" },
 /* S. 11 */
 { t: "Ziffernschreibkurs – die 10", foot: "Die 10 hat zwei Ziffern: erst die 1, dann die 0.",
   tip: { l: ["Das ist die 10.", "Erst 1, dann 0."], vis: ZK(10, "⭐", 10) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [{ multi: [{ spur: SPUR(10) }, { spur: SPUR(10) }], lab: "Zahl 10 nachspuren" }] },
    { lv: 1, txt: "Kreise immer 10 ein.", cols: 1, items: [{ krs: KRS("⭐", 20, 10, 10), lab: "Immer 10 einkreisen" }] },
    { lv: 1, txt: "Schreibe die Zahl.", cols: 1, items: [{ multi: [{ spur: SPUR(10, true) }, { spur: SPUR(10, true) }], lab: "Zahl 10 schreiben" }] },
    { lv: 1, mat: "zf", txt: "Male 10 Plättchen.", cols: 1, items: [MP(10)] },
   ], more: "spur" },
 /* S. 12 */
 { t: "Menge und Zahl bis 10", foot: "Ein leerer Kasten bedeutet 0. Anzahlen auf einen Blick erkennen.",
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [WV("🐟", 10, 29), WV("🪣", 0, 30), WV("🪣", 9, 31), WV("❤️", 10, 32), WV("🚗", 8, 33), WV("🖌️", 6, 34)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [10, 8, 7].map(MP) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WVH(DIE(5, { size: 50 }) + " " + DIE(5, { size: 50 }), 10, "Würfelbilder"), WVH(HANDS(10, 44), 10, "Finger"), { f: FS(9, 1), e: ["[9]"], lab: "Streifen" }, { ei: EI(0), e: ["[0]"], lab: "Eierkarton" }] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [10, 3, 6, 7].map(MP) },
   ], more: "wv10" },
 /* S. 13 */
 { t: "Zahlen 0 bis 10 üben", foot: "Zahlenfolge vorwärts und rückwärts fortsetzen und laut sprechen.",
   tasks: [
    { lv: 1, txt: "Schreibe weiter.", cols: 1, items: [
      WIMPEL("0 1 2 3 4 5 6 7 8 9 [0] [1] [2] [3] [4]", "0 bis 9"),
      WIMPEL("9 8 7 6 5 4 3 2 1 0 [9] [8] [7] [6] [5]", "9 bis 0"),
      WIMPEL("0 2 4 6 8 [0] [2] [4] [6] [8] [0] [2] [4] [6] [8]", "0, 2, 4, 6, 8")] },
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 3, items: [WIMPEL("0 [1] [2] 3"), WIMPEL("[1] 2 [3] 4"), WIMPEL("6 [7] 8 [9]")] },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WVH(DIE(1, { size: 56 }), 1, "Würfelbild"), WVH(HANDS(9, 44), 9, "Finger"), { f: FS(2, 1), e: ["[2]"], lab: "Streifen" }, { ei: EI(8), e: ["[8]"], lab: "Eierkarton" }] },
    { lv: 1, txt: "Welche Zahl kommt?", cols: 3, items: ["Nach 0 kommt [1].", "Nach 1 kommt [2].", "Nach 2 kommt [3].", "Vor 7 kommt [6].", "Vor 8 kommt [7].", "Vor 9 kommt [8]."].map(t => ({ e: [t] })) },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [1, 3, 5, 6].map(MP) },
   ], more: "wv10" },
 /* S. 14 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Schreibe die Zahl.", cols: 1, items: [{ multi: [{ spur: SPUR(7, true) }, { spur: SPUR(9, true) }, { spur: SPUR(10, true) }], lab: "7, 9 und 10 schreiben" }] },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [WV("🍎", 8, 35), WV("🍎", 0, 36), WV("⭐", 6, 37)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [7, 10, 9, 6].map(MP) },
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 1, items: [WIMPEL("0 1 [2] 3 [4] 5 [6] 7 8 [9] 10")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann die Ziffern 6 bis 9 und die 0 schreiben.", "Ich kann die 10 schreiben.", "Ich kann bis 10 zählen und so viele malen."] },
   ] },
];
const DINGE = ["🍎", "🐟", "⭐", "🌸", "🐱", "🚗", "⚽", "🐑", "🧁", "❤️", "🌳", "🐞", "📖", "🪣"];
const pickD = () => DINGE[rnd(0, DINGE.length - 1)];
const MORE = {
  spur: { cols: 3, n: 3, gen: () => ({ spur: SPUR([0, 6, 7, 8, 9][rnd(0, 4)], true), lab: "Ziffer schreiben" }) },
  wv7: { cols: 3, n: 3, gen: () => rnd(0, 2) ? WV(pickD(), rnd(4, 7), rnd(1, 999)) : MP(rnd(4, 7)) },
  wv10: { cols: 3, n: 3, gen: () => rnd(0, 2) ? WV(pickD(), rnd(5, 10), rnd(1, 999)) : MP(rnd(5, 10)) },
};
