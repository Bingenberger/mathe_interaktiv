/* Klasse 1 · Heft 44 F · Sachrechnen und Daten (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft44F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   BILDW Bild zum Text · PASST Aufgabe zum Bild · TXT Aufgabe zum Text · FRA Frage/Rechnung/Antwort · STR Strichliste · BALK Streifenbild (MAL) */
const HEFT = {
  id: "k1heft44f", nr: "44 F", klasse: 1, version: 1,
  title: "Sachrechnen und Daten",
  sub: "Bild, Text und Aufgabe, Rechengeschichten, Strichlisten und Diagramme · in kleinen Schritten",
  tool: ["zf", "rr"],
  hint: "Tipp: Kommt etwas dazu? Dann rechne plus. Geht etwas weg? Dann rechne minus.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Sachsituationen noch nicht in Rechnungen übersetzen. Erst wird zum Bild erzählt, dann wird der Text zweimal gelesen. Signalwörter (dazu, ein → plus; weg, verschenkt, isst → minus) helfen."],
    ["Aufbau", "Bild und Text zuordnen → Aufgabe zum Bild (plus oder minus) → Aufgabe zum Text → Rechengeschichten mit Frage, Rechnung und Antwort → Strichlisten → Streifenbilder lesen und malen."],
    ["Typische Hürden", "Die Zahlen werden ohne Blick auf die Handlung verrechnet: erst erzählen, was passiert. · Der Antwortsatz fehlt: die Frage nochmals lesen. · Bei Strichlisten wird der 5. Strich nicht quer gemacht: in Fünferbündeln zählen."],
    ["Interaktive Umsetzung", "Bilder und Aufgaben antippen, Zahlen und Rechenzeichen eintippen. Bei der Strichliste die Striche antippen. Beim Streifenbild Kästchen antippen."],
  ],
};
const SZ = (a, op, b, d) => `<div class="k1txt" style="font-size:30px;line-height:1.3">${d.repeat(a)}${op === "+" ? ` <span style="font-size:20px">+ dazu:</span> ${d.repeat(b)}` : ""}</div>${op === "−" ? `<div class="k1txt">${b} davon ${{ "🎈": "platzen", "🐟": "schwimmen weg", "🐦": "fliegen weg", "🍪": "werden gegessen" }[d] || "gehen weg"}.</div>` : ""}`;
const PASST = (a, op, b, d) => { const o = [`${a} + ${b} = ${a + b}`, `${a} − ${b} = ${a - b}`], ok = op === "+" ? 0 : 1; return { html: SZ(a, op, b, d), choice: { q: "", opts: o, ok }, small: true, lab: `${a} ${op} ${b} ${d}` }; };
const BILDW = (satz, bilder, ok) => ({ html: `<div class="k1txt"><b>${satz}</b></div>`, bw: BW(bilder.map(b => ({ html: `<span style="font-size:24px">${b}</span>` })), [ok]), lab: satz });
const TXT = (t, a, op, b) => ({ html: `<div class="k1txt">${t}</div>`, e: [`[${a}] [${op === "+" ? "+" : "−"}] [${b}] = [${op === "+" ? a + b : a - b}]`], lab: t });
const FRA = (t, frage, a, op, b, ant) => ({ html: `<div class="k1txt">${t}<br><b>Frage:</b> ${frage}</div>`, e: [`Rechnung: [${a}] [${op}] [${b}] = [${op === "+" ? a + b : a - b}]`, `Antwort: ${ant.replace("#", `[${op === "+" ? a + b : a - b}]`)}`], lab: frage });
const STRL1 = (d, n) => ({ html: `<div class="k1txt"><span style="font-size:26px">${d}</span></div>`, strich: STRICHL(n), e: [`[${n}]`], small: true, lab: `Strichliste ${d}` });
const BALK = (d, n, max = 6) => ({ html: `<div class="k1txt"><span style="font-size:26px">${d}</span> ${n}</div>`, mal: MAL(max, "1".repeat(n) + "0".repeat(max - n), "#5b9bd5"), lab: `Streifen ${d} ${n}` });

