/* Klasse 4 · Heft 26 F · Sachaufgaben lösen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse4_Sachrechnen/F-Hefte/Heft26F_*.pdf (+ Lösung). Seite i = Papierseite i+2.
   FLA(Text, Frage, Lösungszeilen, Antwort, Tipp): Frage wählen bzw. vorgegeben, Rechnung mit Lücken, Antwortsatz mit Lücke */
const HEFT = {
  id: "k4heft26f", nr: "26 F", klasse: 4, version: 1,
  title: "Sachaufgaben lösen",
  sub: "Schritt für Schritt, Fragen finden, Angaben finden, Frage – Lösung – Antwort, Ergebnis prüfen, Skizzen, Tabellen · in kleinen Schritten",
  tool: ["geld", "stt"],
  hint: "Tipp: Text zweimal lesen. Frage suchen. Nur die Zahlen markieren, die zur Frage passen.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Vorgehen in fünf Schritten → passende Frage wählen, dann selbst formulieren → nötige und unnötige Angaben → F/L/A mit vorgegebener Frage und Antwortsatz → Ergebnis prüfen → Skizzen und Tabellen als Hilfe → gemischte Übungen."],
    ["Typische Hürden", "Viele Kinder rechnen mit allen Zahlen im Text, auch mit überflüssigen. Lassen Sie die nötigen Angaben markieren, bevor gerechnet wird. · Das Formulieren eines vollständigen Antwortsatzes fällt schwer; die Satzanfänge helfen. Erzählen lassen fördert das Verstehen."],
    ["Interaktive Umsetzung", "Fragen werden aus drei Vorschlägen ausgewählt (das freie Formulieren bleibt eine Aufgabe für das Heft oder das Gespräch). Nötige Angaben werden angetippt. In der Lösung gibt der Tipp die Reihenfolge der Zahlen vor, damit die Eingabe eindeutig bewertet werden kann. Der Antwortsatz ist vorgegeben, nur die Zahl wird eingetragen."],
  ],
};
const BOX = t => `<div class="sbox">${t}</div>`;
const FRAGE = (t, opts, ok) => ({ html: BOX(t), choice: { q: "Welche Frage passt?", opts, ok }, small: true, lab: t });
/** Frage – Lösung – Antwort; rows: Lösungszeilen mit [Lücken]; ant mit # für das Ergebnis */
const FLA = (t, frage, rows, erg, ant, tipp) => ({ html: BOX(`${t}<br><b>Frage:</b> ${frage}${tipp ? `<br><small>Tipp: ${tipp}</small>` : ""}`), e: [...rows.map((r, i) => `${i ? "" : "Lösung: "}${r}`), `Antwort: ${ant.replace("#", `[${erg}]`)}`], small: true, lab: frage });
const ANG = (t, frage, chips, ok) => ({ html: BOX(`${t}<br><b>${frage}</b>`), bw: BW(chips.map(c => ({ html: `<b style="font-size:17px">${c}</b>` })), ok), lab: `Angaben: ${frage}` });
const KANN = (s, ok) => ({ e: [s], choice: { q: "", opts: ["kann stimmen", "kann nicht stimmen"], ok: ok ? 0 : 1 }, small: true, lab: s });
/** Streifen-Skizze */
const SKIZZE = (total, parts) => { const W = 300, sum = parts.reduce((a, b) => a + b.v, 0); let x = 0;
  return `<svg viewBox="0 0 ${W + 4} 64" width="${W + 4}" style="max-width:100%" aria-hidden="true"><text x="${W / 2}" y="13" text-anchor="middle" font-size="13" font-weight="700">${total}</text><line x1="2" y1="20" x2="${W + 2}" y2="20" stroke="#333"/>${parts.map(p => { const w = p.v / sum * W, s = `<rect x="${2 + x}" y="26" width="${w}" height="20" fill="#d6e6fa" stroke="#2f5fb3"/><text x="${2 + x + w / 2}" y="60" text-anchor="middle" font-size="12">${p.t}</text>`; x += w; return s; }).join("")}</svg>`; };
