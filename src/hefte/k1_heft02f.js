/* Klasse 1 · Heft 2 F · Ziffern 1 bis 5 (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft02F_Ziffern_1_bis_5.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Neu: SPUR(d) Ziffer nachspuren, SPUR(d, true) selbst schreiben · KRS(Ding, Anzahl, n) „Kreise immer n ein“ */
const HEFT = {
  id: "k1heft02f", nr: "2 F", klasse: 1, version: 1,
  title: "Ziffern 1 bis 5",
  sub: "Ziffernschreibkurs, Menge und Zahl · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Fahre die Ziffer mit dem Finger nach. Beginne oben. Mit ↺ fängst du neu an.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Schreiben der Ziffern und beim Zuordnen von Menge und Zahl mehr Zeit brauchen. Jede Ziffer bekommt eine eigene Seite: erst in die Luft und auf den Tisch schreiben, dann nachspuren, dann selbst schreiben."],
    ["Aufbau", "Ziffernschreibkurs 1, 2, 3 → Menge und Zahl bis 3 → Ziffernschreibkurs 4, 5 → Menge und Zahl bis 5 → Ziffernfolgen, Wimpelketten, Vorgänger und Nachfolger."],
    ["Typische Hürden", "Ziffern werden gespiegelt oder von unten geschrieben: Startpunkt oben zeigen, die Bewegung groß in der Luft vormachen. · Beim Zählen werden Dinge doppelt gezählt: jedes Ding antippen. · Die Zahl wird gelesen, aber falsch viele Plättchen gemalt: Plättchen beim Malen laut mitzählen."],
    ["Interaktive Umsetzung", "Die Ziffern sind in Schulschrift hinterlegt (4 oben offen, 1 ohne Fußstrich, 7 ohne Querstrich). Nachspuren: Das Kind fährt die gestrichelte Ziffer mit dem Finger (oder der Maus) nach; grüne Punkte zeigen den Startpunkt (bei zwei Strichen nummeriert), orange Pfeile die Richtung. „Schreibe“ zeigt nur eine ganz blasse Hilfe. Gezählt wird nur, wenn am richtigen Punkt begonnen, in der richtigen Richtung und Reihenfolge geschrieben, die ganze Ziffer abgefahren und kaum etwas daneben gemalt wurde. Sonst erscheint ein Hinweis, mit ↺ beginnt das Kind neu. „Kreise immer … ein“: Dinge nacheinander antippen, je Gruppe eine Farbe. Plättchen malen: im Zehnerstreifen antippen."],
  ],
};
const SP3 = d => ({ multi: [{ spur: SPUR(d) }, { spur: SPUR(d) }, { spur: SPUR(d) }], lab: `Ziffer ${d} nachspuren` });
const SW3 = d => ({ multi: [{ spur: SPUR(d, true) }, { spur: SPUR(d, true) }, { spur: SPUR(d, true) }], lab: `Ziffer ${d} schreiben` });
const ZK = (d, it, n) => ({ html: `<div class="k1zk"><b>${ZIF(d, 64)}</b>${EMO(it, n, n, { row: true, sm: true })}${DIE(n, { size: 46 })}${HANDS(n, 40)}</div>` });
const WV = (it, n, seed) => ({ html: EMO(it, n, seed, { sm: true }), e: [`[${n}]`], lab: `${n} mal ${it}` });
const WVH = (html, n, lab) => ({ html, e: [`[${n}]`], lab });
const MP = n => ({ html: `<div class="k1num">${n}</div>`, f: FADD(0, n, 1), lab: `${n} Plättchen malen` });
const KX = (n, opts) => ({ bw: BW(opts.map(k => ({ html: PLR(k) })), opts.indexOf(n)), lab: `Wo sind ${n}?` });
const WIMPEL = (s, lab) => ({ reihe: s.split(" "), lab: lab || "Wimpelkette" });

