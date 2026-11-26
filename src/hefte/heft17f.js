/* Heft 17 F · Gleich viele, Plus und Mal (Förderheft, lila Eule)
   Quelle: Mathe2_Heft17F_Gleich_viele_Plus_und_Mal.pdf (+ Lösungsheft). Seite i = Papierseite i+2.
   GRP(Behälter, Ding, [Anzahlen]) zeigen · GRPL(Behälter, Ding, [Ziel], [Start]) selbst legen */
const HEFT = {
  id: "heft17f", nr: "17 F", version: 1,
  title: "Gleich viele, Plus und Mal",
  sub: "Gleich viele erkennen, Gruppen zählen, plus rechnen und „mal“ sagen · in kleinen Schritten",
  tool: "zf", toolLabel: "🔴🔵<br>Plättchen",
  hint: "Tipp: Zähle zuerst die Gruppen. Dann zähle, wie viele in einer Gruppe sind.",
  notes: [
    ["Grundsätze", "Das Heft richtet sich an Kinder, die beim Rechnen mehr Zeit und mehr Struktur brauchen. Pro Seite kommt höchstens ein neuer Gedanke dazu. Jede neue Aufgabenart beginnt mit einem gelösten Beispiel, danach werden die Hilfen schrittweise weniger. Material bleibt jederzeit erlaubt (Knopf „Plättchen“)."],
    ["Aufbau", "Gleich viele erkennen → gleich viele herstellen → Gruppen beschreiben (Sprachmuster „2 Tüten mit je 3“) → Gruppen mit Plättchen legen → wiederholte Addition → Sprechweise „mal“ → Malpunkt. Die Zahlen bleiben klein; Gruppen haben höchstens 5 Dinge."],
    ["Typische Hürden", "Kinder zählen alle Dinge einzeln und übersehen die Gruppen: zuerst nur die Gruppen zählen lassen, dann eine Gruppe. · Die Faktoren werden vertauscht (2 · 3 statt 3 · 2): Sprachmuster „wie oft – wie viele“ wiederholen. · Wer die Malschreibweise noch nicht sicher nutzt, bleibt bei der Plusaufgabe; das ist in diesem Heft kein Fehler."],
    ["Interaktive Umsetzung", "„Male“ und „Lege mit Plättchen“: unter jedem Teller bzw. jeder Tüte mit ＋ ein Ding dazulegen, mit − wieder wegnehmen. Neu gelegte Dinge sind leicht umrandet. Die Partneraufgabe „Lege 3 Gruppen mit je 4“ ist als Legeaufgabe umgesetzt."],
  ],
};
const APF = "🍎", KEK = "🍪", STE = "⭐", BLU = "🌸", BAL = "⚽", EIE = "🥚", KAE = "🐞", PLA = "🔴";
const GLEICH = (c, it, n) => ({ grp: GRP(c, it, n), choice: { q: "", opts: ["gleich viele", "nicht gleich viele"], ok: n.every(x => x === n[0]) ? 0 : 1, hint: "Zähle in jedem Behälter nach." }, lab: `Gleich viele? ${n.join(", ")}` });
const PLUS = n => n.map(x => `[${x}]`).join(" + ") + ` = [${n.reduce((a, b) => a + b, 0)}]`;
const PLUSG = n => n.join(" + ") + ` = ${n.reduce((a, b) => a + b, 0)}`;
const MAL = (n, k) => `[${n}] · [${k}] = [${n * k}]`;
const WORT = { teller: ["Teller", "Teller"], tuete: ["Tüte", "Tüten"], glas: ["Glas", "Gläser"], schachtel: ["Schachtel", "Schachteln"] };
const DING = { [APF]: "Äpfeln", [KEK]: "Keksen", [STE]: "Sternen", [BLU]: "Blumen", [BAL]: "Bällen", [EIE]: "Eiern", [PLA]: "Plättchen" };
const JE = (c, it, n, k, ex) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [`[${n}] ${WORT[c][1]} mit je [${k}] ${DING[it]}.`], ex, lab: `${n} ${WORT[c][1]} mit je ${k}` });
const LEG = (c, it, n, k, txt) => ({ html: `<span style="font-size:18px">${txt}</span>`, grp: GRPL(c, it, Array(n).fill(k)), lab: txt });

