/* Fuchsheft 1 (Klasse 1, Forderheft) · Zahl-Detektive
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft1_Zahl-Detektive.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu1heft01", nr: "1", klasse: 1, fuchs: "1", version: 1,
  title: "Zahl-Detektive",
  sub: "Zahlen bis 20 erforschen",
  tool: ["zf", "ze", "stt"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Das Heft vertieft die Zahlvorstellung bis 20, ohne den Zahlenraum zu erweitern. Der Anspruch entsteht über Anforderungsbereich II (Zusammenhänge herstellen) und III (verallgemeinern, begründen, erfinden). Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Zahlen und Operationen: Zwanzigerfeld, Zahlenstrahl, Stellenwert, Zerlegungen, Anzahlen strukturiert erfassen · Problemlösen: systematisch alle Lösungen finden · Argumentieren: Aussagen prüfen, Regeln begründen · Kommunizieren: Rechenwege erklären."],
    ["Material", "Wendeplättchen, Zwanzigerfeld, Ziffernkarten 0–9, Schüttelbox oder Becher mit Trennwand."],
    ["S. 2–4", "Quasi-simultanes Erfassen über Fünfer- und Zehnerstruktur; kurze Zeigezeit nutzen, dann begründen lassen. Rätsel S. 3/3 kehrt die Aufgabe um: Die Kinder steuern selbst die Lösungsmenge. Zahlenstrahl als ordinales Modell; Mitte-Aufgaben über Abstände."],
    ["S. 5–7", "Bündelungsprinzip; 19 braucht die meisten Plättchen (Ziffernsumme). Ziffernkarten: Aufgabe 3 ist eine Unmöglichkeitsbegründung – mündlich reicht. Schätzen: Länge einer Reihe ≠ Anzahl."],
    ["S. 8–10", "Ordnungszahlen: typischer Fehler, die Bezugsperson doppelt zu zählen (9 statt 8) – Zeichnung einfordern. Systematisches Zerlegen; Verallgemeinerung: n hat n + 1 Zerlegungen (mit 0), begründet über die geordnete Liste."],
    ["Interaktive Umsetzung", "Zahlen in Kästchen eintragen, Antworten antippen. Begründungen schreiben die Kinder in ein freies Feld; danach können sie eine Beispiel-Lösung aufdecken. Offene Aufgaben (eigene Rätsel) werden mit einem anderen Kind besprochen."],
  ],
};
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const RW = (n, cls = "r") => `<span class="rbs">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? cls : ""}"></i>`).join("")}</span>`;
const F2 = (a, b, ca = "r", cb = "b") => `<span class="k1s20 k1row2">${RW(a, ca)}${RW(b, cb)}</span>`;
const BLITZ = (a, b, ca, cb) => ({ html: F2(a, b, ca, cb), e: [`[${a + b}]`], small: true, lab: `${a} und ${b}` });
const TZE = (z, e) => `<table class="k1tze"><tr><th>Z</th><th>E</th></tr><tr><td>${"●".repeat(z)}</td><td>${"●".repeat(e)}</td></tr></table>`;
const SB = t => `<div class="sbox">${t}</div>`;
const REIHE = (n, mark) => `<div class="k1reihe" role="img" aria-label="${n} Kinder in einer Reihe"><b>vorne</b> ${Array.from({ length: n }, (_, i) => `<span>${i + 1 === mark ? "🧒🏽" : "🧍"}</span>`).join("")} <b>hinten</b></div>`;
const STERNE = n => { const C = 6, cells = Array.from({ length: 24 }, (_, i) => i).sort((a, b) => (a * 7) % 24 - (b * 7) % 24).slice(0, n); return `<div class="k1stars" role="img" aria-label="${n} Sterne">${cells.map(c => `<span style="left:${(c % C) * 16 + 1 + ((c * 5) % 7)}%;top:${Math.floor(c / C) * 24 + 2 + ((c * 3) % 9)}%">⭐</span>`).join("")}</div>`; };

const PAGES = [
 /* S. 2 */
 { t: "Blitzschnell sehen",
   tip: { l: ["Eine volle Reihe sind immer 10.", "Die Fünf hilft dir auch."] },
   tasks: [
    { lv: 2, txt: "Wie viele Plättchen sind es? Zähle nicht einzeln!", cols: 2, items: [BLITZ(10, 3), BLITZ(8, 8), BLITZ(10, 8), BLITZ(7, 7)] },
    { lv: 2, txt: "Erkläre einem Kind: Wie hast du so schnell gesehen, wie viele es sind?", cols: 1, items: [N("", "Zum Beispiel: 13 – oben 10, unten 3. 16 – zweimal 8 (oder 20 − 4). 18 – 20 − 2. 14 – zweimal 7.", "Ich habe gesehen …")] },
    { lv: 2, txt: "Lena hat 17 Plättchen gelegt. Ben sagt: „Bis 20 fehlen nur 3.“", cols: 1, items: [{ html: F2(10, 7), choice: { q: "Stimmt das?", opts: ["stimmt", "stimmt nicht"], ok: 0 }, small: true, lab: "Ben" }, N("Woran siehst du das, ohne zu zählen?", "Es sind 3 Felder leer.")] },
    { lv: 3, txt: "Male 12 Plättchen auf zwei verschiedene Arten ins Zwanzigerfeld (Material). Man soll sie schnell sehen können.", cols: 1, items: [FT("Die Fünf und die Zehn helfen dir: Eine volle Reihe sind immer 10."), N("", "Zum Beispiel 10 oben und 2 unten, oder 6 oben und 6 unten. Alle Lösungen mit Struktur (Fünfer, Zehner, Doppelte) sind richtig.", "So habe ich gemalt …")] },
   ], more: "blitz" },
 /* S. 3 */
 { t: "Zahlenrätsel",
   tasks: [
    { lv: 2, txt: "Welche Zahl bin ich?", cols: 1, items: [
      { html: SB("Ich bin 3 mehr als 9."), e: ["[12]"], lab: "Rätsel 1" }, { html: SB("Ich bin 4 weniger als 20."), e: ["[16]"], lab: "Rätsel 2" },
      { html: SB("Mein größerer Nachbar ist 15."), e: ["[14]"], lab: "Rätsel 3" }, { html: SB("Ich habe zwei gleiche Ziffern."), e: ["[11]"], lab: "Rätsel 4" },
      { html: SB("Ich liege genau in der Mitte zwischen 10 und 20."), e: ["[15]"], lab: "Rätsel 5" }] },
    { lv: 2, txt: "Ich bin größer als 13 und kleiner als 18. Ich bin nicht 15. Finde alle Zahlen, die passen (von klein nach groß).", cols: 1, items: [{ e: [LIST([14, 16, 17])], lab: "alle Zahlen" }] },
    { lv: 3, txt: "Dieses Rätsel hat zu viele Lösungen: „Ich bin kleiner als 20.“ Schreibe einen zweiten Satz dazu. Danach soll es nur noch eine Lösung geben.", cols: 1, items: [N("", "Zum Beispiel: „Ich bin größer als 18.“ Lösung: 19", "Mein zweiter Satz: …")] },
    { lv: 3, txt: "Erfinde ein eigenes Zahlenrätsel. Gib es einem Kind zum Lösen.", cols: 1, items: [N("", "Prüfe mit dem anderen Kind: Gibt es genau eine Lösung?", "Mein Rätsel: …")] },
    { lv: 3, txt: "Dieses Rätsel hat keine Lösung: „Ich bin größer als 15 und kleiner als 16.“ Warum?", cols: 1, items: [FT("Prüfe am Ende: Passt deine Zahl zu jedem Satz im Rätsel?"), N("", "Zwischen 15 und 16 gibt es keine Zahl. 16 ist der direkte Nachbar von 15.")] },
   ], more: "raetsel" },
 /* S. 4 */
 { t: "Am Zahlenstrahl",
   tasks: [
    { lv: 2, txt: "Wie geht es weiter? Finde die Regel.", cols: 2, items: [{ e: ["7, 8, 9, [10], [11]"] }, { e: ["18, 17, [16], [15], [14]"] }, { e: ["2, 4, 6, [8], [10], [12]"] }, { e: ["19, 17, 15, [13], [11]"] }, { e: ["5, 10, [15], [20]"] }, { e: ["20, 16, [12], [8], [4]"] }, { e: ["2, 5, 8, [11], [14], [17]"] }, { e: ["13, 11, 9, [7], [5], [3]"] }] },
    { lv: 2, txt: "Welche Zahlen gehören in die Kästchen?", cols: 1, items: [ZS(0, 20, [4, 7, 13, 17], { lab: [0, 10, 20] })] },
    { lv: 2, txt: "Welche Zahl liegt genau in der Mitte?", cols: 3, items: [{ e: ["zwischen 6 und 14: [10]"] }, { e: ["zwischen 11 und 17: [14]"] }, { e: ["zwischen 3 und 19: [11]"] }] },
    { lv: 3, txt: "Tim sagt: „Die 9 liegt näher an der 0 als an der 20.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["stimmt", "stimmt nicht"], ok: 0 }, e: ["Von 9 bis 0 sind es [9] Schritte.", "Von 9 bis 20 sind es [11] Schritte."], small: true, lab: "Tim" }, FT("Am Zahlenstrahl hilft dir die 10 in der Mitte.")] },
   ], more: "folge" },
 /* S. 5 */
 { t: "Zehner und Einer",
   tip: { l: ["Ein Plättchen bei Z bedeutet 10.", "Ein Plättchen bei E bedeutet 1."] },
   tasks: [
    { lv: 2, txt: "Welche Zahl ist gelegt?", cols: 4, items: [{ html: TZE(1, 4), e: ["[14]"], small: true }, { html: TZE(0, 9), e: ["[9]"], small: true }, { html: TZE(1, 8), e: ["[18]"], small: true }, { html: TZE(2, 0), e: ["[20]"], small: true }] },
    { lv: 2, txt: "Lege immer 3 Plättchen in die Tafel. Welche Zahlen bis 20 kannst du legen?", cols: 1, items: [{ e: ["Zahlen: " + LIST([3, 12])], lab: "3 Plättchen" }, N("", "Nur 3 und 12. Mit 2 Plättchen bei Z wäre es 21 – zu groß.")] },
    { lv: 3, txt: "Mit wie vielen Plättchen legst du diese Zahlen?", cols: 4, items: [{ e: ["17: [8]"] }, { e: ["19: [10]"] }, { e: ["10: [1]"] }, { e: ["20: [2]"] }] },
    { lv: 3, txt: "Welche Zahl bis 20 braucht die meisten Plättchen? Erkläre einem Kind, warum.", cols: 1, items: [{ e: ["[19]"], lab: "meiste Plättchen" }, N("", "19 braucht 1 + 9 = 10 Plättchen. Bei allen anderen Zahlen ist die Einerziffer kleiner, oder es gibt mehr Zehner und weniger Einer (20: nur 2 Plättchen).")] },
    { lv: 2, txt: "Finde die Zahl.", cols: 1, items: [{ html: SB("a) Die Zehnerziffer ist 1. Die Einerziffer ist um 4 größer."), e: ["[15]"] }, { html: SB("b) Die Einerziffer ist das Doppelte der Zehnerziffer. Die Zahl ist zweistellig und kleiner als 20."), e: ["[12]"] }] },
    { lv: 3, txt: "Jana legt eine Zahl mit 5 Plättchen. Die Zahl ist größer als 10. Welche Zahl ist es?", cols: 1, items: [{ e: ["Die Zahl ist [14]."], choice: { q: "Gibt es noch eine andere Lösung?", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "Jana" }] },
   ], more: "ze" },
 /* S. 6 */
 { t: "Ziffernkarten",
   tasks: [
    { lv: 2, txt: "Lege mit zwei dieser Karten zweistellige Zahlen bis 20. Finde alle (von klein nach groß).", cols: 1, items: [{ html: ZK("0125"), e: ["Zahlen: " + LIST([10, 12, 15, 20]), "größte: [20]   kleinste: [10]"], lab: "Karten 0 1 2 5" }] },
    { lv: 2, txt: "Welche Ziffern passen in das Kästchen? Finde alle.", cols: 2, items: [{ e: ["1□ > 16: " + LIST([7, 8, 9])] }, { e: ["1□ < 13: " + LIST([0, 1, 2])] }, { e: ["14 < 1□ < 19: " + LIST([5, 6, 7, 8])] }, { e: ["1□ ist Nachbar von 15: " + LIST([4, 6])] }] },
    { lv: 3, txt: "Ole hat die Karten 1 und 7. Er kann 17 und 71 legen. Nur 17 ist bis 20. Mia sucht zwei verschiedene Karten. Mit beiden Reihenfolgen soll eine Zahl bis 20 entstehen.", cols: 1, items: [FT("Probiere mit den Karten 1 und 2."), { choice: { q: "Geht das?", opts: ["Ja", "Nein"], ok: 1 }, lab: "Mia" }, N("Warum?", "Vorne darf nur 1 oder 2 stehen. Bei 1 und 2 gibt es 21 – das ist zu groß. Mit 0 vorne ist es keine zweistellige Zahl.")] },
    { lv: 2, txt: "Lege mit diesen Karten alle Zahlen, die zwischen 12 und 20 liegen.", cols: 1, items: [{ html: ZK("1369"), e: ["Zahlen: " + LIST([13, 16, 19])], lab: "Karten 1 3 6 9" }] },
    { lv: 3, txt: "Erfinde selbst ein Karten-Rätsel mit 3 Karten. Ein anderes Kind löst es.", cols: 1, items: [N("", "Eigene Rätsel – gemeinsam prüfen, ob alle Lösungen gefunden wurden.", "Mein Karten-Rätsel: …")] },
   ], more: "karten" },
 /* S. 7 */
 { t: "Schätzen und bündeln",
   tasks: [
    { lv: 2, txt: "Wie viele Sterne sind es? Schätze zuerst. Zähle dann: Immer 5 Sterne zusammen.", cols: 1, items: [{ html: STERNE(17), e: ["gezählt: [17]"], lab: "Sterne zählen" }] },
    { lv: 2, txt: "In welcher Reihe sind mehr Punkte? Schätze zuerst, dann prüfe.", cols: 1, items: [{ html: `<div class="k1txt">A: <span style="letter-spacing:10px;color:#e0524f">${"●".repeat(12)}</span></div><div class="k1txt">B: <span style="letter-spacing:1px;color:#2f6fbf">${"●".repeat(14)}</span></div>`, choice: { q: "Mehr Punkte hat Reihe", opts: ["A", "B"], ok: 1 }, e: ["A: [12]   B: [14]"], small: true, lab: "Reihen" }, N("Warum kann man sich hier leicht täuschen?", "Reihe A ist länger, weil die Punkte weiter auseinander liegen. Die Länge sagt nichts über die Anzahl.")] },
    { lv: 3, txt: "Mila sagt: „Ich muss gar nicht zählen. Ich sehe sofort, dass es 10 sind.“ Male 10 Punkte so, dass das jeder sofort sieht.", cols: 1, items: [N("", "Zum Beispiel zwei Fünferreihen untereinander, wie beim Zehnerstreifen oder bei den Fingern.", "So male ich …")] },
   ] },
 /* S. 8 */
 { t: "In der Reihe",
   tasks: [
    { lv: 2, txt: "Lisa ist das 4. Kind von vorne. Wie viele Kinder stehen hinter ihr?", cols: 1, items: [{ html: REIHE(9, 4), e: ["Hinter Lisa: [5]", "Lisa ist das [6]. Kind von hinten."], lab: "Lisa" }] },
    { lv: 3, txt: "Anna ist die 5. von vorne und die 4. von hinten. Wie viele Kinder stehen in der Schlange?", cols: 1, items: [FT("Male für jedes Kind einen Kreis. Male das Kind, um das es geht, in einer anderen Farbe."), { e: ["Es sind [8] Kinder."], lab: "Anna" }, N("", "Nicht 9! Anna wird sonst doppelt gezählt: 4 vor ihr, Anna, 3 hinter ihr = 8.")] },
    { lv: 3, txt: "Vor Ben stehen 6 Kinder. Hinter ihm stehen 7 Kinder. Wie viele Kinder sind es?", cols: 1, items: [{ e: ["Es sind [14] Kinder."], lab: "Ben" }] },
    { lv: 2, txt: "In einer Reihe stehen 12 Kinder. Paul ist der 3. von hinten. Der Wievielte ist er von vorne?", cols: 1, items: [{ e: ["Paul ist der [10]. von vorne."], lab: "Paul" }] },
    { lv: 3, txt: "Erfinde selbst eine Aufgabe zu einer Schlange. Ein anderes Kind löst sie.", cols: 1, items: [N("", "Eigene Aufgabe – mit einer Zeichnung prüfen.", "Meine Aufgabe: …")] },
   ], more: "reihe" },
 /* S. 9 */
 { t: "Zahlen zerlegen",
   tasks: [
    { lv: 2, txt: "In der Schüttelbox sind 6 Kugeln. Ein Teil liegt links, ein Teil rechts. Finde alle Möglichkeiten. Ordne sie geschickt: links 0, 1, 2 …", cols: 1, items: [{ e: [0, 1, 2, 3, 4, 5, 6].map(a => `[${a}] + [${6 - a}] = 6`).join("   ").split("   ").slice(0, 7), small: true, lab: "Zerlegungen von 6" }] },
    { lv: 2, txt: "Tom hat Zerlegungen von 6 gefunden: 1 + 5, 4 + 2, 6 + 0, 3 + 3, 0 + 6, 5 + 1. Eine fehlt noch. Welche?", cols: 1, items: [{ e: ["Es fehlt: [2] + [4]"], lab: "fehlt" }] },
    { lv: 3, txt: "Wie kannst du sicher sein, dass du keine Zerlegung vergessen hast?", cols: 1, items: [N("", "Ich fange links mit 0 an und nehme immer 1 mehr. Rechts wird es dann immer 1 weniger.")] },
    { lv: 3, txt: "Zerlege in zwei gleiche Zahlen.", cols: 2, items: [{ e: ["10 = [5] + [5]"] }, { e: ["14 = [7] + [7]"] }] },
    { lv: 3, txt: "Bei welchen Zahlen bis 10 geht das nicht? Schreibe alle auf.", cols: 1, items: [{ e: [LIST([1, 3, 5, 7, 9])], lab: "ungerade" }, N("", "Bei 9 geht es nicht: 4 + 5 oder 5 + 4, aber nie zwei gleiche Zahlen. Mit Plättchen: Eins bleibt übrig.")] },
   ], more: "zerl" },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Wie viele Zerlegungen hat eine Zahl?", "Gibt es eine Regel?"], eq: "2: 0 + 2, 1 + 1, 2 + 0 → 3 Zerlegungen" },
   tasks: [
    { lv: 2, txt: "Finde alle Zerlegungen. Zähle sie und trage ein.", cols: 1, items: [{ tab: [["Zahl", "Zerlegungen"], ["2", "3"], ["3", "[4]"], ["4", "[5]"], ["5", "[6]"], ["6", "[7]"]], lab: "Tabelle Zerlegungen" }] },
    { lv: 3, txt: "Was fällt dir auf? Schreibe deine Regel auf.", cols: 1, items: [N("", "Es gibt immer eine Zerlegung mehr als die Zahl.", "Meine Regel: …")] },
    { lv: 3, txt: "Sage voraus, ohne alle aufzuschreiben.", cols: 3, items: [{ e: ["von 10: [11]"] }, { e: ["von 15: [16]"] }, { e: ["von 20: [21]"] }] },
    { lv: 3, txt: "Warum ist das so? Erkläre einem Kind.", cols: 1, items: [FT("Schau auf die linke Zahl. Bei 6 geht sie von 0 bis 6. Wie viele Zahlen sind das?"), N("", "Links stehen nacheinander alle Zahlen von 0 bis zur Zahl. Das ist eine mehr als die Zahl selbst, weil die 0 dazukommt.")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Welche Zahl bin ich? Ich bin 2 weniger als 20.", cols: 1, items: [{ e: ["[18]"], lab: "Check Rätsel" }] },
    { lv: 2, txt: "Zerlege 4 in alle Möglichkeiten (links 0, 1, 2 …).", cols: 1, items: [{ e: [0, 1, 2, 3, 4].map(a => `[${a}] + [${4 - a}] = 4`), small: true, lab: "Zerlegungen von 4" }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich sehe Anzahlen ohne zu zählen.", "Ich löse und erfinde Zahlenrätsel.", "Ich finde Zahlen am Zahlenstrahl.", "Ich weiß, was Zehner und Einer sind.", "Ich finde alle Möglichkeiten.", "Ich kann meine Lösung erklären."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  blitz: { cols: 2, n: 2, gen: () => { const a = rnd(5, 10), b = rnd(1, 10); return BLITZ(a, b); } },
  raetsel: { cols: 1, n: 2, gen: () => { const n = rnd(11, 19), k = rnd(2, 5); return rnd(0, 1) ? { html: SB(`Ich bin ${k} mehr als ${n - k}.`), e: [`[${n}]`] } : { html: SB(`Mein kleinerer Nachbar ist ${n - 1}.`), e: [`[${n}]`] }; } },
  folge: { cols: 2, n: 2, gen: () => { const s = rnd(2, 4), a = rnd(0, 5); return { e: [`${a}, ${a + s}, ${a + 2 * s}, [${a + 3 * s}], [${a + 4 * s}]`] }; } },
  ze: { cols: 4, n: 4, gen: () => { const z = rnd(0, 1), e = rnd(0, 9); return { html: TZE(z, e), e: [`[${10 * z + e}]`], small: true }; } },
  karten: { cols: 1, n: 1, gen: () => { const a = rnd(2, 9), b = rnd(0, 9); return { e: [`1□ > 1${Math.min(a, 8)}: ` + LIST(range(Math.min(a, 8) + 1, 9))], small: true }; } },
  reihe: { cols: 1, n: 1, gen: () => { const n = rnd(7, 14), p = rnd(2, n - 1); return { html: `<div class="k1txt">${n} Kinder stehen in einer Reihe. Mia ist die ${p}. von vorne.</div>`, e: [`Von hinten: [${n - p + 1}].`] }; } },
  zerl: { cols: 1, n: 1, gen: () => { const n = rnd(3, 8); return { e: range(0, n).map(a => `[${a}] + [${n - a}] = ${n}`), small: true }; } },
};
