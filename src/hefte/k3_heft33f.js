/* Klasse 3 · Heft 33 F · Gewichte: Kilogramm und Gramm (Förderheft, lila Eule)
   Quelle: Mathe_Klasse3_Sachrechnen_Groessen/Heft33F_Gewichte_kg_und_g_kleine_Schritte.pdf (+ Lösung). Seite i = Papierseite i+2. */
const HEFT = {
  id: "k3heft33f", nr: "33 F", klasse: 3, version: 1,
  title: "Gewichte: Kilogramm und Gramm",
  sub: "Vergleichen, kg und g, schätzen, Sachaufgaben · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: 1 kg = 1000 g. Schwer geht an der Waage nach unten.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die bei Größen mehr Zeit und mehr Struktur brauchen. Eine Balkenwaage und 1-kg-Packungen sollten bereitliegen."],
    ["Aufbau", "Schwerer/leichter an der Waage → gleich schwer → kg und g → Ergänzen zu 1 kg → g oder kg schätzen → Tiere → Sachaufgaben."],
    ["Typische Hürden", "Größe wird oft mit Gewicht verwechselt (großer Ballon = schwer). Daher handelnd vergleichen. Beim Umwandeln wird die Null vergessen (1 kg 50 g = 1500 g)."],
    ["Interaktive Umsetzung", "Waagen werden gezeigt; das Kind tippt an, was schwerer ist. Umwandlungen werden in Kästchen eingetragen."],
  ],
};
/** tilt: 1 = links schwerer (links unten), -1 = rechts schwerer, 0 = gleich */
const WSVG = (l, r, tilt) => { const d = 12 * tilt; return `<svg viewBox="0 0 160 90" width="170"><polygon points="72,85 88,85 82,30 78,30" fill="#c9d6dc" stroke="#556"/><line x1="20" y1="${30 + d}" x2="140" y2="${30 - d}" stroke="#333" stroke-width="3"/><circle cx="80" cy="30" r="3"/>
  <path d="M5 ${38 + d} h30 l-6 8 h-18 z" fill="#f2cf4f" stroke="#a07c1c"/><path d="M125 ${38 - d} h30 l-6 8 h-18 z" fill="#f2cf4f" stroke="#a07c1c"/>
  <text x="20" y="${30 + d - 6}" font-size="20" text-anchor="middle">${l}</text><text x="140" y="${30 - d - 6}" font-size="20" text-anchor="middle">${r}</text></svg>`; };
const SCHWER = (l, r, ln, rn, links) => ({ html: WSVG(l, r, links ? 1 : -1), choice: { q: "Schwerer ist:", opts: [ln, rn], ok: links ? 0 : 1 }, lab: `${ln} oder ${rn}` });
const GLEICH = (sl, sr, gl, gr) => ({ e: [`links: ${sl} · rechts: ${sr}`], choice: { q: "", opts: ["links schwerer", "gleich schwer", "rechts schwerer"], ok: gl > gr ? 0 : gl === gr ? 1 : 2 }, small: true, lab: `${sl} ${sr}` });
const C = {
  kg: k => ({ e: [`${k} kg = [${k * 1000}] g`] }),
  g: g => ({ e: [`${g} g = [${g / 1000}] kg`] }),
  kgg: (k, g) => ({ e: [`${k} kg ${g} g = [${1000 * k + g}] g`] }),
  erg: g => ({ e: [`${g} g + [${1000 - g}] g = 1 kg`] }),
};
const MIX = l => l.map(([t, a, b]) => C[t](a, b));
const CMP = (sa, va, sb, vb) => ({ e: [`${sa} [${va < vb ? "<" : va > vb ? ">" : "="}] ${sb}`] });
const GK = (t, kg) => ({ e: [t], choice: { q: "", opts: ["g", "kg"], ok: kg ? 1 : 0 }, small: true, lab: t });
const TXT = s => `<div class="sbox">${s}</div>`;
const RA = (t, rech, ant) => ({ html: TXT(t), e: [`R: ${rech}`, `A: ${ant}`], small: true, lab: t });
const TIERE = `<table class="tabw"><tr><th>Tier</th><th>Gewicht</th></tr><tr><td>🐹 Hamster</td><td>150 g</td></tr><tr><td>🐾 Meerschweinchen</td><td>1 kg</td></tr><tr><td>🐰 Kaninchen</td><td>2 kg</td></tr><tr><td>🐱 Katze</td><td>4 kg</td></tr></table>`;