const PAGES = [
 /* S. 2 */
 { t: "Gleich viele?", foot: "Erst mit Plättchen auf echten Tellern legen.",
   tip: { l: ["Auf jedem Teller sind 2 Äpfel."], vis: { grp: GRP("teller", APF, [2, 2, 2]) }, r: ["Alle Teller haben gleich viele."] },
   tasks: [
    { lv: 1, mat: true, txt: "Sind auf jedem Teller gleich viele Äpfel? Tippe an.", cols: 2, items: [[3, 3, 3], [3, 1, 3], [4, 5], [3, 3]].map(n => GLEICH("teller", APF, n)) },
    { lv: 1, txt: "Gleich viele? Tippe an.", cols: 2, items: [[3, 3], [3, 1, 3]].map(n => GLEICH("teller", APF, n)) },
    { lv: 2, txt: "Gleich viele? Tippe an.", cols: 2, items: [[4, 4, 4], [5, 5, 4]].map(n => GLEICH("teller", APF, n)) },
   ], more: "gleich" },
 /* S. 3 */
 { t: "Gleich viele machen", foot: "Lösung: Es wird immer bis zur größten Anzahl ergänzt.",
   tip: { l: ["Hier fehlt ein Apfel."], vis: { grp: GRP("teller", APF, [3, 3, 3]) }, r: ["Ich male einen dazu."] },
   tasks: [
    { lv: 1, txt: "Lege dazu (＋), bis auf jedem Teller gleich viele sind.", cols: 2, items: [[3, 2, 3], [2, 2, 1], [4, 3], [5, 5, 4]].map(st => { const m = Math.max(...st); return { grp: GRPL("teller", APF, st.map(() => m), st), e: [`Jetzt sind auf jedem Teller [${m}].`], lab: `Gleich viele machen ${st.join(", ")}` }; }) },
    { lv: 1, txt: "Lege gleich viele.", cols: 2, items: [LEG("teller", KEK, 3, 2, "Lege auf jeden Teller 2 Kekse."), LEG("tuete", APF, 2, 3, "Lege in jede Tüte 3 Äpfel.")] },
    { lv: 1, txt: "Wie viele Behälter? Wie viele sind in jedem?", cols: 2, items: [JE("teller", APF, 2, 3), JE("tuete", KEK, 4, 2)] },
   ], more: "machen" },
 /* S. 4 */
 { t: "Gruppen zählen",
   tip: { l: ["Wie viele Tüten?", "Wie viele in jeder Tüte?"], vis: { grp: GRP("tuete", APF, [3, 3]) }, r: ["2 Tüten mit je 3 Äpfeln."] },
   tasks: [
    { lv: 1, txt: "Zähle die Gruppen. Zähle, wie viele in einer Gruppe sind.", cols: 2, items: [JE("tuete", APF, 2, 3, true), JE("teller", KEK, 3, 2), JE("schachtel", EIE, 2, 5), JE("glas", STE, 4, 2)] },
    { lv: 1, txt: "Wie viele Gruppen? Wie viele in jeder?", cols: 2, items: [JE("glas", BLU, 3, 3), JE("tuete", BAL, 2, 2)] },
    { lv: 2, txt: "Lege.", cols: 2, items: [LEG("teller", APF, 2, 2, "2 Teller mit je 2 Äpfeln"), LEG("tuete", KEK, 3, 1, "3 Tüten mit je 1 Keks")] },
   ], more: "zaehlen" },
 /* S. 5 */
 { t: "Gruppen legen",
   tasks: [
    { lv: 1, mat: true, txt: "Lege mit Plättchen.", cols: 2, items: [LEG("teller", PLA, 2, 3, "2 Teller mit je 3 Plättchen"), LEG("teller", PLA, 3, 2, "3 Teller mit je 2 Plättchen"), LEG("teller", PLA, 4, 1, "4 Teller mit je 1 Plättchen"), LEG("teller", PLA, 2, 5, "2 Teller mit je 5 Plättchen")] },
    { lv: 1, txt: "Lege 3 Gruppen mit je 4 Plättchen. Zeige es deinem Partner.", cols: 1, items: [LEG("teller", PLA, 3, 4, "3 Gruppen mit je 4 Plättchen")] },
    { lv: 1, txt: "Lege mit Plättchen.", cols: 2, items: [LEG("teller", PLA, 3, 3, "3 Teller mit je 3 Plättchen"), LEG("tuete", PLA, 2, 4, "2 Tüten mit je 4 Plättchen")] },
    { lv: 1, txt: "Lege.", cols: 2, items: [LEG("teller", PLA, 4, 2, "4 Teller mit je 2 Plättchen"), LEG("tuete", PLA, 2, 2, "2 Tüten mit je 2 Plättchen")] },
   ], more: "legen" },
 /* S. 6 */
 { t: "Plusaufgaben",
   tip: { l: ["2 Tüten mit je 3 Äpfeln."], vis: { grp: GRP("tuete", APF, [3, 3]) }, eq: "3 + 3 = 6", r: ["Ich rechne plus."] },
   tasks: [
    { lv: 1, txt: "Rechne plus.", cols: 2, items: [["tuete", APF, [3, 3]], ["teller", KEK, [4, 4]], ["glas", STE, [2, 2, 2]], ["schachtel", EIE, [5, 5]]].map(([c, it, n], i) => ({ grp: GRP(c, it, n), e: [i ? PLUS(n) : PLUSG(n)], ex: i === 0 })) },
    { lv: 2, txt: "Rechne plus. Sage „mal“.", cols: 2, items: [["glas", BLU, 3, 3, "Blumen"], ["tuete", BAL, 2, 2, "Bälle"]].map(([c, it, n, k, w]) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [PLUS(Array(n).fill(k)), `[${n}] mal [${k}] ${w}`] })) },
    { lv: 1, txt: "Schreibe die Plusaufgabe. Rechne.", cols: 1, items: [{ e: ["2 mal 2: [2] + [2] = [4]"] }, { e: ["3 mal 2: [2] + [2] + [2] = [6]"] }] },
   ], more: "plus" },
 /* S. 7 */
 { t: "Plus und mal", foot: "Die erste Zahl sagt, wie oft. Die zweite Zahl sagt, wie viele in jeder Gruppe.",
   tip: { l: ["3 + 3 + 3", "Die 3 kommt 3-mal vor."], vis: { grp: GRP("teller", APF, [3, 3, 3]) }, r: ["Ich sage: 3 mal 3."] },
   tasks: [
    { lv: 1, txt: "Rechne plus. Sage „mal“.", cols: 1, items: [["teller", APF, 3, 3, "Äpfel"], ["tuete", KEK, 2, 4, "Kekse"], ["glas", STE, 4, 2, "Sterne"]].map(([c, it, n, k, w], i) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [PLUS(Array(n).fill(k)), `[${n}] mal [${k}] ${w}`], ex: i === 0, row: true })) },
    { lv: 1, txt: "Rechne plus. Sage und schreibe „mal“.", cols: 1, items: [{ e: ["3 + 3 = [6]  →  [2] mal [3]"] }, { e: ["2 + 2 + 2 = [6]  →  [3] mal [2]"] }] },
    { lv: 1, txt: "Wie oft? Wie viele?", cols: 1, items: [JE("tuete", BAL, 2, 3)] },
   ], more: "mal" },
 /* S. 8 */
 { t: "Das Malzeichen",
   tip: { l: ["2 mal 5"], eq: "<div style='text-align:center'>5 + 5 = 10<br>2 · 5 = 10</div>", r: ["Für „mal“ schreibe ich einen Punkt."] },
   tasks: [
    { lv: 1, txt: "Rechne plus und mal.", cols: 2, items: [["schachtel", EIE, 2, 5], ["teller", KEK, 3, 2], ["tuete", APF, 2, 3], ["glas", BLU, 4, 2]].map(([c, it, n, k], i) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [PLUS(Array(n).fill(k)), `${n} · ${k} = [${n * k}]`], ex: i === 0 })) },
    { lv: 1, txt: "Schreibe die Plusaufgabe und die Malaufgabe.", cols: 2, items: [["tuete", BAL, 2, 2], ["teller", APF, 3, 3]].map(([c, it, n, k]) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [PLUS(Array(n).fill(k)), MAL(n, k)] })) },
    { lv: 1, txt: "Schreibe mit dem Malpunkt.", cols: 1, items: [{ e: ["4 + 4 = [2] · [4] = [8]"] }, { e: ["5 + 5 + 5 = [3] · [5] = [15]"] }] },
   ], more: "mal" },
 /* S. 9 */
 { t: "Malaufgaben",
   tasks: [
    { lv: 1, txt: "Rechne plus und mal.", cols: 2, items: [["frei", KAE, 2, 2], ["frei", BLU, 3, 3], ["frei", STE, 2, 4], ["frei", KEK, 5, 2]].map(([c, it, n, k], i) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [PLUS(Array(n).fill(k)), MAL(n, k)], ex: i === 0 })) },
    { lv: 1, txt: "Schreibe die Malaufgabe.", cols: 3, items: [["3 + 3 = 6", 2, 3], ["5 + 5 + 5 = 15", 3, 5], ["10 + 10 = 20", 2, 10]].map(([t, n, k]) => ({ e: [t, MAL(n, k)] })) },
    { lv: 1, txt: "Rechne plus und mal.", cols: 3, items: [["tuete", BAL, 2, 2], ["schachtel", EIE, 2, 5], ["teller", APF, 3, 3]].map(([c, it, n, k]) => ({ grp: GRP(c, it, Array(n).fill(k)), e: [PLUS(Array(n).fill(k)), MAL(n, k)] })) },
    { lv: 1, txt: "Schreibe mit dem Malpunkt.", cols: 1, items: [{ e: ["2 + 2 + 2 + 2 = [4] · [2] = [8]"] }, { e: ["10 + 10 = [2] · [10] = [20]"] }] },
   ], more: "mal" },
 /* S. 10 */
 { t: "Teste dich!", test: true,
   tasks: [
    { lv: 1, txt: "", cols: 1, items: [{ ...GLEICH("teller", KEK, [4, 4]), e: ["[2] Teller mit je [4] Keksen."] }] },
    { lv: 1, txt: "", cols: 1, items: [{ grp: GRP("glas", STE, [2, 2, 2]), e: [PLUS([2, 2, 2]), MAL(3, 2)], row: true }] },
    { lv: 1, txt: "Rechne plus und mal.", cols: 2, items: [{ e: ["4 + 4 = [8]", "2 · 4 = [8]"] }, { e: ["2 + 2 + 2 = [6]", "3 · 2 = [6]"] }] },
    { lv: 1, txt: "Rechne.", cols: 2, items: [{ e: ["2 · 2 = [4]"] }, { e: ["3 · 3 = [9]"] }] },
    { lv: 1, txt: "Das kann ich!", selbst: ["Ich erkenne gleich viele.", "Ich zähle Gruppen.", "Ich rechne plus und sage „mal“."] },
   ] },
];