const PAGES = [
 /* S. 2 */
 { t: "Sachrechnen – Bild und Text", foot: "Erst erzählen, dann Texte vorlesen und zuordnen.",
   tip: { l: ["Ich erzähle zum Bild:", "„Ich sehe 3 Äpfel. 2 kommen dazu.“"] },
   tasks: [
    { lv: 1, txt: "Welches Bild passt? Tippe an.", cols: 1, items: [BILDW("2 rote und 3 grüne Äpfel.", ["🍎🍎🍏🍏🍏", "🎈🎈🎈🎈💥"], 0), BILDW("5 Ballons. 1 platzt.", ["🍎🍎🍏🍏🍏", "🎈🎈🎈🎈💥"], 1)] },
    { lv: 1, txt: "Noch zwei Bilder. Welches passt?", cols: 1, items: [BILDW("3 gelbe und 3 blaue Sterne.", ["🐟🐟 ➜ 🐟🐟", "⭐⭐⭐💙💙💙"], 1), BILDW("4 Fische. 2 schwimmen weg.", ["🐟🐟 ➜ 🐟🐟", "⭐⭐⭐💙💙💙"], 0)] },
   ] },
 /* S. 3 */
 { t: "Sachrechnen – Bild und Aufgabe", foot: "Zwei Möglichkeiten: Plus oder Minus.",
   tip: { l: ["Kommt etwas dazu? → +", "Geht etwas weg? → −"] },
   tasks: [
    { lv: 1, txt: "Welche Aufgabe passt? Tippe an.", cols: 2, items: [PASST(3, "+", 2, "🍎"), PASST(6, "−", 2, "🎈"), PASST(4, "+", 4, "⭐"), PASST(7, "−", 3, "🐦")] },
   ], more: "passt" },
 /* S. 4 */
 { t: "Sachrechnen – Text und Aufgabe", foot: "Signalwörter: dazu, ein → plus; weg, verschenkt, isst → minus.",
   tip: { l: ["Ich lese den Text zweimal.", "Dann schreibe ich die Aufgabe."] },
   tasks: [
    { lv: 1, txt: "Schreibe die Aufgabe.", cols: 1, items: [TXT("Paul hat 5 Murmeln. Er bekommt 2 dazu.", 5, "+", 2), TXT("Nina hat 8 Sticker. Sie verschenkt 3.", 8, "−", 3), TXT("Im Bus sitzen 6 Kinder. 4 steigen ein.", 6, "+", 4), TXT("Auf dem Teller liegen 9 Kekse. Tim isst 2.", 9, "−", 2)] },
    { lv: 1, txt: "Schreibe die Aufgabe.", cols: 1, items: [TXT("Im Baum sitzen 10 Vögel. 5 fliegen weg.", 10, "−", 5), TXT("Lea hat 4 Stifte. Sie bekommt 4 dazu.", 4, "+", 4), TXT("Im Glas sind 7 Bonbons. Mia isst 1.", 7, "−", 1), TXT("Am Tisch sitzen 3 Kinder. 5 kommen dazu.", 3, "+", 5)] },
   ], more: "txt" },
 /* S. 5 */
 { t: "Sachrechnen – Rechengeschichten", foot: "Nacherzählen, rechnen, Antwortsatz ergänzen.",
   tasks: [
    { lv: 1, txt: "Frage, Rechnung, Antwort", cols: 1, items: [FRA("In der Schale liegen 5 Äpfel. Opa legt 3 dazu.", "Wie viele Äpfel sind es?", 5, "+", 3, "Es sind # Äpfel.")] },
    { lv: 1, txt: "Frage, Rechnung, Antwort", cols: 1, items: [FRA("Lena hat 7 Ballons. 2 platzen.", "Wie viele Ballons hat sie noch?", 7, "−", 2, "Sie hat noch # Ballons.")] },
    { lv: 2, txt: "Frage, Rechnung, Antwort", cols: 1, items: [FRA("Im Teich schwimmen 6 Fische. 3 kommen dazu.", "Wie viele Fische sind es?", 6, "+", 3, "Es sind # Fische.")] },
   ], more: "txt" },
 /* S. 6 */
 { t: "Daten – Strichlisten", foot: "Gezählte Dinge abhaken. Strichliste und Zahl.",
   tip: { l: ["Für jedes Ding ein Strich.", "Der 5. Strich geht quer."] },
   tasks: [
    { lv: 1, txt: "Zähle.", cols: 1, items: [{ html: `<div class="k1txt" style="font-size:30px;line-height:1.4">⚽🌟📘⚽🌟🌟📘⚽🌟⚽🌟🌟</div>`, e: ["⚽: [4]", "📘: [2]", "🌟: [6]"], small: true, lab: "Dinge zählen" }] },
    { lv: 1, txt: "Mache eine Strichliste: Tippe die Striche an.", cols: 3, items: [STRL1("⚽", 4), STRL1("📘", 2), STRL1("🌟", 6)] },
    { lv: 1, txt: "Wovon gibt es am meisten?", cols: 1, items: [{ choice: { q: "", opts: ["⚽", "📘", "🌟"], ok: 2 }, lab: "am meisten" }] },
   ] },
 /* S. 7 */
 { t: "Daten darstellen", foot: "Anzahl als Kästchen. Am meisten: Bücher, am wenigsten: Ballons.",
   tip: { l: ["Für jedes Ding male ich", "ein Kästchen an."] },
   tasks: [
    { lv: 1, txt: "Male ein Streifenbild: Tippe die Kästchen an.", cols: 1, items: [BALK("⚽", 3), BALK("📘", 5), BALK("🎈", 2)] },
    { lv: 1, txt: "Lies das Streifenbild.", cols: 2, items: [{ choice: { q: "Am meisten:", opts: ["⚽", "📘", "🎈"], ok: 1 }, lab: "am meisten" }, { choice: { q: "Am wenigsten:", opts: ["⚽", "📘", "🎈"], ok: 2 }, lab: "am wenigsten" }] },
   ], more: "balk" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Aufgabe passt?", cols: 2, items: [PASST(4, "+", 2, "🍎"), PASST(5, "−", 3, "🎈")] },
    { lv: 1, txt: "Schreibe die Aufgabe.", cols: 1, items: [TXT("Ben hat 7 Murmeln. Er verliert 3.", 7, "−", 3)] },
    { lv: 1, txt: "Male: 3 Bälle, 5 Sterne.", cols: 1, items: [BALK("⚽", 3), BALK("🌟", 5)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde die Aufgabe zum Bild.", "Ich finde die Aufgabe zum Text.", "Ich kann Strichlisten lesen."] },
   ] },
];
const DG = ["🍎", "🎈", "⭐", "🐦", "🍪", "🐟"];
const GESCH = [["Mia hat # Murmeln. Sie bekommt % dazu.", "+"], ["Im Bus sitzen # Kinder. % steigen aus.", "−"], ["Auf dem Teller liegen # Kekse. Tom isst %.", "−"], ["Im Garten sind # Hasen. % kommen dazu.", "+"]];
const MORE = {
  passt: { cols: 2, n: 2, gen: () => { const a = rnd(3, 7), b = rnd(1, a - 1); return PASST(a, rnd(0, 1) ? "+" : "−", b, DG[rnd(0, 5)]); } },
  txt: { cols: 1, n: 2, gen: () => { const [t, op] = GESCH[rnd(0, 3)], a = rnd(4, 8), b = rnd(1, op === "+" ? 10 - a : a - 1); return TXT(t.replace("#", a).replace("%", b), a, op, b); } },
  balk: { cols: 1, n: 2, gen: () => BALK(["⚽", "📘", "🎈", "🌟"][rnd(0, 3)], rnd(1, 6)) },
};