const PAGES = [
 /* S. 2 */
 { t: "Ziffernschreibkurs – die 1", foot: "Die 1 mit dem Finger in die Luft und auf den Tisch schreiben, dann nachspuren. Startpunkt oben.",
   tip: { l: ["Das ist die 1.", "Ich beginne oben."], vis: ZK(1, "🎁", 1) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(1)] },
    { lv: 1, txt: "Kreise immer 1 ein.", cols: 1, items: [{ krs: KRS("🎁", 3, 1, 1), lab: "Immer 1 einkreisen" }] },
    { lv: 1, txt: "Schreibe die Ziffer.", cols: 1, items: [SW3(1)] },
    { lv: 1, mat: "zf", txt: "Male 1 Plättchen.", cols: 1, items: [MP(1)] },
   ], more: "spur" },
 /* S. 3 */
 { t: "Ziffernschreibkurs – die 2", foot: "Die 2 erst in die Luft schreiben. Startpunkt oben, Bogen, dann unten gerade.",
   tip: { l: ["Das ist die 2.", "Ich beginne oben."], vis: ZK(2, "🖌️", 2) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(2)] },
    { lv: 1, txt: "Kreise immer 2 ein.", cols: 1, items: [{ krs: KRS("🖌️", 4, 2, 2), lab: "Immer 2 einkreisen" }] },
    { lv: 1, txt: "Wo sind 2? Tippe an.", cols: 1, items: [KX(2, [2, 1, 3])] },
    { lv: 1, txt: "Male 2 Plättchen.", cols: 1, items: [MP(2)] },
   ], more: "spur" },
 /* S. 4 */
 { t: "Ziffernschreibkurs – die 3", foot: "Die 3 hat zwei Bäuche. Startpunkt oben.",
   tip: { l: ["Das ist die 3.", "Zwei Bäuche!"], vis: ZK(3, "📖", 3) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(3)] },
    { lv: 1, txt: "Kreise immer 3 ein.", cols: 1, items: [{ krs: KRS("📖", 6, 3, 3), lab: "Immer 3 einkreisen" }] },
    { lv: 1, txt: "Schreibe die Ziffer.", cols: 1, items: [SW3(3)] },
    { lv: 1, txt: "Male 3 Plättchen.", cols: 2, items: [MP(3), MP(3)] },
   ], more: "spur" },
 /* S. 5 */
 { t: "Menge und Zahl bis 3", foot: "Jedes Bild antippen und laut zählen. Die Zahl lesen, dann malen.",
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WV("🍎", 1, 1), WV("⚽", 2, 2), WV("❤️", 3, 3), WV("🚗", 2, 4)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 3, items: [1, 3, 2].map(MP) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 4, items: [WV("🌳", 3, 5), WV("🫑", 2, 6), WV("🪣", 1, 7), WV("📖", 1, 8)] },
   ], more: "wv3" },
 /* S. 6 */
 { t: "Menge und Zahl", foot: "Würfelbild, Finger, Eier und Streifen auf einen Blick erkennen.",
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [WV("🍎", 2, 9), WV("⚽", 3, 10), WV("❤️", 1, 11), WV("🚗", 3, 12), WV("🌸", 2, 13), WV("🐱", 1, 14)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [2, 3, 1, 3].map(MP) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WVH(DIE(3, { size: 56 }), 3, "Würfelbild"), WVH(HANDS(2, 44), 2, "Finger"), { ei: EI(1), e: ["[1]"], lab: "Eierkarton" }, { f: FS(3, 1), e: ["[3]"], lab: "Streifen" }] },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 4, items: [WV("🪣", 3, 15), WV("🚗", 5, 16), WV("📖", 1, 17), WV("🚗", 6, 18)] },
   ], more: "wv3" },
 /* S. 7 */
 { t: "Ziffernschreibkurs – die 4", foot: "Die 4: erst schräg runter, quer, dann der lange Strich.",
   tip: { l: ["Das ist die 4.", "Ich beginne oben."], vis: ZK(4, "🪣", 4) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(4)] },
    { lv: 1, txt: "Kreise immer 4 ein.", cols: 1, items: [{ krs: KRS("🪣", 8, 4, 4), lab: "Immer 4 einkreisen" }] },
    { lv: 1, txt: "Wo sind 4? Tippe an.", cols: 1, items: [KX(4, [3, 5, 4])] },
    { lv: 1, txt: "Male 4 Plättchen.", cols: 1, items: [MP(4)] },
   ], more: "spur" },
 /* S. 8 */
 { t: "Ziffernschreibkurs – die 5", foot: "Die 5: runter, Bauch, zum Schluss das Dach.",
   tip: { l: ["Das ist die 5.", "Eine ganze Hand!"], vis: ZK(5, "🐟", 5) },
   tasks: [
    { lv: 1, txt: "Spure nach.", cols: 1, items: [SP3(5)] },
    { lv: 1, txt: "Kreise immer 5 ein.", cols: 1, items: [{ krs: KRS("🐟", 10, 5, 5), lab: "Immer 5 einkreisen" }] },
    { lv: 1, txt: "Schreibe die Ziffer.", cols: 1, items: [SW3(5)] },
    { lv: 1, txt: "Schreibe die Ziffer.", cols: 1, items: [SW3(5)] },
   ], more: "spur" },
 /* S. 9 */
 { t: "Menge und Zahl bis 5", foot: "Bei 5 an die volle Hand denken. Fünferreihe malen.",
   tip: { l: ["5 ist eine ganze Hand."], vis: { html: `${HANDS(5, 44)} ${PLR(5)}` } },
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WV("⭐", 4, 19), WV("🐟", 5, 20), WV("🐞", 3, 21), WV("🌳", 4, 22)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 3, items: [4, 5, 3].map(MP) },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [5, 2, 1, 3].map(MP) },
   ], more: "wv5" },
 /* S. 10 */
 { t: "Menge und Zahl", foot: "Plättchen in Fünferreihen malen. Würfelbilder, Finger, Streifen und Eier auf einen Blick erkennen.",
   tasks: [
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [WV("⭐", 4, 23), WV("🧁", 5, 24), WV("🐞", 2, 25), WV("🌳", 5, 26), WV("🐑", 3, 27), WV("🍐", 4, 28)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [4, 5, 3, 5].map(MP) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WVH(DIE(5, { size: 56 }), 5, "Würfelbild"), WVH(HANDS(4, 44), 4, "Finger"), { f: FS(5, 1), e: ["[5]"], lab: "Streifen" }, { ei: EI(4), e: ["[4]"], lab: "Eierkarton" }] },
    { lv: 2, txt: "Male so viele Plättchen.", cols: 2, items: [9, 3, 2, 6].map(MP) },
   ], more: "wv5" },
 /* S. 11 */
 { t: "Ziffern 1 bis 5 üben", foot: "Zahlenfolge vorwärts und rückwärts fortsetzen und laut sprechen.",
   tasks: [
    { lv: 1, txt: "Schreibe weiter.", cols: 1, items: [
      WIMPEL("1 2 3 4 5 [1] [2] [3] [4] [5] [1] [2] [3] [4] [5]", "1 bis 5"),
      WIMPEL("5 4 3 2 1 [5] [4] [3] [2] [1] [5] [4] [3] [2] [1]", "5 bis 1"),
      WIMPEL("1 3 5 [1] [3] [5] [1] [3] [5] [1] [3] [5] [1] [3] [5]", "1, 3, 5")] },
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 3, items: [WIMPEL("1 [2] 3 [4]"), WIMPEL("[2] 3 [4] 5"), WIMPEL("2 [3] 4 [5]")] },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 2, items: [WVH(DIE(2, { size: 56 }), 2, "Würfelbild"), WVH(HANDS(5, 44), 5, "Finger"), { f: FS(3, 1), e: ["[3]"], lab: "Streifen" }, { ei: EI(1), e: ["[1]"], lab: "Eierkarton" }] },
    { lv: 1, txt: "Welche Zahl kommt?", cols: 3, items: ["Nach 1 kommt [2].", "Nach 2 kommt [3].", "Nach 3 kommt [4].", "Vor 3 kommt [2].", "Vor 4 kommt [3].", "Vor 5 kommt [4]."].map(t => ({ e: [t] })) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 4, items: [WV("⭐", 5, 29), WV("🐱", 4, 30), WV("📖", 3, 31), WV("🚗", 1, 32)] },
   ], more: "wv5" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Schreibe die Ziffer.", cols: 2, items: [{ multi: [{ spur: SPUR(3, true) }, { spur: SPUR(3, true) }], lab: "3 schreiben" }, { multi: [{ spur: SPUR(5, true) }, { spur: SPUR(5, true) }], lab: "5 schreiben" }] },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [WV("🍎", 4, 33), WV("🐟", 2, 34), WV("⭐", 5, 35)] },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [3, 5, 1, 4].map(MP) },
    { lv: 1, txt: "Welche Zahlen fehlen?", cols: 2, items: [WIMPEL("1 [2] 3 [4] 5"), WIMPEL("5 [4] 3 [2] 1")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann die Ziffern 1 bis 5 schreiben.", "Ich kann zählen und die Zahl schreiben.", "Ich kann so viele malen."] },
   ] },
];
const DINGE = ["🍎", "🐟", "⭐", "🌸", "🐱", "🚗", "⚽", "🐑", "🧁", "❤️", "🌳", "🐞", "📖", "🪣"];
const pickD = () => DINGE[rnd(0, DINGE.length - 1)];
const MORE = {
  spur: { cols: 3, n: 3, gen: () => ({ spur: SPUR(rnd(1, 5), true), lab: "Ziffer schreiben" }) },
  wv3: { cols: 3, n: 3, gen: () => WV(pickD(), rnd(1, 3), rnd(1, 999)) },
  wv5: { cols: 3, n: 3, gen: () => rnd(0, 2) ? WV(pickD(), rnd(1, 5), rnd(1, 999)) : MP(rnd(1, 5)) },
};
