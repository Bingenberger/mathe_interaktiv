/* Klasse 3 · Heft 19 F · Sachrechnen: Mal und Geteilt (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Multiplizieren_Dividieren/Heft19F_Sachrechnen_Mal_und_Geteilt_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft19f", nr: "19 F", klasse: 3, version: 1,
  title: "Sachrechnen: Mal und Geteilt",
  sub: "Bild, Frage, Rechnung, Antwort · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Gleich viele, mehrmals? Dann mal. Gerecht verteilen? Dann geteilt.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Texte können mit dem Lautsprecher vorgelesen werden."],
    ["Aufbau", "Mal- und Geteilt-Geschichten mit Bild → Frage, Rechnung, Antwort mit kleinen Zahlen → Herbstfest mal und geteilt → Preistabelle lesen → Kinderpreis als Hälfte → Karten fürs Musical → Mal oder geteilt entscheiden."],
    ["Typische Hürden", "Viele Kinder rechnen mit den Zahlen im Text, ohne die Situation zu verstehen. Lassen Sie die Geschichte nacherzählen oder ein Bild malen, bevor gerechnet wird. Die Frage ‚Gleich viele, mehrmals?‘ oder ‚gerecht verteilen?‘ hilft bei der Entscheidung mal oder geteilt."],
    ["Interaktive Umsetzung", "Antwortsätze sind vorgegeben, das Kind ergänzt die Zahlen. „Mal oder geteilt?“ wird angetippt. Das Bild zu 3 · 5 malen bleibt eine Partneraufgabe auf Papier."],
  ],
};
const MU = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} · ${p(b, "b")} = ${p(a * b, "r")}`; };
const DV = (a, b, show = "ab") => { const p = (v, k) => show.includes(k) ? String(v) : `[${v}]`; return `${p(a, "a")} : ${p(b, "b")} = ${p(a / b, "r")}`; };
const LM = list => list.map(([a, b]) => ({ e: [MU(a, b)] }));
const LD = list => list.map(([a, b]) => ({ e: [DV(a, b)] }));
const TELLER = (n, k, ex) => ({ grp: GRP("teller", "🍎", Array(n).fill(k)), e: [ex ? `${n} Teller mit je ${k} Äpfeln: ${MU(n, k, "abr")}` : `${n} Teller mit je ${k} Äpfeln: [${n}] · [${k}] = [${n * k}]`], ex, lab: `Teller ${n} · ${k}` });
const KEKSE = (a, k, ex) => ({ grp: GRP("teller", "🍪", Array(k).fill(a / k)), e: [ex ? `${a} Kekse an ${k} Kinder: ${DV(a, k, "abr")}` : `${a} Kekse an ${k} Kinder: [${a}] : [${k}] = [${a / k}]`], ex, lab: `Kekse ${a} : ${k}` });
const TXT = t => `<div class="sbox">${t}</div>`;
const FRA = (t, f, rech, ant) => ({ html: TXT(t), e: [`Frage: ${f}`, `Lösung: ${rech}`, `Antwort: ${ant}`], small: true, lab: t });
const PREISE = [[1, 48], [2, 44], [3, 40], [4, 36], [5, 32], [6, 28], [7, 22], [8, 18], [9, 12]];
const TAB = `<table class="tabw"><tr><th>Platzkategorie</th><th>Erwachsene</th><th>Kinder (bis 14 Jahre)</th></tr>${PREISE.map(([k, e]) => `<tr><td>${k}</td><td>${e} €</td><td>${e / 2} €</td></tr>`).join("")}</table>`;
const MOG = (t, mal, r, u = "") => ({ html: TXT(t), choice: { q: "", opts: ["mal", "geteilt"], ok: mal ? 0 : 1, hint: "Gleich viele, mehrmals? Dann mal. Verteilen oder aufteilen? Dann geteilt." }, e: [`Ergebnis: [${r}]${u}`], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Mal-Geschichten",
   tip: { l: ["Gleich viele auf jedem Teller: Ich rechne mal."], vis: { grp: GRP("teller", "🍎", [4, 4, 4]) }, r: ["3 Teller mit je 4 Äpfeln. 3 · 4 = 12"] },
   tasks: [
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 2, items: [[3, 4], [2, 5], [6, 3], [4, 2]].map(([n, k], i) => TELLER(n, k, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: LM([[6, 3], [3, 8], [9, 6], [6, 5], [8, 4], [3, 5]]) },
    { lv: 2, txt: "", cols: 3, items: LM([[3, 2], [4, 8], [6, 6], [6, 7], [5, 3], [3, 3], [7, 3], [8, 9], [2, 5]]) },
   ], more: "mal" },
 /* S. 3 */
 { t: "Geteilt-Geschichten",
   tip: { l: ["Gerecht verteilen: Ich rechne geteilt."], eq: "12 Kekse an 3 Kinder<br>12 : 3 = 4", r: ["Jedes Kind bekommt 4 Kekse."] },
   tasks: [
    { lv: 1, txt: "Verteile gerecht. Schreibe die Geteiltaufgabe.", cols: 2, items: [[12, 3], [10, 2], [15, 5], [16, 4]].map(([a, k], i) => KEKSE(a, k, i === 0)) },
    { lv: 1, txt: "Rechne.", cols: 3, items: LD([[8, 2], [27, 9], [20, 5], [14, 7], [54, 6], [70, 7]]) },
    { lv: 2, txt: "", cols: 3, items: LD([[18, 2], [24, 6], [72, 8], [20, 2], [40, 5], [35, 7]]) },
   ], more: "geteilt" },
 /* S. 4 */
 { t: "Herbstfest: Mal",
   tip: { l: ["Frage, Rechnung, Antwort."], eq: "🎃 6 · 4 = 24", r: ["Die Antwort ist ein ganzer Satz."] },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FRA("Beim Herbstfest stehen 6 Bänke. Auf jeder Bank sitzen 4 Kinder.", "Wie viele Kinder sitzen auf den Bänken?", "[6] · [4] = [24]", "Auf den Bänken sitzen [24] Kinder."),
      FRA("Es gibt 5 Kisten Apfelsaft. In jeder Kiste sind 6 Flaschen.", "Wie viele Flaschen sind es?", "[5] · [6] = [30]", "Es sind [30] Flaschen."),
      FRA("Am Waffelstand gibt es 7 Teller mit je 8 Waffeln.", "Wie viele Waffeln sind es?", "[7] · [8] = [56]", "Es sind [56] Waffeln."),
      FRA("Beim Kürbisschnitzen sitzen 9 Gruppen mit je 10 Kindern.", "Wie viele Kinder sind es?", "[9] · [10] = [90]", "Es sind [90] Kinder.")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[10, 4], [4, 3], [7, 7], [3, 5], [3, 9], [2, 8]]) },
   ], more: "mal" },
 /* S. 5 */
 { t: "Herbstfest: Geteilt",
   tip: { l: ["Gleich viele in jede Gruppe: Ich rechne geteilt."], eq: "Gesamt : Anzahl der Gruppen" },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FRA("Die Hausmeisterin hat 24 Flaschen Kakao. In einen Kasten passen 6 Flaschen.", "Wie viele Kästen braucht sie?", "[24] : [6] = [4]", "Sie braucht [4] Kästen."),
      FRA("Für Lesezeichen hat die Klasse 32 Bänder. Für ein Lesezeichen braucht man 4 Bänder.", "Wie viele Lesezeichen kann man basteln?", "[32] : [4] = [8]", "Man kann [8] Lesezeichen basteln."),
      FRA("Am Waffelstand wurden 30 € eingenommen. Eine Waffel kostet 3 €.", "Wie viele Waffeln wurden verkauft?", "[30] : [3] = [10]", "Es wurden [10] Waffeln verkauft."),
      FRA("48 Kastanien werden auf 8 Tische verteilt.", "Wie viele Kastanien liegen auf jedem Tisch?", "[48] : [8] = [6]", "Auf jedem Tisch liegen [6] Kastanien.")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LD([[56, 8], [24, 4], [27, 9], [28, 4], [18, 2], [70, 10]]) },
   ], more: "geteilt" },
 /* S. 6 */
 { t: "Preise lesen",
   tasks: [
    { lv: 1, txt: "Lies die Preise in der Tabelle ab.", cols: 1, items: [{ html: TAB }] },
    { lv: 1, txt: "Was kostet eine Karte?", cols: 2, items: [["Erwachsene", 1, 48], ["Kinder", 1, 24], ["Erwachsene", 6, 28], ["Kinder", 6, 14], ["Erwachsene", 9, 12], ["Kinder", 4, 18]].map(([w, k, p]) => ({ e: [`${w}, Kategorie ${k}: [${p}] €`], small: true })) },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[9, 1], [1, 9], [5, 10], [10, 2], [1, 1], [5, 1]]) },
   ], more: "mal" },
 /* S. 7 */
 { t: "Die Hälfte",
   tip: { l: ["Kinder zahlen die Hälfte."], eq: "Hälfte von 28 € = 14 €<br>28 : 2 = 14" },
   tasks: [
    { lv: 1, txt: "Trage die Kinderpreise ein.", tables: [{ head: ["Platzkategorie", "Erwachsene", "Kinder (bis 14 Jahre)"], ex: [0], rows: PREISE.map(([k, e]) => [String(k), `${e} €`, `[${e / 2}] €`]) }] },
    { lv: 1, txt: "Halbiere.", cols: 3, items: LD([[48, 2], [44, 2], [40, 2], [36, 2], [32, 2], [22, 2]]) },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[2, 3], [5, 1], [8, 2], [10, 1], [9, 1], [5, 2]]) },
   ], more: "geteilt" },
 /* S. 8 */
 { t: "Karten fürs Musical",
   tip: { l: ["Die Preise stehen in der Tabelle."], eq: "Erwachsene, Kategorie 6: 28 €<br>Kinder, Kategorie 6: 14 €" },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FRA("Emil kauft 3 Kinderkarten der Platzkategorie 6. Eine Karte kostet 14 €.", "Wie viel bezahlt Emil?", "[3] · [14] € = [42] €", "Emil bezahlt [42] €."),
      FRA("Mia kauft 4 Kinderkarten der Platzkategorie 9. Eine Karte kostet 6 €.", "Wie viel bezahlt Mia?", "[4] · [6] € = [24] €", "Mia bezahlt [24] €."),
      FRA("Frau Schuster bezahlt für 2 Erwachsenenkarten 56 €.", "Wie viel kostet eine Karte?", "[56] € : [2] = [28] €", "Eine Karte kostet [28] €."),
      FRA("Ein Chor kauft 5 Erwachsenenkarten der Platzkategorie 7. Eine Karte kostet 22 €.", "Wie viel kostet es?", "[5] · [22] € = [110] €", "Es kostet [110] €.")] },
    { lv: 2, txt: "Rechne.", cols: 3, items: LM([[7, 8], [7, 9], [4, 9], [2, 4], [4, 7], [7, 6]]) },
   ], more: "mal" },
 /* S. 9 */
 { t: "Mal oder geteilt?",
   tasks: [
    { lv: 1, txt: "Mal oder geteilt? Tippe an und rechne.", cols: 2, items: [MOG("4 Teller mit je 5 Keksen. Wie viele Kekse?", 1, 20), MOG("20 Kekse an 4 Kinder. Wie viele für jedes?", 0, 5), MOG("3 Packungen mit je 6 Eiern. Wie viele Eier?", 1, 18), MOG("18 Eier in Packungen zu 6. Wie viele Packungen?", 0, 3), MOG("Ein Ticket kostet 8 €. Was kosten 2 Tickets?", 1, 16, " €"), MOG("16 € für 2 Tickets. Was kostet ein Ticket?", 0, 8, " €")] },
    { lv: 3, txt: "Partneraufgabe: Male auf Papier ein Bild zu 3 · 5. Dein Partnerkind schreibt die Aufgabe.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
    { lv: 2, txt: "Rechne.", cols: 3, items: [...LM([[7, 4], [7, 5], [2, 9]]), ...LD([[25, 5], [45, 5], [9, 3]])] },
   ], more: "mix" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 1, items: [TELLER(3, 5)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [
      FRA("In einer Kiste sind 8 Äpfel. Es gibt 4 Kisten.", "Wie viele Äpfel sind es?", "[4] · [8] = [32]", "Es sind [32] Äpfel."),
      FRA("30 Kinder werden in 5 gleich große Gruppen eingeteilt.", "Wie viele Kinder sind in einer Gruppe?", "[30] : [5] = [6]", "In einer Gruppe sind [6] Kinder."),
      FRA("Tom kauft 2 Kinderkarten der Platzkategorie 3. Eine Karte kostet 20 €.", "Wie viel bezahlt Tom?", "[2] · [20] € = [40] €", "Tom bezahlt [40] €.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich entscheide: mal oder geteilt.", "Ich lese Preise aus der Tabelle.", "Ich schreibe Frage, Rechnung und Antwort."] },
   ] },
];

const DING = [["Teller", "Äpfeln", "Äpfel"], ["Tüten", "Bonbons", "Bonbons"], ["Kisten", "Flaschen", "Flaschen"]];
const MORE = {
  mal: { cols: 3, gen: () => ({ e: [MU(rnd(2, 10), rnd(2, 10))] }) },
  geteilt: { cols: 3, gen: () => { const b = rnd(2, 9); return { e: [DV(b * rnd(2, 10), b)] }; } },
  mix: { cols: 2, n: 2, gen: () => { const [c, d, p] = pick(DING), a = rnd(2, 9), k = rnd(2, 9); return Math.random() < .5 ? MOG(`${a} ${c} mit je ${k} ${d}. Wie viele ${p}?`, 1, a * k) : MOG(`${a * k} ${p} gerecht auf ${a} ${c} verteilt. Wie viele in jede?`, 0, k); } },
};
