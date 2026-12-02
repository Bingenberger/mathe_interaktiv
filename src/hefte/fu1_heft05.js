/* Fuchsheft 5 (Klasse 1, Forderheft) · Muster & Folgen
   Quelle: Fuchshefte_Mathe_Klasse1/Hefte/Mathe1_Fuchsheft5_Muster_und_Folgen.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten).
   PMUST Plättchen-Muster malen (MAL mehrfarbig) · ZT Zwanzigertafel anmalen (MAL mit Zahlen) · KF Kästchenfigur (SVG) · BAND Bandmuster. */
const HEFT = {
  id: "fu1heft05", nr: "5", klasse: 1, fuchs: "1", version: 1,
  title: "Muster & Folgen",
  sub: "Regeln entdecken, beschreiben, erfinden",
  tool: ["zf", "wp"],
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Wiederholende und wachsende Muster, Zahlenfolgen und Bandornamente. Die Kinder setzen fort, sagen voraus, finden Fehler und erfinden eigene Muster. Der Zahlenraum bleibt bis 20; Begründungen dürfen mündlich, mit Material oder als Zeichnung erfolgen."],
    ["Schwerpunkte", "Leitidee Muster, Strukturen und funktionaler Zusammenhang: Gesetzmäßigkeiten in geometrischen und arithmetischen Mustern erkennen, beschreiben, fortsetzen und selbst entwickeln; funktionale Beziehungen (Figur → Anzahl) erfassen · Kommunizieren (Regeln beschreiben), Argumentieren (Vorhersagen begründen), Darstellen (Muster übersetzen)."],
    ["Material", "Wendeplättchen in mehreren Farben, Streichhölzer oder Zahnstocher, Kästchenpapier, Steckwürfel."],
    ["S. 2–4", "Wiederholende Muster: Position vorhersagen (Dreierrhythmus) statt weitermalen. Arithmetische und zusammengesetzte Folgen; Zugehörigkeit einer Zahl begründen. Wachsende Muster: Treppen (+2, +3, +4), Winkel (+2), Kreuze (+4); Rückwärtsfrage „Welche Figur hat 19?“."],
    ["S. 5–7", "Vielfachenmuster in der Zwanzigertafel; gemeinsame Vielfache 6, 12, 18 ohne Fachbegriffe. Strukturgleichheit (Bauplan x y y) – Abstraktion von der Oberfläche, Kernaufgabe AB III. Bandornamente; Anzahl als Vielfaches des Bausteins."],
    ["S. 8–10", "Hölzchen: 3n + 1, Begründung über gemeinsame Seiten; Bens Fehlvorstellung diskutieren. Eigene Muster im Partnertausch. Quadratzahlen 1, 4, 9, 16 und Zuwachs 3, 5, 7 – Winkel um das alte Quadrat."],
    ["Interaktive Umsetzung", "Plättchen, Bänder und die Zwanzigertafel werden durch Antippen angemalt (mehrfaches Tippen wechselt die Farbe). Zahlen eintippen, Antworten antippen. Begründungen und eigene Muster kommen in ein freies Feld; danach kann eine Beispiel-Lösung aufgedeckt werden."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (t, los, ph) => ({ e: t ? [t] : [], note: { los, ph }, small: true });
const LIST = l => l.map(n => `[${n}]`).join(" ");
const MC = { r: "#e0524f", b: "#4a90d9", g: "#5fb35f", y: "#f2c230" };
const CN = { r: "rot", b: "blau", g: "grün", y: "gelb" };
const PMUST = (unit, len, given, cols) => { const t = Array.from({ length: len }, (_, i) => unit[i % unit.length]).join(""), used = {}; [...new Set(unit)].forEach(k => used[k] = MC[k]); return { mal: MAL(cols || len, t, used, given), lab: `Muster ${[...unit].map(k => CN[k]).join("-")}` }; };
/* Plättchenreihe mit Nummern (zum Anschauen) */
const PDOTS = s => `<div class="k1reihe" style="display:flex;flex-wrap:wrap;gap:4px">${[...s].map((k, i) => `<span style="display:inline-flex;flex-direction:column;align-items:center;font-size:11px;color:#666"><span style="width:24px;height:24px;border-radius:50%;background:${MC[k]};display:inline-block" aria-label="${CN[k]}"></span>${i + 1}</span>`).join("")}</div>`;
const ZT = (fn, colors, lab) => { const nums = Array.from({ length: 20 }, (_, i) => i + 1); return { mal: MAL(10, nums.map(fn).join(""), colors, 0, 0, nums), lab }; };
/* Kästchenfigur: Liste von [Zeile, Spalte] auf einem w×h-Gitter */
const KF = (w, h, cells, col = "#e8833a", cap) => { const z = 20, on = new Map(cells.map(([r, c, k]) => [r + "," + c, k || col])); let s = "";
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) s += `<rect x="${c * z + 1}" y="${r * z + 1}" width="${z}" height="${z}" fill="${on.get(r + "," + c) || "#fff"}" stroke="#bbb"/>`;
  return `<span style="display:inline-flex;flex-direction:column;align-items:center;margin:0 6px;font-size:13px"><svg viewBox="0 0 ${w * z + 2} ${h * z + 2}" width="${w * z + 2}" height="${h * z + 2}" role="img" aria-label="${cap || "Figur"} mit ${cells.length} Kästchen">${s}</svg>${cap || ""}</span>`; };
const TREPPE = n => { const c = []; for (let r = 0; r < n; r++) for (let k = 0; k <= r; k++) c.push([4 - n + r, k]); return KF(4, 4, c, "#e8833a", "Figur " + n); };
const WINKEL = n => { const c = []; for (let r = 0; r < n; r++) c.push([r, 0]); for (let k = 1; k < n; k++) c.push([n - 1, k]); return KF(3, 3, c, "#4a90d9", "Figur " + n); };
const KREUZ = n => { const m = 2, c = [[m, m]]; for (let k = 1; k < n; k++) c.push([m - k, m], [m + k, m], [m, m - k], [m, m + k]); return KF(5, 5, c, "#5fb35f", "Figur " + n); };
const FR = `<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end">`;
const QUAD = n => { const c = []; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) c.push([r, k]); return KF(4, 4, c, "#e8833a"); };
/* Bandmuster: Baustein [obere Zeile, untere Zeile] als "1/0", n-mal, die ersten g Bausteine vorgegeben */
const BAND = (unit, n, g) => { const w = unit[0].length, cols = w * n, t = unit.map(r => r.repeat(n)).join(""), gm = [0, 1].map(() => Array.from({ length: cols }, (_, c) => c < w * g ? "1" : "0").join("")).join("");
  return { mal: MAL(cols, t, "#e8833a", gm), lab: "Bandmuster" }; };
