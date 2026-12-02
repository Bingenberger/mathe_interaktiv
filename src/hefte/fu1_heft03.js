/* Fuchsheft 3 (Klasse 1, Forderheft) · Gleich & Waage
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft3_Gleich_und_Waage.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). BAL(links, rechts, Neigung) Balkenwaage als SVG-Text. */
const HEFT = {
  id: "fu1heft03", nr: "3", klasse: 1, fuchs: "1", version: 1,
  title: "Gleich & Waage",
  sub: "Was heißt eigentlich „gleich“?",
  tool: ["waage", "zf"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Das Gleichheitszeichen bedeutet „ist gleich viel wie“ – nicht „ergibt“. Die Balkenwaage macht diese Beziehung sichtbar. Der Zahlenraum bleibt bis 20; der Anspruch entsteht über Anforderungsbereich II und III. Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Zahlen und Operationen: Gleichheitszeichen als Relation, Rechengesetze nutzen, Beziehungen zwischen Termen · Leitidee Muster und Strukturen: Veränderungen in Gleichungen beschreiben (Vorstufe algebraischen Denkens) · Argumentieren, Problemlösen, Darstellen."],
    ["Material", "Balkenwaage (oder Mathe-Waage), gleich schwere Würfel, Wendeplättchen."],
    ["S. 2–5", "Zentrale Fehlvorstellung „=“ als „ergibt“ (S. 2/3 thematisiert sie direkt). Balkenwaage als Modell, wenn möglich mit echter Waage handeln. Symbolrätsel = einfache Gleichungssysteme (rechts unten: Differenz zweier Gleichungen). Ersetzen auf der Waage (Transitivität) mit Material nachlegen."],
    ["S. 6–8", "Platzhalter an allen Stellen, Ungleichungen mit Lösungsmengen. Relationales Denken: Vergleichen über Struktur – bei AB III das Ausrechnen untersagen. Ausgleichen: halber Unterschied; gerade/ungerade ohne Fachbegriff."],
    ["S. 9–10", "Falsche Gleichheitsketten (5 + 3 = 8 + 2 = 10) erkennen. Gegensinniges und gleichsinniges Verändern auf beiden Seiten – Begründung an der Waage."],
    ["Interaktive Umsetzung", "Zahlen und Zeichen eintippen, Antworten antippen. Begründungen schreiben die Kinder in ein freies Feld; danach können sie eine Beispiel-Lösung aufdecken."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const SB = t => `<div class="sbox" style="font-size:19px">${t}</div>`;
const W = v => `<tspan class="gw">${v}</tspan>`;
/* BAL(["8","5"], ["6","?"], tilt): tilt −1 links schwerer, 1 rechts schwerer */
const BAL = (L, R, t = 0) => { const a = -t * 8, dy = t * 12;
  const side = (arr, cx, y) => { const ws = arr.map(v => /^[0-9?]+$/.test(v) ? 30 : 22 * [...v].length / 2 + 8), tot = ws.reduce((p, q) => p + q + 4, -4); let x = cx - tot / 2;
    return arr.map((v, k) => { const w = ws[k], o = x; x += w + 4; return /^[0-9?]+$/.test(v) ? `<rect x="${o}" y="${y - 26}" width="${w}" height="26" rx="5" fill="${v === "?" ? "#fff" : "#ffe0b2"}" stroke="#8d6e63" stroke-width="2"${v === "?" ? ' stroke-dasharray="4 3"' : ""}/><text x="${o + w / 2}" y="${y - 7}" text-anchor="middle" font-size="16" font-weight="700" fill="#333">${v}</text>` : `<text x="${o + w / 2}" y="${y - 6}" text-anchor="middle" font-size="20">${v}</text>`; }).join(""); };
  return `<svg viewBox="0 0 260 104" width="250" height="100" role="img" aria-label="Waage: links ${L.join(" und ")}, rechts ${R.join(" und ")}"><path d="M120 100 L140 100 L130 54 Z" fill="#6d4c41"/><g transform="rotate(${a} 130 54)"><rect x="10" y="51" width="240" height="6" rx="3" fill="#6d4c41"/></g>${side(L, 62, 50 + dy)}${side(R, 198, 50 - dy)}</svg>`; };
const GL = (t, ok) => ({ html: `<div class="k1txt" style="font-size:20px">${t}</div>`, choice: { q: "", opts: ["ja", "nein"], ok: ok ? 0 : 1 }, small: true, lab: t });
const VGL = (l, r, s) => ({ e: [`${l} [${s}] ${r}`], lab: `${l} ? ${r}` });
const TT = (n, col) => `<span style="display:inline-flex;flex-direction:column-reverse;gap:2px" aria-hidden="true">${`<span style="width:26px;height:14px;background:${col};border:1px solid #555;border-radius:2px"></span>`.repeat(n)}</span>`;
const TURM2 = (a, b) => ({ html: `<div style="display:flex;gap:18px;align-items:flex-end;min-height:160px" role="img" aria-label="Türme mit ${a} und ${b} Steinen">${TT(a, "#e8833a")}${TT(b, "#4a90d9")}</div>`, e: [`umsetzen: [${Math.abs(a - b) / 2}]`], small: true, lab: `Türme ${a} ${b}` });

const PAGES = [
 /* S. 2 */
 { t: "Ist das gleich viel?",
   tip: { l: ["Das Zeichen = heißt:", "links ist gleich viel wie rechts."] },
   tasks: [
    { lv: 2, txt: "Stimmt das? Tippe an.", cols: 2, items: [GL("7 + 3 = 10", 1), GL("10 = 4 + 6", 1), GL("8 + 2 = 5 + 5", 1), GL("6 + 6 = 13", 0), GL("3 + 8 = 8 + 4", 0), GL("15 = 15", 1), GL("12 − 2 = 5 + 5", 1), GL("9 = 9 + 1", 0)] },
    { lv: 2, txt: "Welche Zahl fehlt? Beide Seiten sollen gleich viel sein.", cols: 2, items: [{ e: ["8 + 4 = [7] + 5"] }, { e: ["9 + 6 = 10 + [5]"] }, { e: ["7 + 7 = [6] + 8"] }, { e: ["13 − 3 = 5 + [5]"] }, { e: ["16 − 6 = 2 + [8]"] }, { e: ["[11] + 4 = 20 − 5"] }] },
    { lv: 3, txt: "Max löst 8 + 4 = □ + 5. Er schreibt 12 in das Kästchen. Was hat er falsch gemacht?", cols: 1, items: [FT("Rechne immer beide Seiten aus. Sind sie gleich viel?"), N("", "Er hat nur 8 + 4 gerechnet. Rechts steht aber noch + 5. 12 + 5 = 17, das ist nicht gleich viel. Richtig ist 7.")] },
    { lv: 3, txt: "Schreibe eine Gleichung, die stimmt, und eine, die nicht stimmt. Ein anderes Kind prüft.", cols: 1, items: [N("", "Zum Beispiel stimmt: 9 + 3 = 6 + 6. Stimmt nicht: 7 + 5 = 13.", "stimmt: …   stimmt nicht: …")] },
   ], more: "gl" },
 /* S. 3 */
 { t: "Die Waage",
   tasks: [
    { lv: 2, txt: "Die Waagen sind im Gleichgewicht. Wie schwer ist das leere Gewicht?", cols: 2, items: [{ html: BAL(["8", "5"], ["6", "?"]), e: ["? = [7]"], small: true }, { html: BAL(["9", "9"], ["10", "?"]), e: ["? = [8]"], small: true }, { html: BAL(["15"], ["7", "?"]), e: ["? = [8]"], small: true }, { html: BAL(["4", "4", "4"], ["6", "?"]), e: ["? = [6]"], small: true }] },
    { lv: 2, txt: "Die Waagen werden noch festgehalten. Welche Seite ist schwerer, wenn man loslässt?", cols: 2, items: [{ html: BAL(["7", "6"], ["9", "5"]), choice: { q: "", opts: ["links", "rechts", "gleich"], ok: 1 }, small: true, lab: "7+6 / 9+5" }, { html: BAL(["10", "8"], ["9", "9"]), choice: { q: "", opts: ["links", "rechts", "gleich"], ok: 2 }, small: true, lab: "10+8 / 9+9" }] },
    { lv: 3, txt: "Links liegt 11. Lege zwei Gewichte auf die rechte Seite. Finde verschiedene Möglichkeiten (5 + 6 ist schon da).", cols: 1, items: [{ html: BAL(["11"], ["5", "6"]), e: ["[4] + [7]   [3] + [8]   [2] + [9]   [1] + [10]"], small: true, lab: "Zerlegungen 11" }] },
    { lv: 3, txt: "Auf beiden Seiten liegt gleich viel. Jetzt legst du links 3 dazu. Was musst du rechts tun, damit die Waage wieder gleich ist?", cols: 1, items: [N("", "Ich muss rechts auch 3 dazulegen.")] },
   ], more: "bal" },
 /* S. 4 */
 { t: "Zeichen-Rätsel",
   tip: { l: ["Gleiche Zeichen bedeuten immer die gleiche Zahl."], eq: "❤️ + ❤️ = 8 → ❤️ = 4" },
   tasks: [
    { lv: 2, txt: "Welche Zahl steckt hinter jedem Zeichen?", cols: 2, items: [{ html: SB("❤️ + ❤️ = 8<br>❤️ + 🔺 = 11"), e: ["❤️ = [4]   🔺 = [7]"], small: true }, { html: SB("🔵 + 🔵 + 🔵 = 15<br>🔵 + 🟧 = 12"), e: ["🔵 = [5]   🟧 = [7]"], small: true }, { html: SB("⭐ + ⭐ = 10<br>⭐ − 🔺 = 2"), e: ["⭐ = [5]   🔺 = [3]"], small: true }, { html: SB("🟧 + 🟧 = 20<br>🟧 − 🔵 = 4"), e: ["🟧 = [10]   🔵 = [6]"], small: true }] },
    { lv: 3, txt: "Knifflig! Probiere aus.", cols: 2, items: [{ html: SB("🔺 + 🔵 = 10<br>🔺 − 🔵 = 4"), e: ["🔺 = [7]   🔵 = [3]"], small: true }, { html: SB("🔺 + 🔺 + 🔵 = 13<br>🔺 + 🔵 = 8"), e: ["🔺 = [5]   🔵 = [3]"], small: true }] },
    { lv: 3, txt: "Erfinde ein eigenes Zeichen-Rätsel für ein anderes Kind.", cols: 1, items: [N("", "Prüfe mit dem anderen Kind: Gibt es genau eine Lösung?", "Mein Rätsel: …")] },
   ], more: "zr" },
 /* S. 5 */
 { t: "Waagen-Rätsel",
   tasks: [
    { lv: 2, txt: "1 Ball wiegt so viel wie 3 Würfel. Wie viele Würfel wiegen 2 Bälle?", cols: 1, items: [{ html: BAL(["🔴"], ["🟦🟦🟦"]) + BAL(["🔴🔴"], ["?"]), e: ["[6] Würfel"], lab: "2 Bälle" }] },
    { lv: 3, txt: "1 Ball wiegt so viel wie 3 Würfel. 1 Stern wiegt so viel wie 2 Bälle. Wie viele Würfel wiegt ein Stern?", cols: 1, items: [{ html: BAL(["⭐"], ["🔴🔴"]), e: ["[6] Würfel"], lab: "Stern" }] },
    { lv: 3, txt: "2 Herzen wiegen so viel wie 1 Ball und 2 Würfel. 1 Ball wiegt so viel wie 4 Würfel. Wie viele Würfel wiegt ein Herz?", cols: 1, items: [FT("Tausche auf der Waage: Lege statt dem Ball die passenden Würfel hin."), { html: BAL(["❤️❤️"], ["🔴🟦🟦"]), e: ["[3] Würfel"], lab: "Herz" }] },
    { lv: 3, txt: "Male selbst ein Waagen-Rätsel mit Bällen und Würfeln.", cols: 1, items: [N("", "Eigenes Rätsel – mit Würfeln auf der Waage nachprüfen.", "Mein Rätsel: …")] },
   ] },
 /* S. 6 */
 { t: "Platzhalter",
   tasks: [
    { lv: 2, txt: "Welche Zahl fehlt?", cols: 3, items: [{ e: ["[8] + 6 = 14"] }, { e: ["15 − [6] = 9"] }, { e: ["[15] − 4 = 11"] }, { e: ["12 = [5] + 7"] }, { e: ["20 − [11] = 9"] }, { e: ["[9] − 9 = 0"] }, { e: ["6 + [7] = 13"] }, { e: ["17 − [9] = 8"] }, { e: ["[18] − 8 = 10"] }] },
    { lv: 2, txt: "Welche Zahlen passen? Finde alle (von klein nach groß).", cols: 1, items: [{ e: ["□ + 3 < 10: " + LIST([0, 1, 2, 3, 4, 5, 6])], small: true }, { e: ["12 − □ > 8: " + LIST([0, 1, 2, 3])], small: true }, { e: ["□ + □ = 6 (gleiche Zahlen): [3] + [3]"], small: true }, { e: ["9 < □ + 5 < 12: " + LIST([5, 6])], small: true }] },
    { lv: 3, txt: "Ich denke mir zwei Zahlen. Zusammen sind sie 10. Die eine ist 4 größer als die andere.", cols: 1, items: [{ e: ["Die Zahlen sind [7] und [3]."], lab: "zwei Zahlen" }] },
    { lv: 3, txt: "Ich denke mir zwei Zahlen. Zusammen sind sie 9. Sie sind gleich. Geht das?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "9 gleich" }, N("Erkläre.", "4 + 4 = 8 und 5 + 5 = 10. Bei 9 bleibt immer eins übrig.")] },
    { lv: 2, txt: "Ich bin eine Zahl. Wenn du 7 dazurechnest, ist es so viel wie 9 + 9. Welche Zahl bin ich?", cols: 1, items: [{ e: ["[11]"], lab: "Zahl" }] },
   ], more: "ph" },
 /* S. 7 */
 { t: "Größer, kleiner, gleich",
   tasks: [
    { lv: 2, txt: "Setze <, > oder = ein.", cols: 2, items: [VGL("8 + 5", "12", ">"), VGL("7 + 7", "15", "<"), VGL("9 + 4", "8 + 5", "="), VGL("16 − 8", "7 + 2", "<"), VGL("20 − 10", "3 + 6", ">"), VGL("11 + 6", "6 + 11", "=")] },
    { lv: 3, txt: "Setze ein, ohne zu rechnen.", cols: 2, items: [VGL("9 + 6", "9 + 7", "<"), VGL("14 − 5", "14 − 6", ">"), VGL("8 + 7", "7 + 8", "="), VGL("17 − 9", "18 − 9", "<"), VGL("5 + 9", "5 + 8", ">"), VGL("13 − 4", "14 − 5", "=")] },
    { lv: 3, txt: "Warum ist 14 − 5 mehr als 14 − 6? Erkläre, ohne zu rechnen.", cols: 1, items: [N("", "Bei 14 − 6 nehme ich einen mehr weg. Dann bleibt weniger übrig.")] },
    { lv: 3, txt: "Finde passende Zahlen.", cols: 1, items: [{ e: ["7 + □ > 7 + 8: kleinste Zahl [9]"], small: true }, { e: ["□ + 6 = 6 + 9: [9]"], small: true }] },
    { lv: 2, txt: "Ordne nach der Größe, ohne alle auszurechnen: 9 + 9, 10 + 10, 9 + 8, 10 + 9. Beginne mit dem kleinsten Ergebnis.", cols: 1, items: [{ ord: ORD(["9 + 8", "9 + 9", "10 + 9", "10 + 10"], 0, 3), lab: "ordnen" }] },
   ], more: "vgl" },
 /* S. 8 */
 { t: "Ausgleichen",
   tasks: [
    { lv: 2, txt: "Lina hat 9 Murmeln. Tom hat 5 Murmeln. Lina gibt Tom so viele, dass beide gleich viele haben.", cols: 1, items: [{ e: ["Lina gibt [2] Murmeln ab. Dann haben beide [7]."], lab: "Murmeln" }] },
    { lv: 2, txt: "Mache die Türme gleich hoch. Wie viele Steine musst du umsetzen?", cols: 3, items: [TURM2(10, 6), TURM2(8, 2), TURM2(9, 7)] },
    { lv: 3, txt: "Ein Turm hat 7 Steine, der andere 4. Kann man sie durch Umsetzen gleich hoch machen?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "7 und 4" }, N("Erkläre.", "Zusammen sind es 11 Steine. 11 kann man nicht in zwei gleiche Zahlen teilen.")] },
    { lv: 3, txt: "Bei welchen Türmen geht es? Erfinde zwei Beispiele, bei denen es geht, und eins, bei dem es nicht geht.", cols: 1, items: [N("", "Zum Beispiel geht: 8 und 4, 9 und 3. Geht nicht: 6 und 3.", "geht: …   geht nicht: …")] },
   ], more: "aus" },
 /* S. 9 */
 { t: "Viele Wege zur gleichen Zahl",
   tasks: [
    { lv: 2, txt: "Schreibe die 12 auf viele Arten. Nutze Plus und Minus.", cols: 1, items: [N("", "Zum Beispiel 12 = 6 + 6, 12 = 10 + 2, 12 = 15 − 3, 12 = 20 − 8, 12 = 9 + 3, 12 = 4 + 4 + 4.", "12 = …")] },
    { lv: 3, txt: "Finde Aufgaben mit vier verschiedenen Zahlen. Beide Seiten sind 11.", cols: 2, items: [{ e: ["2 + 9 = [4] + [7]"] }, { e: ["1 + 10 = [3] + [8]"] }, { e: ["0 + 11 = [5] + [6]"] }, { e: ["[2] + [9] = 5 + 6"] }] },
    { lv: 3, txt: "Lena schreibt: 5 + 3 = 8 + 2 = 10. Ist das richtig?", cols: 1, items: [{ choice: { q: "", opts: ["richtig", "falsch"], ok: 1 }, lab: "Lena" }, N("Erkläre.", "5 + 3 ist 8, nicht 10. Die Seiten sind nicht gleich viel. Richtig: 5 + 3 = 8 und 8 + 2 = 10.")] },
    { lv: 3, txt: "Kettenrätsel: Setze passende Zahlen ein.", cols: 1, items: [{ e: ["7 + 6 = [10] + 3 = [20] − 7 = 9 + [4]"], lab: "Kettenrätsel" }] },
    { lv: 3, txt: "Wie viele Aufgaben □ + □ = 8 + 2 gibt es? Die 0 darf vorkommen.", cols: 1, items: [FT("Ordne deine Aufgaben. Dann siehst du, ob eine fehlt."), { e: ["Es gibt [11] Aufgaben."], lab: "Anzahl" }] },
   ] },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Wie kann man eine Gleichung", "verändern, sodass sie gleich bleibt?"] },
   tasks: [
    { lv: 2, txt: "Die erste Zahl wird immer um 1 größer. Was musst du rechts ändern?", cols: 2, items: [{ e: ["8 + 5 = 10 + [3]", "9 + 5 = 10 + [4]", "10 + 5 = 10 + [5]", "11 + 5 = 10 + [6]"], small: true }, { e: ["8 + 5 = [13]", "8 + 6 = 13 + [1]", "8 + 7 = 13 + [2]", "8 + 8 = 13 + [3]"], small: true }] },
    { lv: 3, txt: "Schreibe deine Entdeckung auf.", cols: 1, items: [N("", "Wenn links eine Zahl um 1 größer wird, muss rechts auch eine Zahl um 1 größer werden.")] },
    { lv: 3, txt: "Hier wird links eine Zahl größer und eine kleiner. Was passiert rechts?", cols: 1, items: [{ e: ["6 + 8 = 7 + [7]", "7 + 7 = 7 + [7]", "8 + 6 = 7 + [7]"], small: true }, N("", "Rechts ändert sich nichts. Links bleibt die Summe gleich.")] },
    { lv: 3, txt: "Prüfe mit der Waage: Was passiert, wenn du auf beiden Seiten gleich viel wegnimmst?", cols: 1, items: [N("", "Die Waage bleibt im Gleichgewicht.")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Welche Zahl fehlt?", cols: 2, items: [{ e: ["9 + 5 = [4] + 10"] }, { e: ["[12] − 4 = 4 + 4"] }] },
    { lv: 2, txt: "Setze <, > oder = ein.", cols: 2, items: [VGL("6 + 7", "7 + 6", "="), VGL("15 − 8", "15 − 7", "<")] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich weiß, was das Zeichen = bedeutet.", "Ich löse Waagen-Rätsel.", "Ich finde Zahlen hinter Zeichen.", "Ich vergleiche ohne zu rechnen.", "Ich kann ausgleichen.", "Ich kann erklären, warum etwas gleich bleibt."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  gl: { cols: 2, n: 2, gen: () => { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(1, a + b - 1), ok = rnd(0, 1); return GL(`${a} + ${b} = ${c} + ${a + b - c + (ok ? 0 : 1)}`, ok); } },
  bal: { cols: 2, n: 2, gen: () => { const a = rnd(3, 9), b = rnd(3, 9), c = rnd(1, a + b - 1); return { html: BAL([String(a), String(b)], [String(c), "?"]), e: [`? = [${a + b - c}]`], small: true }; } },
  zr: { cols: 2, n: 2, gen: () => { const x = rnd(2, 9), y = rnd(1, 9); return { html: SB(`⭐ + ⭐ = ${2 * x}<br>⭐ + 🔵 = ${x + y}`), e: [`⭐ = [${x}]   🔵 = [${y}]`], small: true }; } },
  ph: { cols: 3, n: 3, gen: () => { const a = rnd(2, 10), b = rnd(2, 9); return rnd(0, 1) ? { e: [`[${a}] + ${b} = ${a + b}`] } : { e: [`${a + b} − [${b}] = ${a}`] }; } },
  vgl: { cols: 2, n: 2, gen: () => { const a = rnd(3, 9), b = rnd(3, 9), c = rnd(3, 9), d = a + b - c + rnd(-1, 1); const l = a + b, r = c + d; return VGL(`${a} + ${b}`, `${c} + ${d}`, l > r ? ">" : l < r ? "<" : "="); } },
  aus: { cols: 3, n: 3, gen: () => { const m = rnd(3, 6), d = rnd(1, 3); return TURM2(m + d, m - d); } },
};
