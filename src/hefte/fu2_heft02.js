/* Fuchsheft 2 (Klasse 2, Forderheft) · Rechen-Forscher Plus und Minus
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft2_Rechen-Forscher_Plus_Minus.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft02", nr: "2", klasse: 2, fuchs: "2", version: 1,
  title: "Rechen-Forscher: Plus und Minus",
  sub: "Entdeckerpäckchen, Zahlendreher, Zahlenketten und Zauberquadrate bis 100",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Die Kinder rechnen viel, aber das Rechnen dient dem Entdecken: Ergebnisse werden verglichen, Muster erkannt und mit Hilfe operativer Veränderungen begründet. Substanzielle Aufgabenformate (Wittmann/Müller), Zahlenraum bis 100."],
    ["Schwerpunkte", "Operationsverständnis Addition/Subtraktion · Argumentieren (Konstanz von Summe und Differenz) · Probleme lösen (Ziffern einsetzen, alle Lösungen finden) · Muster und Strukturen (Zahlenketten, Zauberquadrate)."],
    ["S. 2–5", "Gegensinniges Verändern (Summe bleibt) und gleichsinniges Verändern (Differenz bleibt); Begründung mit Plättchen oder Zahlenstrahl. Lisas Behauptung: Ein Gegenbeispiel genügt. Ziffernkarten: nur 37, 46, 55, 64, 73. Zahlendreher: Differenz = 9 · Unterschied der Ziffern."],
    ["S. 6–10", "Ziffern einsetzen: stellenweise rückwärts denken; 4□ − □3 = 2□ hat 10 Lösungen. Zahlenkette: Zielzahl = a + 2b. Zauberquadrat: +10 je Feld → +30; Verdoppeln → doppelte Zauberzahl. Drei Nachbarzahlen = 3 · Mitte; Zahlendreher-Summen sind Schnapszahlen."],
    ["Interaktive Umsetzung", "Wo es mehrere Lösungen gibt, gibt das Heft eine Reihenfolge oder eine Startzahl vor, damit automatisch geprüft werden kann. Begründungen schreiben die Kinder in ein freies Feld und vergleichen danach mit der Fuchs-Erklärung (wird nicht bewertet). Eigene Aufgaben für andere Kinder bleiben Partneraufgaben."],
  ],
};
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const PCK = (rows, lab) => ({ e: rows, lab });
const SHOW = l => `<div class="sbox" style="font-size:19px;line-height:1.6">${l.join("<br>")}</div>`;
const KT = (a, b, m = "ggbb") => ({ e: [[a, b, a + b, a + 2 * b].map((v, i) => m[i] === "g" ? v : `[${v}]`).join("  →  ")], lab: `Zahlenkette ${a}, ${b}` });
const QD = (g, given, lab) => ({ gt: g.flatMap((r, ri) => r.map((v, ci) => [ri, ci, given.includes(v) ? String(v) : `[${v}]`])), lab });
const M1 = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];

const PAGES = [
 /* S. 2 */
 { t: "Entdeckerpäckchen",
   tasks: [
    { lv: 2, txt: "Rechne. Setze die Päckchen fort.", cols: 3, items: [
      PCK(["34 + 25 = [59]", "35 + 24 = [59]", "36 + 23 = [59]", "37 + 22 = [59]", "[38] + [21] = [59]", "[39] + [20] = [59]"], "Päckchen A"),
      PCK(["52 − 20 = [32]", "53 − 21 = [32]", "54 − 22 = [32]", "55 − 23 = [32]", "[56] − [24] = [32]", "[57] − [25] = [32]"], "Päckchen B"),
      PCK(["9 + 8 = [17]", "19 + 18 = [37]", "29 + 28 = [57]", "39 + 38 = [77]", "[49] + [48] = [97]"], "Päckchen C")] },
    { lv: 3, txt: "Erkläre: Warum bleibt das Ergebnis im ersten Päckchen immer gleich?", cols: 1, items: [N("Die erste Zahl wird immer 1 größer, die zweite 1 kleiner. Was ich vorne dazugebe, nehme ich hinten weg.")] },
    { lv: 3, txt: "Und warum bleibt das Ergebnis im zweiten Päckchen gleich? Es ist doch eine Minusaufgabe.", cols: 1, items: [FT("Denke an zwei Kinder, die beide ein Jahr älter werden. Ihr Altersunterschied bleibt gleich."), N("Beide Zahlen werden 1 größer. Der Abstand zwischen den Zahlen bleibt gleich, also auch das Ergebnis.")] },
    { lv: 3, txt: "Im dritten Päckchen wird das Ergebnis immer um 20 größer. Warum? Kannst du noch eine Aufgabe anhängen?", cols: 1, items: [{ e: ["Nächste Aufgabe: [59] + [58] = [117]"], choice: { q: "Passt sie noch in den Zahlenraum bis 100?", opts: ["Ja", "Nein"], ok: 1 }, small: true, lab: "Päckchen C weiter" }, N("Beide Zahlen werden 10 größer, zusammen 20. Nach 49 + 48 = 97 käme 59 + 58, das ist größer als 100.")] },
    { lv: 3, txt: "Erfinde ein eigenes Entdeckerpäckchen mit vier Aufgaben, bei dem das Ergebnis immer 50 ist. Beginne mit 20 + 30.", cols: 1, items: [PCK(["20 + 30 = 50", "21 + [29] = 50", "22 + [28] = 50", "23 + [27] = 50"], "Päckchen 50")] },
   ], more: "pk" },
 /* S. 3 */
 { t: "Fehler im Päckchen",
   tasks: [
    { lv: 2, txt: "Ein Kind hat dieses Päckchen gerechnet. Ein Ergebnis ist falsch. Tippe es an und verbessere.", cols: 1, items: [{ html: SHOW(["27 + 18 = 45", "28 + 18 = 46", "29 + 18 = 47", "30 + 18 = 49", "31 + 18 = 49"]), choice: { q: "Falsch ist:", opts: ["27 + 18", "28 + 18", "29 + 18", "30 + 18", "31 + 18"], ok: 3 }, e: ["richtig: 30 + 18 = [48]"], small: true, lab: "Fehler A" }] },
    { lv: 2, txt: "Welche Aufgabe passt nicht in das Päckchen? Verbessere sie so, dass es ein schönes Päckchen wird.", cols: 1, items: [{ html: SHOW(["63 − 21 = 42", "63 − 31 = 32", "63 − 41 = 22", "63 − 15 = 48", "63 − 61 = 2"]), choice: { q: "Passt nicht:", opts: ["63 − 21", "63 − 31", "63 − 41", "63 − 15", "63 − 61"], ok: 3 }, e: ["Statt 63 − 15 passt: 63 − [51] = [12]"], small: true, lab: "Fehler B" }] },
    { lv: 3, txt: "Lisa: „Wenn ich bei einer Plusaufgabe beide Zahlen um 1 größer mache, bleibt das Ergebnis gleich.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja", "Nein"], ok: 1 }, e: ["Beispiel: 20 + 30 = [50], aber 21 + 31 = [52]"], small: true, lab: "Lisa" }, N("Nein. Das Ergebnis wird 2 größer. Gleich bleibt es nur bei Minusaufgaben.", "Begründe …")] },
    { lv: 3, txt: "Bei einer Minusaufgabe wird die erste Zahl 10 größer und die zweite Zahl 10 kleiner. Was passiert mit dem Ergebnis?", cols: 1, items: [{ e: ["50 − 20 = [30]", "60 − 10 = [50]", "Das Ergebnis wird [20] größer."], small: true, lab: "Minus gegensinnig" }, N("10 mehr, von dem ich 10 weniger wegnehme: zusammen 20 mehr.", "Erkläre …")] },
   ], more: "pk" },
 /* S. 4 */
 { t: "Ziffernkarten-Aufgaben",
   tip: { l: ["Lege mit den Karten zwei zweistellige Zahlen und rechne sie plus. Jede Karte nur einmal!"], eq: `${ZK(1234)}<br>12 + 34 = 46` },
   tasks: [
    { lv: 2, txt: "Finde das größte und das kleinste Ergebnis.", cols: 1, items: [FT("Wo müssen die großen Ziffern liegen: bei den Zehnern oder bei den Einern?"), { e: ["größtes Ergebnis: [73]   kleinstes Ergebnis: [37]"], small: true, lab: "größtes und kleinstes" }] },
    { lv: 3, txt: "Finde vier verschiedene Aufgaben mit dem Ergebnis 55. Die erste Zahl ist immer die kleinere. Schreibe sie von klein nach groß.", cols: 2, items: [{ e: ["[12] + [43] = 55"] }, { e: ["[13] + [42] = 55"] }, { e: ["[21] + [34] = 55"] }, { e: ["[24] + [31] = 55"] }] },
    { lv: 3, txt: "Welche Ergebnisse sind überhaupt möglich? Schreibe alle von klein nach groß auf.", cols: 1, items: [{ e: [LIST([37, 46, 55, 64, 73])], choice: { q: "Die Ergebnisse springen immer um", opts: ["9", "10", "11"], ok: 0 }, small: true, lab: "alle Ergebnisse" }] },
    { lv: 3, txt: "Can: „Ich lege die Karten so, dass 50 herauskommt.“", cols: 1, items: [{ choice: { q: "Geht das?", opts: ["Ja", "Nein"], ok: 1 } }, N("Nein. Es gibt nur die Ergebnisse 37, 46, 55, 64 und 73. 50 ist nicht dabei.", "Begründe …")] },
    { lv: 3, txt: "Jetzt rechnest du minus. Finde mit denselben vier Karten das größte und das kleinste Ergebnis.", cols: 1, items: [{ e: ["größtes: [43] − [12] = [31]", "kleinstes Ergebnis: [7]"], small: true, lab: "Minus" }, N("Groß: vorne der größte Zehner, hinten der kleinste. Klein: Die Zehner liegen nah beieinander (3 und 2), und die erste Zahl hat kleine Einer: 31 − 24 = 7.", "Wie bist du vorgegangen?")] },
   ], more: "karten" },
 /* S. 5 */
 { t: "Zahlendreher",
   tip: { l: ["73 und 37 sind Zahlendreher: Die Ziffern tauschen ihre Plätze."] },
   tasks: [
    { lv: 2, txt: "Ziehe immer die kleinere von der größeren Zahl ab.", cols: 3, items: [[73, 37], [52, 25], [91, 19], [64, 46], [85, 58], [41, 14]].map(([a, b]) => ({ e: [`${a} − ${b} = [${a - b}]`] })) },
    { lv: 3, txt: "Vergleiche die Ergebnisse. Was fällt dir auf?", cols: 1, items: [{ choice: { q: "Alle Ergebnisse stehen in der", opts: ["9er-Reihe", "10er-Reihe", "5er-Reihe"], ok: 0 }, small: true }, N("Wenn die Ziffern um 3 auseinanderliegen (5 und 2), kommt 27 = 3 · 9 heraus.", "Was fällt dir noch auf?")] },
    { lv: 3, txt: "Finde alle Zahlendreher-Aufgaben mit dem Ergebnis 27 (von klein nach groß).", cols: 3, items: [FT("Schau dir die Aufgaben oben mit dem Ergebnis 27 an. Was haben die Ziffern gemeinsam?"), ...[41, 52, 63, 74, 85, 96].map(a => ({ e: [`[${a}] − [${(a % 10) * 10 + Math.floor(a / 10)}] = 27`] }))] },
    { lv: 3, txt: "Welche Zahlendreher-Aufgabe hat das größte Ergebnis?", cols: 1, items: [{ e: ["[91] − [19] = [72]"], lab: "größter Zahlendreher" }, N("9 und 1 liegen am weitesten auseinander (8). 90 − 09 geht nicht, 09 ist keine zweistellige Zahl.", "Begründe …")] },
    { lv: 3, txt: "Sage das Ergebnis vorher, ohne zu rechnen. Prüfe danach.", cols: 3, items: [[83, 38], [92, 29], [65, 56]].map(([a, b]) => ({ e: [`${a} − ${b} = [${a - b}]`] })) },
   ], more: "dreh" },
 /* S. 6 */
 { t: "Ziffern einsetzen",
   tasks: [
    { lv: 2, txt: "Setze die fehlenden Ziffern ein. Prüfe mit der Umkehraufgabe.", cols: 2, items: [FT("Fange bei den Einern an. Gibt es einen Übertrag?"), { e: ["3[7] + [2]6 = 63"] }, { e: ["4[7] + [3]5 = 82"] }, { e: ["[6]6 − 2[8] = 38"] }, { e: ["7[3] − [3]4 = 39"] }] },
    { lv: 3, txt: "Bei 4□ − □3 = 2□ gibt es mehrere Lösungen. Finde zu jeder ersten Zahl die passende Aufgabe.", cols: 2, items: [...range(0, 9).map(x => { const s = x < 3 ? 13 : 23; return { e: [`4${x} − [${s}] = [${40 + x - s}]`] }; }), { e: ["Es gibt [10] Lösungen."] }] },
    { lv: 3, txt: "Lege mit 2, 3, 5, 6 eine Minusaufgabe □□ − □□ mit einem möglichst kleinen Ergebnis.", cols: 1, items: [{ html: ZK(2356), e: ["kleinstes Ergebnis: [9]"], small: true }, N("Die Zehner sollen nah beieinander sein (6 und 5). Die erste Zahl bekommt die kleine Einerziffer: 62 − 53 = 9. Auch 35 − 26 = 9 geht.", "Meine Aufgabe: …")] },
    { lv: 3, txt: "Erfinde selbst eine Aufgabe mit fehlenden Ziffern, die genau eine Lösung hat. Tausche mit einem anderen Kind.", cols: 1, items: [N("Zum Beispiel: 5□ + □4 = 81 → 57 + 24. Prüfe: Geht wirklich nur eine Ziffer?", "Meine Aufgabe: …")] },
   ], more: "ziff" },
 /* S. 7 */
 { t: "Zahlenketten",
   tip: { l: ["Du wählst zwei Startzahlen. Dann rechnest du immer die zwei Zahlen davor zusammen.", "Die letzte Zahl ist die Zielzahl."], eq: "5 → 10 → 15 → 25" },
   tasks: [
    { lv: 2, txt: "Fülle die Zahlenketten aus.", cols: 2, items: [KT(3, 8), KT(10, 15), KT(9, 7), KT(8, 12)] },
    { lv: 3, txt: "Finde Zahlenketten mit der Zielzahl 30. Die erste Startzahl ist schon da.", cols: 2, items: [2, 4, 10, 28].map(a => KT(a, (30 - a) / 2, "gbbg")) },
    { lv: 3, txt: "Was passiert mit der Zielzahl, wenn die erste Startzahl 1 größer wird? Und wenn die zweite Startzahl 1 größer wird?", cols: 1, items: [KT(5, 10, "ggbb"), KT(6, 10, "ggbb"), KT(5, 11, "ggbb"), { choice: { q: "Erste Startzahl +1 → Zielzahl", opts: ["+1", "+2", "+3"], ok: 0 } }, { choice: { q: "Zweite Startzahl +1 → Zielzahl", opts: ["+1", "+2", "+3"], ok: 1 } }, N("Die zweite Startzahl steckt zweimal in der Zielzahl, die erste nur einmal.", "Erkläre …")] },
    { lv: 3, txt: "Wie viele Zahlenketten mit der Zielzahl 20 gibt es? (Startzahlen sind nicht 0.)", cols: 1, items: [FT("Beginne mit der zweiten Startzahl 1, dann 2, dann 3 …"), { e: ["Es gibt [9] Ketten."] }] },
   ], more: "kette" },
 /* S. 8 */
 { t: "Geschickt rechnen",
   tasks: [
    { lv: 2, txt: "Mia: „46 + 29 rechne ich so: 46 + 30 − 1 = 75.“ Rechne wie Mia.", cols: 2, items: [[38, 19], [57, 39], [64, 28], [25, 49]].map(([a, b]) => { const r = Math.ceil(b / 10) * 10; return { e: [`${a} + ${b} = ${a} + ${r} − ${r - b} = [${a + b}]`], small: true }; }) },
    { lv: 2, txt: "Welche Aufgaben haben dasselbe Ergebnis wie 58 + 27? Tippe an, ohne zu rechnen.", cols: 3, items: [["60 + 25", 1], ["57 + 28", 1], ["50 + 35", 1], ["59 + 27", 0], ["48 + 37", 1], ["68 + 17", 1]].map(([t, j]) => ({ e: [t], choice: { q: "", opts: ["gleich", "nicht gleich"], ok: j ? 0 : 1 }, lab: t })) },
    { lv: 3, txt: "Tom: „72 − 38 rechne ich als 74 − 40.“ Warum darf Tom das? Rechne dann wie Tom.", cols: 1, items: [N("Er macht beide Zahlen 2 größer. Der Unterschied bleibt gleich. Mit 40 ist es leichter.", "Warum darf Tom das?"), { e: ["63 − 29 = [64] − [30] = [34]", "81 − 47 = [84] − [50] = [34]"], small: true, lab: "wie Tom" }] },
    { lv: 3, txt: "Erfinde zwei Aufgaben, die man gut wie Mia rechnen kann, und zwei, die man gut wie Tom rechnen kann.", cols: 1, items: [N("Mia: 37 + 19, 45 + 38 (die zweite Zahl liegt nah an einem Zehner). Tom: 53 − 28, 91 − 39.", "Mia: …   Tom: …")] },
    { lv: 3, txt: "Ali: „83 − 29 rechne ich so: 83 − 30 − 1.“ Ali kommt auf 52.", cols: 1, items: [{ choice: { q: "Was hat Ali falsch gemacht?", opts: ["Er muss 1 wieder dazurechnen, nicht noch 1 wegnehmen.", "Er hätte 83 − 20 rechnen müssen.", "Ali hat alles richtig gemacht."], ok: 0 }, e: ["83 − 29 = 83 − 30 + [1] = [54]"], small: true, lab: "Ali" }] },
   ], more: "mia" },
 /* S. 9 */
 { t: "Zauberquadrate",
   tip: { l: ["In einem Zauberquadrat ergeben alle Zeilen, alle Spalten und die beiden Diagonalen dieselbe Zahl.", "Das ist die Zauberzahl."] },
   tasks: [
    { lv: 2, txt: "Prüfe: Ist das ein Zauberquadrat? Wie heißt die Zauberzahl?", cols: 2, items: [QD(M1, M1.flat(), "Zauberquadrat 1"), { choice: { q: "Zauberquadrat?", opts: ["Ja", "Nein"], ok: 0 }, e: ["Zauberzahl: [15]"] }] },
    { lv: 2, txt: "Jetzt wurde zu jeder Zahl 10 dazugerechnet. Fülle aus und finde die Zauberzahl.", cols: 2, items: [QD(M1.map(r => r.map(v => v + 10)), [12, 15, 18], "Zauberquadrat +10"), { e: ["Zauberzahl: [45]"] }] },
    { lv: 3, txt: "Die Zauberzahl ist um 30 größer geworden, nicht um 10. Erkläre, warum.", cols: 1, items: [N("In jeder Zeile stehen drei Zahlen. Jede ist 10 größer, also zusammen 3 · 10 = 30 mehr.")] },
    { lv: 3, txt: "Hier ist die Zauberzahl 60. Fülle das Zauberquadrat aus.", cols: 1, items: [FT("Suche eine Linie, in der nur noch eine Zahl fehlt."), QD([[17, 22, 21], [24, 20, 16], [19, 18, 23]], [17, 22, 20], "Zauberzahl 60")] },
    { lv: 3, txt: "Verdopple jede Zahl im ersten Zauberquadrat. Ist es noch ein Zauberquadrat? Wie heißt die Zauberzahl?", cols: 2, items: [QD(M1.map(r => r.map(v => 2 * v)), [], "verdoppelt"), { choice: { q: "Zauberquadrat?", opts: ["Ja", "Nein"], ok: 0 }, e: ["Zauberzahl: [30]"] }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite: Nachbarzahlen",
   tasks: [
    { lv: 2, txt: "Rechne drei Nachbarzahlen zusammen.", cols: 2, items: [4, 10, 20, 31].map(m => ({ e: [`${m - 1} + ${m} + ${m + 1} = [${3 * m}]`] })) },
    { lv: 2, txt: "", cols: 1, items: [{ choice: { q: "Das Ergebnis ist immer", opts: ["3-mal die mittlere Zahl", "doppelt so groß wie die erste Zahl", "eine Zehnerzahl"], ok: 0 } }] },
    { lv: 3, txt: "Finde die drei Nachbarzahlen.", cols: 1, items: [{ e: ["[14] + [15] + [16] = 45"] }, { e: ["[23] + [24] + [25] = 72"] }] },
    { lv: 3, txt: "Kann 50 die Summe von drei Nachbarzahlen sein?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 }, e: ["15 + 16 + 17 = [48]   16 + 17 + 18 = [51]"], small: true, lab: "Summe 50" }, N("Nein. 50 liegt dazwischen. 50 ist keine Zahl der 3er-Reihe.", "Begründe …")] },
    { lv: 3, txt: "Rechne Zahlendreher plus. Was fällt dir auf?", cols: 2, items: [[23, 32], [14, 41], [36, 63], [27, 72]].map(([a, b]) => ({ e: [`${a} + ${b} = [${a + b}]`] })).concat([{ choice: { q: "Es kommen … heraus.", opts: ["Schnapszahlen", "Zehnerzahlen", "ungerade Zahlen"], ok: 0 } }]) },
    { lv: 3, txt: "Rechne zwei Nachbarzahlen zusammen. Ist das Ergebnis immer gerade oder immer ungerade?", cols: 2, items: [[3, 4], [7, 8], [20, 21], [36, 37]].map(([a, b]) => ({ e: [`${a} + ${b} = [${a + b}]`] })).concat([{ choice: { q: "Immer", opts: ["gerade", "ungerade"], ok: 1 } }, N("Eine der beiden Zahlen ist gerade, die andere ungerade. Zusammen bleibt immer einer übrig.", "Warum?")]) },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Setze das Päckchen fort.", cols: 1, items: [PCK(["45 + 32 = [77]", "46 + 31 = [77]", "[47] + [30] = [77]"], "Check Päckchen")] },
    { lv: 2, txt: "Zahlendreher: Sage das Ergebnis vorher.", cols: 2, items: [{ e: ["74 − 47 = [27]"] }, { e: ["81 − 18 = [63]"] }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich finde Muster in Entdeckerpäckchen und setze sie fort.", "Ich kann erklären, warum ein Ergebnis gleich bleibt.", "Ich finde Fehler in Päckchen und verbessere sie.", "Ich setze fehlende Ziffern ein und prüfe meine Lösung.", "Ich finde bei Zahlenketten und Zauberquadraten mehrere Lösungen.", "Ich rechne geschickt wie Mia und Tom."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  pk: { cols: 1, n: 1, gen: () => { const a = rnd(21, 45), b = rnd(21, 45), s = pick([1, -1]); return PCK(range(0, 3).map(i => i < 3 ? `${a + i} + ${b - i} = [${a + b}]` : `[${a + i}] + [${b - i}] = [${a + b}]`), "Päckchen"); } },
  karten: { cols: 2, n: 2, gen: () => { const [a, b] = pick([[12, 43], [13, 42], [21, 34], [14, 32], [23, 41]]); return { e: [`${a} + ${b} = [${a + b}]`] }; } },
  dreh: { cols: 3, n: 3, gen: () => { const z = rnd(2, 9), e = rnd(1, z - 1); return { e: [`${10 * z + e} − ${10 * e + z} = [${9 * (z - e)}]`] }; } },
  ziff: { cols: 2, n: 2, gen: () => { const a = rnd(2, 5) * 10 + rnd(3, 9), b = rnd(1, 4) * 10 + rnd(3, 9), s = a + b; const as = String(a), bs = String(b); return { e: [`${as[0]}[${as[1]}] + [${bs[0]}]${bs[1]} = ${s}`] }; } },
  kette: { cols: 2, n: 2, gen: () => KT(rnd(2, 15), rnd(2, 15)) },
  mia: { cols: 2, n: 2, gen: () => { const a = rnd(21, 59), b = 10 * rnd(1, 3) + 9; return { e: [`${a} + ${b} = ${a} + ${b + 1} − 1 = [${a + b}]`], small: true }; } },
};
