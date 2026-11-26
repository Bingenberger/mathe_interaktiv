/* Heft 46 F · Meter (Förderheft Größen, lila Eule)
   Quelle: Mathe2_Heft46F_Meter.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft46f", nr: "46 F", version: 1,
  title: "Meter",
  sub: "1 m = 100 cm, Körpermaße, cm oder m, Längen vergleichen und ordnen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Ist es länger als mein Arm? Dann eher Meter.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die bei Größen viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Ein Meterstab sollte herumgegeben werden."],
    ["Aufbau", "Meterstab kennen → kürzer/länger als 1 m (erst Bilder im Kopf, dann am Meterstab) → Körpermaße → passendes Körpermaß wählen → cm oder m → vergleichen und ordnen mit kleinen Zahlen."],
    ["Typische Hürden", "Die Zahl allein entscheidet für das Kind (8 m < 10 cm?): In diesem Heft haben verglichene Längen immer dieselbe Einheit. · Körpermaße sind unterschiedlich groß: Das ist gewollt und soll besprochen werden."],
    ["Interaktive Umsetzung", "Messaufgaben mit dem Meterstab oder dem Körper sind offen: Jedes eingetragene Ergebnis wird angenommen; die Ergebnisse sollten in der Klasse verglichen werden."],
  ],
};
const METERSTAB = (() => { let s = '<svg viewBox="0 0 410 34" width="100%" style="max-width:410px">'; for (let i = 0; i < 10; i++) s += `<rect x="${5 + i * 40}" y="4" width="40" height="22" fill="${i % 2 ? "#f2c94c" : "#fbf3d5"}" stroke="#555"/><text x="${5 + (i + 1) * 40 - 3}" y="21" text-anchor="end" font-size="9">${(i + 1) * 10}</text>`; return s + "</svg>"; })();
const KL = (d, kurz) => ({ e: [d], choice: { q: "", opts: ["kürzer als 1 m", "länger als 1 m"], ok: kurz ? 0 : 1, hint: "Stell dir den Meterstab daneben vor." }, small: true, lab: d });
const KM = (d, ok) => ({ e: [d], choice: { q: "", opts: ["👣 Schritt", "🖐️ Fingerspanne", "👍 Daumenbreite"], ok, hint: "Lange Dinge: Schritte. Mittlere: Fingerspanne. Kleine: Daumenbreite." }, small: true, lab: d });
const CMM = (d, m) => ({ e: [d], choice: { q: "", opts: ["cm", "m"], ok: m ? 1 : 0 }, small: true, lab: d });
const OFFEN = (d, einh) => ({ e: [`${d}: [~gt0] ${einh}`], small: true, lab: d });
const CMP = (a, b, u) => ({ e: [`${a} ${u} [${a < b ? "<" : a > b ? ">" : "="}] ${b} ${u}`] });
const ORD = (l, u, auf = true) => { const s = [...l].sort((a, b) => auf ? a - b : b - a); return { e: [l.map(x => `${x} ${u}`).join(", "), s.map(x => `[${x}] ${u}`).join(auf ? " < " : " > ")], small: true, lab: `Ordnen ${l.join(",")}` }; };

const PAGES = [
 /* S. 2 */
 { t: "Längen – Messen in Metern", foot: "Einen Meterstab herumgeben. Gegenstände im Raum daneben halten.",
   tip: { l: ["Der Meterstab ist 1 m lang."], eq: METERSTAB, r: ["Er hat 100 Zentimeter."] },
   merk: "1 m = 100 cm",
   tasks: [
    { lv: 1, txt: "Kürzer oder länger als 1 m? Tippe an.", cols: 2, items: [["ein Bus", 0], ["ein Stift", 1], ["eine Tür", 0], ["ein Löffel", 1], ["ein Zug", 0], ["ein Buch", 1]].map(([d, k]) => KL(d, k)) },
    { lv: 1, txt: "Schau dir den Meterstab an. Ergänze.", cols: 1, items: [{ html: METERSTAB, e: ["Der Meterstab hat [10] Teile. Jedes Teil ist [10] cm lang."] }] },
    { lv: 3, txt: "Suche im Klassenraum: Was ist kürzer, was ist länger als 1 m? Erzähle.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ], more: "meter" },
 /* S. 3 */
 { t: "Längen – Messen mit Körpermaßen", foot: "Offene Aufgaben: Ergebnisse vergleichen.",
   tip: { l: ["Wir messen mit unserem Körper."], eq: "<span style='font-size:30px'>👣 🖐️ 👍</span><br><small>Schritt · Fingerspanne · Daumenbreite</small>" },
   tasks: [
    { lv: 1, mat: true, txt: "Halte den Meterstab an. Tippe an.", cols: 2, items: ["dein Tisch", "die Tafel", "dein Stuhl", "die Tür"].map(d => ({ e: [d], choice: { q: "", opts: ["kürzer als 1 m", "länger als 1 m"], ok: 0, any: true }, small: true, lab: d })) },
    { lv: 1, txt: "Messt mit Schritten.", cols: 1, items: [OFFEN("Breite des Klassenzimmers", "Schritte"), OFFEN("Länge des Flurs", "Schritte")] },
    { lv: 1, txt: "Messt mit der Fingerspanne.", cols: 1, items: [OFFEN("Breite des Tisches", "Spannen"), OFFEN("Länge des Lineals", "Spannen")] },
   ], more: "koerper" },
 /* S. 4 */
 { t: "Längen – Messen mit Körpermaßen", foot: "Andere Antworten sind möglich, wenn das Kind sie gut begründet.",
   merk: "Lange Dinge: Schritte. Mittlere Dinge: Fingerspanne. Kleine Dinge: Daumenbreite.",
   tasks: [
    { lv: 1, txt: "Welches Körpermaß passt? Tippe an.", cols: 1, items: [["Länge der Turnhalle", 0], ["Länge eines Radiergummis", 2], ["Breite eines Tisches", 1], ["Länge des Flurs", 0], ["Breite eines Anspitzers", 2]].map(([d, o]) => KM(d, o)) },
    { lv: 1, txt: "Messt mit der Daumenbreite.", cols: 1, items: ["Länge eines Radiergummis", "Breite eines Heftes", "Länge eines Stifts"].map(d => OFFEN(d, "Daumen")) },
    { lv: 2, txt: "Welches Körpermaß passt? Tippe an.", cols: 1, items: [["Länge des Schulhofs", 0], ["Länge eines Anspitzers", 2], ["Breite eines Heftes", 1]].map(([d, o]) => KM(d, o)) },
   ], more: "koerper" },
 /* S. 5 */
 { t: "Längen – Schätzen und messen", foot: "Zum Vergleich: Ist es länger als mein Arm? Dann eher m.",
   tip: { l: ["Kleine Dinge misst man in cm.", "Lange Dinge misst man in m."] , eq: "<span style='font-size:30px'>✏️ cm · 🏠 m</span>" },
   tasks: [
    { lv: 1, txt: "In cm oder in m messen? Tippe an.", cols: 3, items: [["Radiergummi", 0], ["Haus", 1], ["Heft", 0], ["Straße", 1], ["Stift", 0], ["Baum", 1]].map(([d, m]) => CMM(d, m)) },
    { lv: 2, txt: "Kann das stimmen? Tippe an.", cols: 1, items: [["Ein Haus ist 10 m hoch.", 1], ["Ein Stift ist 1 m lang.", 0], ["Ein Heft ist 30 cm lang.", 1], ["Ein Hund ist 2 cm lang.", 0]].map(([d, j]) => ({ e: [d], choice: { q: "", opts: ["ja", "nein"], ok: j ? 0 : 1 }, small: true, lab: d })) },
    { lv: 2, txt: "cm oder m? Tippe an.", cols: 1, items: [["Ein Bett ist 2 … lang.", 1], ["Ein Radiergummi ist 3 … lang.", 0], ["Ein Bus ist 12 … lang.", 1]].map(([d, m]) => CMM(d, m)) },
   ], more: "einheit" },
 /* S. 6 */
 { t: "Längen vergleichen und ordnen", foot: "Nur kleine Zahlen und dieselbe Einheit.",
   tasks: [
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [[3, 7], [9, 5], [6, 6], [12, 21], [40, 30], [8, 80]].map(([a, b]) => CMP(a, b, "cm")) },
    { lv: 1, txt: "Ordne. Fange mit der kürzesten Länge an.", cols: 2, items: [ORD([5, 2, 8], "cm"), ORD([10, 4, 7], "cm"), ORD([30, 10, 20], "cm"), ORD([9, 1, 5], "m")] },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [[4, 9], [12, 12], [30, 3], [7, 6], [50, 60], [25, 52]].map(([a, b]) => CMP(a, b, "m")) },
    { lv: 2, txt: "Ordne. Fange mit der kürzesten Länge an.", cols: 2, items: [ORD([6, 3, 9], "cm"), ORD([20, 50, 10], "m")] },
    { lv: 2, txt: "Ordne. Fange mit der längsten Länge an.", cols: 2, items: [ORD([4, 8, 1], "cm", false), ORD([30, 70, 50], "cm", false)] },
    { lv: 3, txt: "Wie viel länger?", cols: 1, items: [{ e: ["9 cm ist [3] cm länger als 6 cm."] }, { e: ["50 m ist [20] m länger als 30 m."] }] },
   ], more: "vgl" },
 /* S. 7 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Kürzer oder länger als 1 m?", cols: 2, items: [KL("ein Teller", 1), KL("ein Schiff", 0)] },
    { lv: 1, txt: "In cm oder in m messen?", cols: 2, items: [CMM("Schere", 0), CMM("Brücke", 1)] },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [[7, 4], [20, 20], [15, 50]].map(([a, b]) => CMP(a, b, "cm")) },
    { lv: 1, txt: "Ordne. Fange mit der kürzesten Länge an.", cols: 1, items: [ORD([8, 2, 5], "cm")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich weiß: 1 m = 100 cm.", "Ich messe mit meinem Körper.", "Ich weiß, ob cm oder m passt.", "Ich vergleiche Längen."] },
   ] },
];

const DINGE = [["ein Auto", 0], ["ein Radiergummi", 1], ["ein Baum", 0], ["eine Gabel", 1], ["ein Haus", 0], ["ein Heft", 1], ["eine Straße", 0], ["eine Tasse", 1]];
const MORE = {
  meter: { cols: 2, n: 2, gen: () => { const [d, k] = pick(DINGE); return KL(d, k); } },
  koerper: { cols: 1, n: 2, gen: () => pick([KM("Länge des Sportplatzes", 0), KM("Breite eines Buches", 1), KM("Länge eines Radiergummis", 2), KM("Länge der Tafel", 1), KM("Breite eines Stifts", 2)]) },
  einheit: { cols: 3, n: 3, gen: () => { const [d, k] = pick(DINGE); return CMM(d[0].toUpperCase() + d.slice(1), !k); } },
  vgl: { cols: 2, n: 2, gen: () => ORD([rnd(1, 9), rnd(10, 19), rnd(20, 30)].sort(() => Math.random() - .5), pick(["cm", "m"])) },
};
