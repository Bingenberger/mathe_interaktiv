/* Klasse 1 · Heft 42 F · Jahr, Woche und Tag (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft42F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   ORD(Wörter, vorgegeben) Reihenfolge antippen · NACH Nachfolger wählen · GM gestern/morgen · JZ Jahreszeit · MA morgens/abends */
const HEFT = {
  id: "k1heft42f", nr: "42 F", klasse: 1, version: 1,
  title: "Jahr, Woche und Tag",
  sub: "Monate, Jahreszeiten, Wochentage, Stundenplan, Tagesablauf · in kleinen Schritten",
  tool: ["uhr"],
  hint: "Tipp: Sprich die Wochentage und Monate laut der Reihe nach. Nach Sonntag kommt wieder Montag, nach Dezember wieder Januar.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die die Reihenfolge der Wochentage und Monate noch nicht sicher kennen. Eine Wochentagskette und ein Jahreskreis im Klassenzimmer helfen. Die Hilfen werden von Aufgabe zu Aufgabe weniger."],
    ["Aufbau", "Wochentage ordnen (erst mit vielen, dann mit wenigen Vorgaben) → Nachfolger → gestern, heute, morgen → Wochenende → Monate ordnen → Nachfolger im Jahreskreis → Jahreszeiten → Stundenplan lesen → Tagesablauf."],
    ["Typische Hürden", "Nach Sonntag wird nicht wieder Montag gesagt: die Woche als Kreis zeigen. · Gestern und morgen werden verwechselt: jeden Tag im Morgenkreis üben. · Im Stundenplan wird die falsche Zeile gelesen: Zeile und Spalte mit zwei Fingern suchen."],
    ["Interaktive Umsetzung", "Wörter der Reihe nach antippen; ein Wort im Platz antippen nimmt es zurück. Bei Fragen die passende Antwort antippen. Anzahlen eintippen."],
  ],
};
const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const WOCHE = (g, mix) => ({ ord: ORD(TAGE, g, mix), lab: "Wochentage ordnen" });
const opt3 = (L, ok) => { const i = L.indexOf(ok), o = [L[(i + L.length - 1) % L.length], ok, L[(i + 1) % L.length]]; return o.sort((a, b) => L.indexOf(a) - L.indexOf(b)); };
const NACH = (L, w) => { const ok = L[(L.indexOf(w) + 1) % L.length], o = opt3(L, ok); return { choice: { q: `Nach ${w} kommt …`, opts: o, ok: o.indexOf(ok) }, lab: `nach ${w}` }; };
const GM = (heute, was) => { const i = TAGE.indexOf(heute), ok = TAGE[(i + (was === "g" ? 6 : 1)) % 7], o = [TAGE[(i + 6) % 7], TAGE[(i + 1) % 7], TAGE[(i + 3) % 7]].sort((a, b) => TAGE.indexOf(a) - TAGE.indexOf(b));
  return { html: `<div class="k1txt">Heute ist <b>${heute}</b>.</div>`, choice: { q: was === "g" ? "Gestern war …" : "Morgen ist …", opts: o, ok: o.indexOf(ok) }, lab: `${heute} ${was === "g" ? "gestern" : "morgen"}` }; };
const JZN = ["Frühling", "Sommer", "Herbst", "Winter"];
const JZ = (satz, k) => ({ choice: { q: satz, opts: JZN, ok: k }, lab: satz });
const FEHLT = (k) => { const M = [[2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 0, 1]][k], miss = M[1];
  const opts = [MON[(miss + 11) % 12 === M[0] ? (miss + 2) % 12 : (miss + 11) % 12], MON[miss], MON[(miss + 3) % 12]].sort((a, b) => MON.indexOf(a) - MON.indexOf(b));
  return { html: `<div class="k1txt"><b>${JZN[k]}:</b> ${MON[M[0]]}, ?, ${MON[M[2]]}</div>`, choice: { q: "", opts, ok: opts.indexOf(MON[miss]) }, lab: `${JZN[k]} fehlt` }; };
