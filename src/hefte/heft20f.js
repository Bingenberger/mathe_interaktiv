/* Heft 20 F · Einmaleins mit 2, 10 und 5 (Förderheft, lila Eule)
   Quelle: Mathe2_Heft20F_Einmaleins_2_10_5.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   ⚡ = Blitzaufgabe (auswendig wissen) */
const HEFT = {
  id: "heft20f", nr: "20 F", version: 1,
  title: "Einmaleins mit 2, 10 und 5",
  sub: "In Schritten zählen, Blitzaufgaben und von 5 · k aus weiterrechnen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Nutze eine Blitzaufgabe (⚡). Von 5 · … aus rechnest du weiter.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt."],
    ["Aufbau", "Je Reihe: Zählen in Schritten mit Bildern → Punktefelder bis 5 · k mit Blitzaufgaben 1, 2, 5 → 6 · k bis 10 · k von 5 · k aus. Danach alle Blitzaufgaben und der Zusammenhang „5 ist die Hälfte von 10“."],
    ["Typische Hürden", "Beim Weiterzählen in Schritten wird ein Schritt ausgelassen: Plättchen oder Finger mitzählen. · Kinder zählen jede Aufgabe von vorn: Blitzkärtchen nutzen und von 5 · k aus weiterrechnen lassen. · Reihenfolge der Reihen bewusst 2, 10, 5: Die 5er-Reihe nutzt die 10er-Reihe."],
    ["Interaktive Umsetzung", "„Male ins Punktefeld“: Punkte antippen. „Stimmt das?“: richtig oder falsch antippen. Blitzaufgaben sind mit ⚡ markiert."],
  ],
};
const BLITZ = [1, 2, 5, 10];
const MZ = (n, k, ex) => `${BLITZ.includes(n) ? "⚡ " : ""}${n} · ${k} = ${ex ? n * k : `[${n * k}]`}`;
const ML = (l, k) => l.map(n => ({ e: [MZ(n, k)] }));
const SCHR = (k, len, given = 3) => ({ reihe: Array.from({ length: len }, (_, i) => (i + 1) * k).map((v, i) => i < given ? String(v) : `[${v}]`), lab: `${k}er-Schritte` });
const DING = { 2: ["tuete", "🍎"], 10: ["schachtel", "🥚"], 5: ["glas", "🌸"] };
const SAG = (n, k, ex) => ({ grp: GRP(DING[k][0], DING[k][1], Array(n).fill(k)), e: [ex ? `${n} mal ${k} sind ${n * k}.` : `[${n}] mal ${k} sind [${n * k}].`], ex, lab: `${n} mal ${k}` });
const PFD = (n, k, ex) => ({ arr: ARR(n, k), e: [MZ(n, k, ex)], ex, lab: `Punktefeld ${n} · ${k}` });
const STIMMT = (n, k, r) => ({ e: [`${n} · ${k} = ${r}`], choice: { q: "", opts: ["richtig", "falsch"], ok: n * k === r ? 0 : 1, hint: "Rechne selbst nach." }, small: true });

/** drei Seiten je Reihe */
function reihe(k, nr) {
  return [
    { t: `Einmaleins der ${k}`, foot: `In ${k}er-Schritten laut zählen, dabei klatschen oder Plättchen legen.`,
      tip: { l: [`Ich zähle immer ${k} weiter.`], vis: { grp: GRP(DING[k][0], DING[k][1], Array(4).fill(k)) }, eq: [1, 2, 3, 4].map(i => i * k).join(", ") },
      tasks: [
        { lv: 1, mat: true, txt: `Zähle in ${k}er-Schritten. Schreibe weiter.`, cols: 1, items: [SCHR(k, 10)] },
        { lv: 1, txt: `Zähle in ${k}er-Schritten.`, cols: 2, items: [SAG(2, k, true), SAG(3, k), SAG(4, k), SAG(5, k)] },
        { lv: 1, txt: "Zähle in Schritten. Rechne.", cols: 3, items: ML([2, 3, 5, 4], k) },
        { lv: 1, txt: `Zähle in ${k}er-Schritten.`, cols: 1, items: [SCHR(k, 8)] },
      ], more: "r" + k },
    { t: `Einmaleins der ${k}`, foot: "Der Blitz zeigt die Blitzaufgaben. Die musst du auswendig wissen.",
      tasks: [
        { lv: 1, txt: "Rechne. Die Punktefelder helfen.", cols: 3, items: [1, 2, 3, 4, 5].map((n, i) => PFD(n, k, i === 0)) },
        { lv: 1, txt: "", cols: 3, items: ML([2, 4, 1, 5, 3, 2], k) },
        { lv: 1, txt: "Male ins Punktefeld: Tippe die Punkte an. Rechne.", cols: 2, items: [3, 4].map(n => ({ arr: ARRL(n, k), e: [`${n} · ${k} = [${n * k}]`], lab: `Punktefeld malen ${n} · ${k}` })) },
        { lv: 1, txt: `Rechne die Aufgaben mit ${k}.`, cols: 3, items: ML([1, 5, 2, 4, 3, 2], k) },
        { lv: 1, txt: "Stimmt das? Tippe an.", cols: 2, items: [STIMMT(2, k, 2 * k), STIMMT(4, k, 3 * k)] },
      ], more: "r" + k },
    { t: `Einmaleins der ${k}`,
      tip: { l: [`5 · ${k} = ${5 * k}`], vis: { arr: ARR(5, Math.min(k, 10)) }, r: [`6 · ${k} ist ${k} mehr: ${6 * k}.`] },
      tasks: [
        { lv: 2, txt: `Rechne. Nutze 5 · ${k} = ${5 * k}.`, cols: 3, items: [6, 7, 8, 9, 10].map(n => PFD(n, k)) },
        { lv: 2, txt: `${k} mehr oder ${k} weniger?`, cols: 2, items: [{ e: [`5 · ${k} = ${5 * k}`, MZ(6, k)] }, { e: [`10 · ${k} = ${10 * k}`, MZ(9, k)] }] },
        { lv: 1, txt: `Rechne die Aufgaben mit ${k}.`, cols: 3, items: ML([6, 10, 7, 9, 8, 5], k) },
        ...(k === 10 ? [{ lv: 1, txt: "Stimmt das? Tippe an.", cols: 2, items: [STIMMT(6, k, 60), STIMMT(9, k, 100)] }] : []),
      ], more: "r" + k },
  ];
}

