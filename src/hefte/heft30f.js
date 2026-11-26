/* Heft 30 F · Aufgabenfamilien und Sachaufgaben (Einmaleins) (Förderheft, lila Eule)
   Quelle: Mathe2_Heft30F_Aufgabenfamilien_und_Sachaufgaben.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "heft30f", nr: "30 F", version: 1,
  title: "Aufgabenfamilien und Sachaufgaben",
  sub: "Mal und geteilt in Familien, Einkaufen und Sachaufgaben · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Was ist gefragt? Male ein Bild oder lege mit Plättchen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger."],
    ["Aufbau", "Zwei Malaufgaben am Punktefeld (Reihen und Spalten) → zwei Geteiltaufgaben am selben Feld → Aufgabenfamilie im Zahlenhaus, erst mit Punktefeld, dann ohne → Einkaufen mit kleinen Preisen → Sachaufgaben: erst nur die Frage erkennen, dann mit Hilfesatz rechnen, zuletzt ohne Hilfe."],
    ["Sachaufgaben", "Die Hilfesätze (z. B. „3 Teller mit je 5 Keksen“) übersetzen den Text in das Sprachmuster der Malaufgabe. Lassen Sie die Kinder bei Unsicherheit zuerst ein Bild legen. Texte können vorgelesen werden (🔊)."],
    ["Typische Hürden", "Die Kinder rechnen mit allen Zahlen aus dem Text plus: zuerst immer fragen „Was ist gefragt?“. · In der Antwort fehlt die Einheit oder der ganze Satz: Antwortsatz mit Lücke vorgeben."],
  ],
};
const WARE = { Blume: ["🌸", 2], Kekse: ["🍪", 3], Stern: ["⭐", 5], Apfel: ["🍎", 6] };
const STAND = `<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center">${Object.entries(WARE).map(([n, [ic, p]]) => `<span style="text-align:center;font-size:15px"><span style="font-size:26px">${ic}</span> <b class="zk" style="width:auto;padding:0 5px;font-size:16px;height:30px">${p} €</b><br>${n}</span>`).join("")}</div>`;
const MZ = (a, b, ex) => ex ? `${a} · ${b} = ${a * b}` : `${a} · ${b} = [${a * b}]`;
const GZ = (a, b, ex) => ex ? `${a} : ${b} = ${a / b}` : `${a} : ${b} = [${a / b}]`;
const ZWEIM = (r, c, ex) => ({ arr: ARR(r, c), e: [MZ(r, c, ex), MZ(c, r, ex)], ex, lab: `${r} · ${c}` });
const ZWEIG = (r, c, ex, pic = true) => ({ ...(pic ? { arr: ARR(r, c) } : {}), e: [MZ(r, c, true), GZ(r * c, c, ex), GZ(r * c, r, ex)], ex, lab: `${r * c} geteilt` });
const FAM = (a, b, o = {}) => { const s = a * b, X = v => o.all ? `[${v}]` : String(v);
  return { ...(o.pic ? { arr: ARR(a, b) } : {}), haus: { top: o.miss ? `${a}\u2003${s}\u2003?` : `${a}\u2003${s}\u2003${b}`, rows: [`${X(a)} · ${X(b)} = [${s}]`, `${X(b)} · ${X(a)} = [${s}]`, `${X(s)} : ${X(a)} = [${b}]`, `${X(s)} : ${X(b)} = [${a}]`] }, lab: `Familie ${a}, ${b}, ${s}` }; };
const KAUF = (w, n, ex) => { const [ic, p] = WARE[w]; return { grp: GRP("frei", ic, [n]), e: [ex ? `${n} · ${p} € = ${n * p} €` : `[${n}] · [${p}] € = [${n * p}] €`], ex, lab: `${n} × ${w}` }; };
const FRAGE = (txt, opts, ok) => ({ e: [txt], choice: { q: "", opts, ok, hint: "Welche Frage kannst du mit den Zahlen aus dem Text beantworten?" }, small: true });
const SACH = (txt, frage, a, op, b, antw, hilfe) => { const r = op === "·" ? a * b : a / b;
  return { e: [txt, `Frage: ${frage}`, `Lösung: [${a}] ${op === "·" ? "·" : ":"} [${b}] = [${r}]`, `Antwort: ${antw.replace("#", `[${r}]`)}`, ...(hilfe ? [`Hilfe: ${hilfe}`] : [])], small: true, lab: txt.slice(0, 40) }; };
const MG = (txt, mal) => ({ e: [txt], choice: { q: "", opts: ["mal", "geteilt"], ok: mal ? 0 : 1, hint: "Kennst du die Gruppen und wie viele in jeder? Dann mal." }, small: true });

const PAGES = [
 /* S. 2 */
 { t: "Zwei Malaufgaben",
   tip: { l: ["Ein Punktefeld, zwei Malaufgaben."], vis: { arr: ARR(3, 4) }, eq: "3 · 4 = 12<br>4 · 3 = 12", r: ["3 Reihen mit je 4. Oder 4 Spalten mit je 3."] },
   tasks: [
    { lv: 1, txt: "Schreibe zwei Malaufgaben.", cols: 2, items: [[2, 5], [3, 6], [4, 5], [2, 7]].map(([r, c]) => ZWEIM(r, c)) },
    { lv: 1, txt: "Male ein Punktefeld zu 2 · 4. Schreibe beide Malaufgaben.", cols: 1, items: [{ arr: ARRL(2, 4), e: [MZ(2, 4), "[4] · [2] = [8]"], lab: "Punktefeld 2 · 4" }] },
    { lv: 1, txt: "", cols: 2, items: [[5, 3], [10, 2]].map(([a, b]) => ({ e: [MZ(a, b), MZ(b, a)] })) },
   ], more: "mal" },
 /* S. 3 */
 { t: "Zwei Geteiltaufgaben",
   tip: { l: ["12 Punkte.", "In Reihen mit je 4: 3 Reihen."], vis: { arr: ARR(3, 4) }, eq: "12 : 4 = 3<br>12 : 3 = 4", r: ["In Spalten mit je 3: 4 Spalten."] },
   tasks: [
    { lv: 1, txt: "Zur Malaufgabe gehören zwei Geteiltaufgaben.", cols: 2, items: [[2, 5], [3, 6], [4, 5], [2, 7]].map(([r, c], i) => ZWEIG(r, c, false)) },
    { lv: 2, txt: "", cols: 2, items: [[5, 6], [3, 8]].map(([r, c]) => ZWEIG(r, c, false, false)) },
    { lv: 2, txt: "", cols: 1, items: [{ e: [MZ(2, 7, true), GZ(14, 7)] }] },
   ], more: "geteilt" },
 /* S. 4 */
 { t: "Aufgabenfamilien",
   tip: { l: ["Diese 4 Aufgaben sind eine Familie."], eq: "2 · 6 = 12 · 6 · 2 = 12<br>12 : 2 = 6 · 12 : 6 = 2" },
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [[2, 5], [3, 4]].map(([a, b]) => FAM(a, b, { pic: true })) },
    { lv: 1, txt: "", cols: 2, items: [[4, 10], [5, 3]].map(([a, b]) => FAM(a, b, { pic: true })) },
    { lv: 1, txt: "", cols: 2, items: [[2, 9], [5, 4]].map(([a, b]) => FAM(a, b)) },
    { lv: 2, txt: "", cols: 2, items: [FAM(4, 6)] },
   ], more: "fam" },
 /* S. 5 */
 { t: "Aufgabenfamilien",
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [[2, 8], [5, 6]].map(([a, b]) => FAM(a, b)) },
    { lv: 2, txt: "Schreibe die Aufgaben selbst.", cols: 2, items: [[3, 5], [2, 9]].map(([a, b]) => FAM(a, b, { all: true })) },
    { lv: 2, txt: "Welche Zahl fehlt im Dach?", cols: 2, items: [[4, 5], [3, 7]].map(([a, b]) => ({ ...FAM(a, b, { miss: true }), e: [`Im Dach fehlt: [${b}]`] })) },
    { lv: 3, txt: "Eine Aufgabenfamilie mit 3, 6 und 18.", cols: 2, items: [FAM(3, 6, { all: true })] },
    { lv: 2, txt: "Welche Zahl fehlt im Dach?", cols: 2, items: [{ ...FAM(5, 9, { miss: true }), e: ["Im Dach fehlt: [9]"] }] },
   ], more: "fam" },
 /* S. 6 */
 { t: "Einkaufen",
   tip: { l: ["Am Stand:"], eq: STAND, wide: true },
   tasks: [
    { lv: 1, txt: "Wie viel kostet es? Schreibe die Malaufgabe.", cols: 2, items: [KAUF("Blume", 2, true), KAUF("Stern", 2), KAUF("Kekse", 3), KAUF("Blume", 5), KAUF("Apfel", 2), KAUF("Stern", 3)] },
    { lv: 2, txt: "Tom hat 10 €. Wie viele Blumen kann er kaufen?", cols: 1, items: [{ e: ["[10] € : [2] € = [5], er kann [5] Blumen kaufen."] }] },
    { lv: 2, txt: "Was kostet mehr? Tippe an.", cols: 1, items: [{ choice: { q: "", opts: ["3 Sterne", "4 Kekse"], ok: 0, hint: "Rechne beide Preise aus: 3 · 5 € und 4 · 3 €." } }] },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 2, items: [KAUF("Apfel", 4), KAUF("Kekse", 2)] },
   ], more: "geld" },
 /* S. 7 */
 { t: "Was ist gefragt?",
   merk: "So löst du eine Sachaufgabe: 1. Lies genau. 2. Was ist gefragt? 3. Rechne. 4. Schreibe die Antwort.",
   tasks: [
    { lv: 1, txt: "Was ist gefragt? Tippe an.", cols: 1, items: [FRAGE("Auf einem Teller liegen 5 Kekse. Es sind 3 Teller.", ["Wie viele Teller sind es?", "Wie viele Kekse sind es zusammen?", "Wer hat die Kekse gebacken?"], 1)] },
    { lv: 1, txt: "Was ist gefragt? Tippe an.", cols: 1, items: [FRAGE("Tim hat 12 Murmeln. Er teilt sie gerecht mit Ben.", ["Wie viele Murmeln bekommt jedes Kind?", "Wie alt ist Tim?", "Wie viele Kinder sind es?"], 0)] },
    { lv: 1, txt: "Lege ein Bild zur Aufgabe 1. Rechne.", cols: 1, items: [{ grp: GRPL("teller", "🍪", [5, 5, 5]), e: ["[3] · [5] = [15]"], lab: "Bild 3 Teller mit je 5" }] },
    { lv: 1, txt: "Was ist gefragt? Tippe an.", cols: 1, items: [FRAGE("In einem Glas sind 10 Murmeln. Es sind 3 Gläser.", ["Wie viele Murmeln sind es?", "Welche Farbe haben die Gläser?"], 0)] },
   ], more: "mg" },
 /* S. 8 */
 { t: "Sachaufgaben: mal",
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [SACH("Auf einem Teller liegen 5 Kekse. Es sind 3 Teller.", "Wie viele Kekse sind es?", 3, "·", 5, "Es sind # Kekse.", "3 Teller mit je 5 Keksen → 3 · 5")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("In einem Netz sind 10 Bälle. Es sind 4 Netze.", "Wie viele Bälle sind es?", 4, "·", 10, "Es sind # Bälle.", "4 Netze mit je 10 Bällen")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Ein Fahrrad hat 2 Räder. Im Hof stehen 6 Fahrräder.", "Wie viele Räder sind es?", 6, "·", 2, "Es sind # Räder.")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("Eine Hand hat 5 Finger. 4 Kinder halten je eine Hand hoch.", "Wie viele Finger sind es?", 4, "·", 5, "Es sind # Finger.")] },
    { lv: 1, txt: "Mal oder geteilt? Tippe an.", cols: 1, items: [MG("5 Kinder haben je 3 Bälle. Wie viele Bälle sind es?", true)] },
   ], more: "mg" },
 /* S. 9 */
 { t: "Sachaufgaben: geteilt",
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [SACH("Tim hat 12 Murmeln. Er teilt sie gerecht mit Ben.", "Wie viele Murmeln bekommt jedes Kind?", 12, ":", 2, "Jedes Kind bekommt # Murmeln.", "12 Murmeln auf 2 Kinder verteilen → 12 : 2")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("15 Kinder spielen. Immer 5 Kinder sind eine Gruppe.", "Wie viele Gruppen sind es?", 15, ":", 5, "Es sind # Gruppen.", "Immer 5 zusammen → 15 : 5")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("Mama kauft 20 Eier. In einen Karton passen 10 Eier.", "Wie viele Kartons braucht sie?", 20, ":", 10, "Sie braucht # Kartons.")] },
    { lv: 2, txt: "", cols: 1, items: [SACH("16 Kekse werden gerecht auf 4 Teller verteilt.", "Wie viele Kekse liegen auf jedem Teller?", 16, ":", 4, "Auf jedem Teller liegen # Kekse.")] },
    { lv: 1, txt: "Mal oder geteilt? Tippe an.", cols: 1, items: [MG("20 Bälle, immer 5 in ein Netz. Wie viele Netze?", false)] },
   ], more: "mg" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 2, items: [FAM(3, 5)] },
    { lv: 1, txt: "", cols: 1, items: [SACH("In einer Tüte sind 4 Äpfel. Es sind 5 Tüten.", "Wie viele Äpfel sind es?", 5, "·", 4, "Es sind # Äpfel.")] },
    { lv: 1, txt: "", cols: 1, items: [SACH("18 Stifte werden gerecht auf 2 Becher verteilt.", "Wie viele Stifte sind in jedem Becher?", 18, ":", 2, "In jedem Becher sind # Stifte.")] },
    { lv: 1, txt: "", cols: 1, items: [{ e: [MZ(3, 6, true), GZ(18, 6)] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich schreibe zu einem Punktefeld vier Aufgaben.", "Ich finde heraus, was gefragt ist.", "Ich löse Sachaufgaben mit mal und geteilt."] },
   ] },
];

const MORE = {
  mal: { cols: 2, n: 4, gen: () => ZWEIM(rnd(2, 5), rnd(2, 8)) },
  geteilt: { cols: 2, n: 4, gen: () => ZWEIG(rnd(2, 5), rnd(2, 8), false) },
  fam: { cols: 2, n: 2, gen: () => FAM(rnd(2, 9), rnd(2, 9)) },
  geld: { cols: 2, n: 4, gen: () => KAUF(pick(Object.keys(WARE)), rnd(2, 5)) },
  mg: { cols: 1, n: 2, gen: () => { const a = rnd(2, 6), b = rnd(2, 6); return Math.random() < .5 ? MG(`${a} Kinder haben je ${b} Stifte. Wie viele Stifte sind es?`, true) : MG(`${a * b} Stifte, immer ${b} in eine Dose. Wie viele Dosen?`, false); } },
};