const MA = (satz, k) => ({ choice: { q: satz, opts: ["morgens", "abends"], ok: k }, lab: satz });
const SP = [["Deutsch", "Mathe", "Sport", "Sachu."], ["Mathe", "Deutsch", "Kunst", "Kunst"], ["Deutsch", "Mathe", "Musik", "Sachu."], ["Sport", "Deutsch", "Mathe", "Sachu."], ["Mathe", "Deutsch", "Musik", "Sport"]];
const PLAN = `<table class="k1plan"><tr><th></th>${["Mo", "Di", "Mi", "Do", "Fr"].map(d => `<th>${d}</th>`).join("")}</tr>${[0, 1, 2, 3].map(r => `<tr><th>${r + 1}.</th>${SP.map(d => `<td>${d[r]}</td>`).join("")}</tr>`).join("")}</table>`;
const FACH = ["Deutsch", "Mathe", "Sport", "Kunst", "Musik", "Sachu."];
const LIES = (tag, std) => { const ok = SP[tag][std - 1], o = FACH.filter(f => f !== ok).slice(0, 2).concat(ok).sort((a, b) => FACH.indexOf(a) - FACH.indexOf(b));
  return { choice: { q: `Am ${TAGE[tag]} in der ${std}. Stunde:`, opts: o, ok: o.indexOf(ok) }, lab: `${TAGE[tag]} ${std}. Stunde` }; };

