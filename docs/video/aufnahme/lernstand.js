// Ausgedachter Lernstand für ein Kind, im geöffneten Heft ausgeführt (page.evaluate):
// die ersten `seiten` Seiten bearbeitet, ein Teil der Lücken erst nach einem Fehlversuch richtig.
// Nutzt nur, was die Engine selbst speichert (S.v, S.st, S.att, S.wrong, S.fok, S.time, S.more).
([name, seiten, quote, saat]) => {
  let z = saat;
  const zufall = () => ((z = (z * 9301 + 49297) % 233280) / 233280);
  begin(name);
  for (let pi = 0; pi < Math.min(seiten, PAGES.length); pi++) {
    for (const b of MODEL[pi].blanks) {
      const ans = String(b.ans);
      if (/^\d+$/.test(ans) && zufall() < quote) {
        const falsch = String(Math.max(0, +ans + (zufall() < 0.5 ? -1 : 1)));
        S.att[b.key] = 1;
        S.wrong[b.key] = [falsch];
      }
      S.st[b.key] = "ok";
      if (!/^~|^frei$|^blitz$|^✓$/.test(ans)) S.v[b.key] = ans;
    }
    VKEYS.filter((k) => k.startsWith(pi + ".")).forEach((k) => { S.fok[k] = true; });
    S.time[pi] = 60 * (2 + Math.floor(zufall() * 4));
  }
  if (seiten > 2) S.more[1] = Array.from({ length: 6 }, () => MORE[PAGES[1].more] ? (MORE[PAGES[1].more].gen || MORE[PAGES[1].more])() : null).filter(Boolean);
  S.page = Math.min(seiten, PAGES.length - 1);
  persistNow();
  return { name, ok: totals().ok, gesamt: TOTAL };
}
