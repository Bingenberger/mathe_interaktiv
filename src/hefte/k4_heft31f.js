/* Klasse 4 · Heft 31 F · Rauminhalt und Größen im Überblick (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft31F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   BECHER(ml, max, step): SVG-Messbecher; „Anmalen“ wird zu „richtig gefüllten Becher antippen“ (BW html) */
const HEFT = {
  id: "k4heft31f", nr: "31 F", klasse: 4, version: 1,
  title: "Liter und Milliliter",
  sub: "l und ml, Messbecher ablesen, umwandeln, Komma, Gläser füllen, alle Größen im Überblick, Sachaufgaben · in kleinen Schritten",
  tool: ["stt"],
  hint: "Tipp: 1 l = 1000 ml, ½ l = 500 ml, ¼ l = 250 ml.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Messbecher und Wasser bleiben jederzeit erlaubt."],
    ["Aufbau", "Einheiten mit Stützpunkten → Messbecher ablesen und füllen → umwandeln mit Tabelle → Komma → Gläser füllen (teilen) → Sachaufgaben → alle Größen im Überblick → gemischte Sachaufgaben."],
    ["Typische Hürden", "Hohlmaße lassen sich am besten handelnd verstehen: Wasser umfüllen, Messbecher nutzen. · Viele Kinder verwechseln die Umrechnungszahlen der Größen. Die Übersichtstabelle sollte während der Arbeit sichtbar bleiben."],
    ["Interaktive Umsetzung", "Messbecher werden als Bild gezeigt und abgelesen. Statt anzumalen tippen die Kinder den Becher an, der richtig gefüllt ist. Ergebnisse mit ½ l werden in ml eingegeben. Das Umfüllen von Wasser bleibt eine Handlungsaufgabe."],
  ],
};
const BECHER = (ml, max = 1000, step = 250, w = 90) => { const H = 120, top = 14, n = max / step, y = v => top + H - v / max * H;
  const marks = Array.from({ length: n }, (_, i) => (i + 1) * step).map(v => `<line x1="20" y1="${y(v)}" x2="36" y2="${y(v)}" stroke="#333" stroke-width="1.5"/><text x="40" y="${y(v) + 4}" font-size="11">${v}</text>`).join("");
  return `<svg viewBox="0 0 90 ${H + top + 8}" width="${w}" aria-hidden="true"><rect x="12" y="${y(ml)}" width="66" height="${top + H - y(ml)}" fill="#8fc3f0"/><path d="M12 ${top - 6} V${top + H} H78 V${top - 6}" fill="none" stroke="#333" stroke-width="2"/>${marks}</svg>`; };
const LIES = (ml, max = 1000, step = 250) => ({ html: BECHER(ml, max, step), e: [`[${ml}] ml`], lab: `Becher ${ml}` });
const FUELL = (ml, list, max = 1000, step = 250) => ({ html: `<b>${ml} ml</b>`, bw: BW(list.map(v => ({ html: BECHER(v, max, step, 84) })), [list.indexOf(ml)]), lab: `Füllen ${ml}` });
const LML = (s, u) => ({ e: [s], choice: { q: "", opts: ["l", "ml"], ok: u === "l" ? 0 : 1 }, small: true, lab: s });
const AUF = (g, r) => ({ e: [`${g} l ${r} ml = ${g * 1000} ml + ${r} ml = [${g * 1000 + r}] ml`] });
const BIS1 = x => ({ e: [`${x} ml + [${1000 - x}] ml = 1 l`] });
const KOM = x => ({ e: [`${x} ml = [${Math.floor(x / 1000)},${String(x % 1000).padStart(3, "0")}] l`] });
const KOMG = (g, r) => ({ e: [`${g} l ${r} ml = [${g},${String(r).padStart(3, "0")}] l`] });
const K2M = x => ({ e: [`${Math.floor(x / 1000)},${String(x % 1000).padStart(3, "0")} l = [${x}] ml`] });
const STT = ml => { const s = String(ml).padStart(4, "0"); return [...s, `${ml} ml = [${Math.floor(ml / 1000)},${s.slice(-3)}] l`]; };
const GLAS = (l, txt, g) => ({ e: [`${txt} mit Gläsern zu ${g} ml:`, `[${l / g}] Gläser`], small: true, lab: `${txt} zu ${g}` });
const BOX = t => `<div class="sbox">${t}</div>`;
const FLA = (t, frage, rows, ant, tipp) => ({ html: BOX(`${t}<br><b>Frage:</b> ${frage}${tipp ? `<br><small>Tipp: ${tipp}</small>` : ""}`), e: [...rows.map((r, i) => `${i ? "" : "Lösung: "}${r}`), `Antwort: ${ant}`], small: true, lab: frage });
const ALLE = ["€", "min", "m", "kg", "l"];
const GR = (s, u) => ({ e: [s], choice: { q: "", opts: ALLE, ok: ALLE.indexOf(u) }, small: true, lab: s });
const UEB = `<table class="tabw"><tr><th>Größe</th><th>Das muss ich wissen</th></tr><tr><td>Geld</td><td>1 € = 100 ct</td></tr><tr><td>Zeit</td><td>1 h = 60 min</td></tr><tr><td>Länge</td><td>1 m = 100 cm<br>1 km = 1000 m</td></tr><tr><td>Gewicht</td><td>1 kg = 1000 g</td></tr><tr><td>Rauminhalt</td><td>1 l = 1000 ml</td></tr></table>`;

