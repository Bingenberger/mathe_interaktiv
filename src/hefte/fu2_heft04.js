/* Fuchsheft 4 (Klasse 2, Forderheft) · Mal-Forscher
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft4_Mal-Forscher.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft04", nr: "4", klasse: 2, fuchs: "2", version: 1,
  title: "Mal-Forscher",
  sub: "Punktfelder, Nachbaraufgaben und Muster im Einmaleins",
  tool: ["pf", "zf", "teil"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Im Mittelpunkt stehen Beziehungen zwischen Malaufgaben statt des Auswendiglernens. Das Punktfeld ist das zentrale Darstellungsmittel für Begründungen (Distributivgesetz, Konstanz des Produkts). Zahlenraum bis 100."],
    ["Schwerpunkte", "Operationsverständnis Multiplikation/Division: Punktfelder deuten, zerlegen, tauschen, verdoppeln/halbieren · Muster: Endziffern, Quadratzahlen · Argumentieren am Punktfeld · Probleme lösen: Rückwärtsrechnen, systematisches Probieren."],
    ["S. 2–5", "Distributivgesetz am Punktfeld; Zerlegungen im Plenum sammeln. Nur einmal in der 1·1-Tafel: 1, 25, 49, 64, 81, 100. Typischer Fehler: 7 · 10 − 2 statt − 2 · 7. Endziffern: 2er/8er (Fünfeck), 4er/6er (Stern) gegenläufig; 5er nur 5 und 0."],
    ["S. 6–9", "Rückwärtsrechnen, gemeinsame Vielfache, Tabelle (Hühner/Kaninchen: Tausch ändert Beine um 2). Verteilen ohne Rest = Teiler; 36 hat die meisten Möglichkeiten. Konstanz des Produkts. Quadratzahlen: (n−k)(n+k) = n² − k²."],
    ["Interaktive Umsetzung", "Punktfelder werden gezeigt; Kinder schreiben die Malaufgaben. Bei mehreren Lösungen ist eine Reihenfolge vorgegeben. Eigene Punktfelder ins Karo und Spinnennetze für andere Kinder bleiben auf Papier. Begründungen ins freie Feld, danach mit der Fuchs-Erklärung vergleichen (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
/** Punktfeld als Bild: r Reihen, c Spalten; o.h / o.v Trennlinie nach Reihe/Spalte; o.cover = [r0, c0, rh, cw] Tuch */
const PFELD = (r, c, o = {}) => { const d = 13, W = c * d + 8, H = r * d + 8; let s = `<svg viewBox="0 0 ${W} ${H}" width="${Math.min(W * 1.6, 300)}">`;
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) s += `<circle cx="${10 + j * d}" cy="${10 + i * d}" r="4.6" fill="#2e6b6b"/>`;
  if (o.h) s += `<line x1="2" x2="${W - 2}" y1="${3.5 + o.h * d}" y2="${3.5 + o.h * d}" stroke="#d0312d" stroke-width="1.6" stroke-dasharray="4 2"/>`;
  if (o.v) s += `<line y1="2" y2="${H - 2}" x1="${3.5 + o.v * d}" x2="${3.5 + o.v * d}" stroke="#d0312d" stroke-width="1.6" stroke-dasharray="4 2"/>`;
  if (o.cover) { const [a, b, rh, cw] = o.cover; s += `<rect x="${3 + b * d}" y="${3 + a * d}" width="${cw * d}" height="${rh * d}" rx="4" fill="#d9c4ab" stroke="#8a6d4d"/>`; }
  return s + "</svg>"; };
const KREIS = (seq, col = "#d0312d") => { const P = k => [60 + 46 * Math.sin(k * Math.PI / 5), 60 - 46 * Math.cos(k * Math.PI / 5)];
  let s = '<svg viewBox="0 0 120 120" width="130"><circle cx="60" cy="60" r="46" fill="none" stroke="#999"/>';
  for (let k = 0; k < 10; k++) { const [x, y] = P(k); s += `<circle cx="${x}" cy="${y}" r="2.4"/><text x="${60 + 56 * Math.sin(k * Math.PI / 5)}" y="${64 - 56 * Math.cos(k * Math.PI / 5)}" font-size="10" text-anchor="middle">${k}</text>`; }
  s += `<polygon points="${seq.map(k => P(k).join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="1.8"/>`; return s + "</svg>"; };