const SK = (t, sk, line) => ({ html: BOX(t) + sk, e: [line], small: true, lab: t.slice(0, 50) });
const TABR = (what, unit, k, ns, u2 = "€") => ns.map(n => ({ e: [`${n} ${n === 1 ? what[0] : what[1]} → [${n * k}] ${u2}`] }));

const PAGES = [
 /* S. 2 */
 { t: "Schritt für Schritt",
   tip: { l: ["1. Lies den Text zweimal. 2. Suche die Frage.", "3. Markiere die Zahlen. 4. Rechne. 5. Schreibe einen Antwortsatz."] },
   tasks: [
    { lv: 1, txt: "So gehe ich vor. Was mache ich zuerst?", cols: 1, items: [{ e: ["So gehe ich vor:"], choice: { q: "", opts: ["Ich rechne sofort.", "Ich lese den Text zweimal.", "Ich schreibe die Antwort."], ok: 1 }, small: true, lab: "Zuerst" }] },
    { lv: 1, txt: "Welche Frage passt zum Text?", cols: 1, items: [FRAGE("Tim hat 12 €. Er kauft ein Buch für 8 €.", ["Wie viel Geld hat Tim noch?", "Wie alt ist Tim?", "Wie heißt das Buch?"], 0), FRAGE("Eine Klasse hat 26 Kinder. 14 davon sind Mädchen.", ["Wie viele Klassen gibt es?", "Wie viele Jungen sind in der Klasse?", "Wann beginnt der Unterricht?"], 1)] },
    { lv: 2, txt: "", cols: 1, items: [FRAGE("Ein Ticket kostet 6 €. Familie Bauer kauft 4 Tickets.", ["Wie viel kosten die Tickets?", "Wie viel kostet ein Ticket?", "Wie viele Kinder hat Familie Bauer?"], 0)] },
   ] },
 /* S. 3 */
 { t: "Fragen finden",
   tip: { l: ["Eine Frage endet mit einem Fragezeichen.", "Oft beginnt sie mit „Wie viel …?“"] },
   tasks: [
    { lv: 1, txt: "Welche Frage passt? Sprich sie auch laut.", cols: 1, items: [FRAGE("Lena hat 25 Sticker. Sie bekommt 18 Sticker dazu.", ["Wie viele Sticker hat Lena jetzt?", "Wie alt ist Lena?", "Wie viele Sticker hat Lena verschenkt?"], 0), FRAGE("Ein Bus hat 48 Plätze. 31 Plätze sind besetzt.", ["Wie viele Busse gibt es?", "Wie viele Plätze sind frei?", "Wohin fährt der Bus?"], 1), FRAGE("40 Kinder teilen sich auf 5 Gruppen auf.", ["Wie viele Kinder sind in einer Gruppe?", "Wie heißen die Gruppen?", "Wie viele Kinder fehlen?"], 0)] },
    { lv: 2, txt: "Schreibe im Heft eine passende Frage. Rechne hier.", cols: 2, items: [
      { html: BOX("Opa ist 72 Jahre alt. Ella ist 9 Jahre alt."), e: ["72 − 9 = [63]"], small: true },
      { html: BOX("Ein Regal hat 4 Fächer. In jedem Fach stehen 12 Bücher."), e: ["4 · 12 = [48]"], small: true },
      { html: BOX("Ein Kuchen hat 12 Stücke. 7 Stücke sind gegessen."), e: ["12 − 7 = [5]"], small: true },
      { html: BOX("Tom läuft jeden Tag 3 km. Er läuft 5 Tage."), e: ["5 · 3 = [15] km"], small: true }] },
   ] },
 /* S. 4 */
 { t: "Angaben finden",
   tip: { l: ["Nicht alle Zahlen im Text brauche ich.", "Ich suche nur die, die zur Frage passen."] },
   tasks: [
    { lv: 1, txt: "Welche Angaben brauchst du? Tippe sie an.", cols: 1, items: [ANG("Jonas ist 10 Jahre alt. Er kauft 3 Bälle zu je 5 €.", "Wie viel kosten die Bälle?", ["10 Jahre", "3 Bälle", "5 €"], [1, 2]), ANG("Der Zug fährt um 9 Uhr ab. Er hat 8 Wagen. In jeden Wagen passen 60 Personen.", "Wie viele Personen passen in den Zug?", ["9 Uhr", "8 Wagen", "60 Personen"], [1, 2]), ANG("Sara hat 2 Geschwister. Sie hat 50 € gespart. Sie kauft Schuhe für 35 €.", "Wie viel Geld hat Sara noch?", ["2 Geschwister", "50 €", "35 €"], [1, 2])] },
    { lv: 2, txt: "Welche Angabe brauchst du nicht? Tippe sie an.", cols: 1, items: [ANG("Im Museum: Eintritt 4 €. Das Museum ist 100 Jahre alt. Ben und Ida gehen hin.", "Wie viel zahlen Ben und Ida?", ["4 €", "100 Jahre", "Ben und Ida"], [1])] },
    { lv: 2, txt: "Frage, Lösung, Antwort.", cols: 1, items: [FLA("Jonas ist 10 Jahre alt. Er kauft 3 Bälle zu je 5 €.", "Wie viel kosten die Bälle?", ["[3] · [5] € = [15] €"], 15, "Die Bälle kosten # €.", "3-mal 5 €")] },
   ] },
 /* S. 5 */
 { t: "Frage, Lösung, Antwort",
   tip: { l: ["F: Was will ich wissen? L: Wie rechne ich?", "A: Ich schreibe einen Antwortsatz."] },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [FLA("Mia ist 9 Jahre alt. Sie geht mit ihrem Vater ins Museum. Eintritt: Kinder 4 €, Erwachsene 11 €.", "Wie viel kostet der Eintritt für beide?", ["[4] € + [11] € = [15] €"], 15, "Der Eintritt kostet # €.", "Kind plus Erwachsener"), FLA("Ein Buch kostet 9 €. Ole bezahlt mit einem 20-€-Schein.", "Wie viel Geld bekommt Ole zurück?", ["[20] € − [9] € = [11] €"], 11, "Ole bekommt # € zurück.", "20 € minus Preis")] },
    { lv: 2, txt: "", cols: 1, items: [FLA("In einer Kiste sind 24 Flaschen. Lukas kauft 3 Kisten.", "Wie viele Flaschen sind das?", ["[3] · [24] = [72]"], 72, "Das sind # Flaschen.", "3-mal 24"), FLA("Eine Packung hat 6 Eier. Mama kauft 4 Packungen.", "Wie viele Eier sind das?", ["[4] · [6] = [24]"], 24, "Das sind # Eier.", "4-mal 6")] },
   ], more: "fla" },
 /* S. 6 */
 { t: "Weiter mit F, L, A",
   tip: { l: ["Manchmal brauche ich zwei Rechnungen.", "Dann rechne ich Schritt für Schritt."] },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [FLA("Drei Kinder teilen sich 45 Murmeln gerecht.", "Wie viele Murmeln bekommt jedes Kind?", ["[45] : [3] = [15]"], 15, "Jedes Kind bekommt # Murmeln.", "teilen heißt dividieren: 45 durch 3"), FLA("Familie Kraus zahlt im Museum 31 €. Sie bezahlt mit einem 50-€-Schein.", "Wie viel Geld bekommt sie zurück?", ["[50] € − [31] € = [19] €"], 19, "Sie bekommt # € zurück.", "50 € minus 31 €")] },
    { lv: 2, txt: "", cols: 1, items: [FLA("Ein Kino hat 12 Reihen mit je 20 Plätzen.", "Wie viele Plätze hat das Kino?", ["[12] · [20] = [240]"], 240, "Das Kino hat # Plätze.", "12-mal 20"), FLA("Im Bus sitzen 37 Personen. An der Haltestelle steigen 12 aus und 8 ein.", "Wie viele Personen sitzen jetzt im Bus?", ["[37] − [12] = [25]", "[25] + [8] = [33]"], 33, "Jetzt sitzen # Personen im Bus.", "erst aussteigen, dann einsteigen")] },
   ], more: "fla" },
 /* S. 7 */
 { t: "Ergebnis prüfen",
   tip: { l: ["Kann das stimmen?", "Ich denke an echte Dinge."] },
   tasks: [
    { lv: 1, txt: "Kann das stimmen?", cols: 2, items: [["Ein Hund wiegt 200 kg.", 0], ["Ein Eis kostet 2 €.", 1], ["Ein Kind ist 3 m groß.", 0], ["Ein Apfel kostet 50 €.", 0], ["Eine Tafel Schokolade wiegt 100 g.", 1]].map(([s, k]) => KANN(s, k)) },
    { lv: 2, txt: "Welche Antwort passt?", cols: 1, items: [FRAGE("Ein T-Shirt kostet 12 €. Mia kauft 2 T-Shirts. Wie viel muss sie bezahlen?", ["Mia muss 14 € bezahlen.", "Mia muss 24 € bezahlen.", "Mia muss 6 € bezahlen."], 1), FRAGE("Ben hat 30 €. Er kauft ein Spiel für 18 €. Wie viel Geld hat er noch?", ["Er hat noch 48 €.", "Er hat noch 12 €.", "Er hat noch 18 €."], 1), FRAGE("Ein Zug hat 8 Wagen mit je 50 Plätzen. Wie viele Plätze hat der Zug?", ["Der Zug hat 58 Plätze.", "Der Zug hat 400 Plätze.", "Der Zug hat 4000 Plätze."], 1)].map(it => ({ ...it, choice: { ...it.choice, q: "Welche Antwort passt?" } })) },
   ] },
 /* S. 8 */
 { t: "Mit Skizzen",
   tip: { l: ["Ich zeichne einen Streifen für den ganzen Weg.", "Dann teile ich ihn auf."], eq: SKIZZE("50 km", [{ v: 30, t: "30 km" }, { v: 20, t: "20 km" }]) },
   tasks: [
    { lv: 1, txt: "Ergänze die Skizze und rechne.", cols: 1, items: [SK("Familie Nowak fährt 50 km. Sie fahren zuerst 30 km. Wie weit ist es noch?", SKIZZE("50 km", [{ v: 30, t: "30 km" }, { v: 20, t: "?" }]), "50 − 30 = [20] km"), SK("Luis fährt drei Tage mit dem Rad: 20 km, 25 km und 30 km. Wie weit fährt er insgesamt?", SKIZZE("?", [{ v: 20, t: "20 km" }, { v: 25, t: "25 km" }, { v: 30, t: "30 km" }]), "20 + 25 + 30 = [75] km")] },
    { lv: 2, txt: "", cols: 1, items: [SK("Ein Brett ist 120 cm lang. Paul sägt es in 4 gleich lange Stücke. Wie lang ist ein Stück?", SKIZZE("120 cm", [1, 2, 3, 4].map(() => ({ v: 1, t: "?" }))), "120 : 4 = [30] cm"), SK("Ein Seil ist 12 m lang. Es wird in 3 gleich lange Stücke geschnitten. Zeichne eine Skizze im Heft.", "", "12 : 3 = [4] m")] },
   ] },
 /* S. 9 */
 { t: "Mit Tabellen",
   tip: { l: ["In einer Tabelle rechne ich Schritt für Schritt weiter."], eq: "1 Ball → 5 €<br>2 Bälle → 10 €" },
   tasks: [
    { lv: 1, txt: "Ein Ball kostet 5 €. Ergänze.", cols: 3, items: TABR(["Ball", "Bälle"], "€", 5, [1, 2, 3, 4, 5, 6]) },
    { lv: 1, txt: "Ein Heft kostet 2 €.", cols: 3, items: TABR(["Heft", "Hefte"], "€", 2, [1, 2, 3, 5, 8, 10]) },
    { lv: 2, txt: "Ein Auto hat 4 Räder.", cols: 3, items: TABR(["Auto", "Autos"], "", 4, [1, 2, 3, 4, 5, 10], "Räder") },
    { lv: 2, txt: "Wie viele Bälle bekommst du für 25 €? Schau oben.", cols: 1, items: [{ e: ["[5] Bälle"] }] },
    { lv: 2, txt: "Ein Kinoticket kostet 7 €. Wie viele Tickets bekommst du für 28 €?", cols: 1, items: [{ e: ["[4] Tickets"] }] },
   ] },
 /* S. 10 */
 { t: "Übungen",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [FLA("Ina kauft 3 Hefte zu je 2 € und einen Stift für 4 €.", "Wie viel muss Ina bezahlen?", ["[3] · [2] € = [6] €", "[6] € + [4] € = [10] €"], 10, "Ina muss # € bezahlen.", "erst die Hefte (3-mal 2 €), dann der Stift"), FLA("Ein Bäcker backt 120 Brötchen. Er verkauft 95 Brötchen.", "Wie viele Brötchen sind übrig?", ["[120] − [95] = [25]"], 25, "Es sind # Brötchen übrig.", "120 minus 95")] },
    { lv: 2, txt: "", cols: 1, items: [FLA("Die Klasse fährt mit dem Bus. Die Fahrt kostet 96 €. In der Klasse sind 24 Kinder.", "Wie viel muss jedes Kind zahlen?", ["[96] € : [24] = [4] €"], 4, "Jedes Kind zahlt # €.", "96 € durch 24"), FLA("Ein Bauer hat 48 Eier. Er packt immer 6 Eier in einen Karton.", "Wie viele Kartons braucht er?", ["[48] : [6] = [8]"], 8, "Er braucht # Kartons.", "48 durch 6")] },
   ], more: "fla" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Welche Frage passt?", cols: 1, items: [FRAGE("Ein Stift kostet 3 €. Tom kauft 4 Stifte.", ["Wie viel kosten die Stifte?", "Wie alt ist Tom?"], 0)] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [FLA("Lara hat 50 €. Sie kauft ein Spiel für 32 €.", "Wie viel Geld hat Lara noch?", ["[50] € − [32] € = [18] €"], 18, "Lara hat noch # €.", "50 € minus 32 €"), FLA("Ein Bus hat 50 Plätze. 3 Busse fahren zum Ausflug.", "Wie viele Plätze haben die Busse zusammen?", ["[3] · [50] = [150]"], 150, "Sie haben # Plätze.", "3-mal 50")] },
    { lv: 1, txt: "Kann das stimmen?", cols: 2, items: [KANN("Ein Fahrrad kostet 1 €.", 0), KANN("Ein Brot wiegt 1 kg.", 1)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich finde die Frage.", "Ich finde die Angaben, die ich brauche.", "Ich schreibe Frage, Lösung und Antwort."] },
   ] },
];

const MORE = {
  fla: { cols: 1, n: 1, gen: () => { const k = rnd(3, 9), p = rnd(2, 12); return FLA(`Ein Heft kostet ${p} €. Jan kauft ${k} Hefte.`, "Wie viel muss Jan bezahlen?", [`[${k}] · [${p}] € = [${k * p}] €`], k * p, "Jan muss # € bezahlen.", `${k}-mal ${p} €`); } },
};
