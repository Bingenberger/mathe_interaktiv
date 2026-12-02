/* Klasse 4 · Heft 30 F · Gewichte (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft30F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   Bruchteile als Antwort werden in Gramm abgefragt (Eingabe ½ ist auf dem Tablet schwierig) */
const HEFT = {
  id: "k4heft30f", nr: "30 F", klasse: 4, version: 1,
  title: "Gewichte",
  sub: "g, kg und t, Bruchteile, Komma, umwandeln, vergleichen und ordnen, rechnen in Gramm, Sachaufgaben · in kleinen Schritten",
  tool: ["stt"],
  hint: "Tipp: 1 kg = 1000 g, 1 t = 1000 kg. Zum Rechnen alles in die kleinere Einheit umwandeln.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Waage und Gewichte bleiben jederzeit erlaubt."],
    ["Aufbau", "Einheiten mit Stützpunkten → kg und g (Tabelle) → Bruchteile → Komma mit Stellentafel → t und kg → vergleichen → rechnen in Gramm → Sachaufgaben."],
    ["Typische Hürden", "Gewicht lässt sich schlecht sehen. Lassen Sie Gegenstände in die Hand nehmen und auf einer Waage wiegen (Stützpunkte: 1 kg Mehl, 100 g Schokolade). · Beim Komma fehlen oft Nullen: 2 kg 5 g ist 2,005 kg, nicht 2,5 kg."],
    ["Interaktive Umsetzung", "Einheiten werden angetippt, Gewichte durch Ziehen geordnet. Ergebnisse mit Bruchteilen (½ kg) werden in Gramm eingegeben, die Zuordnung ½ kg – 500 g erfolgt durch Antippen. Das Wiegen echter Gegenstände bleibt eine Handlungsaufgabe."],
  ],
};
const EIN = ["g", "kg", "t"];
const WAS = (s, u, opts = EIN) => ({ e: [s], choice: { q: "", opts, ok: opts.indexOf(u) }, small: true, lab: s });
const UT = (a, b, f, ns) => ({ head: [a, b], ex: [], rows: ns.map(n => [`${n} ${a}`, `[${typeof n === "number" ? n * f : f / 2}] ${b}`]) });
const AUF = (g, r, z, k) => ({ e: [`${g} ${z} ${r} ${k} = ${g * 1000} ${k} + ${r} ${k} = [${g * 1000 + r}] ${k}`] });
const ZUS = (x, z, k) => ({ e: [`${x} ${k} = [${Math.floor(x / 1000)}] ${z} [${x % 1000}] ${k}`] });
const KOM = (x, z, k) => ({ e: [`${x} ${k} = [${Math.floor(x / 1000)},${String(x % 1000).padStart(3, "0")}] ${z}`] });
const KOMG = (g, r) => ({ e: [`${g} kg ${r} g = [${g},${String(r).padStart(3, "0")}] kg`] });
const K2G = x => ({ e: [`${Math.floor(x / 1000)},${String(x % 1000).padStart(3, "0")} kg = [${x}] g`] });
const BIS1 = (x, k, z) => ({ e: [`${x} ${k} + [${1000 - x}] ${k} = 1 ${z}`] });
const CMP = (l, a, r, b) => ({ e: [`${l} [${a < b ? "<" : a > b ? ">" : "="}] ${r}`] });
const STT = g => { const s = String(g).padStart(4, "0"); return [...s, `${g} g = [${Math.floor(g / 1000)},${s.slice(-3)}] kg`]; };
const BR = ["¼", "½", "¾", "1"];
const PAAR = b => ({ e: [`${b} kg =`], choice: { q: "", opts: ["250 g", "500 g", "750 g", "1000 g"], ok: BR.indexOf(b) }, small: true, lab: `${b} kg` });
const BOX = t => `<div class="sbox">${t}</div>`;
const FLA = (t, frage, rows, ant, tipp) => ({ html: BOX(`${t}<br><b>Frage:</b> ${frage}${tipp ? `<br><small>Tipp: ${tipp}</small>` : ""}`), e: [...rows.map((r, i) => `${i ? "" : "Lösung: "}${r}`), `Antwort: ${ant}`], small: true, lab: frage });