const MALEN = (a, b) => ({ e: [`${a} · ${b} = [${a * b}]`] });
const GLEICH = (t, ok) => ({ e: [t], choice: { q: "", opts: ["gleich", "nicht gleich"], ok: ok ? 0 : 1 }, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Punktfelder",
   tasks: [
    { lv: 2, txt: "Wie viele Punkte sind es? Die Linie hilft dir. Schreibe die Malaufgaben.", cols: 2, items: [
      { html: PFELD(6, 7, { h: 5 }), e: ["[5] · [7] + [1] · [7] = [42]", "also 6 · 7 = [42]"], small: true, lab: "6 · 7 zerlegt" },
      { html: PFELD(7, 8, { v: 5 }), e: ["[7] · [5] + [7] · [3] = [56]", "also 7 · 8 = [56]"], small: true, lab: "7 · 8 zerlegt" }] },
    { lv: 2, txt: "Ein Tuch liegt auf dem Punktfeld. Wie viele Punkte sind es insgesamt? Wie viele liegen unter dem Tuch?", cols: 1, items: [FT("Schau an den Rändern, wie viele Reihen und Spalten es gibt."), { html: PFELD(6, 8, { cover: [1, 3, 4, 5] }), e: ["insgesamt: [6] · [8] = [48]", "unter dem Tuch: [4] · [5] = [20]"], small: true, lab: "Tuch" }] },
    { lv: 3, txt: "Zerlege 7 · 6 auf verschiedene Arten.", cols: 1, items: [{ html: PFELD(7, 6), e: ["5 · 6 + 2 · 6 = [30] + [12] = [42]", "7 · 5 + 7 · 1 = [35] + [7] = [42]", "10 · 6 − 3 · 6 = [60] − [18] = [42]"], small: true, lab: "7 · 6 zerlegen" }, N("Auch 3 · 6 + 4 · 6 = 18 + 24 geht. Am Punktfeld: eine Linie ziehen und beide Teile zählen.", "Findest du noch eine Zerlegung?")] },
    { lv: 3, txt: "Welches Punktfeld passt? Tippe an.", cols: 2, items: [{ e: ["8 · 4 = 5 · 4 + 3 · 4"], choice: { q: "", opts: ["8 Reihen, Linie nach 5 Reihen", "8 Reihen, Linie nach 4 Reihen"], ok: 0 }, small: true, lab: "8 · 4" }, { e: ["9 · 6 = 10 · 6 − 1 · 6"], choice: { q: "", opts: ["10 Reihen, 1 Reihe weg", "9 Reihen, 1 Spalte weg"], ok: 0 }, small: true, lab: "9 · 6" }] },
   ], more: "mal" },
 /* S. 3 */
 { t: "Gleiche Ergebnisse",
   tasks: [
    { lv: 2, txt: "Finde alle Malaufgaben mit diesem Ergebnis (Zahlen höchstens 10). Beginne mit der kleinsten ersten Zahl.", cols: 1, items: [
      { e: ["24: [3] · [8]   [4] · [6]   [6] · [4]   [8] · [3]"], small: true, lab: "24" },
      { e: ["12: [2] · [6]   [3] · [4]   [4] · [3]   [6] · [2]"], small: true, lab: "12" },
      { e: ["36: [4] · [9]   [6] · [6]   [9] · [4]"], small: true, lab: "36" }] },
    { lv: 2, txt: "Lege 18 Plättchen zu Rechtecken. Schreibe die Malaufgaben dazu (gedrehte Rechtecke nicht doppelt).", cols: 1, items: [{ e: ["1 · [18]   2 · [9]   3 · [6]"], small: true }] },
    { lv: 3, txt: "Einige Zahlen kommen in der Einmaleins-Tafel nur ein einziges Mal vor, zum Beispiel 49 = 7 · 7. Finde alle (von klein nach groß).", cols: 1, items: [FT("Schau dir die Aufgaben 1 · 1, 2 · 2, 3 · 3 … an. Achtung: 4 = 2 · 2, aber auch 1 · 4!"), { e: [LIST([1, 25, 49, 64, 81, 100])], lab: "nur einmal" }, N("Es sind Malaufgaben mit zwei gleichen Zahlen. Die Tauschaufgabe ist dieselbe, und eine andere Zerlegung gibt es nicht.", "Warum gibt es nur eine Aufgabe?")] },
    { lv: 3, txt: "Lina: „Je größer eine Zahl ist, desto mehr Malaufgaben gibt es zu ihr.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja", "Nein"], ok: 1 }, e: ["Gegenbeispiel: 24 hat [4] Malaufgaben, 25 nur [1]."], small: true, lab: "Lina" }] },
   ], more: "mal" },
 /* S. 4 */
 { t: "Nachbaraufgaben",
   tasks: [
    { lv: 2, txt: "Du weißt: 5 · 8 = 40. Rechne damit die Nachbaraufgaben.", cols: 3, items: [[6, 8], [4, 8], [5, 9], [5, 7], [10, 8]].map(([a, b]) => MALEN(a, b)) },
    { lv: 2, txt: "Rechne mit einer leichten Aufgabe (mal 1, 2, 5 oder 10).", cols: 2, items: [{ e: ["9 · 7 = [10] · 7 − [7] = [63]"] }, { e: ["6 · 7 = [5] · 7 + [7] = [42]"] }, { e: ["4 · 9 = [5] · 9 − [9] = [36]"] }, { e: ["9 · 9 = [10] · 9 − [9] = [81]"] }].map(x => ({ ...x, small: true })) },
    { lv: 3, txt: "Finde zwei verschiedene Wege, um 8 · 6 auszurechnen. Erkläre einem anderen Kind, welcher Weg dir besser gefällt.", cols: 1, items: [{ e: ["10 · 6 − 2 · 6 = [60] − [12] = [48]", "5 · 6 + 3 · 6 = [30] + [18] = [48]"], small: true, lab: "8 · 6" }, N("Man kann auch 4 · 6 = 24 verdoppeln: 48.", "Welcher Weg gefällt dir besser? Warum?")] },
    { lv: 3, txt: "Mia: „7 · 8 ist 7 · 10 − 2. Also 68.“", cols: 1, items: [{ html: PFELD(7, 10, { v: 8 }), choice: { q: "Was hat Mia falsch gemacht?", opts: ["Sie muss 2 Spalten mit je 7 Punkten wegnehmen, nicht 2 Punkte.", "Sie muss 7 · 10 + 2 rechnen.", "Mia hat recht."], ok: 0 }, e: ["richtig: 70 − [14] = [56]"], small: true, lab: "Mia" }] },
    { lv: 3, txt: "Du weißt: 6 · 6 = 36. Rechne die Nachbaraufgaben.", cols: 2, items: [[5, 6], [7, 6], [6, 5], [6, 7]].map(([a, b]) => MALEN(a, b)) },
   ], more: "nach" },
 /* S. 5 */
 { t: "Muster der Endziffern",
   tip: { l: ["Die Endziffer ist die Einerziffer einer Zahl.", "Bei 4, 8, 12, 16 … sind die Endziffern 4, 8, 2, 6 …"] },
   tasks: [
    { lv: 2, txt: "Schreibe die 4er-Reihe auf. Im Kreis sind die Endziffern der Reihe nach verbunden.", cols: 1, items: [{ html: KREIS([4, 8, 2, 6, 0]), e: [LIST([4, 8, 12, 16, 20]), LIST([24, 28, 32, 36, 40])], small: true, lab: "4er-Reihe" }] },
    { lv: 2, txt: "Mache dasselbe mit der 6er-Reihe. Vergleiche mit der 4er-Reihe.", cols: 1, items: [{ html: KREIS([6, 2, 8, 4, 0], "#3f72af"), e: [LIST([6, 12, 18, 24, 30]), LIST([36, 42, 48, 54, 60])], choice: { q: "Die Figur ist", opts: ["derselbe Stern, nur andersherum gezeichnet", "ein Fünfeck", "eine gerade Linie"], ok: 0 }, small: true, lab: "6er-Reihe" }] },
    { lv: 3, txt: "Die 2er-Reihe ergibt ein Fünfeck. Welche Reihe ergibt dieselbe Figur? Vermute erst, dann prüfe.", cols: 1, items: [{ html: KREIS([2, 4, 6, 8, 0], "#3f9a5a"), choice: { q: "", opts: ["die 4er-Reihe", "die 6er-Reihe", "die 8er-Reihe"], ok: 2 }, e: ["Endziffern der 8er-Reihe: [8], [6], [4], [2], [0]"], small: true, lab: "Fünfeck" }] },
    { lv: 3, txt: "Bei welcher Reihe gibt es nur zwei verschiedene Endziffern?", cols: 1, items: [{ choice: { q: "", opts: ["2er-Reihe", "5er-Reihe", "9er-Reihe"], ok: 1 }, e: ["Die Endziffern sind abwechselnd [5] und [0]."], small: true, lab: "zwei Endziffern" }, N("5, 10, 15, 20 … Die 10er-Reihe hat sogar nur die 0.", "Begründe …")] },
   ], more: "reihe" },
 /* S. 6 */
 { t: "Mal-Rätsel",
   tasks: [
    { lv: 2, txt: "Ich denke mir eine Zahl. Welche ist es?", cols: 3, items: [FT("Rechne rückwärts: Was war vor dem Plus? Was war vor dem Mal?"), ...[["Ich rechne sie mal 3 und dann plus 4. Ich erhalte 25.", 7], ["Ich rechne sie mal 5 und dann minus 6. Ich erhalte 34.", 8], ["Ich verdopple sie und rechne plus 10. Ich erhalte 30.", 10]].map(([t, n]) => ({ html: `<div class="sbox">${t}</div>`, e: [`[${n}]`], lab: t }))] },
    { lv: 3, txt: "Wer bin ich? Finde alle Lösungen (von klein nach groß).", cols: 2, items: [{ html: '<div class="sbox">Ich stehe in der 4er-Reihe und in der 6er-Reihe. Ich bin kleiner als 30.</div>', e: ["[12] [24]"], lab: "4er und 6er" }, { html: '<div class="sbox">Ich stehe in der 3er-Reihe und in der 5er-Reihe (bis 50).</div>', e: ["[15] [30] [45]"], lab: "3er und 5er" }] },
    { lv: 3, txt: "Auf dem Hof sind Hühner und Kaninchen. Es sind 10 Tiere mit zusammen 28 Beinen.", tables: [{ head: ["Hühner", "Kaninchen", "Beine"], ex: [], rows: [["10", "0", "[20]"], ["9", "1", "[22]"], ["8", "2", "[24]"], ["7", "3", "[26]"], ["[6]", "[4]", "28"]] }] },
    { lv: 3, txt: "", cols: 1, items: [FT("Was passiert mit den Beinen, wenn ein Huhn gegen ein Kaninchen getauscht wird?"), { e: ["Es sind [6] Hühner und [4] Kaninchen."], small: true }] },
    { lv: 3, txt: "Auf dem Parkplatz stehen Autos und Motorräder: 7 Fahrzeuge mit 22 Rädern.", cols: 1, items: [{ e: ["[4] Autos und [3] Motorräder", "Probe: 4 · 4 + 3 · 2 = [22]"], small: true }] },
   ], more: "raetsel" },
 /* S. 7 */
 { t: "Verteilen",
   tasks: [
    { lv: 2, txt: "24 Murmeln sollen gerecht verteilt werden. Es soll nichts übrig bleiben.", tables: [{ head: ["Kinder", "2", "3", "4", "6", "8", "12", "24"], ex: [], rows: [["Murmeln für jedes Kind", "[12]", "[8]", "[6]", "[4]", "[3]", "[2]", "[1]"]] }] },
    { lv: 2, txt: "30 Kinder sollen gleich große Gruppen bilden. Welche Gruppengrößen sind möglich? (mehr als 1 Kind, weniger als 30; von klein nach groß)", cols: 1, items: [{ e: [LIST([2, 3, 5, 6, 10, 15])] }] },
    { lv: 3, txt: "Welche Zahl kann man auf die meisten Arten gerecht verteilen (an 2 oder mehr Kinder)? Vergleiche 24, 30 und 36.", cols: 1, items: [{ e: ["24: [7] Arten   30: [7] Arten   36: [8] Arten"], choice: { q: "Am meisten Arten hat", opts: ["24", "30", "36"], ok: 2 }, small: true }] },
    { lv: 3, txt: "25 Bonbons werden an 4 Kinder verteilt.", cols: 1, items: [{ e: ["Jedes Kind bekommt [6], es bleibt [1] übrig.", "Damit nichts übrig bleibt, lege ich [3] dazu."], small: true }, N("Oder 1 Bonbon wegnehmen: 24 geht auf. Oder 7 dazulegen: 32 = 4 · 8.", "Gibt es noch eine andere Lösung?")] },
    { lv: 3, txt: "Ich bin eine Zahl zwischen 10 und 20. Mich kann man nicht gerecht an 2, 3, 4 … Kinder verteilen, nur an 1 Kind oder an so viele Kinder, wie ich groß bin. Wer bin ich?", cols: 1, items: [{ e: [LIST([11, 13, 17, 19])] }] },
   ], more: "teil" },
 /* S. 8 */
 { t: "Verdoppeln und Halbieren",
   tasks: [
    { lv: 2, txt: "Rechne. Was fällt dir auf?", cols: 3, items: [[4, 6], [2, 12], [8, 3], [3, 8], [6, 4], [12, 2]].map(([a, b]) => MALEN(a, b)) },
    { lv: 2, txt: "", cols: 1, items: [{ choice: { q: "Wenn ich eine Zahl verdopple und die andere halbiere, ist das Ergebnis", opts: ["gleich", "doppelt so groß", "halb so groß"], ok: 0 } }] },
    { lv: 3, txt: "Erkläre mit dem Punktfeld, warum 4 · 6 dasselbe ist wie 2 · 12.", cols: 1, items: [{ html: PFELD(4, 6, { h: 2 }) + " → " + PFELD(2, 12) }, N("Ich schneide das Feld in der Mitte durch und lege die untere Hälfte rechts an. Dann sind es 2 Reihen mit 12 Punkten.", "Erkläre …")] },
    { lv: 3, txt: "Welche Aufgaben haben dasselbe Ergebnis wie 6 · 8? Tippe an, ohne zu rechnen.", cols: 3, items: [["3 · 16", 1], ["12 · 4", 1], ["6 · 4", 0], ["2 · 24", 1], ["12 · 16", 0], ["24 · 2", 1]].map(([t, j]) => GLEICH(t, j)) },
    { lv: 3, txt: "Ben: „5 · 14 rechne ich als 10 · 7.“ Warum darf Ben das? Rechne wie Ben.", cols: 1, items: [N("Er verdoppelt die 5 und halbiert die 14. Das Ergebnis bleibt gleich.", "Warum darf Ben das?"), { e: ["5 · 16 = [10] · [8] = [80]", "5 · 18 = [10] · [9] = [90]"], small: true, lab: "wie Ben" }] },
    { lv: 3, txt: "Halbiere die erste Zahl und verdopple die zweite immer weiter.", cols: 1, items: [{ e: ["8 · 5 = [4] · [10] = [2] · [20] = [1] · [40]"], small: true }] },
    { lv: 3, txt: "Eine Aufgabe passt nicht dazu. Finde sie, ohne alles auszurechnen.", cols: 1, items: [{ e: ["3 · 12   2 · 18   6 · 6   4 · 8   9 · 4"], choice: { q: "Es passt nicht:", opts: ["3 · 12", "2 · 18", "6 · 6", "4 · 8", "9 · 4"], ok: 3 }, small: true, lab: "passt nicht" }] },
   ], more: "verd" },
 /* S. 9 */
 { t: "Forscherseite: Quadratzahlen",
   tasks: [
    { lv: 2, txt: "Rechne die Aufgabenpaare.", cols: 4, items: [[5, 5], [6, 6], [7, 7], [8, 8], [4, 6], [5, 7], [6, 8], [7, 9]].map(([a, b]) => MALEN(a, b)) },
    { lv: 3, txt: "Was fällt dir auf? Sage vorher.", cols: 1, items: [{ choice: { q: "Das zweite Ergebnis ist immer", opts: ["1 kleiner", "1 größer", "gleich"], ok: 0 }, e: ["9 · 9 = 81, also 8 · 10 = [80]", "10 · 10 = 100, also 9 · 11 = [99]"], small: true, lab: "Voraussage" }] },
    { lv: 3, txt: "Erkläre am Punktfeld, warum 4 · 6 genau 1 weniger ist als 5 · 5.", cols: 1, items: [{ html: PFELD(5, 5, { h: 4 }) + " → " + PFELD(4, 6) }, N("Ich nehme die unterste Reihe (5 Punkte) weg und lege sie als neue Spalte an. Die Spalte braucht nur 4 Punkte, 1 bleibt übrig.", "Erkläre …")] },
    { lv: 3, txt: "Und wenn die Zahlen zwei Schritte auseinander sind?", cols: 2, items: [MALEN(3, 7), MALEN(4, 8), { e: ["Jetzt ist es immer [4] weniger."], small: true }] },
    { lv: 3, txt: "Gehe von 5 · 5 aus immer einen Schritt weiter auseinander.", tables: [{ head: ["Aufgabe", "5 · 5", "4 · 6", "3 · 7", "2 · 8", "1 · 9"], ex: [], rows: [["Ergebnis", "25", "[24]", "[21]", "[16]", "[9]"], ["weniger als 25", "0", "[1]", "[4]", "[9]", "[16]"]] }] },
    { lv: 3, txt: "", cols: 1, items: [{ choice: { q: "1, 4, 9, 16 sind selbst", opts: ["Quadratzahlen", "Zehnerzahlen", "ungerade Zahlen"], ok: 0 } }] },
   ] },
 /* S. 10 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 2, items: [{ e: ["8 · 7 = [10] · 7 − [14] = [56]"], small: true }, { e: ["5 · 12 = [10] · [6] = [60]"], small: true }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich kann Punktfelder geschickt zerlegen.", "Ich finde alle Malaufgaben zu einer Zahl.", "Ich rechne schwere Malaufgaben mit Nachbaraufgaben.", "Ich erkenne Muster bei den Endziffern.", "Ich löse Rätsel, indem ich rückwärts rechne oder eine Tabelle anlege.", "Ich kann am Punktfeld erklären, warum etwas gleich bleibt."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  mal: { cols: 3, n: 3, gen: () => MALEN(rnd(2, 10), rnd(2, 10)) },
  nach: { cols: 2, n: 2, gen: () => { const b = rnd(3, 9), a = pick([4, 6, 9]), k = a === 9 ? 10 : 5; return { e: [`${a} · ${b} = [${k}] · ${b} ${a > k ? "+" : "−"} [${b * Math.abs(a - k)}] = [${a * b}]`], small: true }; } },
  reihe: { cols: 1, n: 1, gen: () => { const r = rnd(3, 9); return { e: [`${r}er-Reihe: ` + LIST(range(1, 5).map(k => k * r))], small: true }; } },
  raetsel: { cols: 2, n: 2, gen: () => { const n = rnd(2, 9), m = rnd(2, 5), p = rnd(1, 9); return { html: `<div class="sbox">Ich rechne meine Zahl mal ${m} und dann plus ${p}. Ich erhalte ${n * m + p}.</div>`, e: [`[${n}]`] }; } },
  teil: { cols: 3, n: 3, gen: () => { const k = rnd(2, 9), j = rnd(2, 9); return { e: [`${k * j} : ${k} = [${j}]`] }; } },
  verd: { cols: 2, n: 2, gen: () => { const a = pick([2, 4, 6, 8]), b = rnd(2, 9); return { e: [`${a} · ${b} = [${a / 2}] · [${2 * b}] = [${a * b}]`], small: true }; } },
};
