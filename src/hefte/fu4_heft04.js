/* Fuchsheft 4 (Klasse 4, Forderheft) · Muster und Strukturen
   Quelle: Fuchshefte_Mathe_Klasse4/Fuchsheft_K4_4_Muster_und_Strukturen.pdf (+ _Loesungen). Seite i = Papierseite i+2.
   Zahlenmauern (MAUER) und Rechendreiecke (RDREI) aus der Engine. */
const HEFT = {
  id: "fu4heft04", nr: "4", klasse: 4, fuchs: "4", version: 1,
  title: "Muster und Strukturen",
  sub: "Zahlenmauern, Rechendreiecke, Nachbarzahlen, wachsende Muster, gerade und ungerade, Folgen, Rechenmaschinen, Quadratzahlen",
  tool: ["stt", "pf"],
  hint: "Der Fuchs-Tipp verrät dir keine Lösung. Er zeigt dir, wie du anfangen kannst. Fuchs-Forscher arbeiten geschickt, ordentlich und begründen ihre Ideen.",
  notes: [
    ["Leitideen", "Muster, Strukturen und funktionaler Zusammenhang; Zahlen und Operationen."],
    ["Didaktischer Kern", "Substanzielle Aufgabenformate (Zahlenmauer, Rechendreieck, figurierte Zahlen) werden operativ variiert. Die Kinder verallgemeinern Beobachtungen und begründen sie vorformal (Plättchen, Stellenwerte, Ausgleich)."],
    ["S. 2–6", "Gewichtung 1-3-3-1 (Pascalsches Dreieck); mittlere Mauer eindeutig durch Stein in Reihe 3. Deckstein = Summe + 2 · (Mitte) → 5 Werte; Paritätsargument. Außensumme = 2 · Innensumme. 1 000 als Summe aufeinanderfolgender Zahlen: 5, 16, 25 Summanden; vier Summanden: 4a + 6 = 1 000 unlösbar. 3n + 1 bzw. 2n − 1 verbal, Umkehrung."],
    ["S. 7–11", "Vorformales Beweisen mit Punktmustern; Summe von vier aufeinanderfolgenden Zahlen nie durch 4 teilbar. Folgen sind durch Anfangsglieder nicht eindeutig bestimmt. Operatoren verketten, Nichtkommutativität. Summe der ersten n ungeraden Zahlen = n². Gaußsche Summenformel handlungsorientiert (Treppe + Treppe = Rechteck)."],
    ["Interaktive Umsetzung", "Mauern und Dreiecke mit Lücken; große Zahlen ohne Leerzeichen. Bei „Finde alle“ ist die Reihenfolge vorgegeben. „Immer – manchmal – nie“ wird angetippt. Begründungen ins freie Feld, Vergleich mit der Fuchs-Erklärung (nicht bewertet). Eigene Maschinen und Behauptungen bleiben Partneraufgaben."],
  ],
};
const G = fmtN;
const MG = (b, m) => ({ ...MAUER(b, m), gross: true }), RG = (i, m) => ({ ...RDREI(i, m), gross: true });
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = l => l.map(n => `[${n}]`).join(", ");
const IMN = ["immer", "manchmal", "nie"];
const BEH = (s, k, los) => ({ e: [s], choice: { q: "", opts: IMN, ok: IMN.indexOf(k) }, small: true, lab: s });
const TAB = (h1, h2, xs, f, giv = 0) => ({ head: [h1, h2], ex: [], rows: xs.map((x, i) => [G(x), i < giv ? G(f(x)) : `[${f(x)}]`]) });