const PAGES = [
 /* S. 2 */
 { t: "Gewichtseinheiten",
   tip: { l: ["g: leicht (Gummibärchen) · kg: schwer (Kind)", "t: sehr schwer (Auto)"] },
   tasks: [
    { lv: 1, txt: "Welche Einheit passt? Tippe an.", cols: 2, items: [["ein Brief", "g"], ["ein Hund", "kg"], ["ein Lkw", "t"], ["ein Apfel", "g"], ["ein Sack Kartoffeln", "kg"], ["ein Elefant", "t"], ["eine Banane", "g"], ["ein Fahrrad", "kg"]].map(([s, u]) => WAS(s, u)) },
    { lv: 2, txt: "Welche Einheit passt?", cols: 2, items: [["Tafel Schokolade: 100 …", "g"], ["Ein Kind: 30 …", "kg"], ["Ein Auto: 1 …", "t"], ["Ein Ei: 60 …", "g"], ["Schulranzen: 5 …", "kg"], ["Ein Wal: 100 …", "t"]].map(([s, u]) => WAS(s, u)) },
    { lv: 2, txt: "Ordne nach dem Gewicht. Beginne mit dem leichtesten.", cols: 1, items: [{ ord: ORD(["Feder", "Apfel", "Hund", "Kind", "Auto"], 0, 5), lab: "Ordnen Gewicht" }] },
    { lv: 2, txt: "Was wiegt ungefähr 1 kg? Tippe an.", cols: 1, items: [{ bw: BW([{ html: "<b>Packung Mehl</b>" }, { html: "<b>Radiergummi</b>" }, { html: "<b>Flasche Wasser (1 Liter)</b>" }], [0, 2]), lab: "1 kg" }] },
   ] },
 /* S. 3 */
 { t: "Kilogramm und Gramm",
   tip: { l: ["1 kg = 1000 g"], eq: "1 kg 500 g = 1000 g + 500 g = 1500 g" },
   tasks: [
    { lv: 1, txt: "Ergänze.", tables: [UT("kg", "g", 1000, [1, 2, 3, 5, 8, 10])] },
    { lv: 1, txt: "Wie viele Gramm sind es?", cols: 1, items: [[1, 500], [2, 250], [3, 100], [4, 750]].map(([g, r]) => AUF(g, r, "kg", "g")) },
    { lv: 2, txt: "Wie viele kg und g sind es?", cols: 2, items: [1500, 2300, 4050, 3750].map(x => ZUS(x, "kg", "g")) },
    { lv: 2, txt: "Ergänze bis 1 kg.", cols: 2, items: [500, 750, 200, 900, 450, 600].map(x => BIS1(x, "g", "kg")) },
   ], more: "kgg" },
 /* S. 4 */
 { t: "Halbes und viertel Kilogramm",
   tip: { l: ["½ kg = 500 g · ¼ kg = 250 g", "¾ kg = 750 g"] },
   tasks: [
    { lv: 1, txt: "Ergänze.", cols: 3, items: [["¼ kg", 250], ["½ kg", 500], ["¾ kg", 750], ["1 kg", 1000], ["1 ½ kg", 1500], ["2 ½ kg", 2500]].map(([s, g]) => ({ e: [`${s} = [${g}] g`] })) },
    { lv: 1, txt: "Was gehört zusammen? Tippe an.", cols: 2, items: ["½", "¼", "1", "¾"].map(PAAR) },
    { lv: 2, txt: "Wie viel ist es zusammen? Schreibe in Gramm.", cols: 2, items: [["½ kg + ½ kg", 1000], ["¼ kg + ¼ kg", 500], ["¾ kg + ¼ kg", 1000], ["500 g + 250 g", 750]].map(([s, g]) => ({ e: [`${s} = [${g}] g`] })) },
    { lv: 2, txt: "Wie viel fehlt bis 1 kg?", cols: 2, items: [["½ kg", 500], ["¼ kg", 750], ["750 g", 250], ["500 g", 500]].map(([s, g]) => ({ e: [`${s} + [${g}] g = 1 kg`] })) },
    { lv: 2, txt: "Ein Rezept braucht ½ kg Mehl und ¼ kg Zucker. Wie viel Gramm sind das zusammen?", cols: 1, items: [{ e: ["[500] g + [250] g = [750] g"] }] },
   ] },
 /* S. 5 */
 { t: "Kilogramm mit Komma",
   tip: { l: ["Nach dem Komma stehen drei Stellen: die Gramm."], eq: "2 kg 139 g = 2,139 kg" },
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", tables: [{ head: ["1 kg", "100 g", "10 g", "1 g", ""], ex: [], rows: [1500, 2250, 3075, 1008].map(STT) }] },
    { lv: 1, txt: "Wie viele Gramm sind es?", cols: 3, items: [2500, 1750, 4200, 500, 3005, 1100].map(K2G) },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 2, items: [[2, 500], [1, 250], [5, 50], [3, 300], [7, 5], [4, 750], [6, 600], [1, 1], [9, 90]].map(([g, r]) => KOMG(g, r)) },
   ], more: "komma" },
 /* S. 6 */
 { t: "Tonne und Kilogramm",
   tip: { l: ["1 t = 1000 kg", "Ein kleines Auto wiegt ungefähr 1 t."] },
   tasks: [
    { lv: 1, txt: "Ergänze.", tables: [UT("t", "kg", 1000, [1, 2, 3, 5, "½", 10])] },
    { lv: 1, txt: "Wie viele Kilogramm sind es?", cols: 1, items: [[1, 200], [2, 500], [4, 50]].map(([g, r]) => AUF(g, r, "t", "kg")) },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 2, items: [1500, 2300, 4050, 750].map(x => KOM(x, "t", "kg")) },
    { lv: 2, txt: "Wie viel fehlt bis 1 t?", cols: 2, items: [500, 800, 250, 900].map(x => BIS1(x, "kg", "t")) },
    { lv: 2, txt: "t oder kg?", cols: 2, items: [["ein Elefant: 5 …", "t"], ["ein Kind: 35 …", "kg"], ["ein Lkw: 12 …", "t"], ["ein Koffer: 20 …", "kg"]].map(([s, u]) => WAS(s, u, ["kg", "t"])) },
   ], more: "tkg" },
 /* S. 7 */
 { t: "Gewichte vergleichen",
   tip: { l: ["Zum Vergleichen wandle ich", "in die gleiche Einheit um."], eq: "1 kg und 900 g: 1000 g > 900 g" },
   tasks: [
    { lv: 1, txt: "Setze ein: <, > oder =.", cols: 2, items: [["1 kg", 1000, "900 g", 900], ["2 kg", 2000, "2000 g", 2000], ["½ kg", 500, "600 g", 600], ["1 t", 1000, "1000 kg", 1000], ["1500 g", 1500, "1 kg", 1000], ["¼ kg", 250, "300 g", 300], ["3 t", 3000, "2900 kg", 2900], ["1,5 kg", 1500, "1500 g", 1500]].map(x => CMP(...x)) },
    { lv: 2, txt: "Ordne. Beginne mit dem leichtesten Gewicht.", cols: 1, items: [{ ord: ORD(["500 g", "1200 g", "2 kg", "1 t"], 0, 4), lab: "Ordnen leicht" }] },
    { lv: 2, txt: "Was ist schwerer?", cols: 1, items: [["1 kg Federn oder 1 kg Steine", ["1 kg Federn", "1 kg Steine", "gleich schwer"], 2], ["800 g oder 1 kg", ["800 g", "1 kg"], 1], ["3 kg oder 2500 g", ["3 kg", "2500 g"], 0]].map(([s, o, k]) => ({ e: [s], choice: { q: "", opts: o, ok: k }, small: true, lab: s })) },
    { lv: 2, txt: "Ordne. Beginne mit dem schwersten Gewicht.", cols: 1, items: [{ ord: ORD(["1 t", "3 kg", "2500 g", "½ kg"], 0, 4), lab: "Ordnen schwer" }] },
   ] },
 /* S. 8 */
 { t: "Mit Gewichten rechnen",
   tip: { l: ["Ich rechne alles in Gramm."], eq: "1 kg 200 g + 500 g = 1200 g + 500 g = 1700 g" },
   tasks: [
    { lv: 1, txt: "Rechne in Gramm.", cols: 1, items: [["1 kg + 500 g", 1000, 1500], ["2 kg 300 g + 700 g", 2300, 3000], ["1 kg 250 g + 250 g", 1250, 1500], ["3 kg − 500 g", 3000, 2500], ["2 kg − 750 g", 2000, 1250]].map(([s, a, r]) => ({ e: [`${s} = [${a}] g ${s.slice(s.search(/[+−] /), s.length)} = [${r}] g`], gorder: [[0, "Erst in Gramm umwandeln."]] })) },
    { lv: 2, txt: "Wie schwer ist der Einkauf?", cols: 1, items: [{ e: ["Äpfel 1 kg, Käse 300 g, Butter 250 g", "zusammen: [1550] g"], small: true, lab: "Einkauf 1" }, { e: ["Mehl 1 kg, Zucker 500 g, Nüsse 200 g", "zusammen: [1700] g"], small: true, lab: "Einkauf 2" }] },
    { lv: 2, txt: "Rechne in Gramm.", cols: 2, items: [["1 kg + 250 g", 1250], ["2 kg − 500 g", 1500], ["500 g + 500 g", 1000], ["3 kg + 300 g", 3300], ["1 kg − 100 g", 900], ["4 kg 200 g + 800 g", 5000]].map(([s, r]) => ({ e: [`${s} = [${r}] g`] })) },
   ], more: "rech" },
 /* S. 9 */
 { t: "Sachaufgaben mit Gewichten",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Ein Glas Honig wiegt 500 g. Mama kauft 3 Gläser.", "Wie schwer sind die Gläser zusammen?", ["3 · 500 g = [1500] g"], "Sie wiegen [1500] g."),
      FLA("Ein Paket wiegt 2 kg. Im Paket ist ein Buch mit 800 g. Der Rest sind Spiele.", "Wie schwer sind die Spiele?", ["[2000] g − 800 g = [1200] g"], "Die Spiele wiegen [1200] g.", "in Gramm rechnen"),
      FLA("Ein Sack Kartoffeln wiegt 5 kg. Der Bauer verkauft 6 Säcke.", "Wie viele Kilogramm verkauft er?", ["6 · 5 kg = [30] kg"], "Er verkauft [30] kg.")] },
    { lv: 2, txt: "", cols: 1, items: [
      FLA("Ein Lkw darf 5 t laden. Er hat 3 t 500 kg geladen.", "Wie viel darf er noch laden?", ["[5000] kg − [3500] kg = [1500] kg"], "Er darf noch [1500] kg laden.", "in kg rechnen"),
      FLA("Ein Hund frisst am Tag 300 g Futter.", "Wie viel frisst er in einer Woche?", ["[7] · 300 g = [2100] g"], "Er frisst [2100] g.", "eine Woche hat 7 Tage")] },
   ] },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Einheit passt?", cols: 2, items: [WAS("ein Stift", "g"), WAS("ein Pferd", "kg")] },
    { lv: 1, txt: "Wandle um.", cols: 2, items: [{ e: ["3 kg = [3000] g"] }, { e: ["½ kg = [500] g"] }, { e: ["2 t = [2000] kg"] }, { e: ["1 kg 500 g = [1500] g"] }] },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 2, items: [KOM(2500, "kg", "g"), KOM(1250, "t", "kg")] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [FLA("Eine Dose wiegt 400 g. Tom trägt 5 Dosen.", "Wie schwer sind die Dosen?", ["5 · 400 g = [2000] g"], "Sie wiegen [2] kg.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne g, kg und t.", "Ich wandle Gewichte um.", "Ich rechne mit Gewichten."] },
   ] },
];

const MORE = {
  kgg: { cols: 2, n: 2, gen: () => Math.random() < .5 ? ZUS(rnd(1001, 9999), "kg", "g") : BIS1(rnd(1, 19) * 50, "g", "kg") },
  komma: { cols: 2, n: 2, gen: () => Math.random() < .5 ? KOMG(rnd(1, 9), pick([rnd(1, 9), rnd(1, 9) * 10, rnd(1, 9) * 100])) : K2G(rnd(1, 9) * 1000 + rnd(1, 19) * 50) },
  tkg: { cols: 2, n: 2, gen: () => Math.random() < .5 ? KOM(rnd(1, 9) * 1000 + rnd(1, 19) * 50, "t", "kg") : BIS1(rnd(1, 19) * 50, "kg", "t") },
  rech: { cols: 2, n: 2, gen: () => { const a = rnd(1, 4), b = rnd(1, 9) * 100; return { e: [`${a} kg + ${b} g = [${a * 1000 + b}] g`] }; } },
};