const PAGES = [
 /* S. 2 */
 { t: "Schwerer oder leichter?", foot: "Mit den Händen vergleichen und mit der Balkenwaage prüfen.",
   tip: { l: ["Schwer geht nach unten.", "Leicht geht nach oben."], eq: WSVG("📕", "🪶", 1) },
   tasks: [
    { lv: 1, txt: "Was ist schwerer? Tippe an.", cols: 2, items: [SCHWER("⚽", "🚗", "Ball", "Auto", false), SCHWER("🍎", "🍒", "Apfel", "Kirsche", true), SCHWER("🪨", "🍃", "Stein", "Blatt", true), SCHWER("✏️", "👜", "Stift", "Tasche", false)] },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["kg", 2], ["kg", 4], ["g", 5000], ["kgg", 1, 200], ["g", 1000], ["erg", 700]]) },
   ], more: "umw" },
 /* S. 3 */
 { t: "Gleich schwer", foot: "Die Waage ist im Bild immer gerade gezeichnet – die Kinder entscheiden.",
   tip: { l: ["Die Waage ist gerade. Beide Seiten sind gleich schwer."], eq: WSVG("500 g", "500 g", 0).replace(/font-size="20"/g, 'font-size="11"') },
   tasks: [
    { lv: 1, txt: "Wie steht die Waage? Tippe an.", cols: 2, items: [GLEICH("1 kg", "1000 g", 1000, 1000), GLEICH("2 kg", "1000 g", 2000, 1000), GLEICH("500 g", "1 kg", 500, 1000), GLEICH("3000 g", "3 kg", 3000, 3000)] },
    { lv: 1, txt: "Tippe an: <, > oder =", cols: 2, items: [CMP("1 kg", 1000, "900 g", 900), CMP("2000 g", 2000, "2 kg", 2000), CMP("500 g", 500, "1 kg", 1000), CMP("4 kg", 4000, "4000 g", 4000)] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["kgg", 2, 500], ["g", 2000], ["g", 3000]]) },
   ], more: "umw" },
 /* S. 4 */
 { t: "Kilogramm und Gramm", foot: "1-kg-Packungen in die Hand nehmen.",
   tip: { l: ["1 kg = 1000 g"], r: ["1 Tüte Zucker = 1 kg"], eq: "🧂 1 kg" },
   tasks: [
    { lv: 1, txt: "Fülle die Tabelle aus.", tables: [{ head: ["kg", "1 kg", "2 kg", "3 kg", "4 kg", "5 kg"], ex: [], rows: [["g", "1000 g", "[2000] g", "[3000] g", "[4000] g", "[5000] g"]] }] },
    { lv: 1, txt: "Schreibe in g.", cols: 2, items: MIX([["kgg", 1, 500], ["kgg", 2, 200], ["kgg", 1, 100], ["kgg", 3, 500]]) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["kg", 5], ["kg", 2], ["kgg", 2, 500], ["erg", 900], ["kg", 1], ["g", 4000]]) },
   ], more: "umw" },
 /* S. 5 */
 { t: "Ergänzen zu 1 kg", foot: "Mit Gewichtsstücken nachlegen.",
   tip: { l: ["700 g + 300 g = 1000 g = 1 kg"] },
   tasks: [
    { lv: 1, txt: "Ergänze zu 1 kg.", cols: 2, items: [500, 800, 600, 200, 900, 400].map(C.erg) },
    { lv: 2, txt: "Wie viele Packungen sind 1 kg?", cols: 2, items: [{ e: ["Packungen mit 500 g: [2]"] }, { e: ["Packungen mit 250 g: [4]"] }] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["g", 5000], ["kgg", 1, 500], ["kgg", 2, 100]]) },
   ], more: "erg" },
 /* S. 6 */
 { t: "Gewichte schätzen", foot: "Gegenstände in der Hand wiegen.",
   tasks: [
    { lv: 1, txt: "g oder kg? Tippe an.", cols: 3, items: [["🍎 Apfel", 0], ["🐕 Hund", 1], ["✏️ Stift", 0], ["🧒 Kind", 1], ["🥄 Löffel", 0], ["🧳 Koffer", 1]].map(([t, k]) => GK(t, k)) },
    { lv: 2, txt: "Was passt? 100 g, 1 kg oder 30 kg?", cols: 1, items: [["Ein Kind wiegt etwa …", 2], ["Eine Tafel Schokolade wiegt …", 0], ["Eine Tüte Mehl wiegt …", 1]].map(([t, k]) => ({ e: [t], choice: { q: "", opts: ["100 g", "1 kg", "30 kg"], ok: k }, small: true, lab: t })) },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["g", 1000], ["kgg", 2, 100], ["kgg", 1, 500]]) },
   ], more: "gk" },
 /* S. 7 */
 { t: "Tiere wiegen", foot: "Fotos von Haustieren mitbringen.",
   tasks: [
    { lv: 1, txt: "Lies ab.", cols: 1, items: [{ html: TIERE, e: ["Kaninchen und Katze zusammen: [6] kg"], small: true }, { choice: { q: "Am schwersten ist:", opts: ["der Hamster", "das Kaninchen", "die Katze"], ok: 2 } }, { choice: { q: "Am leichtesten ist:", opts: ["der Hamster", "das Meerschweinchen", "die Katze"], ok: 0 } }] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["kgg", 2, 500], ["g", 2000], ["g", 3000], ["kgg", 2, 200], ["erg", 600], ["kg", 6]]) },
   ], more: "umw" },
 /* S. 8 */
 { t: "Sachaufgaben mit Gewichten", foot: "Mit einer Küchenwaage nachprüfen.",
   tasks: [
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Mama kauft 2 kg Äpfel und 1 kg Birnen. Wie viel wiegt das Obst zusammen?", "2 kg + 1 kg = [3] kg", "Das Obst wiegt [3] kg."), RA("In einer Tüte sind 1000 g Mehl. Für Waffeln braucht Ali 300 g. Wie viel Mehl bleibt übrig?", "1000 g − 300 g = [700] g", "Es bleiben [700] g übrig."), RA("Ein Brot wiegt 500 g. Wie viel wiegen 2 Brote?", "2 · 500 g = [1000] g", "2 Brote wiegen [1] kg.")] },
    { lv: 2, txt: "Schreibe anders.", cols: 3, items: MIX([["erg", 400], ["erg", 300], ["g", 4000]]) },
   ], more: "umw" },
 /* S. 9 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "Was ist schwerer?", cols: 2, items: [SCHWER("🍎", "📓", "Apfel", "Heft", true), SCHWER("🎃", "📕", "Kürbis", "Buch", true)] },
    { lv: 1, txt: "Schreibe anders.", cols: 3, items: MIX([["kg", 2], ["g", 3000], ["erg", 600]]) },
    { lv: 1, txt: "g oder kg?", cols: 3, items: [GK("🍌 Banane", 0), GK("🚲 Fahrrad", 1), GK("🥚 Ei", 0)] },
    { lv: 1, txt: "Rechne und antworte.", cols: 1, items: [RA("Ein Hund wiegt 8 kg. Eine Katze wiegt 4 kg. Wie viel schwerer ist der Hund?", "8 kg − 4 kg = [4] kg", "Der Hund ist [4] kg schwerer.")] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich vergleiche Gewichte.", "Ich wandle kg und g um.", "Ich schätze Gewichte."] },
   ] },
];

const MORE = {
  umw: { cols: 3, n: 3, gen: () => pick([C.kg(rnd(1, 9)), C.g(1000 * rnd(1, 9)), C.kgg(rnd(1, 5), 100 * rnd(1, 9))]) },
  erg: { cols: 3, n: 3, gen: () => C.erg(100 * rnd(1, 9)) },
  gk: { cols: 3, n: 3, gen: () => { const [t, k] = pick([["🍓 Erdbeere", 0], ["🐘 Elefant", 1], ["🧀 Käse", 0], ["🛋️ Sofa", 1], ["🍪 Keks", 0], ["🪑 Stuhl", 1]]); return GK(t, k); } },
};
