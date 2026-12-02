/* Klasse 1 · Heft 16 F · Zwanzigerfeld und Stellentafel (Förderheft, lila Eule)
   Quelle: Mathe_Klasse1_Neu_nummeriert/Foerderhefte/Mathe1_Heft16F_*.pdf (+ Lösungsheft). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k1heft16f", nr: "16 F", klasse: 1, version: 1,
  title: "Zwanzigerfeld und Stellentafel",
  sub: "Zahlen bis 20 lesen, legen und schreiben · in kleinen Schritten",
  tool: ["zf", "wurf"],
  hint: "Tipp: Oben ist die Reihe voll: 1 Zehner. Unten zählst du nur die Einer.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die Zahlen bis 20 noch nicht als „1 Zehner und Einer“ sehen. Der Zwanzigerstreifen (oben 10, unten die Einer) und der volle Eierkarton machen den Zehner sichtbar. Die Stellentafel verbindet Bild und Zahl."],
    ["Aufbau", "Zahlen am Zwanzigerstreifen ablesen → selbst legen und malen → Zahl und Stellentafel zuordnen → Eierkartons: 10 + Einer → Zahlen als Plusaufgabe schreiben und zerlegen → Zahlenrätsel."],
    ["Typische Hürden", "Alle Plättchen werden einzeln gezählt: Die obere Reihe ist immer 10. · Zehner und Einer werden vertauscht (31 statt 13): Die 1 vorne zeigt den Zehner. · Bei 20 fehlt die 0 bei den Einern: zwei volle Reihen, keine Einer."],
    ["Interaktive Umsetzung", "Zahlen eintippen. „Lege und male“: im Zwanzigerfeld die Plättchen antippen. „Verbinde mit der Zahl“ ist als „Wie viele?“ mit Stellentafel umgesetzt."],
  ],
};
const ROW = (n, cls = "b") => `<span class="rbs">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? cls : ""}"></i>`).join("")}</span>`;
const S20 = n => `<span class="k1s20" role="img" aria-label="Zwanzigerstreifen mit ${n} Plättchen">${ROW(Math.min(n, 10))}${ROW(Math.max(n - 10, 0))}</span>`;
const STT = n => `Z [${Math.floor(n / 10)}] E [${n % 10}] → [${n}]`;
const RS20 = n => ({ html: S20(n), e: [STT(n)], lab: `${n} am Streifen` });
const RSZ = n => ({ html: S20(n), e: [`Z ${Math.floor(n / 10)} E ${n % 10} → [${n}]`], lab: `${n} am Streifen` });
const LEGE = n => ({ f: FADD(0, n, 2), e: [STT(n)], lab: `Lege ${n}` });
const MALE = n => ({ html: `<div class="k1num">${n}</div>`, f: FADD(0, n, 2), e: [`Z [${Math.floor(n / 10)}] E [${n % 10}]`], lab: `Male ${n}` });
const EIH = n => `<span class="eik sm" role="img" aria-label="Eierkarton mit ${n} Eiern">${Array.from({ length: 10 }, (_, i) => `<span class="eic ${i < n ? "g" : "_"}"><i></i></span>`).join("")}</span>`;
const EIER = n => ({ html: `<div class="k1pair">${EIH(10)}${EIH(n - 10)}</div>`, e: [`Z [${Math.floor(n / 10)}] E [${n % 10}]`, `10 + [${n - 10}] = [${n}]`], small: true, lab: `${n} Eier` });
const PLUS = n => ({ html: S20(n), e: [`10 + [${n - 10}] = [${n}]`], lab: `${n} als Plusaufgabe` });
const P10 = e => ({ e: [`10 + ${e} = [${10 + e}]`] });
const Z10 = n => ({ e: [`${n} = 10 + [${n - 10}]`] });
const RAETSEL = e => ({ html: `<div class="k1txt">Ich habe 1 Zehner und ${e} Einer.</div>`, e: [`Ich bin [${10 + e}].`], lab: `Rätsel 1 Zehner ${e} Einer` });

const PAGES = [
 /* S. 2 */
 { t: "Rechenstreifen", foot: "Oben ist immer ein voller Zehner. Nur unten die Einer zählen.",
   tip: { l: ["Oben ist die Reihe voll: 1 Zehner.", "Unten zähle ich die Einer."], vis: { html: S20(13) }, eq: "Z 1 · E 3" },
   tasks: [
    { lv: 1, txt: "Wie viele Plättchen?", cols: 2, items: [12, 11, 14, 13, 15, 12].map(RSZ) },
   ], more: "rs" },
 /* S. 3 */
 { t: "Rechenstreifen", foot: "Bei 20 sind beide Reihen voll: 2 Zehner, 0 Einer.",
   tasks: [
    { lv: 1, txt: "Wie viele Plättchen?", cols: 2, items: [16, 18, 17, 20, 19, 16, 18, 15].map(RS20) },
   ], more: "rs" },
 /* S. 4 */
 { t: "Rechenstreifen", foot: "Zuerst den Zehner oben ganz anmalen, dann die Einer unten. Von der Zahl zum Bild.",
   tasks: [
    { lv: 1, mat: "zf", txt: "Lege und male. Schreibe die Zahl.", cols: 2, items: [14, 11, 17, 12].map(LEGE) },
    { lv: 1, txt: "Male. Schreibe in die Stellentafel.", cols: 2, items: [18, 11].map(MALE) },
   ], more: "lege" },
 /* S. 5 */
 { t: "Rechenstreifen", foot: "Stellentafel lesen. Dann die Stellentafel selbst ausfüllen.",
   tasks: [
    { lv: 1, txt: "Wie viele Plättchen? Schreibe die Zahl.", cols: 2, items: [12, 17, 14, 19, 11].map(RSZ) },
    { lv: 1, txt: "Schreibe in die Stellentafel.", cols: 3, items: [16, 13, 20].map(RS20) },
   ], more: "rs" },
 /* S. 6 */
 { t: "Zahlen bis 20", foot: "Volle Kartons zählen als 10.",
   tip: { l: ["Ein voller Karton: 10.", "Dazu 4 Eier: 10 + 4 = 14."], vis: { html: `<div class="k1pair">${EIH(10)}${EIH(4)}</div>` } },
   tasks: [
    { lv: 1, txt: "Wie viele Eier?", cols: 2, items: [14, 12, 16, 11, 15, 13].map(EIER) },
   ], more: "eier" },
 /* S. 7 */
 { t: "Zahlen bis 20", foot: "Erst den vollen Zehner sehen, dann die Einer dazu.",
   tasks: [
    { lv: 1, txt: "Schreibe als Plusaufgabe.", cols: 2, items: [13, 15, 11, 18, 16, 14, 19, 17].map(PLUS) },
    { lv: 1, txt: "Rechne ohne Streifen.", cols: 3, items: [2, 5, 8, 4, 7, 10].map(P10) },
   ], more: "plus" },
 /* S. 8 */
 { t: "Zahlen bis 20", foot: "Die Einer bleiben gleich, die 1 vorne zeigt den Zehner. Bei 20: zwei volle Kartons.",
   tasks: [
    { lv: 1, txt: "Rechne.", cols: 2, items: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(P10) },
    { lv: 1, txt: "Zerlege.", cols: 2, items: [14, 11, 17, 13, 19, 16].map(Z10) },
    { lv: 1, txt: "Wie viele Eier?", cols: 1, items: [EIER(17), EIER(20)] },
    { lv: 2, txt: "Zahlenrätsel.", cols: 1, items: [RAETSEL(5), RAETSEL(9)] },
   ], more: "plus" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Wie viele Plättchen?", cols: 2, items: [RS20(16), RS20(13)] },
    { lv: 1, txt: "Wie viele Eier?", cols: 1, items: [EIER(15)] },
    { lv: 1, txt: "Male. Schreibe.", cols: 2, items: [MALE(12), MALE(18)] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich lese Zahlen am Rechenstreifen ab.", "Ich kann die Stellentafel lesen.", "Ich schreibe Zahlen als 10 + Einer."] },
   ] },
];
const MORE = {
  rs: { cols: 2, n: 2, gen: () => RS20(rnd(11, 20)) },
  lege: { cols: 2, n: 2, gen: () => LEGE(rnd(11, 19)) },
  eier: { cols: 2, n: 2, gen: () => EIER(rnd(11, 19)) },
  plus: { cols: 3, n: 3, gen: () => rnd(0, 1) ? P10(rnd(1, 10)) : Z10(rnd(11, 19)) },
};
