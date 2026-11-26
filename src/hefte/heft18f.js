/* Heft 18 F · Malaufgaben in Bildern (Förderheft, lila Eule)
   Quelle: Mathe2_Heft18F_Malaufgaben_in_Bildern.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   GRP/GRPL("kette", …) = Perlenketten · ARR(Reihen, je) / ARRL = Punktefeld lesen / malen */
const HEFT = {
  id: "heft18f", nr: "18 F", version: 1,
  title: "Malaufgaben in Bildern",
  sub: "Wie oft? Wie viele? Ketten, Bilder und Punktefelder · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Erst: Wie oft? Dann: Wie viele?",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Fragen „Wie oft? Wie viele?“ an Bildern → lose Gruppen → Perlenketten lesen und legen → Punktefelder lesen (Reihen zählen) → Punktefelder malen → eigene Bilder zu Sätzen. Die Zahlen bleiben bei höchstens 4 Gruppen mit höchstens 5 Dingen (Ausnahme: Zehnerkette)."],
    ["Typische Hürden", "Im Punktefeld werden Spalten statt Reihen gezählt: Reihen mit Lineal oder Abdeckblatt einzeln zeigen. · Beim Zeichnen stimmen die Anzahlen pro Kette nicht: Perlen mit dem Finger antippen und mitsprechen. · Das Ergebnis wird durch Einzelzählen bestimmt: erlaubt, später zum Weiterzählen in Schritten anregen."],
    ["Interaktive Umsetzung", "Perlen und Bilder „malen“: mit ＋ und − je Kette bzw. Behälter. Punktefeld malen: Punkte antippen; bewertet wird, ob genau die verlangten Reihen mit je gleich vielen Punkten angemalt sind."],
  ],
};
const APF = "🍎", KEK = "🍪", STE = "⭐", BLU = "🌸", BAL = "⚽", EIE = "🥚", KAE = "🐞", BLA = "🍃", PERLE = "●";
const MALZ = (n, k) => `[${n}] · [${k}] = [${n * k}]`;
const OFT = (c, it, n, k, ex) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [`Wie oft? [${n}]   Wie viele? [${k}]`, MALZ(n, k)], ex, lab: `${n} mal ${k}` });
const BILD = (c, it, n, k, ex) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [MALZ(n, k)], ex, lab: `Bild ${n} · ${k}` });
const KET = (n, k, ex) => ({ grp: GRP("kette", PERLE, Array(n).fill(k)), e: [`[${n}] Ketten mit je [${k}] Perlen`, MALZ(n, k)], ex, lab: `${n} Ketten mit je ${k}` });
const KETL = (n, k) => ({ html: `<span style="font-size:18px">${n} Ketten mit je ${k} Perlen</span>`, grp: GRPL("kette", PERLE, Array(n).fill(k)), e: [`${n} · ${k} = [${n * k}]`], lab: `${n} Ketten mit je ${k}` });
const PF2 = (r, c, ex) => ({ arr: ARR(r, c), e: [`[${r}] Reihen mit je [${c}] Punkten`, MALZ(r, c)], ex, lab: `Punktefeld ${r} · ${c}` });
const PFL = (r, c, txt = true) => ({ e: [`${r} · ${c} = [${r * c}]`], html: txt ? `<span style="font-size:16px">${r} Reihen mit je ${c} Punkten</span>` : "", arr: ARRL(r, c), lab: `Punktefeld malen ${r} · ${c}` });
const MB = (c, it, n, k, txt) => ({ html: `<span style="font-size:18px">${txt}</span>`, grp: GRPL(c, it, Array(n).fill(k)), e: [`${n} · ${k} = [${n * k}]`], lab: txt });

