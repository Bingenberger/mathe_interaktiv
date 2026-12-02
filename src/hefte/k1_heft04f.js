/* Klasse 1 · Heft 4 F · Zahlen bis 10 darstellen (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft04F_Zahlen_bis_10_darstellen.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   Zehnerstreifen mit Fünfermarke: FADD(da, dazu, 1) dazumalen · FSTR(da, weg, 1) wegstreichen · FS(n, 1) zeigen */
const HEFT = {
  id: "k1heft04f", nr: "4 F", klasse: 1, version: 1,
  title: "Zahlen bis 10 darstellen",
  sub: "Ergänzen, Wegstreichen, Fingerbilder, Rechenstreifen · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Die 5 hilft! Eine volle Fünferreihe ist eine ganze Hand.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Anzahlen bis 10 noch einzeln abzählen. Es baut die Kraft der Fünf auf: Fünferreihe, volle Hand, Fünfermarke am Rechenstreifen. Jede Seite hat einen neuen Gedanken."],
    ["Aufbau", "Ergänzen bis 5 und bis 10 (dazumalen) → Wegstreichen bis 5 und bis 10 → Fingerbilder bis 5 und bis 10 → Rechenstreifen ablesen und malen → eine Zahl in verschiedenen Bildern (Würfel, Finger, Streifen, Eierkarton)."],
    ["Typische Hürden", "Beim Dazumalen wird die Zielzahl überschritten: weiterzählen ab der vorhandenen Anzahl, nicht neu ab 1. · Beim Wegstreichen werden die falschen Plättchen gestrichen: von hinten wegstreichen und rückwärts zählen. · Fingerbilder werden einzeln gezählt: volle Hand = 5 betonen."],
    ["Interaktive Umsetzung", "Dazumalen: leere Felder im Streifen antippen. Wegstreichen: Plättchen antippen (von hinten). Fingerbilder und Streifen: Zahl eintippen. „Kreuze an“: das passende Bild antippen."],
  ],
};
const MP = n => ({ html: `<div class="k1num">${n}</div>`, f: FADD(0, n, 1), lab: `${n} Plättchen malen` });
const DAZU = (soll, da) => ({ html: `<div class="k1num">${soll}</div>`, f: FADD(da, soll - da, 1), lab: `Bis ${soll} dazumalen` });
const WSTR = (n, bleib) => ({ f: FSTR(n, n - bleib, 1), lab: `${n} – bis ${bleib} übrig` });
const FI = n => ({ html: HANDS(n, 44), e: [`[${n}]`], lab: `Fingerbild ${n}` });
const STR10 = n => ({ f: FS(n, 1), e: [`[${n}]`], lab: `Rechenstreifen ${n}` });
const STRH = n => `<span class="rsth" role="img" aria-label="Rechenstreifen ${n}">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span>`;
const EIH = n => `<span class="eik sm" role="img" aria-label="Eierkarton mit ${n} Eiern">${Array.from({ length: 10 }, (_, i) => `<span class="eic ${i < n ? "g" : "_"}"><i></i></span>`).join("")}</span>`;
const DIEH = n => n > 6 ? DIE(5, { size: 44 }) + " " + DIE(n - 5, { size: 44 }) : DIE(n, { size: 50 });
const PASST = (n, opts, ok) => ({ html: `<div class="k1num">${n}</div>`, bw: BW(opts.map(x => ({ html: x })), ok), lab: `Was passt zur ${n}?` });