const BEH = ["teller", "tuete", "glas", "schachtel"], DINGE = [APF, KEK, STE, BLU, BAL];
const MORE = {
  gleich: { cols: 2, n: 4, gen: () => { const k = rnd(2, 5), n = rnd(2, 4), l = Array(n).fill(k); if (Math.random() < .5) l[rnd(0, n - 1)] = k === 5 ? 4 : k + 1; return GLEICH(pick(BEH), pick(DINGE), l); } },
  machen: { cols: 2, n: 2, gen: () => { const m = rnd(2, 5), st = Array(rnd(2, 4)).fill(0).map(() => rnd(1, m)); st[0] = m; return { grp: GRPL("teller", pick(DINGE), st.map(() => m), st), e: [`Jetzt sind auf jedem Teller [${m}].`] }; } },
  zaehlen: { cols: 2, n: 4, gen: () => JE(pick(BEH), pick([APF, KEK, STE, BAL]), rnd(2, 4), rnd(2, 5)) },
  legen: { cols: 2, n: 2, gen: () => { const n = rnd(2, 4), k = rnd(1, 5); return LEG("teller", PLA, n, k, `${n} Teller mit je ${k} Plättchen`); } },
  plus: { cols: 2, n: 4, gen: () => { const n = rnd(2, 4), k = rnd(2, 5); return { grp: GRP(pick(BEH), pick(DINGE), Array(n).fill(k)), e: [PLUS(Array(n).fill(k))] }; } },
  mal: { cols: 2, n: 4, gen: () => { const n = rnd(2, 5), k = rnd(2, 5); return { grp: GRP(pick(BEH), pick(DINGE), Array(n).fill(k)), e: [PLUS(Array(n).fill(k)), MAL(n, k)] }; } },
};