const PAGES = [
 /* S. 2 */
 { t: "Zahlenmauern: Was passiert, wenn …?",
   tip: { l: ["Fuchs-Forscher verändern nur eine Sache", "und beobachten genau, was passiert."] },
   tasks: [
    { lv: 2, txt: "Fülle die Zahlenmauern. Jeder Stein ist die Summe der beiden Steine darunter.", cols: 1, items: [FT("Bei der mittleren Mauer hilft dir der Stein in der dritten Reihe."), MG([12500, 8300, 20400, 9700], ["b", "bb", "bbb", "gggg"]), MG([15000, 25000, 5000, 35000], ["g", "bb", "bgb", "gbgg"]), MG([30000, 20000, 30000], ["b", "bb", "ggg"])] },
    { lv: 2, txt: "Um wie viel wächst der Deckstein der ersten Mauer, wenn ein Grundstein um 1 000 größer wird?", cols: 2, items: [1, 3, 3, 1].map((k, i) => ({ e: [`Grundstein ${i + 1}: + [${k * 1000}]`] })) },
    { lv: 3, txt: "Warum wirken die mittleren Grundsteine stärker?", cols: 1, items: [FT("Male die Steine an, in die der zweite Grundstein „hineinwirkt“."), N("Ein mittlerer Grundstein geht in zwei Steine darüber ein, die äußeren nur in einen. Bis oben zählt ein mittlerer 3-mal, ein äußerer 1-mal: Deckstein = a + 3b + 3c + d.", "Erkläre …")] },
    { lv: 2, txt: "Dreistöckige Mauer mit 1 000, 2 000 und 3 000: Wo muss die 3 000 liegen, damit der Deckstein möglichst groß wird?", cols: 1, items: [{ choice: { q: "", opts: ["links", "in der Mitte", "rechts"], ok: 1 }, e: ["Deckstein: [9000]"], small: true, lab: "3000 wohin" }] },
    { lv: 3, txt: "Wie oft zählt jeder Grundstein bei einer fünfstöckigen Mauer im Deckstein?", cols: 1, items: [FT("Schreibe in jeden Stein, wie oft der Grundstein darin steckt. Fange mit dreistöckigen Mauern an."), { e: ["[1] · [4] · [6] · [4] · [1]"] }] },
   ] },
 /* S. 3 */
 { t: "Zahlenmauern: Zielzahlen",
   tasks: [
    { lv: 2, txt: "Lege die Grundsteine 10 000, 20 000, 30 000 und 40 000 in immer neuer Reihenfolge.", cols: 1, items: [MG([10000, 20000, 30000, 40000], ["b", "bb", "bbb", "gggg"]), MG([30000, 10000, 40000, 20000], ["b", "bb", "bbb", "gggg"]), MG([10000, 30000, 40000, 20000], ["b", "bb", "bbb", "gggg"])] },
    { lv: 3, txt: "Wie viele verschiedene Decksteine kannst du so bekommen? Alle, von klein nach groß.", cols: 1, items: [FT("Welche Grundsteine zählen dreifach?"), { e: [LIST([160000, 180000, 200000]), LIST([220000, 240000])], small: true, lab: "Decksteine" }, N("Deckstein = 100 000 + 2 · (Summe der beiden mittleren). Mitte 30, 40, 50, 60, 70 Tausend → 5 Decksteine.", "Erkläre …")] },
    { lv: 3, txt: "Finde Grundsteine für den Deckstein 100 000. Alle verschieden, auf 000 endend.", cols: 1, items: [N("z. B. 10 000, 20 000, 5 000, 15 000 → 10 000 + 60 000 + 15 000 + 15 000 = 100 000", "Meine Grundsteine …")] },
    { lv: 3, txt: "Alle Grundsteine sind gerade. Kann der Deckstein ungerade sein?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 } }, N("Gerade + gerade ist immer gerade. Alle Steine darüber sind gerade, auch der Deckstein.", "Begründe …")] },
    { lv: 3, txt: "10 000, 30 000, 40 000, 20 000 ergibt 240 000. Ändere einen Grundstein, sodass 210 000 herauskommt.", cols: 1, items: [{ e: ["30 000 → [20000] oder 40 000 → [30000]"] }] },
   ] },
 /* S. 4 */
 { t: "Rechendreiecke",
   tip: { l: ["Die Zahl außen ist die Summe", "der beiden Innenzahlen daneben."] },
   tasks: [
    { lv: 2, txt: "Fülle die Rechendreiecke.", cols: 1, items: [FT("Beim dritten Dreieck: Addiere alle Außenzahlen. Was hat das mit den Innenzahlen zu tun?"), RG([25000, 12000, 40000], "gggbbb"), RG([150000, 90000, 210000], "gbggbb"), RG([40000, 20000, 30000], "bbbggg")] },
    { lv: 3, txt: "Erkläre, wie du beim dritten Dreieck die Innenzahlen gefunden hast.", cols: 1, items: [N("Die Außenzahlen sind zusammen 180 000. Darin ist jede Innenzahl zweimal enthalten, also sind die Innenzahlen zusammen 90 000. Oben: 90 000 − 50 000 = 40 000 …", "Erkläre …")] },
    { lv: 3, txt: "Paul will die Außenzahlen 30 000, 41 001 und 50 000. Es klappt nicht.", cols: 1, items: [{ e: ["Summe der Außenzahlen: [121001]"] }, N("Die Summe der Außenzahlen ist immer das Doppelte der Innensumme, also gerade. 121 001 ist ungerade.", "Warum?")] },
    { lv: 3, txt: "Alle drei Außenzahlen sind 100 000. Wie heißen die Innenzahlen?", cols: 1, items: [RG([50000, 50000, 50000], "bbbggg")] },
   ] },
 /* S. 5 */
 { t: "Summen von Nachbarzahlen",
   tasks: [
    { lv: 2, txt: "Addiere drei Zahlen, die aufeinander folgen.", cols: 1, items: [[499, 1500], [9999, 30000], [123455, 370368]].map(([a, r]) => ({ e: [`${G(a)} + ${G(a + 1)} + ${G(a + 2)} = [${r}]`] })) },
    { lv: 2, txt: "Was fällt dir auf?", cols: 1, items: [{ e: ["Die Summe ist immer [3] · die mittlere Zahl."] }] },
    { lv: 3, txt: "Welche Zahlen lassen sich als Summe von zwei aufeinanderfolgenden Zahlen schreiben?", cols: 1, items: [FT("Probiere einige Zahlen aus: 7, 8, 9, 10 …"), { choice: { q: "", opts: ["alle geraden Zahlen", "alle ungeraden Zahlen", "alle Zahlen"], ok: 1 } }] },
    { lv: 3, txt: "Schreibe 1 000 als Summe von aufeinanderfolgenden Zahlen.", cols: 1, items: [FT("Bei 5 Zahlen ist die mittlere 1 000 : 5."), { e: ["5 Zahlen: [198] + … + [202]", "16 Zahlen: [55] + … + [70]", "25 Zahlen: [28] + … + [52]"], small: true, lab: "1000 als Summe" }] },
    { lv: 3, txt: "Kann man 1 000 als Summe von vier aufeinanderfolgenden Zahlen schreiben?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 } }, N("Erste + letzte und die beiden mittleren ergeben je dieselbe Summe, und die ist ungerade. 1 000 = 2 · 500, aber 500 ist gerade.", "Begründe …")] },
   ] },
 /* S. 6 */
 { t: "Wachsende Muster",
   tasks: [
    { lv: 2, txt: "Aus Hölzchen werden Quadrate in einer Reihe gelegt.", cols: 1, items: [FT("Wie viele Hölzchen kommen für jedes neue Quadrat dazu?")] },
    { lv: 2, txt: "", tables: [TAB("Quadrate", "Hölzchen", [1, 2, 3, 4, 10, 100, 1000], n => 3 * n + 1, 1)] },
    { lv: 2, txt: "Beschreibe die Regel.", cols: 1, items: [{ e: ["Quadrate · [3] + [1]"] }] },
    { lv: 3, txt: "Mila hat 1 000 Hölzchen.", cols: 1, items: [{ e: ["[333] Quadrate, [0] Hölzchen übrig"] }] },
    { lv: 3, txt: "L-Muster aus Plättchen.", tables: [TAB("Figur", "Plättchen", [1, 2, 3, 4, 10, 100, 5000], n => 2 * n - 1, 1)] },
    { lv: 3, txt: "", cols: 1, items: [FT("Jede neue Figur bekommt oben und rechts eins dazu."), { e: ["1 001 Plättchen hat Figur [501]."] }] },
    { lv: 3, txt: "Jetzt Quadrate in zwei Reihen.", tables: [TAB("Spalten", "Hölzchen", [1, 2, 3, 10, 100], n => 5 * n + 2, 1)] },
    { lv: 3, txt: "", cols: 1, items: [{ e: ["Regel: Spalten · [5] + [2]"] }] },
   ] },
 /* S. 7 */
 { t: "Gerade und ungerade begründen",
   tip: { l: ["Gerade Zahlen kann man als Doppelreihe legen.", "Bei ungeraden bleibt ein Plättchen übrig."] },
   tasks: [
    { lv: 2, txt: "Begründe mit Plättchen: ungerade + ungerade = gerade.", cols: 1, items: [N("Zwei Doppelreihen mit je einem Plättchen übrig. Die zwei Übrigen bilden zusammen ein neues Paar. Dann bleibt keines mehr übrig.", "Erkläre …")] },
    { lv: 3, txt: "Stimmt es immer, manchmal oder nie?", cols: 1, items: [BEH("Die Summe von drei ungeraden Zahlen ist ungerade.", "immer"), BEH("Das Produkt zweier aufeinanderfolgender Zahlen ist gerade.", "immer"), BEH("Die Summe von vier aufeinanderfolgenden Zahlen ist durch 4 teilbar.", "nie"), BEH("Eine gerade Zahl mal eine ungerade Zahl ist ungerade.", "nie")] },
    { lv: 3, txt: "Begründe eine deiner Antworten.", cols: 1, items: [N("Drei ungerade: zwei Übrige bilden ein Paar, eins bleibt. Vier aufeinanderfolgende: 4 · erste Zahl + 6, also nie durch 4 teilbar.", "weil …")] },
    { lv: 3, txt: "Erfinde selbst eine Behauptung, die „manchmal“ stimmt.", cols: 1, items: [N("z. B. „Die Summe von zwei geraden Zahlen ist durch 4 teilbar.“ (2 + 2 ja, 2 + 4 nein)", "Meine Behauptung …")] },
   ] },
 /* S. 8 */
 { t: "Zahlenfolgen",
   tasks: [
    { lv: 2, txt: "Finde die Regel und setze fort.", cols: 1, items: [["1, 3, 7, 15, 31", 63, 127], ["1 000 000, 500 000, 250 000", 125000, 62500], ["1, 1, 2, 3, 5, 8, 13", 21, 34], ["7, 70, 77, 770, 777", 7770, 7777], ["1, 4, 9, 16, 25", 36, 49]].map(([s, a, b]) => ({ e: [`${s}, [${a}], [${b}]`] })) },
    { lv: 2, txt: "Welche Zahl fehlt?", cols: 1, items: [{ e: ["3, 12, [48], 192, 768"] }, { e: ["999 999, 999 990, [999900], 999 000, 990 000"] }] },
    { lv: 3, txt: "Die Folge 2, 4, … kann man verschieden fortsetzen. Finde drei Fortsetzungen.", cols: 1, items: [N("2, 4, 6, 8 (+ 2) · 2, 4, 8, 16 (· 2) · 2, 4, 7, 11 (+ 2, + 3, + 4 …)", "Meine Fortsetzungen …")] },
    { lv: 3, txt: "Kommt in 1, 3, 7, 15, 31 … jemals eine gerade Zahl vor?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 } }, N("Eine Zahl mal 2 ist immer gerade, plus 1 ist ungerade.", "Begründe …")] },
    { lv: 3, txt: "Folgen mit fester Regel von 1 bis genau 1 000 000. Wie viele Zahlen?", cols: 2, items: [["· 10", 7], ["· 100", 4], ["· 1 000", 3], ["+ 999 999", 2]].map(([r, n]) => ({ e: [`${r}: [${n}] Zahlen`] })) },
   ] },
 /* S. 9 */
 { t: "Rechenmaschinen",
   tasks: [
    { lv: 2, txt: "Finde die Regel und fülle die Tabelle.", cols: 1, items: [FT("Vergleiche, wie sich „heraus“ ändert, wenn „hinein“ um 1 größer wird.")] },
    { lv: 2, txt: "", tables: [TAB("hinein", "heraus", [1, 2, 5, 10, 50, 100, 1000], n => 2 * n + 3, 3)] },
    { lv: 2, txt: "", cols: 1, items: [{ e: ["Regel: · [2] + [3]"] }] },
    { lv: 3, txt: "Maschine A: + 5, Maschine B: · 2. Ist die Reihenfolge egal?", cols: 2, items: [{ e: ["Start 10: A, dann B: [30]", "B, dann A: [25]"], small: true, lab: "Start 10" }, { e: ["Start 1 000: A, dann B: [2010]", "B, dann A: [2005]"], small: true, lab: "Start 1000" }] },
    { lv: 3, txt: "", cols: 1, items: [N("Nein. Wenn zuerst + 5 gerechnet wird, wird die 5 mitverdoppelt. Der Unterschied ist immer 5.", "Erkläre …")] },
    { lv: 2, txt: "Eine Maschine rechnet · 4 − 100. Heraus kommt 99 900.", cols: 1, items: [{ e: ["hinein: [25000]"] }] },
    { lv: 3, txt: "Erfinde eine eigene Maschine mit zwei Schritten. Lass ein anderes Kind die Regel finden.", cols: 1, items: [N("", "Meine Maschine …")] },
    { lv: 3, txt: "Eine Maschine rechnet · 3 − 2. Welche Zahl kommt genau so heraus, wie sie hineingeht?", cols: 1, items: [{ e: ["[1]"] }] },
   ] },
 /* S. 10 */
 { t: "Quadratzahlen entdecken",
   tip: { l: ["Quadrate aus Winkeln:", "1, 1 + 3, 1 + 3 + 5 …"] },
   tasks: [
    { lv: 2, txt: "Rechne.", cols: 1, items: [["1 + 3", 4], ["1 + 3 + 5", 9], ["1 + 3 + 5 + 7", 16], ["1 + 3 + 5 + 7 + 9", 25]].map(([s, r]) => ({ e: [`${s} = [${r}]`] })) },
    { lv: 3, txt: "Warum ist die Summe der ersten ungeraden Zahlen immer eine Quadratzahl?", cols: 1, items: [N("Jeder neue Winkel hat 2 Plättchen mehr als der davor. Er legt sich um das alte Quadrat und macht es zum nächstgrößeren Quadrat.", "Erkläre mit dem Bild …")] },
    { lv: 3, txt: "Rechne, ohne alles zu addieren.", cols: 1, items: [FT("Wie viele ungerade Zahlen sind es jeweils? Die 19 ist die 10. ungerade Zahl."), { e: ["1 + 3 + … + 19 = [100]"] }, { e: ["1 + 3 + … + 199 = [10000]"] }, { e: ["1 + 3 + … + 1 999 = [1000000]"] }] },
    { lv: 3, txt: "Wie viele ungerade Zahlen musst du addieren, um eine Million zu erhalten?", cols: 1, items: [{ e: ["[1000]"] }] },
    { lv: 3, txt: "Unterschied zwischen …", cols: 2, items: [{ e: ["30 · 30 und 31 · 31: [61]"] }, { e: ["500 · 500 und 501 · 501: [1001]"] }] },
   ] },
 /* S. 11 */
 { t: "Forscherseite: Der Trick von Gauß",
   tip: { l: ["Gauß sollte alle Zahlen von 1 bis 100 addieren.", "Er war in wenigen Minuten fertig. Wie?"] },
   tasks: [
    { lv: 2, txt: "Treppenzahlen: Wie viele Plättchen hat jede Treppe?", tables: [TAB("Stufen", "Plättchen", [1, 2, 3, 4, 5, 10], n => n * (n + 1) / 2, 1)] },
    { lv: 2, txt: "Gauß rechnet 1 + 100, 2 + 99, 3 + 98 …", cols: 1, items: [{ e: ["Jedes Paar ergibt [101].", "Es gibt [50] Paare.", "Summe: [5050]"] }] },
    { lv: 3, txt: "Lege zwei gleiche Treppen aneinander. Welche Figur entsteht?", cols: 1, items: [{ choice: { q: "", opts: ["ein Rechteck", "ein Dreieck", "ein Kreis"], ok: 0 } }, N("Zwei Treppen mit 4 Stufen ergeben ein Rechteck 4 · 5 = 20. Eine Treppe ist die Hälfte: 10.", "Erkläre damit die Gauß-Rechnung …")] },
    { lv: 3, txt: "Fuchs-Frage: 1 + 2 + 3 + … + 1 000", cols: 1, items: [{ e: ["= [500500]"], choice: { q: "Bleibt es unter einer Million?", opts: ["ja", "nein"], ok: 0 }, small: true, lab: "bis 1000" }] },
    { lv: 3, txt: "Gibt es eine Treppe mit genau 1 000 Plättchen?", cols: 1, items: [{ e: ["44 Stufen: [990]", "45 Stufen: [1035]"], choice: { q: "", opts: ["ja", "nein"], ok: 1 }, small: true, lab: "Treppe 1000" }] },
   ] },
 /* S. 12 */
 { t: "Das kann ich schon!", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check.", cols: 1, items: [MG([1000, 2000, 3000], ["b", "bb", "ggg"]), { e: ["1 + 3 + 5 + … + 99 = [2500]"] }] },
    { lv: 2, txt: "Kreuze ehrlich an.", selbst: ["Zahlenmauern und Rechendreiecke lösen, auch rückwärts", "erklären, wie sich eine Veränderung auswirkt", "Regeln für wachsende Muster finden", "gerade und ungerade Zahlen begründen", "Folgen fortsetzen und eigene erfinden", "Regeln von Rechenmaschinen finden", "geschickt viele Zahlen addieren"] },
    { lv: 3, txt: "Diese Entdeckung möchte ich anderen Kindern erklären – und eine eigene Knobelaufgabe für ein anderes Fuchskind:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {};
