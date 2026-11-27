/* Klasse 3 · Heft 34 F · Sachrechnen mit Größen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft34F_Sachrechnen_mit_Groessen_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft34f", nr: "34 F", klasse: 3, version: 1,
  title: "Sachrechnen mit Größen",
  sub: "Bauernhof: Schilder lesen, mit Geld, Zeit, Längen und Gewichten rechnen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Lies das Schild genau. Achte auf die Einheiten: €, ct, h, min, m, cm, kg, g.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Sachrechnen mehr Zeit und mehr Struktur brauchen. Texte können vorgelesen werden."],
    ["Aufbau", "Schild lesen → Geld → Zeit → Längen und Gewichte → Hofladen → passende Frage finden und eigene Fragen stellen. Jede Seite wiederholt Umwandlungen aller Größen."],
    ["Typische Hürden", "Bei Sachaufgaben mit verschiedenen Größen werden Einheiten vermischt. Einheiten beim Abschreiben farbig markieren lassen."],
    ["Interaktive Umsetzung", "Antwortsätze sind vorgegeben, das Kind ergänzt die Zahlen. Uhrzeiten stehen in zwei Kästchen (Stunden, Minuten), Kommazahlen werden mit Komma eingetippt. Die eigene Frage zum Bauernhof bleibt eine Aufgabe für Papier oder Partnerkind."],
  ],
};
const K = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")}`;
const SCHILD = `<table class="tabw"><tr><th colspan="2">🐄 Bauernhof Sonnenwiese</th></tr><tr><td>geöffnet</td><td>10 – 17 Uhr</td></tr><tr><td>Eintritt Kind</td><td>4 €</td></tr><tr><td>Eintritt Erwachsene</td><td>7 €</td></tr><tr><td>🐴 Ponyreiten (15 min)</td><td>3 €</td></tr><tr><td>🚜 Traktorfahrt (30 min)</td><td>2 €</td></tr></table>`;
const LADEN = `<table class="tabw"><tr><th colspan="2">🧺 Hofladen</th></tr><tr><td>🧃 Apfelsaft</td><td>2 €</td></tr><tr><td>🧀 Käse</td><td>4 €</td></tr><tr><td>🥚 6 Eier</td><td>3 €</td></tr><tr><td>🍯 Honig</td><td>5 €</td></tr></table>`;
const U = {
  ct: c => `${K(c)} € = [${c}] ct`, ek: c => `${Math.floor(c / 100)} € ${c % 100} ct = [${K(c)}] €`, ke: c => `${K(c)} € = [${Math.floor(c / 100)}] € [${c % 100}] ct`,
  hm: n => `${n} min = ${n % 60 ? `[${Math.floor(n / 60)}] h [${n % 60}] min` : `[${n / 60}] h`}`, mh: n => `${Math.floor(n / 60) ? Math.floor(n / 60) + " h" : ""}${n % 60 ? " " + n % 60 + " min" : ""} = [${n}] min`.trim(),
  s: m => `${m} min = [${60 * m}] s`, mm: c => `${c} cm = [${10 * c}] mm`, mc: m => `${m} m = [${100 * m}] cm`, mk: c => `${Math.floor(c / 100)} m ${c % 100} cm = [${K(c)}] m`, cmm: c => `${c} cm = [${Math.floor(c / 100)}] m [${c % 100}] cm`,
  km: k => `${k} km = [${1000 * k}] m`, kg: k => `${k} kg = [${1000 * k}] g`, gk: g => `${g} g = [${g / 1000}] kg`, kgg: g => `${Math.floor(g / 1000)} kg ${g % 1000} g = [${g}] g`, erg: g => `${g} g + [${1000 - g}] g = 1 kg`,
};
const MIX = l => l.map(([t, v]) => ({ e: [U[t](v)] }));
const TXT = s => `<div class="sbox">${s}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Das Schild lesen",
   tip: { l: ["Lies das Schild genau."], eq: SCHILD },
   tasks: [
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: SCHILD, e: ["Wann öffnet der Hof? um [10] Uhr", "Wann schließt der Hof? um [17] Uhr", "Was kostet der Eintritt für ein Kind? [4] €", "Wie lange dauert das Ponyreiten? [15] min"], small: true }] },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["ct", 875], ["hm", 120], ["mm", 9], ["mh", 60], ["mc", 5], ["kgg", 2200]]) },
    { lv: 2, txt: "", cols: 3, items: MIX([["mm", 7], ["kgg", 2500], ["ct", 120], ["gk", 3000], ["ek", 740], ["mh", 180]]) },
   ], more: "umw" },
 /* S. 3 */
 { t: "Rechnen mit Geld",
   tip: { l: ["Rechne mit den Preisen."], eq: SCHILD },
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Zwei Kinder gehen auf den Bauernhof. Wie viel kostet der Eintritt?", "2 · 4 € = [8] €", "Der Eintritt kostet [8] €."), RA("Mama und Lea gehen auf den Hof. Wie viel bezahlen sie?", "7 € + 4 € = [11] €", "Sie bezahlen [11] €.")] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["ct", 230], ["hm", 90], ["mm", 4], ["mk", 840], ["kgg", 3500], ["ek", 590]]) },
   ], more: "umw" },
 /* S. 4 */
 { t: "Rechnen mit Zeit",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Die Traktorfahrt beginnt um 11 Uhr. Sie dauert 30 min. Wann endet sie?", "11 Uhr + 30 min = [11].[30] Uhr", "Sie endet um [11].[30] Uhr."), RA("Ben reitet zweimal 15 min auf dem Pony. Wie lange reitet er?", "15 min + 15 min = [30] min", "Er reitet [30] Minuten."), RA("Der Hof ist von 10 Uhr bis 17 Uhr geöffnet. Wie viele Stunden sind das?", "10 Uhr bis 17 Uhr = [7] h", "Der Hof ist [7] Stunden geöffnet.")] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["ke", 720], ["mh", 150], ["km", 3], ["s", 2], ["cmm", 780], ["gk", 5000]]) },
   ], more: "umw" },
 /* S. 5 */
 { t: "Längen und Gewichte",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Der Weg zur Weide ist 300 m lang. Die Kinder gehen hin und zurück. Wie weit gehen sie?", "300 m + 300 m = [600] m", "Sie gehen [600] m."), RA("Ein Sack Futter wiegt 5 kg. Der Bauer braucht 2 kg. Wie viel bleibt im Sack?", "5 kg − 2 kg = [3] kg", "Im Sack bleiben [3] kg."), RA("Ein Ei wiegt etwa 60 g. Wie viel wiegen 5 Eier?", "5 · 60 g = [300] g", "5 Eier wiegen [300] g.")] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["ek", 475], ["mh", 90], ["mc", 5], ["s", 1], ["cmm", 810], ["kgg", 2500]]) },
   ], more: "umw" },
 /* S. 6 */
 { t: "Im Hofladen",
   tip: { l: ["Im Hofladen kann man einkaufen."], eq: LADEN },
   tasks: [
    { lv: 1, txt: "Was kostet das?", cols: 2, items: [["Saft und Käse", 6], ["Eier und Honig", 8], ["2 Säfte", 4], ["2 Käse", 8]].map(([t, n]) => ({ e: [`${t}: [${n}] €`], small: true })) },
    { lv: 2, txt: "Papa kauft Honig und Eier. Er bezahlt mit 10 €.", cols: 1, items: [{ e: ["Frage: Wie viel Geld bekommt Papa zurück?", "Lösung: [5] € + [3] € = [8] €", "[10] € − [8] € = [2] €", "Antwort: Papa bekommt [2] € zurück."], small: true, gorder: [[1, ["Was kostet der Honig?", "Was kosten die Eier?", "Zusammen?"]], [2, ["Womit bezahlt er?", "Was kostet alles?", "Was bekommt er zurück?"]], [3, "Schreibe die Antwort."]], lab: "Hofladen Rückgeld" }] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["ke", 170], ["mh", 240], ["mm", 4], ["s", 3], ["mc", 1], ["gk", 4000]]) },
   ], more: "umw" },
 /* S. 7 */
 { t: "Fragen finden",
   tasks: [
    { lv: 1, txt: "Welche Frage passt? Tippe an. Rechne dann.", cols: 1, items: [{ html: TXT("Tom hat 10 €. Er bezahlt 4 € Eintritt und reitet Pony für 3 €."), choice: { q: "", opts: ["Wie viel Geld hat Tom noch?", "Wie alt ist das Pony?"], ok: 0 }, e: ["R: 10 € − 4 € − 3 € = [3] €", "A: Tom hat noch [3] €."], small: true }] },
    { lv: 3, txt: "Stelle deinem Partnerkind eine eigene Frage zum Bauernhof. Rechnet gemeinsam.", cols: 1, items: [{ choice: { q: "", opts: ["geschafft ✔"], ok: 0 } }] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["ek", 670], ["mh", 240], ["mc", 3], ["km", 2], ["erg", 800], ["ct", 340]]) },
   ], more: "umw" },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Drei Kinder fahren Traktor. Eine Fahrt kostet 2 €. Wie viel bezahlen sie?", "3 · 2 € = [6] €", "Sie bezahlen [6] €."), RA("Die Klasse kommt um 10 Uhr an und fährt um 14 Uhr zurück. Wie lange bleibt sie?", "10 Uhr bis 14 Uhr = [4] h", "Sie bleibt [4] Stunden.")] },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["kg", 1], ["mc", 1], ["mh", 60]]) },
    { lv: 1, txt: "", cols: 1, items: [RA("Ein Korb Äpfel wiegt 4 kg. Oma nimmt 1 kg heraus. Wie schwer ist der Korb jetzt?", "4 kg − 1 kg = [3] kg", "Der Korb wiegt [3] kg."), RA("Mia kauft Käse für 4 € und Saft für 2 €. Sie bezahlt mit 10 €. Wie viel bekommt sie zurück?", "4 € + 2 € = [6] €; 10 € − 6 € = [4] €", "Mia bekommt [4] € zurück.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese Angaben auf Schildern.", "Ich rechne mit Geld und Zeit.", "Ich rechne mit Längen und Gewichten."] },
   ] },
];

const MORE = {
  umw: { cols: 3, n: 3, gen: () => { const t = pick(Object.keys(U)); const v = { ct: rnd(1, 9) * 100 + rnd(1, 9) * 10, ek: rnd(1, 9) * 100 + rnd(1, 9) * 10, ke: rnd(1, 9) * 100 + rnd(1, 9) * 10, hm: 30 * rnd(2, 8), mh: 30 * rnd(2, 8), s: rnd(1, 5), mm: rnd(1, 9), mc: rnd(1, 9), mk: rnd(1, 9) * 100 + rnd(1, 9) * 10, cmm: rnd(1, 9) * 100 + rnd(1, 9) * 10, km: rnd(1, 9), kg: rnd(1, 9), gk: 1000 * rnd(1, 9), kgg: 1000 * rnd(1, 5) + 100 * rnd(1, 9), erg: 100 * rnd(1, 9) }[t]; return { e: [U[t](v)] }; } },
};
