/* Fuchsheft 6 (Klasse 2, Forderheft) · Muster und Folgen
   Quelle: Fuchshefte_Mathe_Klasse2/Hefte/Fuchsheft6_Muster_und_Folgen.pdf (+ Loesungen). Seite i = Papierseite i+2.
   lv 2 = Anforderungsbereich II (eine Pfote), lv 3 = AB III (zwei Pfoten). */
const HEFT = {
  id: "fu2heft06", nr: "6", klasse: 2, fuchs: "2", version: 1,
  title: "Muster und Folgen",
  sub: "Wachsende Muster, Zahlenfolgen und gerade und ungerade Zahlen",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Hier geht es nicht um schnelles Rechnen, sondern ums Nachdenken, Entdecken und Erklären. Du darfst Fehler machen und neu anfangen.",
  notes: [
    ["Grundidee", "Wachsende Muster sind ein früher Zugang zu funktionalem Denken. Die Kinder sollen nicht nur fortsetzen („immer 2 mehr“), sondern auch ferne Glieder bestimmen (Figur 10) und dafür die Struktur der Figur nutzen. Leitfragen: „Wo siehst du die Figurnummer in der Figur?“ – „Wie rechnest du, ohne alle Figuren zu zeichnen?“"],
    ["Schwerpunkte", "Muster und Strukturen fortsetzen und beschreiben · Funktionaler Zusammenhang in Tabellen · Regeln am Muster begründen (gerade/ungerade mit Plättchen) · zwischen Bild, Tabelle und Sprache wechseln."],
    ["S. 2–5", "2n + 1 (zwei Arme + Ecke). Dreieckszahlen, Gauß-Idee (zwei Treppen = Rechteck n · (n + 1)). Folgentypen: additiv, multiplikativ, wachsende Differenz, alternierend. Streichhölzer 3n + 1 – Linas Fehler (4n) lohnt eine Diskussion."],
    ["S. 6–9", "Tische 2n + 2; Umkehrfrage. Periodische Muster: Position über Periodenlänge (Vorform Rest). 9er ⊂ 3er auf der Hundertertafel. Paritätsregeln mit Plättchen-Doppelreihen begründen."],
    ["Interaktive Umsetzung", "Figuren werden gezeigt, Anzahlen in Tabellen eingetragen. Eigene Muster und Folgen für andere Kinder bleiben auf Papier oder im freien Feld. Begründungen ins freie Feld, danach mit der Fuchs-Erklärung vergleichen (nicht bewertet)."],
  ],
};
const FT = s => ({ html: `<div class="sbox">🦊 <b>Fuchs-Tipp:</b> ${s}</div>` });
const N = (los, ph) => ({ note: { los, ph }, small: true });
const LIST = (l, sep = " ") => l.map(n => `[${n}]`).join(sep);
const DOT = (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#e8762c" stroke="#a4511a"/>`;
const LFIG = n => { const d = 13, W = (n + 1) * d + 6, H = (n + 1) * d + 6; let s = `<svg viewBox="0 0 ${W} ${H}" width="${W * 1.4}">`; for (let i = 0; i <= n; i++) s += DOT(9, H - 9 - i * d); for (let j = 1; j <= n; j++) s += DOT(9 + j * d, H - 9); return s + "</svg>"; };
const TREPPE = n => { const d = 13, W = n * d + 6; let s = `<svg viewBox="0 0 ${W} ${W}" width="${W * 1.4}">`; for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) s += DOT(9 + c * d, 9 + (n - 1 - r) * d + 0 * c + (r - r)); return s + "</svg>"; };
const HOLZ = n => { const d = 22, W = n * d + 8; let s = `<svg viewBox="0 0 ${W} 30" width="${W * 1.4}"><g stroke="#c77b2e" stroke-width="3" stroke-linecap="round">`; for (let i = 0; i <= n; i++) s += `<line x1="${4 + i * d}" y1="4" x2="${4 + i * d}" y2="${4 + d}"/>`; for (let i = 0; i < n; i++) s += `<line x1="${6 + i * d}" y1="4" x2="${2 + (i + 1) * d}" y2="4"/><line x1="${6 + i * d}" y1="${4 + d}" x2="${2 + (i + 1) * d}" y2="${4 + d}"/>`; return s + "</g></svg>"; };
const TISCHE = n => { const d = 26, W = n * d + 40; let s = `<svg viewBox="0 0 ${W} 54" width="${W * 1.3}">`; for (let i = 0; i < n; i++) s += `<rect x="${20 + i * d}" y="14" width="${d}" height="26" fill="#e2c9a8" stroke="#8a6d4d"/><circle cx="${33 + i * d}" cy="6" r="5" fill="#2e6b6b"/><circle cx="${33 + i * d}" cy="48" r="5" fill="#2e6b6b"/>`; return s + `<circle cx="10" cy="27" r="5" fill="#2e6b6b"/><circle cx="${W - 10}" cy="27" r="5" fill="#2e6b6b"/></svg>`; };
const H100 = (col = {}) => { let s = '<table class="h100">'; for (let r = 0; r < 10; r++) { s += "<tr>"; for (let c = 1; c <= 10; c++) { const n = 10 * r + c; s += `<td${col[n] ? ` style="background:${col[n]}"` : ""}>${n}</td>`; } s += "</tr>"; } return s + "</table>"; };
const SHAPES = s => `<div style="font-size:26px;letter-spacing:4px">${s}</div>`;
const GU = (t, r) => ({ e: [`${t} = [${r}]`], choice: { q: "", opts: ["gerade", "ungerade"], ok: r % 2 }, small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Wachsende Plättchenmuster",
   tasks: [
    { lv: 2, txt: "Schau dir das Muster an. Wie sieht Figur 4 aus?", cols: 1, items: [{ html: [1, 2, 3].map(n => `<span style="display:inline-block;text-align:center;margin-right:14px">${LFIG(n)}<br><small>Figur ${n}</small></span>`).join(""), e: ["Figur 4: nach oben [5] Plättchen, zur Seite noch [4] dazu"], small: true, lab: "Figur 4" }] },
    { lv: 2, txt: "Wie viele Plättchen hat jede Figur? Fülle die Tabelle aus.", tables: [{ head: ["Figur", "1", "2", "3", "4", "5", "10"], ex: [], rows: [["Plättchen", "[3]", "[5]", "[7]", "[9]", "[11]", "[21]"]] }] },
    { lv: 3, txt: "Wie hast du die Anzahl für Figur 10 herausgefunden, ohne alle Figuren zu zeichnen? Erkläre mit der Figur.", cols: 1, items: [FT("Wo siehst du die Zahl 3 in Figur 3?"), { e: ["Figur 10: [10] + [10] + 1 = [21]"], small: true }, N("Figur 10 hat einen Arm nach oben mit 10 Plättchen, einen Arm zur Seite mit 10 und das Eckplättchen.", "Erkläre …")] },
    { lv: 3, txt: "Welche Figur hat genau 25 Plättchen? Gibt es eine Figur mit 30 Plättchen?", cols: 1, items: [{ e: ["25 Plättchen: Figur [12]"], choice: { q: "Eine Figur mit 30 Plättchen?", opts: ["gibt es", "gibt es nicht"], ok: 1 }, small: true, lab: "25 und 30" }, N("Alle Figuren haben eine ungerade Anzahl: zwei gleich lange Arme und 1 Ecke.", "Warum?")] },
    { lv: 3, txt: "Erfinde ein eigenes wachsendes Plättchenmuster. Zeichne Figur 1, 2 und 3 auf Papier. Wie viele Plättchen hat deine Figur 10?", cols: 1, items: [N("Zum Beispiel ein Plus-Zeichen: Figur 1 hat 5 Plättchen, jede Figur 4 mehr. Figur 10: 1 + 4 · 10 = 41.", "Mein Muster: …")] },
   ], more: "lfig" },
 /* S. 3 */
 { t: "Treppen",
   tasks: [
    { lv: 2, txt: "Hier wachsen Treppen. Wie viele Plättchen brauchst du?", cols: 1, items: [{ html: [1, 2, 3, 4].map(n => `<span style="display:inline-block;text-align:center;margin-right:12px;vertical-align:bottom">${TREPPE(n)}<br><small>Figur ${n}</small></span>`).join("") }] },
    { lv: 2, txt: "Fülle die Tabelle aus.", tables: [{ head: ["Figur", "1", "2", "3", "4", "5", "6", "7"], ex: [], rows: [["Plättchen", "1", "[3]", "[6]", "[10]", "[15]", "[21]", "[28]"]] }] },
    { lv: 3, txt: "Wie viele Plättchen kommen von einer Figur zur nächsten dazu?", cols: 1, items: [{ e: ["Es kommen [2], [3], [4], [5] … dazu."], choice: { q: "Bei Figur 5 kommt eine Reihe mit … Plättchen dazu.", opts: ["2", "5", "10"], ok: 1 }, small: true, lab: "dazu" }] },
    { lv: 3, txt: "Lege zwei gleiche Treppen (Figur 4) so zusammen, dass ein Rechteck entsteht.", cols: 1, items: [{ e: ["Rechteck: [4] Reihen und [5] Spalten = [20] Plättchen", "Eine Treppe ist die Hälfte: [10]"], small: true, lab: "Rechteck-Trick" }] },
    { lv: 3, txt: "Rechne mit dem Rechteck-Trick: Wie viele Plättchen hat Treppe 9?", cols: 1, items: [{ e: ["9 · 10 = [90], die Hälfte ist [45]."], small: true }] },
    { lv: 3, txt: "Kann eine Treppe genau 50 Plättchen haben?", cols: 1, items: [{ choice: { q: "", opts: ["Ja", "Nein"], ok: 1 }, e: ["Treppe 9: 45 Plättchen, Treppe 10: [55] Plättchen"], small: true, lab: "Treppe 50" }] },
   ] },
 /* S. 4 */
 { t: "Zahlenfolgen",
   tasks: [
    { lv: 2, txt: "Setze die Folgen fort. Schreibe die Regel dazu.", cols: 1, items: [
      { e: ["3, 7, 11, 15, [19], [23]   Regel: +[4]"], small: true }, { e: ["90, 83, 76, [69], [62]   Regel: −[7]"], small: true }, { e: ["1, 2, 4, 8, [16], [32]   Regel: ·[2]"], small: true },
      { e: ["5, 6, 8, 11, 15, [20], [26]"], choice: { q: "Regel:", opts: ["immer +5", "+1, +2, +3 …", "immer ·2"], ok: 1 }, small: true, lab: "wachsende Sprünge" },
      { e: ["2, 5, 4, 7, 6, [9], [8]   Regel: +[3], −[1]"], small: true }] },
    { lv: 3, txt: "In jeder Folge ist eine Zahl falsch. Finde sie und verbessere.", cols: 1, items: [{ e: ["4, 9, 14, 18, 24, 29   falsch: [18]   richtig: [19]"], small: true }, { e: ["6, 12, 18, 24, 28, 36   falsch: [28]   richtig: [30]"], small: true }] },
    { lv: 3, txt: "Eine Folge beginnt mit 4 und springt immer +6. Kommt die 50 in der Folge vor? Und die 64?", cols: 1, items: [{ e: ["4, 10, 16, [22], [28], [34], [40], [46], [52], [58], [64]"], small: true }, { choice: { q: "50 kommt vor:", opts: ["ja", "nein"], ok: 1 } }, { choice: { q: "64 kommt vor:", opts: ["ja", "nein"], ok: 0 } }, N("Alle Zahlen sind 4 mehr als eine Zahl der 6er-Reihe. 50 − 4 = 46 ist nicht in der 6er-Reihe, 64 − 4 = 60 schon.", "Begründe …")] },
    { lv: 3, txt: "Folge A: 5, 10, 15, 20 … Folge B: 3, 10, 17, 24 … Welche Zahlen bis 100 kommen in beiden Folgen vor?", cols: 1, items: [{ e: [LIST([10, 45, 80])], lab: "gemeinsam" }, N("Folge B springt +7. Gemeinsam sind 10, 45, 80: Sie liegen immer 35 auseinander.", "Was fällt dir auf?")] },
    { lv: 3, txt: "Erfinde eine Folge mit zwei Regeln, die sich abwechseln. Ein anderes Kind setzt sie fort.", cols: 1, items: [N("Zum Beispiel: 10, 15, 13, 18, 16, … (Regel +5, −2).", "Meine Folge: …")] },
   ], more: "folge" },
 /* S. 5 */
 { t: "Streichholzmuster",
   tasks: [
    { lv: 2, txt: "Wie viele Hölzer brauchst du? Fülle die Tabelle aus.", cols: 1, items: [{ html: [1, 2, 3, 4].map(HOLZ).join("&nbsp;&nbsp;") }] },
    { lv: 2, txt: "", tables: [{ head: ["Quadrate", "1", "2", "3", "4", "5", "10"], ex: [], rows: [["Hölzer", "[4]", "[7]", "[10]", "[13]", "[16]", "[31]"]] }] },
    { lv: 3, txt: "Lina: „Ein Quadrat braucht 4 Hölzer. Für 10 Quadrate brauche ich also 40 Hölzer.“", cols: 1, items: [{ choice: { q: "Hat Lina recht?", opts: ["Ja", "Nein"], ok: 1 }, e: ["richtig: 4 + 9 · 3 = [31]"], small: true, lab: "Lina" }, N("Nebeneinander teilen sich zwei Quadrate ein Holz. Nur das erste Quadrat braucht 4, jedes weitere 3.", "Was meinst du dazu?")] },
    { lv: 3, txt: "Du hast 25 Hölzer. Wie viele Quadrate kannst du in einer Reihe legen?", cols: 1, items: [{ e: ["[8] Quadrate"] }] },
    { lv: 3, txt: "Jetzt legst du Dreiecke in einer Reihe, abwechselnd mit der Spitze nach oben und nach unten. 1 Dreieck braucht 3 Hölzer, 2 Dreiecke 5 Hölzer. Wie viele Hölzer brauchen 10 Dreiecke?", cols: 1, items: [{ e: ["[21] Hölzer"] }] },
    { lv: 3, txt: "Jetzt legst du die Quadrate in zwei Reihen übereinander (2 Reihen mit je 2 Quadraten). Wie viele Hölzer brauchst du?", cols: 1, items: [{ e: ["[12] Hölzer"] }] },
   ], more: "holz" },
 /* S. 6 */
 { t: "Tische und Stühle",
   tip: { l: ["An einen Tisch passen 4 Kinder.", "Die Tische werden in einer langen Reihe zusammengeschoben."], eq: TISCHE(2) },
   tasks: [
    { lv: 2, txt: "Wie viele Kinder passen an die Tischreihe? Fülle die Tabelle aus.", tables: [{ head: ["Tische", "1", "2", "3", "4", "5", "10"], ex: [], rows: [["Kinder", "[4]", "[6]", "[8]", "[10]", "[12]", "[22]"]] }] },
    { lv: 3, txt: "Erkläre, wie du die Anzahl für 10 Tische ausrechnest.", cols: 1, items: [{ e: ["10 · [2] + [2] = 22"], small: true }, N("An jeden Tisch passen oben und unten 2 Kinder: 10 · 2 = 20. Dazu kommen 2 Kinder an den Enden: 22.", "Erkläre …")] },
    { lv: 3, txt: "Für das Klassenfest sollen 24 Kinder an einer langen Tischreihe sitzen. Wie viele Tische braucht ihr?", cols: 1, items: [{ e: ["[11] Tische"] }] },
    { lv: 3, txt: "An einer langen Tischreihe sitzen 30 Kinder. Alle Plätze sind besetzt. Wie viele Tische stehen dort?", cols: 1, items: [{ e: ["[14] Tische"], choice: { q: "Kann an einer vollen Tischreihe eine ungerade Anzahl Kinder sitzen?", opts: ["Ja", "Nein"], ok: 1 }, small: true, lab: "30 Kinder" }] },
    { lv: 3, txt: "Die Klasse stellt 4 Tische nicht in eine Reihe, sondern zu einem Block (2 und 2). Wie viele Kinder passen jetzt?", cols: 1, items: [{ e: ["Im Block: [8] Kinder, in der Reihe: [10] Kinder"], small: true }, N("Im Block stoßen mehr Tischseiten aneinander.", "Vergleiche …")] },
   ], more: "tisch" },
 /* S. 7 */
 { t: "Muster mit Formen",
   tasks: [
    { lv: 2, txt: "Das Muster geht immer so weiter. Welche Form steht an Stelle 20? Und an Stelle 30?", cols: 2, items: [{ html: SHAPES("●▲■●▲■●▲■●▲■ …"), choice: { q: "Stelle 20:", opts: ["●", "▲", "■"], ok: 1 }, lab: "Stelle 20" }, { choice: { q: "Stelle 30:", opts: ["●", "▲", "■"], ok: 2 }, lab: "Stelle 30" }, FT("Nach wie vielen Formen beginnt das Muster von vorne?")] },
    { lv: 3, txt: "Hier wiederholt sich ein Muster aus 4 Formen.", cols: 1, items: [{ html: SHAPES("★★●▲★★●▲★★●▲ …"), choice: { q: "Stelle 17:", opts: ["★", "●", "▲"], ok: 0 }, e: ["★ bis Stelle 20: [10]"], small: true, lab: "Sterne" }] },
    { lv: 3, txt: "Erfinde ein eigenes Muster mit 3 verschiedenen Formen, das sich nach 5 Formen wiederholt. Was steht bei dir an Stelle 25?", cols: 1, items: [{ choice: { q: "An Stelle 25 steht immer", opts: ["die 1. Form", "die 3. Form", "die 5. Form"], ok: 2 } }, N("Zum Beispiel ● ● ▲ ■ ■ | ● ● ▲ ■ ■ … 25 = 5 · 5, also endet dort ein Muster.", "Mein Muster: …")] },
    { lv: 3, txt: "Lea färbt die Perlen einer Kette: rot, blau, blau, rot, blau, blau … Die Kette hat 30 Perlen. Wie viele sind blau?", cols: 1, items: [{ e: ["[20] blaue Perlen"] }] },
   ] },
 /* S. 8 */
 { t: "Muster in der Hundertertafel",
   tasks: [
    { lv: 2, txt: "Die Zahlen der 3er-Folge 3, 6, 9 … sind gelb, die der 9er-Folge grün. Welches Muster siehst du?", cols: 1, items: [{ html: H100(Object.fromEntries(range(1, 33).map(k => [3 * k, 3 * k % 9 ? "#fbe58a" : "#9fd48a"]))), choice: { q: "Die gelben Zahlen liegen auf", opts: ["schrägen Linien von rechts oben nach links unten", "senkrechten Spalten", "waagerechten Reihen"], ok: 0 }, small: true, lab: "3er-Muster" }] },
    { lv: 2, txt: "", cols: 1, items: [{ choice: { q: "Die grünen Zahlen der 9er-Folge sind", opts: ["alle auch in der 3er-Folge", "nie in der 3er-Folge"], ok: 0 } }] },
    { lv: 3, txt: "Warum sind alle Zahlen der 9er-Folge auch in der 3er-Folge?", cols: 1, items: [N("9 ist 3 + 3 + 3. Wer immer 9 weiter springt, macht drei 3er-Sprünge.", "Erkläre …")] },
    { lv: 3, txt: "Warum sieht man schräge Linien, wenn man in 3er-Sprüngen weitergeht? Erkläre mit den Pfeilen (↓ = +10).", cols: 1, items: [N("Dreimal 3 ist 9, also ↓← (+10 − 1). Die Zahlen rutschen nach links unten weiter.", "Erkläre …")] },
    { lv: 3, txt: "Rechne bei den gelben Zahlen die Ziffernsumme aus (z. B. 57: 5 + 7 = 12). Gehören 51, 74 und 87 zur 3er-Folge?", cols: 3, items: [[51, 0], [74, 1], [87, 0]].map(([n, k]) => ({ e: [`${n}: Ziffernsumme [${Math.floor(n / 10) + n % 10}]`], choice: { q: "3er-Folge?", opts: ["ja", "nein"], ok: k }, small: true, lab: `${n}` })) },
   ] },
 /* S. 9 */
 { t: "Forscherseite: Gerade und ungerade",
   tip: { l: ["Gerade Zahlen kannst du in zwei gleich lange Reihen legen.", "Bei ungeraden Zahlen bleibt ein Plättchen übrig."], eq: "●●●●<br>●●●● &nbsp; 8 ist gerade &nbsp;&nbsp; ●●●●<br>●●● &nbsp; 7 ist ungerade" },
   tasks: [
    { lv: 2, txt: "Rechne. Ist das Ergebnis gerade oder ungerade?", cols: 2, items: [["g + g: 14 + 22", 36], ["u + u: 13 + 25", 38], ["g + u: 16 + 27", 43], ["u + u + u: 5 + 7 + 9", 21]].map(([t, r]) => GU(t, r)) },
    { lv: 3, txt: "Erkläre mit Plättchen, warum ungerade + ungerade immer gerade ist.", cols: 1, items: [N("Bei jeder ungeraden Zahl steht ein Plättchen über. Die zwei übrigen Plättchen bilden zusammen ein Paar.", "Erkläre …")] },
    { lv: 3, txt: "Tom: „Ich habe vier ungerade Zahlen zusammengerechnet und 25 herausbekommen.“", cols: 1, items: [{ choice: { q: "Kann das stimmen?", opts: ["Ja", "Nein"], ok: 1 } }, N("Zwei ungerade Zahlen geben eine gerade, vier ungerade also zwei gerade Zahlen. Das ist immer gerade, 25 ist ungerade.", "Begründe …")] },
    { lv: 3, txt: "Gilt das auch bei Minus? Rechne und finde die Regeln.", cols: 2, items: [["30 − 12", 18], ["31 − 15", 16], ["40 − 13", 27], ["35 − 20", 15]].map(([t, r]) => GU(t, r)).concat([{ choice: { q: "Zwei gleiche (g, g oder u, u) ergeben", opts: ["gerade", "ungerade"], ok: 0 } }]) },
   ] },
 /* S. 10 */
 { t: "Das kann ich jetzt", test: true,
   tasks: [
    { lv: 2, txt: "Kurzer Check: Setze fort.", cols: 1, items: [{ e: ["2, 7, 12, 17, [22], [27]"], small: true }, { e: ["Treppe 5: [15] Plättchen"], small: true }] },
    { lv: 2, txt: "Male an, was zu dir passt.", selbst: ["Ich setze Plättchen- und Streichholzmuster fort.", "Ich kann die Anzahl für eine ferne Figur (z. B. Figur 10) ausrechnen.", "Ich erkenne Regeln in Zahlenfolgen und finde Fehler.", "Ich kann vorhersagen, was an einer bestimmten Stelle steht.", "Ich kann erklären, warum gerade + gerade gerade ist.", "Ich erfinde eigene Muster und Folgen."] },
    { lv: 3, txt: "Das hat mir am meisten Spaß gemacht – das war eine harte Nuss:", cols: 1, items: [N("", "Schreibe hier …")] },
   ] },
];

const MORE = {
  lfig: { cols: 3, n: 3, gen: () => { const n = rnd(5, 20); return { e: [`Figur ${n}: [${2 * n + 1}] Plättchen`], small: true }; } },
  folge: { cols: 1, n: 2, gen: () => { const a = rnd(1, 20), d = rnd(3, 9); return { e: [`${a}, ${a + d}, ${a + 2 * d}, [${a + 3 * d}], [${a + 4 * d}]   Regel: +[${d}]`], small: true }; } },
  holz: { cols: 3, n: 3, gen: () => { const n = rnd(5, 20); return { e: [`${n} Quadrate: [${3 * n + 1}] Hölzer`], small: true }; } },
  tisch: { cols: 3, n: 3, gen: () => { const n = rnd(5, 20); return { e: [`${n} Tische: [${2 * n + 2}] Kinder`], small: true }; } },
};