const PAGES = [
 /* S. 2 */
 { t: "Zeit – Wochen und Tage", foot: "Hilfen werden weniger. Wochentage laut sprechen.",
   tip: { l: ["Die Woche hat 7 Tage.", "Montag ist der erste Tag."] },
   tasks: [
    { lv: 1, txt: "Ordne die Wochentage: Tippe sie der Reihe nach an.", cols: 1, items: [WOCHE(4, 1)] },
    { lv: 1, txt: "Ordne die Wochentage.", cols: 1, items: [WOCHE(2, 2)] },
    { lv: 1, txt: "Ordne die Wochentage.", cols: 1, items: [WOCHE(1, 3)] },
    { lv: 1, txt: "Welcher Tag kommt danach? Tippe an.", cols: 3, items: [NACH(TAGE, "Montag"), NACH(TAGE, "Mittwoch"), NACH(TAGE, "Freitag")] },
   ], more: "tag" },
 /* S. 3 */
 { t: "Zeit – Wochen und Tage", foot: "Mit der Wochentagskette arbeiten. Wochenende: Samstag und Sonntag.",
   tip: { l: ["gestern – heute – morgen"] },
   tasks: [
    { lv: 1, txt: "Gestern und morgen: Tippe an.", cols: 2, items: [GM("Dienstag", "g"), GM("Dienstag", "m"), GM("Freitag", "g"), GM("Freitag", "m"), GM("Montag", "g"), GM("Sonntag", "m")] },
    { lv: 1, txt: "Welche Tage sind Wochenende? Tippe die zwei Tage an.", cols: 1, items: [{ bw: BW(TAGE.map(t => ({ txt: t })), [5, 6]), lab: "Wochenende" }] },
   ], more: "gm" },
 /* S. 4 */
 { t: "Zeit – Das Jahr", foot: "Monate lesen. Der Jahreskreis hilft; nach Dezember kommt Januar.",
   tip: { l: ["Ein Jahr hat 12 Monate."] },
   tasks: [
    { lv: 1, txt: "Ordne die Monate: Tippe sie der Reihe nach an.", cols: 1, items: [{ ord: ORD(MON, 6, 2), lab: "Monate ordnen" }] },
    { lv: 1, txt: "Welcher Monat kommt danach?", cols: 3, items: [NACH(MON, "Januar"), NACH(MON, "Mai"), NACH(MON, "August"), NACH(MON, "Oktober"), NACH(MON, "Dezember")] },
   ], more: "mon" },
 /* S. 5 */
 { t: "Zeit – Das Jahr", foot: "Jahreszeiten im Jahreskreis zeigen. Typische Merkmale.",
   tip: { l: ["Frühling, Sommer, Herbst, Winter:", "Jede Jahreszeit hat 3 Monate."] },
   tasks: [
    { lv: 1, txt: "Welcher Monat fehlt? Tippe an.", cols: 2, items: [FEHLT(0), FEHLT(1), FEHLT(2), FEHLT(3)] },
    { lv: 1, txt: "Welche Jahreszeit ist das?", cols: 1, items: [JZ("Es schneit.", 3), JZ("Es ist heiß. Wir gehen schwimmen.", 1), JZ("Die Blätter fallen.", 2), JZ("Die Blumen blühen.", 0), JZ("Wir bauen einen Schneemann.", 3), JZ("Wir sammeln Kastanien.", 2), JZ("Wir essen Eis im Freibad.", 1)] },
   ], more: "jz" },
 /* S. 6 */
 { t: "Zeit – Stundenplan", foot: "Zeile und Spalte mit dem Finger suchen. Musik: Mittwoch und Freitag.",
   tasks: [
    { lv: 1, txt: "Das ist der Stundenplan von Lea. Lies im Stundenplan.", cols: 1, items: [{ html: PLAN, lab: "Stundenplan" }] },
    { lv: 1, txt: "Lies im Stundenplan. Tippe an.", cols: 1, items: [LIES(0, 1), LIES(2, 2), LIES(3, 1)] },
    { lv: 2, txt: "Wie oft hat Lea Musik?", cols: 1, items: [{ e: ["Lea hat [2]-mal Musik."], lab: "Musik" }] },
   ] },
 /* S. 7 */
 { t: "Zeit – Tagesablauf", foot: "Tageszeiten. Reihenfolge 1 bis 4.",
   tip: { l: ["Am Morgen stehe ich auf.", "Am Abend gehe ich schlafen."] },
   tasks: [
    { lv: 1, txt: "Morgens oder abends? Tippe an.", cols: 1, items: [MA("Ich stehe auf.", 0), MA("Ich gehe ins Bett.", 1), MA("Ich frühstücke.", 0), MA("Ich ziehe den Schlafanzug an.", 1), MA("Ich gehe zur Schule.", 0), MA("Ich esse Abendbrot.", 1)] },
    { lv: 1, txt: "Was kommt zuerst? Tippe der Reihe nach an.", cols: 1, items: [{ ord: ORD(["aufstehen", "Schule", "Mittagessen", "schlafen"], 0, 2), lab: "Tagesablauf" }] },
   ] },
 /* S. 8 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Ordne die Wochentage.", cols: 1, items: [WOCHE(1, 4)] },
    { lv: 1, txt: "Welcher Monat kommt danach?", cols: 2, items: [NACH(MON, "Februar"), NACH(MON, "Juni")] },
    { lv: 1, txt: "Welche Jahreszeit ist das?", cols: 1, items: [JZ("Es schneit.", 3), JZ("Die Blumen blühen.", 0)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kenne die Wochentage.", "Ich kenne die Monate.", "Ich kenne die Jahreszeiten."] },
   ] },
];
const SAETZE = [["Es schneit.", 3], ["Es ist heiß.", 1], ["Die Blätter fallen.", 2], ["Die Blumen blühen.", 0], ["Wir fahren Schlitten.", 3], ["Wir gehen ins Freibad.", 1], ["Wir lassen Drachen steigen.", 2], ["Die Vögel bauen Nester.", 0]];
const MORE = {
  tag: { cols: 3, n: 3, gen: () => NACH(TAGE, TAGE[rnd(0, 6)]) },
  gm: { cols: 2, n: 2, gen: () => GM(TAGE[rnd(0, 6)], rnd(0, 1) ? "g" : "m") },
  mon: { cols: 3, n: 3, gen: () => NACH(MON, MON[rnd(0, 11)]) },
  jz: { cols: 1, n: 2, gen: () => { const [s, k] = SAETZE[rnd(0, SAETZE.length - 1)]; return JZ(s, k); } },
};