const BANDSVG = (rows, w, lab) => { const z = 20, cols = rows[0].length, H = rows.length * z; let s = ""; rows.forEach((r, ri) => [...r].forEach((x, c) => s += `<rect x="${c * z + 1}" y="${ri * z + 1}" width="${z}" height="${z}" fill="${x === "1" ? "#e8833a" : "#fff"}" stroke="#bbb"/>`));
  for (let u = 0; u < cols / w; u++) s += `<rect x="${u * w * z + 1}" y="1" width="${w * z}" height="${H}" fill="none" stroke="#555" stroke-width="2"/><text x="${(u + .5) * w * z + 1}" y="${H + 17}" text-anchor="middle" font-size="14" font-weight="700" fill="#555">${u + 1}</text>`;
  return `<svg viewBox="0 0 ${cols * z + 2} ${H + 22}" style="width:min(${cols * z + 2}px, 100%);height:auto" role="img" aria-label="${lab}">${s}</svg>`; };
const FOLGE = (seq, g, rule, opts) => ({ e: ((p) => p.length > 5 ? [p.slice(0, 4).join("  "), p.slice(4).join("  ")] : [p.join("  ")])(seq.map((v, i) => g.includes(i) ? String(v) : `[${v}]`)), ...(rule ? { choice: { q: "Regel:", opts, ok: opts.indexOf(rule) } } : {}), small: true, lab: `Folge ${seq.slice(0, 3).join(", ")}` });