const PAGES = [
 ...reihe(2), ...reihe(10), ...reihe(5),
 /* S. 11 */
 { t: "Alle Blitzaufgaben", foot: "Mit Blitzkärtchen üben: vorne Aufgabe, hinten Ergebnis.",
   tip: { l: ["Diese Aufgaben weiß ich auswendig."], eq: "<div style='text-align:center'>1 · 5 = 5<br>2 · 5 = 10<br>5 · 5 = 25<br>10 · 5 = 50</div>" },
   tasks: [
    { lv: 1, txt: "", cols: 3, items: [2, 10, 5].map(k => ({ e: BLITZ.map(n => MZ(n, k)), small: true, lab: `Blitzaufgaben mit ${k}` })) },
    { lv: 1, txt: "", cols: 3, items: [[2, 10], [5, 2], [10, 5], [1, 5], [2, 2], [5, 10], [10, 2], [5, 5], [1, 10]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[1, 2], [5, 5], [10, 10], [2, 5], [10, 2], [1, 10]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 1, txt: "Stimmt das? Tippe an.", cols: 2, items: [STIMMT(2, 10, 20), STIMMT(5, 5, 10), STIMMT(10, 5, 50), STIMMT(2, 2, 2)] },
   ], more: "blitz" },
 /* S. 12 */
 { t: "5 ist die Hälfte von 10",
   tip: { l: ["Eine Zehnerreihe hat 10.", "Die Hälfte ist 5."], vis: { arr: ARR(2, 10) }, eq: "<div style='text-align:center'>2 · 10 = 20<br>2 · 5 = 10</div>" },
   tasks: [
    { lv: 2, txt: "", cols: 3, items: [2, 4, 6, 3, 8, 10].map(n => ({ e: [MZ(n, 10), MZ(n, 5)] })) },
    { lv: 1, txt: "Rechne.", cols: 2, items: [[1, 5], [5, 10], [3, 5], [3, 10]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 1, txt: "Zähle in 5er-Schritten.", cols: 1, items: [SCHR(5, 10, 2)] },
    { lv: 1, txt: "Zähle in 10er-Schritten.", cols: 1, items: [SCHR(10, 10, 2)] },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[5, 2], [10, 5], [2, 10]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
   ], more: "blitz" },
 /* S. 13 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [SCHR(2, 10, 1), SCHR(5, 10, 1)] },
    { lv: 1, txt: "", cols: 3, items: [[3, 2], [5, 10], [4, 5], [2, 2], [6, 10], [7, 5]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 1, txt: "Rechne.", cols: 3, items: [[2, 2], [5, 10], [2, 5]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 1, txt: "Zähle in 10er-Schritten.", cols: 1, items: [SCHR(10, 8)] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [[5, 5], [10, 2]].map(([n, k]) => ({ e: [MZ(n, k)] })) },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich zähle in 2er-, 5er- und 10er-Schritten.", "Ich kenne die Blitzaufgaben.", "Ich rechne mit Punktefeldern."] },
   ] },
];

const R = k => ({ cols: 3, gen: () => { const n = rnd(1, 10); return Math.random() < .3 && n <= 5 ? PFD(n, k) : { e: [MZ(n, k)] }; } });
const MORE = { r2: R(2), r10: R(10), r5: R(5), blitz: { cols: 3, gen: () => ({ e: [MZ(pick(BLITZ), pick([2, 5, 10]))] }) } };