const PAGES = [
 /* S. 2 */
 { t: "Liter und Milliliter",
   tip: { l: ["l: viel (Flasche Wasser)", "ml: wenig (Löffel)"], eq: "1 l = 1000 ml" },
   tasks: [
    { lv: 1, txt: "l oder ml? Tippe an.", cols: 2, items: [["ein Eimer Wasser: 10 …", "l"], ["ein Teelöffel: 5 …", "ml"], ["eine Badewanne: 150 …", "l"], ["ein Glas Saft: 200 …", "ml"], ["eine Gießkanne: 5 …", "l"], ["ein Becher Joghurt: 150 …", "ml"], ["ein Aquarium: 60 …", "l"], ["eine Tasse Tee: 250 …", "ml"]].map(([s, u]) => LML(s, u)) },
    { lv: 2, txt: "Was passt genau in einen Liter? Tippe an.", cols: 1, items: [{ bw: BW(["4 Gläser mit je 250 ml", "2 Becher mit je 500 ml", "3 Tassen mit je 500 ml", "10 Becher mit je 100 ml"].map(s => ({ html: `<b>${s}</b>` })), [0, 1, 3]), lab: "Ein Liter" }] },
    { lv: 2, txt: "Ordne. Beginne mit der kleinsten Menge.", cols: 1, items: [{ ord: ORD(["200 ml", "750 ml", "1 l", "5 l"], 0, 4), lab: "Ordnen" }] },
   ] },
 /* S. 3 */
 { t: "Messbecher ablesen",
   tip: { l: ["Am Messbecher lese ich ab,", "wie hoch das Wasser steht."], eq: BECHER(500) + "<br>500 ml" },
   tasks: [
    { lv: 1, txt: "Wie viel ml sind es?", cols: 4, items: [500, 250, 1000, 750].map(v => LIES(v)) },
    { lv: 2, txt: "", cols: 4, items: [200, 400, 100, 300].map(v => LIES(v, 500, 100)) },
    { lv: 2, txt: "", cols: 4, items: [750, 250, 500, 1000].map(v => LIES(v)) },
   ], more: "lies" },
 /* S. 4 */
 { t: "Messbecher füllen",
   tip: { l: ["Ich suche den richtigen Strich.", "Bis dahin steht das Wasser."] },
   tasks: [
    { lv: 1, txt: "Welcher Becher ist richtig gefüllt? Tippe an.", cols: 1, items: [[250, [500, 250, 750]], [750, [750, 1000, 500]], [500, [250, 1000, 500]]].map(([m, l]) => FUELL(m, l)) },
    { lv: 2, txt: "", cols: 1, items: [[100, [200, 100, 300]], [300, [300, 400, 500]], [400, [100, 500, 400]]].map(([m, l]) => FUELL(m, l, 500, 100)) },
   ] },
 /* S. 5 */
 { t: "Umwandeln",
   tip: { l: ["1 l = 1000 ml · ½ l = 500 ml", "¼ l = 250 ml"] },
   tasks: [
    { lv: 1, txt: "Ergänze.", cols: 3, items: [["1 l", 1000], ["2 l", 2000], ["3 l", 3000], ["5 l", 5000], ["½ l", 500], ["¼ l", 250]].map(([s, v]) => ({ e: [`${s} = [${v}] ml`] })) },
    { lv: 1, txt: "Wie viele ml sind es?", cols: 1, items: [[1, 500], [2, 250], [3, 750], [1, 100]].map(([g, r]) => AUF(g, r)) },
    { lv: 2, txt: "Ergänze bis 1 l.", cols: 2, items: [500, 750, 250, 800, 900, 600].map(BIS1) },
    { lv: 2, txt: "Wie viele ml sind es?", cols: 3, items: [["3 l", 3000], ["¾ l", 750], ["1 ½ l", 1500], ["6 l", 6000], ["2 ½ l", 2500], ["10 l", 10000]].map(([s, v]) => ({ e: [`${s} = [${v}] ml`] })) },
   ], more: "um" },
 /* S. 6 */
 { t: "Liter mit Komma",
   tip: { l: ["Nach dem Komma stehen drei Stellen."], eq: "1 l 250 ml = 1,250 l" },
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", tables: [{ head: ["1 l", "100 ml", "10 ml", "1 ml", ""], ex: [], rows: [1500, 2750, 500, 3005].map(STT) }] },
    { lv: 1, txt: "Wie viele ml sind es?", cols: 3, items: [1250, 2500, 750, 4000, 1100, 330].map(K2M) },
    { lv: 2, txt: "Schreibe mit Komma.", cols: 2, items: [[2, 500], [1, 250], [4, 750], [3, 300], [5, 50], [1, 5], [6, 600], [0, 900], [2, 20]].map(([g, r]) => KOMG(g, r)) },
   ], more: "kom" },
 /* S. 7 */
 { t: "Gläser füllen",
   tip: { l: ["1 l = 1000 ml", "1000 ml : 250 ml = 4. Ich kann 4 Gläser füllen."] },
   tasks: [
    { lv: 1, txt: "Wie viele Gläser kannst du füllen?", cols: 2, items: [[1000, "1 l", 250], [1000, "1 l", 200], [2000, "2 l", 500], [1000, "1 l", 100], [500, "½ l", 250], [3000, "3 l", 500]].map(([l, t, g]) => GLAS(l, t, g)) },
    { lv: 2, txt: "Wie viel ist es zusammen?", cols: 2, items: [[4, 250], [3, 200], [2, 750], [5, 100]].map(([k, g]) => ({ e: [`${k} · ${g} ml = [${k * g}] ml`] })) },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [FLA("Ein Eimer fasst 10 l. Paul füllt ihn mit einer 2-l-Kanne.", "Wie oft muss Paul die Kanne füllen?", ["10 l : 2 l = [5]"], "Er muss die Kanne [5]-mal füllen.")] },
   ], more: "glas" },
 /* S. 8 */
 { t: "Sachaufgaben mit Litern",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("In einer Kanne ist 1 l Tee. Mira gießt 2 Tassen mit je 250 ml ein.", "Wie viel Tee ist noch in der Kanne?", ["2 · 250 ml = [500] ml", "[1000] ml − [500] ml = [500] ml"], "Es sind noch [500] ml Tee in der Kanne.", "erst die Tassen, dann abziehen"),
      FLA("Eine Flasche Saft hat 1 l. Die Kinder füllen Becher mit 200 ml.", "Wie viele Becher können sie füllen?", ["[1000] ml : 200 ml = [5]"], "Sie können [5] Becher füllen.", "in ml rechnen")] },
    { lv: 2, txt: "", cols: 1, items: [
      FLA("Tom trinkt am Tag 1 l 500 ml Wasser.", "Wie viele Liter trinkt er in 2 Tagen?", ["[1500] ml + [1500] ml = [3000] ml"], "Er trinkt [3] l.", "in ml rechnen"),
      FLA("Für eine Bowle braucht Oma 1 l Apfelsaft, ½ l Orangensaft und 500 ml Wasser.", "Wie viel Bowle ist es?", ["[1000] ml + [500] ml + 500 ml", "= [2000] ml"], "Es sind [2] l Bowle.", "alles in ml")] },
   ] },
 /* S. 9 */
 { t: "Größen im Überblick",
   tip: { l: ["Das muss ich wissen."], eq: UEB },
   tasks: [
    { lv: 1, txt: "Wandle um.", cols: 3, items: [["2 €", 200, "ct"], ["2 h", 120, "min"], ["3 m", 300, "cm"], ["2 kg", 2000, "g"], ["4 l", 4000, "ml"], ["1 km", 1000, "m"]].map(([s, v, u]) => ({ e: [`${s} = [${v}] ${u}`] })) },
    { lv: 1, txt: "Welche Einheit passt?", cols: 1, items: [["Preis eines Eises: 2 …", "€"], ["Länge eines Busses: 12 …", "m"], ["Dauer einer Pause: 20 …", "min"], ["Gewicht eines Kindes: 30 …", "kg"], ["Inhalt eines Eimers: 10 …", "l"]].map(([s, u]) => GR(s, u)) },
    { lv: 2, txt: "Was kann nicht stimmen? Tippe an.", cols: 1, items: [{ bw: BW(["Ein Glas enthält 5 l.", "Ein Kind wiegt 30 kg.", "Ein Tisch ist 75 cm hoch.", "Ein Eis kostet 100 €."].map(s => ({ html: `<b>${s}</b>` })), [0, 3]), lab: "Kann nicht stimmen" }] },
   ] },
 /* S. 10 */
 { t: "Sachaufgaben mit Größen",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FLA("Die Klasse fährt um 8.00 Uhr zum Zoo. Sie kommt um 12.30 Uhr zurück.", "Wie lange ist sie unterwegs?", ["8.00 → 12.00: [4] h", "12.00 → 12.30: [30] min"], "Sie ist [4] h [30] min unterwegs.", "erst volle Stunden"),
      FLA("Ein Eis kostet 1,50 €. 4 Kinder kaufen ein Eis.", "Wie viel kosten die Eis zusammen?", ["4 · [150] ct = [600] ct = [6] €"], "Sie kosten [6] €.", "in Cent rechnen")] },
    { lv: 2, txt: "", cols: 1, items: [
      FLA("Ein Elefantenbaby wiegt 100 kg. Nach einem Jahr wiegt es 350 kg.", "Wie viel hat es zugenommen?", ["350 kg − 100 kg = [250] kg"], "Es hat [250] kg zugenommen."),
      FLA("Ein Weg im Zoo ist 800 m lang. Die Kinder gehen ihn zweimal.", "Wie weit gehen sie?", ["2 · 800 m = [1600] m"], "Sie gehen [1600] m.")] },
   ] },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viel ml?", cols: 2, items: [LIES(500), LIES(750)] },
    { lv: 1, txt: "Wandle um.", cols: 3, items: [{ e: ["2 l = [2000] ml"] }, { e: ["½ l = [500] ml"] }, { e: ["1 l 250 ml = [1250] ml"] }] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [FLA("Eine Flasche hat 1 l. Lea füllt Gläser mit 250 ml.", "Wie viele Gläser kann sie füllen?", ["[1000] ml : 250 ml = [4]"], "Sie kann [4] Gläser füllen.")] },
    { lv: 2, txt: "Wandle um.", cols: 3, items: [{ e: ["3 € = [300] ct"] }, { e: ["1 h = [60] min"] }, { e: ["1 kg = [1000] g"] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne Liter und Milliliter.", "Ich lese Messbecher ab.", "Ich rechne mit Größen."] },
   ] },
];

const MORE = {
  lies: { cols: 4, n: 4, gen: () => Math.random() < .5 ? LIES(rnd(1, 4) * 250) : LIES(rnd(1, 5) * 100, 500, 100) },
  um: { cols: 2, n: 2, gen: () => Math.random() < .5 ? AUF(rnd(1, 5), rnd(1, 9) * 100) : BIS1(rnd(1, 19) * 50) },
  kom: { cols: 2, n: 2, gen: () => Math.random() < .5 ? KOMG(rnd(1, 9), pick([rnd(1, 9) * 10, rnd(1, 9) * 100])) : K2M(rnd(1, 9) * 1000 + rnd(1, 19) * 50) },
  glas: { cols: 2, n: 2, gen: () => { const g = pick([100, 200, 250, 500]), l = pick([1, 2, 3]) * 1000; return GLAS(l, `${l / 1000} l`, g); } },
};
