/* Heft 47 F · Sachaufgaben und Kombinieren (Förderheft Sachrechnen, lila Eule)
   Quelle: Mathe2_Heft47F_Sachaufgaben_und_Kombinieren.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   STRICH/STRICHL = Strichliste · GMU-Zeile = Streifenbild · KOMBI = Möglichkeiten zusammenstellen */
const HEFT = {
  id: "heft47f", nr: "47 F", version: 1,
  title: "Sachaufgaben und Kombinieren",
  sub: "Rechenfragen, plus oder minus, Frage – Lösung – Antwort, Strichlisten, Streifenbilder und Kombinieren · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Spiele die Geschichte mit Plättchen nach.",
  notes: [
    ["Grundsätze", "Das Heft gehört zur Grundlagen-Reihe und richtet sich an Kinder, die beim Sachrechnen viel Zeit, Handeln und Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu; oft gibt es nur zwei Antworten zur Wahl. Texte können mit dem Lautsprecher vorgelesen werden."],
    ["Aufbau", "Rechenfragen erkennen → plus oder minus (dazu/weg) → passende Rechnung wählen → Frage, Lösung, Antwort mit Satzanfang → Strichliste → Streifenbild malen und lesen → Kombinieren 2 × 2, dann 3 × 2."],
    ["Typische Hürden", "Das Kind rechnet mit allen Zahlen, ohne zu lesen: Geschichte nachspielen lassen. · Signalwörter wie „insgesamt“ und „noch“ besprechen, aber auch Aufgaben ohne Signalwort zeigen. · Beim Kombinieren fehlen Möglichkeiten: geordnet vorgehen."],
    ["Interaktive Umsetzung", "Strichliste: „＋ Strich“ antippen; jeder fünfte Strich wird quer gezeichnet. Streifenbild: Kästchen von links antippen. Kombinieren: In jedem Feld oben und unten so lange tippen, bis das gewünschte Teil erscheint; jede Reihenfolge ist richtig. Die eigene Umfrage und die Knobel-Geschichte bleiben Handlungsaufgaben."],
  ],
};
const TXT = t => `<div class="sbox">${t}</div>`;
const FRAGE = (t, opts, ok) => ({ html: TXT(t), choice: { q: "", opts, ok, hint: "Eine Rechenfrage fragt: Wie viele?" }, lab: t });
const PM = (t, plus) => ({ e: [t], choice: { q: "", opts: ["plus", "minus"], ok: plus ? 0 : 1, hint: "Kommen welche dazu oder gehen welche weg?" }, small: true, lab: t });
const RECH = (t, f, a, op, b) => { const r = op === "+" ? a + b : a - b, wrong = op === "+" ? "−" : "+", first = (a + b) % 2 === 0;
  return { html: TXT(t) + TXT(f), choice: { q: "", opts: first ? [`${a} ${op} ${b}`, `${a} ${wrong} ${b}`] : [`${a} ${wrong} ${b}`, `${a} ${op} ${b}`], ok: first ? 0 : 1 }, e: [`Ergebnis: [${r}]`], small: true, lab: t }; };
const FLA = (t, f, a, op, b, ant, u = "") => { const r = op === "+" ? a + b : a - b;
  return { html: TXT(t), e: [`Frage: ${f}`, `Lösung: [${a}]${u} [${op}] [${b}]${u} = [${r}]${u}`, ant.replace("#", `[${r}]`)], small: true, lab: t }; };
const ZAEHL = (name, n) => ({ html: `<b style="font-size:18px">${name}</b>`, strich: STRICH(n), e: [`Anzahl: [${n}]`], small: true, row: true, lab: `Striche ${name}` });
const ZEICH = (name, n) => ({ html: `<b style="font-size:18px">${name}: ${n}</b>`, strich: STRICHL(n), lab: `Striche zeichnen ${name}` });
const BAR = n => "1".repeat(n) + "0".repeat(10 - n);
const MALBAR = (name, n, c = "r") => ({ html: `<b style="font-size:17px;min-width:70px;display:inline-block">${name}: ${n}</b>`, gmu: GMU([BAR(n)], 0, c), row: true, lab: `Streifen ${name}` });
const LIESBAR = (name, n) => ({ html: `<b style="font-size:17px;min-width:60px;display:inline-block">${name}</b>`, gmu: { ...GMU([BAR(n)], 0, "#9aa5ab"), mode: "show" }, e: [`[${n}]`], row: true, lab: `Ballons ${name}` });

