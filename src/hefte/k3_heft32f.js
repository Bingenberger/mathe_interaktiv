/* Klasse 3 · Heft 32 F · Längen: mm, cm, m, km (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft32F_Laengen_mm_cm_m_km_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2.
   LANG = Gegenstände/Strecken mit einblendbarem Lineal · STRL = Strecke zeichnen */
const HEFT = {
  id: "k3heft32f", nr: "32 F", klasse: 3, version: 1,
  title: "Längen: mm, cm, m, km",
  sub: "Messen, zeichnen, umwandeln, Komma, Kilometer · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m. Bei Komma: immer zwei Ziffern für die cm.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bei Größen mehr Zeit und mehr Struktur brauchen. Lineal, Meterstab und Maßband sollten bereitliegen."],
    ["Aufbau", "Messen in cm → in mm → Strecken zeichnen → m und cm → Komma → cm und mm → km → passende Einheit → Vergleichen → Sachaufgaben."],
    ["Typische Hürden", "Kinder legen das Lineal am Rand statt an der 0 an. Bei der Kommaschreibweise fehlt oft die Null (1,5 m statt 1,05 m)."],
    ["Interaktive Umsetzung", "Bildschirme zeigen Zentimeter nicht in echter Größe; gemessen wird mit dem eingeblendeten Lineal („Lineal anlegen“). Strecken: antippen, wo die Strecke aufhört. Kommazahlen werden mit Komma eingetippt."],
  ],
};
const K = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")}`;
const MESS = (k, cm, c) => ({ lang: LANG([[k, cm, c]], "tap"), e: [cm % 1 ? `[${Math.floor(cm)}] cm [${Math.round(cm % 1 * 10)}] mm` : `[${cm}] cm`], lab: `Messen ${cm}` });
const ZEICH = cm => ({ html: `<b>${cm % 1 ? `${Math.floor(cm)} cm ${Math.round(cm % 1 * 10)} mm` : cm + " cm"}</b>`, strl: STRL(cm, 12, cm % 1 ? .5 : 1), lab: `Zeichne ${cm}` });
const C = {
  mk: c => ({ e: [`${Math.floor(c / 100)} m ${c % 100} cm = [${K(c)}] m`] }),
  mc: m => ({ e: [`${m} m = [${m * 100}] cm`] }),
  km: k => ({ e: [`${k} km = [${k * 1000}] m`] }),
  cmm: c => ({ e: [`${c} cm = [${c * 10}] mm`] }),
  cm2m: c => ({ e: [`${c} cm = [${Math.floor(c / 100)}] m [${c % 100}] cm`] }),
  m2cm: c => ({ e: [`${Math.floor(c / 100)} m ${c % 100} cm = [${c}] cm`] }),
  mm2cm: n => ({ e: [n % 10 ? `${n} mm = [${Math.floor(n / 10)}] cm [${n % 10}] mm` : `${n} mm = [${n / 10}] cm`] }),
  cm2mm: (c, m) => ({ e: [`${c} cm ${m} mm = [${10 * c + m}] mm`] }),
};
const MIX = l => l.map(([t, a, b]) => C[t](a, b));
const CMP = (sa, va, sb, vb) => ({ e: [`${sa} [${va < vb ? "<" : va > vb ? ">" : "="}] ${sb}`] });
const EIN = (t, k) => ({ e: [t], choice: { q: "", opts: ["mm", "cm", "m", "km"], ok: k }, small: true, lab: t });
const TXT = s => `<div class="sbox">${s}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });

const PAGES = [
 /* S. 2 */
 { t: "Messen in Zentimetern", foot: "Am Bildschirm mit dem eingeblendeten Lineal messen.",
   tip: { l: ["Das Lineal liegt an der 0 an. Ich lese am Ende ab."], vis: { lang: LANG([["stift", 5, "b"]], true) } },
   tasks: [
    { lv: 1, mat: true, txt: "Wie lang ist es? Tippe auf „Lineal anlegen“.", cols: 2, items: [["stift", 8, "y"], ["kreide", 5], ["pinsel", 6], ["radierer", 3], ["stift", 7, "g"], ["schluessel", 4]].map(([k, cm, c]) => MESS(k, cm, c)) },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["mk", 675], ["mk", 820], ["cmm", 6], ["mk", 450], ["mc", 3], ["km", 2]]) },
   ], more: "umw" },
 /* S. 3 */
 { t: "Messen in Millimetern",
   tip: { l: ["Zwischen zwei Zahlen sind 10 kleine Striche. Ein kleiner Strich ist 1 mm."], vis: { lang: LANG([["strecke", 4.5]], true) }, eq: "4 cm 5 mm" },
   tasks: [
    { lv: 1, mat: true, txt: "Miss genau in cm und mm.", cols: 2, items: [7.5, 4.5, 6.2, 3.6].map(cm => MESS("strecke", cm)) },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["km", 4], ["mk", 550], ["cmm", 4], ["mc", 1], ["cmm", 9], ["cm2m", 710]]) },
   ], more: "umw" },
 /* S. 4 */
 { t: "Strecken zeichnen", foot: "Bleistift an die 0, Strich bis zur Länge.",
   tip: { l: ["Bleistift an die 0, Strich bis zur Länge."], vis: { strl: { ...STRL(3), mode: "show" } } },
   tasks: [
    { lv: 1, txt: "Zeichne die Strecken: Tippe an, wo sie aufhört.", cols: 1, items: [5, 8, 12, 3].map(ZEICH) },
    { lv: 2, txt: "Zeichne genau.", cols: 1, items: [4.5, 7.5, 10.5].map(ZEICH) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["km", 4], ["cm2m", 180], ["cmm", 3], ["mc", 7], ["mk", 420], ["cm2m", 420]]) },
   ], more: "umw" },
 /* S. 5 */
 { t: "Meter und Zentimeter",
   tip: { l: ["1 m = 100 cm"], eq: "1 m 50 cm = 150 cm<br>2 m = 200 cm" },
   tasks: [
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [{ head: ["m", "1 m", "2 m", "3 m", "5 m", "8 m"], ex: [], rows: [["cm", "100 cm", "[200] cm", "[300] cm", "[500] cm", "[800] cm"]] }] },
    { lv: 1, txt: "Schreibe in cm.", cols: 3, items: [150, 230, 175, 310, 420, 199].map(C.m2cm) },
    { lv: 2, txt: "Schreibe in m und cm.", cols: 2, items: [120, 250, 380, 405].map(C.cm2m) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["mk", 820], ["cmm", 9], ["mk", 740]]) },
   ], more: "umw" },
 /* S. 6 */
 { t: "Meter mit Komma",
   tip: { l: ["Vor dem Komma: Meter. Hinter dem Komma: Zentimeter."], eq: "1,25 m = 1 m 25 cm" },
   tasks: [
    { lv: 1, txt: "Schreibe mit Komma.", cols: 3, items: [130, 245, 360, 512, 175, 820].map(C.mk) },
    { lv: 2, txt: "Achtung, Null!", cols: 2, items: [105, 208, 302, 407].map(C.mk) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["mc", 7], ["km", 5], ["cm2m", 950]]) },
   ], more: "umw" },
 /* S. 7 */
 { t: "Zentimeter und Millimeter",
   tip: { l: ["1 cm = 10 mm"], eq: "3 cm 5 mm = 35 mm" },
   tasks: [
    { lv: 1, txt: "Schreibe in mm.", cols: 3, items: [C.cmm(2), C.cmm(5), C.cm2mm(3, 5), C.cm2mm(6, 2), C.cm2mm(8, 1), C.cm2mm(4, 7)] },
    { lv: 2, txt: "Schreibe in cm und mm.", cols: 2, items: [25, 48, 73, 90].map(C.mm2cm) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["cmm", 3], ["cm2m", 550], ["mk", 340]]) },
   ], more: "umw" },
 /* S. 8 */
 { t: "Der Kilometer",
   tip: { l: ["1 km = 1000 m"], r: ["Lange Wege messe ich in km."], eq: "🚶 → 🏘️" },
   tasks: [
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [{ head: ["km", "1 km", "2 km", "3 km", "4 km", "5 km"], ex: [], rows: [["m", "1000 m", "[2000] m", "[3000] m", "[4000] m", "[5000] m"]] }] },
    { lv: 1, txt: "Ergänze zu 1 km.", cols: 2, items: [500, 800, 300, 600].map(a => ({ e: [`${a} m + [${1000 - a}] m = 1 km`] })) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["km", 5], ["mk", 520], ["mc", 5], ["cm2m", 350], ["km", 3], ["cm2m", 180]]) },
   ], more: "umw" },
 /* S. 9 */
 { t: "Die passende Einheit",
   tasks: [
    { lv: 1, txt: "Welche Einheit passt? Tippe an.", cols: 3, items: [["Bleistift: 17 …", 1], ["Klassenraum: 9 …", 2], ["Weg zur Stadt: 5 …", 3], ["Ameise: 3 …", 0], ["Tür: 2 …", 2], ["Heft: 30 …", 1]].map(([t, k]) => EIN(t, k)) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["mc", 9], ["mk", 440], ["mk", 175], ["cmm", 9], ["cm2m", 110], ["cmm", 2]]) },
   ], more: "ein" },
 /* S. 10 */
 { t: "Vergleichen",
   tip: { l: ["Ich wandle erst um: 2 m = 200 cm"], eq: "2 m > 150 cm" },
   tasks: [
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 3, items: [CMP("1 m", 100, "100 cm", 100), CMP("2 m", 200, "150 cm", 150), CMP("3 cm", 30, "40 mm", 40), CMP("1 km", 1000, "900 m", 900), CMP("50 mm", 50, "5 cm", 50), CMP("2 m", 200, "250 cm", 250)] },
    { lv: 2, txt: "Rechne und antworte.", cols: 1, items: [RA("Ein Seil ist 3 m lang. Tim schneidet 1 m 20 cm ab. Wie viel bleibt übrig?", "300 cm − 120 cm = [180] cm", "Es bleiben [1] m [80] cm übrig.")] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["km", 2], ["cm2m", 650], ["mc", 8]]) },
   ], more: "umw" },
 /* S. 11 */
 { t: "Sachaufgaben",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Lisa ist 1,30 m groß. Ihr Bruder ist 20 cm größer. Wie groß ist ihr Bruder?", "1,30 m + 20 cm = [1,50] m", "Ihr Bruder ist [1,50] m groß."), RA("Ein Band ist 80 cm lang. Mia schneidet 30 cm ab. Wie lang ist der Rest?", "80 cm − 30 cm = [50] cm", "Der Rest ist [50] cm lang."), RA("Der Schulweg ist 500 m lang. Tom geht hin und zurück. Wie weit geht er?", "500 m + 500 m = [1000] m", "Er geht [1] km.")] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["cm2m", 680], ["cmm", 5], ["km", 4], ["mk", 640], ["mc", 9], ["cm2m", 910]]) },
   ], more: "umw" },
 /* S. 12 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Miss genau.", cols: 2, items: [MESS("strecke", 7), MESS("strecke", 4.5)] },
    { lv: 1, txt: "Schreibe anders.", cols: 2, items: MIX([["mc", 2], ["mk", 140], ["cmm", 4], ["km", 3]]) },
    { lv: 1, txt: "Zeichne eine Strecke.", cols: 1, items: [ZEICH(6.5)] },
    { lv: 1, txt: "Vergleiche.", cols: 2, items: [CMP("1 m", 100, "90 cm", 90), CMP("2 cm", 20, "20 mm", 20)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Ein Tisch ist 1,20 m lang. Ein zweiter Tisch ist 80 cm lang. Wie lang sind beide zusammen?", "120 cm + 80 cm = [200] cm", "Beide sind zusammen [2] m lang.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich messe und zeichne genau.", "Ich wandle m, cm und mm um.", "Ich kenne den Kilometer."] },
   ] },
];

const MORE = {
  umw: { cols: 3, n: 3, gen: () => pick([C.mk(rnd(1, 9) * 100 + pick([5, 20, 45, 75])), C.mc(rnd(1, 9)), C.km(rnd(1, 9)), C.cmm(rnd(1, 9)), C.cm2m(rnd(1, 9) * 100 + rnd(1, 9) * 10)]) },
  ein: { cols: 3, n: 3, gen: () => { const [t, k] = pick([["Daumen: 2 …", 1], ["Schulhof: 50 …", 2], ["Marienkäfer: 7 …", 0], ["Autofahrt: 30 …", 3], ["Bett: 2 …", 2], ["Lineal: 30 …", 1]]); return EIN(t, k); } },
};