const PAGES = [
 /* S. 2 */
 { t: "Plättchen-Muster",
   tasks: [
    { lv: 2, txt: "Setze die Muster fort. Tippe die leeren Plättchen an, bis die Farbe passt.", cols: 1, items: [PMUST("rrb", 15, 6), PMUST("byyg", 16, 8), PMUST("rbbr", 16, 8)] },
    { lv: 3, txt: "Das Muster rot – rot – blau geht immer weiter. Welche Farbe hat das 15. Plättchen? Und das 20.?", cols: 2, items: [{ html: PDOTS("rrbrrb") + " …", choice: { q: "15. Plättchen:", opts: ["rot", "blau"], ok: 1 }, small: true, lab: "15. Plättchen" }, { choice: { q: "20. Plättchen:", opts: ["rot", "blau"], ok: 0 }, small: true, lab: "20. Plättchen" }] },
    { lv: 2, txt: "In jedem Muster ist ein Fehler. Welches Plättchen ist falsch?", cols: 1, items: [{ html: PDOTS("rrbrrbrrrrrb"), e: ["Fehler bei Nr. [9]"], small: true, lab: "Fehler oben" }, { html: PDOTS("yggyggyggggy"), e: ["Fehler bei Nr. [10]"], small: true, lab: "Fehler unten" }] },
    { lv: 3, txt: "Erfinde ein eigenes Muster. Ein anderes Kind setzt es fort.", cols: 1, items: [N("", "Eigenes Muster – mit Plättchen legen und tauschen.", "Mein Muster: rot, …")] },
    { lv: 3, txt: "Das Muster rot – blau – blau – gelb geht immer weiter. Wie viele blaue Plättchen sind unter den ersten 12?", cols: 1, items: [{ html: PDOTS("rbby") + " …", e: ["[6] blaue"], lab: "blaue" }, N("Wie hast du es herausgefunden?", "12 Plättchen sind 3-mal der Baustein. In jedem Baustein sind 2 blaue: 2 + 2 + 2 = 6.")] },
   ], more: "pm" },
 /* S. 3 */
 { t: "Zahlenfolgen",
   tasks: [
    { lv: 2, txt: "Wie geht es weiter? Tippe auch die Regel an.", cols: 1, items: [FOLGE([1, 3, 5, 7, 9, 11, 13], [0, 1, 2, 3], "+2", ["+2", "+3", "−2"]), FOLGE([20, 17, 14, 11, 8, 5, 2], [0, 1, 2, 3], "−3", ["−2", "−3", "+3"]), FOLGE([2, 3, 5, 6, 8, 9, 11], [0, 1, 2, 3], "+1, +2", ["+1", "+2", "+1, +2"]), FOLGE([1, 2, 4, 7, 11, 16], [0, 1, 2, 3], "+1, +2, +3 …", ["+1, +2", "+1, +2, +3 …", "+2"]), FOLGE([0, 5, 1, 6, 2, 7, 3], [0, 1, 2, 3], "+5, −4", ["+5, −4", "+5, −5", "+4, −5"]), FOLGE([10, 9, 11, 10, 12, 11, 13], [0, 1, 2, 3], "−1, +2", ["−1, +1", "−1, +2", "+2, −1"])] },
    { lv: 3, txt: "Folge: 2, 5, 8, 11, … Kommt 14 vor? Kommt 15 vor?", cols: 2, items: [{ choice: { q: "14:", opts: ["ja", "nein"], ok: 0 }, lab: "14" }, { choice: { q: "15:", opts: ["ja", "nein"], ok: 1 }, lab: "15" }, N("Erkläre.", "Immer +3: 2, 5, 8, 11, 14, 17, 20. Die 15 wird übersprungen.")] },
    { lv: 2, txt: "Hier fehlen Zahlen in der Mitte.", cols: 1, items: [FOLGE([3, 6, 9, 12, 15, 18], [0, 1, 4, 5]), FOLGE([19, 17, 15, 13, 11], [0, 1, 4]), FOLGE([0, 4, 8, 12, 16, 20], [0, 1, 5])] },
    { lv: 3, txt: "Folge A: 1, 4, 7, 10, … (immer +3). Folge B: 2, 4, 6, 8, … (immer +2). Welche Zahlen bis 20 kommen in beiden Folgen vor?", cols: 1, items: [{ e: ["In beiden: " + LIST([4, 10, 16])], lab: "gemeinsame Zahlen" }] },
    { lv: 3, txt: "Erfinde eine eigene Folge. Ein anderes Kind findet die Regel.", cols: 1, items: [N("", "Eigene Folge – das andere Kind schreibt die Regel dazu.", "Meine Folge: …   Regel: …")] },
   ], more: "folge" },
 /* S. 4 */
 { t: "Wachsende Muster",
   tasks: [
    { lv: 2, txt: "Treppen wachsen. Wie viele Kästchen hat jede Treppe?", cols: 1, items: [{ html: FR + [1, 2, 3, 4].map(TREPPE).join("") + "</div>", e: ["Figur 1: [1]   Figur 2: [3]   Figur 3: [6]", "Figur 4: [10]   Figur 5: [15]"], lab: "Treppen" }] },
    { lv: 3, txt: "Wie viele Kästchen kommen bei jeder Treppe dazu? Was fällt dir auf?", cols: 1, items: [N("", "Es kommen 2, dann 3, dann 4 dazu – immer eins mehr.")] },
    { lv: 2, txt: "Winkel wachsen. Wie viele Kästchen hat Figur 4? Und Figur 6?", cols: 1, items: [{ html: FR + [1, 2, 3].map(WINKEL).join("") + "</div>", e: ["Figur 4: [7]   Figur 6: [11]", "19 Kästchen hat Figur [10]."], lab: "Winkel" }] },
    { lv: 3, txt: "Kreuze wachsen. Wie viele Kästchen hat Figur 4? Und Figur 5?", cols: 1, items: [{ html: FR + [1, 2, 3].map(KREUZ).join("") + "</div>", e: ["Figur 4: [13]   Figur 5: [17]"], lab: "Kreuze" }] },
   ] },
 /* S. 5 */
 { t: "Muster in der Zwanzigertafel",
   tasks: [
    { lv: 2, txt: "Male jede 2. Zahl rot an (2, 4, 6, …).", cols: 1, items: [ZT(n => n % 2 ? "0" : "1", "#e0524f", "Zweierzahlen"), N("Was siehst du?", "Die roten Zahlen stehen genau untereinander. Es sind Streifen.")] },
    { lv: 2, txt: "Male jede 5. Zahl blau an.", cols: 1, items: [ZT(n => n % 5 ? "0" : "1", "#4a90d9", "Fünferzahlen"), N("Was siehst du?", "Die 5 und die 15 stehen untereinander, die 10 und die 20 auch.")] },
    { lv: 3, txt: "Male jede 3. Zahl grün und jede 2. Zahl rot an. Zahlen mit beiden Farben werden braun (dreimal tippen).", cols: 1, items: [ZT(n => n % 6 === 0 ? "x" : n % 3 === 0 ? "g" : n % 2 === 0 ? "r" : "0", { r: "#e0524f", g: "#5fb35f", x: "#a0703c" }, "Zweier und Dreier"), { e: ["beide Farben: " + LIST([6, 12, 18])], small: true, lab: "beide Farben" }] },
    { lv: 3, txt: "Welche Zahlen bleiben in Aufgabe 3 ganz weiß?", cols: 1, items: [{ e: [LIST([1, 5, 7, 11, 13, 17, 19])], small: true, lab: "weiße Zahlen" }, N("Was ist an ihnen besonders?", "Man kommt weder mit Zweier- noch mit Dreierschritten (ab 0) auf sie.")] },
   ] },
 /* S. 6 */
 { t: "Gleich gebaut?",
   tasks: [
    { lv: 2, txt: "Übersetze das Muster. Nimm für Rot ein Dreieck und für Blau einen Kreis.", cols: 1, items: [{ html: PDOTS("rrbrrbrrb"), choice: { q: "", opts: ["🔺🔺⚪🔺🔺⚪🔺🔺⚪", "🔺⚪⚪🔺⚪⚪🔺⚪⚪", "⚪⚪🔺⚪⚪🔺⚪⚪🔺"], ok: 0 }, lab: "übersetzen" }] },
    { lv: 3, txt: "Muster A: 🔵🔺🔺🔵🔺🔺🔵🔺🔺. Welche Muster sind gleich gebaut wie A? Tippe alle an.", cols: 1, items: [{ bw: BW([{ txt: "B: 🟧🟧⭐🟧🟧⭐🟧🟧⭐" }, { txt: "C: 1 2 2 1 2 2 1 2 2" }, { txt: "D: 🔵❤️🔵❤️🔵❤️🔵❤️" }, { txt: "E: ⭐❤️❤️⭐❤️❤️⭐❤️❤️" }], [1, 3]), lab: "gleich gebaut" }] },
    { lv: 3, txt: "Erkläre, was „gleich gebaut“ bedeutet.", cols: 1, items: [N("", "Die Dinge sind anders, aber die Regel ist gleich: erst eins, dann zwei gleiche andere.")] },
    { lv: 3, txt: "Erfinde ein Muster mit Zahlen, das genauso gebaut ist wie A.", cols: 1, items: [N("", "Zum Beispiel 5 7 7 5 7 7 5 7 7.", "Mein Zahlenmuster: …")] },
   ] },
 /* S. 7 */
 { t: "Bandmuster",
   tasks: [
    { lv: 2, txt: "Setze die Bandmuster fort. Tippe die Kästchen an.", cols: 1, items: [BAND(["110", "100"], 5, 2), BAND(["111", "101"], 4, 2)] },
    { lv: 3, txt: "Wie viele Kästchen sind angemalt?", cols: 1, items: [{ e: ["2. Band, 4-mal: [20]   1. Band, 3-mal: [9]"], lab: "Anzahl" }, N("Wie hast du gerechnet?", "Im zweiten Band hat jeder Baustein 5 Kästchen: 5, 10, 15, 20. Im ersten Band sind es je 3.")] },
    { lv: 3, txt: "Erfinde ein eigenes Bandmuster. Male den ersten Baustein zweimal auf Kästchenpapier. Ein anderes Kind setzt fort.", cols: 1, items: [N("", "Eigenes Bandmuster – im Partnertausch fortsetzen lassen.", "So sieht mein Baustein aus: …")] },
    { lv: 2, txt: "In diesem Bandmuster hat sich ein Fehler eingeschlichen. Welcher Baustein ist falsch?", cols: 1, items: [{ html: BANDSVG(["110110110110100110", "100100100100110100"], 3, "Bandmuster mit Fehler"), choice: { q: "Baustein", opts: ["1", "2", "3", "4", "5", "6"], ok: 4 }, lab: "Fehler im Band" }] },
   ] },
 /* S. 8 */
 { t: "Hölzchen-Muster",
   tasks: [
    { lv: 2, txt: "Lege Quadrate in einer Reihe. Wie viele Hölzer brauchst du?", cols: 1, items: [{ html: `<div class="k1txt">▢ = 4 Hölzer &nbsp; ▢▢ = 7 Hölzer &nbsp; ▢▢▢ = 10 Hölzer</div>`, e: ["Quadrate: 1 · 2 · 3 · 4 · 5 · 6", "Hölzer: 4 · 7 · [10] · [13] · [16] · [19]"], lab: "Hölzer-Tabelle" }] },
    { lv: 3, txt: "Wie viele Hölzer kommen für ein neues Quadrat dazu? Warum nicht 4?", cols: 1, items: [{ e: ["Es kommen immer [3] Hölzer dazu."], lab: "dazu" }, N("Warum nicht 4?", "Eine Seite ist schon da, die teilen sich zwei Quadrate.")] },
    { lv: 3, txt: "Mia hat 20 Hölzer. Wie viele Quadrate kann sie legen? Bleiben Hölzer übrig?", cols: 1, items: [{ e: ["[6] Quadrate, übrig: [1] Holz"], lab: "Mia" }] },
    { lv: 3, txt: "Ben sagt: „Für 2 Quadrate brauche ich 8 Hölzer, weil 4 + 4 = 8.“ Was meinst du?", cols: 1, items: [N("", "Er hat recht, wenn die Quadrate getrennt liegen. In der Reihe braucht er nur 7.")] },
    { lv: 3, txt: "Jetzt Dreiecke in einer Reihe: 1 Dreieck braucht 3 Hölzer, 2 Dreiecke 5 Hölzer, 3 Dreiecke 7 Hölzer. Wie viele Hölzer brauchen 5 Dreiecke?", cols: 1, items: [{ e: ["[11] Hölzer"], lab: "Dreiecke" }] },
   ] },
 /* S. 9 */
 { t: "Muster erfinden",
   tasks: [
    { lv: 3, txt: "Erfinde ein Plättchen-Muster mit drei Farben.", cols: 1, items: [N("", "Zum Beispiel rot, gelb, gelb, blau, rot, gelb, gelb, blau …", "Mein Muster: …")] },
    { lv: 3, txt: "Erfinde eine Zahlenfolge, bei der die Zahlen erst größer und dann kleiner werden. Schreibe die Regel auf.", cols: 1, items: [N("", "Zum Beispiel 2, 5, 4, 7, 6, 9, 8 mit der Regel +3, −1.", "Meine Folge: …   Regel: …")] },
    { lv: 3, txt: "Erfinde ein wachsendes Muster. Beschreibe oder male die ersten drei Figuren.", cols: 1, items: [N("", "Zum Beispiel eine Reihe, die immer um 2 Kästchen länger wird: 2, 4, 6 …", "Mein wachsendes Muster: …")] },
    { lv: 3, txt: "Tausche mit einem Kind. Kann es deine Muster fortsetzen? Was war schwer?", cols: 1, items: [N("", "", "Das war schwer: …")] },
   ] },
 /* S. 10 */
 { t: "Forscherseite",
   tip: { l: ["Forscherauftrag: Quadrate aus Plättchen wachsen.", "Wie viele kommen jedes Mal dazu?"] },
   tasks: [
    { lv: 2, txt: "Zähle die Kästchen.", cols: 1, items: [{ html: FR + [1, 2, 3, 4].map(QUAD).join("") + "</div>", e: [LIST([1, 4, 9, 16])], lab: "Quadrate zählen" }] },
    { lv: 2, txt: "Wie viele Kästchen kommen jedes Mal dazu?", cols: 1, items: [{ e: ["1 → 4: [3]   4 → 9: [5]   9 → 16: [7]"], lab: "dazu" }] },
    { lv: 3, txt: "Was fällt dir auf? Wie viele kämen beim nächsten Quadrat dazu?", cols: 1, items: [{ e: ["nächstes Mal dazu: [9]"], lab: "nächstes" }, N("Was fällt dir auf?", "Es kommen immer 2 mehr dazu als beim letzten Mal.")] },
    { lv: 3, txt: "Schau dir im größten Quadrat die neuen Kästchen an. Welche Form haben sie?", cols: 1, items: [{ html: KF(4, 4, [0, 1, 2].flatMap(r => [0, 1, 2].map(c => [r, c])).concat([[0, 3], [1, 3], [2, 3], [3, 3], [3, 0], [3, 1], [3, 2]].map(([r, c]) => [r, c, "#4a90d9"])), "#e8833a", "blau: neue Kästchen") }, N("", "Sie bilden einen Winkel (eine Ecke) um das alte Quadrat.")] },
    { lv: 3, txt: "Kann man mit genau 20 Plättchen ein Quadrat legen?", cols: 1, items: [{ choice: { q: "", opts: ["ja", "nein"], ok: 1 }, lab: "20 Plättchen" }, N("Erkläre.", "16 Plättchen sind ein Quadrat, das nächste braucht 9 mehr: 25.")] },
   ] },
 /* S. 11 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Setze fort.", cols: 1, items: [PMUST("ryy", 12, 6), FOLGE([4, 7, 10, 13, 16, 19], [0, 1, 2])] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich setze Muster fort.", "Ich finde Regeln in Zahlenfolgen.", "Ich sage voraus, wie Muster wachsen.", "Ich finde Fehler in Mustern.", "Ich erkenne gleich gebaute Muster.", "Ich erfinde eigene Muster."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht:", cols: 1, items: [N("", "", "Schreibe hier …")] },
   ] },
];

const MORE = {
  pm: { cols: 1, n: 1, gen: () => PMUST(["rrb", "rbb", "ryb", "rby", "ggy", "rbbg"][rnd(0, 5)], 12, 6) },
  folge: { cols: 1, n: 2, gen: () => { const d = [2, 3, 4, -2, -3][rnd(0, 4)], a = d > 0 ? rnd(0, 5) : rnd(15, 20); return FOLGE([0, 1, 2, 3, 4, 5].map(k => a + k * d), [0, 1, 2]); } },
};
