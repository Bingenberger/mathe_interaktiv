/* Fuchsheft 1 (Klasse 2, Forderheft) · Zahlen-Detektive
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft1_Zahlen-Detektive.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft01", nr: "1", klasse: 2, fuchs: "2", version: 1,
  title: "Zahlen-Detektive",
  sub: "Ziffern, Stellenwerte und Zahlenrätsel im Zahlenraum bis 100",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Das Heft vertieft das Stellenwertverständnis, ohne den Zahlenraum zu erweitern. Die Kinder arbeiten mit Ziffern, Stellenwerttafel, Hundertertafel und Zahlenstrahl und müssen dabei systematisch vorgehen, Vollständigkeit begründen und Aussagen prüfen."],
    ["Schwerpunkte", "Zahlvorstellungen (Leitidee Zahlen und Operationen) · Probleme lösen: systematisch probieren, alle Lösungen finden · Argumentieren: Vermutungen prüfen, begründen oder widerlegen · Darstellen: Stellenwerttafel, Hundertertafel, Zahlenstrahl."],
    ["S. 2–4", "Vollständigkeit begründen lassen: „Woher weißt du, dass es keine weiteren gibt?“ Ziffernkarten: 4 · 3 = 12 Zahlen; Ausblick 5 · 4 = 20. Ziffernsumme s ≤ 9: s + 1 Zahlen; ab s = 10 nur noch 19 − s."],
    ["S. 5–7", "n Plättchen → n + 1 Zahlen (bis 9); bei 10 bricht das Muster. E → Z verschieben: +10 − 1 = +9. Plus-Ausschnitt: Summe = 5 · Mitte. Zahlenstrahl: Mitte durch Halbieren des Abstands."],
    ["S. 8–10", "Operative Beziehungen der Tafel (↓ = +10). Toms Fehler ist rechnerisch korrekt, aber mit der Tafelstruktur nicht vereinbar. Forscherkonferenz: Diagonalen als +11 bzw. +9."],
    ["Interaktive Umsetzung", "Zahlen werden in Kästchen eingetragen (bei „alle finden“ der Größe nach). Begründungen schreiben die Kinder in ein freies Feld; danach können sie eine Beispiel-Erklärung des Fuchses aufdecken. Freie Texte werden nicht bewertet und nur auf dem Gerät gespeichert. Eigene Rätsel und Ausschnitte für andere Kinder bleiben Partneraufgaben."],
  ],
};
const ZK = s => [...String(s)].map(d => `<span class="zk">${d}</span>`).join(" ");
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const H100 = (col = {}) => { let s = '<table class="h100">'; for (let r = 0; r < 10; r++) { s += "<tr>"; for (let c = 1; c <= 10; c++) { const n = 10 * r + c; s += `<td${col[n] ? ` style="background:${col[n]}"` : ""}>${n}</td>`; } s += "</tr>"; } return s + "</table>"; };
const MARK = (ns, c, base = {}) => { const o = { ...base }; ns.forEach(n => o[n] = c); return o; };
const QS = n => [...String(n)].reduce((a, d) => a + +d, 0);
const GL = range(1, 9).map(d => 11 * d), Z10 = range(19, 91).filter(n => QS(n) === 10), Z9 = range(9, 90).filter(n => QS(n) === 9);
const LAGE = ["auf einer schrägen Linie von oben links nach unten rechts", "auf einer schrägen Linie von oben rechts nach unten links", "in einer Spalte untereinander"];
const MINI = rows => `<table class="h100 mini">${rows.map(r => `<tr>${r.map(x => `<td${x ? "" : ' class="leer"'}>${x || ""}</td>`).join("")}</tr>`).join("")}</table>`;

const PAGES = [
 /* S. 2 */
 { t: "Ziffernkarten",
   tip: { l: ["Mit Ziffernkarten kannst du Zahlen legen."], eq: `${ZK(27)} → 27 oder 72` },
   tasks: [
    { lv: 2, txt: "Lege mit den Karten 3, 5, 8 alle zweistelligen Zahlen. Schreibe sie der Größe nach auf.", cols: 1, items: [{ html: ZK(358), e: [LIST([35, 38, 53, 58, 83, 85], " < ")], lab: "Karten 3 5 8" }] },
    { lv: 2, txt: "Lege mit 2, 7, 9 die größte und die kleinste zweistellige Zahl. Wie groß ist der Unterschied?", cols: 1, items: [{ html: ZK(279), e: ["größte Zahl: [97]   kleinste Zahl: [27]   Unterschied: [70]"], small: true }] },
    { lv: 3, txt: "Lege mit 0, 4, 7 alle zweistelligen Zahlen (der Größe nach). Warum findest du weniger Zahlen als in Aufgabe 1?", cols: 1, items: [{ html: ZK("047"), e: [LIST([40, 47, 70, 74], " < ")], choice: { q: "Warum?", opts: ["Die 0 darf nicht vorne stehen.", "Die 0 ist zu klein.", "Die 7 ist zu groß."], ok: 0 }, small: true, lab: "Karten 0 4 7" }] },
    { lv: 3, txt: "Jetzt hast du vier Karten: 1, 2, 3, 4. Finde alle zweistelligen Zahlen. Schreibe sie der Größe nach auf.", cols: 1, items: [FT("Schreibe zuerst alle Zahlen mit der 1 vorne auf, dann alle mit der 2 vorne …"), { html: ZK(1234), e: [LIST([12, 13, 14, 21, 23, 24]), LIST([31, 32, 34, 41, 42, 43]), "Ich habe [12] Zahlen gefunden. Mit fünf Karten 1 bis 5 wären es [20] Zahlen."], small: true, lab: "Karten 1 2 3 4" }] },
    { lv: 3, txt: "Mit 5, 5, 2 findet Emma nur drei Zahlen. Welche? Warum sind es nicht sechs wie in Aufgabe 1?", cols: 1, items: [{ html: ZK(552), e: [LIST([25, 52, 55])], small: true, lab: "Karten 5 5 2" }, N("", "Die zwei Fünfen sehen gleich aus. 52 und 52 ist dieselbe Zahl, sie zählt nur einmal.")] },
   ], more: "karten" },
 /* S. 3 */
 { t: "Zahlenrätsel",
   tasks: [
    { lv: 2, txt: "Löse die Rätsel. Manche haben mehr als eine Lösung. Schreibe dann alle von klein nach groß.", cols: 2, items: [
      { html: '<div class="sbox">Ich bin größer als 40 und kleiner als 60. Meine Einerziffer ist doppelt so groß wie meine Zehnerziffer.</div>', e: ["[48]"], lab: "Rätsel A" },
      { html: '<div class="sbox">Ich bin eine gerade Zahl zwischen 60 und 80. Meine beiden Ziffern ergeben zusammen 13.</div>', e: ["[76]"], lab: "Rätsel B" },
      { html: '<div class="sbox">Meine beiden Ziffern sind gleich. Ich bin kleiner als 90. Wenn du 10 dazurechnest, bin ich größer als 80.</div>', e: ["[77] [88]"], lab: "Rätsel C" },
      { html: '<div class="sbox">Meine Zehnerziffer ist um 4 kleiner als meine Einerziffer. Ich bin größer als 30.</div>', e: ["[37] [48] [59]"], lab: "Rätsel D" }] },
    { lv: 3, txt: "Dieses Rätsel hat viele Lösungen: „Meine Zehnerziffer ist um 3 größer als meine Einerziffer.“ Finde alle.", cols: 1, items: [FT("Fange bei der kleinsten Einerziffer an."), { e: [LIST([30, 41, 52, 63, 74, 85, 96]), "Es sind [7] Lösungen. Die Zahlen werden immer um [11] größer."], small: true, lab: "Zehner 3 größer" }] },
    { lv: 3, txt: "Lena: „Mein Rätsel hat genau eine Lösung: Ich bin kleiner als 30. Meine Zehnerziffer ist 2.“", cols: 1, items: [{ choice: { q: "Stimmt das?", opts: ["Ja", "Nein"], ok: 1 }, e: ["Es passen [10] Zahlen: von [20] bis [29]."], small: true, lab: "Lenas Rätsel" }, N("", "Ich ergänze: „Meine Einerziffer ist 5.“ Dann passt nur noch 25.", "Verbessere Lenas Rätsel, sodass es nur eine Lösung gibt …")] },
    { lv: 3, txt: "Erfinde ein eigenes Rätsel mit genau zwei Lösungen. Gib es einem anderen Kind.", cols: 1, items: [N("", "Zum Beispiel: „Meine beiden Ziffern sind gleich. Ich bin größer als 70.“ Lösungen: 77 und 88. (99 ginge auch – also noch „kleiner als 90“ dazuschreiben!)", "Mein Rätsel: …")] },
   ], more: "raetsel" },
 /* S. 4 */
 { t: "Ziffernsummen",
   tip: { l: ["Die Ziffernsumme einer Zahl: Du rechnest ihre Ziffern zusammen."], eq: "34 → 3 + 4 = 7" },
   tasks: [
    { lv: 2, txt: "Finde alle Zahlen bis 100 mit der Ziffernsumme 5 (der Größe nach).", cols: 1, items: [FT("Gehe ordentlich vor: erst 0 Zehner, dann 1 Zehner, dann 2 Zehner …"), { e: [LIST([5, 14, 23, 32, 41, 50])], lab: "Ziffernsumme 5" }] },
    { lv: 2, txt: "Finde alle Zahlen bis 100 mit der Ziffernsumme 9. Was fällt dir auf?", cols: 1, items: [{ e: [LIST(Z9)], choice: { q: "Die Zahlen springen immer um", opts: ["9", "10", "11"], ok: 0 }, small: true, lab: "Ziffernsumme 9" }] },
    { lv: 3, txt: "Vermute zuerst: Gibt es mehr Zahlen mit der Ziffernsumme 9 oder mit der Ziffernsumme 10? Prüfe dann.", cols: 1, items: [{ choice: { q: "Meine Vermutung:", opts: ["mehr mit 9", "mehr mit 10", "gleich viele"], ok: 0, any: true }, lab: "Vermutung" }, { e: ["Ziffernsumme 10: " + LIST(Z10), "Ziffernsumme 9: [10] Zahlen, Ziffernsumme 10: [9] Zahlen"], small: true, lab: "Ziffernsumme 10" }, N("", "Bei der Ziffernsumme 10 fehlt eine Zahl: Die Einer können nicht 10 sein (10 und 01 gehen nicht).", "Warum gibt es bei 10 weniger?")] },
    { lv: 3, txt: "Welche Zahlen bis 100 haben die Ziffernsumme 1? Welche Zahl hat die größte Ziffernsumme?", cols: 1, items: [{ e: ["Ziffernsumme 1: [1] [10] [100]", "größte Ziffernsumme: [99], denn [9] + [9] = [18]"], small: true }] },
    { lv: 3, txt: "Ich habe die Ziffernsumme 8 und liege zwischen 50 und 70. Wer bin ich? Finde alle Lösungen.", cols: 1, items: [{ e: ["[53] [62]"] }] },
   ], more: "qs" },
 /* S. 5 */
 { t: "Plättchen in der Stellenwerttafel",
   tip: { l: ["2 Zehner und 3 Einer: Das ist die Zahl 23.", "In einer Spalte dürfen höchstens 9 Plättchen liegen."], vis: { sth: STH(23, "ZE") } },
   tasks: [
    { lv: 2, txt: "Lege genau 4 Plättchen in die Stellenwerttafel. Welche Zahlen kannst du legen? Finde alle (von groß nach klein).", cols: 1, items: [{ e: [LIST([40, 31, 22, 13, 4])], small: true, lab: "4 Plättchen" }] },
    { lv: 2, txt: "Wie viele Zahlen kannst du mit 1, 2, 3, … Plättchen legen? Fülle die Tabelle aus.", tables: [{ head: ["Plättchen", "1", "2", "3", "4", "5", "6", "9"], ex: [], rows: [["Zahlen", "[2]", "[3]", "[4]", "[5]", "[6]", "[7]", "[10]"]] }] },
    { lv: 3, txt: "Ben: „Das ist einfach: Mit 10 Plättchen kann ich 11 Zahlen legen.“", cols: 1, items: [{ choice: { q: "Hat Ben recht?", opts: ["Ja", "Nein"], ok: 1 }, e: ["Mit 10 Plättchen gibt es nur [9] Zahlen."], small: true, lab: "Ben" }, N("", "Nein. Es gehen nur 19, 28, 37, 46, 55, 64, 73, 82, 91. 10 Einer oder 10 Zehner dürfen nicht in eine Spalte.", "Begründe …")] },
    { lv: 3, txt: "Tim legt 34. Dann schiebt er ein Plättchen von den Einern zu den Zehnern.", cols: 1, items: [{ multi: [{ sth: STH(34, "ZE") }, { sth: STH(43, "ZE") }], ops: ["→"], e: ["Neue Zahl: [43]. Sie ist um [9] größer."], small: true, lab: "Tim" }, N("", "Das ist bei jeder Zahl so: ein Einer weniger (−1), dafür ein Zehner mehr (+10). Das sind 9 mehr.", "Ist das bei jeder Zahl so? Erkläre …")] },
    { lv: 3, txt: "Welche Zahl bis 99 braucht die meisten Plättchen? Welche Zahlen brauchen genau ein Plättchen?", cols: 1, items: [{ e: ["die meisten: [99] mit [18] Plättchen", "genau ein Plättchen: [1] und [10]"], small: true }] },
   ], more: "plaett" },
 /* S. 6 */
 { t: "Ausschnitte aus der Hundertertafel",
   tasks: [
    { lv: 2, txt: "Fülle die Ausschnitte aus der Hundertertafel aus.", cols: 2, items: [HTX(45), HTC(58, [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [58]), HTC(13, [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], [13]), HTC(54, [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [3, 2]], [65])] },
    { lv: 2, txt: "Hier hat sich ein Fehler eingeschlichen. Finde ihn und verbessere.", cols: 1, items: [{ html: MINI([[46, 47], [57, 59], [0, 68]]), choice: { q: "Falsch ist:", opts: ["46", "47", "57", "59", "68"], ok: 3 }, e: ["Richtig ist [58]."], small: true, lab: "Fehler finden" }] },
    { lv: 3, txt: "Diesen Ausschnitt gibt es in der Hundertertafel nicht. Warum nicht?", cols: 1, items: [{ html: MINI([[30, 31], [40, 41]]), choice: { q: "", opts: ["30 steht am Ende einer Reihe, 31 steht in der nächsten Reihe ganz links.", "31 kommt in der Hundertertafel nicht vor.", "40 steht nicht unter 30."], ok: 0 }, small: true, lab: "30 31 40 41" }] },
    { lv: 3, txt: "Ein Plus-Ausschnitt hat in der Mitte die Zahl 64. Rechne alle fünf Zahlen zusammen.", cols: 1, items: [HTX(64, [54, 63, 64, 65, 74]), { e: ["54 + 63 + 64 + 65 + 74 = [320]", "[320] = [5] · 64"], small: true, lab: "Summe Plus-Ausschnitt" }, N("", "Die Summe ist immer 5-mal die Mitte: oben −10 und unten +10, links −1 und rechts +1 gleichen sich aus.", "Was fällt dir auf? Probiere mit einer anderen Mitte …")] },
    { lv: 3, txt: "Zeichne auf Papier einen eigenen Ausschnitt mit 6 Kästchen. Schreibe nur eine Zahl hinein. Ein anderes Kind füllt ihn aus.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
   ], more: "aus" },
 /* S. 7 */
 { t: "Zahlenstrahl-Detektiv",
   tasks: [
    { lv: 2, txt: "Welche Zahlen zeigen die Pfeile?", cols: 1, items: [ZS(0, 100, [20, 65, 95], { step: 5, lab: [0, 50, 100] }), ZS(40, 70, [46, 54, 68], { step: 2, lab: [40, 60] })] },
    { lv: 3, txt: "Hier sind nur zwei Zahlen angegeben. Finde zuerst heraus, wie groß ein Schritt ist.", cols: 1, items: [{ ...ZS(10, 100, [20, 65, 95], { step: 5, lab: [30, 50] }), e: ["Ein Schritt ist [5] groß."] }] },
    { lv: 3, txt: "Finde die Mitte.", cols: 1, items: [{ e: ["Genau in der Mitte zwischen 36 und 52 liegt [44].", "Genau in der Mitte zwischen 27 und 63 liegt [45].", "Die Mitte ist 50. Die eine Zahl ist 38. Die andere Zahl ist [62]."], small: true }, N("", "Ich rechne den Abstand: 52 − 36 = 16, die Hälfte ist 8, 36 + 8 = 44.", "Wie hast du die Mitte gefunden?")] },
    { lv: 3, txt: "Wo liegt die 48 auf einem Zahlenstrahl von 0 bis 100?", cols: 1, items: [{ choice: { q: "", opts: ["knapp vor der Mitte", "genau in der Mitte", "knapp nach der Mitte", "ganz am Anfang"], ok: 0 }, lab: "48 einzeichnen" }, N("", "48 liegt knapp vor 50. 50 ist genau in der Mitte zwischen 0 und 100.", "Erkläre, wie du 48 gefunden hast …")] },
   ], more: "zs" },
 /* S. 8 */
 { t: "Wege auf der Hundertertafel",
   tip: { l: ["→ eins weiter   ← eins zurück", "↓ eine Reihe nach unten   ↑ eine Reihe nach oben"] },
   tasks: [
    { lv: 2, txt: "Wo kommst du an? Schreibe die Zielzahl auf.", cols: 1, items: [{ e: [WEG(23, "→→↓↓←")] }, { e: [WEG(58, "↑↑←←←")] }, { e: [WEG(71, "↑↑↑→→→→→")] }] },
    { lv: 2, txt: "Wie viel wird die Zahl bei jedem Pfeil größer oder kleiner?", cols: 3, items: [["→", "+", 1], ["←", "−", 1], ["↓", "+", 10], ["↑", "−", 10], ["↓→", "+", 11], ["↓←", "+", 9]].map(([a, s, n]) => ({ e: [`${a} ${s}[${n}]`] })) },
    { lv: 3, txt: "Von 18 nach 53. Tom: „53 − 18 = 35. Also gehe ich 3-mal ↓ und 5-mal →. Das sind nur 8 Pfeile.“", cols: 1, items: [FT("Schau in einer Hundertertafel nach, wo 18 und 53 stehen."), { choice: { q: "Geht Toms Weg?", opts: ["Ja", "Nein"], ok: 1 }, e: ["Kürzester Weg: [4]-mal ↓ und [5]-mal ←"], small: true, lab: "Toms Weg" }, N("", "Nach 20 ist die Reihe zu Ende, man kann nicht weiter nach rechts.", "Warum geht Toms Weg nicht?")] },
    { lv: 3, txt: "Erfinde einen Weg mit genau 6 Pfeilen, der von 45 wieder zu 45 zurückführt.", cols: 1, items: [{ choice: { q: "Geht das auch mit 5 Pfeilen?", opts: ["Ja", "Nein"], ok: 1 } }, N("", "Zum Beispiel → → ↓ ← ← ↑. Mit 5 Pfeilen geht es nicht: Jeder Pfeil braucht einen Gegenpfeil, also immer eine gerade Anzahl.", "Mein Weg: …")] },
    { lv: 3, txt: "Rückwärts gedacht: Wo bist du gestartet?", cols: 1, items: [{ e: ["Start: [36]  ↓ ↓ → → → →  Ziel: 60"] }, { e: ["Start: [45]  ↑ ↑ ↑ ← ←  Ziel: 13"] }] },
   ], more: "weg" },
 /* S. 9 */
 { t: "Ziffern einsetzen",
   tasks: [
    { lv: 2, txt: "Welche Ziffern passen für ★? Finde alle (von klein nach groß).", cols: 2, items: [["5★ < 53", [0, 1, 2]], ["★7 > 74", [7, 8, 9]], ["3★ > 38", [9]], ["★2 < 30", [1, 2]]].map(([t, l]) => ({ e: [`${t}   ★: ${LIST(l, ", ")}`], small: true, lab: t })) },
    { lv: 3, txt: "Jetzt steht ★ zweimal für dieselbe Ziffer. Finde alle Lösungen.", cols: 2, items: [["★4 > 6★", [7, 8, 9]], ["★3 < 3★", [1, 2]]].map(([t, l]) => ({ e: [`${t}   ★: ${LIST(l, ", ")}`], small: true, lab: t })) },
    { lv: 3, txt: "Bilde mit 1, 4, 6, 8 zwei zweistellige Zahlen, die möglichst nah beieinander liegen.", cols: 1, items: [{ html: ZK(1468), e: ["[48] und [61]   Unterschied: [13]"], small: true, lab: "nah beieinander" }, N("", "Die Zehner 4 und 6 liegen nah beieinander. Die kleinere Zahl bekommt die große Einerziffer (48), die größere die kleine (61).", "Wie bist du vorgegangen?")] },
    { lv: 3, txt: "Bilde mit 1, 4, 6, 8 zwei Zahlen, deren Summe genau 100 ist. Finde zwei Lösungen (kleinere Zahl zuerst, zuerst die Lösung mit 14).", cols: 1, items: [{ html: ZK(1468), e: ["[14] + [86] = 100", "[16] + [84] = 100"], small: true, lab: "Summe 100" }] },
    { lv: 3, txt: "Du schreibst alle Zahlen von 1 bis 100 auf.", cols: 1, items: [FT("Denke an die Einer-Siebenen und an die Zehner-Siebenen. Und an die 77!"), { e: ["Wie viele Zahlen haben mindestens eine 7? [19]", "Wie oft schreibst du die Ziffer 7? [20]"], small: true, lab: "Siebenen" }] },
   ], more: "stern" },
 /* S. 10 */
 { t: "Forscherseite: Muster in der Hundertertafel",
   tasks: [
    { lv: 2, txt: "Die Zahlen mit zwei gleichen Ziffern sind gelb. Schreibe sie auf. Wo liegen sie?", cols: 1, items: [{ html: H100(MARK(GL, "#fbe58a")), e: [LIST(GL)], choice: { q: "Sie liegen", opts: LAGE, ok: 0 }, small: true, lab: "gleiche Ziffern" }] },
    { lv: 2, txt: "Die Zahlen mit der Ziffernsumme 10 sind blau. Schreibe sie auf. Wo liegen sie?", cols: 1, items: [{ html: H100(MARK(Z10, "#a9cbee")), e: [LIST(Z10)], choice: { q: "Sie liegen", opts: LAGE, ok: 1 }, small: true, lab: "Ziffernsumme 10" }] },
    { lv: 3, txt: "Vermute: Wo liegen die Zahlen mit der Ziffernsumme 9? Prüfe dann.", cols: 1, items: [{ choice: { q: "", opts: ["direkt über der blauen Linie", "direkt unter der blauen Linie", "auf der gelben Linie"], ok: 0 }, html: H100(MARK(Z9, "#b8e0a8", MARK(Z10, "#a9cbee"))), e: ["Ziffernsumme 9: " + LIST(Z9)], small: true, lab: "Ziffernsumme 9" }] },
    { lv: 3, txt: "Warum liegen die Zahlen mit der Ziffernsumme 10 auf einer schrägen Linie? Erkläre mit den Pfeilen von Seite 8.", cols: 1, items: [{ e: ["Von 19 nach 28: ↓← das ist +[9]"] }, N("", "Von 19 nach 28: ein Zehner mehr, ein Einer weniger. Das ist ↓←, ein Schritt schräg nach links unten. Die Ziffernsumme bleibt 10.", "Erkläre …")] },
    { lv: 3, txt: "Die Zahlen, bei denen die Zehnerziffer um 2 größer ist als die Einerziffer, sind orange. Schreibe sie auf.", cols: 1, items: [{ html: H100(MARK([20, 31, 42, 53, 64, 75, 86, 97], "#f6b77c", MARK(GL, "#fbe58a"))), e: [LIST([20, 31, 42, 53, 64, 75, 86, 97])], choice: { q: "Von einer Zahl zur nächsten ist es", opts: ["↓→ also +11", "↓← also +9", "↓ also +10"], ok: 0 }, small: true, lab: "Zehner 2 größer" }] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Lege mit 3, 6, 9 alle zweistelligen Zahlen (der Größe nach).", cols: 1, items: [{ html: ZK(369), e: [LIST([36, 39, 63, 69, 93, 96], " < ")], lab: "Karten 3 6 9" }] },
    { lv: 2, txt: "Wo kommst du an?", cols: 2, items: [{ e: [WEG(34, "↓↓→")] }, { e: [WEG(77, "↑←←")] }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich finde mit Ziffernkarten alle Zahlen.", "Ich löse Zahlenrätsel und erkenne, wie viele Lösungen es gibt.", "Ich gehe beim Suchen ordentlich (systematisch) vor.", "Ich kann erklären, was in der Stellenwerttafel passiert.", "Ich finde mich auf Hundertertafel und Zahlenstrahl gut zurecht.", "Ich kann begründen, warum etwas stimmt oder nicht stimmt."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  karten: { cols: 1, n: 2, gen: () => { let a, b, c; do { a = rnd(1, 9); b = rnd(1, 9); c = rnd(1, 9); } while (new Set([a, b, c]).size < 3); const l = [10 * a + b, 10 * b + a, 10 * a + c, 10 * c + a, 10 * b + c, 10 * c + b].sort((x, y) => x - y); return { html: ZK(`${a}${b}${c}`), e: [LIST(l, " < ")], lab: `Karten ${a}${b}${c}` }; } },
  raetsel: { cols: 1, n: 2, gen: () => { const z = rnd(1, 8), e = rnd(z + 1, 9); return { html: `<div class="sbox">Meine Zehnerziffer ist ${z}. Meine Ziffern ergeben zusammen ${z + e}.</div>`, e: [`[${10 * z + e}]`] }; } },
  qs: { cols: 1, n: 2, gen: () => { const s = rnd(2, 8), l = range(s, 10 * s).filter(n => QS(n) === s); return { e: [`Ziffernsumme ${s}: ${LIST(l)}`], small: true }; } },
  plaett: { cols: 1, n: 1, gen: () => { const k = rnd(2, 7), l = range(0, k).map(z => 10 * z + k - z).reverse(); return { e: [`${k} Plättchen (von groß nach klein): ${LIST(l)}`], small: true }; } },
  aus: { cols: 2, n: 2, gen: () => HTX(rnd(2, 8) * 10 + rnd(2, 9)) },
  zs: { cols: 1, n: 1, gen: () => ZS(0, 100, [5 * rnd(1, 9), 5 * rnd(11, 19)], { step: 5, lab: [0, 50, 100] }) },
  weg: { cols: 2, n: 2, gen: () => { const n = 10 * rnd(4, 5) + rnd(4, 6); return { e: [WEG(n, [...Array(rnd(3, 4))].map(() => pick(["→", "←", "↓", "↑"])).join(""))] }; } },
  stern: { cols: 2, n: 2, gen: () => { const d = rnd(2, 7), v = rnd(1, 8), l = range(0, 9).filter(x => 10 * d + x < 10 * d + v); return { e: [`${d}★ < ${10 * d + v}   ★: ${LIST(l, ", ")}`], small: true }; } },
};