const PAGES = [
 /* S. 2 */
 { t: "Sachrechnen – Fragen finden", foot: "Den Text vorlesen. Gemeinsam klären: Was wissen wir? Was wollen wir wissen?",
   tip: { l: ["Eine Rechenfrage fragt: Wie viele?"], r: ["Die Antwort steht nicht im Text. Ich rechne sie aus."] },
   tasks: [
    { lv: 1, txt: "Welche Frage passt? Tippe an.", cols: 1, items: [FRAGE("Es kommen 12 Kinder und 3 Erwachsene.", ["Wie viele Personen kommen?", "Wie heißen die Kinder?"], 0), FRAGE("Lea hat 8 Äpfel. Sie isst 2.", ["Wie viele Äpfel hat Lea noch?", "Welche Farbe haben die Äpfel?"], 0), FRAGE("Im Korb sind 10 Brezeln.", ["Wer backt die Brezeln?", "Wie viele Brezeln sind im Korb?"], 1)] },
    { lv: 1, txt: "Welche Frage passt? Tippe an.", cols: 1, items: [FRAGE("Ben hat 5 Autos. Er bekommt 3 dazu.", ["Wie viele Autos hat Ben jetzt?", "Welche Farbe hat das Auto?"], 0), FRAGE("Auf dem Baum sitzen 9 Vögel. 4 fliegen weg.", ["Wie heißt der Baum?", "Wie viele Vögel sitzen noch auf dem Baum?"], 1)] },
    { lv: 1, txt: "Was weißt du? Schreibe die Zahlen.", cols: 1, items: [{ html: TXT("Im Bus sitzen 9 Kinder. 3 steigen ein."), e: ["Zahlen: [9] und [3]"], small: true }, { html: TXT("Lea hat 12 Perlen. Sie verliert 2."), e: ["Zahlen: [12] und [2]"], small: true }] },
   ], more: "frage" },
 /* S. 3 */
 { t: "Sachrechnen – Plus oder minus?", foot: "Die Geschichte mit Plättchen nachspielen.",
   tip: { l: ["Es kommen welche dazu: plus.", "Es gehen welche weg: minus."] },
   tasks: [
    { lv: 1, mat: true, txt: "Plus oder minus? Tippe an.", cols: 1, items: [["Im Bus sitzen 9 Kinder. 3 steigen ein.", 1], ["Auf dem Teller liegen 7 Kekse. Tom isst 2.", 0], ["Mia hat 10 Murmeln. Sie verliert 4.", 0], ["Ben hat 6 Sticker. Er bekommt 5 dazu.", 1], ["Im Korb sind 12 Eier. 2 gehen kaputt.", 0]].map(([t, p]) => PM(t, p)) },
    { lv: 1, txt: "Plus oder minus? Tippe an.", cols: 1, items: [["Lisa hat 8 Bonbons. Sie isst 3.", 0], ["Auf der Wiese sind 6 Kühe. 4 kommen dazu.", 1], ["Im Glas sind 15 Kekse. Papa legt 5 dazu.", 1]].map(([t, p]) => PM(t, p)) },
    { lv: 3, txt: "Knobel: Erzähle eine Plus-Geschichte zu 5 + 3.", cols: 1, items: [{ e: ["Ich habe 5 Murmeln. Ich bekomme [3] dazu. Jetzt habe ich [8] Murmeln."], small: true }] },
   ], more: "pm" },
 /* S. 4 */
 { t: "Sachrechnen – Fragen und Lösungen", foot: "Mit Plättchen legen, dann rechnen.",
   tasks: [
    { lv: 1, txt: "Welche Rechnung passt? Tippe an und rechne.", cols: 1, items: [RECH("Im Bus sitzen 9 Kinder. 3 steigen ein.", "Wie viele Kinder sitzen jetzt im Bus?", 9, "+", 3), RECH("Auf dem Teller liegen 7 Kekse. Tom isst 2.", "Wie viele Kekse liegen noch da?", 7, "−", 2), RECH("Ben hat 6 Sticker. Er bekommt 5 dazu.", "Wie viele Sticker hat Ben jetzt?", 6, "+", 5), RECH("Im Korb sind 12 Eier. 2 gehen kaputt.", "Wie viele Eier sind noch heil?", 12, "−", 2)] },
    { lv: 1, txt: "Welche Rechnung passt? Tippe an und rechne.", cols: 1, items: [RECH("Im Bad sind 6 Enten. Tim bringt 4 dazu.", "Wie viele Enten sind jetzt im Bad?", 6, "+", 4), RECH("Auf dem Tisch liegen 11 Stifte. 1 fällt herunter.", "Wie viele Stifte liegen noch da?", 11, "−", 1)] },
    { lv: 2, txt: "Welche Rechnung passt? Tippe an und rechne.", cols: 1, items: [RECH("Oma hat 13 Blumen. Sie pflanzt 3 neue.", "Wie viele Blumen hat Oma jetzt?", 13, "+", 3)] },
   ], more: "rech" },
 /* S. 5 */
 { t: "Sachrechnen – Frage, Lösung, Antwort", foot: "Die Antwort nutzt die Wörter aus der Frage.",
   tasks: [
    { lv: 1, txt: "Rechne und schreibe die Antwort.", cols: 1, items: [FLA("Im Korb sind 8 Brötchen. Der Bäcker legt 5 dazu.", "Wie viele Brötchen sind es jetzt?", 8, "+", 5, "Antwort: Es sind jetzt # Brötchen."), FLA("Es sind 15 Brezeln da. 5 werden verkauft.", "Wie viele Brezeln sind noch da?", 15, "−", 5, "Antwort: Es sind noch # Brezeln da."), FLA("Tim kauft 10 Nussecken und 6 Berliner.", "Wie viele Teile kauft Tim insgesamt?", 10, "+", 6, "Antwort: Tim kauft insgesamt # Teile."), FLA("Mia hat 7 Muffins. Sie backt 5 dazu.", "Wie viele Muffins hat Mia jetzt?", 7, "+", 5, "Antwort: Mia hat jetzt # Muffins."), FLA("Im Korb sind 20 Äpfel. Die Kinder essen 6.", "Wie viele Äpfel sind noch im Korb?", 20, "−", 6, "Antwort: Es sind noch # Äpfel im Korb.")] },
   ], more: "fla" },
 /* S. 6 */
 { t: "Sachrechnen – Frage, Lösung, Antwort", foot: "Antwortsatz laut sprechen, dann ergänzen.",
   tasks: [
    { lv: 1, txt: "Rechne und schreibe die Antwort.", cols: 1, items: [FLA("Ein Kind kostet im Museum 4 €. Zwei Kinder gehen hin.", "Wie viel Euro müssen sie bezahlen?", 4, "+", 4, "Antwort: Sie müssen # € bezahlen.", " €"), FLA("Der Turm hat 20 Stufen. Lena ist 10 Stufen gegangen.", "Wie viele Stufen sind es noch?", 20, "−", 10, "Antwort: Es sind noch # Stufen."), FLA("Im Museum sind 30 Kinder und 5 Erwachsene.", "Wie viele Personen sind es insgesamt?", 30, "+", 5, "Antwort: Es sind insgesamt # Personen."), FLA("Ole hat 10 €. Er kauft ein Buch für 7 €.", "Wie viel Geld hat Ole noch?", 10, "−", 7, "Antwort: Ole hat noch # € übrig.", " €"), FLA("Im Zoo sind 9 Affen und 8 Bären.", "Wie viele Tiere sind es zusammen?", 9, "+", 8, "Antwort: Es sind zusammen # Tiere.")] },
   ], more: "fla" },
 /* S. 7 */
 { t: "Sachrechnen – Strichlisten", foot: "Erst die Fünferbündel zählen: 5, 10 … dann die einzelnen Striche.",
   tip: { l: ["Vier Striche, dann ein Strich quer."], vis: { strich: STRICH(5) }, r: ["Das sind 5."] },
   tasks: [
    { lv: 1, txt: "Zähle die Striche. Schreibe die Anzahl.", cols: 1, items: [["Tina", 5], ["Inga", 8], ["Max", 10], ["Leon", 6], ["Ali", 12]].map(([n, k]) => ZAEHL(n, k)) },
    { lv: 1, txt: "Zeichne die Striche.", cols: 3, items: [["Eda", 4], ["Ole", 7], ["Mia", 10]].map(([n, k]) => ZEICH(n, k)) },
    { lv: 3, txt: "Frage in deiner Klasse: Hast du ein Haustier? Zähle mit „＋ Strich“. Schreibe die Anzahl.", cols: 2, items: [{ html: "<b>ja</b>", e: ["Anzahl: [~gt0]"], small: true }, { html: "<b>nein</b>", e: ["Anzahl: [~gt0]"], small: true }] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [{ e: ["5 + 5 + 2 = [12]"] }, { e: ["5 + 3 = [8]"] }, { e: ["5 + 5 + 5 = [15]"] }] },
   ], more: "strich" },
 /* S. 8 */
 { t: "Sachrechnen – Streifenbilder", foot: "Kästchen einzeln abzählen und mit dem Finger mitgehen.",
   tip: { l: ["Für jeden Treffer male ich ein Kästchen."], vis: { gmu: { ...GMU([BAR(3)], 0, "r"), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Male das Streifenbild: Tippe die Kästchen von links an.", cols: 1, items: [["Tina", 5], ["Inga", 8], ["Max", 10], ["Leon", 6]].map(([n, k]) => MALBAR(n, k)) },
    { lv: 1, txt: "Wie viele Luftballons? Schreibe.", cols: 1, items: [["blau", 7], ["grün", 4], ["gelb", 9]].map(([n, k]) => LIESBAR(n, k)) },
    { lv: 1, txt: "Lies ab und rechne.", cols: 1, items: [{ e: ["Am meisten: [gelb]. Am wenigsten: [grün]."], small: true }, { e: ["Gelb und grün zusammen: [13]"], small: true }, { e: ["So viele gelbe mehr als grüne: [5]"], small: true }] },
    { lv: 2, txt: "Male ein Streifenbild: Äpfel 6, Birnen 3, Bananen 8.", cols: 1, items: [["Äpfel", 6, "g"], ["Birnen", 3, "y"], ["Bananen", 8, "o"]].map(([n, k, c]) => MALBAR(n, k, c)) },
   ], more: "bar" },
 /* S. 9 */
 { t: "Sachrechnen – Kombinieren", foot: "Erst ein Hemd mit allen Hosen, dann das nächste Hemd.",
   tip: { l: ["Blaues Hemd, graue Hose."], vis: { kombi: { ...KOMBI([["hemd", "b"]], [["hose", "gr"]]), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Flo hat 2 Hemden und 2 Hosen. Stelle alle Möglichkeiten zusammen.", cols: 1, items: [{ kombi: KOMBI([["hemd", "b"], ["hemd", "g"]], [["hose", "gr"], ["hose", "br"]]), e: ["Flo hat [4] Möglichkeiten."], lab: "Kombinieren 2×2" }] },
    { lv: 2, txt: "Jetzt hat Flo 3 Hemden und 2 Hosen.", cols: 1, items: [{ kombi: KOMBI([["hemd", "b"], ["hemd", "g"], ["hemd", "y"]], [["hose", "gr"], ["hose", "br"]]), e: ["Flo hat [6] Möglichkeiten."], lab: "Kombinieren 3×2" }] },
    { lv: 2, txt: "Flex hat 2 Pullover und 2 Kappen. Stelle alle Möglichkeiten zusammen.", cols: 1, items: [{ kombi: KOMBI([["kappe", "gr"], ["kappe", "m"]], [["pulli", "b"], ["pulli", "y"]]), e: ["Flex hat [4] Möglichkeiten."], lab: "Kombinieren Pulli" }] },
   ], more: "kombi" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Plus oder minus?", cols: 1, items: [PM("Ali hat 9 Murmeln. Er bekommt 4 dazu.", 1)] },
    { lv: 1, txt: "Welche Rechnung passt? Tippe an und rechne.", cols: 1, items: [RECH("Auf dem Spielplatz sind 14 Kinder. 4 gehen nach Hause.", "Wie viele Kinder sind noch da?", 14, "−", 4)] },
    { lv: 1, txt: "Zähle die Striche.", cols: 1, items: [ZAEHL("Eda", 7), ZAEHL("Ole", 11)] },
    { lv: 1, txt: "Rechne und schreibe die Antwort.", cols: 1, items: [FLA("Lina hat 6 Hefte. Sie kauft 4 dazu.", "Wie viele Hefte hat Lina jetzt?", 6, "+", 4, "Antwort: Lina hat jetzt # Hefte.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde die passende Frage.", "Ich weiß, ob plus oder minus.", "Ich schreibe einen Antwortsatz.", "Ich zähle Strichlisten."] },
   ] },
];

const DING = ["Murmeln", "Sticker", "Kekse", "Perlen", "Karten"];
const MORE = {
  frage: { cols: 1, n: 2, gen: () => { const d = pick(DING), a = rnd(5, 15), b = rnd(1, 5); const f = Math.random() < .5; return FRAGE(`Tim hat ${a} ${d}. Er bekommt ${b} dazu.`, f ? [`Wie viele ${d} hat Tim jetzt?`, `Wo wohnt Tim?`] : [`Wo wohnt Tim?`, `Wie viele ${d} hat Tim jetzt?`], f ? 0 : 1); } },
  pm: { cols: 1, n: 3, gen: () => { const d = pick(DING), a = rnd(6, 15), b = rnd(1, 5), p = Math.random() < .5; return PM(`Ida hat ${a} ${d}. ${p ? `Sie bekommt ${b} dazu.` : `Sie verschenkt ${b}.`}`, p); } },
  rech: { cols: 1, n: 2, gen: () => { const d = pick(DING), a = rnd(6, 15), b = rnd(1, 5), p = Math.random() < .5; return RECH(`Ida hat ${a} ${d}. ${p ? `Sie bekommt ${b} dazu.` : `Sie verschenkt ${b}.`}`, `Wie viele ${d} hat Ida jetzt?`, a, p ? "+" : "−", b); } },
  fla: { cols: 1, n: 1, gen: () => { const d = pick(DING), a = rnd(6, 15), b = rnd(1, 5); return FLA(`Ben hat ${a} ${d}. Er bekommt ${b} dazu.`, `Wie viele ${d} hat Ben jetzt?`, a, "+", b, `Antwort: Ben hat jetzt # ${d}.`); } },
  strich: { cols: 1, n: 2, gen: () => ZAEHL(pick(["Ina", "Tom", "Ela"]), rnd(3, 16)) },
  bar: { cols: 1, n: 2, gen: () => MALBAR(pick(["Ina", "Tom", "Ela"]), rnd(1, 10)) },
  kombi: { cols: 1, n: 1, gen: () => ({ kombi: KOMBI([["hemd", "r"], ["hemd", "b"]], [["hose", "gr"], ["hose", "br"], ["hose", "b"]]), e: ["Es gibt [6] Möglichkeiten."] }) },
};