const PAGES = [
 /* S. 2 */
 { t: "Ergänzen bis 5", foot: "Bis zur Zahl oben weiterzählen und dabei malen.",
   tip: { l: ["Es sollen 5 sein.", "3 sind schon da.", "Ich male 2 dazu."], vis: { f: FS(5, 1) } },
   tasks: [
    { lv: 1, mat: "zf", txt: "Male dazu, bis es so viele sind.", cols: 3, items: [[3, 2], [4, 3], [5, 4], [4, 1], [5, 2], [5, 3]].map(([s, d]) => DAZU(s, d)) },
    { lv: 1, txt: "Male dazu, bis es so viele sind.", cols: 3, items: [[3, 2], [3, 1], [4, 1]].map(([s, d]) => DAZU(s, d)) },
   ], more: "dazu5" },
 /* S. 3 */
 { t: "Ergänzen bis 10", foot: "Die volle Fünferreihe ist schon da. Dazugemalte Plättchen zählen.",
   tasks: [
    { lv: 1, txt: "Male dazu, bis es so viele sind.", cols: 3, items: [[6, 5], [7, 5], [8, 5], [9, 6], [10, 5], [10, 7]].map(([s, d]) => DAZU(s, d)) },
    { lv: 1, txt: "Wie viele fehlen?", cols: 2, items: [{ html: PLR(4), e: ["4 und [1] sind 5"] }, { html: PLR(5), e: ["5 und [2] sind 7"] }] },
    { lv: 1, txt: "Male dazu, bis es so viele sind.", cols: 3, items: [[6, 5], [6, 1], [7, 2]].map(([s, d]) => DAZU(s, d)) },
   ], more: "dazu10" },
 /* S. 4 */
 { t: "Wegstreichen bis 5", foot: "Von hinten wegstreichen und dabei rückwärts zählen.",
   tip: { l: ["Immer 2!", "Ich streiche weg,", "bis 2 übrig sind."], vis: { f: { rows: 1, s: "ggxxx", mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Streiche weg. Es bleiben immer 2.", cols: 3, items: [3, 4, 5, 3, 5, 4].map(n => WSTR(n, 2)) },
    { lv: 1, txt: "Streiche weg. Es bleiben immer 2.", cols: 3, items: [4, 3, 5].map(n => WSTR(n, 2)) },
    { lv: 1, txt: "Streiche weg. Es bleiben immer 2.", cols: 3, items: [5, 4, 4].map(n => WSTR(n, 2)) },
   ], more: "weg" },
 /* S. 5 */
 { t: "Wegstreichen bis 10", foot: "Die zweite Reihe wegstreichen: Es bleibt die volle Fünferreihe. Übrige Plättchen zählen.",
   tasks: [
    { lv: 1, txt: "Streiche weg. Es bleiben immer 5.", cols: 3, items: [6, 7, 8, 9, 10, 7].map(n => WSTR(n, 5)) },
    { lv: 1, txt: "Wie viele bleiben?", cols: 2, items: [{ f: { rows: 1, s: "gggggx", mode: "show" }, e: ["6 ohne 1 sind [5]"] }, { f: { rows: 1, s: "gggggxxx", mode: "show" }, e: ["8 ohne 3 sind [5]"] }] },
    { lv: 1, txt: "Streiche weg. Es bleiben immer 6.", cols: 3, items: [9, 10, 8].map(n => WSTR(n, 6)) },
    { lv: 1, txt: "Streiche weg. Es bleiben immer 3.", cols: 3, items: [7, 8, 9].map(n => WSTR(n, 3)) },
   ], more: "weg" },
 /* S. 6 */
 { t: "Fingerbilder bis 5", foot: "Mit den eigenen Fingern nachzeigen.",
   tip: { l: ["Ich zeige 3 so:"], vis: { html: HANDS(3, 60) } },
   tasks: [
    { lv: 1, txt: "Wie viele Finger? Schreibe.", cols: 4, items: [1, 2, 3, 4, 5, 2, 4, 3].map(FI) },
    { lv: 1, txt: "Wie viele Finger? Schreibe.", cols: 4, items: [1, 4, 5, 2].map(FI) },
    { lv: 1, txt: "Wie viele Finger? Schreibe.", cols: 4, items: [4, 2, 3, 5].map(FI) },
   ], more: "fi5" },
 /* S. 7 */
 { t: "Fingerbilder bis 10", foot: "Volle Hand = 5, dann weiterzählen. Nur zwei Bilder zur Auswahl.",
   tasks: [
    { lv: 1, txt: "Wie viele Finger? Schreibe.", cols: 3, items: [6, 7, 5, 8, 10, 9].map(FI) },
    { lv: 1, txt: "Tippe das passende Fingerbild an.", cols: 1, items: [PASST(6, [HANDS(6, 40), HANDS(7, 40)], 0), PASST(8, [HANDS(7, 40), HANDS(8, 40)], 1)] },
    { lv: 1, txt: "Wie viele Finger? Schreibe.", cols: 4, items: [2, 1, 6, 8].map(FI) },
   ], more: "fi10" },
 /* S. 8 */
 { t: "Rechenstreifen", foot: "Die Fünfermarke zeigt die 5.",
   tip: { l: ["Am Rechenstreifen", "sehe ich die 5."], vis: { f: FS(5, 1) } },
   tasks: [
    { lv: 1, txt: "Wie viele Plättchen? Schreibe.", cols: 2, items: [2, 5, 4, 6, 3, 7, 8].map(STR10) },
    { lv: 1, txt: "Wie viele Plättchen? Schreibe.", cols: 2, items: [2, 4].map(STR10) },
    { lv: 1, txt: "Wie viele Plättchen? Schreibe.", cols: 2, items: [5, 4].map(STR10) },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [4, 8].map(MP) },
   ], more: "str" },
 /* S. 9 */
 { t: "Rechenstreifen", foot: "Von links malen. Erst die 5, dann der Rest.",
   tasks: [
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [3, 5, 6, 4, 9].map(MP) },
    { lv: 1, txt: "Die 5 hilft.", cols: 2, items: [{ f: FS(6, 1), e: ["6 ist 5 und [1]"] }, { f: FS(7, 1), e: ["7 ist 5 und [2]"] }] },
    { lv: 1, txt: "Wie viele Plättchen? Schreibe.", cols: 2, items: [7, 6].map(STR10) },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [5, 3].map(MP) },
    { lv: 1, txt: "Male so viele Plättchen.", cols: 2, items: [3, 5].map(MP) },
   ], more: "str" },
 /* S. 10 */
 { t: "Zahlen bis 10 darstellen", foot: "Immer passt genau ein Bild.",
   tip: { l: ["Die 4 sieht man auf", "viele Arten."], vis: { html: `${DIE(4, { size: 44 })} ${HANDS(4, 40)} ${STRH(4)}` } },
   tasks: [
    { lv: 1, txt: "Was passt zur Zahl? Tippe an.", cols: 1, items: [PASST(3, [DIE(3, { size: 50 }), HANDS(4, 40)], 0), PASST(5, [STRH(5), EIH(6)], 0), PASST(6, [HANDS(6, 40), DIE(5, { size: 50 })], 0), PASST(8, [EIH(6), STRH(8)], 1)] },
   ], more: "passt" },
 /* S. 11 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Male dazu.", cols: 2, items: [DAZU(5, 3), DAZU(8, 5)] },
    { lv: 1, txt: "Streiche weg. Es bleiben immer 3.", cols: 2, items: [5, 7].map(n => WSTR(n, 3)) },
    { lv: 1, txt: "Wie viele? Schreibe.", cols: 3, items: [FI(4), FI(7), STR10(6)] },
    { lv: 1, txt: "Was passt zur 5? Tippe an.", cols: 1, items: [PASST(5, [DIE(5, { size: 50 }), HANDS(4, 40)], 0)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich kann dazumalen und wegstreichen.", "Ich erkenne Fingerbilder.", "Ich kann am Rechenstreifen ablesen."] },
   ] },
];
const MORE = {
  dazu5: { cols: 3, n: 3, gen: () => { const s = rnd(2, 5); return DAZU(s, rnd(1, s - 1)); } },
  dazu10: { cols: 3, n: 3, gen: () => { const s = rnd(6, 10); return DAZU(s, rnd(3, s - 1)); } },
  weg: { cols: 3, n: 3, gen: () => { const n = rnd(4, 10); return WSTR(n, rnd(1, n - 1)); } },
  fi5: { cols: 4, n: 4, gen: () => FI(rnd(1, 5)) },
  fi10: { cols: 4, n: 4, gen: () => FI(rnd(1, 10)) },
  str: { cols: 2, n: 2, gen: () => rnd(0, 1) ? STR10(rnd(1, 10)) : MP(rnd(1, 10)) },
  passt: { cols: 1, n: 2, gen: () => { const n = rnd(2, 9), m = n + (n < 9 ? 1 : -1), mk = [k => DIEH(k), k => HANDS(k, 40), k => STRH(k), k => EIH(k)], a = mk[rnd(0, 3)], b = mk[rnd(0, 3)], ok = rnd(0, 1);
    return PASST(n, ok ? [b(m), a(n)] : [a(n), b(m)], ok); } },
};
