/* Fuchsheft 7 (Klasse 1, Forderheft) · Knobeln & Zufall
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft7_Knobeln_und_Zufall.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten).
   BEUTEL Kugelbeutel (SVG) · GRAD Glücksrad (SVG) · SAEUL Säulendiagramm (SVG) · STRT Strichliste antippen · BALKEN Säule malen. */
const HEFT = {
  id: "fu1heft07", nr: "7", klasse: 1, fuchs: "1", version: 1,
  title: "Knobeln & Zufall",
  sub: "Möglichkeiten, Chancen und Daten",
  tool: ["zf"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Kombinatorik, Zufall und Daten: alle Möglichkeiten systematisch finden, Würfelsummen untersuchen, sicher – möglich – unmöglich unterscheiden, Chancen vergleichen, Strichlisten und Diagramme lesen, Logik-Rätsel. Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Daten und Zufall: Daten erfassen und darstellen (Strichliste, Säulendiagramm), Diagramme lesen und interpretieren; Wahrscheinlichkeiten einfacher Ereignisse vergleichen · Kombinatorik: Anzahlen systematisch bestimmen · Problemlösen, Argumentieren (Chancen begründen), Modellieren, Darstellen."],
    ["Material", "Würfel in zwei Farben, Stoffbeutel mit farbigen Kugeln oder Muggelsteinen, Glücksrad, Bausteine in drei Farben."],
    ["S. 2–3", "Kombinatorik: Produktregel (Tabelle), Kombinationen mit und ohne Wiederholung, Anordnungen (3 · 2 = 6 Türme). Würfelsummen: Unterschied Summen und Würfe; das Experiment im Plenum zusammenführen."],
    ["S. 4–7", "Zufallsbegriffe; Chancen über Anteile vergleichen, nicht über absolute Anzahlen (S. 5, Aufgabe 2!). Strichliste mit Fünferbündel, Säulendiagramm; Grenzen von Daten (S. 7, Aufgabe 2)."],
    ["S. 8–10", "Händeschütteln: 3 + 2 + 1; Doppelzählung erkennen. Logisches Schließen mit Tabelle (Ausschlussverfahren). Plus-Tafel der Würfelsummen: Verteilung 1 – 6 – 1, Zahlen bis 12."],
    ["Interaktive Umsetzung", "Anzahlen eintippen, Antworten antippen, Strichlisten durch Antippen anlegen, Säulen malen, Reihenfolgen durch Antippen ordnen. Das Würfelexperiment machen die Kinder mit echten Würfeln."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const KC = { r: "#e0524f", b: "#4a90d9", g: "#5fb35f", y: "#f2c230" }, KN = { r: "rot", b: "blau", g: "grün", y: "gelb" };
const BEUTEL = s => { const pos = [[34, 40], [56, 38], [45, 56], [26, 60], [64, 58], [45, 74]];
  return `<svg viewBox="0 0 90 96" width="78" role="img" aria-label="Beutel mit ${[...s].map(k => KN[k]).join(", ")}"><path d="M12 22 Q8 90 45 92 Q82 90 78 22 Z" fill="#f6e7d2" stroke="#8d6e63" stroke-width="2.5"/><path d="M10 22 L80 22" stroke="#8d6e63" stroke-width="4"/>${[...s].map((k, i) => `<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="8" fill="${KC[k]}" stroke="#333" stroke-width="1"/>`).join("")}</svg>`; };
const GRAD = s => { const n = s.length; let p = ""; [...s].forEach((k, i) => { const a0 = 2 * Math.PI * i / n - Math.PI / 2, a1 = 2 * Math.PI * (i + 1) / n - Math.PI / 2; p += `<path d="M40 40 L${40 + 34 * Math.cos(a0)} ${40 + 34 * Math.sin(a0)} A34 34 0 0 1 ${40 + 34 * Math.cos(a1)} ${40 + 34 * Math.sin(a1)} Z" fill="${KC[k]}" stroke="#333" stroke-width="1.5"/>`; });
  return `<svg viewBox="0 0 80 80" width="80" role="img" aria-label="Glücksrad: ${[...s].map(k => KN[k]).join(", ")}">${p}<circle cx="40" cy="40" r="3" fill="#333"/></svg>`; };
const SAEUL = (labs, vals, max) => { const W = 64, H = 24; let s = ""; for (let v = 0; v <= max; v++) s += `<line x1="30" y1="${10 + (max - v) * H}" x2="${34 + labs.length * W}" y2="${10 + (max - v) * H}" stroke="#ddd"/><text x="22" y="${14 + (max - v) * H}" text-anchor="end" font-size="12" fill="#555">${v}</text>`;
  labs.forEach((l, i) => { s += `<rect x="${40 + i * W}" y="${10 + (max - vals[i]) * H}" width="${W - 16}" height="${vals[i] * H}" fill="#e8833a"/><text x="${40 + i * W + (W - 16) / 2}" y="${28 + max * H}" text-anchor="middle" font-size="13" fill="#333">${l}</text>`; });
  return `<svg viewBox="0 0 ${40 + labs.length * W} ${36 + max * H}" style="width:min(${40 + labs.length * W}px,100%);height:auto" role="img" aria-label="Säulendiagramm: ${labs.map((l, i) => l + " " + vals[i]).join(", ")}">${s}</svg>`; };
const SMU = (txt, ok, bild) => ({ ...(bild ? { html: bild } : {}), choice: { q: txt, opts: ["sicher", "möglich", "unmöglich"], ok }, small: true, lab: txt });
const STRT = (tier, n) => ({ html: `<div class="k1txt"><b>${tier}</b></div>`, strich: STRICHL(n), e: [`Anzahl: [${n}]`], small: true, lab: `Strichliste ${tier}` });
const BALKEN = (tier, n, max = 8) => ({ html: `<div class="k1txt"><b>${tier}</b></div>`, mal: MAL(max, "1".repeat(n) + "0".repeat(max - n), "#e8833a"), small: true, lab: `Säule ${tier}` });
const TIERE = "Hund · Katze · Hund · Pferd · Katze · Hund · Hase · Hund · Katze · Pferd · Hund · Hase · Katze · Hund · Pferd · Hund · Katze · Hase";
const ROWH = a => `<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">${a.join("")}</div>`;

const PAGES = [
 /* S. 2 */
 { t: "Alle Möglichkeiten",
   tasks: [
    { lv: 2, txt: "Ben hat 2 Hosen (blau, schwarz) und 3 T-Shirts (rot, gelb, grün). Wie viele verschiedene Arten gibt es, sich anzuziehen?", cols: 1, items: [{ html: `<table class="tabw" style="width:auto"><tr><th></th><th>rot</th><th>gelb</th><th>grün</th></tr><tr><th>blaue Hose</th><td>👖👕</td><td>👖👕</td><td>👖👕</td></tr><tr><th>schwarze Hose</th><td>👖👕</td><td>👖👕</td><td>👖👕</td></tr></table>`, e: ["Es gibt [6] Möglichkeiten."], lab: "Anziehen" }] },
    { lv: 3, txt: "Ben bekommt noch ein blaues T-Shirt dazu. Wie viele Möglichkeiten gibt es jetzt?", cols: 1, items: [{ e: ["[8] Möglichkeiten"], lab: "4 T-Shirts" }, N("Musst du alles neu zeichnen?", "Nein: Für jede Hose kommt eine Möglichkeit dazu, also 2 mehr.")] },
    { lv: 3, txt: "Im Eiscafé gibt es Schoko, Vanille und Erdbeer. Mia nimmt 2 Kugeln.", cols: 2, items: [{ e: ["a) Beide Kugeln verschieden: [3] Becher"], small: true, lab: "Eis a" }, { e: ["b) Auch zwei gleiche erlaubt: [6] Becher"], small: true, lab: "Eis b" }] },
    { lv: 3, txt: "Baue Türme aus 3 Steinen: ein roter, ein blauer, ein gelber. Wie viele verschiedene Türme gibt es?", cols: 1, items: [FT("Überlege: Welcher Stein liegt unten? Was bleibt dann noch übrig?"), { e: ["Es gibt [6] Türme."], lab: "Türme" }] },
   ] },
 /* S. 3 */
 { t: "Würfelsummen",
   tasks: [
    { lv: 2, txt: "Du wirfst zwei Würfel und rechnest die Augen zusammen. Welche Summen sind möglich?", cols: 1, items: [{ e: ["Kleinste Summe: [2]   Größte Summe: [12]"], lab: "Summen" }] },
    { lv: 2, txt: "Mit welchen Würfen bekommst du die Summe 7? Finde alle (kleine Zahl zuerst).", cols: 1, items: [{ e: ["[1] + [6]   [2] + [5]   [3] + [4]"], lab: "Summe 7" }] },
    { lv: 3, txt: "Welche Summe ist schwerer zu würfeln: 2 oder 7?", cols: 1, items: [{ choice: { q: "schwerer:", opts: ["2", "7"], ok: 0 }, lab: "schwerer" }, N("Erkläre.", "2 geht nur mit 1 + 1. 7 geht auf viele Arten: 1 + 6, 2 + 5, 3 + 4.")] },
    { lv: 2, txt: "Probiere aus: Würfle 20-mal mit zwei Würfeln. Mache bei jeder Summe einen Strich auf Papier. Welche Summe kam am häufigsten? Vergleiche mit einem anderen Kind.", cols: 1, items: [N("", "Eigene Ergebnisse. Meist kommen Summen in der Mitte wie 6, 7, 8 oft vor.", "Bei mir kam am häufigsten …")] },
    { lv: 2, txt: "Mit welchen zwei Würfeln bekommst du diese Summen?", cols: 3, items: [{ e: ["11: [5] + [6]"], small: true }, { e: ["3: [1] + [2]"], small: true }, { e: ["12: [6] + [6]"], small: true }] },
   ] },
 /* S. 4 */
 { t: "Sicher, möglich, unmöglich",
   tasks: [
    { lv: 2, txt: "Du ziehst ohne hinzusehen eine Kugel. Tippe an.", cols: 2, items: [SMU("Die Kugel ist rot.", 0, BEUTEL("rrrr")), SMU("Die Kugel ist blau.", 2), SMU("Die Kugel ist rot.", 1, BEUTEL("rrrbg")), SMU("Die Kugel ist gelb.", 2)] },
    { lv: 2, txt: "Du würfelst mit einem Würfel. Tippe an.", cols: 2, items: [SMU("Ich würfle eine Zahl kleiner als 7.", 0), SMU("Ich würfle eine 0.", 2), SMU("Ich würfle eine 6.", 1), SMU("Ich würfle eine Zahl größer als 4.", 1)] },
    { lv: 3, txt: "Welche Kugeln könnten in den Beuteln sein? Beschreibe.", cols: 1, items: [N("Rot ziehen ist sicher.", "Nur rote Kugeln."), N("Rot ist möglich, aber nicht sicher.", "Rote und andere Kugeln."), N("Rot ist unmöglich.", "Keine rote Kugel, nur andere Farben.")] },
   ], more: "smu" },
 /* S. 5 */
 { t: "Wo ist die Chance größer?",
   tasks: [
    { lv: 2, txt: "Du willst eine rote Kugel ziehen. Aus welchem Beutel ziehst du lieber?", cols: 2, items: [{ html: ROWH([BEUTEL("rrrb"), BEUTEL("rrbb")]), choice: { q: "", opts: ["links", "rechts", "egal"], ok: 0 }, small: true, lab: "Paar 1" }, { html: ROWH([BEUTEL("rb"), BEUTEL("rrbb")]), choice: { q: "", opts: ["links", "rechts", "egal"], ok: 2 }, small: true, lab: "Paar 2" }] },
    { lv: 3, txt: "Warum ist es beim zweiten Paar egal, obwohl rechts mehr rote Kugeln sind?", cols: 1, items: [N("", "Rechts sind auch mehr blaue Kugeln. In beiden Beuteln gibt es gleich viele rote wie blaue.")] },
    { lv: 2, txt: "Auf welche Farbe würdest du beim Glücksrad setzen?", cols: 3, items: [{ html: GRAD("rrrb"), choice: { q: "", opts: ["rot", "blau", "egal"], ok: 0 }, small: true, lab: "Rad 1" }, { html: GRAD("bbybyr"), choice: { q: "", opts: ["rot", "blau", "egal"], ok: 1 }, small: true, lab: "Rad 2" }, { html: GRAD("rbrb"), choice: { q: "", opts: ["rot", "blau", "egal"], ok: 2 }, small: true, lab: "Rad 3" }] },
    { lv: 3, txt: "Wie muss ein Glücksrad mit 6 Feldern aussehen, damit Gelb am häufigsten kommt, aber auch Rot und Blau möglich sind?", cols: 1, items: [N("", "Zum Beispiel 4 Felder gelb, 1 rot, 1 blau.", "Mein Glücksrad: … Felder gelb, …")] },
   ] },
 /* S. 6 */
 { t: "Strichlisten",
   tasks: [
    { lv: 2, txt: "Die Kinder der Klasse 1b haben ihr Lieblingstier genannt. Mache eine Strichliste.", cols: 2, items: [{ html: `<div class="sbox">${TIERE}</div>`, lab: "Tiere" }, STRT("Hund", 7), STRT("Katze", 5), STRT("Pferd", 3), STRT("Hase", 3)] },
    { lv: 2, txt: "Beantworte mit der Strichliste.", cols: 1, items: [{ e: ["Gefragte Kinder: [18]", "So viele mehr mögen Hunde als Katzen: [2]"], small: true, lab: "Fragen" }, { choice: { q: "Am seltensten genannt:", opts: ["Katze", "Pferd und Hase", "Hund"], ok: 1 }, small: true, lab: "am seltensten" }] },
    { lv: 3, txt: "Lisa sagt: „Die meisten Kinder mögen keine Hunde am liebsten.“ Stimmt das?", cols: 1, items: [{ choice: { q: "", opts: ["stimmt", "stimmt nicht"], ok: 0 }, lab: "Lisa" }, N("Erkläre.", "7 Kinder mögen Hunde am liebsten, 11 Kinder ein anderes Tier. Hund ist zwar am beliebtesten, aber nicht bei den meisten.")] },
    { lv: 3, txt: "Warum zeichnet man beim 5. Strich einen Querstrich?", cols: 1, items: [N("", "Dann kann man in Fünferpäckchen schnell zählen.")] },
   ] },
 /* S. 7 */
 { t: "Diagramme lesen",
   tasks: [
    { lv: 2, txt: "Die Kinder haben ihr Lieblingsobst gewählt. Lies das Diagramm.", cols: 1, items: [{ html: SAEUL(["Apfel", "Banane", "Birne", "Kiwi", "Traube"], [6, 4, 1, 3, 5], 7), lab: "Diagramm Obst" }] },
    { lv: 2, txt: "Beantworte mit dem Diagramm.", cols: 2, items: [{ e: ["Kiwi mögen [3] Kinder."], small: true, lab: "Kiwi" }, { choice: { q: "5 Kinder mögen:", opts: ["Apfel", "Banane", "Traube"], ok: 2 }, small: true, lab: "5 Kinder" }, { e: ["Äpfel mehr als Birnen: [5]"], small: true, lab: "Äpfel Birnen" }, { e: ["Gefragte Kinder: [19]"], small: true, lab: "gefragt" }] },
    { lv: 3, txt: "Was kannst du aus dem Diagramm nicht herausfinden? Tippe an.", cols: 1, items: [{ bw: BW([{ txt: "Wie viele Kinder Bananen mögen." }, { txt: "Ob Tom Äpfel mag." }, { txt: "Wie viele Jungen gefragt wurden." }], [1, 2]), lab: "nicht herausfinden" }] },
    { lv: 2, txt: "Zeichne die Strichliste von Seite 6 als Säulen: Male so viele Kästchen, wie Kinder das Tier mögen.", cols: 1, items: [BALKEN("Hund", 7), BALKEN("Katze", 5), BALKEN("Pferd", 3), BALKEN("Hase", 3)] },
   ] },
 /* S. 8 */
 { t: "Knobeln mit System",
   tasks: [
    { lv: 3, txt: "4 Kinder (A, B, C, D) begrüßen sich. Jedes Kind gibt jedem anderen Kind einmal die Hand. Wie oft werden Hände geschüttelt?", cols: 1, items: [FT("A gibt 3 Kindern die Hand. Wie vielen neuen Kindern gibt B noch die Hand?"), { e: ["[6]-mal"], lab: "4 Kinder" }] },
    { lv: 3, txt: "Und bei 5 Kindern?", cols: 1, items: [{ e: ["[10]-mal"], lab: "5 Kinder" }] },
    { lv: 3, txt: "Tom sagt: „Bei 4 Kindern sind es 12, weil jedes Kind 3 Hände schüttelt: 3 + 3 + 3 + 3.“ Was hat er vergessen?", cols: 1, items: [N("", "Jedes Händeschütteln hat er doppelt gezählt: A mit B ist dasselbe wie B mit A. 12 ist doppelt so viel wie 6.")] },
    { lv: 3, txt: "Lege mit 3 Münzen (1 €, 2 €, 2 €) verschiedene Beträge. Du darfst auch nur eine oder zwei Münzen nehmen. Welche Beträge gehen? Von klein nach groß.", cols: 1, items: [{ e: ["[1] €  [2] €  [3] €  [4] €  [5] €"], lab: "Beträge" }] },
    { lv: 3, txt: "Du hast die Ziffernkarten 1 und 2. Welche Zahlen bis 20 kannst du legen? Du darfst eine oder beide Karten nehmen.", cols: 1, items: [{ e: ["[1]  [2]  [12]"], lab: "Ziffernkarten" }, N("Warum nicht 21?", "21 ist größer als 20.")] },
   ] },
 /* S. 9 */
 { t: "Logik-Rätsel",
   tasks: [
    { lv: 3, txt: "Anna, Ben und Cem haben einen Hund, eine Katze und einen Fisch. Anna hat kein Tier mit Fell. Ben hat keinen Hund. Wer hat welches Tier?", cols: 3, items: [{ choice: { q: "Anna:", opts: ["Hund", "Katze", "Fisch"], ok: 2 }, small: true, lab: "Anna" }, { choice: { q: "Ben:", opts: ["Hund", "Katze", "Fisch"], ok: 1 }, small: true, lab: "Ben" }, { choice: { q: "Cem:", opts: ["Hund", "Katze", "Fisch"], ok: 0 }, small: true, lab: "Cem" }] },
    { lv: 3, txt: "Lea ist größer als Tim. Tim ist größer als Ole. Mia ist kleiner als Ole. Ordne: Tippe zuerst das größte Kind an.", cols: 1, items: [{ ord: ORD(["Lea", "Tim", "Ole", "Mia"], 0, 3), lab: "größte zuerst" }] },
    { lv: 3, txt: "Ich bin eine Zahl zwischen 1 und 20. Ich bin in der Zweierreihe (2, 4, 6, …). Ich bin auch in der Fünferreihe. Ich bin nicht 20.", cols: 1, items: [{ e: ["Ich bin [10]."], lab: "Zahlenrätsel" }] },
    { lv: 3, txt: "Erfinde selbst ein Haustier-Rätsel mit zwei Hinweisen.", cols: 1, items: [N("", "Eigenes Rätsel – ein anderes Kind löst es mit einer Tabelle.", "Mein Rätsel: …")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Ein roter und ein blauer Würfel.", "Wie oft kommt jede Summe vor?"] },
   tasks: [
    { lv: 2, txt: "Fülle die Plus-Tafel aus. Links: roter Würfel, dahinter die Summen mit dem blauen Würfel 1 bis 6.", cols: 2, items: [1, 2, 3, 4, 5, 6].map(r => ({ e: [`🔴 ${r}: ` + [1, 2, 3, 4, 5, 6].map(b => r === 1 ? String(r + b) : `[${r + b}]`).join(" ")], small: true, lab: `Zeile ${r}` })) },
    { lv: 3, txt: "Zähle in der Tafel: Wie oft kommt jede Summe vor?", cols: 1, items: [{ e: ["2: [1]  3: [2]  4: [3]  5: [4]", "6: [5]  7: [6]  8: [5]  9: [4]", "10: [3]  11: [2]  12: [1]"], small: true, lab: "Häufigkeiten" }] },
    { lv: 3, txt: "Was fällt dir auf? Welche Summe kommt am häufigsten?", cols: 1, items: [N("", "Die 7 kommt am häufigsten (6-mal). Nach außen wird es immer 1 weniger. Die gleichen Summen stehen schräg in einer Linie.")] },
    { lv: 3, txt: "Warum kommt die Summe 2 nur einmal vor, die 7 aber 6-mal?", cols: 1, items: [N("", "2 geht nur mit 1 und 1. Bei 7 passt zu jeder Zahl auf dem roten Würfel eine auf dem blauen.")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Du ziehst eine Kugel.", cols: 2, items: [SMU("Die Kugel ist blau.", 1, BEUTEL("bbrg")), SMU("Die Kugel ist gelb.", 2)] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich finde alle Möglichkeiten.", "Ich weiß, welche Würfelsummen es gibt.", "Ich unterscheide sicher, möglich, unmöglich.", "Ich vergleiche Gewinnchancen.", "Ich lese Strichlisten und Diagramme.", "Ich löse Logik-Rätsel."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  smu: { cols: 2, n: 2, gen: () => { const bags = ["rrrr", "bbbb", "rrbb", "rbgy", "rrrb", "ggyy"], s = bags[rnd(0, 5)], k = "rbgy"[rnd(0, 3)], c = [...s].filter(x => x === k).length; return SMU(`Die Kugel ist ${KN[k]}.`, c === s.length ? 0 : c ? 1 : 2, BEUTEL(s)); } },
};