const PAGES = [
 /* S. 2 */
 { t: "Wie oft? Wie viele?",
   tip: { l: ["Wie oft?", "3 Teller."], vis: { grp: GRP("teller", KEK, [2, 2, 2]) }, eq: "3 · 2 = 6", r: ["Wie viele auf jedem Teller?", "2 Kekse."] },
   tasks: [
    { lv: 1, txt: "Erst: Wie oft? Dann: Wie viele? Schreibe die Malaufgabe.", cols: 2, items: [OFT("teller", KEK, 3, 2, true), OFT("tuete", APF, 2, 4), OFT("glas", STE, 4, 2), OFT("schachtel", EIE, 2, 5)] },
    { lv: 1, txt: "Wie oft? Wie viele?", cols: 2, items: [{ grp: GRP("glas", BLU, [3, 3, 3]), e: ["[3] Gläser mit je [3] Blumen."] }, { grp: GRP("tuete", BAL, [2, 2]), e: ["[2] Tüten mit je [2] Bällen."] }] },
   ], more: "bild" },
 /* S. 3 */
 { t: "Malaufgaben in Bildern",
   tasks: [
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 2, items: [BILD("frei", BLU, 2, 3, true), BILD("frei", APF, 3, 3), BILD("frei", KAE, 2, 2), BILD("frei", STE, 4, 2), BILD("frei", KEK, 3, 5), BILD("frei", BAL, 2, 10)] },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 2, items: [BILD("frei", KEK, 3, 2), BILD("frei", KAE, 2, 4)] },
   ], more: "bild" },
 /* S. 4 */
 { t: "Perlenketten",
   tip: { l: ["2 Ketten.", "An jeder Kette 5 Perlen."], vis: { grp: GRP("kette", PERLE, [5, 5]) }, eq: "2 · 5 = 10" },
   tasks: [
    { lv: 1, txt: "Wie viele Ketten? Wie viele Perlen an jeder Kette?", cols: 2, items: [KET(2, 5, true), KET(3, 2), KET(2, 4), KET(4, 3), KET(3, 5), KET(2, 10)] },
   ], more: "kette" },
 /* S. 5 */
 { t: "Perlenketten zeichnen", foot: "Mit echten Perlen und Schnüren legen.",
   tasks: [
    { lv: 1, txt: "Lege die Perlen mit ＋. Rechne.", cols: 2, items: [[2, 3], [2, 4], [3, 2], [2, 5], [4, 2], [3, 3]].map(([n, k]) => KETL(n, k)) },
    { lv: 1, txt: "Lege die Perlen. Rechne.", cols: 2, items: [KETL(2, 2), KETL(3, 4)] },
   ], more: "ketteL" },
 /* S. 6 */
 { t: "Punktefelder lesen", foot: "Mit einem Blatt alle Reihen bis auf eine abdecken.",
   tip: { l: ["Ich zähle die Reihen.", "2 Reihen."], vis: { arr: ARR(2, 3) }, eq: "2 · 3 = 6", r: ["In jeder Reihe 3 Punkte."] },
   tasks: [
    { lv: 1, txt: "Wie viele Reihen? Wie viele in jeder Reihe?", cols: 2, items: [PF2(2, 3, true), PF2(3, 2), PF2(2, 5), PF2(4, 2), PF2(3, 3), PF2(2, 4)] },
   ], more: "pf" },
 /* S. 7 */
 { t: "Punktefelder malen",
   tasks: [
    { lv: 1, txt: "Male ins Punktefeld: Tippe die Punkte an. Rechne.", cols: 2, items: [PFL(2, 3), PFL(3, 2), PFL(2, 5), PFL(4, 2)] },
    { lv: 2, txt: "Male das Punktefeld. Rechne.", cols: 2, items: [PFL(3, 4, false), PFL(2, 6, false)] },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 3, items: [[5, 2], [2, 7], [4, 4]].map(([r, c]) => ({ arr: ARR(r, c), e: [MALZ(r, c)], lab: `Punktefeld ${r} · ${c}` })) },
   ], more: "pfL" },
 /* S. 8 */
 { t: "Eigene Malbilder",
   tasks: [
    { lv: 1, txt: "Lege ein Bild. Rechne.", cols: 2, items: [MB("teller", APF, 2, 4, "2 Teller mit je 4 Äpfeln"), MB("tuete", KEK, 3, 2, "3 Tüten mit je 2 Keksen"), MB("frei", BLA, 4, 5, "4 Blumen mit je 5 Blättern"), MB("glas", STE, 2, 3, "2 Gläser mit je 3 Sternen")] },
    { lv: 2, txt: "Lege ein Bild. Rechne.", cols: 2, items: [MB("glas", BLU, 3, 2, "3 Gläser mit je 2 Blumen"), MB("teller", KEK, 2, 5, "2 Teller mit je 5 Keksen")] },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 3, items: [[2, 3], [3, 3], [2, 5]].map(([r, c]) => ({ arr: ARR(r, c), e: [MALZ(r, c)], lab: `Punktefeld ${r} · ${c}` })) },
   ], more: "eigen" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [BILD("teller", APF, 2, 4), { grp: GRP("kette", PERLE, [2, 2, 2]), e: [MALZ(3, 2)], lab: "Ketten 3 · 2" }, { arr: ARR(2, 5), e: [MALZ(2, 5)], lab: "Punktefeld 2 · 5" }] },
    { lv: 1, txt: "Male ins Punktefeld. Rechne.", cols: 1, items: [PFL(3, 2, false)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[2, 3], [3, 2], [4, 2]].map(([a, b]) => ({ e: [`${a} · ${b} = [${a * b}]`] })) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[2, 5], [4, 2]].map(([a, b]) => ({ e: [`${a} · ${b} = [${a * b}]`] })) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich frage: Wie oft? Wie viele?", "Ich schreibe Malaufgaben zu Ketten und Bildern.", "Ich lese und male Punktefelder."] },
   ] },
];

const BEH = ["teller", "tuete", "glas", "frei"], DINGE = [APF, KEK, STE, BLU, BAL];
const MORE = {
  bild: { cols: 2, n: 4, gen: () => BILD(pick(BEH), pick(DINGE), rnd(2, 4), rnd(2, 5)) },
  kette: { cols: 2, n: 4, gen: () => KET(rnd(2, 4), rnd(2, 5)) },
  ketteL: { cols: 2, n: 2, gen: () => KETL(rnd(2, 4), rnd(2, 5)) },
  pf: { cols: 2, n: 4, gen: () => PF2(rnd(2, 5), rnd(2, 5)) },
  pfL: { cols: 2, n: 2, gen: () => PFL(rnd(2, 5), rnd(2, 6)) },
  eigen: { cols: 2, n: 2, gen: () => { const n = rnd(2, 4), k = rnd(2, 5); return MB("teller", pick(DINGE), n, k, `${n} Teller mit je ${k}`); } },
};
